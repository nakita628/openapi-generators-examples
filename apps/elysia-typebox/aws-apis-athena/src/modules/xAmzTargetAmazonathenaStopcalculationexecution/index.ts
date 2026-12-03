import { Elysia } from 'elysia'
import {
  CalculationExecutionIdSchema,
  CalculationExecutionStateSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StopCalculationExecutionRequestSchema,
  StopCalculationExecutionResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaStopcalculationexecutionModel } from './model'

export const xAmzTargetAmazonathenaStopcalculationexecution = new Elysia()
  .model({
    CalculationExecutionId: CalculationExecutionIdSchema,
    CalculationExecutionState: CalculationExecutionStateSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StopCalculationExecutionRequest: StopCalculationExecutionRequestSchema,
    StopCalculationExecutionResponse: StopCalculationExecutionResponseSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.StopCalculationExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaStopcalculationexecutionModel.StopCalculationExecutionHeaders,
    body: 'StopCalculationExecutionRequest',
    response: {
      200: 'StopCalculationExecutionResponse',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Requests the cancellation of a calculation. A <code>StopCalculationExecution</code> call on a calculation that is already in a terminal state (for example, <code>STOPPED</code>, <code>FAILED</code>, or <code>COMPLETED</code>) succeeds but has no effect.</p> <note> <p>Cancelling a calculation is done on a best effort basis. If a calculation cannot be cancelled, you can be charged for its completion. If you are concerned about being charged for a calculation that cannot be cancelled, consider terminating the session in which the calculation is running.</p> </note>',
      operationId: 'StopCalculationExecution',
    },
  })
