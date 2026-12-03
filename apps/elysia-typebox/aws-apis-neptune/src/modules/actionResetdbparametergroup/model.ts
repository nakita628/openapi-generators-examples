import { t, type UnwrapSchema } from 'elysia'
import { ParameterSchema } from '../../components/schemas'

export const ActionResetdbparametergroupModel = {
  GET_ResetDBParameterGroupQuery: t.Object({
    DBParameterGroupName: t.String(),
    ResetAllParameters: t.Optional(t.Boolean()),
    Parameters: t.Optional(t.Array(t.Intersect([ParameterSchema, t.Unknown()]))),
    Action: t.Literal('ResetDBParameterGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ResetDBParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ResetDBParameterGroupQuery: t.Object({
    Action: t.Literal('ResetDBParameterGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ResetDBParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionResetdbparametergroupModel = {
  [k in keyof typeof ActionResetdbparametergroupModel]: UnwrapSchema<
    (typeof ActionResetdbparametergroupModel)[k]
  >
}
