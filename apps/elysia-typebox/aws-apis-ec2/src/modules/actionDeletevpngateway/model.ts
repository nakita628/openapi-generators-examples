import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletevpngatewayModel = {
  GET_DeleteVpnGatewayQuery: t.Object({
    VpnGatewayId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteVpnGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteVpnGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteVpnGatewayQuery: t.Object({
    Action: t.Literal('DeleteVpnGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteVpnGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletevpngatewayModel = {
  [k in keyof typeof ActionDeletevpngatewayModel]: UnwrapSchema<
    (typeof ActionDeletevpngatewayModel)[k]
  >
}
