import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDeleteForecastHandler } from '../routes'

export const xAmzTargetAmazonForecastDeleteForecastHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DeleteForecast',
  postXAmzTargetAmazonForecastDeleteForecastHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
