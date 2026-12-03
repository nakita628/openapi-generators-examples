import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DescribeAppsRequestSchema } from '../components'

export const xAmzTargetOpsWorks20130218DescribeAppsHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeApps',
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
      'x-amz-target': z.literal('OpsWorks_20130218.DescribeApps'),
    }),
  ),
  sValidator('json', DescribeAppsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
