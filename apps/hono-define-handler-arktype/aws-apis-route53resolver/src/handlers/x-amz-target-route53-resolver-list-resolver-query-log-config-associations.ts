import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverListResolverQueryLogConfigAssociationsHandler } from '../routes'

export const xAmzTargetRoute53ResolverListResolverQueryLogConfigAssociationsHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations',
    postXAmzTargetRoute53ResolverListResolverQueryLogConfigAssociationsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
