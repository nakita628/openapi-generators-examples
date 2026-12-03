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

export const oauthHandler = new Hono()
  .get(
    '/oauth/access_token',
    describeRoute({
      description: 'Returns an access token',
      operationId: 'getAccessToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OK',
        },
      },
      tags: ['Public'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          oauth_consumer_key: Type.String(),
          oauth_nonce: Type.String(),
          oauth_timestamp: Type.String({ pattern: '^[0-9]+$' }),
          oauth_signature_method: Type.String(),
          oauth_version: Type.String(),
          oauth_signature: Type.String(),
          oauth_verifier: Type.String(),
          oauth_token: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/request_token',
    describeRoute({
      description: 'Returns an oauth token and oauth token secret',
      operationId: 'getRequestToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OK',
        },
      },
      tags: ['Public'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          oauth_consumer_key: Type.String(),
          oauth_nonce: Type.String(),
          oauth_timestamp: Type.String({ pattern: '^[0-9]+$' }),
          oauth_signature_method: Type.String(),
          oauth_version: Type.String(),
          oauth_signature: Type.String(),
          oauth_callback: Type.String({ pattern: '^http.*$' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
