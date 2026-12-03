import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetCrawlerMetricsRequestSchema } from '../components'

export const xAmzTargetAwsGlueGetCrawlerMetricsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetCrawlerMetrics',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AWSGlue.GetCrawlerMetrics'",
    }),
  ),
  sValidator('json', GetCrawlerMetricsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
