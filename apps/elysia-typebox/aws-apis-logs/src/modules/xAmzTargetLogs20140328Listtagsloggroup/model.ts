import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetLogs20140328ListtagsloggroupModel = {
  ListTagsLogGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Logs_20140328.ListTagsLogGroup'),
  }),
} as const

export type XAmzTargetLogs20140328ListtagsloggroupModel = {
  [k in keyof typeof XAmzTargetLogs20140328ListtagsloggroupModel]: UnwrapSchema<
    (typeof XAmzTargetLogs20140328ListtagsloggroupModel)[k]
  >
}
