import { t, type UnwrapSchema } from 'elysia'
import { ParameterSchema } from '../../components/schemas'

export const ActionModifydbclusterparametergroupModel = {
  GET_ModifyDBClusterParameterGroupQuery: t.Object({
    DBClusterParameterGroupName: t.String(),
    Parameters: t.Array(t.Intersect([ParameterSchema, t.Unknown()])),
    Action: t.Literal('ModifyDBClusterParameterGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ModifyDBClusterParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyDBClusterParameterGroupQuery: t.Object({
    Action: t.Literal('ModifyDBClusterParameterGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ModifyDBClusterParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifydbclusterparametergroupModel = {
  [k in keyof typeof ActionModifydbclusterparametergroupModel]: UnwrapSchema<
    (typeof ActionModifydbclusterparametergroupModel)[k]
  >
}
