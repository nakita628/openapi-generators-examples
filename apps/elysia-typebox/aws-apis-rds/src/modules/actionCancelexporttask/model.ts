import { t, type UnwrapSchema } from 'elysia'

export const ActionCancelexporttaskModel = {
  GET_CancelExportTaskQuery: t.Object({
    ExportTaskIdentifier: t.String(),
    Action: t.Literal('CancelExportTask'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_CancelExportTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CancelExportTaskQuery: t.Object({
    Action: t.Literal('CancelExportTask'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_CancelExportTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCancelexporttaskModel = {
  [k in keyof typeof ActionCancelexporttaskModel]: UnwrapSchema<
    (typeof ActionCancelexporttaskModel)[k]
  >
}
