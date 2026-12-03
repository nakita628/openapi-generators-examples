import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDeleteExplainabilityExportHandler } from '../routes'

export const xAmzTargetAmazonForecastDeleteExplainabilityExportHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport',
  postXAmzTargetAmazonForecastDeleteExplainabilityExportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
