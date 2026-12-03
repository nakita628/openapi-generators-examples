import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const notificationEventConditionsHandler = new Hono().get(
  '/notification_event_conditions',
  sValidator(
    'query',
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      'filter[associated_record_type][eq]': z
        .enum(['account', 'phone_number'])
        .meta({ examples: ['phone_number'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
