import { Elysia, t } from 'elysia'
import { ActionListdeadlettersourcequeuesModel } from './model'

export const actionListdeadlettersourcequeues = new Elysia()
  .get(
    '/:AccountNumber/:QueueName/#Action=ListDeadLetterSourceQueues',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ActionListdeadlettersourcequeuesModel.GET_ListDeadLetterSourceQueuesParams,
      query: ActionListdeadlettersourcequeuesModel.GET_ListDeadLetterSourceQueuesQuery,
      headers: ActionListdeadlettersourcequeuesModel.GET_ListDeadLetterSourceQueuesHeaders,
      response: { 200: t.Void(), 480: t.Void() },
      detail: {
        tags: [],
        description:
          '<p>Returns a list of your queues that have the <code>RedrivePolicy</code> queue attribute configured with a dead-letter queue.</p> <p> The <code>ListDeadLetterSourceQueues</code> methods supports pagination. Set parameter <code>MaxResults</code> in the request to specify the maximum number of results to be returned in the response. If you do not set <code>MaxResults</code>, the response includes a maximum of 1,000 results. If you set <code>MaxResults</code> and there are additional results to display, the response includes a value for <code>NextToken</code>. Use <code>NextToken</code> as a parameter in your next request to <code>ListDeadLetterSourceQueues</code> to receive the next page of results. </p> <p>For more information about using dead-letter queues, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html">Using Amazon SQS Dead-Letter Queues</a> in the <i>Amazon SQS Developer Guide</i>.</p>',
        operationId: 'GET_ListDeadLetterSourceQueues',
      },
    },
  )
  .post('/#Action=ListDeadLetterSourceQueues', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListdeadlettersourcequeuesModel.POST_ListDeadLetterSourceQueuesQuery,
    headers: ActionListdeadlettersourcequeuesModel.POST_ListDeadLetterSourceQueuesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of your queues that have the <code>RedrivePolicy</code> queue attribute configured with a dead-letter queue.</p> <p> The <code>ListDeadLetterSourceQueues</code> methods supports pagination. Set parameter <code>MaxResults</code> in the request to specify the maximum number of results to be returned in the response. If you do not set <code>MaxResults</code>, the response includes a maximum of 1,000 results. If you set <code>MaxResults</code> and there are additional results to display, the response includes a value for <code>NextToken</code>. Use <code>NextToken</code> as a parameter in your next request to <code>ListDeadLetterSourceQueues</code> to receive the next page of results. </p> <p>For more information about using dead-letter queues, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html">Using Amazon SQS Dead-Letter Queues</a> in the <i>Amazon SQS Developer Guide</i>.</p>',
      operationId: 'POST_ListDeadLetterSourceQueues',
    },
  })
