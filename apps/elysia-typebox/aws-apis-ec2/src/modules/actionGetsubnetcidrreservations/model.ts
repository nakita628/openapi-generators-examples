import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionGetsubnetcidrreservationsModel = {
  GET_GetSubnetCidrReservationsQuery: t.Object({
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    SubnetId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 1000 })),
    Action: t.Literal('GetSubnetCidrReservations'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetSubnetCidrReservationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetSubnetCidrReservationsQuery: t.Object({
    Action: t.Literal('GetSubnetCidrReservations'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetSubnetCidrReservationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetsubnetcidrreservationsModel = {
  [k in keyof typeof ActionGetsubnetcidrreservationsModel]: UnwrapSchema<
    (typeof ActionGetsubnetcidrreservationsModel)[k]
  >
}
