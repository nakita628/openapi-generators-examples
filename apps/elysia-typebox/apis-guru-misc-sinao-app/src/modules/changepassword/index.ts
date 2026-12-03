import { Elysia, t } from 'elysia'
import { ChangepasswordModel } from './model'

export const changepassword = new Elysia().post('/changepassword', ({ query }) => { throw new Error('Not implemented') }, {
  query: ChangepasswordModel.authChangepasswordQuery,
  response: { 200: t.Void(), 422: t.Void() },
  detail: {
    tags: ['hidden'],
    summary: 'Change password',
    description: 'Change password by email forgotten_password_token',
    operationId: 'auth.changepassword',
    security: [{}],
  },
})
