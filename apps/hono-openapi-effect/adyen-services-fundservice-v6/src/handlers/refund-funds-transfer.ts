import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  RefundFundsTransferRequestSchema,
  RefundFundsTransferResponseSchema,
  ServiceErrorSchema,
} from '../components'

export const refundFundsTransferHandler = new Hono().post(
  '/refundFundsTransfer',
  describeRoute({
    tags: ['General'],
    summary: 'Refund a funds transfer',
    description:
      'Refunds funds transferred from one account to another. Both accounts must be in the same platform, but can have different account holders. ',
    operationId: 'post-refundFundsTransfer',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RefundFundsTransferResponseSchema)),
          },
        },
        description: 'OK - the request has succeeded.',
      },
      '202': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RefundFundsTransferResponseSchema)),
          },
        },
        description:
          'Accepted - the request has been accepted for processing, but the processing has not been completed.',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Bad Request - a problem reading or understanding the request.',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unauthorized - authentication required.',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Forbidden - insufficient permissions to process the request.',
      },
      '422': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unprocessable Entity - a request validation error.',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Internal Server Error - the server could not process the request.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(RefundFundsTransferRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
