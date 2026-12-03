import { Elysia, t } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia().get('/', () => { throw new Error('Not implemented') }, {
  response: { 200: RootModel.retrieveApiIndexResponse200, 401: t.Void(), 429: t.Void() },
  detail: {
    tags: ['Users'],
    summary: 'Retrieve the Current Credentials',
    description:
      "Return the API version, the scopes of the token that authenticated the request,\nand the authenticated user. Use it to check which scopes a token has.\n\nAuthentication is optional. `auth` is null unless the request uses a token or API\nkey. `user` is null for anonymous requests and for credentials that don't belong\nto a user, such as API keys and organization auth tokens.",
    operationId: 'retrieveApiIndex',
    security: [{ auth_token: [] }, {}],
  },
})
