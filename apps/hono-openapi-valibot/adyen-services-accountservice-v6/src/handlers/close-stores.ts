import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { CloseStoresRequestSchema, GenericResponseSchema, ServiceErrorSchema } from '../components'

export const closeStoresHandler = new Hono().post(
  '/closeStores',
  describeRoute({
    tags: ['Account holders'],
    summary: 'Close stores',
    description: 'Closes stores associated with an account holder.',
    operationId: 'post-closeStores',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(GenericResponseSchema) } },
        description: 'OK - the request has succeeded.',
      },
      '400': {
        content: {
          'application/json': {
            examples: { generic: { $ref: '#/components/examples/generic-400' } },
            schema: resolver(ServiceErrorSchema),
          },
        },
        description: 'Bad Request - a problem reading or understanding the request.',
      },
      '401': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Unauthorized - authentication required.',
      },
      '403': {
        content: {
          'application/json': {
            examples: { generic: { $ref: '#/components/examples/generic-403' } },
            schema: resolver(ServiceErrorSchema),
          },
        },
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
  validator('json', CloseStoresRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
