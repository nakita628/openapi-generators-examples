import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaymentRequestCreateInputSchema } from '../components'

export const paymentRequestsHandler = new Hono()
  .get(
    '/payment_requests',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currency?': 'string',
        'external_customer_id?': 'string',
        'payment_status?': "'pending' | 'failed' | 'succeeded'",
        'billing_entity_codes[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/payment_requests', sValidator('json', PaymentRequestCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/payment_requests/:lago_id',
    sValidator('param', type({ lago_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
