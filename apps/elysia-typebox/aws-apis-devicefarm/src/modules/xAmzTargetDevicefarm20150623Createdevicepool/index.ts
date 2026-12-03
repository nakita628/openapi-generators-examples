import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  CreateDevicePoolRequestSchema,
  CreateDevicePoolResultSchema,
  DeviceAttributeSchema,
  DevicePoolSchema,
  DevicePoolTypeSchema,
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
import { XAmzTargetDevicefarm20150623CreatedevicepoolModel } from './model'

export const xAmzTargetDevicefarm20150623Createdevicepool = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    CreateDevicePoolRequest: CreateDevicePoolRequestSchema,
    CreateDevicePoolResult: CreateDevicePoolResultSchema,
    DeviceAttribute: DeviceAttributeSchema,
    DevicePool: DevicePoolSchema,
    DevicePoolType: DevicePoolTypeSchema,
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
  .post('/#X-Amz-Target=DeviceFarm_20150623.CreateDevicePool', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623CreatedevicepoolModel.CreateDevicePoolHeaders,
    body: 'CreateDevicePoolRequest',
    response: {
      200: 'CreateDevicePoolResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: { tags: [], description: 'Creates a device pool.', operationId: 'CreateDevicePool' },
  })
