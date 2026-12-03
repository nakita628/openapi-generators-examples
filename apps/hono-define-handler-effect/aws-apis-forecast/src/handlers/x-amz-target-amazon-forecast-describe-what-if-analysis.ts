import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDescribeWhatIfAnalysisHandler } from '../routes'

export const xAmzTargetAmazonForecastDescribeWhatIfAnalysisHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis',
  postXAmzTargetAmazonForecastDescribeWhatIfAnalysisHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
