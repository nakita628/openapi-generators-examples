import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastUpdateDatasetGroupHandler } from '../routes'

export const xAmzTargetAmazonForecastUpdateDatasetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.UpdateDatasetGroup',
  postXAmzTargetAmazonForecastUpdateDatasetGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
