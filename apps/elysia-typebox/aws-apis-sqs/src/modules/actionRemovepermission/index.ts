import { Elysia, t } from 'elysia'
import { ActionRemovepermissionModel } from './model'

export const actionRemovepermission = new Elysia()
  .get('/:AccountNumber/:QueueName/#Action=RemovePermission', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ActionRemovepermissionModel.GET_RemovePermissionParams,
    query: ActionRemovepermissionModel.GET_RemovePermissionQuery,
    headers: ActionRemovepermissionModel.GET_RemovePermissionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Revokes any permissions in the queue policy that matches the specified <code>Label</code> parameter.</p> <note> <ul> <li> <p>Only the owner of a queue can remove permissions from it.</p> </li> <li> <p>Cross-account permissions don\'t apply to this action. For more information, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-customer-managed-policy-examples.html#grant-cross-account-permissions-to-role-and-user-name">Grant cross-account permissions to a role and a username</a> in the <i>Amazon SQS Developer Guide</i>.</p> </li> <li> <p>To remove the ability to change queue permissions, you must deny permission to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetQueueAttributes</code> actions in your IAM policy.</p> </li> </ul> </note>',
      operationId: 'GET_RemovePermission',
    },
  })
  .post('/#Action=RemovePermission', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemovepermissionModel.POST_RemovePermissionQuery,
    headers: ActionRemovepermissionModel.POST_RemovePermissionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Revokes any permissions in the queue policy that matches the specified <code>Label</code> parameter.</p> <note> <ul> <li> <p>Only the owner of a queue can remove permissions from it.</p> </li> <li> <p>Cross-account permissions don\'t apply to this action. For more information, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-customer-managed-policy-examples.html#grant-cross-account-permissions-to-role-and-user-name">Grant cross-account permissions to a role and a username</a> in the <i>Amazon SQS Developer Guide</i>.</p> </li> <li> <p>To remove the ability to change queue permissions, you must deny permission to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetQueueAttributes</code> actions in your IAM policy.</p> </li> </ul> </note>',
      operationId: 'POST_RemovePermission',
    },
  })
