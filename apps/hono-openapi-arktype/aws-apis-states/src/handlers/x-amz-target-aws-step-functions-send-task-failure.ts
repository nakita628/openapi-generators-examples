import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidTokenSchema,
  SendTaskFailureOutputSchema,
  SendTaskFailureInputSchema,
  TaskDoesNotExistSchema,
  TaskTimedOutSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsSendTaskFailureHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.SendTaskFailure',
  describeRoute({
    operationId: 'SendTaskFailure',
    description:
      'Used by activity workers and task states using the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token">callback</a> pattern to report that the task identified by the <code>taskToken</code> failed.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SendTaskFailureOutputSchema) } },
      },
      '480': {
        description: 'TaskDoesNotExist',
        content: { 'application/json': { schema: resolver(TaskDoesNotExistSchema) } },
      },
      '481': {
        description: 'InvalidToken',
        content: { 'application/json': { schema: resolver(InvalidTokenSchema) } },
      },
      '482': {
        description: 'TaskTimedOut',
        content: { 'application/json': { schema: resolver(TaskTimedOutSchema) } },
      },
    },
  }),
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
      'x-amz-target': "'AWSStepFunctions.SendTaskFailure'",
    }),
  ),
  validator('json', SendTaskFailureInputSchema),
  (c) => { throw new Error('Not implemented') },
)
