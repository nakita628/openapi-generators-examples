import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSStepFunctions.SendTaskFailure'),
    }),
  ),
  validator('json', SendTaskFailureInputSchema),
  (c) => { throw new Error('Not implemented') },
)
