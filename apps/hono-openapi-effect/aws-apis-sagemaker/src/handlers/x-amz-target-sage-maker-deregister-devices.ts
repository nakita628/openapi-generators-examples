import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DeregisterDevicesRequestSchema } from '../components'

export const xAmzTargetSageMakerDeregisterDevicesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeregisterDevices',
  describeRoute({
    operationId: 'DeregisterDevices',
    description:
      'Deregisters the specified devices. After you deregister a device, you will need to re-register the devices.',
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
        'x-amz-target': Schema.Literal('SageMaker.DeregisterDevices'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeregisterDevicesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
