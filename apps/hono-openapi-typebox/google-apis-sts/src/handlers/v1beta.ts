import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GoogleIdentityStsV1betaExchangeTokenRequestSchema,
  GoogleIdentityStsV1betaExchangeTokenResponseSchema,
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

export const v1betaHandler = new Hono().post(
  '/v1beta/token',
  describeRoute({
    description:
      'Exchanges a credential for a Google OAuth 2.0 access token. The token asserts an external identity within a workload identity pool, or it applies a Credential Access Boundary to a Google access token. When you call this method, do not send the `Authorization` HTTP header in the request. This method does not require the `Authorization` header, and using the header can cause the request to fail.',
    operationId: 'sts.token',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(GoogleIdentityStsV1betaExchangeTokenResponseSchema),
            ),
          },
        },
        description: 'Successful response',
      },
    },
    tags: ['v1beta'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(GoogleIdentityStsV1betaExchangeTokenRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
