import { Elysia } from 'elysia'
import {
  ArgumentExceptionSchema,
  DateTimeSchema,
  DeviceFarmArnSchema,
  InternalServiceExceptionSchema,
  ListTestGridSessionActionsRequestSchema,
  ListTestGridSessionActionsResultSchema,
  LongSchema,
  MaxPageSizeSchema,
  NotFoundExceptionSchema,
  PaginationTokenSchema,
  StringSchema,
  TestGridSessionActionSchema,
  TestGridSessionActionsSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623ListtestgridsessionactionsModel } from './model'

export const xAmzTargetDevicefarm20150623Listtestgridsessionactions = new Elysia()
  .model({
    ArgumentException: ArgumentExceptionSchema,
    DateTime: DateTimeSchema,
    DeviceFarmArn: DeviceFarmArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    ListTestGridSessionActionsRequest: ListTestGridSessionActionsRequestSchema,
    ListTestGridSessionActionsResult: ListTestGridSessionActionsResultSchema,
    Long: LongSchema,
    MaxPageSize: MaxPageSizeSchema,
    NotFoundException: NotFoundExceptionSchema,
    PaginationToken: PaginationTokenSchema,
    String: StringSchema,
    TestGridSessionAction: TestGridSessionActionSchema,
    TestGridSessionActions: TestGridSessionActionsSchema,
  })
  .post(
    '/#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessionActions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetDevicefarm20150623ListtestgridsessionactionsModel.ListTestGridSessionActionsQuery,
      headers:
        XAmzTargetDevicefarm20150623ListtestgridsessionactionsModel.ListTestGridSessionActionsHeaders,
      body: 'ListTestGridSessionActionsRequest',
      response: {
        200: 'ListTestGridSessionActionsResult',
        480: 'NotFoundException',
        481: 'ArgumentException',
        482: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description: 'Returns a list of the actions taken in a <a>TestGridSession</a>.',
        operationId: 'ListTestGridSessionActions',
      },
    },
  )
