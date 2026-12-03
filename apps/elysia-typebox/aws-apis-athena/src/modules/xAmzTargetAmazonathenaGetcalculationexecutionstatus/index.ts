import { Elysia } from 'elysia'
import {
  CalculationExecutionIdSchema,
  CalculationExecutionStateSchema,
  CalculationStatisticsSchema,
  CalculationStatusSchema,
  DateSchema,
  DescriptionStringSchema,
  GetCalculationExecutionStatusRequestSchema,
  GetCalculationExecutionStatusResponseSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  LongSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaGetcalculationexecutionstatusModel } from './model'

export const xAmzTargetAmazonathenaGetcalculationexecutionstatus = new Elysia()
  .model({
    CalculationExecutionId: CalculationExecutionIdSchema,
    CalculationExecutionState: CalculationExecutionStateSchema,
    CalculationStatistics: CalculationStatisticsSchema,
    CalculationStatus: CalculationStatusSchema,
    Date: DateSchema,
    DescriptionString: DescriptionStringSchema,
    GetCalculationExecutionStatusRequest: GetCalculationExecutionStatusRequestSchema,
    GetCalculationExecutionStatusResponse: GetCalculationExecutionStatusResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Long: LongSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonathenaGetcalculationexecutionstatusModel.GetCalculationExecutionStatusHeaders,
    body: 'GetCalculationExecutionStatusRequest',
    response: {
      200: 'GetCalculationExecutionStatusResponse',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Gets the status of a current calculation.',
      operationId: 'GetCalculationExecutionStatus',
    },
  })
