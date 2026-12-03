import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UserSchema,
  RefreshSettingSchema,
  WritePinnedSearchSchema,
  PinnedSearchSchema,
  NotificationsSchema,
  SubjectUrlResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const apiHandler = new Hono()
  .post(
    '/api/notifications/archive_selected.json',
    describeRoute({
      tags: ['Notifications'],
      summary: 'Archive notifications.',
      description:
        'Archive GitHub notifications. You can choose to archive all notifications or only selected ones.',
      operationId: 'ArchiveNotifications',
      responses: { '200': { description: 'Archive successful.' } },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ id: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/notifications/delete_selected.json',
    describeRoute({
      tags: ['Notifications'],
      summary: 'Delete notifications.',
      description:
        'Delete GitHub notifications. You can choose to delete all notifications or only selected ones.',
      operationId: 'DeleteNotifications',
      responses: { '200': { description: 'Deletion successful.' } },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ id: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/notifications.json',
    describeRoute({
      tags: ['Notifications'],
      summary: 'Return notifications.',
      description:
        'Return a list of notifications and associated data for the user. See the example response below for the data that will be returned.',
      operationId: 'ReturnNotifications',
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          starred: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          archive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          q: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/notifications/lookup.json',
    describeRoute({
      tags: ['Notifications'],
      summary: 'Find notification by subject URL.',
      description: 'Return a notification using its subject URL.',
      operationId: 'ReturnNotificationBySubject',
      responses: {
        '200': {
          description: 'Search successful.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubjectUrlResponseSchema)) },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ url: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/notifications/mark_read_selected.json',
    describeRoute({
      tags: ['Notifications'],
      summary: 'Mark notifications as read.',
      description:
        'Mark notifications as read. You can choose to mark all notifications as read, or only selected ones.',
      operationId: 'MarkRead',
      responses: { '200': { description: 'Notifications successfully marked as read.' } },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ id: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/notifications/mute_selected.json',
    describeRoute({
      tags: ['Notifications'],
      summary: 'Mute notifications.',
      description:
        'Mute notifications. You can choose to mute all notifications or only selected ones. Muting notifications will also archive them.',
      operationId: 'MuteNotifications',
      responses: { '200': { description: 'Mute successful.' } },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ id: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/notifications/:id/star.json',
    describeRoute({
      tags: ['Notifications'],
      summary: "Change a notification's star status.",
      description:
        'Star or un-star a notification based on the current status of the notification. If the notification is currently not starred, a star will be applied. If it is currently starred, the star will be removed. ',
      operationId: 'StarNotification',
      responses: { '200': { description: 'Star state-change successful.' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/notifications/sync.json',
    describeRoute({
      tags: ['Notifications'],
      description: 'Initiate sync with GitHub.',
      summary: 'Sync with GitHub.',
      operationId: 'SyncCheck',
      responses: {
        '200': {
          description: 'Sync successful.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({}, { examples: [{}] }))),
            },
          },
        },
        '503': {
          description:
            'Service unavailable - sync failed due to GitHub API issues or network problems.',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/notifications/syncing.json',
    describeRoute({
      tags: ['Notifications'],
      description: 'Check whether Octobox is synchronizing notifications with GitHub.',
      summary: 'Check GitHub sync status.',
      operationId: 'Syncing',
      responses: {
        '200': {
          description: 'Octobox is not currently syncing.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      error: Type.Optional(
                        Type.Union([
                          Type.String({ description: 'Any error from the last sync job' }),
                          Type.Null(),
                        ]),
                      ),
                    },
                    { examples: [{ error: null }] },
                  ),
                ),
              ),
            },
          },
        },
        '423': {
          description: 'Octobox is currently syncing with GitHub.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({}, { examples: [{}] }))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/notifications/unread_count.json',
    describeRoute({
      tags: ['Notifications'],
      description: 'Return the number of unread notifications..',
      summary: 'Return unread notification count.',
      operationId: 'ReturnUnreadCount',
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(
                      Type.Number({
                        description: 'The number of unread notifications.',
                        examples: [1],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pinned_searches.json',
    describeRoute({
      tags: ['Pinned Searches'],
      summary: 'Return pinned searches.',
      description: 'Return a list of your pinned searches.',
      operationId: 'ReturnPinnedSearches',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PinnedSearchSchema))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pinned_searches.json',
    describeRoute({
      tags: ['Pinned Searches'],
      summary: 'Create a pinned search.',
      description: 'Create a pinned search to navigate GitHub more efficiently.',
      operationId: 'CreatePinnedSearch',
      responses: {
        '200': {
          description: 'Pinned search successfully created.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinnedSearchSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(WritePinnedSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pinned_searches/:id.json',
    describeRoute({
      tags: ['Pinned Searches'],
      summary: 'Return a single pinned search.',
      description: 'Return a single pinned search using its pinned search ID.',
      operationId: 'ReturnPinnedSearch',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinnedSearchSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/pinned_searches/:id.json',
    describeRoute({
      summary: 'Delete a pinned search.',
      description: 'Delete a pinned search that you no longer need.',
      operationId: 'DeletePinnedSearch',
      tags: ['Pinned Searches'],
      responses: { '200': { description: 'Pinned search deleted successfully.' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/pinned_searches/:id.json',
    describeRoute({
      tags: ['Pinned Searches'],
      summary: 'Update a pinned search.',
      description:
        'Update a pinned search. You can update the search query string and/or the display name of the search.',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinnedSearchSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WritePinnedSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/profile.json',
    describeRoute({
      tags: ['Users'],
      summary: 'Return user profile.',
      description:
        'Return user profile information for the current user. Only the current user profile can be returned.',
      operationId: 'ReturnUserProfile',
      responses: {
        '200': {
          description: 'User profile successfully returned.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:id.json',
    describeRoute({
      tags: ['Users'],
      summary: 'Delete user profile.',
      description: 'Delete the user profile. Only the current user profile will be deleted.',
      operationId: 'DeleteUser',
      responses: {
        '200': {
          description: 'Deletion successful.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:id.json',
    describeRoute({
      tags: ['Users'],
      summary: 'Update user profile.',
      description:
        'Allows users to update their user profile. Only the current user profile will be updated.',
      operationId: 'UpdateUser',
      responses: {
        '200': {
          description: 'Update successful.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RefreshSettingSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          personal_access_token: Type.Optional(Type.String()),
          refresh_interval: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
