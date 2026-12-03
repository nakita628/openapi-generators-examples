import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastListWhatIfForecastsHandler } from '../routes'

export const xAmzTargetAmazonForecastListWhatIfForecastsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListWhatIfForecasts',
  postXAmzTargetAmazonForecastListWhatIfForecastsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
