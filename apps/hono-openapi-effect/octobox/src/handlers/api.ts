import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  UserSchema,
  RefreshSettingSchema,
  WritePinnedSearchSchema,
  PinnedSearchSchema,
  NotificationsSchema,
  SubjectUrlResponseSchema,
} from '../components'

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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationsSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)),
          ),
          starred: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          archive: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          q: Schema.optionalKey(Schema.String),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubjectUrlResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.optionalKey(Schema.String) })),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({}).annotate({ jsonSchemaExamples: [{}] })),
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Any error from the last sync job',
                      }),
                    ),
                  }).annotate({ jsonSchemaExamples: [{ error: null }] }),
                ),
              ),
            },
          },
        },
        '423': {
          description: 'Octobox is currently syncing with GitHub.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({}).annotate({ jsonSchemaExamples: [{}] })),
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The number of unread notifications.',
                        jsonSchemaExamples: [1],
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PinnedSearchSchema))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PinnedSearchSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WritePinnedSearchSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PinnedSearchSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PinnedSearchSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WritePinnedSearchSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RefreshSettingSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          personal_access_token: Schema.optionalKey(Schema.String),
          refresh_interval: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
