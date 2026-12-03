import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageReplicationStatusHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921DescribeImageReplicationStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageReplicationStatus',
    postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageReplicationStatusHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
