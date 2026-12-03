import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ResourceInUseSchema, UpdateDeviceFleetRequestSchema } from '../components'

export const xAmzTargetSageMakerUpdateDeviceFleetHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateDeviceFleet',
  describeRoute({
    operationId: 'UpdateDeviceFleet',
    description: 'Updates a fleet of devices.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceInUse',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ResourceInUseSchema)) },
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
        'x-amz-target': Schema.Literal('SageMaker.UpdateDeviceFleet'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateDeviceFleetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
