import { t, type UnwrapSchema } from 'elysia'

export const ActionRejectdatashareModel = {
  GET_RejectDataShareQuery: t.Object({
    DataShareArn: t.String({ maxLength: 2147483647 }),
    Action: t.Literal('RejectDataShare'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_RejectDataShareHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RejectDataShareQuery: t.Object({
    Action: t.Literal('RejectDataShare'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_RejectDataShareHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRejectdatashareModel = {
  [k in keyof typeof ActionRejectdatashareModel]: UnwrapSchema<
    (typeof ActionRejectdatashareModel)[k]
  >
}
