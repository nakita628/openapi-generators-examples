import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryPolicyHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921PutRegistryPolicyHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryPolicy',
    postXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryPolicyHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
