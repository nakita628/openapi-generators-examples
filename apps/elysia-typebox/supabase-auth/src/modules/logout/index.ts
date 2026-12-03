import { Elysia, t } from 'elysia'
import { ErrorSchemaSchema } from '../../components/schemas'
import { LogoutModel } from './model'

export const logout = new Elysia()
  .model({ ErrorSchema: ErrorSchemaSchema })
  .post('/logout', ({ query }) => { throw new Error('Not implemented') }, {
    query: LogoutModel.postLogoutQuery,
    response: { 204: t.Void(), 401: 'ErrorSchema' },
    detail: {
      tags: ['auth'],
      summary: 'Logs out a user.',
      operationId: 'postLogout',
      security: [{ APIKeyAuth: [], UserAuth: [] }],
    },
  })
