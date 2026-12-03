import { Elysia } from 'elysia'
import {
  CalculationExecutionIdSchema,
  CalculationExecutionStateSchema,
  CalculationResultSchema,
  CalculationResultTypeSchema,
  CalculationStatisticsSchema,
  CalculationStatusSchema,
  DateSchema,
  DescriptionStringSchema,
  GetCalculationExecutionRequestSchema,
  GetCalculationExecutionResponseSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  LongSchema,
  ResourceNotFoundExceptionSchema,
  S3UriSchema,
  SessionIdSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaGetcalculationexecutionModel } from './model'

export const xAmzTargetAmazonathenaGetcalculationexecution = new Elysia()
  .model({
    CalculationExecutionId: CalculationExecutionIdSchema,
    CalculationExecutionState: CalculationExecutionStateSchema,
    CalculationResult: CalculationResultSchema,
    CalculationResultType: CalculationResultTypeSchema,
    CalculationStatistics: CalculationStatisticsSchema,
    CalculationStatus: CalculationStatusSchema,
    Date: DateSchema,
    DescriptionString: DescriptionStringSchema,
    GetCalculationExecutionRequest: GetCalculationExecutionRequestSchema,
    GetCalculationExecutionResponse: GetCalculationExecutionResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Long: LongSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Uri: S3UriSchema,
    SessionId: SessionIdSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.GetCalculationExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaGetcalculationexecutionModel.GetCalculationExecutionHeaders,
    body: 'GetCalculationExecutionRequest',
    response: {
      200: 'GetCalculationExecutionResponse',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Describes a previously submitted calculation execution.',
      operationId: 'GetCalculationExecution',
    },
  })
