import { t, type UnwrapSchema } from 'elysia'

export const SettingsModel = {
  mirrorSettingsGetParams: t.Object({ id: t.String() }),
  mirrorSettingsGetQuery: t.Object({
    alt: t.Optional(t.Literal('json', { default: 'json' })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean({ default: true })),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
} as const

export type SettingsModel = {
  [k in keyof typeof SettingsModel]: UnwrapSchema<(typeof SettingsModel)[k]>
}
