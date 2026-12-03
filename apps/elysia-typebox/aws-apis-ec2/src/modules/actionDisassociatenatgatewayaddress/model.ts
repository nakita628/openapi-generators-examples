import { t, type UnwrapSchema } from 'elysia'

export const ActionDisassociatenatgatewayaddressModel = {
  GET_DisassociateNatGatewayAddressQuery: t.Object({
    NatGatewayId: t.String(),
    AssociationId: t.Array(t.String()),
    MaxDrainDurationSeconds: t.Optional(t.Integer({ minimum: 1, maximum: 4000 })),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DisassociateNatGatewayAddress'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisassociateNatGatewayAddressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisassociateNatGatewayAddressQuery: t.Object({
    Action: t.Literal('DisassociateNatGatewayAddress'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisassociateNatGatewayAddressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisassociatenatgatewayaddressModel = {
  [k in keyof typeof ActionDisassociatenatgatewayaddressModel]: UnwrapSchema<
    (typeof ActionDisassociatenatgatewayaddressModel)[k]
  >
}
