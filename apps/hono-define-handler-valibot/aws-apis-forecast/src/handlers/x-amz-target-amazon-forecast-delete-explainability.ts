import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDeleteExplainabilityHandler } from '../routes'

export const xAmzTargetAmazonForecastDeleteExplainabilityHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DeleteExplainability',
  postXAmzTargetAmazonForecastDeleteExplainabilityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
