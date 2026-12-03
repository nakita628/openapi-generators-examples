import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(v.object({ pageInfo: PageInfoSchema, results: v.array(UserSchema) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        take: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        skip: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        sort: v.optional(v.picklist(['created', 'updated', 'requests', 'displayname']), 'created'),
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
          content: { 'application/json': { schema: resolver(v.array(UserSchema)) } },
        },
      },
    }),
    validator(
      'json',
      v.partial(
        v.object({
          ids: v.array(v.pipe(v.number(), v.integer())),
          permissions: v.pipe(v.number(), v.integer()),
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
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
    }),
    validator(
      'json',
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['hey@itsme.com'] })),
          username: v.string(),
          permissions: v.number(),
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
          content: { 'application/json': { schema: resolver(v.array(UserSchema)) } },
        },
      },
    }),
    validator('json', v.partial(v.object({ plexIds: v.array(v.string()) }))),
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
      v.object({
        endpoint: v.string(),
        auth: v.string(),
        p256dh: v.string(),
        userAgent: v.optional(v.string()),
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
                v.partial(
                  v.object({
                    endpoint: v.string(),
                    p256dh: v.string(),
                    auth: v.string(),
                    userAgent: v.string(),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
                v.partial(
                  v.object({
                    endpoint: v.string(),
                    p256dh: v.string(),
                    auth: v.string(),
                    userAgent: v.string(),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        endpoint: v.string(),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        endpoint: v.string(),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
                v.partial(
                  v.object({ pageInfo: PageInfoSchema, results: v.array(MediaRequestSchema) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          take: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ),
            ),
            v.metadata({ examples: [20] }),
          ),
          skip: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ),
            ),
            v.metadata({ examples: [0] }),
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
                v.partial(
                  v.object({
                    movie: v.partial(
                      v.object({
                        days: v.pipe(v.number(), v.metadata({ examples: [7] })),
                        limit: v.pipe(v.number(), v.metadata({ examples: [10] })),
                        used: v.pipe(v.number(), v.metadata({ examples: [6] })),
                        remaining: v.pipe(v.number(), v.metadata({ examples: [4] })),
                        restricted: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                      }),
                    ),
                    tv: v.partial(
                      v.object({
                        days: v.pipe(v.number(), v.metadata({ examples: [7] })),
                        limit: v.pipe(v.number(), v.metadata({ examples: [10] })),
                        used: v.pipe(v.number(), v.metadata({ examples: [6] })),
                        remaining: v.pipe(v.number(), v.metadata({ examples: [4] })),
                        restricted: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
                v.partial(
                  v.object({
                    page: v.number(),
                    totalPages: v.number(),
                    totalResults: v.number(),
                    results: v.array(
                      v.partial(
                        v.object({
                          tmdbId: v.pipe(v.number(), v.metadata({ examples: [1] })),
                          ratingKey: v.string(),
                          type: v.string(),
                          title: v.string(),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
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
                v.partial(
                  v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['Mr User'] })) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
                v.partial(
                  v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['Mr User'] })) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator('json', v.partial(v.object({ username: v.nullable(v.string()) }))),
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
                v.partial(
                  v.object({ hasPassword: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator(
      'json',
      v.object({ currentPassword: v.optional(v.nullable(v.string())), newPassword: v.string() }),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
                v.partial(
                  v.object({ permissions: v.pipe(v.number(), v.metadata({ examples: [2] })) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
                v.partial(
                  v.object({ permissions: v.pipe(v.number(), v.metadata({ examples: [2] })) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator('json', v.object({ permissions: v.number() })),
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
                v.partial(
                  v.object({ recentlyWatched: v.array(MediaInfoSchema), playCount: v.number() }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
