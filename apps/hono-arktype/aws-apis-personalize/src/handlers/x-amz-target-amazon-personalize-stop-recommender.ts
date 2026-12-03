import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StopRecommenderRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeStopRecommenderHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.StopRecommender',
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
      'x-amz-target': "'AmazonPersonalize.StopRecommender'",
    }),
  ),
  sValidator('json', StopRecommenderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
