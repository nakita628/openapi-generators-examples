import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const notificationSettingsHandler = new Hono()
  .get(
    '/notification-settings/owners/:ownerId',
    sValidator('param', v.object({ ownerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notification-settings/owners/:ownerId',
    sValidator('param', v.object({ ownerId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          emailEnabled: v.boolean(),
          previewNotificationsEnabled: v.boolean(),
          notificationsToSend: v.picklist(['none', 'failure', 'all']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notification-settings/overrides',
    sValidator(
      'query',
      v.object({
        ownerId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        serviceId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notification-settings/overrides/services/:serviceId',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notification-settings/overrides/services/:serviceId',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          previewNotificationsEnabled: v.picklist(['default', 'false', 'true']),
          notificationsToSend: v.picklist(['default', 'none', 'failure', 'all']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
