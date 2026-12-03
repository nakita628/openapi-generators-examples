import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UserSchema, UserSettingsNotificationsSchema } from '../components'

export const userHandler = new Hono()
  .get(
    '/user',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', v.partial(v.object({ plexIds: v.array(v.string()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/registerPushSubscription',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userId',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', v.partial(v.object({ username: v.nullable(v.string()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId/settings/password',
    sValidator(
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
    sValidator(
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
    sValidator(
      'json',
      v.object({ currentPassword: v.optional(v.nullable(v.string())), newPassword: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId/settings/notifications',
    sValidator(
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
    sValidator(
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
    sValidator('json', UserSettingsNotificationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId/settings/permissions',
    sValidator(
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
    sValidator(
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
    sValidator('json', v.object({ permissions: v.number() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId/watch_data',
    sValidator(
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
