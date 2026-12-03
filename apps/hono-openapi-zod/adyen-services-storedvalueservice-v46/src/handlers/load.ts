import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  ServiceErrorSchema,
  StoredValueLoadRequestSchema,
  StoredValueLoadResponseSchema,
} from '../components'

export const loadHandler = new Hono().post(
  '/load',
  describeRoute({
    tags: ['General'],
    summary: 'Loads the payment method.',
    description: 'Loads the payment method with the specified funds.',
    operationId: 'post-load',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        content: { 'application/json': { schema: resolver(StoredValueLoadResponseSchema) } },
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
  validator('json', StoredValueLoadRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
