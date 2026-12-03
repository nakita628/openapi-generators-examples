import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletecacheparametergroupModel = {
  GET_DeleteCacheParameterGroupQuery: t.Object({
    CacheParameterGroupName: t.String(),
    Action: t.Literal('DeleteCacheParameterGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_DeleteCacheParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteCacheParameterGroupQuery: t.Object({
    Action: t.Literal('DeleteCacheParameterGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_DeleteCacheParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletecacheparametergroupModel = {
  [k in keyof typeof ActionDeletecacheparametergroupModel]: UnwrapSchema<
    (typeof ActionDeletecacheparametergroupModel)[k]
  >
}
