import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ListServicesRequestSchema,
  ListServicesResponseSchema,
  ServiceIdSchema,
  ServiceMaxResultsSchema,
  ServiceNameSchema,
  ServiceStatusSchema,
  ServiceSummarySchema,
  ServiceSummaryListSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerListservicesModel } from './model'

export const xAmzTargetApprunnerListservices = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListServicesRequest: ListServicesRequestSchema,
    ListServicesResponse: ListServicesResponseSchema,
    ServiceId: ServiceIdSchema,
    ServiceMaxResults: ServiceMaxResultsSchema,
    ServiceName: ServiceNameSchema,
    ServiceStatus: ServiceStatusSchema,
    ServiceSummary: ServiceSummarySchema,
    ServiceSummaryList: ServiceSummaryListSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AppRunner.ListServices', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetApprunnerListservicesModel.ListServicesQuery,
    headers: XAmzTargetApprunnerListservicesModel.ListServicesHeaders,
    body: 'ListServicesRequest',
    response: {
      200: 'ListServicesResponse',
      480: 'InvalidRequestException',
      481: 'InternalServiceErrorException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of running App Runner services in your Amazon Web Services account.',
      operationId: 'ListServices',
    },
  })
