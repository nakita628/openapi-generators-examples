import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDescribeAlgorithmHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDescribeAlgorithmHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeAlgorithm',
  postXAmzTargetAmazonPersonalizeDescribeAlgorithmHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
