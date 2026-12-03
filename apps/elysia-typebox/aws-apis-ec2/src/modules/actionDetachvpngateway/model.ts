import { t, type UnwrapSchema } from 'elysia'

export const ActionDetachvpngatewayModel = {
  GET_DetachVpnGatewayQuery: t.Object({
    VpcId: t.String(),
    VpnGatewayId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DetachVpnGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DetachVpnGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DetachVpnGatewayQuery: t.Object({
    Action: t.Literal('DetachVpnGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DetachVpnGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDetachvpngatewayModel = {
  [k in keyof typeof ActionDetachvpngatewayModel]: UnwrapSchema<
    (typeof ActionDetachvpngatewayModel)[k]
  >
}
