import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const similarityHandler = new Hono()
  .post(
    '/similarity/by_content',
    sValidator(
      'json',
      type({ 'content?': type('string').describe('Content for searching similarity.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/similarity/by_song',
    sValidator(
      'query',
      type({
        song_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
