import { Elysia } from 'elysia'
import {
  ArnSchema,
  AssociateDeviceWithRoomRequestSchema,
  AssociateDeviceWithRoomResponseSchema,
  ConcurrentModificationExceptionSchema,
  DeviceNotRegisteredExceptionSchema,
  LimitExceededExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessAssociatedevicewithroomModel } from './model'

export const xAmzTargetAlexaforbusinessAssociatedevicewithroom = new Elysia()
  .model({
    Arn: ArnSchema,
    AssociateDeviceWithRoomRequest: AssociateDeviceWithRoomRequestSchema,
    AssociateDeviceWithRoomResponse: AssociateDeviceWithRoomResponseSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeviceNotRegisteredException: DeviceNotRegisteredExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessAssociatedevicewithroomModel.AssociateDeviceWithRoomHeaders,
    body: 'AssociateDeviceWithRoomRequest',
    response: {
      200: 'AssociateDeviceWithRoomResponse',
      480: 'LimitExceededException',
      481: 'ConcurrentModificationException',
      482: 'DeviceNotRegisteredException',
    },
    detail: {
      tags: [],
      description:
        'Associates a device with a given room. This applies all the settings from the room profile to the device, and all the skills in any skill groups added to that room. This operation requires the device to be online, or else a manual sync is required. ',
      operationId: 'AssociateDeviceWithRoom',
    },
  })
