import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { QueueDoesNotExistSchema, ListDeadLetterSourceQueuesResultSchema } from '../components'

export const actionListDeadLetterSourceQueuesHandler = new Hono().post(
  '/#Action=ListDeadLetterSourceQueues',
  describeRoute({
    operationId: 'POST_ListDeadLetterSourceQueues',
    description:
      '<p>Returns a list of your queues that have the <code>RedrivePolicy</code> queue attribute configured with a dead-letter queue.</p> <p> The <code>ListDeadLetterSourceQueues</code> methods supports pagination. Set parameter <code>MaxResults</code> in the request to specify the maximum number of results to be returned in the response. If you do not set <code>MaxResults</code>, the response includes a maximum of 1,000 results. If you set <code>MaxResults</code> and there are additional results to display, the response includes a value for <code>NextToken</code>. Use <code>NextToken</code> as a parameter in your next request to <code>ListDeadLetterSourceQueues</code> to receive the next page of results. </p> <p>For more information about using dead-letter queues, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html">Using Amazon SQS Dead-Letter Queues</a> in the <i>Amazon SQS Developer Guide</i>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'text/xml': { schema: resolver(ListDeadLetterSourceQueuesResultSchema) } },
      },
      '480': {
        description: 'QueueDoesNotExist',
        content: { 'text/xml': { schema: resolver(QueueDoesNotExistSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('ListDeadLetterSourceQueues'),
      Version: z.literal('2012-11-05'),
    }),
  ),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
