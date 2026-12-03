import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
        content: { 'text/html': { schema: resolver(v.string()) } },
      },
      default: {
        description: 'Does not return any data, but rather should be used in the browser.',
        content: { 'text/html': { schema: resolver(v.string()) } },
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
    v.object({
      response_type: v.literal('code'),
      client_id: v.string(),
      redirect_uri: v.optional(v.pipe(v.string(), v.url())),
      state: v.optional(v.string()),
      scope: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
