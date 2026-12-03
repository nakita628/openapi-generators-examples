import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletesubnetcidrreservationModel = {
  GET_DeleteSubnetCidrReservationQuery: t.Object({
    SubnetCidrReservationId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteSubnetCidrReservation'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteSubnetCidrReservationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteSubnetCidrReservationQuery: t.Object({
    Action: t.Literal('DeleteSubnetCidrReservation'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteSubnetCidrReservationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletesubnetcidrreservationModel = {
  [k in keyof typeof ActionDeletesubnetcidrreservationModel]: UnwrapSchema<
    (typeof ActionDeletesubnetcidrreservationModel)[k]
  >
}
