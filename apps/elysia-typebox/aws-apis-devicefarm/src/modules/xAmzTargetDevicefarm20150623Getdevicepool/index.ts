import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  DeviceAttributeSchema,
  DevicePoolSchema,
  DevicePoolTypeSchema,
  GetDevicePoolRequestSchema,
  GetDevicePoolResultSchema,
  IntegerSchema,
  LimitExceededExceptionSchema,
  MessageSchema,
  NameSchema,
  NotFoundExceptionSchema,
  RuleSchema,
  RuleOperatorSchema,
  RulesSchema,
  ServiceAccountExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623GetdevicepoolModel } from './model'

export const xAmzTargetDevicefarm20150623Getdevicepool = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    DeviceAttribute: DeviceAttributeSchema,
    DevicePool: DevicePoolSchema,
    DevicePoolType: DevicePoolTypeSchema,
    GetDevicePoolRequest: GetDevicePoolRequestSchema,
    GetDevicePoolResult: GetDevicePoolResultSchema,
    Integer: IntegerSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Message: MessageSchema,
    Name: NameSchema,
    NotFoundException: NotFoundExceptionSchema,
    Rule: RuleSchema,
    RuleOperator: RuleOperatorSchema,
    Rules: RulesSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.GetDevicePool', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623GetdevicepoolModel.GetDevicePoolHeaders,
    body: 'GetDevicePoolRequest',
    response: {
      200: 'GetDevicePoolResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Gets information about a device pool.',
      operationId: 'GetDevicePool',
    },
  })
