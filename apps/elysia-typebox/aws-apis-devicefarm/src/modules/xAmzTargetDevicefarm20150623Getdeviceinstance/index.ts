import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  BooleanSchema,
  DeviceInstanceSchema,
  GetDeviceInstanceRequestSchema,
  GetDeviceInstanceResultSchema,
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
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623GetdeviceinstanceModel } from './model'

export const xAmzTargetDevicefarm20150623Getdeviceinstance = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    Boolean: BooleanSchema,
    DeviceInstance: DeviceInstanceSchema,
    GetDeviceInstanceRequest: GetDeviceInstanceRequestSchema,
    GetDeviceInstanceResult: GetDeviceInstanceResultSchema,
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
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.GetDeviceInstance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623GetdeviceinstanceModel.GetDeviceInstanceHeaders,
    body: 'GetDeviceInstanceRequest',
    response: {
      200: 'GetDeviceInstanceResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description:
        'Returns information about a device instance that belongs to a private device fleet.',
      operationId: 'GetDeviceInstance',
    },
  })
