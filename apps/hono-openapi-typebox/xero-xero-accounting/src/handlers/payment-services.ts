import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PaymentServicesSchema, _400ErrorResponse } from '../components'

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

export const paymentServicesHandler = new Hono()
  .get(
    '/PaymentServices',
    describeRoute({
      security: [{ OAuth2: ['paymentservices'] }],
      tags: ['Accounting'],
      operationId: 'getPaymentServices',
      summary: 'Retrieves payment services',
      responses: {
        '200': {
          description:
            'Success - return response of type PaymentServices array for all PaymentService',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentServicesSchema)),
              example: {
                Id: 'ab82a7dd-5070-4e82-b841-0af52909fe04',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552488713171)/',
                PaymentServices: [
                  {
                    PaymentServiceID: '54b3b4f6-0443-4fba-bcd1-61ec0c35ca55',
                    PaymentServiceName: 'PayUpNow',
                    PaymentServiceUrl: 'https://www.payupnow.com/',
                    PaymentServiceType: 'Custom',
                    PayNowText: 'Time To Pay',
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/PaymentServices',
    describeRoute({
      security: [{ OAuth2: ['paymentservices'] }],
      tags: ['Accounting'],
      operationId: 'createPaymentService',
      summary: 'Creates a payment service',
      responses: {
        '200': {
          description:
            'Success - return response of type PaymentServices array for newly created PaymentService',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentServicesSchema)),
              example: {
                Id: '7ed8b3c0-2155-49ee-a583-f2dce6607dfb',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552488712813)/',
                PaymentServices: [
                  {
                    PaymentServiceID: '54b3b4f6-0443-4fba-bcd1-61ec0c35ca55',
                    PaymentServiceName: 'PayUpNow',
                    PaymentServiceUrl: 'https://www.payupnow.com/',
                    PaymentServiceType: 'Custom',
                    PayNowText: 'Time To Pay',
                    ValidationErrors: [{ Message: 'Payment service could not be found' }],
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PaymentServicesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
