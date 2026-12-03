import { Elysia } from 'elysia'
import {
  CalculationConfigurationSchema,
  CalculationExecutionIdSchema,
  CalculationExecutionStateSchema,
  CodeBlockSchema,
  DescriptionStringSchema,
  IdempotencyTokenSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SessionIdSchema,
  StartCalculationExecutionRequestSchema,
  StartCalculationExecutionResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaStartcalculationexecutionModel } from './model'

export const xAmzTargetAmazonathenaStartcalculationexecution = new Elysia()
  .model({
    CalculationConfiguration: CalculationConfigurationSchema,
    CalculationExecutionId: CalculationExecutionIdSchema,
    CalculationExecutionState: CalculationExecutionStateSchema,
    CodeBlock: CodeBlockSchema,
    DescriptionString: DescriptionStringSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SessionId: SessionIdSchema,
    StartCalculationExecutionRequest: StartCalculationExecutionRequestSchema,
    StartCalculationExecutionResponse: StartCalculationExecutionResponseSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.StartCalculationExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaStartcalculationexecutionModel.StartCalculationExecutionHeaders,
    body: 'StartCalculationExecutionRequest',
    response: {
      200: 'StartCalculationExecutionResponse',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Submits calculations for execution within a session. You can supply the code to run as an inline code block within the request.',
      operationId: 'StartCalculationExecution',
    },
  })
