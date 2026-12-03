import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverUpdateResolverConfigHandler } from '../routes'

export const xAmzTargetRoute53ResolverUpdateResolverConfigHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.UpdateResolverConfig',
  postXAmzTargetRoute53ResolverUpdateResolverConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
