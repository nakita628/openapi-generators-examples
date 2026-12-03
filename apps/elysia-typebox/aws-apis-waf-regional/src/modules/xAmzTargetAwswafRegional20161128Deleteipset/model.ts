import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwswafRegional20161128DeleteipsetModel = {
  DeleteIPSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSWAF_Regional_20161128.DeleteIPSet'),
  }),
} as const

export type XAmzTargetAwswafRegional20161128DeleteipsetModel = {
  [k in keyof typeof XAmzTargetAwswafRegional20161128DeleteipsetModel]: UnwrapSchema<
    (typeof XAmzTargetAwswafRegional20161128DeleteipsetModel)[k]
  >
}
