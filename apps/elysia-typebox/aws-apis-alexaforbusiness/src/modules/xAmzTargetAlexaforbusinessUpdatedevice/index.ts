import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  DeviceNameSchema,
  DeviceNotRegisteredExceptionSchema,
  NotFoundExceptionSchema,
  UpdateDeviceRequestSchema,
  UpdateDeviceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessUpdatedeviceModel } from './model'

export const xAmzTargetAlexaforbusinessUpdatedevice = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeviceName: DeviceNameSchema,
    DeviceNotRegisteredException: DeviceNotRegisteredExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    UpdateDeviceRequest: UpdateDeviceRequestSchema,
    UpdateDeviceResponse: UpdateDeviceResponseSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.UpdateDevice', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessUpdatedeviceModel.UpdateDeviceHeaders,
    body: 'UpdateDeviceRequest',
    response: {
      200: 'UpdateDeviceResponse',
      480: 'NotFoundException',
      481: 'ConcurrentModificationException',
      482: 'DeviceNotRegisteredException',
    },
    detail: {
      tags: [],
      description: 'Updates the device name by device ARN.',
      operationId: 'UpdateDevice',
    },
  })
