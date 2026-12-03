import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribesecuritygroupreferencesModel = {
  GET_DescribeSecurityGroupReferencesQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    GroupId: t.Array(t.String()),
    Action: t.Literal('DescribeSecurityGroupReferences'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeSecurityGroupReferencesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeSecurityGroupReferencesQuery: t.Object({
    Action: t.Literal('DescribeSecurityGroupReferences'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeSecurityGroupReferencesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribesecuritygroupreferencesModel = {
  [k in keyof typeof ActionDescribesecuritygroupreferencesModel]: UnwrapSchema<
    (typeof ActionDescribesecuritygroupreferencesModel)[k]
  >
}
