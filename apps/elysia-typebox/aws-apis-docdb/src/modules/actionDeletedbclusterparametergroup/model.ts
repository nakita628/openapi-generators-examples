import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletedbclusterparametergroupModel = {
  GET_DeleteDBClusterParameterGroupQuery: t.Object({
    DBClusterParameterGroupName: t.String(),
    Action: t.Literal('DeleteDBClusterParameterGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DeleteDBClusterParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteDBClusterParameterGroupQuery: t.Object({
    Action: t.Literal('DeleteDBClusterParameterGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DeleteDBClusterParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletedbclusterparametergroupModel = {
  [k in keyof typeof ActionDeletedbclusterparametergroupModel]: UnwrapSchema<
    (typeof ActionDeletedbclusterparametergroupModel)[k]
  >
}
