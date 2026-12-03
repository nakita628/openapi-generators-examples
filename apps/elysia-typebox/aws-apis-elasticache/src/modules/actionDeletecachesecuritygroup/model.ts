import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletecachesecuritygroupModel = {
  GET_DeleteCacheSecurityGroupQuery: t.Object({
    CacheSecurityGroupName: t.String(),
    Action: t.Literal('DeleteCacheSecurityGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_DeleteCacheSecurityGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteCacheSecurityGroupQuery: t.Object({
    Action: t.Literal('DeleteCacheSecurityGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_DeleteCacheSecurityGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletecachesecuritygroupModel = {
  [k in keyof typeof ActionDeletecachesecuritygroupModel]: UnwrapSchema<
    (typeof ActionDeletecachesecuritygroupModel)[k]
  >
}
