import { Hono } from 'hono'
import { postXAmzTargetAmazonDAXV3DescribeDefaultParametersHandler } from '../routes'

export const xAmzTargetAmazonDaxv3DescribeDefaultParametersHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters',
  postXAmzTargetAmazonDAXV3DescribeDefaultParametersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
