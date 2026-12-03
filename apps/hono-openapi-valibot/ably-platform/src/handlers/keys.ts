import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TokenRequestSchema,
  SignedTokenRequestSchema,
  TokenDetailsSchema,
  ErrorResponse,
} from '../components'

export const keysHandler = new Hono().post(
  '/keys/:keyName/requestToken',
  describeRoute({
    summary: 'Request an access token',
    operationId: 'requestAccessToken',
    description:
      'This is the means by which clients obtain access tokens to use the service. You can see how to construct an Ably TokenRequest in the [Ably TokenRequest spec](https://www.ably.io/documentation/rest-api/token-request-spec) documentation, although we recommend you use an Ably SDK rather to create a TokenRequest, as the construction of a TokenRequest is complex. The resulting token response object contains the token properties as defined in Ably TokenRequest spec. Authentication is not required if using a Signed TokenRequest.',
    tags: ['Authentication'],
    responses: {
      '2XX': {
        description: 'OK',
        content: {
          'application/json': { schema: resolver(TokenDetailsSchema) },
          'application/x-msgpack': { schema: resolver(TokenDetailsSchema) },
        },
      },
      default: ErrorResponse,
    },
  }),
  validator('param', v.object({ keyName: v.string() })),
  validator(
    'query',
    v.partial(v.object({ format: v.picklist(['json', 'jsonp', 'msgpack', 'html']) })),
  ),
  validator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
  validator('json', v.union([TokenRequestSchema, SignedTokenRequestSchema])),
  (c) => { throw new Error('Not implemented') },
)
