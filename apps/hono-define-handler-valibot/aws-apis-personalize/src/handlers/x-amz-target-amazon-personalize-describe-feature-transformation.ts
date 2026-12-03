import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDescribeFeatureTransformationHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDescribeFeatureTransformationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeFeatureTransformation',
  postXAmzTargetAmazonPersonalizeDescribeFeatureTransformationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
