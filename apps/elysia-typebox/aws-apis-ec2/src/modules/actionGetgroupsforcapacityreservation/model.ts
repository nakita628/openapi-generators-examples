import { t, type UnwrapSchema } from 'elysia'

export const ActionGetgroupsforcapacityreservationModel = {
  GET_GetGroupsForCapacityReservationQuery: t.Object({
    CapacityReservationId: t.String(),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('GetGroupsForCapacityReservation'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetGroupsForCapacityReservationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetGroupsForCapacityReservationQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('GetGroupsForCapacityReservation'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetGroupsForCapacityReservationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetgroupsforcapacityreservationModel = {
  [k in keyof typeof ActionGetgroupsforcapacityreservationModel]: UnwrapSchema<
    (typeof ActionGetgroupsforcapacityreservationModel)[k]
  >
}
