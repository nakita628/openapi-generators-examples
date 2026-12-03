import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetResolverQueryLogConfigPolicyRequestSchema } from '../components'

export const xAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicyHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy',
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
      'x-amz-target': "'Route53Resolver.GetResolverQueryLogConfigPolicy'",
    }),
  ),
  sValidator('json', GetResolverQueryLogConfigPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
