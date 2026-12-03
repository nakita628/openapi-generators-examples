import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const genresHandler = new Hono()
  .get(
    '/genres/movie',
    sValidator(
      'query',
      z.object({
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genres/tv',
    sValidator(
      'query',
      z.object({
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
