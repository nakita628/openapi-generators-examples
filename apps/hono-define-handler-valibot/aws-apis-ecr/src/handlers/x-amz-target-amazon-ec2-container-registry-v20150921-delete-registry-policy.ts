import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRegistryPolicyHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921DeleteRegistryPolicyHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy',
    postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRegistryPolicyHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
