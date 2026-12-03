import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const mailboxProvidersHandler = new Hono().get(
  '/mailbox_providers/stats',
  sValidator(
    'query',
    z.object({
      mailbox_providers: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
      start_date: z.string(),
      end_date: z.string().exactOptional(),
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
