import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SignedTokenRequestSchema,
  TokenDetailsSchema,
  TokenRequestSchema,
  ErrorResponse,
} from '../components'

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

export const keysHandler = new Hono().post(
  '/keys/:keyName/requestToken',
  describeRoute({
    description:
      'This is the means by which clients obtain access tokens to use the service. You can see how to construct an Ably TokenRequest in the [Ably TokenRequest spec](https://www.ably.io/documentation/rest-api/token-request-spec) documentation, although we recommend you use an Ably SDK rather to create a TokenRequest, as the construction of a TokenRequest is complex. The resulting token response object contains the token properties as defined in Ably TokenRequest spec. Authentication is not required if using a Signed TokenRequest.',
    operationId: 'requestAccessToken',
    responses: {
      '2XX': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TokenDetailsSchema)) },
          'application/x-msgpack': { schema: resolver(toStandardSchemaV1(TokenDetailsSchema)) },
        },
        description: 'OK',
      },
      default: ErrorResponse,
    },
    summary: 'Request an access token',
    tags: ['Authentication'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ keyName: Type.String() }))),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('msgpack'),
            Type.Literal('html'),
          ]),
        ),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
  ),
  validator('json', toStandardSchemaV1(Type.Union([TokenRequestSchema, SignedTokenRequestSchema]))),
  (c) => { throw new Error('Not implemented') },
)
