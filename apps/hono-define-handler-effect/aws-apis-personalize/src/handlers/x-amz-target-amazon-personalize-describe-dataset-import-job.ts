import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDescribeDatasetImportJobHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDescribeDatasetImportJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeDatasetImportJob',
  postXAmzTargetAmazonPersonalizeDescribeDatasetImportJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
