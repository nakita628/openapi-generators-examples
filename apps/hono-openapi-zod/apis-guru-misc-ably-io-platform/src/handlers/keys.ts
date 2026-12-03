import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          'application/json': { schema: resolver(TokenDetailsSchema) },
          'application/x-msgpack': { schema: resolver(TokenDetailsSchema) },
        },
        description: 'OK',
      },
      default: ErrorResponse,
    },
    summary: 'Request an access token',
    tags: ['Authentication'],
  }),
  validator('param', z.object({ keyName: z.string() })),
  validator(
    'query',
    z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
  ),
  validator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
  validator('json', z.xor([TokenRequestSchema, SignedTokenRequestSchema])),
  (c) => { throw new Error('Not implemented') },
)
