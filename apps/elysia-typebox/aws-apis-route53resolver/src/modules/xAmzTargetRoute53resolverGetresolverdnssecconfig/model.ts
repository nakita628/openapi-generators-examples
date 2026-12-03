import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRoute53resolverGetresolverdnssecconfigModel = {
  GetResolverDnssecConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Route53Resolver.GetResolverDnssecConfig'),
  }),
} as const

export type XAmzTargetRoute53resolverGetresolverdnssecconfigModel = {
  [k in keyof typeof XAmzTargetRoute53resolverGetresolverdnssecconfigModel]: UnwrapSchema<
    (typeof XAmzTargetRoute53resolverGetresolverdnssecconfigModel)[k]
  >
}
