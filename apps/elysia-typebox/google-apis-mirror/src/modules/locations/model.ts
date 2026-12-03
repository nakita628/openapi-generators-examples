import { t, type UnwrapSchema } from 'elysia'

export const LocationsModel = {
  mirrorLocationsListQuery: t.Object({
    alt: t.Optional(t.Literal('json', { default: 'json' })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean({ default: true })),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  mirrorLocationsGetParams: t.Object({ id: t.String() }),
  mirrorLocationsGetQuery: t.Object({
    alt: t.Optional(t.Literal('json', { default: 'json' })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean({ default: true })),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
} as const

export type LocationsModel = {
  [k in keyof typeof LocationsModel]: UnwrapSchema<(typeof LocationsModel)[k]>
}
