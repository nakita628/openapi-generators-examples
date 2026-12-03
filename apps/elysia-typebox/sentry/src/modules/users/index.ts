import { Elysia, t } from 'elysia'
import { UsersModel } from './model'

export const users = new Elysia().get('/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
  params: UsersModel.retrieveUserDetailsParams,
  response: {
    200: UsersModel.retrieveUserDetailsResponse200,
    401: t.Void(),
    403: t.Void(),
    404: t.Void(),
  },
  detail: {
    tags: ['Users'],
    summary: "Retrieve a User's Details",
    description:
      "Return the authenticated user's account details, including email addresses,\ntwo-factor authenticators, SSO identities and preferences. Use `me` as the\n`user_id`.\n\nAny personal auth token or OAuth application token can call this endpoint for its\nown user, and no scope is required. Tokens can't read other users: requesting\nanother user's ID returns 403. Org auth tokens and integration tokens have no user\nand can't call it.",
    operationId: 'retrieveUserDetails',
    security: [{ auth_token: [] }],
  },
})
