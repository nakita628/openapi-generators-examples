import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateClusterHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113UpdateClusterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateCluster',
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateClusterHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
