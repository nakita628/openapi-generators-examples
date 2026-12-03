import { Elysia, t } from 'elysia'
import { UserSchema } from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({ User: UserSchema })
  .get('/user/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.userListQuery,
    response: {
      200: UserModel.userListResponse200,
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: { tags: [], summary: 'List users (admin only)', operationId: 'userList' },
  })
