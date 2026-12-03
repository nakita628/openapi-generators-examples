import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastListMonitorsHandler } from '../routes'

export const xAmzTargetAmazonForecastListMonitorsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListMonitors',
  postXAmzTargetAmazonForecastListMonitorsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
