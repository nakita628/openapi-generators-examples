import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreatecacheparametergroupModel = {
  GET_CreateCacheParameterGroupQuery: t.Object({
    CacheParameterGroupName: t.String(),
    CacheParameterGroupFamily: t.String(),
    Description: t.String(),
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    Action: t.Literal('CreateCacheParameterGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_CreateCacheParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateCacheParameterGroupQuery: t.Object({
    Action: t.Literal('CreateCacheParameterGroup'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_CreateCacheParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatecacheparametergroupModel = {
  [k in keyof typeof ActionCreatecacheparametergroupModel]: UnwrapSchema<
    (typeof ActionCreatecacheparametergroupModel)[k]
  >
}
