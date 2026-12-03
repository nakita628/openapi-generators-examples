import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TokenResponseSchema } from '../components'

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

export const oauthHandler = new Hono().post(
  '/oauth/token',
  describeRoute({
    description:
      'Creates a bearer token that enables an OAuth client to authenticate with the Zuora REST API. The OAuth client must have been created using the Zuora UI. See [Authentication](https://www.zuora.com/developer/api-reference/#section/Authentication) for more information.\n\n**Note:** When using this operation, do not set any authentication headers such as `Authorization`, `apiAccessKeyId`, or `apiSecretAccessKey`.\n\nYou should not use this operation to generate a large number of bearer tokens in a short period of time; each token should be used until it expires. If you receive a 429 Too Many Requests response when using this operation, reduce the frequency of requests. This endpoint is rate limited by IP address. The rate limit is 100 requests per minute.\n',
    operationId: 'createToken',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  access_token: 'c652cbc0ea384b9f81856a93a2a74538',
                  expires_in: 3599,
                  jti: 'c652cbc0ea384b9f81856a93a2a74539',
                  scope:
                    'user.7c4d5433dc234c369a01b9719ecd059f entity.1a2b7a37-3e7d-4cb3-b0e2-883de9e766cc entity.c92ed977-510c-4c48-9b51-8d5e848671e9 service.echo.read tenant.19',
                  token_type: 'bearer',
                },
              },
            },
          },
          'application/json; charset=utf-8': {
            schema: resolver(toStandardSchemaV1(TokenResponseSchema)),
          },
        },
        description: 'OK',
        headers: {
          'X-RateLimit-Limit-minute': {
            description:
              'The rate limit of this operation, in requests per minute. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Remaining-minute': {
            description:
              'The number of requests that you may make in the next minute. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
            schema: { type: 'integer' },
          },
          'Zuora-Request-Id': {
            description:
              'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
            schema: { maxLength: 36, minLength: 36, type: 'string' },
          },
          'Zuora-Track-Id': {
            description:
              'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
            schema: { maxLength: 64, type: 'string' },
          },
        },
      },
      '429': {
        description: 'Too Many Requests',
        headers: {
          'X-RateLimit-Limit-minute': {
            description:
              'The rate limit of this operation, in requests per minute. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Remaining-minute': {
            description:
              'The number of requests that you may make in the next minute. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
            schema: { type: 'integer' },
          },
          'Zuora-Request-Id': {
            description:
              'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
            schema: { maxLength: 36, minLength: 36, type: 'string' },
          },
          'Zuora-Track-Id': {
            description:
              'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
            schema: { maxLength: 64, type: 'string' },
          },
        },
      },
    },
    summary: 'Create an OAuth token',
    tags: ['OAuth'],
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({ 'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })) }),
    ),
  ),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        client_id: Type.String({
          minLength: 36,
          maxLength: 36,
          description: 'The Client ID of the OAuth client.\n',
        }),
        client_secret: Type.String({
          maxLength: 42,
          description: 'The Client Secret that was displayed when the OAuth client was created.\n',
        }),
        grant_type: Type.Literal('client_credentials', {
          description:
            'The OAuth grant type that will be used to generate the token. The value of this parameter must be `client_credentials`.\n',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
