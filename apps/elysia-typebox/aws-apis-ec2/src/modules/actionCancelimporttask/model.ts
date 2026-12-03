import { t, type UnwrapSchema } from 'elysia'

export const ActionCancelimporttaskModel = {
  GET_CancelImportTaskQuery: t.Object({
    CancelReason: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    ImportTaskId: t.Optional(t.String()),
    Action: t.Literal('CancelImportTask'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CancelImportTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CancelImportTaskQuery: t.Object({
    Action: t.Literal('CancelImportTask'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CancelImportTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCancelimporttaskModel = {
  [k in keyof typeof ActionCancelimporttaskModel]: UnwrapSchema<
    (typeof ActionCancelimporttaskModel)[k]
  >
}
