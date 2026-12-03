import { Elysia, t } from 'elysia'
import { PasswordResetConfirmSchema } from '../../components/schemas'
import { PasswordResetConfirmModel } from './model'

export const passwordResetConfirm = new Elysia()
  .model({ PasswordResetConfirm: PasswordResetConfirmSchema })
  .post('/password_reset_confirm', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: PasswordResetConfirmModel.password_reset_confirm_createQuery,
    body: 'PasswordResetConfirm',
    response: { 201: t.Void() },
    detail: { tags: ['password_reset_confirm'], operationId: 'password_reset_confirm_create' },
  })
