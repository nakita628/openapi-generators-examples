import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeglobalreplicationgroupsModel = {
  GET_DescribeGlobalReplicationGroupsQuery: t.Object({
    GlobalReplicationGroupId: t.Optional(t.String()),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String()),
    ShowMemberInfo: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeGlobalReplicationGroups'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_DescribeGlobalReplicationGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeGlobalReplicationGroupsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeGlobalReplicationGroups'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_DescribeGlobalReplicationGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeglobalreplicationgroupsModel = {
  [k in keyof typeof ActionDescribeglobalreplicationgroupsModel]: UnwrapSchema<
    (typeof ActionDescribeglobalreplicationgroupsModel)[k]
  >
}
