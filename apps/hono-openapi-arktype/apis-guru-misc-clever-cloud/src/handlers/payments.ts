import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PaymentProviderSchema } from '../components'

export const paymentsHandler = new Hono()
  .get(
    '/payments/assets/pay_button/:token/button.png',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'payments'],
    }),
    validator('param', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payments/coupons/:name',
    describeRoute({
      operationId: 'getPaymentsCouponsName',
      responses: { '200': { description: 'getCoupon' } },
      tags: ['all', 'payments'],
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payments/providers',
    describeRoute({
      operationId: 'getPaymentsProviders',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PaymentProviderSchema).array()) },
          },
          description: 'getAvailablePaymentProviders',
        },
      },
      tags: ['all', 'payments'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payments/tokens/stripe',
    describeRoute({
      operationId: 'getPaymentsTokensStripe',
      responses: { '200': { description: 'getStripeToken' } },
      tags: ['all', 'payments'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/:bid/end/stripe',
    describeRoute({
      responses: { '200': { description: 'endPaymentWithStripe' } },
      tags: ['all', 'payments'],
    }),
    validator('param', type({ bid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
