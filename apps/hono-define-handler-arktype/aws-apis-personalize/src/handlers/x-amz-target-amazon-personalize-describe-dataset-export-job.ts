import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDescribeDatasetExportJobHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDescribeDatasetExportJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeDatasetExportJob',
  postXAmzTargetAmazonPersonalizeDescribeDatasetExportJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
