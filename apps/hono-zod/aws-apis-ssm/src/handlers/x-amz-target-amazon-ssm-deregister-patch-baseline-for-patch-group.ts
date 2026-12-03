import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DeregisterPatchBaselineForPatchGroupRequestSchema } from '../components'

export const xAmzTargetAmazonSsmDeregisterPatchBaselineForPatchGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup',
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
      'x-amz-target': z.literal('AmazonSSM.DeregisterPatchBaselineForPatchGroup'),
    }),
  ),
  sValidator('json', DeregisterPatchBaselineForPatchGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
