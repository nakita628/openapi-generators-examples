import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatecarriergatewayModel = {
  GET_CreateCarrierGatewayQuery: t.Object({
    VpcId: t.String(),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    ClientToken: t.Optional(t.String()),
    Action: t.Literal('CreateCarrierGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateCarrierGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateCarrierGatewayQuery: t.Object({
    Action: t.Literal('CreateCarrierGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateCarrierGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatecarriergatewayModel = {
  [k in keyof typeof ActionCreatecarriergatewayModel]: UnwrapSchema<
    (typeof ActionCreatecarriergatewayModel)[k]
  >
}
