import { Elysia } from 'elysia'
import {
  CalculationExecutionIdSchema,
  CalculationExecutionStateSchema,
  CalculationStatusSchema,
  CalculationSummarySchema,
  CalculationsListSchema,
  DateSchema,
  DescriptionStringSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListCalculationExecutionsRequestSchema,
  ListCalculationExecutionsResponseSchema,
  MaxCalculationsCountSchema,
  ResourceNotFoundExceptionSchema,
  SessionIdSchema,
  SessionManagerTokenSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaListcalculationexecutionsModel } from './model'

export const xAmzTargetAmazonathenaListcalculationexecutions = new Elysia()
  .model({
    CalculationExecutionId: CalculationExecutionIdSchema,
    CalculationExecutionState: CalculationExecutionStateSchema,
    CalculationStatus: CalculationStatusSchema,
    CalculationSummary: CalculationSummarySchema,
    CalculationsList: CalculationsListSchema,
    Date: DateSchema,
    DescriptionString: DescriptionStringSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListCalculationExecutionsRequest: ListCalculationExecutionsRequestSchema,
    ListCalculationExecutionsResponse: ListCalculationExecutionsResponseSchema,
    MaxCalculationsCount: MaxCalculationsCountSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SessionId: SessionIdSchema,
    SessionManagerToken: SessionManagerTokenSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.ListCalculationExecutions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonathenaListcalculationexecutionsModel.ListCalculationExecutionsQuery,
    headers: XAmzTargetAmazonathenaListcalculationexecutionsModel.ListCalculationExecutionsHeaders,
    body: 'ListCalculationExecutionsRequest',
    response: {
      200: 'ListCalculationExecutionsResponse',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Lists the calculations that have been submitted to a session in descending order. Newer calculations are listed first; older calculations are listed later.',
      operationId: 'ListCalculationExecutions',
    },
  })
