import { t, type UnwrapSchema } from 'elysia'

export const ActionGetsendquotaModel = {
  GET_GetSendQuotaQuery: t.Object({
    Action: t.Literal('GetSendQuota'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_GetSendQuotaHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetSendQuotaQuery: t.Object({
    Action: t.Literal('GetSendQuota'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_GetSendQuotaHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetsendquotaModel = {
  [k in keyof typeof ActionGetsendquotaModel]: UnwrapSchema<(typeof ActionGetsendquotaModel)[k]>
}
