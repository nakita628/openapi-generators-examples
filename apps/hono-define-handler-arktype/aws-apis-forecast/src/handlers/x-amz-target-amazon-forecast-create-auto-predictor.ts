import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastCreateAutoPredictorHandler } from '../routes'

export const xAmzTargetAmazonForecastCreateAutoPredictorHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.CreateAutoPredictor',
  postXAmzTargetAmazonForecastCreateAutoPredictorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
