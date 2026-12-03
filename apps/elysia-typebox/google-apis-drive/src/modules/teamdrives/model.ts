import { t, type UnwrapSchema } from 'elysia'

export const TeamdrivesModel = {
  driveTeamdrivesListQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    pageToken: t.Optional(t.String()),
    q: t.Optional(t.String()),
    useDomainAdminAccess: t.Optional(t.Boolean()),
  }),
  driveTeamdrivesCreateQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
    requestId: t.String(),
  }),
  driveTeamdrivesGetParams: t.Object({ teamDriveId: t.String() }),
  driveTeamdrivesGetQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
    useDomainAdminAccess: t.Optional(t.Boolean()),
  }),
  driveTeamdrivesDeleteParams: t.Object({ teamDriveId: t.String() }),
  driveTeamdrivesDeleteQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
  driveTeamdrivesUpdateParams: t.Object({ teamDriveId: t.String() }),
  driveTeamdrivesUpdateQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
    useDomainAdminAccess: t.Optional(t.Boolean()),
  }),
} as const

export type TeamdrivesModel = {
  [k in keyof typeof TeamdrivesModel]: UnwrapSchema<(typeof TeamdrivesModel)[k]>
}
