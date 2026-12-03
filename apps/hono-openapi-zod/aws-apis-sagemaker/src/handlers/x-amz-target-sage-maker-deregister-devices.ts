import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.DeregisterDevices'),
    }),
  ),
  validator('json', DeregisterDevicesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
