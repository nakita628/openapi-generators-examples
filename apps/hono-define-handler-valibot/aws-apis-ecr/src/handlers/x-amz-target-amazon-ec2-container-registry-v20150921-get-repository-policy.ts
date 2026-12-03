import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRepositoryPolicyHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921GetRepositoryPolicyHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRepositoryPolicy',
    postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRepositoryPolicyHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
