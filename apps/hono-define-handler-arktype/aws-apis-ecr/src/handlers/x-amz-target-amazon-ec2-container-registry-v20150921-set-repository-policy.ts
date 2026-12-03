import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921SetRepositoryPolicyHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921SetRepositoryPolicyHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.SetRepositoryPolicy',
    postXAmzTargetAmazonEC2ContainerRegistryV20150921SetRepositoryPolicyHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
