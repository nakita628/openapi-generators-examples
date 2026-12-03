import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  BooleanSchema,
  DeviceInstanceSchema,
  InstanceLabelsSchema,
  InstanceProfileSchema,
  InstanceStatusSchema,
  LimitExceededExceptionSchema,
  MessageSchema,
  NameSchema,
  NotFoundExceptionSchema,
  PackageIdsSchema,
  ServiceAccountExceptionSchema,
  StringSchema,
  UpdateDeviceInstanceRequestSchema,
  UpdateDeviceInstanceResultSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623UpdatedeviceinstanceModel } from './model'

export const xAmzTargetDevicefarm20150623Updatedeviceinstance = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    Boolean: BooleanSchema,
    DeviceInstance: DeviceInstanceSchema,
    InstanceLabels: InstanceLabelsSchema,
    InstanceProfile: InstanceProfileSchema,
    InstanceStatus: InstanceStatusSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Message: MessageSchema,
    Name: NameSchema,
    NotFoundException: NotFoundExceptionSchema,
    PackageIds: PackageIdsSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    String: StringSchema,
    UpdateDeviceInstanceRequest: UpdateDeviceInstanceRequestSchema,
    UpdateDeviceInstanceResult: UpdateDeviceInstanceResultSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.UpdateDeviceInstance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623UpdatedeviceinstanceModel.UpdateDeviceInstanceHeaders,
    body: 'UpdateDeviceInstanceRequest',
    response: {
      200: 'UpdateDeviceInstanceResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Updates information about a private device instance.',
      operationId: 'UpdateDeviceInstance',
    },
  })
