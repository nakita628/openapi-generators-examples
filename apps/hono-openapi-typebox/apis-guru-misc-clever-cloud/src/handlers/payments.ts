import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PaymentProviderSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const paymentsHandler = new Hono()
  .get(
    '/payments/assets/pay_button/:token/button.png',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'payments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payments/coupons/:name',
    describeRoute({
      operationId: 'getPaymentsCouponsName',
      responses: { '200': { description: 'getCoupon' } },
      tags: ['all', 'payments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(PaymentProviderSchema))),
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
    validator('param', toStandardSchemaV1(Type.Object({ bid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
