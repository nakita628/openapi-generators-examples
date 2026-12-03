import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribedbinstanceautomatedbackupsModel = {
  GET_DescribeDBInstanceAutomatedBackupsQuery: t.Object({
    DbiResourceId: t.Optional(t.String()),
    DBInstanceIdentifier: t.Optional(t.String()),
    Filters: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String()),
    DBInstanceAutomatedBackupsArn: t.Optional(t.String()),
    Action: t.Literal('DescribeDBInstanceAutomatedBackups'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DescribeDBInstanceAutomatedBackupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeDBInstanceAutomatedBackupsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeDBInstanceAutomatedBackups'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DescribeDBInstanceAutomatedBackupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribedbinstanceautomatedbackupsModel = {
  [k in keyof typeof ActionDescribedbinstanceautomatedbackupsModel]: UnwrapSchema<
    (typeof ActionDescribedbinstanceautomatedbackupsModel)[k]
  >
}
