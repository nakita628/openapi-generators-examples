import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeSubscriptionFiltersRequestSchema } from '../components'

export const xAmzTargetLogs20140328DescribeSubscriptionFiltersHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters',
  sValidator('query', type({ 'limit?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'Logs_20140328.DescribeSubscriptionFilters'",
    }),
  ),
  sValidator('json', DescribeSubscriptionFiltersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
