import { t, type UnwrapSchema } from 'elysia'

export const ActionDecreasenodegroupsinglobalreplicationgroupModel = {
  GET_DecreaseNodeGroupsInGlobalReplicationGroupQuery: t.Object({
    GlobalReplicationGroupId: t.String(),
    NodeGroupCount: t.Integer({ maximum: 9007199254740991 }),
    GlobalNodeGroupsToRemove: t.Optional(t.Array(t.String())),
    GlobalNodeGroupsToRetain: t.Optional(t.Array(t.String())),
    ApplyImmediately: t.Boolean(),
    Action: t.Literal('DecreaseNodeGroupsInGlobalReplicationGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_DecreaseNodeGroupsInGlobalReplicationGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DecreaseNodeGroupsInGlobalReplicationGroupQuery: t.Object({
    Action: t.Literal('DecreaseNodeGroupsInGlobalReplicationGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_DecreaseNodeGroupsInGlobalReplicationGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDecreasenodegroupsinglobalreplicationgroupModel = {
  [k in keyof typeof ActionDecreasenodegroupsinglobalreplicationgroupModel]: UnwrapSchema<
    (typeof ActionDecreasenodegroupsinglobalreplicationgroupModel)[k]
  >
}
