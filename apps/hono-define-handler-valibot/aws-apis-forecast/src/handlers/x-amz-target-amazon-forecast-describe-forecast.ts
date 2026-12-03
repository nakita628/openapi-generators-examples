import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDescribeForecastHandler } from '../routes'

export const xAmzTargetAmazonForecastDescribeForecastHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribeForecast',
  postXAmzTargetAmazonForecastDescribeForecastHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
