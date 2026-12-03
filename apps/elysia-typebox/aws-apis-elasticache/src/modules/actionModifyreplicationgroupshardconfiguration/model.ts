import { t, type UnwrapSchema } from 'elysia'
import { ReshardingConfigurationSchema } from '../../components/schemas'

export const ActionModifyreplicationgroupshardconfigurationModel = {
  GET_ModifyReplicationGroupShardConfigurationQuery: t.Object({
    ReplicationGroupId: t.String(),
    NodeGroupCount: t.Integer({ maximum: 9007199254740991 }),
    ApplyImmediately: t.Boolean(),
    ReshardingConfiguration: t.Optional(
      t.Array(t.Intersect([ReshardingConfigurationSchema, t.Unknown()])),
    ),
    NodeGroupsToRemove: t.Optional(
      t.Array(t.String({ pattern: '\\d+', minLength: 1, maxLength: 4 })),
    ),
    NodeGroupsToRetain: t.Optional(
      t.Array(t.String({ pattern: '\\d+', minLength: 1, maxLength: 4 })),
    ),
    Action: t.Literal('ModifyReplicationGroupShardConfiguration'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_ModifyReplicationGroupShardConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyReplicationGroupShardConfigurationQuery: t.Object({
    Action: t.Literal('ModifyReplicationGroupShardConfiguration'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_ModifyReplicationGroupShardConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyreplicationgroupshardconfigurationModel = {
  [k in keyof typeof ActionModifyreplicationgroupshardconfigurationModel]: UnwrapSchema<
    (typeof ActionModifyreplicationgroupshardconfigurationModel)[k]
  >
}
