import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDeleteForecastExportJobHandler } from '../routes'

export const xAmzTargetAmazonForecastDeleteForecastExportJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DeleteForecastExportJob',
  postXAmzTargetAmazonForecastDeleteForecastExportJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
