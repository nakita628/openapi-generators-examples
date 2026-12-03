import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateApplicationRequestSchema } from '../components'

export const xAmzTargetKinesisAnalytics20150814CreateApplicationHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication',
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
      'x-amz-target': z.literal('KinesisAnalytics_20150814.CreateApplication'),
    }),
  ),
  sValidator('json', CreateApplicationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
