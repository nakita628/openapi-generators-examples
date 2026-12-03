import { Elysia } from 'elysia'
import {
  ArnSchema,
  ExecutionDoesNotExistSchema,
  InvalidArnSchema,
  SensitiveCauseSchema,
  SensitiveErrorSchema,
  StopExecutionInputSchema,
  StopExecutionOutputSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsStopexecutionModel } from './model'

export const xAmzTargetAwsstepfunctionsStopexecution = new Elysia()
  .model({
    Arn: ArnSchema,
    ExecutionDoesNotExist: ExecutionDoesNotExistSchema,
    InvalidArn: InvalidArnSchema,
    SensitiveCause: SensitiveCauseSchema,
    SensitiveError: SensitiveErrorSchema,
    StopExecutionInput: StopExecutionInputSchema,
    StopExecutionOutput: StopExecutionOutputSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.StopExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsstepfunctionsStopexecutionModel.StopExecutionHeaders,
    body: 'StopExecutionInput',
    response: {
      200: 'StopExecutionOutput',
      480: 'ExecutionDoesNotExist',
      481: 'InvalidArn',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Stops an execution.</p> <p>This API action is not supported by <code>EXPRESS</code> state machines.</p>',
      operationId: 'StopExecution',
    },
  })
