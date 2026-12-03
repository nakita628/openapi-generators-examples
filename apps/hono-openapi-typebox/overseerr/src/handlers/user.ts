import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UserSchema,
  MediaRequestSchema,
  MediaInfoSchema,
  PageInfoSchema,
  UserSettingsNotificationsSchema,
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

export const userHandler = new Hono()
  .get(
    '/user',
    describeRoute({
      summary: 'Get all users',
      description: 'Returns all users in a JSON object.',
      tags: ['users'],
      responses: {
        '200': {
          description: 'A JSON array of all users',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    pageInfo: Type.Optional(PageInfoSchema),
                    results: Type.Optional(Type.Array(UserSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          take: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          skip: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('created'),
                Type.Literal('updated'),
                Type.Literal('requests'),
                Type.Literal('displayname'),
              ],
              { default: 'created' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user',
    describeRoute({
      summary: 'Update batch of users',
      description:
        "Update users with given IDs with provided values in request `body.settings`. You cannot update users' Plex tokens through this request.\n\nRequires the `MANAGE_USERS` permission.\n",
      tags: ['users'],
      responses: {
        '200': {
          description: 'Successfully updated user details',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))) },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Optional(Type.Array(Type.Integer())),
          permissions: Type.Optional(Type.Integer()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user',
    describeRoute({
      summary: 'Create new user',
      description: 'Creates a new user. Requires the `MANAGE_USERS` permission.\n',
      tags: ['users'],
      responses: {
        '201': {
          description: 'The created user',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          email: Type.Optional(Type.String({ examples: ['hey@itsme.com'] })),
          username: Type.Optional(Type.String()),
          permissions: Type.Optional(Type.Number()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/import-from-plex',
    describeRoute({
      summary: 'Import all users from Plex',
      description:
        'Fetches and imports users from the Plex server. If a list of Plex IDs is provided in the request body, only the specified users will be imported. Otherwise, all users will be imported.\n\nRequires the `MANAGE_USERS` permission.\n',
      tags: ['users'],
      responses: {
        '201': {
          description: 'A list of the newly created users',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))) },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ plexIds: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/registerPushSubscription',
    describeRoute({
      summary: 'Register a web push /user/registerPushSubscription',
      description: 'Registers a web push subscription for the logged-in user',
      tags: ['users'],
      responses: { '204': { description: 'Successfully registered push subscription' } },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          endpoint: Type.String(),
          auth: Type.String(),
          p256dh: Type.String(),
          userAgent: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId/pushSubscriptions',
    describeRoute({
      summary: 'Get all web push notification settings for a user',
      description: 'Returns all web push notification settings for a user in a JSON object.\n',
      tags: ['users'],
      responses: {
        '200': {
          description: 'User web push notification settings in JSON',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    endpoint: Type.Optional(Type.String()),
                    p256dh: Type.Optional(Type.String()),
                    auth: Type.Optional(Type.String()),
                    userAgent: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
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
  .get(
    '/user/:userId/pushSubscription/:endpoint',
    describeRoute({
      summary: 'Get web push notification settings for a user',
      description: 'Returns web push notification settings for a user in a JSON object.\n',
      tags: ['users'],
      responses: {
        '200': {
          description: 'User web push notification settings in JSON',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    endpoint: Type.Optional(Type.String()),
                    p256dh: Type.Optional(Type.String()),
                    auth: Type.Optional(Type.String()),
                    userAgent: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          endpoint: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userId/pushSubscription/:endpoint',
    describeRoute({
      summary: 'Delete user push subscription by key',
      description: 'Deletes the user push subscription with the provided key.',
      tags: ['users'],
      responses: { '204': { description: 'Successfully removed user push subscription' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          endpoint: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId',
    describeRoute({
      summary: 'Get user by ID',
      description:
        'Retrieves user details in a JSON object. Requires the `MANAGE_USERS` permission.\n',
      tags: ['users'],
      responses: {
        '200': {
          description: 'Users details in JSON',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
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
  .put(
    '/user/:userId',
    describeRoute({
      summary: 'Update a user by user ID',
      description:
        "Update a user with the provided values. You cannot update a user's Plex token through this request.\n\nRequires the `MANAGE_USERS` permission.\n",
      tags: ['users'],
      responses: {
        '200': {
          description: 'Successfully updated user details',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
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
    validator('json', toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userId',
    describeRoute({
      summary: 'Delete user by ID',
      description:
        'Deletes the user with the provided userId. Requires the `MANAGE_USERS` permission.',
      tags: ['users'],
      responses: {
        '200': {
          description: 'User successfully deleted',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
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
  .get(
    '/user/:userId/requests',
    describeRoute({
      summary: 'Get requests for a specific user',
      description: "Retrieves a user's requests in a JSON object.\n",
      tags: ['users'],
      responses: {
        '200': {
          description: "User's requests returned",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    pageInfo: Type.Optional(PageInfoSchema),
                    results: Type.Optional(Type.Array(MediaRequestSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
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
          take: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          skip: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId/quota',
    describeRoute({
      summary: 'Get quotas for a specific user',
      description:
        'Returns quota details for a user in a JSON object. Requires `MANAGE_USERS` permission if viewing other users.\n',
      tags: ['users'],
      responses: {
        '200': {
          description: 'User quota details in JSON',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    movie: Type.Optional(
                      Type.Object({
                        days: Type.Optional(Type.Number({ examples: [7] })),
                        limit: Type.Optional(Type.Number({ examples: [10] })),
                        used: Type.Optional(Type.Number({ examples: [6] })),
                        remaining: Type.Optional(Type.Number({ examples: [4] })),
                        restricted: Type.Optional(Type.Boolean({ examples: [false] })),
                      }),
                    ),
                    tv: Type.Optional(
                      Type.Object({
                        days: Type.Optional(Type.Number({ examples: [7] })),
                        limit: Type.Optional(Type.Number({ examples: [10] })),
                        used: Type.Optional(Type.Number({ examples: [6] })),
                        remaining: Type.Optional(Type.Number({ examples: [4] })),
                        restricted: Type.Optional(Type.Boolean({ examples: [false] })),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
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
  .get(
    '/user/:userId/watchlist',
    describeRoute({
      summary: 'Get the Plex watchlist for a specific user',
      description: "Retrieves a user's Plex Watchlist in a JSON object.\n",
      tags: ['users'],
      responses: {
        '200': {
          description: 'Watchlist data returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    page: Type.Optional(Type.Number()),
                    totalPages: Type.Optional(Type.Number()),
                    totalResults: Type.Optional(Type.Number()),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          tmdbId: Type.Optional(Type.Number({ examples: [1] })),
                          ratingKey: Type.Optional(Type.String()),
                          type: Type.Optional(Type.String()),
                          title: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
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
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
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
  .get(
    '/user/:userId/settings/main',
    describeRoute({
      summary: 'Get general settings for a user',
      description:
        'Returns general settings for a specific user. Requires `MANAGE_USERS` permission if viewing other users.',
      tags: ['users'],
      responses: {
        '200': {
          description: 'User general settings returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ username: Type.Optional(Type.String({ examples: ['Mr User'] })) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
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
  .post(
    '/user/:userId/settings/main',
    describeRoute({
      summary: 'Update general settings for a user',
      description:
        'Updates and returns general settings for a specific user. Requires `MANAGE_USERS` permission if editing other users.',
      tags: ['users'],
      responses: {
        '200': {
          description: 'Updated user general settings returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ username: Type.Optional(Type.String({ examples: ['Mr User'] })) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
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
      'json',
      toStandardSchemaV1(
        Type.Object({ username: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId/settings/password',
    describeRoute({
      summary: 'Get password page informatiom',
      description:
        'Returns important data for the password page to function correctly. Requires `MANAGE_USERS` permission if viewing other users.',
      tags: ['users'],
      responses: {
        '200': {
          description: 'User password page information returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ hasPassword: Type.Optional(Type.Boolean({ examples: [true] })) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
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
  .post(
    '/user/:userId/settings/password',
    describeRoute({
      summary: 'Update password for a user',
      description:
        "Updates a user's password. Requires `MANAGE_USERS` permission if editing other users.",
      tags: ['users'],
      responses: { '204': { description: 'User password updated' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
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
      'json',
      toStandardSchemaV1(
        Type.Object({
          currentPassword: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          newPassword: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId/settings/notifications',
    describeRoute({
      summary: 'Get notification settings for a user',
      description:
        'Returns notification settings for a specific user. Requires `MANAGE_USERS` permission if viewing other users.',
      tags: ['users'],
      responses: {
        '200': {
          description: 'User notification settings returned',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserSettingsNotificationsSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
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
  .post(
    '/user/:userId/settings/notifications',
    describeRoute({
      summary: 'Update notification settings for a user',
      description:
        'Updates and returns notification settings for a specific user. Requires `MANAGE_USERS` permission if editing other users.',
      tags: ['users'],
      responses: {
        '200': {
          description: 'Updated user notification settings returned',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserSettingsNotificationsSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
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
    validator('json', toStandardSchemaV1(UserSettingsNotificationsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId/settings/permissions',
    describeRoute({
      summary: 'Get permission settings for a user',
      description:
        'Returns permission settings for a specific user. Requires `MANAGE_USERS` permission if viewing other users.',
      tags: ['users'],
      responses: {
        '200': {
          description: 'User permission settings returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ permissions: Type.Optional(Type.Number({ examples: [2] })) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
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
  .post(
    '/user/:userId/settings/permissions',
    describeRoute({
      summary: 'Update permission settings for a user',
      description:
        'Updates and returns permission settings for a specific user. Requires `MANAGE_USERS` permission if editing other users.',
      tags: ['users'],
      responses: {
        '200': {
          description: 'Updated user general settings returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ permissions: Type.Optional(Type.Number({ examples: [2] })) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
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
    validator('json', toStandardSchemaV1(Type.Object({ permissions: Type.Number() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId/watch_data',
    describeRoute({
      summary: 'Get watch data',
      description:
        'Returns play count, play duration, and recently watched media.\n\nRequires the `ADMIN` permission to fetch results for other users.\n',
      tags: ['users'],
      responses: {
        '200': {
          description: 'Users',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    recentlyWatched: Type.Optional(Type.Array(MediaInfoSchema)),
                    playCount: Type.Optional(Type.Number()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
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
