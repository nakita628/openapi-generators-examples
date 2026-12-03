import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DisassociateDeviceFromRoomResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'DeviceNotRegisteredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeviceNotRegisteredExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AlexaForBusiness.DisassociateDeviceFromRoom'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DisassociateDeviceFromRoomRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
