import { t, type UnwrapSchema } from 'elysia'

export const ActionConfirmproductinstanceModel = {
  GET_ConfirmProductInstanceQuery: t.Object({
    InstanceId: t.String(),
    ProductCode: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ConfirmProductInstance'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ConfirmProductInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ConfirmProductInstanceQuery: t.Object({
    Action: t.Literal('ConfirmProductInstance'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ConfirmProductInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionConfirmproductinstanceModel = {
  [k in keyof typeof ActionConfirmproductinstanceModel]: UnwrapSchema<
    (typeof ActionConfirmproductinstanceModel)[k]
  >
}
