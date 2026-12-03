import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverUpdateFirewallConfigHandler } from '../routes'

export const xAmzTargetRoute53ResolverUpdateFirewallConfigHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.UpdateFirewallConfig',
  postXAmzTargetRoute53ResolverUpdateFirewallConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
