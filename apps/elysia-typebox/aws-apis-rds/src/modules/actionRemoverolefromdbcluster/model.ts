import { t, type UnwrapSchema } from 'elysia'

export const ActionRemoverolefromdbclusterModel = {
  GET_RemoveRoleFromDBClusterQuery: t.Object({
    DBClusterIdentifier: t.String(),
    RoleArn: t.String(),
    FeatureName: t.Optional(t.String()),
    Action: t.Literal('RemoveRoleFromDBCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_RemoveRoleFromDBClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RemoveRoleFromDBClusterQuery: t.Object({
    Action: t.Literal('RemoveRoleFromDBCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_RemoveRoleFromDBClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRemoverolefromdbclusterModel = {
  [k in keyof typeof ActionRemoverolefromdbclusterModel]: UnwrapSchema<
    (typeof ActionRemoverolefromdbclusterModel)[k]
  >
}
