import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverPutResolverRulePolicyHandler } from '../routes'

export const xAmzTargetRoute53ResolverPutResolverRulePolicyHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.PutResolverRulePolicy',
  postXAmzTargetRoute53ResolverPutResolverRulePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
