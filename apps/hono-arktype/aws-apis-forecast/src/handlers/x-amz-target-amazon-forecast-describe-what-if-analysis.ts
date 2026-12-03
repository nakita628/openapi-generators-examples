import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeWhatIfAnalysisRequestSchema } from '../components'

export const xAmzTargetAmazonForecastDescribeWhatIfAnalysisHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis',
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
      'x-amz-target': "'AmazonForecast.DescribeWhatIfAnalysis'",
    }),
  ),
  sValidator('json', DescribeWhatIfAnalysisRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
