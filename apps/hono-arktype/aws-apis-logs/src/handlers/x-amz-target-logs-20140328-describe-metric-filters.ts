import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeMetricFiltersRequestSchema } from '../components'

export const xAmzTargetLogs20140328DescribeMetricFiltersHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DescribeMetricFilters',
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
      'x-amz-target': "'Logs_20140328.DescribeMetricFilters'",
    }),
  ),
  sValidator('json', DescribeMetricFiltersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
