import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const kpiHandler = new Hono()
  .get(
    '/kpi/dau/data_series',
    sValidator(
      'query',
      z.object({
        length: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
        ending_at: z
          .string()
          .meta({ examples: ['2018-06-28T23:59:59-5:00'] })
          .exactOptional(),
        app_id: z
          .string()
          .meta({ examples: ['{{app_identifier}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kpi/mau/data_series',
    sValidator(
      'query',
      z.object({
        length: z
          .string()
          .meta({ examples: ['7'] })
          .exactOptional(),
        ending_at: z
          .string()
          .meta({ examples: ['2018-06-28T23:59:59-05:00'] })
          .exactOptional(),
        app_id: z
          .string()
          .meta({ examples: ['{{app_identifier}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kpi/new_users/data_series',
    sValidator(
      'query',
      z.object({
        length: z
          .string()
          .meta({ examples: ['14'] })
          .exactOptional(),
        ending_at: z
          .string()
          .meta({ examples: ['2018-06-28T23:59:59-5:00'] })
          .exactOptional(),
        app_id: z
          .string()
          .meta({ examples: ['{{app_identifier}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kpi/uninstalls/data_series',
    sValidator(
      'query',
      z.object({
        length: z
          .string()
          .meta({ examples: ['14'] })
          .exactOptional(),
        ending_at: z
          .string()
          .meta({ examples: ['2018-06-28T23:59:59-5:00'] })
          .exactOptional(),
        app_id: z
          .string()
          .meta({ examples: ['{{app_identifier}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
