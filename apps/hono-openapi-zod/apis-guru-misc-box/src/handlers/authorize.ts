import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const authorizeHandler = new Hono().get(
  '/authorize',
  describeRoute({
    description:
      "Authorize a user by sending them through the [Box](https://box.com)\nwebsite and request their permission to act on their behalf.\n\nThis is the first step when authenticating a user using\nOAuth 2.0. To request a user's authorization to use the Box APIs\non their behalf you will need to send a user to the URL with this\nformat.",
    operationId: 'get_authorize',
    responses: {
      '200': {
        content: { 'text/html': { schema: resolver(z.string()) } },
        description: 'Does not return any data, but rather should be used in the browser.',
      },
      default: {
        content: { 'text/html': { schema: resolver(z.string()) } },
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
    z.object({
      response_type: z.literal('code'),
      client_id: z.string(),
      redirect_uri: z.url().exactOptional(),
      state: z.string().exactOptional(),
      scope: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
