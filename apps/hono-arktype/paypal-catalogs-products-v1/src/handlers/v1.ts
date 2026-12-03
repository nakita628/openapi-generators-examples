import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PatchRequestSchema, ProductRequestPOSTSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/catalogs/products',
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 20'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100000'),
        'total_required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/catalogs/products',
    sValidator('header', type({ 'prefer?': 'string', 'paypal-request-id?': 'string' })),
    sValidator('json', ProductRequestPOSTSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/catalogs/products/:product_id',
    sValidator('param', type({ product_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/catalogs/products/:product_id',
    sValidator('param', type({ product_id: 'string' })),
    sValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
