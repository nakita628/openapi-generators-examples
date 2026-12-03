import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastListWhatIfForecastExportsHandler } from '../routes'

export const xAmzTargetAmazonForecastListWhatIfForecastExportsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListWhatIfForecastExports',
  postXAmzTargetAmazonForecastListWhatIfForecastExportsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
