import { t, type UnwrapSchema } from 'elysia'

export const AlertsModel = {
  adsenseAlertsListQuery: t.Object({
    alt: t.Optional(t.UnionEnum(['csv', 'json'], { default: undefined })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
    locale: t.Optional(t.String()),
  }),
  adsenseAlertsDeleteParams: t.Object({ alertId: t.String() }),
  adsenseAlertsDeleteQuery: t.Object({
    alt: t.Optional(t.UnionEnum(['csv', 'json'], { default: undefined })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
} as const

export type AlertsModel = { [k in keyof typeof AlertsModel]: UnwrapSchema<(typeof AlertsModel)[k]> }
