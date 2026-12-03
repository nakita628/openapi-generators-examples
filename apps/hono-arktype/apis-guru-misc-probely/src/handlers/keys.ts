import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { APIKeySchema, IdSchema } from '../components'

export const keysHandler = new Hono()
  .get(
    '/keys/',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': 'string',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/keys/', sValidator('json', APIKeySchema), (c) => { throw new Error('Not implemented') })
  .get('/keys/:id/', sValidator('param', type({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/keys/:id/', sValidator('param', type({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
