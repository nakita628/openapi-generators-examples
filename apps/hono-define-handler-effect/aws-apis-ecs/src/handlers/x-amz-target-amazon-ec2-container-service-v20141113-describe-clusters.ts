import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeClustersHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DescribeClustersHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeClusters',
  postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeClustersHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
