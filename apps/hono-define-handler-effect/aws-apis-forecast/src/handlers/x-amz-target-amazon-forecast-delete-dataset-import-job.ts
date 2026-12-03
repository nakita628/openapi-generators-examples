import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDeleteDatasetImportJobHandler } from '../routes'

export const xAmzTargetAmazonForecastDeleteDatasetImportJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DeleteDatasetImportJob',
  postXAmzTargetAmazonForecastDeleteDatasetImportJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
