import { t, type UnwrapSchema } from 'elysia'

export const PaymentsModel = {
  adsensePaymentsListQuery: t.Object({
    alt: t.Optional(t.UnionEnum(['csv', 'json'], { default: undefined })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
} as const

export type PaymentsModel = {
  [k in keyof typeof PaymentsModel]: UnwrapSchema<(typeof PaymentsModel)[k]>
}
