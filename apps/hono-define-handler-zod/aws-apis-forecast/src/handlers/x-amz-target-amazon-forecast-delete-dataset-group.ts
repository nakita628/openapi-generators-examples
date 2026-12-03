import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDeleteDatasetGroupHandler } from '../routes'

export const xAmzTargetAmazonForecastDeleteDatasetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DeleteDatasetGroup',
  postXAmzTargetAmazonForecastDeleteDatasetGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
