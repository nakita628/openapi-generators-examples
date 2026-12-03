import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DeviceNotRegisteredExceptionSchema,
  AssociateDeviceWithRoomResponseSchema,
  AssociateDeviceWithRoomRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessAssociateDeviceWithRoomHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom',
  describeRoute({
    operationId: 'AssociateDeviceWithRoom',
    description:
      'Associates a device with a given room. This applies all the settings from the room profile to the device, and all the skills in any skill groups added to that room. This operation requires the device to be online, or else a manual sync is required. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AssociateDeviceWithRoomResponseSchema)),
          },
        },
      },
      '480': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
          },
        },
      },
      '482': {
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.AssociateDeviceWithRoom'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(AssociateDeviceWithRoomRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
