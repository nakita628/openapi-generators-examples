import { t, type UnwrapSchema } from 'elysia'

export const ActionRebalanceslotsinglobalreplicationgroupModel = {
  GET_RebalanceSlotsInGlobalReplicationGroupQuery: t.Object({
    GlobalReplicationGroupId: t.String(),
    ApplyImmediately: t.Boolean(),
    Action: t.Literal('RebalanceSlotsInGlobalReplicationGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_RebalanceSlotsInGlobalReplicationGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RebalanceSlotsInGlobalReplicationGroupQuery: t.Object({
    Action: t.Literal('RebalanceSlotsInGlobalReplicationGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_RebalanceSlotsInGlobalReplicationGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRebalanceslotsinglobalreplicationgroupModel = {
  [k in keyof typeof ActionRebalanceslotsinglobalreplicationgroupModel]: UnwrapSchema<
    (typeof ActionRebalanceslotsinglobalreplicationgroupModel)[k]
  >
}
