import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({ Action: z.literal('GetQueueAttributes'), Version: z.literal('2012-11-05') }),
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
