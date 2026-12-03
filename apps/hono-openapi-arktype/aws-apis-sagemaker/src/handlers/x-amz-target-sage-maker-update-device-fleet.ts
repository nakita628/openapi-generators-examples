import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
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
      'x-amz-target': "'SageMaker.UpdateDeviceFleet'",
    }),
  ),
  validator('json', UpdateDeviceFleetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
