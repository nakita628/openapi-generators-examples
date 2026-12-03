import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  BooleanSchema,
  DeviceInstanceSchema,
  DeviceInstancesSchema,
  InstanceLabelsSchema,
  InstanceProfileSchema,
  InstanceStatusSchema,
  IntegerSchema,
  LimitExceededExceptionSchema,
  ListDeviceInstancesRequestSchema,
  ListDeviceInstancesResultSchema,
  MessageSchema,
  NameSchema,
  NotFoundExceptionSchema,
  PackageIdsSchema,
  PaginationTokenSchema,
  ServiceAccountExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623ListdeviceinstancesModel } from './model'

export const xAmzTargetDevicefarm20150623Listdeviceinstances = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    Boolean: BooleanSchema,
    DeviceInstance: DeviceInstanceSchema,
    DeviceInstances: DeviceInstancesSchema,
    InstanceLabels: InstanceLabelsSchema,
    InstanceProfile: InstanceProfileSchema,
    InstanceStatus: InstanceStatusSchema,
    Integer: IntegerSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListDeviceInstancesRequest: ListDeviceInstancesRequestSchema,
    ListDeviceInstancesResult: ListDeviceInstancesResultSchema,
    Message: MessageSchema,
    Name: NameSchema,
    NotFoundException: NotFoundExceptionSchema,
    PackageIds: PackageIdsSchema,
    PaginationToken: PaginationTokenSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.ListDeviceInstances', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623ListdeviceinstancesModel.ListDeviceInstancesHeaders,
    body: 'ListDeviceInstancesRequest',
    response: {
      200: 'ListDeviceInstancesResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description:
        'Returns information about the private device instances associated with one or more AWS accounts.',
      operationId: 'ListDeviceInstances',
    },
  })
