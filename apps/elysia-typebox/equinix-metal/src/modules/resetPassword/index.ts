import { Elysia, t } from 'elysia'
import { ErrorSchema, NewPasswordSchema } from '../../components/schemas'
import { ResetPasswordModel } from './model'

export const resetPassword = new Elysia()
  .model({ Error: ErrorSchema, NewPassword: NewPasswordSchema })
  .post('/reset-password', ({ query }) => { throw new Error('Not implemented') }, {
    query: ResetPasswordModel.createPasswordResetTokenQuery,
    response: { 201: t.Void(), 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['PasswordResetTokens'],
      summary: 'Create a password reset token',
      description: 'Creates a password reset token',
      operationId: 'createPasswordResetToken',
    },
  })
  .delete('/reset-password', () => { throw new Error('Not implemented') }, {
    response: { 201: 'NewPassword', 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['PasswordResetTokens'],
      summary: 'Reset current user password',
      description: 'Resets current user password.',
      operationId: 'resetPassword',
    },
  })
