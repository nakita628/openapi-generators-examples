import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverGetFirewallConfigHandler } from '../routes'

export const xAmzTargetRoute53ResolverGetFirewallConfigHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.GetFirewallConfig',
  postXAmzTargetRoute53ResolverGetFirewallConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
