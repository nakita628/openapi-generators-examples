import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CreateDevicePoolResultSchema,
  CreateDevicePoolRequestSchema,
  ArgumentExceptionSchema,
  NotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceAccountExceptionSchema,
} from '../components'

export const xAmzTargetDeviceFarm20150623CreateDevicePoolHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.CreateDevicePool',
  describeRoute({
    operationId: 'CreateDevicePool',
    description: 'Creates a device pool.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateDevicePoolResultSchema)),
          },
        },
      },
      '480': {
        description: 'ArgumentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ArgumentExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'NotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ServiceAccountException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceAccountExceptionSchema)),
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
        'x-amz-target': Schema.Literal('DeviceFarm_20150623.CreateDevicePool'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateDevicePoolRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
