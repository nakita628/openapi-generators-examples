import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastCreatePredictorHandler } from '../routes'

export const xAmzTargetAmazonForecastCreatePredictorHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.CreatePredictor',
  postXAmzTargetAmazonForecastCreatePredictorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
