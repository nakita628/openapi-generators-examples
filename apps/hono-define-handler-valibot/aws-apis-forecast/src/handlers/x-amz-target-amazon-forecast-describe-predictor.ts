import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDescribePredictorHandler } from '../routes'

export const xAmzTargetAmazonForecastDescribePredictorHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribePredictor',
  postXAmzTargetAmazonForecastDescribePredictorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
