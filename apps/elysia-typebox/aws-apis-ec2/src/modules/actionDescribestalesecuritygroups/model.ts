import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribestalesecuritygroupsModel = {
  GET_DescribeStaleSecurityGroupsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 255 })),
    NextToken: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    VpcId: t.String(),
    Action: t.Literal('DescribeStaleSecurityGroups'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeStaleSecurityGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeStaleSecurityGroupsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeStaleSecurityGroups'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeStaleSecurityGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribestalesecuritygroupsModel = {
  [k in keyof typeof ActionDescribestalesecuritygroupsModel]: UnwrapSchema<
    (typeof ActionDescribestalesecuritygroupsModel)[k]
  >
}
