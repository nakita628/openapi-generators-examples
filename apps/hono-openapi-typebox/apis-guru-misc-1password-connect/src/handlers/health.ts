import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ServiceDependencySchema } from '../components'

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
    operationId: 'GetServerHealth',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              WaitingForAPIRequest: {
                summary: 'API server waiting for first authenticated request',
                value: {
                  dependencies: [
                    { service: 'sync', status: 'TOKEN_NEEDED' },
                    {
                      message: 'Connected to./1password.sqlite',
                      service: 'sqlite',
                      status: 'ACTIVE',
                    },
                  ],
                  name: '1Password Connect API',
                  version: '1.2.1',
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  dependencies: Type.Optional(Type.Array(ServiceDependencySchema)),
                  name: Type.String(),
                  version: Type.String({ description: "The Connect server's version" }),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    servers: [{ url: 'http://localhost:8080' }],
    summary: 'Get state of the server and its dependencies.',
    tags: ['Health'],
  }),
  (c) => { throw new Error('Not implemented') },
)
