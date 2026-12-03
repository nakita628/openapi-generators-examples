import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'text/xml': {
            schema: resolver(Schema.toStandardSchemaV1(GetQueueAttributesResultSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidAttributeName',
        content: {
          'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidAttributeNameSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        Action: Schema.Literal('GetQueueAttributes'),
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
