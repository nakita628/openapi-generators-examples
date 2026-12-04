import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GenericErrorSchema, JsonWebKeySetSchema } from '../components'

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

export const wellKnownHandler = new Hono().get(
  '/.well-known/jwks.json',
  describeRoute({
    description:
      'This endpoint returns cryptographic keys that are required to, for example, verify signatures of ID Tokens.',
    operationId: 'getWellKnownJSONWebKeys',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(JsonWebKeySetSchema)) },
        },
        description: 'jsonWebKeySet',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
        },
        description: 'genericError',
      },
    },
    summary: 'Lists Cryptographic Keys',
    tags: ['api'],
  }),
  (c) => { throw new Error('Not implemented') },
)
