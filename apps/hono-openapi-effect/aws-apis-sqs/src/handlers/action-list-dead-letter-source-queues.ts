import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'text/xml': {
            schema: resolver(Schema.toStandardSchemaV1(ListDeadLetterSourceQueuesResultSchema)),
          },
        },
      },
      '480': {
        description: 'QueueDoesNotExist',
        content: {
          'text/xml': { schema: resolver(Schema.toStandardSchemaV1(QueueDoesNotExistSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
        Action: Schema.Literal('ListDeadLetterSourceQueues'),
        Version: Schema.Literal('2012-11-05'),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
