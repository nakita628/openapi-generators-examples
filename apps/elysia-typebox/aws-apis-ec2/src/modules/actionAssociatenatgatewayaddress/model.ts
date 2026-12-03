import { t, type UnwrapSchema } from 'elysia'

export const ActionAssociatenatgatewayaddressModel = {
  GET_AssociateNatGatewayAddressQuery: t.Object({
    NatGatewayId: t.String(),
    AllocationId: t.Array(t.String()),
    PrivateIpAddress: t.Optional(t.Array(t.String())),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('AssociateNatGatewayAddress'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AssociateNatGatewayAddressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssociateNatGatewayAddressQuery: t.Object({
    Action: t.Literal('AssociateNatGatewayAddress'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AssociateNatGatewayAddressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssociatenatgatewayaddressModel = {
  [k in keyof typeof ActionAssociatenatgatewayaddressModel]: UnwrapSchema<
    (typeof ActionAssociatenatgatewayaddressModel)[k]
  >
}
