import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PaymentProviderSchema } from '../components'

export const paymentsHandler = new Hono()
  .get(
    '/payments/assets/pay_button/:token/button.png',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'payments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payments/coupons/:name',
    describeRoute({
      operationId: 'getPaymentsCouponsName',
      responses: { '200': { description: 'getCoupon' } },
      tags: ['all', 'payments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payments/providers',
    describeRoute({
      operationId: 'getPaymentsProviders',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PaymentProviderSchema))),
            },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
