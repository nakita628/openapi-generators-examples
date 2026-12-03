import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921PutReplicationConfigurationHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921PutReplicationConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutReplicationConfiguration',
    postXAmzTargetAmazonEC2ContainerRegistryV20150921PutReplicationConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
