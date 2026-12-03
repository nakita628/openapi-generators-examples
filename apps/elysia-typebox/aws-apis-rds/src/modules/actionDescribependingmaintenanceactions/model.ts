import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribependingmaintenanceactionsModel = {
  GET_DescribePendingMaintenanceActionsQuery: t.Object({
    ResourceIdentifier: t.Optional(t.String()),
    Filters: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    Marker: t.Optional(t.String()),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('DescribePendingMaintenanceActions'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DescribePendingMaintenanceActionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribePendingMaintenanceActionsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribePendingMaintenanceActions'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DescribePendingMaintenanceActionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribependingmaintenanceactionsModel = {
  [k in keyof typeof ActionDescribependingmaintenanceactionsModel]: UnwrapSchema<
    (typeof ActionDescribependingmaintenanceactionsModel)[k]
  >
}
