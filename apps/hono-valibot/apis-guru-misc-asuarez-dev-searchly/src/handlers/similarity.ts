import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const similarityHandler = new Hono()
  .post(
    '/similarity/by_content',
    sValidator(
      'json',
      v.partial(
        v.object({
          content: v.pipe(v.string(), v.description('Content for searching similarity.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/similarity/by_song',
    sValidator(
      'query',
      v.object({
        song_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
