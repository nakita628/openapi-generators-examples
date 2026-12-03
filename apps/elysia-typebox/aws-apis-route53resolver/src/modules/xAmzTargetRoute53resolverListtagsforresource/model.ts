import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRoute53resolverListtagsforresourceModel = {
  ListTagsForResourceQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Route53Resolver.ListTagsForResource'),
  }),
} as const

export type XAmzTargetRoute53resolverListtagsforresourceModel = {
  [k in keyof typeof XAmzTargetRoute53resolverListtagsforresourceModel]: UnwrapSchema<
    (typeof XAmzTargetRoute53resolverListtagsforresourceModel)[k]
  >
}
