import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateBucketBundleRequestSchema } from '../components'

export const xAmzTargetLightsail20161128UpdateBucketBundleHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.UpdateBucketBundle',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.UpdateBucketBundle'",
    }),
  ),
  sValidator('json', UpdateBucketBundleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
