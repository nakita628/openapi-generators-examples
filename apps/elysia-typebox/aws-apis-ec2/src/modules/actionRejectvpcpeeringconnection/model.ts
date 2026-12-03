import { t, type UnwrapSchema } from 'elysia'

export const ActionRejectvpcpeeringconnectionModel = {
  GET_RejectVpcPeeringConnectionQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    VpcPeeringConnectionId: t.String(),
    Action: t.Literal('RejectVpcPeeringConnection'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_RejectVpcPeeringConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RejectVpcPeeringConnectionQuery: t.Object({
    Action: t.Literal('RejectVpcPeeringConnection'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_RejectVpcPeeringConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRejectvpcpeeringconnectionModel = {
  [k in keyof typeof ActionRejectvpcpeeringconnectionModel]: UnwrapSchema<
    (typeof ActionRejectvpcpeeringconnectionModel)[k]
  >
}
