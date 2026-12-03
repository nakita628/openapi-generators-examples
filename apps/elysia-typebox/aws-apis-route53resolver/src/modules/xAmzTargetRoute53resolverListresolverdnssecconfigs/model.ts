import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRoute53resolverListresolverdnssecconfigsModel = {
  ListResolverDnssecConfigsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListResolverDnssecConfigsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Route53Resolver.ListResolverDnssecConfigs'),
  }),
} as const

export type XAmzTargetRoute53resolverListresolverdnssecconfigsModel = {
  [k in keyof typeof XAmzTargetRoute53resolverListresolverdnssecconfigsModel]: UnwrapSchema<
    (typeof XAmzTargetRoute53resolverListresolverdnssecconfigsModel)[k]
  >
}
