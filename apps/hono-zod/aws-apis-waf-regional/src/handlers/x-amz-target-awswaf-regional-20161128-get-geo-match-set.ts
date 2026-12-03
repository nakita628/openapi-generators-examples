import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GetGeoMatchSetRequestSchema } from '../components'

export const xAmzTargetAwswafRegional20161128GetGeoMatchSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetGeoMatchSet',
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
      'x-amz-target': z.literal('AWSWAF_Regional_20161128.GetGeoMatchSet'),
    }),
  ),
  sValidator('json', GetGeoMatchSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
