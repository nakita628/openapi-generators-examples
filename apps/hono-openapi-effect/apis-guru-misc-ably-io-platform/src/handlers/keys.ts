import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  SignedTokenRequestSchema,
  TokenDetailsSchema,
  TokenRequestSchema,
  ErrorResponse,
} from '../components'

export const keysHandler = new Hono().post(
  '/keys/:keyName/requestToken',
  describeRoute({
    description:
      'This is the means by which clients obtain access tokens to use the service. You can see how to construct an Ably TokenRequest in the [Ably TokenRequest spec](https://www.ably.io/documentation/rest-api/token-request-spec) documentation, although we recommend you use an Ably SDK rather to create a TokenRequest, as the construction of a TokenRequest is complex. The resulting token response object contains the token properties as defined in Ably TokenRequest spec. Authentication is not required if using a Signed TokenRequest.',
    operationId: 'requestAccessToken',
    responses: {
      '2XX': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenDetailsSchema)) },
          'application/x-msgpack': {
            schema: resolver(Schema.toStandardSchemaV1(TokenDetailsSchema)),
          },
        },
        description: 'OK',
      },
      default: ErrorResponse,
    },
    summary: 'Request an access token',
    tags: ['Authentication'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ keyName: Schema.String }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(Schema.Union([TokenRequestSchema, SignedTokenRequestSchema])),
  ),
  (c) => { throw new Error('Not implemented') },
)
