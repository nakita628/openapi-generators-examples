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

export const authenticatorsHandler = new Hono().get(
  '/authenticators',
  describeRoute({
    description:
      'Response contains three members: installed, configured, and enabled.\n\ninstalled: The authenticator is implemented in Conjur and is available for configuration\nconfigured: The authenticator has a webservice in the DB that was loaded by policy\nenabled: The authenticator is enabled (in the DB or in the ENV) and is ready for authentication\n',
    operationId: 'getAuthenticators',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  configured: Type.Optional(
                    Type.Array(Type.String(), {
                      description: 'The authenticators configured on the Conjur server',
                      examples: [['authn']],
                    }),
                  ),
                  enabled: Type.Optional(
                    Type.Array(Type.String(), {
                      description: 'The authenticators enabled on the Conjur server',
                      examples: [['authn']],
                    }),
                  ),
                  installed: Type.Optional(
                    Type.Array(Type.String(), {
                      description: 'The authenticators installed on the Conjur server',
                      examples: [['authn']],
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Details about authenticators for this Conjur server',
      },
    },
    summary: 'Details about which authenticators are on the Conjur Server',
    tags: ['status'],
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
