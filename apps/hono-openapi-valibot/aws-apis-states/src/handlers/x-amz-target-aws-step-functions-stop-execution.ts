import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidArnSchema,
  ValidationExceptionSchema,
  ExecutionDoesNotExistSchema,
  StopExecutionOutputSchema,
  StopExecutionInputSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsStopExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.StopExecution',
  describeRoute({
    operationId: 'StopExecution',
    description:
      '<p>Stops an execution.</p> <p>This API action is not supported by <code>EXPRESS</code> state machines.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StopExecutionOutputSchema) } },
      },
      '480': {
        description: 'ExecutionDoesNotExist',
        content: { 'application/json': { schema: resolver(ExecutionDoesNotExistSchema) } },
      },
      '481': {
        description: 'InvalidArn',
        content: { 'application/json': { schema: resolver(InvalidArnSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSStepFunctions.StopExecution'),
    }),
  ),
  validator('json', StopExecutionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
