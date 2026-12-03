import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastListForecastsHandler } from '../routes'

export const xAmzTargetAmazonForecastListForecastsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListForecasts',
  postXAmzTargetAmazonForecastListForecastsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
