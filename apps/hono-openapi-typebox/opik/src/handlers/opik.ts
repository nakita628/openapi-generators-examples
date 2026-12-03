import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ValidatedTokenSchema } from '../components'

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

export const opikHandler = new Hono().post(
  '/opik/auth-oauth',
  describeRoute({
    tags: ['MCP OAuth'],
    summary: 'Validate OAuth Access Token',
    description: 'Introspects a bearer access token and returns the identity it resolves to',
    operationId: 'validateOAuthToken',
    responses: {
      '200': {
        description: 'Validated token identity',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidatedTokenSchema)) },
        },
      },
      '401': { description: 'Missing, malformed, or unknown access token' },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ authorization: Type.Optional(Type.String()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
