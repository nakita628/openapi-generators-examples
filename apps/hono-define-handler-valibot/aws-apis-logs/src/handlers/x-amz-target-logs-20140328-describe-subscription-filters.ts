import { Hono } from 'hono'
import { postXAmzTargetLogs20140328DescribeSubscriptionFiltersHandler } from '../routes'

export const xAmzTargetLogs20140328DescribeSubscriptionFiltersHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters',
  postXAmzTargetLogs20140328DescribeSubscriptionFiltersHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
