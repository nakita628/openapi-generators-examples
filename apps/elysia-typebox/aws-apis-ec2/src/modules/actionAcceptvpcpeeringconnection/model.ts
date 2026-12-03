import { t, type UnwrapSchema } from 'elysia'

export const ActionAcceptvpcpeeringconnectionModel = {
  GET_AcceptVpcPeeringConnectionQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    VpcPeeringConnectionId: t.String(),
    Action: t.Literal('AcceptVpcPeeringConnection'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AcceptVpcPeeringConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AcceptVpcPeeringConnectionQuery: t.Object({
    Action: t.Literal('AcceptVpcPeeringConnection'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AcceptVpcPeeringConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAcceptvpcpeeringconnectionModel = {
  [k in keyof typeof ActionAcceptvpcpeeringconnectionModel]: UnwrapSchema<
    (typeof ActionAcceptvpcpeeringconnectionModel)[k]
  >
}
