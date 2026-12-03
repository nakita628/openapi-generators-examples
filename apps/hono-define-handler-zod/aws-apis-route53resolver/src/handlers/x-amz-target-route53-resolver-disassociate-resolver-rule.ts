import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverDisassociateResolverRuleHandler } from '../routes'

export const xAmzTargetRoute53ResolverDisassociateResolverRuleHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.DisassociateResolverRule',
  postXAmzTargetRoute53ResolverDisassociateResolverRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
