import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastCreateMonitorHandler } from '../routes'

export const xAmzTargetAmazonForecastCreateMonitorHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.CreateMonitor',
  postXAmzTargetAmazonForecastCreateMonitorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
