import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  InsertAddressesforSubscriptionRequestSchema,
  ItemSchema,
  MetadatumSchema,
  PlanSchema,
  PurchaseSettingsSchema,
  ShippingAddressSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure.input(type({ customerId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSubscriptionsList: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSubscriptionsSubscriptionId: t.procedure
    .input(type({ subscriptionId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        subscriptionId: 'string',
        isSkipped: 'boolean',
        item: ItemSchema,
        metadata: type(MetadatumSchema).array().describe(''),
        plan: PlanSchema,
        purchaseSettings: PurchaseSettingsSchema,
        shippingAddress: ShippingAddressSchema,
        status: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdAddresses: t.procedure
    .input(
      type({
        subscriptionId: 'string',
        body: type(InsertAddressesforSubscriptionRequestSchema).array().describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsSubscriptionIdCancel: t.procedure
    .input(type({ subscriptionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdFrequencyOptions: t.procedure
    .input(type({ subscriptionId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
