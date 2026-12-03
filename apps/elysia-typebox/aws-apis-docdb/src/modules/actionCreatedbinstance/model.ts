import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreatedbinstanceModel = {
  GET_CreateDBInstanceQuery: t.Object({
    DBInstanceIdentifier: t.String(),
    DBInstanceClass: t.String(),
    Engine: t.String(),
    AvailabilityZone: t.Optional(t.String()),
    PreferredMaintenanceWindow: t.Optional(t.String()),
    AutoMinorVersionUpgrade: t.Optional(t.Boolean()),
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    DBClusterIdentifier: t.String(),
    CopyTagsToSnapshot: t.Optional(t.Boolean()),
    PromotionTier: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    EnablePerformanceInsights: t.Optional(t.Boolean()),
    PerformanceInsightsKMSKeyId: t.Optional(t.String()),
    Action: t.Literal('CreateDBInstance'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_CreateDBInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateDBInstanceQuery: t.Object({
    Action: t.Literal('CreateDBInstance'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_CreateDBInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatedbinstanceModel = {
  [k in keyof typeof ActionCreatedbinstanceModel]: UnwrapSchema<
    (typeof ActionCreatedbinstanceModel)[k]
  >
}
