import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sessionsHandler = new Hono().get(
  '/sessions/data_series',
  sValidator(
    'query',
    z.object({
      length: z
        .string()
        .meta({ examples: ['14'] })
        .exactOptional(),
      unit: z
        .string()
        .meta({ examples: ['day'] })
        .exactOptional(),
      ending_at: z
        .string()
        .meta({ examples: ['2018-06-28T23:59:59-5:00'] })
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
