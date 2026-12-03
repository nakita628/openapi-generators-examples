import { Elysia, t } from 'elysia'
import { PasswordResetSchema } from '../../components/schemas'
import { PasswordResetModel } from './model'

export const passwordReset = new Elysia()
  .model({ PasswordReset: PasswordResetSchema })
  .post('/password_reset', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: PasswordResetModel.password_reset_createQuery,
    body: 'PasswordReset',
    response: { 201: t.Void() },
    detail: { tags: ['password_reset'], operationId: 'password_reset_create' },
  })
