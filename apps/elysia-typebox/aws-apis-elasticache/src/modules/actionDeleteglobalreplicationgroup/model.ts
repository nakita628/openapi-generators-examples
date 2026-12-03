import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteglobalreplicationgroupModel = {
  GET_DeleteGlobalReplicationGroupQuery: t.Object({
    GlobalReplicationGroupId: t.String(),
    RetainPrimaryReplicationGroup: t.Boolean(),
    Action: t.Literal('DeleteGlobalReplicationGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_DeleteGlobalReplicationGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteGlobalReplicationGroupQuery: t.Object({
    Action: t.Literal('DeleteGlobalReplicationGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_DeleteGlobalReplicationGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteglobalreplicationgroupModel = {
  [k in keyof typeof ActionDeleteglobalreplicationgroupModel]: UnwrapSchema<
    (typeof ActionDeleteglobalreplicationgroupModel)[k]
  >
}
