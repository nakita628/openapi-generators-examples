import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListMonitorEvaluationsRequestSchema } from '../components'

export const xAmzTargetAmazonForecastListMonitorEvaluationsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListMonitorEvaluations',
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
      'x-amz-target': "'AmazonForecast.ListMonitorEvaluations'",
    }),
  ),
  sValidator('json', ListMonitorEvaluationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
