import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  AccountHolderBalanceRequestSchema,
  AccountHolderBalanceResponseSchema,
  ServiceErrorSchema,
} from '../components'

export const accountHolderBalanceHandler = new Hono().post(
  '/accountHolderBalance',
  describeRoute({
    tags: ['General'],
    summary: 'Get the balances of an account holder',
    description:
      "Returns the account balances of an account holder. An account's balances are organized according by currencies. This mean that an account may have multiple balances: one for each currency.",
    operationId: 'post-accountHolderBalance',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(AccountHolderBalanceResponseSchema) } },
        description: 'OK - the request has succeeded.',
      },
      '202': {
        content: { 'application/json': { schema: resolver(AccountHolderBalanceResponseSchema) } },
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
  validator('json', AccountHolderBalanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
