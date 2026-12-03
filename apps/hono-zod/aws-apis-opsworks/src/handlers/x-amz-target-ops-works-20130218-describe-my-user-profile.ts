import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const xAmzTargetOpsWorks20130218DescribeMyUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeMyUserProfile',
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
      'x-amz-target': z.literal('OpsWorks_20130218.DescribeMyUserProfile'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
