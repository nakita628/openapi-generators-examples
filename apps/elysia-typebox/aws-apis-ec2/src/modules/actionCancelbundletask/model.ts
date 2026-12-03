import { t, type UnwrapSchema } from 'elysia'

export const ActionCancelbundletaskModel = {
  GET_CancelBundleTaskQuery: t.Object({
    BundleId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CancelBundleTask'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CancelBundleTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CancelBundleTaskQuery: t.Object({
    Action: t.Literal('CancelBundleTask'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CancelBundleTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCancelbundletaskModel = {
  [k in keyof typeof ActionCancelbundletaskModel]: UnwrapSchema<
    (typeof ActionCancelbundletaskModel)[k]
  >
}
