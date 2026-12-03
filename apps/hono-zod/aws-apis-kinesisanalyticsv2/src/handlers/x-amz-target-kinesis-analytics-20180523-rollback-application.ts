import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RollbackApplicationRequestSchema } from '../components'

export const xAmzTargetKinesisAnalytics20180523RollbackApplicationHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.RollbackApplication',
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
      'x-amz-target': z.literal('KinesisAnalytics_20180523.RollbackApplication'),
    }),
  ),
  sValidator('json', RollbackApplicationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
