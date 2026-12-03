import { t, type UnwrapSchema } from 'elysia'

export const ActivitiesModel = {
  appsactivityActivitiesListQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
    'drive.ancestorId': t.Optional(t.String()),
    'drive.fileId': t.Optional(t.String()),
    groupingStrategy: t.Optional(t.UnionEnum(['driveUi', 'none'], { default: undefined })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageToken: t.Optional(t.String()),
    source: t.Optional(t.String()),
    userId: t.Optional(t.String()),
  }),
} as const

export type ActivitiesModel = {
  [k in keyof typeof ActivitiesModel]: UnwrapSchema<(typeof ActivitiesModel)[k]>
}
