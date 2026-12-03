import { t, type UnwrapSchema } from 'elysia'

export const ActionModifycachesubnetgroupModel = {
  GET_ModifyCacheSubnetGroupQuery: t.Object({
    CacheSubnetGroupName: t.String(),
    CacheSubnetGroupDescription: t.Optional(t.String()),
    SubnetIds: t.Optional(t.Array(t.String())),
    Action: t.Literal('ModifyCacheSubnetGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_ModifyCacheSubnetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyCacheSubnetGroupQuery: t.Object({
    Action: t.Literal('ModifyCacheSubnetGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_ModifyCacheSubnetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifycachesubnetgroupModel = {
  [k in keyof typeof ActionModifycachesubnetgroupModel]: UnwrapSchema<
    (typeof ActionModifycachesubnetgroupModel)[k]
  >
}
