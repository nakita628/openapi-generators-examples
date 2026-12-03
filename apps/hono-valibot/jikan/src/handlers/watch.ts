import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const watchHandler = new Hono()
  .get('/watch/episodes', (c) => { throw new Error('Not implemented') })
  .get('/watch/episodes/popular', (c) => { throw new Error('Not implemented') })
  .get(
    '/watch/promos',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/watch/promos/popular', (c) => { throw new Error('Not implemented') })
