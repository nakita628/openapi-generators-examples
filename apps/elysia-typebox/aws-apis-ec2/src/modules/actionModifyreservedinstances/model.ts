import { t, type UnwrapSchema } from 'elysia'
import { ReservedInstancesConfigurationSchema } from '../../components/schemas'

export const ActionModifyreservedinstancesModel = {
  GET_ModifyReservedInstancesQuery: t.Object({
    ReservedInstancesId: t.Array(t.String()),
    ClientToken: t.Optional(t.String()),
    ReservedInstancesConfigurationSetItemType: t.Array(
      t.Intersect([ReservedInstancesConfigurationSchema, t.Unknown()]),
    ),
    Action: t.Literal('ModifyReservedInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyReservedInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyReservedInstancesQuery: t.Object({
    Action: t.Literal('ModifyReservedInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyReservedInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyreservedinstancesModel = {
  [k in keyof typeof ActionModifyreservedinstancesModel]: UnwrapSchema<
    (typeof ActionModifyreservedinstancesModel)[k]
  >
}
