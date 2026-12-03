import { t, type UnwrapSchema } from 'elysia'
import { ParameterSchema } from '../../components/schemas'

export const ActionResetclusterparametergroupModel = {
  GET_ResetClusterParameterGroupQuery: t.Object({
    ParameterGroupName: t.String({ maxLength: 2147483647 }),
    ResetAllParameters: t.Optional(t.Boolean()),
    Parameters: t.Optional(t.Array(t.Intersect([ParameterSchema, t.Unknown()]))),
    Action: t.Literal('ResetClusterParameterGroup'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_ResetClusterParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ResetClusterParameterGroupQuery: t.Object({
    Action: t.Literal('ResetClusterParameterGroup'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_ResetClusterParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionResetclusterparametergroupModel = {
  [k in keyof typeof ActionResetclusterparametergroupModel]: UnwrapSchema<
    (typeof ActionResetclusterparametergroupModel)[k]
  >
}
