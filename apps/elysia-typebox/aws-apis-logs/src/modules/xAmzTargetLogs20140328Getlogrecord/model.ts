import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetLogs20140328GetlogrecordModel = {
  GetLogRecordHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Logs_20140328.GetLogRecord'),
  }),
} as const

export type XAmzTargetLogs20140328GetlogrecordModel = {
  [k in keyof typeof XAmzTargetLogs20140328GetlogrecordModel]: UnwrapSchema<
    (typeof XAmzTargetLogs20140328GetlogrecordModel)[k]
  >
}
