import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PaymentRequestSchema, PaymentResponseSchema } from '../components'

export const paymentHandler = new Hono().post(
  '/payment',
  describeRoute({
    description:
      'Request sent to terminal to initiate payment.\nIt conveys Information related to the Payment transaction to process.\nContent of the `PaymentRequest` message.',
    summary: 'Payment Request',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PaymentResponseSchema)),
          },
        },
        description:
          'It conveys Information related to the Payment transaction processed by the POI System.\nContent of the Payment Response message.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(PaymentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
