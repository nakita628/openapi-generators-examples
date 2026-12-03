import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateMetricAttributionRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeUpdateMetricAttributionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.UpdateMetricAttribution',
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
      'x-amz-target': "'AmazonPersonalize.UpdateMetricAttribution'",
    }),
  ),
  sValidator('json', UpdateMetricAttributionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
