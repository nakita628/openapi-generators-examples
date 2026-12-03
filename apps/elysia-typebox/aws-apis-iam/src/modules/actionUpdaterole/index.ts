import { Elysia, t } from 'elysia'
import { ActionUpdateroleModel } from './model'

export const actionUpdaterole = new Elysia()
  .get('/#Action=UpdateRole', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateroleModel.GET_UpdateRoleQuery,
    headers: ActionUpdateroleModel.GET_UpdateRoleHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Updates the description or maximum session duration setting of a role.',
      operationId: 'GET_UpdateRole',
    },
  })
  .post('/#Action=UpdateRole', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateroleModel.POST_UpdateRoleQuery,
    headers: ActionUpdateroleModel.POST_UpdateRoleHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Updates the description or maximum session duration setting of a role.',
      operationId: 'POST_UpdateRole',
    },
  })
