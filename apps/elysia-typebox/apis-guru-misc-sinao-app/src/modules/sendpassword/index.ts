import { Elysia, t } from 'elysia'
import { SendpasswordModel } from './model'

export const sendpassword = new Elysia().post('/sendpassword', ({ query }) => { throw new Error('Not implemented') }, {
  query: SendpasswordModel.authSendpasswordQuery,
  response: { 200: t.Void(), 422: t.Void() },
  detail: {
    tags: ['hidden'],
    summary: 'Password recover by email',
    description: 'Send a forgotten_password_token by email to recover password',
    operationId: 'auth.sendpassword',
    security: [{}],
  },
})
