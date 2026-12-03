import { t, type UnwrapSchema } from 'elysia'

export const ActionModifycapacityreservationModel = {
  GET_ModifyCapacityReservationQuery: t.Object({
    CapacityReservationId: t.String(),
    InstanceCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    EndDate: t.Optional(t.Date()),
    EndDateType: t.Optional(t.UnionEnum(['unlimited', 'limited'], { default: undefined })),
    Accept: t.Optional(t.Boolean()),
    DryRun: t.Optional(t.Boolean()),
    AdditionalInfo: t.Optional(t.String()),
    Action: t.Literal('ModifyCapacityReservation'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyCapacityReservationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyCapacityReservationQuery: t.Object({
    Action: t.Literal('ModifyCapacityReservation'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyCapacityReservationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifycapacityreservationModel = {
  [k in keyof typeof ActionModifycapacityreservationModel]: UnwrapSchema<
    (typeof ActionModifycapacityreservationModel)[k]
  >
}
