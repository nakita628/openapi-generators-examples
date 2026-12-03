import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatevpcpeeringconnectionModel = {
  GET_CreateVpcPeeringConnectionQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    PeerOwnerId: t.Optional(t.String()),
    PeerVpcId: t.Optional(t.String()),
    VpcId: t.String(),
    PeerRegion: t.Optional(t.String()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    Action: t.Literal('CreateVpcPeeringConnection'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateVpcPeeringConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateVpcPeeringConnectionQuery: t.Object({
    Action: t.Literal('CreateVpcPeeringConnection'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateVpcPeeringConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatevpcpeeringconnectionModel = {
  [k in keyof typeof ActionCreatevpcpeeringconnectionModel]: UnwrapSchema<
    (typeof ActionCreatevpcpeeringconnectionModel)[k]
  >
}
