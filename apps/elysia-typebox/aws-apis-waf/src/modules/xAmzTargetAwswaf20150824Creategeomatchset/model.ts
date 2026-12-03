import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwswaf20150824CreategeomatchsetModel = {
  CreateGeoMatchSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSWAF_20150824.CreateGeoMatchSet'),
  }),
} as const

export type XAmzTargetAwswaf20150824CreategeomatchsetModel = {
  [k in keyof typeof XAmzTargetAwswaf20150824CreategeomatchsetModel]: UnwrapSchema<
    (typeof XAmzTargetAwswaf20150824CreategeomatchsetModel)[k]
  >
}
