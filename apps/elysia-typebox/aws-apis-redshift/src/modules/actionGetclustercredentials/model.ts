import { t, type UnwrapSchema } from 'elysia'

export const ActionGetclustercredentialsModel = {
  GET_GetClusterCredentialsQuery: t.Object({
    DbUser: t.String({ maxLength: 2147483647 }),
    DbName: t.Optional(t.String({ maxLength: 2147483647 })),
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    DurationSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    AutoCreate: t.Optional(t.Boolean()),
    DbGroups: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    Action: t.Literal('GetClusterCredentials'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_GetClusterCredentialsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetClusterCredentialsQuery: t.Object({
    Action: t.Literal('GetClusterCredentials'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_GetClusterCredentialsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetclustercredentialsModel = {
  [k in keyof typeof ActionGetclustercredentialsModel]: UnwrapSchema<
    (typeof ActionGetclustercredentialsModel)[k]
  >
}
