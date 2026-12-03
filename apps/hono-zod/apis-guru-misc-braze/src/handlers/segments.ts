import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const segmentsHandler = new Hono()
  .get(
    '/segments/data_series',
    sValidator(
      'query',
      z.object({
        segment_id: z
          .string()
          .meta({ examples: ['{{segment_identifier}}'] })
          .exactOptional(),
        length: z
          .string()
          .meta({ examples: ['14'] })
          .exactOptional(),
        ending_at: z
          .string()
          .meta({ examples: ['2018-06-27T23:59:59-5:00'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/segments/details',
    sValidator(
      'query',
      z.object({
        segment_id: z
          .string()
          .meta({ examples: ['{{segment_identifier}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/segments/list',
    sValidator(
      'query',
      z.object({
        page: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        sort_direction: z
          .string()
          .meta({ examples: ['desc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
