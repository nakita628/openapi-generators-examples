import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdditionalComponentSchema,
  Item1Schema,
  MetadatumSchema,
  PlanSchema,
  PurchaseSettingsSchema,
  ShippingAddressSchema,
  SkuSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsGroupRouter = t.router({
  getSubscriptionsGroup: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSubscriptionsGroupList: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSubscriptionsGroupNextPurchaseDateStr: t.procedure
    .input(type({ dateStr: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupSimulateGroupId: t.procedure.input(type({ groupId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSubscriptionsGroupGroupId: t.procedure.input(type({ groupId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSubscriptionsGroupGroupId: t.procedure
    .input(
      type({
        groupId: 'string',
        isSkipped: 'boolean',
        item: type(Item1Schema).array().describe(''),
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
  postSubscriptionsGroupGroupIdAdditem: t.procedure
    .input(
      type({
        groupId: 'string',
        endpoint: 'string',
        priceAtSubscriptionDate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        sellingPrice: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        sku: SkuSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdAddresses: t.procedure
    .input(type({ groupId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsGroupGroupIdAddresses: t.procedure
    .input(
      type({
        groupId: 'string',
        additionalComponents: type(AdditionalComponentSchema).array().describe(''),
        addressId: 'string',
        addressName: 'string',
        addressType: 'string',
        city: 'string',
        complement: 'string',
        country: 'string',
        formattedAddress: 'string',
        geoCoordinate: type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .describe(''),
        neighborhood: 'string',
        number: 'string',
        postalCode: 'string',
        receiverName: 'string',
        reference: 'string',
        state: 'string',
        street: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsGroupGroupIdCancel: t.procedure
    .input(type({ groupId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdConfig: t.procedure.input(type({ groupId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSubscriptionsGroupGroupIdConversationMessage: t.procedure
    .input(type({ groupId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdFrequencyOptions: t.procedure
    .input(type({ groupId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdPaymentSystems: t.procedure
    .input(type({ groupId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdWillCreate: t.procedure
    .input(type({ groupId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsGroupGroupidInstancesInstanceIdRetry: t.procedure
    .input(type({ groupid: 'string', instanceId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
