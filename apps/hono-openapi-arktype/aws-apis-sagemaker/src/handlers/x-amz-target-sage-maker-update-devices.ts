import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.UpdateDevices'",
    }),
  ),
  validator('json', UpdateDevicesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
