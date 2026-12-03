import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDeleteMonitorHandler } from '../routes'

export const xAmzTargetAmazonForecastDeleteMonitorHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DeleteMonitor',
  postXAmzTargetAmazonForecastDeleteMonitorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
