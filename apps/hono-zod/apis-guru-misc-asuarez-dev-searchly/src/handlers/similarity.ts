import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const similarityHandler = new Hono()
  .post(
    '/similarity/by_content',
    sValidator(
      'json',
      z.object({
        content: z
          .string()
          .meta({ description: 'Content for searching similarity.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/similarity/by_song',
    sValidator(
      'query',
      z.object({
        song_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
