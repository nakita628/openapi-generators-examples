import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastCreateForecastHandler } from '../routes'

export const xAmzTargetAmazonForecastCreateForecastHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.CreateForecast',
  postXAmzTargetAmazonForecastCreateForecastHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
