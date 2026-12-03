import { Elysia } from 'elysia'
import { SessionModel } from './model'

export const session = new Elysia().post('/session/forgot_password.json', ({ body }) => { throw new Error('Not implemented') }, {
  body: SessionModel.sendPasswordResetEmailBody,
  response: { 200: SessionModel.sendPasswordResetEmailResponse200 },
  detail: {
    tags: ['Users'],
    summary: 'Send password reset email',
    operationId: 'sendPasswordResetEmail',
  },
})
