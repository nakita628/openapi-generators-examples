import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverGetResolverRulePolicyHandler } from '../routes'

export const xAmzTargetRoute53ResolverGetResolverRulePolicyHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.GetResolverRulePolicy',
  postXAmzTargetRoute53ResolverGetResolverRulePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
