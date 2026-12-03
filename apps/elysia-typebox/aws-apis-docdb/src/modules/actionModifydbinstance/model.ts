import { t, type UnwrapSchema } from 'elysia'

export const ActionModifydbinstanceModel = {
  GET_ModifyDBInstanceQuery: t.Object({
    DBInstanceIdentifier: t.String(),
    DBInstanceClass: t.Optional(t.String()),
    ApplyImmediately: t.Optional(t.Boolean()),
    PreferredMaintenanceWindow: t.Optional(t.String()),
    AutoMinorVersionUpgrade: t.Optional(t.Boolean()),
    NewDBInstanceIdentifier: t.Optional(t.String()),
    CACertificateIdentifier: t.Optional(t.String()),
    CopyTagsToSnapshot: t.Optional(t.Boolean()),
    PromotionTier: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    EnablePerformanceInsights: t.Optional(t.Boolean()),
    PerformanceInsightsKMSKeyId: t.Optional(t.String()),
    Action: t.Literal('ModifyDBInstance'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ModifyDBInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyDBInstanceQuery: t.Object({
    Action: t.Literal('ModifyDBInstance'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ModifyDBInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifydbinstanceModel = {
  [k in keyof typeof ActionModifydbinstanceModel]: UnwrapSchema<
    (typeof ActionModifydbinstanceModel)[k]
  >
}
