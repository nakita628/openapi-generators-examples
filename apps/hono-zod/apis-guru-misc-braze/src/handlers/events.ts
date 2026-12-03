import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const eventsHandler = new Hono()
  .get(
    '/events/data_series',
    sValidator(
      'query',
      z.object({
        event: z
          .string()
          .meta({ examples: ['event_name'] })
          .exactOptional(),
        length: z
          .string()
          .meta({ examples: ['24'] })
          .exactOptional(),
        unit: z
          .string()
          .meta({ examples: ['hour'] })
          .exactOptional(),
        ending_at: z
          .string()
          .meta({ examples: ['2014-12-10T23:59:59-05:00'] })
          .exactOptional(),
        app_id: z
          .string()
          .meta({ examples: ['{{app_identifier}}'] })
          .exactOptional(),
        segment_id: z
          .string()
          .meta({ examples: ['{{segment_identifier}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/list',
    sValidator(
      'query',
      z.object({
        page: z
          .string()
          .meta({ examples: ['3'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
