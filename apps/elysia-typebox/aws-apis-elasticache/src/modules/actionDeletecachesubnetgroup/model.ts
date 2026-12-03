import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletecachesubnetgroupModel = {
  GET_DeleteCacheSubnetGroupQuery: t.Object({
    CacheSubnetGroupName: t.String(),
    Action: t.Literal('DeleteCacheSubnetGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_DeleteCacheSubnetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteCacheSubnetGroupQuery: t.Object({
    Action: t.Literal('DeleteCacheSubnetGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_DeleteCacheSubnetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletecachesubnetgroupModel = {
  [k in keyof typeof ActionDeletecachesubnetgroupModel]: UnwrapSchema<
    (typeof ActionDeletecachesubnetgroupModel)[k]
  >
}
