import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  UnsupportedOperationSchema,
  StartMessageMoveTaskResultSchema,
} from '../components'

export const actionStartMessageMoveTaskHandler = new Hono()
  .get(
    '/#Action=StartMessageMoveTask',
    describeRoute({
      operationId: 'GET_StartMessageMoveTask',
      description:
        '<p>Starts an asynchronous task to move messages from a specified source queue to a specified destination queue.</p> <note> <ul> <li> <p>This action is currently limited to supporting message redrive from queues that are configured as <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html">dead-letter queues (DLQs)</a> of other Amazon SQS queues only. Non-SQS queue sources of dead-letter queues, such as Lambda or Amazon SNS topics, are currently not supported.</p> </li> <li> <p>In dead-letter queues redrive context, the <code>StartMessageMoveTask</code> the source queue is the DLQ, while the destination queue can be the original source queue (from which the messages were driven to the dead-letter-queue), or a custom destination queue.</p> </li> <li> <p>Currently, only standard queues support redrive. FIFO queues don\'t support redrive.</p> </li> <li> <p>Only one active message movement task is supported per queue at any given time.</p> </li> </ul> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(StartMessageMoveTaskResultSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'text/xml': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'UnsupportedOperation',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        SourceArn: v.string(),
        DestinationArn: v.optional(v.string()),
        MaxNumberOfMessagesPerSecond: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Action: v.literal('StartMessageMoveTask'),
        Version: v.literal('2012-11-05'),
      }),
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
  .post(
    '/#Action=StartMessageMoveTask',
    describeRoute({
      operationId: 'POST_StartMessageMoveTask',
      description:
        '<p>Starts an asynchronous task to move messages from a specified source queue to a specified destination queue.</p> <note> <ul> <li> <p>This action is currently limited to supporting message redrive from queues that are configured as <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html">dead-letter queues (DLQs)</a> of other Amazon SQS queues only. Non-SQS queue sources of dead-letter queues, such as Lambda or Amazon SNS topics, are currently not supported.</p> </li> <li> <p>In dead-letter queues redrive context, the <code>StartMessageMoveTask</code> the source queue is the DLQ, while the destination queue can be the original source queue (from which the messages were driven to the dead-letter-queue), or a custom destination queue.</p> </li> <li> <p>Currently, only standard queues support redrive. FIFO queues don\'t support redrive.</p> </li> <li> <p>Only one active message movement task is supported per queue at any given time.</p> </li> </ul> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(StartMessageMoveTaskResultSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'text/xml': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'UnsupportedOperation',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('StartMessageMoveTask'), Version: v.literal('2012-11-05') }),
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
