import { t, type UnwrapSchema } from 'elysia'
import {
  ReservationFleetInstanceSpecificationSchema,
  TagSpecificationSchema,
} from '../../components/schemas'

export const ActionCreatecapacityreservationfleetModel = {
  GET_CreateCapacityReservationFleetQuery: t.Object({
    AllocationStrategy: t.Optional(t.String()),
    ClientToken: t.Optional(t.String()),
    InstanceTypeSpecification: t.Array(ReservationFleetInstanceSpecificationSchema),
    Tenancy: t.Optional(t.Literal('default')),
    TotalTargetCapacity: t.Integer({ maximum: 9007199254740991 }),
    EndDate: t.Optional(t.Date()),
    InstanceMatchCriteria: t.Optional(t.Literal('open')),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateCapacityReservationFleet'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateCapacityReservationFleetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateCapacityReservationFleetQuery: t.Object({
    Action: t.Literal('CreateCapacityReservationFleet'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateCapacityReservationFleetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatecapacityreservationfleetModel = {
  [k in keyof typeof ActionCreatecapacityreservationfleetModel]: UnwrapSchema<
    (typeof ActionCreatecapacityreservationfleetModel)[k]
  >
}
