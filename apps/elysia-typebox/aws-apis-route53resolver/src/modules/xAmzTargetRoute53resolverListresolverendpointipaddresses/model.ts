import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRoute53resolverListresolverendpointipaddressesModel = {
  ListResolverEndpointIpAddressesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListResolverEndpointIpAddressesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Route53Resolver.ListResolverEndpointIpAddresses'),
  }),
} as const

export type XAmzTargetRoute53resolverListresolverendpointipaddressesModel = {
  [k in keyof typeof XAmzTargetRoute53resolverListresolverendpointipaddressesModel]: UnwrapSchema<
    (typeof XAmzTargetRoute53resolverListresolverendpointipaddressesModel)[k]
  >
}
