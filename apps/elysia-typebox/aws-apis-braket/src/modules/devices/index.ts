import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeviceArnSchema,
  DeviceStatusSchema,
  DeviceSummarySchema,
  DeviceSummaryListSchema,
  DeviceTypeSchema,
  InternalServiceExceptionSchema,
  SearchDevicesFilterSchema,
  SearchDevicesFilterNameStringSchema,
  SearchDevicesFilterValuesListSchema,
  SearchDevicesResponseSchema,
  StringSchema,
  String256Schema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DevicesModel } from './model'

export const devices = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeviceArn: DeviceArnSchema,
    DeviceStatus: DeviceStatusSchema,
    DeviceSummary: DeviceSummarySchema,
    DeviceSummaryList: DeviceSummaryListSchema,
    DeviceType: DeviceTypeSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    SearchDevicesFilter: SearchDevicesFilterSchema,
    SearchDevicesFilterNameString: SearchDevicesFilterNameStringSchema,
    SearchDevicesFilterValuesList: SearchDevicesFilterValuesListSchema,
    SearchDevicesResponse: SearchDevicesResponseSchema,
    String: StringSchema,
    String256: String256Schema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/devices', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: DevicesModel.SearchDevicesQuery,
    headers: DevicesModel.SearchDevicesHeaders,
    body: DevicesModel.SearchDevicesBody,
    response: {
      200: 'SearchDevicesResponse',
      480: 'AccessDeniedException',
      481: 'ThrottlingException',
      482: 'InternalServiceException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Searches for devices using the specified filters.',
      operationId: 'SearchDevices',
    },
  })
