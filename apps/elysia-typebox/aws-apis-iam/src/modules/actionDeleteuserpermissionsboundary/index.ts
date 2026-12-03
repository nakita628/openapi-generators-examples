import { Elysia, t } from 'elysia'
import { ActionDeleteuserpermissionsboundaryModel } from './model'

export const actionDeleteuserpermissionsboundary = new Elysia()
  .get('/#Action=DeleteUserPermissionsBoundary', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteuserpermissionsboundaryModel.GET_DeleteUserPermissionsBoundaryQuery,
    headers: ActionDeleteuserpermissionsboundaryModel.GET_DeleteUserPermissionsBoundaryHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the permissions boundary for the specified IAM user.</p> <important> <p>Deleting the permissions boundary for a user might increase its permissions by allowing the user to perform all the actions granted in its permissions policies. </p> </important>',
      operationId: 'GET_DeleteUserPermissionsBoundary',
    },
  })
  .post('/#Action=DeleteUserPermissionsBoundary', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteuserpermissionsboundaryModel.POST_DeleteUserPermissionsBoundaryQuery,
    headers: ActionDeleteuserpermissionsboundaryModel.POST_DeleteUserPermissionsBoundaryHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the permissions boundary for the specified IAM user.</p> <important> <p>Deleting the permissions boundary for a user might increase its permissions by allowing the user to perform all the actions granted in its permissions policies. </p> </important>',
      operationId: 'POST_DeleteUserPermissionsBoundary',
    },
  })
