import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const authorizeHandler = new Hono().get(
  '/authorize',
  describeRoute({
    description:
      "Authorize a user by sending them through the [Box](https://box.com)\nwebsite and request their permission to act on their behalf.\n\nThis is the first step when authenticating a user using\nOAuth 2.0. To request a user's authorization to use the Box APIs\non their behalf you will need to send a user to the URL with this\nformat.",
    operationId: 'get_authorize',
    responses: {
      '200': {
        content: { 'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Does not return any data, but rather should be used in the browser.',
      },
      default: {
        content: { 'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Does not return any data, but rather should be used in the browser.',
      },
    },
    security: [],
    servers: [
      {
        description: 'Server for client-side authentication',
        url: 'https://account.box.com/api/oauth2',
      },
    ],
    summary: 'Authorize user',
    tags: ['Authorization'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        response_type: Schema.Literal('code'),
        client_id: Schema.String,
        redirect_uri: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
        state: Schema.optionalKey(Schema.String),
        scope: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
