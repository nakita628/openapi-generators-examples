import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatesubnetcidrreservationModel = {
  GET_CreateSubnetCidrReservationQuery: t.Object({
    SubnetId: t.String(),
    Cidr: t.String(),
    ReservationType: t.UnionEnum(['prefix', 'explicit'], { default: undefined }),
    Description: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    Action: t.Literal('CreateSubnetCidrReservation'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateSubnetCidrReservationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateSubnetCidrReservationQuery: t.Object({
    Action: t.Literal('CreateSubnetCidrReservation'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateSubnetCidrReservationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatesubnetcidrreservationModel = {
  [k in keyof typeof ActionCreatesubnetcidrreservationModel]: UnwrapSchema<
    (typeof ActionCreatesubnetcidrreservationModel)[k]
  >
}
