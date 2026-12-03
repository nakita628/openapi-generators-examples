import { Elysia } from 'elysia'
import {
  ARNSchema,
  HoursOfOperationIdSchema,
  HoursOfOperationNameSchema,
  HoursOfOperationSummarySchema,
  HoursOfOperationSummaryListSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ListHoursOfOperationsResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { HoursOfOperationsSummaryModel } from './model'

export const hoursOfOperationsSummary = new Elysia()
  .model({
    ARN: ARNSchema,
    HoursOfOperationId: HoursOfOperationIdSchema,
    HoursOfOperationName: HoursOfOperationNameSchema,
    HoursOfOperationSummary: HoursOfOperationSummarySchema,
    HoursOfOperationSummaryList: HoursOfOperationSummaryListSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListHoursOfOperationsResponse: ListHoursOfOperationsResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .get('/hours-of-operations-summary/:InstanceId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: HoursOfOperationsSummaryModel.ListHoursOfOperationsParams,
    query: HoursOfOperationsSummaryModel.ListHoursOfOperationsQuery,
    headers: HoursOfOperationsSummaryModel.ListHoursOfOperationsHeaders,
    response: {
      200: 'ListHoursOfOperationsResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides information about the hours of operation for the specified Amazon Connect instance.</p> <p>For more information about hours of operation, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/set-hours-operation.html">Set the Hours of Operation for a Queue</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      operationId: 'ListHoursOfOperations',
    },
  })
