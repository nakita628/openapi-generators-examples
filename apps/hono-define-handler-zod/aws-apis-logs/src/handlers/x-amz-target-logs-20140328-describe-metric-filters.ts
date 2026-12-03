import { Hono } from 'hono'
import { postXAmzTargetLogs20140328DescribeMetricFiltersHandler } from '../routes'

export const xAmzTargetLogs20140328DescribeMetricFiltersHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DescribeMetricFilters',
  postXAmzTargetLogs20140328DescribeMetricFiltersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
