import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ResourceInUseSchema, DeleteDeviceFleetRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteDeviceFleetHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteDeviceFleet',
  describeRoute({
    operationId: 'DeleteDeviceFleet',
    description: 'Deletes a fleet.',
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
      'x-amz-target': "'SageMaker.DeleteDeviceFleet'",
    }),
  ),
  validator('json', DeleteDeviceFleetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
