import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DateTimeSchema,
  ExecutionStatisticsSchema,
  ExpiredExceptionSchema,
  GetQueryStatisticsResponseSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NumberOfBytesSchema,
  NumberOfItemsSchema,
  NumberOfMillisecondsSchema,
  PlanningStatisticsSchema,
  StatisticsNotReadyYetExceptionSchema,
  ThrottledExceptionSchema,
} from '../../components/schemas'
import { GetquerystatisticsModel } from './model'

export const getquerystatistics = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DateTime: DateTimeSchema,
    ExecutionStatistics: ExecutionStatisticsSchema,
    ExpiredException: ExpiredExceptionSchema,
    GetQueryStatisticsResponse: GetQueryStatisticsResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NumberOfBytes: NumberOfBytesSchema,
    NumberOfItems: NumberOfItemsSchema,
    NumberOfMilliseconds: NumberOfMillisecondsSchema,
    PlanningStatistics: PlanningStatisticsSchema,
    StatisticsNotReadyYetException: StatisticsNotReadyYetExceptionSchema,
    ThrottledException: ThrottledExceptionSchema,
  })
  .post('/GetQueryStatistics', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetquerystatisticsModel.GetQueryStatisticsHeaders,
    body: GetquerystatisticsModel.GetQueryStatisticsBody,
    response: {
      200: 'GetQueryStatisticsResponse',
      480: 'StatisticsNotReadyYetException',
      481: 'InternalServiceException',
      482: 'InvalidInputException',
      483: 'AccessDeniedException',
      484: 'ExpiredException',
      485: 'ThrottledException',
    },
    detail: {
      tags: [],
      description: 'Retrieves statistics on the planning and execution of a query.',
      operationId: 'GetQueryStatistics',
    },
  })
