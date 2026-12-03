import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListResourcesForWebACLRequestSchema } from '../components'

export const xAmzTargetAwswaf20190729ListResourcesForWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL',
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
      'x-amz-target': z.literal('AWSWAF_20190729.ListResourcesForWebACL'),
    }),
  ),
  sValidator('json', ListResourcesForWebACLRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
