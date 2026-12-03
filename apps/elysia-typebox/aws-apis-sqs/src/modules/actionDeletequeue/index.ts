import { Elysia, t } from 'elysia'
import { ActionDeletequeueModel } from './model'

export const actionDeletequeue = new Elysia()
  .get('/:AccountNumber/:QueueName/#Action=DeleteQueue', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ActionDeletequeueModel.GET_DeleteQueueParams,
    query: ActionDeletequeueModel.GET_DeleteQueueQuery,
    headers: ActionDeletequeueModel.GET_DeleteQueueHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the queue specified by the <code>QueueUrl</code>, regardless of the queue\'s contents.</p> <important> <p>Be careful with the <code>DeleteQueue</code> action: When you delete a queue, any messages in the queue are no longer available. </p> </important> <p>When you delete a queue, the deletion process takes up to 60 seconds. Requests you send involving that queue during the 60 seconds might succeed. For example, a <code> <a>SendMessage</a> </code> request might succeed, but after 60 seconds the queue and the message you sent no longer exist.</p> <p>When you delete a queue, you must wait at least 60 seconds before creating a queue with the same name.</p> <note> <p>Cross-account permissions don\'t apply to this action. For more information, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-customer-managed-policy-examples.html#grant-cross-account-permissions-to-role-and-user-name">Grant cross-account permissions to a role and a username</a> in the <i>Amazon SQS Developer Guide</i>.</p> <p>The delete operation uses the HTTP <code>GET</code> verb.</p> </note>',
      operationId: 'GET_DeleteQueue',
    },
  })
  .post('/#Action=DeleteQueue', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletequeueModel.POST_DeleteQueueQuery,
    headers: ActionDeletequeueModel.POST_DeleteQueueHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the queue specified by the <code>QueueUrl</code>, regardless of the queue\'s contents.</p> <important> <p>Be careful with the <code>DeleteQueue</code> action: When you delete a queue, any messages in the queue are no longer available. </p> </important> <p>When you delete a queue, the deletion process takes up to 60 seconds. Requests you send involving that queue during the 60 seconds might succeed. For example, a <code> <a>SendMessage</a> </code> request might succeed, but after 60 seconds the queue and the message you sent no longer exist.</p> <p>When you delete a queue, you must wait at least 60 seconds before creating a queue with the same name.</p> <note> <p>Cross-account permissions don\'t apply to this action. For more information, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-customer-managed-policy-examples.html#grant-cross-account-permissions-to-role-and-user-name">Grant cross-account permissions to a role and a username</a> in the <i>Amazon SQS Developer Guide</i>.</p> <p>The delete operation uses the HTTP <code>GET</code> verb.</p> </note>',
      operationId: 'POST_DeleteQueue',
    },
  })
