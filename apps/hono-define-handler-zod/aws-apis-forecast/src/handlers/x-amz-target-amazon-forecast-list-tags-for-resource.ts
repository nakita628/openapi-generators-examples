import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastListTagsForResourceHandler } from '../routes'

export const xAmzTargetAmazonForecastListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListTagsForResource',
  postXAmzTargetAmazonForecastListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
