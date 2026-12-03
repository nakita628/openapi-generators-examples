import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ArgumentExceptionSchema,
  NotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceAccountExceptionSchema,
  UpdateInstanceProfileResultSchema,
  UpdateInstanceProfileRequestSchema,
} from '../components'

export const xAmzTargetDeviceFarm20150623UpdateInstanceProfileHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.UpdateInstanceProfile',
  describeRoute({
    operationId: 'UpdateInstanceProfile',
    description: 'Updates information about an existing private device instance profile.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateInstanceProfileResultSchema)),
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
        'x-amz-target': Schema.Literal('DeviceFarm_20150623.UpdateInstanceProfile'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateInstanceProfileRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
