import { t, type UnwrapSchema } from 'elysia'

export const SavedadstylesModel = {
  adsenseSavedadstylesListQuery: t.Object({
    alt: t.Optional(t.UnionEnum(['csv', 'json'], { default: undefined })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 0, maximum: 10000 })),
    pageToken: t.Optional(t.String()),
  }),
  adsenseSavedadstylesGetParams: t.Object({ savedAdStyleId: t.String() }),
  adsenseSavedadstylesGetQuery: t.Object({
    alt: t.Optional(t.UnionEnum(['csv', 'json'], { default: undefined })),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
} as const

export type SavedadstylesModel = {
  [k in keyof typeof SavedadstylesModel]: UnwrapSchema<(typeof SavedadstylesModel)[k]>
}
