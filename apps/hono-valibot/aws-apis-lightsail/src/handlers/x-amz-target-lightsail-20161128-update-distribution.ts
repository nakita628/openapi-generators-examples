import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdateDistributionRequestSchema } from '../components'

export const xAmzTargetLightsail20161128UpdateDistributionHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.UpdateDistribution',
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Lightsail_20161128.UpdateDistribution'),
    }),
  ),
  sValidator('json', UpdateDistributionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
