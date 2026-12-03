import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeRecommenderRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeDescribeRecommenderHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeRecommender',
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
      'x-amz-target': "'AmazonPersonalize.DescribeRecommender'",
    }),
  ),
  sValidator('json', DescribeRecommenderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
