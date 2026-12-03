import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverGetResolverDnssecConfigHandler } from '../routes'

export const xAmzTargetRoute53ResolverGetResolverDnssecConfigHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig',
  postXAmzTargetRoute53ResolverGetResolverDnssecConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
