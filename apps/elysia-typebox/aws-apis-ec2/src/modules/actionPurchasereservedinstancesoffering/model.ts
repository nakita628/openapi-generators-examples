import { t, type UnwrapSchema } from 'elysia'
import { CurrencyCodeValuesSchema, DoubleSchema } from '../../components/schemas'

export const ActionPurchasereservedinstancesofferingModel = {
  GET_PurchaseReservedInstancesOfferingQuery: t.Object({
    InstanceCount: t.Integer({ maximum: 9007199254740991 }),
    ReservedInstancesOfferingId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    LimitPrice: t.Optional(
      t.ObjectString(
        {
          Amount: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
          CurrencyCode: t.Optional(t.Intersect([CurrencyCodeValuesSchema, t.Unknown()])),
        },
        { description: 'Describes the limit price of a Reserved Instance offering.' },
      ),
    ),
    PurchaseTime: t.Optional(t.Date()),
    Action: t.Literal('PurchaseReservedInstancesOffering'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_PurchaseReservedInstancesOfferingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PurchaseReservedInstancesOfferingQuery: t.Object({
    Action: t.Literal('PurchaseReservedInstancesOffering'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_PurchaseReservedInstancesOfferingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPurchasereservedinstancesofferingModel = {
  [k in keyof typeof ActionPurchasereservedinstancesofferingModel]: UnwrapSchema<
    (typeof ActionPurchasereservedinstancesofferingModel)[k]
  >
}
