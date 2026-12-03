import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetOpsworkscmV20161101ListtagsforresourceModel = {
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
    'x-amz-target': t.Literal('OpsWorksCM_V2016_11_01.ListTagsForResource'),
  }),
} as const

export type XAmzTargetOpsworkscmV20161101ListtagsforresourceModel = {
  [k in keyof typeof XAmzTargetOpsworkscmV20161101ListtagsforresourceModel]: UnwrapSchema<
    (typeof XAmzTargetOpsworkscmV20161101ListtagsforresourceModel)[k]
  >
}
