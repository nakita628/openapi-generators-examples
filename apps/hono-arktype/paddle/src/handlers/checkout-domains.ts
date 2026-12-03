import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CheckoutDomainApprovalStatusQuerySchema,
  CheckoutDomainVerifyPaymentMethodSchema,
} from '../components'

export const checkoutDomainsHandler = new Hono()
  .get(
    '/checkout-domains',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'after?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'domain?': 'string',
        'order_by?': 'string',
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CheckoutDomainApprovalStatusQuerySchema).array(),
        ),
      }),
    ),
    sValidator('header', type({ 'skip-count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checkout-domains/:domain_id',
    sValidator('param', type({ domain_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checkout-domains/:domain_id',
    sValidator('param', type({ domain_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/checkout-domains/:domain_id/verify-payment-method',
    sValidator('param', type({ domain_id: 'string' })),
    sValidator('json', CheckoutDomainVerifyPaymentMethodSchema),
    (c) => { throw new Error('Not implemented') },
  )
