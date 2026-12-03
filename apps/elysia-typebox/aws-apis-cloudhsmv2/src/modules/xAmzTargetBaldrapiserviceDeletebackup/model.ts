import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetBaldrapiserviceDeletebackupModel = {
  DeleteBackupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('BaldrApiService.DeleteBackup'),
  }),
} as const

export type XAmzTargetBaldrapiserviceDeletebackupModel = {
  [k in keyof typeof XAmzTargetBaldrapiserviceDeletebackupModel]: UnwrapSchema<
    (typeof XAmzTargetBaldrapiserviceDeletebackupModel)[k]
  >
}
