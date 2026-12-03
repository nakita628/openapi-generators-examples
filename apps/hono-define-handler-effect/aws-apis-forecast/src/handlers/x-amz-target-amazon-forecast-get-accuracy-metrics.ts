import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastGetAccuracyMetricsHandler } from '../routes'

export const xAmzTargetAmazonForecastGetAccuracyMetricsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.GetAccuracyMetrics',
  postXAmzTargetAmazonForecastGetAccuracyMetricsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
