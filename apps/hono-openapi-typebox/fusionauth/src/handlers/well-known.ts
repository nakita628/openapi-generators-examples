import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { JWKSResponseSchema, OpenIdConfigurationSchema } from '../components'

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

export const wellKnownHandler = new Hono()
  .get(
    '/.well-known/jwks.json',
    describeRoute({
      description:
        'Returns public keys used by FusionAuth to cryptographically verify JWTs using the JSON Web Key format.',
      operationId: 'retrieveJsonWebKeySetWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JWKSResponseSchema)) },
          },
        },
        default: { description: 'Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/.well-known/openid-configuration',
    describeRoute({
      description: 'Returns the well known OpenID Configuration JSON document',
      operationId: 'retrieveOpenIdConfigurationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OpenIdConfigurationSchema)) },
          },
        },
        default: { description: 'Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
