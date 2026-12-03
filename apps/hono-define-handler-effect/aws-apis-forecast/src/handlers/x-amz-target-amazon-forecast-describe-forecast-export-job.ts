import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDescribeForecastExportJobHandler } from '../routes'

export const xAmzTargetAmazonForecastDescribeForecastExportJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribeForecastExportJob',
  postXAmzTargetAmazonForecastDescribeForecastExportJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
