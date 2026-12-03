import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverListFirewallConfigsHandler } from '../routes'

export const xAmzTargetRoute53ResolverListFirewallConfigsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.ListFirewallConfigs',
  postXAmzTargetRoute53ResolverListFirewallConfigsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
