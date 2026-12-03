import { Elysia, t } from 'elysia'
import { ActionAddpermissionModel } from './model'

export const actionAddpermission = new Elysia()
  .get('/#Action=AddPermission', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAddpermissionModel.GET_AddPermissionQuery,
    headers: ActionAddpermissionModel.GET_AddPermissionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Adds a statement to a topic's access control policy, granting access for the specified Amazon Web Services accounts to the specified actions.</p> <note> <p>To remove the ability to change topic permissions, you must deny permissions to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetTopicAttributes</code> actions in your IAM policy.</p> </note>",
      operationId: 'GET_AddPermission',
    },
  })
  .post('/#Action=AddPermission', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAddpermissionModel.POST_AddPermissionQuery,
    headers: ActionAddpermissionModel.POST_AddPermissionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Adds a statement to a topic's access control policy, granting access for the specified Amazon Web Services accounts to the specified actions.</p> <note> <p>To remove the ability to change topic permissions, you must deny permissions to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetTopicAttributes</code> actions in your IAM policy.</p> </note>",
      operationId: 'POST_AddPermission',
    },
  })
