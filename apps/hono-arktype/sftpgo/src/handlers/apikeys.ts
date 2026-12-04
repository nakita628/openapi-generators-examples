import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { APIKeySchema } from '../components'

export const apikeysHandler = new Hono()
  .get(
    '/apikeys',
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'order?': "'ASC' | 'DESC'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/apikeys', sValidator('json', APIKeySchema), (c) => { throw new Error('Not implemented') })
  .get('/apikeys/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/apikeys/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', APIKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/apikeys/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
