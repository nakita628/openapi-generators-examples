import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const whatsappUsageAggregationsHandler = new Hono().get(
  '/whatsapp_usage_aggregations',
  sValidator(
    'query',
    z.object({
      start_date: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
        .exactOptional(),
      end_date: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
