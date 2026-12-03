import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateAutoScalingConfigurationRequestSchema } from '../components'

export const xAmzTargetAppRunnerCreateAutoScalingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration',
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
      'x-amz-target': z.literal('AppRunner.CreateAutoScalingConfiguration'),
    }),
  ),
  sValidator('json', CreateAutoScalingConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
