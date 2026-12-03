import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UntagResourceRequestSchema } from '../components'

export const xAmzTargetRoute53AutoNamingV20170314UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource',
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
      'x-amz-target': z.literal('Route53AutoNaming_v20170314.UntagResource'),
    }),
  ),
  sValidator('json', UntagResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
