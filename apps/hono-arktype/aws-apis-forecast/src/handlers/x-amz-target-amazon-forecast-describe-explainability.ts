import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeExplainabilityRequestSchema } from '../components'

export const xAmzTargetAmazonForecastDescribeExplainabilityHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribeExplainability',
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
      'x-amz-target': "'AmazonForecast.DescribeExplainability'",
    }),
  ),
  sValidator('json', DescribeExplainabilityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
