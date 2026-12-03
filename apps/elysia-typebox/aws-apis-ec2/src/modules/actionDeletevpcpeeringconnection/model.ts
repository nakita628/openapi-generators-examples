import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletevpcpeeringconnectionModel = {
  GET_DeleteVpcPeeringConnectionQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    VpcPeeringConnectionId: t.String(),
    Action: t.Literal('DeleteVpcPeeringConnection'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteVpcPeeringConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteVpcPeeringConnectionQuery: t.Object({
    Action: t.Literal('DeleteVpcPeeringConnection'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteVpcPeeringConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletevpcpeeringconnectionModel = {
  [k in keyof typeof ActionDeletevpcpeeringconnectionModel]: UnwrapSchema<
    (typeof ActionDeletevpcpeeringconnectionModel)[k]
  >
}
