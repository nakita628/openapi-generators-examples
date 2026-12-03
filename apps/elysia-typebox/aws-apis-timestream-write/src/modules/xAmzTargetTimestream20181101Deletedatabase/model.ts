import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetTimestream20181101DeletedatabaseModel = {
  DeleteDatabaseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Timestream_20181101.DeleteDatabase'),
  }),
} as const

export type XAmzTargetTimestream20181101DeletedatabaseModel = {
  [k in keyof typeof XAmzTargetTimestream20181101DeletedatabaseModel]: UnwrapSchema<
    (typeof XAmzTargetTimestream20181101DeletedatabaseModel)[k]
  >
}
