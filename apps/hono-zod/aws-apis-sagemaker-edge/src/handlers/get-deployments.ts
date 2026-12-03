import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getDeploymentsHandler = new Hono().post(
  '/GetDeployments',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      DeviceName: z
        .string()
        .regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
        .min(1)
        .max(63)
        .meta({
          description:
            'The unique name of the device you want to get the configuration of active deployments from.',
        }),
      DeviceFleetName: z
        .string()
        .regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
        .min(1)
        .max(63)
        .meta({ description: 'The name of the fleet that the device belongs to.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
