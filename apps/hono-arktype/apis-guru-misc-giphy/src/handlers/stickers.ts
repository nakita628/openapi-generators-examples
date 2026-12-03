import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const stickersHandler = new Hono()
  .get(
    '/stickers/random',
    sValidator('query', type({ 'tag?': 'string', 'rating?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stickers/search',
    sValidator(
      'query',
      type({
        q: 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'rating?': 'string',
        'lang?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/stickers/translate', sValidator('query', type({ s: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/stickers/trending',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'rating?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
