import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatenatgatewayModel = {
  GET_CreateNatGatewayQuery: t.Object({
    AllocationId: t.Optional(t.String()),
    ClientToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    SubnetId: t.String(),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    ConnectivityType: t.Optional(t.UnionEnum(['private', 'public'], { default: undefined })),
    PrivateIpAddress: t.Optional(t.String()),
    SecondaryAllocationId: t.Optional(t.Array(t.String())),
    SecondaryPrivateIpAddress: t.Optional(t.Array(t.String())),
    SecondaryPrivateIpAddressCount: t.Optional(t.Integer({ minimum: 1, maximum: 7 })),
    Action: t.Literal('CreateNatGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateNatGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateNatGatewayQuery: t.Object({
    Action: t.Literal('CreateNatGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateNatGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatenatgatewayModel = {
  [k in keyof typeof ActionCreatenatgatewayModel]: UnwrapSchema<
    (typeof ActionCreatenatgatewayModel)[k]
  >
}
