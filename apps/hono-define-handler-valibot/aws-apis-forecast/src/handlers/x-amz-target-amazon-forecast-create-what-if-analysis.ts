import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastCreateWhatIfAnalysisHandler } from '../routes'

export const xAmzTargetAmazonForecastCreateWhatIfAnalysisHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.CreateWhatIfAnalysis',
  postXAmzTargetAmazonForecastCreateWhatIfAnalysisHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
