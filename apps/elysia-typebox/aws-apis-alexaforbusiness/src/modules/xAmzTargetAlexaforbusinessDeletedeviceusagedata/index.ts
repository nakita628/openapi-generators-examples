import { Elysia } from 'elysia'
import {
  ArnSchema,
  DeleteDeviceUsageDataRequestSchema,
  DeleteDeviceUsageDataResponseSchema,
  DeviceNotRegisteredExceptionSchema,
  DeviceUsageTypeSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessDeletedeviceusagedataModel } from './model'

export const xAmzTargetAlexaforbusinessDeletedeviceusagedata = new Elysia()
  .model({
    Arn: ArnSchema,
    DeleteDeviceUsageDataRequest: DeleteDeviceUsageDataRequestSchema,
    DeleteDeviceUsageDataResponse: DeleteDeviceUsageDataResponseSchema,
    DeviceNotRegisteredException: DeviceNotRegisteredExceptionSchema,
    DeviceUsageType: DeviceUsageTypeSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessDeletedeviceusagedataModel.DeleteDeviceUsageDataHeaders,
    body: 'DeleteDeviceUsageDataRequest',
    response: {
      200: 'DeleteDeviceUsageDataResponse',
      480: 'NotFoundException',
      481: 'DeviceNotRegisteredException',
      482: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        "When this action is called for a specified shared device, it allows authorized users to delete the device's entire previous history of voice input data and associated response data. This action can be called once every 24 hours for a specific shared device.",
      operationId: 'DeleteDeviceUsageData',
    },
  })
