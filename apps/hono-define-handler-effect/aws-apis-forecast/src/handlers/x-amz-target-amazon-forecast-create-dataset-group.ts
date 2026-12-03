import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastCreateDatasetGroupHandler } from '../routes'

export const xAmzTargetAmazonForecastCreateDatasetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.CreateDatasetGroup',
  postXAmzTargetAmazonForecastCreateDatasetGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
