import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDeleteWhatIfAnalysisHandler } from '../routes'

export const xAmzTargetAmazonForecastDeleteWhatIfAnalysisHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis',
  postXAmzTargetAmazonForecastDeleteWhatIfAnalysisHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
