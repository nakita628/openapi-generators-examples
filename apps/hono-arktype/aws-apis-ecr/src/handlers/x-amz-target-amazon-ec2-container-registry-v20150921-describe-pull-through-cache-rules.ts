import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribePullThroughCacheRulesRequestSchema } from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921DescribePullThroughCacheRulesHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules',
    sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules'",
      }),
    ),
    sValidator('json', DescribePullThroughCacheRulesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
