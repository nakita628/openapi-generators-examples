import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetOpsworkscmV20161101UntagresourceModel = {
  UntagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('OpsWorksCM_V2016_11_01.UntagResource'),
  }),
} as const

export type XAmzTargetOpsworkscmV20161101UntagresourceModel = {
  [k in keyof typeof XAmzTargetOpsworkscmV20161101UntagresourceModel]: UnwrapSchema<
    (typeof XAmzTargetOpsworkscmV20161101UntagresourceModel)[k]
  >
}
