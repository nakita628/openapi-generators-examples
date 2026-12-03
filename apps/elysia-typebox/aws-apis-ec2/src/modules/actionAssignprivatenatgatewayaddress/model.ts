import { t, type UnwrapSchema } from 'elysia'

export const ActionAssignprivatenatgatewayaddressModel = {
  GET_AssignPrivateNatGatewayAddressQuery: t.Object({
    NatGatewayId: t.String(),
    PrivateIpAddress: t.Optional(t.Array(t.String())),
    PrivateIpAddressCount: t.Optional(t.Integer({ minimum: 1, maximum: 7 })),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('AssignPrivateNatGatewayAddress'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AssignPrivateNatGatewayAddressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssignPrivateNatGatewayAddressQuery: t.Object({
    Action: t.Literal('AssignPrivateNatGatewayAddress'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AssignPrivateNatGatewayAddressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssignprivatenatgatewayaddressModel = {
  [k in keyof typeof ActionAssignprivatenatgatewayaddressModel]: UnwrapSchema<
    (typeof ActionAssignprivatenatgatewayaddressModel)[k]
  >
}
