import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteclusterparametergroupModel = {
  GET_DeleteClusterParameterGroupQuery: t.Object({
    ParameterGroupName: t.String({ maxLength: 2147483647 }),
    Action: t.Literal('DeleteClusterParameterGroup'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DeleteClusterParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteClusterParameterGroupQuery: t.Object({
    Action: t.Literal('DeleteClusterParameterGroup'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DeleteClusterParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteclusterparametergroupModel = {
  [k in keyof typeof ActionDeleteclusterparametergroupModel]: UnwrapSchema<
    (typeof ActionDeleteclusterparametergroupModel)[k]
  >
}
