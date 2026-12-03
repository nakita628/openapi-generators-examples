import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRoute53resolverUpdateresolverconfigModel = {
  UpdateResolverConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Route53Resolver.UpdateResolverConfig'),
  }),
} as const

export type XAmzTargetRoute53resolverUpdateresolverconfigModel = {
  [k in keyof typeof XAmzTargetRoute53resolverUpdateresolverconfigModel]: UnwrapSchema<
    (typeof XAmzTargetRoute53resolverUpdateresolverconfigModel)[k]
  >
}
