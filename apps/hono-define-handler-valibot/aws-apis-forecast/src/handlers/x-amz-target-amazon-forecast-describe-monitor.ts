import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDescribeMonitorHandler } from '../routes'

export const xAmzTargetAmazonForecastDescribeMonitorHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribeMonitor',
  postXAmzTargetAmazonForecastDescribeMonitorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
