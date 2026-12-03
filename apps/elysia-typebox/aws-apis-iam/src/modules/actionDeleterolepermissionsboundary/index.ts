import { Elysia, t } from 'elysia'
import { ActionDeleterolepermissionsboundaryModel } from './model'

export const actionDeleterolepermissionsboundary = new Elysia()
  .get('/#Action=DeleteRolePermissionsBoundary', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleterolepermissionsboundaryModel.GET_DeleteRolePermissionsBoundaryQuery,
    headers: ActionDeleterolepermissionsboundaryModel.GET_DeleteRolePermissionsBoundaryHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the permissions boundary for the specified IAM role. </p> <p>You cannot set the boundary for a service-linked role.</p> <important> <p>Deleting the permissions boundary for a role might increase its permissions. For example, it might allow anyone who assumes the role to perform all the actions granted in its permissions policies.</p> </important>',
      operationId: 'GET_DeleteRolePermissionsBoundary',
    },
  })
  .post('/#Action=DeleteRolePermissionsBoundary', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleterolepermissionsboundaryModel.POST_DeleteRolePermissionsBoundaryQuery,
    headers: ActionDeleterolepermissionsboundaryModel.POST_DeleteRolePermissionsBoundaryHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the permissions boundary for the specified IAM role. </p> <p>You cannot set the boundary for a service-linked role.</p> <important> <p>Deleting the permissions boundary for a role might increase its permissions. For example, it might allow anyone who assumes the role to perform all the actions granted in its permissions policies.</p> </important>',
      operationId: 'POST_DeleteRolePermissionsBoundary',
    },
  })
