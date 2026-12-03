import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDeletePredictorHandler } from '../routes'

export const xAmzTargetAmazonForecastDeletePredictorHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DeletePredictor',
  postXAmzTargetAmazonForecastDeletePredictorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
