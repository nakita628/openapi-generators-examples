import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDeleteResourceTreeHandler } from '../routes'

export const xAmzTargetAmazonForecastDeleteResourceTreeHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DeleteResourceTree',
  postXAmzTargetAmazonForecastDeleteResourceTreeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
