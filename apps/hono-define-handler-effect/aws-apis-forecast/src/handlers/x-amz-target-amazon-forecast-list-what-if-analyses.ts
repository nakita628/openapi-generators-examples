import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastListWhatIfAnalysesHandler } from '../routes'

export const xAmzTargetAmazonForecastListWhatIfAnalysesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListWhatIfAnalyses',
  postXAmzTargetAmazonForecastListWhatIfAnalysesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
