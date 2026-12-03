import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverCreateFirewallRuleHandler } from '../routes'

export const xAmzTargetRoute53ResolverCreateFirewallRuleHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.CreateFirewallRule',
  postXAmzTargetRoute53ResolverCreateFirewallRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
