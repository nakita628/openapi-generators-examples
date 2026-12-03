import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const alertsHandler = new Hono()
  .get(
    '/alerts',
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string()),
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts',
    sValidator(
      'header',
      v.partial(v.object({ authorization: v.string(), 'on-behalf-of': v.string() })),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          email_to: v.pipe(
            v.nullable(v.pipe(v.string(), v.email())),
            v.description(
              'The email address the alert will be sent to.\nExample: test@example.com',
            ),
          ),
          frequency: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Required for stats_notification. How frequently the alert will be sent.\nExample: daily',
              ),
            ),
          ),
          percentage: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Required for usage_alert. When this usage threshold is reached, the alert will be sent.\nExample: 90',
              ),
            ),
          ),
          type: v.pipe(
            v.picklist(['stats_notification', 'usage_limit']),
            v.description(
              'The type of alert you want to create. Can be either usage_limit or stats_notification.\nExample: usage_limit',
            ),
          ),
        }),
        v.metadata({
          examples: [
            { email_to: 'example@example.com', frequency: 'daily', type: 'stats_notification' },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alert_id',
    sValidator(
      'param',
      v.object({
        alert_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string()),
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/alerts/:alert_id',
    sValidator(
      'param',
      v.object({
        alert_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/alerts/:alert_id',
    sValidator(
      'param',
      v.object({
        alert_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            email_to: v.pipe(
              v.string(),
              v.description(
                'The new email address you want your alert to be sent to.\nExample: test@example.com',
              ),
            ),
            frequency: v.pipe(
              v.string(),
              v.description(
                'The new frequency at which to send the stats_notification alert.\nExample: monthly',
              ),
            ),
            percentage: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The new percentage threshold at which the usage_limit alert will be sent.\nExample: 90',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ email_to: 'example@example.com' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
