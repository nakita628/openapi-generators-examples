import { t, type UnwrapSchema } from 'elysia'
import { ParameterSchema } from '../../components/schemas'

export const ActionResetdbclusterparametergroupModel = {
  GET_ResetDBClusterParameterGroupQuery: t.Object({
    DBClusterParameterGroupName: t.String(),
    ResetAllParameters: t.Optional(t.Boolean()),
    Parameters: t.Optional(t.Array(t.Intersect([ParameterSchema, t.Unknown()]))),
    Action: t.Literal('ResetDBClusterParameterGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ResetDBClusterParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ResetDBClusterParameterGroupQuery: t.Object({
    Action: t.Literal('ResetDBClusterParameterGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ResetDBClusterParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionResetdbclusterparametergroupModel = {
  [k in keyof typeof ActionResetdbclusterparametergroupModel]: UnwrapSchema<
    (typeof ActionResetdbclusterparametergroupModel)[k]
  >
}
