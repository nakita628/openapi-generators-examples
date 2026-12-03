import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDescribeDatasetGroupHandler } from '../routes'

export const xAmzTargetAmazonForecastDescribeDatasetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribeDatasetGroup',
  postXAmzTargetAmazonForecastDescribeDatasetGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
