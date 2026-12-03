import { t, type UnwrapSchema } from 'elysia'
import { RegionalConfigurationSchema } from '../../components/schemas'

export const ActionIncreasenodegroupsinglobalreplicationgroupModel = {
  GET_IncreaseNodeGroupsInGlobalReplicationGroupQuery: t.Object({
    GlobalReplicationGroupId: t.String(),
    NodeGroupCount: t.Integer({ maximum: 9007199254740991 }),
    RegionalConfigurations: t.Optional(
      t.Array(t.Intersect([RegionalConfigurationSchema, t.Unknown()])),
    ),
    ApplyImmediately: t.Boolean(),
    Action: t.Literal('IncreaseNodeGroupsInGlobalReplicationGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_IncreaseNodeGroupsInGlobalReplicationGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_IncreaseNodeGroupsInGlobalReplicationGroupQuery: t.Object({
    Action: t.Literal('IncreaseNodeGroupsInGlobalReplicationGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_IncreaseNodeGroupsInGlobalReplicationGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionIncreasenodegroupsinglobalreplicationgroupModel = {
  [k in keyof typeof ActionIncreasenodegroupsinglobalreplicationgroupModel]: UnwrapSchema<
    (typeof ActionIncreasenodegroupsinglobalreplicationgroupModel)[k]
  >
}
