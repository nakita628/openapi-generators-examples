import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyinstancemaintenanceoptionsModel = {
  GET_ModifyInstanceMaintenanceOptionsQuery: t.Object({
    InstanceId: t.String(),
    AutoRecovery: t.Optional(t.UnionEnum(['disabled', 'default'], { default: undefined })),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyInstanceMaintenanceOptions'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyInstanceMaintenanceOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyInstanceMaintenanceOptionsQuery: t.Object({
    Action: t.Literal('ModifyInstanceMaintenanceOptions'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyInstanceMaintenanceOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyinstancemaintenanceoptionsModel = {
  [k in keyof typeof ActionModifyinstancemaintenanceoptionsModel]: UnwrapSchema<
    (typeof ActionModifyinstancemaintenanceoptionsModel)[k]
  >
}
