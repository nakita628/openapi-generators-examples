import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyglobalreplicationgroupModel = {
  GET_ModifyGlobalReplicationGroupQuery: t.Object({
    GlobalReplicationGroupId: t.String(),
    ApplyImmediately: t.Boolean(),
    CacheNodeType: t.Optional(t.String()),
    EngineVersion: t.Optional(t.String()),
    CacheParameterGroupName: t.Optional(t.String()),
    GlobalReplicationGroupDescription: t.Optional(t.String()),
    AutomaticFailoverEnabled: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyGlobalReplicationGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_ModifyGlobalReplicationGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyGlobalReplicationGroupQuery: t.Object({
    Action: t.Literal('ModifyGlobalReplicationGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_ModifyGlobalReplicationGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyglobalreplicationgroupModel = {
  [k in keyof typeof ActionModifyglobalreplicationgroupModel]: UnwrapSchema<
    (typeof ActionModifyglobalreplicationgroupModel)[k]
  >
}
