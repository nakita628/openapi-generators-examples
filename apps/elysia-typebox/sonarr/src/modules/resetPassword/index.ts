import { Elysia, t } from 'elysia'
import { ResetPasswordModel } from './model'

export const resetPassword = new Elysia()
  .post('/reset-password/request', () => { throw new Error('Not implemented') }, {
    response: { 302: t.Void() },
    detail: { tags: ['Authentication'], operationId: 'postResetPasswordRequest' },
  })
  .post('/reset-password', ({ body }) => { throw new Error('Not implemented') }, {
    body: ResetPasswordModel.postResetPasswordBody,
    response: { 302: t.Void() },
    detail: { tags: ['Authentication'], operationId: 'postResetPassword' },
  })
