import { Hono } from 'hono'
import { postXAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociationHandler } from '../routes'

export const xAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociationHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation',
  postXAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
