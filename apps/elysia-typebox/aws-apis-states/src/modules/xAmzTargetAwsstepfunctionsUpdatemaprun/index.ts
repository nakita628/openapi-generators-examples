import { Elysia } from 'elysia'
import {
  InvalidArnSchema,
  LongArnSchema,
  MaxConcurrencySchema,
  ResourceNotFoundSchema,
  ToleratedFailureCountSchema,
  ToleratedFailurePercentageSchema,
  UpdateMapRunInputSchema,
  UpdateMapRunOutputSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsstepfunctionsUpdatemaprunModel } from './model'

export const xAmzTargetAwsstepfunctionsUpdatemaprun = new Elysia()
  .model({
    InvalidArn: InvalidArnSchema,
    LongArn: LongArnSchema,
    MaxConcurrency: MaxConcurrencySchema,
    ResourceNotFound: ResourceNotFoundSchema,
    ToleratedFailureCount: ToleratedFailureCountSchema,
    ToleratedFailurePercentage: ToleratedFailurePercentageSchema,
    UpdateMapRunInput: UpdateMapRunInputSchema,
    UpdateMapRunOutput: UpdateMapRunOutputSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSStepFunctions.UpdateMapRun', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsstepfunctionsUpdatemaprunModel.UpdateMapRunHeaders,
    body: 'UpdateMapRunInput',
    response: {
      200: 'UpdateMapRunOutput',
      480: 'ResourceNotFound',
      481: 'InvalidArn',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        "Updates an in-progress Map Run's configuration to include changes to the settings that control maximum concurrency and Map Run failure.",
      operationId: 'UpdateMapRun',
    },
  })
