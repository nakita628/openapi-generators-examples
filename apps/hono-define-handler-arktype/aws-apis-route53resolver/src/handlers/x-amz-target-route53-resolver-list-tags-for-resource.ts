import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverListTagsForResourceHandler } from '../routes'

export const xAmzTargetRoute53ResolverListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.ListTagsForResource',
  postXAmzTargetRoute53ResolverListTagsForResourceHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
