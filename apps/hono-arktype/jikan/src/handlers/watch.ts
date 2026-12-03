import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const watchHandler = new Hono()
  .get('/watch/episodes', (c) => { throw new Error('Not implemented') })
  .get('/watch/episodes/popular', (c) => { throw new Error('Not implemented') })
  .get(
    '/watch/promos',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/watch/promos/popular', (c) => { throw new Error('Not implemented') })
