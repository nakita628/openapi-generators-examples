import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDescribeAutoPredictorHandler } from '../routes'

export const xAmzTargetAmazonForecastDescribeAutoPredictorHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribeAutoPredictor',
  postXAmzTargetAmazonForecastDescribeAutoPredictorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
