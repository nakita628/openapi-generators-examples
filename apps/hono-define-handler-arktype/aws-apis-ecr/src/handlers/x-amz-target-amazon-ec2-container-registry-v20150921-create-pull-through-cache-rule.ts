import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921CreatePullThroughCacheRuleHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921CreatePullThroughCacheRuleHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule',
    postXAmzTargetAmazonEC2ContainerRegistryV20150921CreatePullThroughCacheRuleHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
