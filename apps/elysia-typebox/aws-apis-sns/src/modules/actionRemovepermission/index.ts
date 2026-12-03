import { Elysia, t } from 'elysia'
import { ActionRemovepermissionModel } from './model'

export const actionRemovepermission = new Elysia()
  .get('/#Action=RemovePermission', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemovepermissionModel.GET_RemovePermissionQuery,
    headers: ActionRemovepermissionModel.GET_RemovePermissionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Removes a statement from a topic's access control policy.</p> <note> <p>To remove the ability to change topic permissions, you must deny permissions to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetTopicAttributes</code> actions in your IAM policy.</p> </note>",
      operationId: 'GET_RemovePermission',
    },
  })
  .post('/#Action=RemovePermission', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemovepermissionModel.POST_RemovePermissionQuery,
    headers: ActionRemovepermissionModel.POST_RemovePermissionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Removes a statement from a topic's access control policy.</p> <note> <p>To remove the ability to change topic permissions, you must deny permissions to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetTopicAttributes</code> actions in your IAM policy.</p> </note>",
      operationId: 'POST_RemovePermission',
    },
  })
