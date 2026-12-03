import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListAvailableResourceMetricsRequestSchema } from '../components'

export const xAmzTargetPerformanceInsightsv20180227ListAvailableResourceMetricsHandler =
  new Hono().post(
    '/#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics',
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
        'x-amz-target': "'PerformanceInsightsv20180227.ListAvailableResourceMetrics'",
      }),
    ),
    sValidator('json', ListAvailableResourceMetricsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
