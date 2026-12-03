import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverUpdateResolverDnssecConfigHandler } from '../routes'

export const xAmzTargetRoute53ResolverUpdateResolverDnssecConfigHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig',
  postXAmzTargetRoute53ResolverUpdateResolverDnssecConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
