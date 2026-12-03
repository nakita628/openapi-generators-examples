import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastUntagResourceHandler } from '../routes'

export const xAmzTargetAmazonForecastUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.UntagResource',
  postXAmzTargetAmazonForecastUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
