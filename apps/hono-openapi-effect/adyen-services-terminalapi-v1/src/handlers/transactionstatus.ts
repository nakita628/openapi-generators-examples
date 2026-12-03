import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { TransactionStatusRequestSchema, TransactionStatusResponseSchema } from '../components'

export const transactionstatusHandler = new Hono().post(
  '/transactionstatus',
  describeRoute({
    description:
      'Content of the TransactionStatus Request message.\nIt conveys Information requested for status of the last or current Payment, Loyalty or Reversal transaction.',
    summary: 'TransactionStatus Request',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TransactionStatusResponseSchema)),
          },
        },
        description:
          'Content of the TransactionStatus Response message.\nIt conveys Information related to the status of the last or current Payment, Loyalty or Reversal transaction.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(TransactionStatusRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
