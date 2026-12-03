import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  BooleanSchema,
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
  UpdateDevicePoolRequestSchema,
  UpdateDevicePoolResultSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623UpdatedevicepoolModel } from './model'

export const xAmzTargetDevicefarm20150623Updatedevicepool = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    Boolean: BooleanSchema,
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
    UpdateDevicePoolRequest: UpdateDevicePoolRequestSchema,
    UpdateDevicePoolResult: UpdateDevicePoolResultSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.UpdateDevicePool', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623UpdatedevicepoolModel.UpdateDevicePoolHeaders,
    body: 'UpdateDevicePoolRequest',
    response: {
      200: 'UpdateDevicePoolResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description:
        'Modifies the name, description, and rules in a device pool given the attributes and the pool ARN. Rule updates are all-or-nothing, meaning they can only be updated as a whole (or not at all).',
      operationId: 'UpdateDevicePool',
    },
  })
