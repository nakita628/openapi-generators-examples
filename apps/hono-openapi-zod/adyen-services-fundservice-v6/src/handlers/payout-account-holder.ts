import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  PayoutAccountHolderRequestSchema,
  PayoutAccountHolderResponseSchema,
  ServiceErrorSchema,
} from '../components'

export const payoutAccountHolderHandler = new Hono().post(
  '/payoutAccountHolder',
  describeRoute({
    tags: ['General'],
    summary: 'Pay out from an account to the account holder',
    description:
      'Pays out a specified amount from an account to the bank account of account holder.',
    operationId: 'post-payoutAccountHolder',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(PayoutAccountHolderResponseSchema) } },
        description: 'OK - the request has succeeded.',
      },
      '202': {
        content: { 'application/json': { schema: resolver(PayoutAccountHolderResponseSchema) } },
        description:
          'Accepted - the request has been accepted for processing, but the processing has not been completed.',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Bad Request - a problem reading or understanding the request.',
      },
      '401': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Unauthorized - authentication required.',
      },
      '403': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Forbidden - insufficient permissions to process the request.',
      },
      '422': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Unprocessable Entity - a request validation error.',
      },
      '500': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Internal Server Error - the server could not process the request.',
      },
    },
  }),
  validator('json', PayoutAccountHolderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
