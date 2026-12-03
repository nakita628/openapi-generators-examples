import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.UpdateDevices'),
    }),
  ),
  validator('json', UpdateDevicesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
