import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateRecommenderRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeUpdateRecommenderHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.UpdateRecommender',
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
      'x-amz-target': "'AmazonPersonalize.UpdateRecommender'",
    }),
  ),
  sValidator('json', UpdateRecommenderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
