import { Elysia } from 'elysia'
import {
  DateTimeSchema,
  DescribeDeviceResponseSchema,
  DeviceManufacturerSchema,
  DeviceModelSchema,
  DeviceOperatingSystemNameSchema,
  DeviceOperatingSystemVersionSchema,
  DevicePatchLevelSchema,
  DeviceStatusSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
  UsernameSchema,
} from '../../components/schemas'
import { DescribedeviceModel } from './model'

export const describedevice = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    DescribeDeviceResponse: DescribeDeviceResponseSchema,
    DeviceManufacturer: DeviceManufacturerSchema,
    DeviceModel: DeviceModelSchema,
    DeviceOperatingSystemName: DeviceOperatingSystemNameSchema,
    DeviceOperatingSystemVersion: DeviceOperatingSystemVersionSchema,
    DevicePatchLevel: DevicePatchLevelSchema,
    DeviceStatus: DeviceStatusSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    Username: UsernameSchema,
  })
  .post('/describeDevice', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescribedeviceModel.DescribeDeviceHeaders,
    body: DescribedeviceModel.DescribeDeviceBody,
    response: {
      200: 'DescribeDeviceResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: "Provides information about a user's device.",
      operationId: 'DescribeDevice',
    },
  })
