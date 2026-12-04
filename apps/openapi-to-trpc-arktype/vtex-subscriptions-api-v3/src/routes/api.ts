import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PlanThinRequestSchema,
  PurchaseSettingsThinRequestSchema,
  ReportResponseSchema,
  SettingsSchema,
  ShippingAddressSchema,
  SimulateResponseVOSchema,
  StorePlanSchema,
  SubscriptionCycleResponseSchema,
  SubscriptionGroupRequestSchema,
  SubscriptionGroupResponseSchema,
  SubscriptionReportSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiRnsPubCycles: t.procedure
    .input(
      type({
        'beginDate?': 'string | null',
        'endDate?': 'string | null',
        'subscriptionId?': 'string | null',
        'customerEmail?': 'string | null',
        'status?': 'string | null',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(SubscriptionCycleResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPubCyclesCycleId: t.procedure
    .input(type({ cycleId: 'string | null' }))
    .output(SubscriptionCycleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRnsPubCyclesCycleIdRetry: t.procedure
    .input(type({ cycleId: 'string | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPubSubscriptions: t.procedure
    .input(
      type({
        'customerEmail?': 'string | null',
        'status?': 'string | null',
        'addressId?': 'string | null',
        'paymentId?': 'string | null',
        'planId?': 'string | null',
        'nextPurchaseDate?': 'string | null',
        'originalOrderId?': 'string | null',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(SubscriptionGroupResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRnsPubSubscriptions: t.procedure
    .input(SubscriptionGroupRequestSchema)
    .output(SubscriptionGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRnsPubSubscriptionsSimulate: t.procedure
    .input(SubscriptionGroupRequestSchema)
    .output(SimulateResponseVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPubSubscriptionsId: t.procedure
    .input(type({ id: 'string | null' }))
    .output(SubscriptionGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiRnsPubSubscriptionsId: t.procedure
    .input(
      type({
        id: 'string',
        'isSkipped?': type('boolean | null').describe(
          'When set as `true`, it means the shopper asked to skip the next subscription order, and when set as `false`, no subscription order is going to be skipped.',
        ),
        'plan?': PlanThinRequestSchema,
        'purchaseSettings?': PurchaseSettingsThinRequestSchema,
        'shippingAddress?': ShippingAddressSchema,
        'status?': type('string | null').describe(
          'Status to which you wish to update the subscription. The accepted values are: \r\n- `ACTIVE` \r\n- `PAUSED` \r\n- `CANCELLED` \r\n- `EXPIRED` \r\n- `MISSING`',
        ),
        'title?': type('string | null').describe('Name of the subscription.'),
      }),
    )
    .output(SubscriptionGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRnsPubSubscriptionsIdItems: t.procedure
    .input(
      type({
        id: 'string | null',
        'manualPrice?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Manual price.'),
        'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Amount of units in the cart.',
        ),
        'skuId?': type('string | null').describe('SKU ID.'),
      }),
    )
    .output(SubscriptionGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRnsPubSubscriptionsIdItemsItemId: t.procedure
    .input(type({ id: 'string | null', itemId: 'string | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiRnsPubSubscriptionsIdItemsItemId: t.procedure
    .input(
      type({
        id: 'string | null',
        itemId: 'string | null',
        'isSkipped?': 'boolean | null',
        'manualPrice?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Manual price.'),
        'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Amount of units in the cart.',
        ),
        'status?': 'string | null',
      }),
    )
    .output(SubscriptionGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRnsPubSubscriptionsIdSimulate: t.procedure
    .input(type({ id: 'string | null' }))
    .output(SimulateResponseVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPubSubscriptionsSubscriptionIdConversationMessage: t.procedure
    .input(type({ subscriptionId: 'string' }))
    .output(
      type(
        type({
          'attachmentNames?': type('string[]').describe('Attachment names.'),
          'body?': type('string').describe("HTML content of the message's body."),
          'date?': type('string').describe('Date of message.'),
          'firstWords?': type('string').describe('First words of the message text.'),
          'from?': type({
            'aliasMaskType?': type('string').describe('Alias mask type.'),
            'conversationRelatedTo?': type('string').describe(
              'ID of the subscription related to the message.',
            ),
            'conversationSubject?': type('string').describe('Subject of conversation.'),
            'email?': type('string').describe('Email address.'),
            'emailAlias?': type('string').describe('Email alias.'),
            'name?': type('string').describe('Name.'),
            'role?': type('string').describe('Role.'),
          }).describe('Information regarding the message sender.'),
          'hasAttachment?': type('boolean').describe(
            'Indicates whether the message has at least one attachment.',
          ),
          'id?': type('string').describe('Message ID'),
          'subject?': type('string').describe('Message subject.'),
          'to?': type(
            type({
              'aliasMaskType?': type('string').describe('Alias mask type.'),
              'conversationRelatedTo?': type('string').describe(
                'ID of the subscription related to the message.',
              ),
              'conversationSubject?': type('string').describe('Subject of conversation.'),
              'email?': type('string').describe('Email address.'),
              'emailAlias?': type('string').describe('Email alias.'),
              'name?': type('string').describe('Name.'),
              'role?': type('string').describe('Role.'),
            }),
          )
            .array()
            .describe('Information regarding the message receivers.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPvtPlans: t.procedure
    .input(
      type({
        'periodicity?': 'string | null',
        'interval?': 'string | null',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(StorePlanSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPvtPlansId: t.procedure
    .input(type({ id: 'string | null' }))
    .output(StorePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPvtReports: t.procedure.output(type(SubscriptionReportSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRnsPvtReportsReportNameDocuments: t.procedure
    .input(
      type({
        reportName: 'string | null',
        'email?': 'string',
        'beginDate?': 'string',
        'endDate?': 'string',
      }),
    )
    .output(ReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPvtReportsReportNameDocumentsDocumentId: t.procedure
    .input(type({ reportName: 'string | null', documentId: 'string | null' }))
    .output(ReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsSettings: t.procedure.output(SettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRnsSettings: t.procedure
    .input(SettingsSchema)
    .output(SettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
