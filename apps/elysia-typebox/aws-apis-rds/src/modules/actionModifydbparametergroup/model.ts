import { t, type UnwrapSchema } from 'elysia'
import { ParameterSchema } from '../../components/schemas'

export const ActionModifydbparametergroupModel = {
  GET_ModifyDBParameterGroupQuery: t.Object({
    DBParameterGroupName: t.String(),
    Parameters: t.Array(t.Intersect([ParameterSchema, t.Unknown()])),
    Action: t.Literal('ModifyDBParameterGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ModifyDBParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyDBParameterGroupQuery: t.Object({
    Action: t.Literal('ModifyDBParameterGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ModifyDBParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifydbparametergroupModel = {
  [k in keyof typeof ActionModifydbparametergroupModel]: UnwrapSchema<
    (typeof ActionModifydbparametergroupModel)[k]
  >
}
