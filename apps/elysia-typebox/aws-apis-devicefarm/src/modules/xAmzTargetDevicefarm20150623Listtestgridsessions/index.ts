import { Elysia } from 'elysia'
import {
  ArgumentExceptionSchema,
  DateTimeSchema,
  DeviceFarmArnSchema,
  DoubleSchema,
  InternalServiceExceptionSchema,
  ListTestGridSessionsRequestSchema,
  ListTestGridSessionsResultSchema,
  MaxPageSizeSchema,
  NotFoundExceptionSchema,
  PaginationTokenSchema,
  StringSchema,
  TestGridSessionSchema,
  TestGridSessionStatusSchema,
  TestGridSessionsSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623ListtestgridsessionsModel } from './model'

export const xAmzTargetDevicefarm20150623Listtestgridsessions = new Elysia()
  .model({
    ArgumentException: ArgumentExceptionSchema,
    DateTime: DateTimeSchema,
    DeviceFarmArn: DeviceFarmArnSchema,
    Double: DoubleSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    ListTestGridSessionsRequest: ListTestGridSessionsRequestSchema,
    ListTestGridSessionsResult: ListTestGridSessionsResultSchema,
    MaxPageSize: MaxPageSizeSchema,
    NotFoundException: NotFoundExceptionSchema,
    PaginationToken: PaginationTokenSchema,
    String: StringSchema,
    TestGridSession: TestGridSessionSchema,
    TestGridSessionStatus: TestGridSessionStatusSchema,
    TestGridSessions: TestGridSessionsSchema,
  })
  .post(
    '/#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetDevicefarm20150623ListtestgridsessionsModel.ListTestGridSessionsQuery,
      headers: XAmzTargetDevicefarm20150623ListtestgridsessionsModel.ListTestGridSessionsHeaders,
      body: 'ListTestGridSessionsRequest',
      response: {
        200: 'ListTestGridSessionsResult',
        480: 'NotFoundException',
        481: 'ArgumentException',
        482: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description: 'Retrieves a list of sessions for a <a>TestGridProject</a>.',
        operationId: 'ListTestGridSessions',
      },
    },
  )
