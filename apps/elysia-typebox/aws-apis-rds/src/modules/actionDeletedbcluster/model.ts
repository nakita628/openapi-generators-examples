import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletedbclusterModel = {
  GET_DeleteDBClusterQuery: t.Object({
    DBClusterIdentifier: t.String(),
    SkipFinalSnapshot: t.Optional(t.Boolean()),
    FinalDBSnapshotIdentifier: t.Optional(t.String()),
    DeleteAutomatedBackups: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteDBCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DeleteDBClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteDBClusterQuery: t.Object({
    Action: t.Literal('DeleteDBCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DeleteDBClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletedbclusterModel = {
  [k in keyof typeof ActionDeletedbclusterModel]: UnwrapSchema<
    (typeof ActionDeletedbclusterModel)[k]
  >
}
