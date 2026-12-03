import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GetQueueAttributesResultSchema, InvalidAttributeNameSchema } from '../components'

export const actionGetQueueAttributesHandler = new Hono().post(
  '/#Action=GetQueueAttributes',
  describeRoute({
    operationId: 'POST_GetQueueAttributes',
    description:
      '<p>Gets attributes for the specified queue.</p> <note> <p>To determine whether a queue is <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues.html">FIFO</a>, you can check whether <code>QueueName</code> ends with the <code>.fifo</code> suffix.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'text/xml': { schema: resolver(GetQueueAttributesResultSchema) } },
      },
      '480': {
        description: 'InvalidAttributeName',
        content: { 'text/xml': { schema: resolver(InvalidAttributeNameSchema) } },
      },
    },
  }),
  validator('query', type({ Action: "'GetQueueAttributes'", Version: "'2012-11-05'" })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
