import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListResolverEndpointIpAddressesRequestSchema } from '../components'

export const xAmzTargetRoute53ResolverListResolverEndpointIpAddressesHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses',
  sValidator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Resolver.ListResolverEndpointIpAddresses'),
    }),
  ),
  sValidator('json', ListResolverEndpointIpAddressesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
