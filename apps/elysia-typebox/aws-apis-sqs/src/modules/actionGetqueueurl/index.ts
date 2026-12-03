import { Elysia, t } from 'elysia'
import { ActionGetqueueurlModel } from './model'

export const actionGetqueueurl = new Elysia()
  .get('/#Action=GetQueueUrl', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetqueueurlModel.GET_GetQueueUrlQuery,
    headers: ActionGetqueueurlModel.GET_GetQueueUrlHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the URL of an existing Amazon SQS queue.</p> <p>To access a queue that belongs to another AWS account, use the <code>QueueOwnerAWSAccountId</code> parameter to specify the account ID of the queue\'s owner. The queue\'s owner must grant you permission to access the queue. For more information about shared queue access, see <code> <a>AddPermission</a> </code> or see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-writing-an-sqs-policy.html#write-messages-to-shared-queue">Allow Developers to Write Messages to a Shared Queue</a> in the <i>Amazon SQS Developer Guide</i>. </p>',
      operationId: 'GET_GetQueueUrl',
    },
  })
  .post('/#Action=GetQueueUrl', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetqueueurlModel.POST_GetQueueUrlQuery,
    headers: ActionGetqueueurlModel.POST_GetQueueUrlHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the URL of an existing Amazon SQS queue.</p> <p>To access a queue that belongs to another AWS account, use the <code>QueueOwnerAWSAccountId</code> parameter to specify the account ID of the queue\'s owner. The queue\'s owner must grant you permission to access the queue. For more information about shared queue access, see <code> <a>AddPermission</a> </code> or see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-writing-an-sqs-policy.html#write-messages-to-shared-queue">Allow Developers to Write Messages to a Shared Queue</a> in the <i>Amazon SQS Developer Guide</i>. </p>',
      operationId: 'POST_GetQueueUrl',
    },
  })
