import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const feedHandler = new Hono()
  .get(
    '/feed/data_series',
    sValidator(
      'query',
      z.object({
        card_id: z
          .string()
          .meta({ examples: ['{{card_identifier}}'] })
          .exactOptional(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feed/details',
    sValidator(
      'query',
      z.object({
        card_id: z
          .string()
          .meta({ examples: ['{{card_identifier}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feed/list',
    sValidator(
      'query',
      z.object({
        page: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        include_archived: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
        sort_direction: z
          .string()
          .meta({ examples: ['desc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
