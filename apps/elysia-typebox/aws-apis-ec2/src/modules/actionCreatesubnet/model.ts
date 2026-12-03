import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatesubnetModel = {
  GET_CreateSubnetQuery: t.Object({
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    AvailabilityZone: t.Optional(t.String()),
    AvailabilityZoneId: t.Optional(t.String()),
    CidrBlock: t.Optional(t.String()),
    Ipv6CidrBlock: t.Optional(t.String()),
    OutpostArn: t.Optional(t.String()),
    VpcId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Ipv6Native: t.Optional(t.Boolean()),
    Action: t.Literal('CreateSubnet'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateSubnetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateSubnetQuery: t.Object({
    Action: t.Literal('CreateSubnet'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateSubnetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatesubnetModel = {
  [k in keyof typeof ActionCreatesubnetModel]: UnwrapSchema<(typeof ActionCreatesubnetModel)[k]>
}
