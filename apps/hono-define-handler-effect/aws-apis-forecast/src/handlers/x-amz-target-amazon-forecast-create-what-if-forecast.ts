import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastCreateWhatIfForecastHandler } from '../routes'

export const xAmzTargetAmazonForecastCreateWhatIfForecastHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.CreateWhatIfForecast',
  postXAmzTargetAmazonForecastCreateWhatIfForecastHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
