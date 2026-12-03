import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastCreateExplainabilityHandler } from '../routes'

export const xAmzTargetAmazonForecastCreateExplainabilityHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.CreateExplainability',
  postXAmzTargetAmazonForecastCreateExplainabilityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
