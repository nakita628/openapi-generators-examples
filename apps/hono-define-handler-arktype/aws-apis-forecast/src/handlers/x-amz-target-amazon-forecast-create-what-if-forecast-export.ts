import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastCreateWhatIfForecastExportHandler } from '../routes'

export const xAmzTargetAmazonForecastCreateWhatIfForecastExportHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport',
  postXAmzTargetAmazonForecastCreateWhatIfForecastExportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
