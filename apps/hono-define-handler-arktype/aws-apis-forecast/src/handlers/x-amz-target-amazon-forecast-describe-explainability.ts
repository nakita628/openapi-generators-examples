import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDescribeExplainabilityHandler } from '../routes'

export const xAmzTargetAmazonForecastDescribeExplainabilityHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribeExplainability',
  postXAmzTargetAmazonForecastDescribeExplainabilityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
