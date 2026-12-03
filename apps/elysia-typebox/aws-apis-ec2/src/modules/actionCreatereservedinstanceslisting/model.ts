import { t, type UnwrapSchema } from 'elysia'
import { PriceScheduleSpecificationSchema } from '../../components/schemas'

export const ActionCreatereservedinstanceslistingModel = {
  GET_CreateReservedInstancesListingQuery: t.Object({
    ClientToken: t.String(),
    InstanceCount: t.Integer({ maximum: 9007199254740991 }),
    PriceSchedules: t.Array(t.Intersect([PriceScheduleSpecificationSchema, t.Unknown()])),
    ReservedInstancesId: t.String(),
    Action: t.Literal('CreateReservedInstancesListing'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateReservedInstancesListingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateReservedInstancesListingQuery: t.Object({
    Action: t.Literal('CreateReservedInstancesListing'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateReservedInstancesListingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatereservedinstanceslistingModel = {
  [k in keyof typeof ActionCreatereservedinstanceslistingModel]: UnwrapSchema<
    (typeof ActionCreatereservedinstanceslistingModel)[k]
  >
}
