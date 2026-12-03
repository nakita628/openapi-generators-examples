import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDeleteWhatIfForecastExportHandler } from '../routes'

export const xAmzTargetAmazonForecastDeleteWhatIfForecastExportHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DeleteWhatIfForecastExport',
  postXAmzTargetAmazonForecastDeleteWhatIfForecastExportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
