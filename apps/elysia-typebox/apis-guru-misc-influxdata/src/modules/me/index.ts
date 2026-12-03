import { Elysia, t } from 'elysia'
import { ErrorSchema, PasswordResetBodySchema, UserResponseSchema } from '../../components/schemas'
import { MeModel } from './model'

export const me = new Elysia()
  .model({
    Error: ErrorSchema,
    PasswordResetBody: PasswordResetBodySchema,
    UserResponse: UserResponseSchema,
  })
  .get('/me', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: MeModel.GetMeHeaders,
    response: { 200: 'UserResponse', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve the currently authenticated user',
      operationId: 'GetMe',
    },
  })
  .put('/me/password', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MeModel.PutMePasswordHeaders,
    body: 'PasswordResetBody',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Update a password',
      operationId: 'PutMePassword',
      security: [{ BasicAuth: [] }],
    },
  })
