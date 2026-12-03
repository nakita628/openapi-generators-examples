import { Elysia, t } from 'elysia'
import { ActionListqueuetagsModel } from './model'

export const actionListqueuetags = new Elysia()
  .get('/:AccountNumber/:QueueName/#Action=ListQueueTags', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ActionListqueuetagsModel.GET_ListQueueTagsParams,
    query: ActionListqueuetagsModel.GET_ListQueueTagsQuery,
    headers: ActionListqueuetagsModel.GET_ListQueueTagsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>List all cost allocation tags added to the specified Amazon SQS queue. For an overview, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-queue-tags.html">Tagging Your Amazon SQS Queues</a> in the <i>Amazon SQS Developer Guide</i>.</p> <note> <p>Cross-account permissions don\'t apply to this action. For more information, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-customer-managed-policy-examples.html#grant-cross-account-permissions-to-role-and-user-name">Grant cross-account permissions to a role and a username</a> in the <i>Amazon SQS Developer Guide</i>.</p> </note>',
      operationId: 'GET_ListQueueTags',
    },
  })
  .post('/#Action=ListQueueTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListqueuetagsModel.POST_ListQueueTagsQuery,
    headers: ActionListqueuetagsModel.POST_ListQueueTagsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>List all cost allocation tags added to the specified Amazon SQS queue. For an overview, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-queue-tags.html">Tagging Your Amazon SQS Queues</a> in the <i>Amazon SQS Developer Guide</i>.</p> <note> <p>Cross-account permissions don\'t apply to this action. For more information, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-customer-managed-policy-examples.html#grant-cross-account-permissions-to-role-and-user-name">Grant cross-account permissions to a role and a username</a> in the <i>Amazon SQS Developer Guide</i>.</p> </note>',
      operationId: 'POST_ListQueueTags',
    },
  })
