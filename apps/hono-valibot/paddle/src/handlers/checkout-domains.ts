import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CheckoutDomainApprovalStatusQuerySchema,
  CheckoutDomainVerifyPaymentMethodSchema,
} from '../components'

export const checkoutDomainsHandler = new Hono()
  .get(
    '/checkout-domains',
    sValidator(
      'query',
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        after: v.optional(v.string()),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        domain: v.optional(v.string()),
        order_by: v.optional(v.string(), 'id[DESC]'),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CheckoutDomainApprovalStatusQuerySchema),
          ),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'skip-count': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checkout-domains/:domain_id',
    sValidator('param', v.object({ domain_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checkout-domains/:domain_id',
    sValidator('param', v.object({ domain_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/checkout-domains/:domain_id/verify-payment-method',
    sValidator('param', v.object({ domain_id: v.string() })),
    sValidator('json', CheckoutDomainVerifyPaymentMethodSchema),
    (c) => { throw new Error('Not implemented') },
  )
