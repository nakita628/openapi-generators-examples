import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribedbclusterautomatedbackupsModel = {
  GET_DescribeDBClusterAutomatedBackupsQuery: t.Object({
    DbClusterResourceId: t.Optional(t.String()),
    DBClusterIdentifier: t.Optional(t.String()),
    Filters: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeDBClusterAutomatedBackups'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DescribeDBClusterAutomatedBackupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeDBClusterAutomatedBackupsQuery: t.Object({
    Action: t.Literal('DescribeDBClusterAutomatedBackups'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DescribeDBClusterAutomatedBackupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribedbclusterautomatedbackupsModel = {
  [k in keyof typeof ActionDescribedbclusterautomatedbackupsModel]: UnwrapSchema<
    (typeof ActionDescribedbclusterautomatedbackupsModel)[k]
  >
}
