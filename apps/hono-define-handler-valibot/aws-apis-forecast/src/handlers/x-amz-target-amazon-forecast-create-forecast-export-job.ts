import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastCreateForecastExportJobHandler } from '../routes'

export const xAmzTargetAmazonForecastCreateForecastExportJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.CreateForecastExportJob',
  postXAmzTargetAmazonForecastCreateForecastExportJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
