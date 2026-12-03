import { t, type UnwrapSchema } from 'elysia'
import { PurchaseRequestSchema } from '../../components/schemas'

export const ActionPurchasescheduledinstancesModel = {
  GET_PurchaseScheduledInstancesQuery: t.Object({
    ClientToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    PurchaseRequest: t.Array(t.Intersect([PurchaseRequestSchema, t.Unknown()]), { minItems: 1 }),
    Action: t.Literal('PurchaseScheduledInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_PurchaseScheduledInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PurchaseScheduledInstancesQuery: t.Object({
    Action: t.Literal('PurchaseScheduledInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_PurchaseScheduledInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPurchasescheduledinstancesModel = {
  [k in keyof typeof ActionPurchasescheduledinstancesModel]: UnwrapSchema<
    (typeof ActionPurchasescheduledinstancesModel)[k]
  >
}
