import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const alertsHandler = new Hono()
  .get(
    '/alerts',
    sValidator(
      'header',
      z.object({
        authorization: z.string().exactOptional(),
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts',
    sValidator(
      'header',
      z.object({
        authorization: z.string().exactOptional(),
        'on-behalf-of': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          email_to: z
            .email()
            .nullable()
            .meta({
              description:
                'The email address the alert will be sent to.\nExample: test@example.com',
            }),
          frequency: z
            .string()
            .meta({
              description:
                'Required for stats_notification. How frequently the alert will be sent.\nExample: daily',
            })
            .exactOptional(),
          percentage: z
            .int()
            .meta({
              description:
                'Required for usage_alert. When this usage threshold is reached, the alert will be sent.\nExample: 90',
            })
            .exactOptional(),
          type: z
            .enum(['stats_notification', 'usage_limit'])
            .meta({
              description:
                'The type of alert you want to create. Can be either usage_limit or stats_notification.\nExample: usage_limit',
            }),
        })
        .meta({
          examples: [
            { email_to: 'example@example.com', frequency: 'daily', type: 'stats_notification' },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alert_id',
    sValidator(
      'param',
      z.object({
        alert_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().exactOptional(),
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/alerts/:alert_id',
    sValidator(
      'param',
      z.object({
        alert_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/alerts/:alert_id',
    sValidator(
      'param',
      z.object({
        alert_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          email_to: z
            .string()
            .meta({
              description:
                'The new email address you want your alert to be sent to.\nExample: test@example.com',
            })
            .exactOptional(),
          frequency: z
            .string()
            .meta({
              description:
                'The new frequency at which to send the stats_notification alert.\nExample: monthly',
            })
            .exactOptional(),
          percentage: z
            .int()
            .meta({
              description:
                'The new percentage threshold at which the usage_limit alert will be sent.\nExample: 90',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ email_to: 'example@example.com' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
