import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const healthzHandler = new Hono().get(
  '/healthz',
  describeRoute({
    security: [],
    servers: [{ url: 'https://raw.githubusercontent.com/' }],
    tags: ['healthcheck'],
    summary: 'health check',
    description:
      'This endpoint can be used to check if the application is running and responding to requests',
    operationId: 'healthz',
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'text/plain; charset=utf-8': {
            schema: resolver(toStandardSchemaV1(Type.String({ examples: ['ok'] }))),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
