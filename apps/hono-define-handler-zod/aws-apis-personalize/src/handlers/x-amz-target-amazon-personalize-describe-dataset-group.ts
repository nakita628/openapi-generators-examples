import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDescribeDatasetGroupHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDescribeDatasetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeDatasetGroup',
  postXAmzTargetAmazonPersonalizeDescribeDatasetGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
