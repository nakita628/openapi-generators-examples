import { t, type UnwrapSchema } from 'elysia'

export const ActionModifycapacityreservationfleetModel = {
  GET_ModifyCapacityReservationFleetQuery: t.Object({
    CapacityReservationFleetId: t.String(),
    TotalTargetCapacity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    EndDate: t.Optional(t.Date()),
    DryRun: t.Optional(t.Boolean()),
    RemoveEndDate: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyCapacityReservationFleet'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyCapacityReservationFleetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyCapacityReservationFleetQuery: t.Object({
    Action: t.Literal('ModifyCapacityReservationFleet'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyCapacityReservationFleetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifycapacityreservationfleetModel = {
  [k in keyof typeof ActionModifycapacityreservationfleetModel]: UnwrapSchema<
    (typeof ActionModifycapacityreservationfleetModel)[k]
  >
}
