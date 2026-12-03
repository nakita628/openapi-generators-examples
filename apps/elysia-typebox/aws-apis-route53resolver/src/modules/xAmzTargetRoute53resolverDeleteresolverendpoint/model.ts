import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRoute53resolverDeleteresolverendpointModel = {
  DeleteResolverEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Route53Resolver.DeleteResolverEndpoint'),
  }),
} as const

export type XAmzTargetRoute53resolverDeleteresolverendpointModel = {
  [k in keyof typeof XAmzTargetRoute53resolverDeleteresolverendpointModel]: UnwrapSchema<
    (typeof XAmzTargetRoute53resolverDeleteresolverendpointModel)[k]
  >
}
