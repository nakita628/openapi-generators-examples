import { t, type UnwrapSchema } from 'elysia'
import { ParameterNameValueSchema } from '../../components/schemas'

export const ActionModifycacheparametergroupModel = {
  GET_ModifyCacheParameterGroupQuery: t.Object({
    CacheParameterGroupName: t.String(),
    ParameterNameValues: t.Array(t.Intersect([ParameterNameValueSchema, t.Unknown()])),
    Action: t.Literal('ModifyCacheParameterGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_ModifyCacheParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyCacheParameterGroupQuery: t.Object({
    Action: t.Literal('ModifyCacheParameterGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_ModifyCacheParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifycacheparametergroupModel = {
  [k in keyof typeof ActionModifycacheparametergroupModel]: UnwrapSchema<
    (typeof ActionModifycacheparametergroupModel)[k]
  >
}
