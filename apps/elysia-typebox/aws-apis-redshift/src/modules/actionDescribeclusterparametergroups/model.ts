import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeclusterparametergroupsModel = {
  GET_DescribeClusterParameterGroupsQuery: t.Object({
    ParameterGroupName: t.Optional(t.String({ maxLength: 2147483647 })),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String({ maxLength: 2147483647 })),
    TagKeys: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    TagValues: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    Action: t.Literal('DescribeClusterParameterGroups'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DescribeClusterParameterGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeClusterParameterGroupsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeClusterParameterGroups'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DescribeClusterParameterGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeclusterparametergroupsModel = {
  [k in keyof typeof ActionDescribeclusterparametergroupsModel]: UnwrapSchema<
    (typeof ActionDescribeclusterparametergroupsModel)[k]
  >
}
