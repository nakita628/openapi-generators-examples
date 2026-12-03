import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartRecommenderRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeStartRecommenderHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.StartRecommender',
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
      'x-amz-target': "'AmazonPersonalize.StartRecommender'",
    }),
  ),
  sValidator('json', StartRecommenderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
