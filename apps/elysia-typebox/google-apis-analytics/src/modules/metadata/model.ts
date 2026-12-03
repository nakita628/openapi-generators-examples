import { t, type UnwrapSchema } from 'elysia'

export const MetadataModel = {
  analyticsMetadataColumnsListParams: t.Object({ reportType: t.String() }),
  analyticsMetadataColumnsListQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
} as const

export type MetadataModel = {
  [k in keyof typeof MetadataModel]: UnwrapSchema<(typeof MetadataModel)[k]>
}
