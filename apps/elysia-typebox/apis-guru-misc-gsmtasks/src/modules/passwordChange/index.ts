import { Elysia, t } from 'elysia'
import { PasswordChangeSchema } from '../../components/schemas'
import { PasswordChangeModel } from './model'

export const passwordChange = new Elysia()
  .model({ PasswordChange: PasswordChangeSchema })
  .post('/password_change', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: PasswordChangeModel.password_change_createQuery,
    body: 'PasswordChange',
    response: { 201: t.Void() },
    detail: {
      tags: ['password_change'],
      operationId: 'password_change_create',
      security: [{ tokenAuth: [] }],
    },
  })
