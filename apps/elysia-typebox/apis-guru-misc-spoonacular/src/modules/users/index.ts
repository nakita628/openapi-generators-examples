import { Elysia, t } from 'elysia'
import { UsersModel } from './model'

export const users = new Elysia().post('/users/connect', ({ body }) => { throw new Error('Not implemented') }, {
  body: UsersModel.connectUserBody,
  response: { 200: UsersModel.connectUserResponse200, 401: t.Void(), 403: t.Void(), 404: t.Void() },
  detail: {
    tags: ['meal planning'],
    summary: 'Connect User',
    description:
      "In order to call user-specific endpoints, you need to connect your app's users to spoonacular users.",
    operationId: 'connectUser',
  },
})
