import { Hono } from 'hono'
import { postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribePullThroughCacheRulesHandler } from '../routes'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921DescribePullThroughCacheRulesHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules',
    postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribePullThroughCacheRulesHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
