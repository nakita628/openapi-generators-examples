import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryPolicyHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921GetRegistryPolicyHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy',
    postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryPolicyHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
