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

export const infoHandler = new Hono().get(
  '/info',
  describeRoute({
    description:
      'Information about the Conjur Enterprise node which was queried against.\n\nIncludes authenticator info, release/version info, configuration details,\ninternal services, and role information.\n',
    operationId: 'info',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  authenticators: Type.Optional(
                    Type.Object({
                      configured: Type.Optional(Type.Array(Type.String())),
                      enabled: Type.Optional(Type.Array(Type.String())),
                      installed: Type.Optional(Type.Array(Type.String())),
                    }),
                  ),
                  configuration: Type.Optional(Type.Object({})),
                  container: Type.Optional(Type.String()),
                  release: Type.Optional(Type.String()),
                  role: Type.Optional(Type.String()),
                  services: Type.Optional(Type.Object({})),
                  version: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'info',
      },
    },
    summary: 'Basic information about the Conjur Enterprise server',
    tags: ['status'],
  }),
  (c) => { throw new Error('Not implemented') },
)
