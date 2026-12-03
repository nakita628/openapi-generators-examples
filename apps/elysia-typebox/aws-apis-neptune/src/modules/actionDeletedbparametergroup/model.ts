import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletedbparametergroupModel = {
  GET_DeleteDBParameterGroupQuery: t.Object({
    DBParameterGroupName: t.String(),
    Action: t.Literal('DeleteDBParameterGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DeleteDBParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteDBParameterGroupQuery: t.Object({
    Action: t.Literal('DeleteDBParameterGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DeleteDBParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletedbparametergroupModel = {
  [k in keyof typeof ActionDeletedbparametergroupModel]: UnwrapSchema<
    (typeof ActionDeletedbparametergroupModel)[k]
  >
}
