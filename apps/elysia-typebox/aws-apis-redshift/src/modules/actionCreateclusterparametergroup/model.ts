import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreateclusterparametergroupModel = {
  GET_CreateClusterParameterGroupQuery: t.Object({
    ParameterGroupName: t.String({ maxLength: 2147483647 }),
    ParameterGroupFamily: t.String({ maxLength: 2147483647 }),
    Description: t.String({ maxLength: 2147483647 }),
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    Action: t.Literal('CreateClusterParameterGroup'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_CreateClusterParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateClusterParameterGroupQuery: t.Object({
    Action: t.Literal('CreateClusterParameterGroup'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_CreateClusterParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateclusterparametergroupModel = {
  [k in keyof typeof ActionCreateclusterparametergroupModel]: UnwrapSchema<
    (typeof ActionCreateclusterparametergroupModel)[k]
  >
}
