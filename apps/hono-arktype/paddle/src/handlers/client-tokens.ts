import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ClientTokensStatusQuerySchema,
  ClientTokenCreateSchema,
  ClientTokenUpdateSchema,
} from '../components'

export const clientTokensHandler = new Hono()
  .get(
    '/client-tokens',
    sValidator(
      'query',
      type({
        'after?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'order_by?': 'string',
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ClientTokensStatusQuerySchema).array(),
        ),
      }),
    ),
    sValidator('header', type({ 'skip-count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/client-tokens', sValidator('json', ClientTokenCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/client-tokens/:client_token_id',
    sValidator('param', type({ client_token_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/client-tokens/:client_token_id',
    sValidator('param', type({ client_token_id: 'string' })),
    sValidator('json', ClientTokenUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
