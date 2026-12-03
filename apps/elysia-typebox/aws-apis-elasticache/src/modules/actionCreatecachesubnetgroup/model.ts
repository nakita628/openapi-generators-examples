import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreatecachesubnetgroupModel = {
  GET_CreateCacheSubnetGroupQuery: t.Object({
    CacheSubnetGroupName: t.String(),
    CacheSubnetGroupDescription: t.String(),
    SubnetIds: t.Array(t.String()),
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    Action: t.Literal('CreateCacheSubnetGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_CreateCacheSubnetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateCacheSubnetGroupQuery: t.Object({
    Action: t.Literal('CreateCacheSubnetGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_CreateCacheSubnetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatecachesubnetgroupModel = {
  [k in keyof typeof ActionCreatecachesubnetgroupModel]: UnwrapSchema<
    (typeof ActionCreatecachesubnetgroupModel)[k]
  >
}
