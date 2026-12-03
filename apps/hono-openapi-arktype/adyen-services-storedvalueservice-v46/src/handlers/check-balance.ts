import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  ServiceErrorSchema,
  StoredValueBalanceCheckRequestSchema,
  StoredValueBalanceCheckResponseSchema,
} from '../components'

export const checkBalanceHandler = new Hono().post(
  '/checkBalance',
  describeRoute({
    tags: ['General'],
    summary: 'Checks the balance.',
    description: 'Checks the balance of the provided payment method.',
    operationId: 'post-checkBalance',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        content: {
          'application/json': { schema: resolver(StoredValueBalanceCheckResponseSchema) },
        },
      },
      '400': {
        description: 'Bad Request - a problem reading or understanding the request.',
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
      },
      '401': {
        description: 'Unauthorized - authentication required.',
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
      },
      '403': {
        description: 'Forbidden - insufficient permissions to process the request.',
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
      },
      '500': {
        description: 'Internal Server Error - the server could not process the request.',
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
      },
    },
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
  }),
  validator('json', StoredValueBalanceCheckRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
