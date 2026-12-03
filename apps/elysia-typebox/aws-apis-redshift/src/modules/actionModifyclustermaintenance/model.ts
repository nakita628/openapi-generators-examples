import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyclustermaintenanceModel = {
  GET_ModifyClusterMaintenanceQuery: t.Object({
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    DeferMaintenance: t.Optional(t.Boolean()),
    DeferMaintenanceIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    DeferMaintenanceStartTime: t.Optional(t.Date()),
    DeferMaintenanceEndTime: t.Optional(t.Date()),
    DeferMaintenanceDuration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('ModifyClusterMaintenance'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_ModifyClusterMaintenanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyClusterMaintenanceQuery: t.Object({
    Action: t.Literal('ModifyClusterMaintenance'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_ModifyClusterMaintenanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyclustermaintenanceModel = {
  [k in keyof typeof ActionModifyclustermaintenanceModel]: UnwrapSchema<
    (typeof ActionModifyclustermaintenanceModel)[k]
  >
}
