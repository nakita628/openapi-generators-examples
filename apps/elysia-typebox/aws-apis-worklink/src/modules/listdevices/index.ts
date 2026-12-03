import { Elysia } from 'elysia'
import {
  DeviceStatusSchema,
  DeviceSummarySchema,
  DeviceSummaryListSchema,
  IdSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ListDevicesResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { ListdevicesModel } from './model'

export const listdevices = new Elysia()
  .model({
    DeviceStatus: DeviceStatusSchema,
    DeviceSummary: DeviceSummarySchema,
    DeviceSummaryList: DeviceSummaryListSchema,
    Id: IdSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListDevicesResponse: ListDevicesResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/listDevices', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListdevicesModel.ListDevicesQuery,
    headers: ListdevicesModel.ListDevicesHeaders,
    body: ListdevicesModel.ListDevicesBody,
    response: {
      200: 'ListDevicesResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a list of devices registered with the specified fleet.',
      operationId: 'ListDevices',
    },
  })
