import { Elysia, t } from 'elysia'
import { AuthorizeModel } from './model'

export const authorize = new Elysia().get('/authorize', ({ query }) => { throw new Error('Not implemented') }, {
  query: AuthorizeModel.get_authorizeQuery,
  response: { 200: t.Void(), default: t.Void() },
  detail: {
    tags: ['Authorization'],
    summary: 'Authorize user',
    description:
      "Authorize a user by sending them through the [Box](https://box.com)\nwebsite and request their permission to act on their behalf.\n\nThis is the first step when authenticating a user using\nOAuth 2.0. To request a user's authorization to use the Box APIs\non their behalf you will need to send a user to the URL with this\nformat.",
    operationId: 'get_authorize',
  },
})
