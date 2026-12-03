import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDeleteWhatIfForecastHandler } from '../routes'

export const xAmzTargetAmazonForecastDeleteWhatIfForecastHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DeleteWhatIfForecast',
  postXAmzTargetAmazonForecastDeleteWhatIfForecastHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
