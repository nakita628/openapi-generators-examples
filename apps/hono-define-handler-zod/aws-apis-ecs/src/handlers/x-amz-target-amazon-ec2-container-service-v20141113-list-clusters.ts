import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerServiceV20141113ListClustersHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerServiceV20141113ListClustersHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListClusters',
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListClustersHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
