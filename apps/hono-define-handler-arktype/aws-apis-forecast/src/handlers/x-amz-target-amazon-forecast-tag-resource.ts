import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastTagResourceHandler } from '../routes'

export const xAmzTargetAmazonForecastTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.TagResource',
  postXAmzTargetAmazonForecastTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
