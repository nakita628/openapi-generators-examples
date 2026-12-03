import { t, type UnwrapSchema } from 'elysia'

export const ActionCancelconversiontaskModel = {
  GET_CancelConversionTaskQuery: t.Object({
    ConversionTaskId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    ReasonMessage: t.Optional(t.String()),
    Action: t.Literal('CancelConversionTask'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CancelConversionTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CancelConversionTaskQuery: t.Object({
    Action: t.Literal('CancelConversionTask'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CancelConversionTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCancelconversiontaskModel = {
  [k in keyof typeof ActionCancelconversiontaskModel]: UnwrapSchema<
    (typeof ActionCancelconversiontaskModel)[k]
  >
}
