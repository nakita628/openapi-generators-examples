import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const authorizeHandler = new Hono().get(
  '/authorize',
  describeRoute({
    operationId: 'get_authorize',
    summary: 'Authorize user',
    description:
      "Authorize a user by sending them through the [Box](https://box.com)\nwebsite and request their permission to act on their behalf.\n\nThis is the first step when authenticating a user using\nOAuth 2.0. To request a user's authorization to use the Box APIs\non their behalf you will need to send a user to the URL with this\nformat.",
    responses: {
      '200': {
        description: 'Does not return any data, but rather should be used in the browser.',
        content: { 'text/html': { schema: resolver(type('string')) } },
      },
      default: {
        description: 'Does not return any data, but rather should be used in the browser.',
        content: { 'text/html': { schema: resolver(type('string')) } },
      },
    },
    security: [],
    servers: [
      {
        url: 'https://account.box.com/api/oauth2',
        description: 'Server for client-side authentication.',
      },
    ],
    tags: ['Authorization'],
  }),
  validator(
    'query',
    type({
      response_type: "'code'",
      client_id: 'string',
      'redirect_uri?': 'string.url',
      'state?': 'string',
      'scope?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
