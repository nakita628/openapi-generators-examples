import { Elysia, t } from 'elysia'
import { ActionPurgequeueModel } from './model'

export const actionPurgequeue = new Elysia()
  .get('/:AccountNumber/:QueueName/#Action=PurgeQueue', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ActionPurgequeueModel.GET_PurgeQueueParams,
    query: ActionPurgequeueModel.GET_PurgeQueueQuery,
    headers: ActionPurgequeueModel.GET_PurgeQueueHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Deletes available messages in a queue (including in-flight messages) specified by the <code>QueueURL</code> parameter.</p> <important> <p>When you use the <code>PurgeQueue</code> action, you can't retrieve any messages deleted from a queue.</p> <p>The message deletion process takes up to 60 seconds. We recommend waiting for 60 seconds regardless of your queue's size. </p> </important> <p>Messages sent to the queue <i>before</i> you call <code>PurgeQueue</code> might be received but are deleted within the next minute.</p> <p>Messages sent to the queue <i>after</i> you call <code>PurgeQueue</code> might be deleted while the queue is being purged.</p>",
      operationId: 'GET_PurgeQueue',
    },
  })
  .post('/#Action=PurgeQueue', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPurgequeueModel.POST_PurgeQueueQuery,
    headers: ActionPurgequeueModel.POST_PurgeQueueHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Deletes available messages in a queue (including in-flight messages) specified by the <code>QueueURL</code> parameter.</p> <important> <p>When you use the <code>PurgeQueue</code> action, you can't retrieve any messages deleted from a queue.</p> <p>The message deletion process takes up to 60 seconds. We recommend waiting for 60 seconds regardless of your queue's size. </p> </important> <p>Messages sent to the queue <i>before</i> you call <code>PurgeQueue</code> might be received but are deleted within the next minute.</p> <p>Messages sent to the queue <i>after</i> you call <code>PurgeQueue</code> might be deleted while the queue is being purged.</p>",
      operationId: 'POST_PurgeQueue',
    },
  })
