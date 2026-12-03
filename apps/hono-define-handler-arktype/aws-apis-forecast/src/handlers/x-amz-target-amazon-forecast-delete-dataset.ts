import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDeleteDatasetHandler } from '../routes'

export const xAmzTargetAmazonForecastDeleteDatasetHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DeleteDataset',
  postXAmzTargetAmazonForecastDeleteDatasetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
