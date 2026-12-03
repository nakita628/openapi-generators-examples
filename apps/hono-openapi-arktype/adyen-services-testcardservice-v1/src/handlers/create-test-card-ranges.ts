import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  CreateTestCardRangesRequestSchema,
  CreateTestCardRangesResultSchema,
  ServiceErrorSchema,
} from '../components'

export const createTestCardRangesHandler = new Hono().post(
  '/createTestCardRanges',
  describeRoute({
    tags: ['General'],
    summary: 'Creates one or more test card ranges.',
    description: 'Creates one or more test card ranges.',
    operationId: 'post-createTestCardRanges',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(CreateTestCardRangesResultSchema) } },
        description: 'OK - the request has succeeded.',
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
  validator('json', CreateTestCardRangesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
