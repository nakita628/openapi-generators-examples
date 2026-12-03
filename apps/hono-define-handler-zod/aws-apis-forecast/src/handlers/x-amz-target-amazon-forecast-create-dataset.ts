import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastCreateDatasetHandler } from '../routes'

export const xAmzTargetAmazonForecastCreateDatasetHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.CreateDataset',
  postXAmzTargetAmazonForecastCreateDatasetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
