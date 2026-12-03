import { Elysia } from 'elysia'
import { UsersModel } from './model'

export const users = new Elysia().get('/users/me', () => { throw new Error('Not implemented') }, {
  response: { 200: UsersModel.getUsersMeResponse200 },
  detail: {
    tags: ['Users'],
    summary: 'About Me',
    description:
      "Returns the user profile of the access token's owner. This could be useful if managing multiple accounts or confirming validity of a token.",
    operationId: 'get-users-me',
    security: [{ fdcAuth: ['oms'] }],
  },
})
