import { t, type UnwrapSchema } from 'elysia'
import { ParameterNameValueSchema } from '../../components/schemas'

export const ActionResetcacheparametergroupModel = {
  GET_ResetCacheParameterGroupQuery: t.Object({
    CacheParameterGroupName: t.String(),
    ResetAllParameters: t.Optional(t.Boolean()),
    ParameterNameValues: t.Optional(t.Array(t.Intersect([ParameterNameValueSchema, t.Unknown()]))),
    Action: t.Literal('ResetCacheParameterGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_ResetCacheParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ResetCacheParameterGroupQuery: t.Object({
    Action: t.Literal('ResetCacheParameterGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_ResetCacheParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionResetcacheparametergroupModel = {
  [k in keyof typeof ActionResetcacheparametergroupModel]: UnwrapSchema<
    (typeof ActionResetcacheparametergroupModel)[k]
  >
}
