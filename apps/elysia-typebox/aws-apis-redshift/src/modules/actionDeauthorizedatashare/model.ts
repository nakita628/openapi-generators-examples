import { t, type UnwrapSchema } from 'elysia'

export const ActionDeauthorizedatashareModel = {
  GET_DeauthorizeDataShareQuery: t.Object({
    DataShareArn: t.String({ maxLength: 2147483647 }),
    ConsumerIdentifier: t.String({ maxLength: 2147483647 }),
    Action: t.Literal('DeauthorizeDataShare'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DeauthorizeDataShareHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeauthorizeDataShareQuery: t.Object({
    Action: t.Literal('DeauthorizeDataShare'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DeauthorizeDataShareHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeauthorizedatashareModel = {
  [k in keyof typeof ActionDeauthorizedatashareModel]: UnwrapSchema<
    (typeof ActionDeauthorizedatashareModel)[k]
  >
}
