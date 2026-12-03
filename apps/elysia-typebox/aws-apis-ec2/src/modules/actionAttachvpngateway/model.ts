import { t, type UnwrapSchema } from 'elysia'

export const ActionAttachvpngatewayModel = {
  GET_AttachVpnGatewayQuery: t.Object({
    VpcId: t.String(),
    VpnGatewayId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('AttachVpnGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AttachVpnGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AttachVpnGatewayQuery: t.Object({
    Action: t.Literal('AttachVpnGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AttachVpnGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAttachvpngatewayModel = {
  [k in keyof typeof ActionAttachvpngatewayModel]: UnwrapSchema<
    (typeof ActionAttachvpngatewayModel)[k]
  >
}
