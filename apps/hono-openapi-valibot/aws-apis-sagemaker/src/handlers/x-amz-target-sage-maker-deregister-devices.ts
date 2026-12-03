import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.DeregisterDevices'),
    }),
  ),
  validator('json', DeregisterDevicesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
