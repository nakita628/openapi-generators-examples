import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetLogs20140328FilterlogeventsModel = {
  FilterLogEventsQuery: t.Object({
    limit: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  FilterLogEventsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Logs_20140328.FilterLogEvents'),
  }),
} as const

export type XAmzTargetLogs20140328FilterlogeventsModel = {
  [k in keyof typeof XAmzTargetLogs20140328FilterlogeventsModel]: UnwrapSchema<
    (typeof XAmzTargetLogs20140328FilterlogeventsModel)[k]
  >
}
