import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.DisassociateDeviceFromRoom'),
    }),
  ),
  validator('json', DisassociateDeviceFromRoomRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
