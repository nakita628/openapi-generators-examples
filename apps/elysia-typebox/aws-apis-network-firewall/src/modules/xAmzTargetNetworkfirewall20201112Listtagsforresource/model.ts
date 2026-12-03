import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetNetworkfirewall20201112ListtagsforresourceModel = {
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
    'x-amz-target': t.Literal('NetworkFirewall_20201112.ListTagsForResource'),
  }),
} as const

export type XAmzTargetNetworkfirewall20201112ListtagsforresourceModel = {
  [k in keyof typeof XAmzTargetNetworkfirewall20201112ListtagsforresourceModel]: UnwrapSchema<
    (typeof XAmzTargetNetworkfirewall20201112ListtagsforresourceModel)[k]
  >
}
