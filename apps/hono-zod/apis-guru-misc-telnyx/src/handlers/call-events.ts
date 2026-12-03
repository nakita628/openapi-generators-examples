import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const callEventsHandler = new Hono().get(
  '/call_events',
  sValidator(
    'query',
    z.object({
      'filter[call_leg_id]': z.uuid().exactOptional(),
      'filter[call_session_id]': z.uuid().exactOptional(),
      'filter[status]': z
        .enum(['delivered', 'failed'])
        .meta({ examples: ['delivered'] })
        .exactOptional(),
      'filter[type]': z
        .enum(['command', 'webhook'])
        .meta({ examples: ['webhook'] })
        .exactOptional(),
      'filter[event_timestamp][gt]': z
        .string()
        .meta({ examples: ['2019-03-29T11:10:00Z'] })
        .exactOptional(),
      'filter[event_timestamp][gte]': z
        .string()
        .meta({ examples: ['2019-03-29T11:10:00Z'] })
        .exactOptional(),
      'filter[event_timestamp][lt]': z
        .string()
        .meta({ examples: ['2019-03-29T11:10:00Z'] })
        .exactOptional(),
      'filter[event_timestamp][lte]': z
        .string()
        .meta({ examples: ['2019-03-29T11:10:00Z'] })
        .exactOptional(),
      'filter[event_timestamp][eq]': z
        .string()
        .meta({ examples: ['2019-03-29T11:10:00Z'] })
        .exactOptional(),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
