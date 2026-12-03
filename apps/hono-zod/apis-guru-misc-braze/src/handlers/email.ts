import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const emailHandler = new Hono()
  .get(
    '/email/hard_bounces',
    sValidator(
      'query',
      z.object({
        start_date: z
          .string()
          .meta({ examples: ['2019-01-01'] })
          .exactOptional(),
        end_date: z
          .string()
          .meta({ examples: ['2019-02-01'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['100'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ examples: ['example@braze.com'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/unsubscribes',
    sValidator(
      'query',
      z.object({
        start_date: z
          .string()
          .meta({ examples: ['2020-01-01'] })
          .exactOptional(),
        end_date: z
          .string()
          .meta({ examples: ['2020-02-01'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        sort_direction: z
          .string()
          .meta({ examples: ['desc'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ examples: ['example@braze.com'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
