import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSStepFunctions.StopExecution'),
    }),
  ),
  validator('json', StopExecutionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
