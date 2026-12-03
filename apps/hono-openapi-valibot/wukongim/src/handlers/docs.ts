import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'text/html': { schema: resolver(v.string()) } },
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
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
                v.partial(
                  v.object({
                    status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
                    service: v.pipe(v.string(), v.metadata({ examples: ['docs'] })),
                    description: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['WuKongIM API Documentation Service'] }),
                    ),
                    endpoints: v.partial(
                      v.object({
                        swagger_ui: v.pipe(v.string(), v.metadata({ examples: ['/docs'] })),
                        openapi_spec: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/docs/openapi.json'] }),
                        ),
                        health_check: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['/docs/health'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
