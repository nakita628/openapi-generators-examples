import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  AssociateDeviceWithNetworkProfileResponseSchema,
  AssociateDeviceWithNetworkProfileRequestSchema,
  DeviceNotRegisteredExceptionSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile',
  describeRoute({
    operationId: 'AssociateDeviceWithNetworkProfile',
    description: 'Associates a device with the specified network profile.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(AssociateDeviceWithNetworkProfileResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'NotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.AssociateDeviceWithNetworkProfile'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(AssociateDeviceWithNetworkProfileRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
