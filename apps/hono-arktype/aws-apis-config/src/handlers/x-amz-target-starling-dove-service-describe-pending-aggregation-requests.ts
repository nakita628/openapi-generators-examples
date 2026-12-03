import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribePendingAggregationRequestsRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceDescribePendingAggregationRequestsHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribePendingAggregationRequests',
    sValidator('query', type({ 'Limit?': 'string', 'NextToken?': 'string' })),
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
        'x-amz-target': "'StarlingDoveService.DescribePendingAggregationRequests'",
      }),
    ),
    sValidator('json', DescribePendingAggregationRequestsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
