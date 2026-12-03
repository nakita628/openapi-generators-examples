import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribecachesecuritygroupsModel = {
  GET_DescribeCacheSecurityGroupsQuery: t.Object({
    CacheSecurityGroupName: t.Optional(t.String()),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeCacheSecurityGroups'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_DescribeCacheSecurityGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeCacheSecurityGroupsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeCacheSecurityGroups'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_DescribeCacheSecurityGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribecachesecuritygroupsModel = {
  [k in keyof typeof ActionDescribecachesecuritygroupsModel]: UnwrapSchema<
    (typeof ActionDescribecachesecuritygroupsModel)[k]
  >
}
