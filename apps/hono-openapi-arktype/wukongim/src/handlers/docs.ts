import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorResponseSchema } from '../components'

export const docsHandler = new Hono()
  .get(
    '/docs',
    describeRoute({
      summary: 'API Documentation',
      description:
        'Swagger UI interface for API documentation (available in development mode only)',
      tags: ['Documentation'],
      responses: {
        '200': {
          description: 'Swagger UI HTML page',
          content: { 'text/html': { schema: resolver(type('string')) } },
        },
        '403': {
          description: 'Documentation disabled in release mode',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docs/openapi.json',
    describeRoute({
      summary: 'OpenAPI Specification',
      description: 'Get the OpenAPI 3.0 specification file',
      tags: ['Documentation'],
      responses: {
        '200': {
          description: 'OpenAPI specification',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '403': {
          description: 'Documentation disabled in release mode',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docs/health',
    describeRoute({
      summary: 'Documentation Service Health',
      description: 'Health check for the documentation service',
      tags: ['Documentation'],
      responses: {
        '200': {
          description: 'Documentation service status',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'status?': 'string',
                  'service?': 'string',
                  'description?': 'string',
                  'endpoints?': type({
                    'swagger_ui?': 'string',
                    'openapi_spec?': 'string',
                    'health_check?': 'string',
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
