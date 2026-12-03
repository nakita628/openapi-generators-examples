import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator(
    'query',
    v.object({ Action: v.literal('GetQueueAttributes'), Version: v.literal('2012-11-05') }),
  ),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
