import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidTokenSchema,
  TaskDoesNotExistSchema,
  TaskTimedOutSchema,
  SendTaskHeartbeatOutputSchema,
  SendTaskHeartbeatInputSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsSendTaskHeartbeatHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.SendTaskHeartbeat',
  describeRoute({
    operationId: 'SendTaskHeartbeat',
    description:
      '<p>Used by activity workers and task states using the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token">callback</a> pattern to report to Step Functions that the task represented by the specified <code>taskToken</code> is still making progress. This action resets the <code>Heartbeat</code> clock. The <code>Heartbeat</code> threshold is specified in the state machine\'s Amazon States Language definition (<code>HeartbeatSeconds</code>). This action does not in itself create an event in the execution history. However, if the task times out, the execution history contains an <code>ActivityTimedOut</code> entry for activities, or a <code>TaskTimedOut</code> entry for for tasks using the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-sync">job run</a> or <a href="https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token">callback</a> pattern.</p> <note> <p>The <code>Timeout</code> of a task, defined in the state machine\'s Amazon States Language definition, is its maximum allowed duration, regardless of the number of <a>SendTaskHeartbeat</a> requests received. Use <code>HeartbeatSeconds</code> to configure the timeout interval for heartbeats.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SendTaskHeartbeatOutputSchema)),
          },
        },
      },
      '480': {
        description: 'TaskDoesNotExist',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TaskDoesNotExistSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidToken',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidTokenSchema)) },
        },
      },
      '482': {
        description: 'TaskTimedOut',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskTimedOutSchema)) },
        },
      },
    },
  }),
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
        'x-amz-target': Schema.Literal('AWSStepFunctions.SendTaskHeartbeat'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(SendTaskHeartbeatInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
