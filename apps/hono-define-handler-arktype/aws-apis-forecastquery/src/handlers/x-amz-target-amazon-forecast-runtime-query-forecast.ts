import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastRuntimeQueryForecastHandler } from '../routes'

export const xAmzTargetAmazonForecastRuntimeQueryForecastHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecastRuntime.QueryForecast',
  postXAmzTargetAmazonForecastRuntimeQueryForecastHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
