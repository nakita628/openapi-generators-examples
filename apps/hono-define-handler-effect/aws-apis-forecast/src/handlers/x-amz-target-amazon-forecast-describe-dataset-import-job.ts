import { Hono } from 'hono'
import { postXAmzTargetAmazonForecastDescribeDatasetImportJobHandler } from '../routes'

export const xAmzTargetAmazonForecastDescribeDatasetImportJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribeDatasetImportJob',
  postXAmzTargetAmazonForecastDescribeDatasetImportJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
