import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { UpdateDevicesRequestSchema } from '../components'

export const xAmzTargetSageMakerUpdateDevicesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateDevices',
  describeRoute({
    operationId: 'UpdateDevices',
    description: 'Updates one or more devices in a fleet.',
    responses: { '200': { description: 'Success' } },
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
        'x-amz-target': Schema.Literal('SageMaker.UpdateDevices'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateDevicesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
