import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DescribeFindingsRequestSchema } from '../components'

export const xAmzTargetInspectorServiceDescribeFindingsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeFindings',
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
      'x-amz-target': z.literal('InspectorService.DescribeFindings'),
    }),
  ),
  sValidator('json', DescribeFindingsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
