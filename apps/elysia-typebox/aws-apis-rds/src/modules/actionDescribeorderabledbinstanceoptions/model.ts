import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeorderabledbinstanceoptionsModel = {
  GET_DescribeOrderableDBInstanceOptionsQuery: t.Object({
    Engine: t.String(),
    EngineVersion: t.Optional(t.String()),
    DBInstanceClass: t.Optional(t.String()),
    LicenseModel: t.Optional(t.String()),
    AvailabilityZoneGroup: t.Optional(t.String()),
    Vpc: t.Optional(t.Boolean()),
    Filters: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeOrderableDBInstanceOptions'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DescribeOrderableDBInstanceOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeOrderableDBInstanceOptionsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeOrderableDBInstanceOptions'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DescribeOrderableDBInstanceOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeorderabledbinstanceoptionsModel = {
  [k in keyof typeof ActionDescribeorderabledbinstanceoptionsModel]: UnwrapSchema<
    (typeof ActionDescribeorderabledbinstanceoptionsModel)[k]
  >
}
