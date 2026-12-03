import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreateegressonlyinternetgatewayModel = {
  GET_CreateEgressOnlyInternetGatewayQuery: t.Object({
    ClientToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    VpcId: t.String(),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    Action: t.Literal('CreateEgressOnlyInternetGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateEgressOnlyInternetGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateEgressOnlyInternetGatewayQuery: t.Object({
    Action: t.Literal('CreateEgressOnlyInternetGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateEgressOnlyInternetGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateegressonlyinternetgatewayModel = {
  [k in keyof typeof ActionCreateegressonlyinternetgatewayModel]: UnwrapSchema<
    (typeof ActionCreateegressonlyinternetgatewayModel)[k]
  >
}
