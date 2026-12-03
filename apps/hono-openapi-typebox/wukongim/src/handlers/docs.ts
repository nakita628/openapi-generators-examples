import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorResponseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: { 'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '403': {
          description: 'Documentation disabled in release mode',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        '403': {
          description: 'Documentation disabled in release mode',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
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
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    service: Type.Optional(Type.String({ examples: ['docs'] })),
                    description: Type.Optional(
                      Type.String({ examples: ['WuKongIM API Documentation Service'] }),
                    ),
                    endpoints: Type.Optional(
                      Type.Object({
                        swagger_ui: Type.Optional(Type.String({ examples: ['/docs'] })),
                        openapi_spec: Type.Optional(
                          Type.String({ examples: ['/docs/openapi.json'] }),
                        ),
                        health_check: Type.Optional(Type.String({ examples: ['/docs/health'] })),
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
