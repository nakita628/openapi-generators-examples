import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDescribeDatasetHandler } from '../routes'

export const xAmzTargetAmazonForecastDescribeDatasetHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribeDataset',
  postXAmzTargetAmazonForecastDescribeDatasetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
