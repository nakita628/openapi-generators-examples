import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListResolverDnssecConfigsRequestSchema } from '../components'

export const xAmzTargetRoute53ResolverListResolverDnssecConfigsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'Route53Resolver.ListResolverDnssecConfigs'",
    }),
  ),
  sValidator('json', ListResolverDnssecConfigsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
