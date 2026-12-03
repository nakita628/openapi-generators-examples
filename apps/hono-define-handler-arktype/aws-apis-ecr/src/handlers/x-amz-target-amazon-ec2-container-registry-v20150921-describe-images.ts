import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImagesHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921DescribeImagesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImages',
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImagesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
