import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastCreateDatasetImportJobHandler } from '../routes'

export const xAmzTargetAmazonForecastCreateDatasetImportJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.CreateDatasetImportJob',
  postXAmzTargetAmazonForecastCreateDatasetImportJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
