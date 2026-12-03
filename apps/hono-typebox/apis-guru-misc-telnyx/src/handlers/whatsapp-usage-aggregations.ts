import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const whatsappUsageAggregationsHandler = new Hono().get(
  '/whatsapp_usage_aggregations',
  tbValidator(
    'query',
    Type.Object({
      start_date: Type.Optional(
        Type.String({ format: 'date-time', examples: ['2020-07-01T00:00:00-06:00'] }),
      ),
      end_date: Type.Optional(
        Type.String({ format: 'date-time', examples: ['2020-07-01T00:00:00-06:00'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
