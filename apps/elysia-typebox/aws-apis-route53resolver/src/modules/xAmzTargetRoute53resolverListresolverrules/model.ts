import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRoute53resolverListresolverrulesModel = {
  ListResolverRulesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListResolverRulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Route53Resolver.ListResolverRules'),
  }),
} as const

export type XAmzTargetRoute53resolverListresolverrulesModel = {
  [k in keyof typeof XAmzTargetRoute53resolverListresolverrulesModel]: UnwrapSchema<
    (typeof XAmzTargetRoute53resolverListresolverrulesModel)[k]
  >
}
