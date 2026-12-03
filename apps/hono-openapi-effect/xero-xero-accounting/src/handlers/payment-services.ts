import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PaymentServicesSchema, _400ErrorResponse } from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(PaymentServicesSchema)),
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
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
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
              schema: resolver(Schema.toStandardSchemaV1(PaymentServicesSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PaymentServicesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
