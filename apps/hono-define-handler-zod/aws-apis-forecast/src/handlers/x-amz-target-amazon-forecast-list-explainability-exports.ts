import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastListExplainabilityExportsHandler } from '../routes'

export const xAmzTargetAmazonForecastListExplainabilityExportsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListExplainabilityExports',
  postXAmzTargetAmazonForecastListExplainabilityExportsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
