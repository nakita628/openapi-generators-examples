import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConcurrentModificationExceptionSchema,
  DeviceNotRegisteredExceptionSchema,
  DisassociateDeviceFromRoomResponseSchema,
  DisassociateDeviceFromRoomRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessDisassociateDeviceFromRoomHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom',
  describeRoute({
    operationId: 'DisassociateDeviceFromRoom',
    description:
      'Disassociates a device from its current room. The device continues to be connected to the Wi-Fi network and is still registered to the account. The device settings and skills are removed from the room.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DisassociateDeviceFromRoomResponseSchema) },
        },
      },
      '480': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '481': {
        description: 'DeviceNotRegisteredException',
        content: { 'application/json': { schema: resolver(DeviceNotRegisteredExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DisassociateDeviceFromRoom'",
    }),
  ),
  validator('json', DisassociateDeviceFromRoomRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
