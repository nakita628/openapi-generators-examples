import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidTokenSchema,
  TaskDoesNotExistSchema,
  TaskTimedOutSchema,
  SendTaskSuccessOutputSchema,
  SendTaskSuccessInputSchema,
  InvalidOutputSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsSendTaskSuccessHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.SendTaskSuccess',
  describeRoute({
    operationId: 'SendTaskSuccess',
    description:
      'Used by activity workers and task states using the <a href="https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html#connect-wait-token">callback</a> pattern to report that the task identified by the <code>taskToken</code> completed successfully.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SendTaskSuccessOutputSchema) } },
      },
      '480': {
        description: 'TaskDoesNotExist',
        content: { 'application/json': { schema: resolver(TaskDoesNotExistSchema) } },
      },
      '481': {
        description: 'InvalidOutput',
        content: { 'application/json': { schema: resolver(InvalidOutputSchema) } },
      },
      '482': {
        description: 'InvalidToken',
        content: { 'application/json': { schema: resolver(InvalidTokenSchema) } },
      },
      '483': {
        description: 'TaskTimedOut',
        content: { 'application/json': { schema: resolver(TaskTimedOutSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSStepFunctions.SendTaskSuccess'),
    }),
  ),
  validator('json', SendTaskSuccessInputSchema),
  (c) => { throw new Error('Not implemented') },
)
