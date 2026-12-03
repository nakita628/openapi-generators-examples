import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  DeviceAttributeSchema,
  DevicePoolSchema,
  DevicePoolTypeSchema,
  DevicePoolsSchema,
  IntegerSchema,
  LimitExceededExceptionSchema,
  ListDevicePoolsRequestSchema,
  ListDevicePoolsResultSchema,
  MessageSchema,
  NameSchema,
  NotFoundExceptionSchema,
  PaginationTokenSchema,
  RuleSchema,
  RuleOperatorSchema,
  RulesSchema,
  ServiceAccountExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623ListdevicepoolsModel } from './model'

export const xAmzTargetDevicefarm20150623Listdevicepools = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    DeviceAttribute: DeviceAttributeSchema,
    DevicePool: DevicePoolSchema,
    DevicePoolType: DevicePoolTypeSchema,
    DevicePools: DevicePoolsSchema,
    Integer: IntegerSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListDevicePoolsRequest: ListDevicePoolsRequestSchema,
    ListDevicePoolsResult: ListDevicePoolsResultSchema,
    Message: MessageSchema,
    Name: NameSchema,
    NotFoundException: NotFoundExceptionSchema,
    PaginationToken: PaginationTokenSchema,
    Rule: RuleSchema,
    RuleOperator: RuleOperatorSchema,
    Rules: RulesSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.ListDevicePools', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetDevicefarm20150623ListdevicepoolsModel.ListDevicePoolsQuery,
    headers: XAmzTargetDevicefarm20150623ListdevicepoolsModel.ListDevicePoolsHeaders,
    body: 'ListDevicePoolsRequest',
    response: {
      200: 'ListDevicePoolsResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Gets information about device pools.',
      operationId: 'ListDevicePools',
    },
  })
