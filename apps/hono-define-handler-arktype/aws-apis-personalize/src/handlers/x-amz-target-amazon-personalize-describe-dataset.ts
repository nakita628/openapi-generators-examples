import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDescribeDatasetHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDescribeDatasetHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeDataset',
  postXAmzTargetAmazonPersonalizeDescribeDatasetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
