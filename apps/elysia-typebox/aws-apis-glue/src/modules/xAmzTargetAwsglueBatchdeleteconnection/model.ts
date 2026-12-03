import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsglueBatchdeleteconnectionModel = {
  BatchDeleteConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSGlue.BatchDeleteConnection'),
  }),
} as const

export type XAmzTargetAwsglueBatchdeleteconnectionModel = {
  [k in keyof typeof XAmzTargetAwsglueBatchdeleteconnectionModel]: UnwrapSchema<
    (typeof XAmzTargetAwsglueBatchdeleteconnectionModel)[k]
  >
}
