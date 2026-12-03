import { Elysia, t } from 'elysia'
import { ActionUntagqueueModel } from './model'

export const actionUntagqueue = new Elysia()
  .get('/:AccountNumber/:QueueName/#Action=UntagQueue', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ActionUntagqueueModel.GET_UntagQueueParams,
    query: ActionUntagqueueModel.GET_UntagQueueQuery,
    headers: ActionUntagqueueModel.GET_UntagQueueHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Remove cost allocation tags from the specified Amazon SQS queue. For an overview, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-queue-tags.html">Tagging Your Amazon SQS Queues</a> in the <i>Amazon SQS Developer Guide</i>.</p> <note> <p>Cross-account permissions don\'t apply to this action. For more information, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-customer-managed-policy-examples.html#grant-cross-account-permissions-to-role-and-user-name">Grant cross-account permissions to a role and a username</a> in the <i>Amazon SQS Developer Guide</i>.</p> </note>',
      operationId: 'GET_UntagQueue',
    },
  })
  .post('/#Action=UntagQueue', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUntagqueueModel.POST_UntagQueueQuery,
    headers: ActionUntagqueueModel.POST_UntagQueueHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Remove cost allocation tags from the specified Amazon SQS queue. For an overview, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-queue-tags.html">Tagging Your Amazon SQS Queues</a> in the <i>Amazon SQS Developer Guide</i>.</p> <note> <p>Cross-account permissions don\'t apply to this action. For more information, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-customer-managed-policy-examples.html#grant-cross-account-permissions-to-role-and-user-name">Grant cross-account permissions to a role and a username</a> in the <i>Amazon SQS Developer Guide</i>.</p> </note>',
      operationId: 'POST_UntagQueue',
    },
  })
