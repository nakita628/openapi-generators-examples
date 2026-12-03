import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UserSchema,
  MediaRequestSchema,
  MediaInfoSchema,
  PageInfoSchema,
  UserSettingsNotificationsSchema,
} from '../components'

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
                z.object({
                  pageInfo: PageInfoSchema.exactOptional(),
                  results: z.array(UserSchema).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        take: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [20] }),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [0] }),
          )
          .exactOptional(),
        sort: z
          .enum(['created', 'updated', 'requests', 'displayname'])
          .default('created')
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(z.array(UserSchema)) } },
        },
      },
    }),
    validator(
      'json',
      z.object({ ids: z.array(z.int()).exactOptional(), permissions: z.int().exactOptional() }),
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
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
    }),
    validator(
      'json',
      z.object({
        email: z
          .string()
          .meta({ examples: ['hey@itsme.com'] })
          .exactOptional(),
        username: z.string().exactOptional(),
        permissions: z.number().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(z.array(UserSchema)) } },
        },
      },
    }),
    validator('json', z.object({ plexIds: z.array(z.string()).exactOptional() })),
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
      z.object({
        endpoint: z.string(),
        auth: z.string(),
        p256dh: z.string(),
        userAgent: z.string().exactOptional(),
      }),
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
                z.object({
                  endpoint: z.string().exactOptional(),
                  p256dh: z.string().exactOptional(),
                  auth: z.string().exactOptional(),
                  userAgent: z.string().exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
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
                z.object({
                  endpoint: z.string().exactOptional(),
                  p256dh: z.string().exactOptional(),
                  auth: z.string().exactOptional(),
                  userAgent: z.string().exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        endpoint: z.string(),
      }),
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
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        endpoint: z.string(),
      }),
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
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    validator('json', UserSchema),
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
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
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
                z.object({
                  pageInfo: PageInfoSchema.exactOptional(),
                  results: z.array(MediaRequestSchema).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        take: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [20] }),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [0] }),
          )
          .exactOptional(),
      }),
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
                z.object({
                  movie: z
                    .object({
                      days: z
                        .number()
                        .meta({ examples: [7] })
                        .exactOptional(),
                      limit: z
                        .number()
                        .meta({ examples: [10] })
                        .exactOptional(),
                      used: z
                        .number()
                        .meta({ examples: [6] })
                        .exactOptional(),
                      remaining: z
                        .number()
                        .meta({ examples: [4] })
                        .exactOptional(),
                      restricted: z
                        .boolean()
                        .meta({ examples: [false] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  tv: z
                    .object({
                      days: z
                        .number()
                        .meta({ examples: [7] })
                        .exactOptional(),
                      limit: z
                        .number()
                        .meta({ examples: [10] })
                        .exactOptional(),
                      used: z
                        .number()
                        .meta({ examples: [6] })
                        .exactOptional(),
                      remaining: z
                        .number()
                        .meta({ examples: [4] })
                        .exactOptional(),
                      restricted: z
                        .boolean()
                        .meta({ examples: [false] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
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
                z.object({
                  page: z.number().exactOptional(),
                  totalPages: z.number().exactOptional(),
                  totalResults: z.number().exactOptional(),
                  results: z
                    .array(
                      z.object({
                        tmdbId: z
                          .number()
                          .meta({ examples: [1] })
                          .exactOptional(),
                        ratingKey: z.string().exactOptional(),
                        type: z.string().exactOptional(),
                        title: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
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
                z.object({
                  username: z
                    .string()
                    .meta({ examples: ['Mr User'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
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
                z.object({
                  username: z
                    .string()
                    .meta({ examples: ['Mr User'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    validator('json', z.object({ username: z.string().nullable().exactOptional() })),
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
                z.object({
                  hasPassword: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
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
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    validator(
      'json',
      z.object({ currentPassword: z.string().nullable().exactOptional(), newPassword: z.string() }),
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
          content: { 'application/json': { schema: resolver(UserSettingsNotificationsSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(UserSettingsNotificationsSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    validator('json', UserSettingsNotificationsSchema),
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
                z.object({
                  permissions: z
                    .number()
                    .meta({ examples: [2] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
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
                z.object({
                  permissions: z
                    .number()
                    .meta({ examples: [2] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    validator('json', z.object({ permissions: z.number() })),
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
                z.object({
                  recentlyWatched: z.array(MediaInfoSchema).exactOptional(),
                  playCount: z.number().exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        userId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
