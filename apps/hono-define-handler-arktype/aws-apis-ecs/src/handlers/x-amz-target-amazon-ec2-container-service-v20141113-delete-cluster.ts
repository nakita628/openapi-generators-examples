import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteClusterHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DeleteClusterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteCluster',
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteClusterHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
