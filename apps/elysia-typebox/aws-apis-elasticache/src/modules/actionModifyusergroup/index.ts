import { Elysia, t } from 'elysia'
import { ActionModifyusergroupModel } from './model'

export const actionModifyusergroup = new Elysia()
  .get('/#Action=ModifyUserGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyusergroupModel.GET_ModifyUserGroupQuery,
    headers: ActionModifyusergroupModel.GET_ModifyUserGroupHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Changes the list of users that belong to the user group.',
      operationId: 'GET_ModifyUserGroup',
    },
  })
  .post('/#Action=ModifyUserGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyusergroupModel.POST_ModifyUserGroupQuery,
    headers: ActionModifyusergroupModel.POST_ModifyUserGroupHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Changes the list of users that belong to the user group.',
      operationId: 'POST_ModifyUserGroup',
    },
  })
