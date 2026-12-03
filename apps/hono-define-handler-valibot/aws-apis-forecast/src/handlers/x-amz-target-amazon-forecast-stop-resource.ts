import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastStopResourceHandler } from '../routes'

export const xAmzTargetAmazonForecastStopResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.StopResource',
  postXAmzTargetAmazonForecastStopResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
