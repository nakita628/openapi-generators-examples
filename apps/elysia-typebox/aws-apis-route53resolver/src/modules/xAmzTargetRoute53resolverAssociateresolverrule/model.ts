import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRoute53resolverAssociateresolverruleModel = {
  AssociateResolverRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Route53Resolver.AssociateResolverRule'),
  }),
} as const

export type XAmzTargetRoute53resolverAssociateresolverruleModel = {
  [k in keyof typeof XAmzTargetRoute53resolverAssociateresolverruleModel]: UnwrapSchema<
    (typeof XAmzTargetRoute53resolverAssociateresolverruleModel)[k]
  >
}
