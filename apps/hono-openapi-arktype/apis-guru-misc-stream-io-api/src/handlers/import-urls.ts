import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  APIErrorSchema,
  CreateImportURLRequestSchema,
  CreateImportURLResponseSchema,
} from '../components'

export const importUrlsHandler = new Hono().post(
  '/import_urls',
  describeRoute({
    description: 'Creates a new import URL',
    operationId: 'CreateImportURL',
    responses: {
      '201': {
        content: { 'application/json': { schema: resolver(CreateImportURLResponseSchema) } },
        description: 'Successful response',
      },
      '400': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'Bad request',
      },
      '429': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'Too many requests',
        headers: {
          'X-RateLimit-Limit': {
            description: 'The number of allowed requests in the current period',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Remaining': {
            description: 'The number of remaining requests in the current period',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Reset': {
            description: 'Timestamp when number of requests will be reset',
            schema: { type: 'integer' },
          },
        },
      },
    },
    summary: 'Create import URL',
    tags: ['Imports'],
  }),
  validator('json', CreateImportURLRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
