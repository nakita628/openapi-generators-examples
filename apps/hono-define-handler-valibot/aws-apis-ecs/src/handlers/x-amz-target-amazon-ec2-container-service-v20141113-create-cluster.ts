import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113CreateClusterHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113CreateClusterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.CreateCluster',
  postXAmzTargetAmazonEC2ContainerServiceV20141113CreateClusterHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
