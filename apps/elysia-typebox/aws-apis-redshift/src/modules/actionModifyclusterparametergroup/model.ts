import { t, type UnwrapSchema } from 'elysia'
import { ParameterSchema } from '../../components/schemas'

export const ActionModifyclusterparametergroupModel = {
  GET_ModifyClusterParameterGroupQuery: t.Object({
    ParameterGroupName: t.String({ maxLength: 2147483647 }),
    Parameters: t.Array(t.Intersect([ParameterSchema, t.Unknown()])),
    Action: t.Literal('ModifyClusterParameterGroup'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_ModifyClusterParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyClusterParameterGroupQuery: t.Object({
    Action: t.Literal('ModifyClusterParameterGroup'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_ModifyClusterParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyclusterparametergroupModel = {
  [k in keyof typeof ActionModifyclusterparametergroupModel]: UnwrapSchema<
    (typeof ActionModifyclusterparametergroupModel)[k]
  >
}
