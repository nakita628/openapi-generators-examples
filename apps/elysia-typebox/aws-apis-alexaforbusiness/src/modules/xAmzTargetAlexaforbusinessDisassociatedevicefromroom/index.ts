import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  DeviceNotRegisteredExceptionSchema,
  DisassociateDeviceFromRoomRequestSchema,
  DisassociateDeviceFromRoomResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessDisassociatedevicefromroomModel } from './model'

export const xAmzTargetAlexaforbusinessDisassociatedevicefromroom = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeviceNotRegisteredException: DeviceNotRegisteredExceptionSchema,
    DisassociateDeviceFromRoomRequest: DisassociateDeviceFromRoomRequestSchema,
    DisassociateDeviceFromRoomResponse: DisassociateDeviceFromRoomResponseSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAlexaforbusinessDisassociatedevicefromroomModel.DisassociateDeviceFromRoomHeaders,
    body: 'DisassociateDeviceFromRoomRequest',
    response: {
      200: 'DisassociateDeviceFromRoomResponse',
      480: 'ConcurrentModificationException',
      481: 'DeviceNotRegisteredException',
    },
    detail: {
      tags: [],
      description:
        'Disassociates a device from its current room. The device continues to be connected to the Wi-Fi network and is still registered to the account. The device settings and skills are removed from the room.',
      operationId: 'DisassociateDeviceFromRoom',
    },
  })
