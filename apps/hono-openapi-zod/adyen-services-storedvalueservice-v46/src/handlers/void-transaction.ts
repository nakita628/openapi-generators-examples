import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  ServiceErrorSchema,
  StoredValueVoidRequestSchema,
  StoredValueVoidResponseSchema,
} from '../components'

export const voidTransactionHandler = new Hono().post(
  '/voidTransaction',
  describeRoute({
    tags: ['General'],
    summary: 'Voids a transaction.',
    description: 'Voids the referenced stored value transaction.',
    operationId: 'post-voidTransaction',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        content: { 'application/json': { schema: resolver(StoredValueVoidResponseSchema) } },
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
  validator('json', StoredValueVoidRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
