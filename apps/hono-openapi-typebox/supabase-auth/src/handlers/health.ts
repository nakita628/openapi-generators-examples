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

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    summary: 'Service healthcheck.',
    description: 'Ping this endpoint to receive information about the health of the service.',
    tags: ['general'],
    security: [{ APIKeyAuth: [] }],
    responses: {
      '200': {
        description: 'Service is healthy.\n',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  version: Type.Optional(Type.String({ examples: ['v2.40.1'] })),
                  name: Type.Optional(Type.String({ examples: ['GoTrue'] })),
                  description: Type.Optional(
                    Type.String({
                      examples: ['GoTrue is a user registration and authentication API'],
                    }),
                  ),
                }),
              ),
            ),
          },
        },
      },
      '500': { description: 'Service is not healthy. Retriable with exponential backoff.\n' },
      '502': {
        description: 'Service is not healthy: infrastructure issue. Usually not retriable.\n',
      },
      '503': {
        description:
          'Service is not healthy: infrastrucutre issue. Retriable with exponential backoff.\n',
      },
      '504': {
        description:
          'Service is not healthy: request timed out. Retriable with exponential backoff.\n',
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
