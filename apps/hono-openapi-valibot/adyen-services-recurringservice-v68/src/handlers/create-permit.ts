import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  CreatePermitRequestSchema,
  CreatePermitResultSchema,
  ServiceErrorSchema,
} from '../components'

export const createPermitHandler = new Hono().post(
  '/createPermit',
  describeRoute({
    tags: ['General'],
    summary: 'Create new permits linked to a recurring contract.',
    description:
      'Create permits for a recurring contract, including support for defining restrictions.',
    operationId: 'post-createPermit',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        content: { 'application/json': { schema: resolver(CreatePermitResultSchema) } },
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
      '422': {
        description: 'Unprocessable Entity - a request validation error.',
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
      },
      '500': {
        description: 'Internal Server Error - the server could not process the request.',
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
      },
    },
    deprecated: true,
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
  }),
  validator('json', CreatePermitRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
