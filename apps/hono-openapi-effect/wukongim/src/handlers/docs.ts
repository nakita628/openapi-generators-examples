import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: { 'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
        '403': {
          description: 'Documentation disabled in release mode',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
        '403': {
          description: 'Documentation disabled in release mode',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['ok'] }),
                    ),
                    service: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['docs'] }),
                    ),
                    description: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['WuKongIM API Documentation Service'],
                      }),
                    ),
                    endpoints: Schema.optionalKey(
                      Schema.Struct({
                        swagger_ui: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['/docs'] }),
                        ),
                        openapi_spec: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['/docs/openapi.json'] }),
                        ),
                        health_check: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['/docs/health'] }),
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
