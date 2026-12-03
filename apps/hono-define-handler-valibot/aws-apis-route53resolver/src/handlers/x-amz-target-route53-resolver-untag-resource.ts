import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverUntagResourceHandler } from '../routes'

export const xAmzTargetRoute53ResolverUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.UntagResource',
  postXAmzTargetRoute53ResolverUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
