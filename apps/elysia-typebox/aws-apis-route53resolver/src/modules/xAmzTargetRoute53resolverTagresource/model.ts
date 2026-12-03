import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRoute53resolverTagresourceModel = {
  TagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Route53Resolver.TagResource'),
  }),
} as const

export type XAmzTargetRoute53resolverTagresourceModel = {
  [k in keyof typeof XAmzTargetRoute53resolverTagresourceModel]: UnwrapSchema<
    (typeof XAmzTargetRoute53resolverTagresourceModel)[k]
  >
}
