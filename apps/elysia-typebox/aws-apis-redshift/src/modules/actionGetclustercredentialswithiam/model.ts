import { t, type UnwrapSchema } from 'elysia'

export const ActionGetclustercredentialswithiamModel = {
  GET_GetClusterCredentialsWithIAMQuery: t.Object({
    DbName: t.Optional(t.String({ maxLength: 2147483647 })),
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    DurationSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('GetClusterCredentialsWithIAM'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_GetClusterCredentialsWithIAMHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetClusterCredentialsWithIAMQuery: t.Object({
    Action: t.Literal('GetClusterCredentialsWithIAM'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_GetClusterCredentialsWithIAMHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetclustercredentialswithiamModel = {
  [k in keyof typeof ActionGetclustercredentialswithiamModel]: UnwrapSchema<
    (typeof ActionGetclustercredentialswithiamModel)[k]
  >
}
