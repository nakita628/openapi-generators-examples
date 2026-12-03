import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastCreateExplainabilityExportHandler } from '../routes'

export const xAmzTargetAmazonForecastCreateExplainabilityExportHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.CreateExplainabilityExport',
  postXAmzTargetAmazonForecastCreateExplainabilityExportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
