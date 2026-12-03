import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletereplicationgroupModel = {
  GET_DeleteReplicationGroupQuery: t.Object({
    ReplicationGroupId: t.String(),
    RetainPrimaryCluster: t.Optional(t.Boolean()),
    FinalSnapshotIdentifier: t.Optional(t.String()),
    Action: t.Literal('DeleteReplicationGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_DeleteReplicationGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteReplicationGroupQuery: t.Object({
    Action: t.Literal('DeleteReplicationGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_DeleteReplicationGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletereplicationgroupModel = {
  [k in keyof typeof ActionDeletereplicationgroupModel]: UnwrapSchema<
    (typeof ActionDeletereplicationgroupModel)[k]
  >
}
