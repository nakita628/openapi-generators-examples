import { Hono } from 'hono'
import { postXAmzTargetAmazonDAXV3DescribeParametersHandler } from '../routes'

export const xAmzTargetAmazonDaxv3DescribeParametersHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.DescribeParameters',
  postXAmzTargetAmazonDAXV3DescribeParametersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
