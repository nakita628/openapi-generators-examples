import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastListExplainabilitiesHandler } from '../routes'

export const xAmzTargetAmazonForecastListExplainabilitiesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListExplainabilities',
  postXAmzTargetAmazonForecastListExplainabilitiesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
