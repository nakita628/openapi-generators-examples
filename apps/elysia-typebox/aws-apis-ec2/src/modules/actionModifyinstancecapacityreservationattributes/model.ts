import { t, type UnwrapSchema } from 'elysia'
import {
  CapacityReservationPreferenceSchema,
  CapacityReservationTargetSchema,
} from '../../components/schemas'

export const ActionModifyinstancecapacityreservationattributesModel = {
  GET_ModifyInstanceCapacityReservationAttributesQuery: t.Object({
    InstanceId: t.String(),
    CapacityReservationSpecification: t.ObjectString(
      {
        CapacityReservationPreference: t.Optional(
          t.Intersect([CapacityReservationPreferenceSchema, t.Unknown()]),
        ),
        CapacityReservationTarget: t.Optional(
          t.Intersect([CapacityReservationTargetSchema, t.Unknown()]),
        ),
      },
      {
        description:
          "<p>Describes an instance's Capacity Reservation targeting option. You can specify only one parameter at a time. If you specify <code>CapacityReservationPreference</code> and <code>CapacityReservationTarget</code>, the request fails.</p> <p>Use the <code>CapacityReservationPreference</code> parameter to configure the instance to run as an On-Demand Instance or to run in any <code>open</code> Capacity Reservation that has matching attributes (instance type, platform, Availability Zone). Use the <code>CapacityReservationTarget</code> parameter to explicitly target a specific Capacity Reservation or a Capacity Reservation group.</p>",
      },
    ),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyInstanceCapacityReservationAttributes'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyInstanceCapacityReservationAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyInstanceCapacityReservationAttributesQuery: t.Object({
    Action: t.Literal('ModifyInstanceCapacityReservationAttributes'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyInstanceCapacityReservationAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyinstancecapacityreservationattributesModel = {
  [k in keyof typeof ActionModifyinstancecapacityreservationattributesModel]: UnwrapSchema<
    (typeof ActionModifyinstancecapacityreservationattributesModel)[k]
  >
}
