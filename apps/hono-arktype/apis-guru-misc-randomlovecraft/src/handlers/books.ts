import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const booksHandler = new Hono()
  .get('/books', (c) => { throw new Error('Not implemented') })
  .get(
    '/books/:id/sentences',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
