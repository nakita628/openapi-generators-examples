import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDescribeSchemaHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDescribeSchemaHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeSchema',
  postXAmzTargetAmazonPersonalizeDescribeSchemaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
