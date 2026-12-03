import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastListPredictorsHandler } from '../routes'

export const xAmzTargetAmazonForecastListPredictorsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListPredictors',
  postXAmzTargetAmazonForecastListPredictorsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
