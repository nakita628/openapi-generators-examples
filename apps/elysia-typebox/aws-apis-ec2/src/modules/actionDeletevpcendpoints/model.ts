import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletevpcendpointsModel = {
  GET_DeleteVpcEndpointsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    VpcEndpointId: t.Array(t.String()),
    Action: t.Literal('DeleteVpcEndpoints'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteVpcEndpointsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteVpcEndpointsQuery: t.Object({
    Action: t.Literal('DeleteVpcEndpoints'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteVpcEndpointsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletevpcendpointsModel = {
  [k in keyof typeof ActionDeletevpcendpointsModel]: UnwrapSchema<
    (typeof ActionDeletevpcendpointsModel)[k]
  >
}
