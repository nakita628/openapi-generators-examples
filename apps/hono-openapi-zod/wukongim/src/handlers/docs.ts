import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'text/html': { schema: resolver(z.string()) } },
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
          content: { 'application/json': { schema: resolver(z.object({})) } },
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
                z.object({
                  status: z
                    .string()
                    .meta({ examples: ['ok'] })
                    .exactOptional(),
                  service: z
                    .string()
                    .meta({ examples: ['docs'] })
                    .exactOptional(),
                  description: z
                    .string()
                    .meta({ examples: ['WuKongIM API Documentation Service'] })
                    .exactOptional(),
                  endpoints: z
                    .object({
                      swagger_ui: z
                        .string()
                        .meta({ examples: ['/docs'] })
                        .exactOptional(),
                      openapi_spec: z
                        .string()
                        .meta({ examples: ['/docs/openapi.json'] })
                        .exactOptional(),
                      health_check: z
                        .string()
                        .meta({ examples: ['/docs/health'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
