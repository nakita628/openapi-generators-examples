import { initTRPC, TRPCError } from '@trpc/server'
import { type, scope } from 'arktype'
import {
  AccessTokenSchema,
  ItemClipFilesListSchema,
  ItemDownloadableListSchema,
  ItemListSchema,
  ItvBillingHistorySchema,
  ItvCardDetailsSchema,
  ItvCurrentSubscriptionSchema,
  ItvEntitlementCurrentSchema,
  ItvEntitlementsHistorySchema,
  ItvFeatureFlagSchema,
  ItvGetDiscountResponseSchema,
  ItvHadEntitlementSchema,
  ItvPlansSchema,
  ItvProfileTokenSchema,
  ItvPurchaseSchema,
  ItvPurchaseStrongResponseSchema,
  ItvPurchaseWithOfferResponseSchema,
  ItvSubscriptionFullPriceRenewalSchema,
  ItvSubscriptionStateSchema,
  ItvSubscriptionStatusResponseSchema,
  ItvUpdateIntentStrongResponseSchema,
  ItvVoucherSchema,
  PageSchema,
  RokuPlansSchema,
} from '../components'

const t = initTRPC.create()

export const itvRouter = t.router({
  postItvBillinghistoryPlatform: t.procedure
    .input(
      type({
        platform: 'string',
        'lang?': 'string',
        profileToken: type('string').describe('The ITV profile token.'),
      }),
    )
    .output(ItvBillingHistorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItvCardsPlatform: t.procedure
    .input(
      type({
        platform: 'string',
        'lang?': 'string',
        cardToken: type('string').describe('The credit card token.'),
        profileToken: type('string').describe('The ITV profile token.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvCardsPlatform: t.procedure
    .input(
      type({
        platform: 'string',
        'lang?': 'string',
        profileToken: type('string').describe('The ITV profile token.'),
      }),
    )
    .output(ItvCardDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvChangeemail: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
        email: type('string').describe('New email address for account/profile.'),
        profileToken: type('string').describe('The ITV profile token.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvChangemarketing: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
        emailOptIn: type('boolean').describe('Updated marketing preferences for account/profile.'),
        profileToken: type('string').describe('The ITV profile token.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvDeleteaccount: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
        profileToken: type('string').describe('The ITV profile token.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvEntitlementsCurrent: t.procedure
    .input(type({ 'lang?': 'string' }))
    .output(ItvEntitlementCurrentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvEntitlementsHistory: t.procedure
    .input(type({ 'lang?': 'string' }))
    .output(ItvEntitlementsHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvFeatureFlagFeature: t.procedure
    .input(type({ feature: 'string', 'lang?': 'string' }))
    .output(ItvFeatureFlagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvGooglepaySubscription: t.procedure
    .input(
      type({
        'lang?': 'string',
        purchaseToken: type('string').describe('the unique identifier for this purchase'),
        subscriptionItem: type('string').describe('the SKU of the item from the play console'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvHadEntitlements: t.procedure
    .input(type({ 'lang?': 'string' }))
    .output(ItvHadEntitlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvItemsClips: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
        ids: type('string').describe('Comma-separated list of AXIS item ids.'),
      }),
    )
    .output(ItemClipFilesListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvItemsDownloadable: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
        ids: type('string').describe('Comma-separated list of AXIS item ids.'),
      }),
    )
    .output(ItemDownloadableListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvItemsummaryExternalId: t.procedure.input(type({ externalId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getItvPage: t.procedure
    .input(
      type({
        path: 'string',
        'list_page_size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'list_page_size_large?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'max_list_prefetch?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 15',
        'item_detail_expand?': "'all' | 'children' | 'ancestors'",
        'item_detail_select_season?': "'first' | 'latest'",
        'text_entry_format?': "'markdown' | 'html'",
        'max_rating?': 'string',
        'device?': 'string',
        'sub?': 'string',
        'segments?': 'string[]',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(PageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvPinauthorization: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
        'cookieType?': type("'Session' | 'Persistent'").describe(
          "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
        ),
        pin: type('string').describe('The 4-digit parental control pin.'),
        'scopes?': type("'Catalog' | 'Commerce' | 'Settings' | 'Playback'")
          .array()
          .describe('The scope(s) of the token(s) required.'),
      }),
    )
    .output(type(AccessTokenSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvPlanPlatform: t.procedure
    .input(
      type({
        platform: 'string',
        'lang?': 'string',
        planId: type('string').describe('The identifier of the plan to purchase.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvPlansPlatform: t.procedure
    .input(type({ platform: 'string', 'lang?': 'string' }))
    .output(ItvPlansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvProfile: t.procedure
    .input(type({ 'lang?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItvProfile: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
        'dateOfBirth?': type('string').describe('The date of birth.'),
        'email?': type('string').describe('The email address.'),
        'firstName?': type('string').describe('Last name.'),
        'lastName?': type('string').describe('First name.'),
        'postcode?': type('string').describe('The postal code.'),
        profileToken: type('string').describe('The ITV profile token.'),
        'title?': type('string').describe('The title.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvProfileRecommendationList: t.procedure
    .input(
      type({
        'item_types?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .describe('item type name'),
        ).array(),
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'page_size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        'device?': 'string',
        'sub?': 'string',
        'segments?': 'string[]',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(ItemListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvProfiletoken: t.procedure
    .input(type({ 'lang?': 'string', password: type('string').describe('The password.') }))
    .output(ItvProfileTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvPurchasePlatform: t.procedure
    .input(type({ platform: 'string', 'lang?': 'string' }))
    .output(ItvCurrentSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvPurchasePlatform: t.procedure
    .input(
      type({
        platform: 'string',
        'lang?': 'string',
        cardToken: type('string').describe('The credit card token.'),
        planId: type('string').describe('The identifier of the plan to purchase.'),
        profileToken: type('string').describe('The ITV profile token.'),
        'voucher?': type('string').describe('A coupon/voucher for a discount.'),
      }),
    )
    .output(ItvPurchaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItvPurchasePlatform: t.procedure
    .input(
      type({
        platform: 'string',
        'lang?': 'string',
        profileToken: type('string').describe('The ITV profile token.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvPurchasePlatformStrong: t.procedure
    .input(
      type({
        platform: 'string',
        'lang?': 'string',
        'paymentMethodFromToken?': type('string').describe('A paymentMethodFromToken.'),
        'paymentMethodId?': type('string').describe('A paymentMethodId from Stripe.'),
        planId: type('string').describe('The identifier of the plan to purchase.'),
        profileToken: type('string').describe('The ITV profile token.'),
        'voucher?': type('string').describe('A coupon/voucher for a discount.'),
      }),
    )
    .output(ItvPurchaseStrongResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvPurchasePlatformWithoffer: t.procedure
    .input(
      type({
        platform: 'string',
        'lang?': 'string',
        couponId: type('string').describe(
          'A coupon/voucher for a discount. Can be retrieved from GET itv/voucher/{platform} endpoint',
        ),
        'paymentMethodFromToken?': type('string').describe('A paymentMethodFromToken.'),
        'paymentMethodId?': type('string').describe('A paymentMethodId from Stripe.'),
        planId: type('string').describe('The identifier of the plan to purchase.'),
        profileToken: type('string').describe('The ITV profile token.'),
      }),
    )
    .output(ItvPurchaseWithOfferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvResubscribePlatform: t.procedure
    .input(type({ planId: 'string', platform: 'string', 'lang?': 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvRokuPlans: t.procedure
    .input(type({ 'lang?': 'string' }))
    .output(RokuPlansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvRokuTransactionTransactionid: t.procedure
    .input(
      type({
        transactionid: 'string',
        'lang?': 'string',
        profileToken: type('string').describe('The ITV profile token.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvSaveOffer: t.procedure
    .input(type({ 'lang?': 'string' }))
    .output(ItvGetDiscountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvSaveOffer: t.procedure.input(type({ 'lang?': 'string', body: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getItvSubscriptionFullpricerenewal: t.procedure
    .input(type({ 'lang?': 'string' }))
    .output(ItvSubscriptionFullPriceRenewalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvSubscriptionStatusPlatform: t.procedure
    .input(type({ platform: 'string', 'lang?': 'string' }))
    .output(ItvSubscriptionStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvSubscriptionstate: t.procedure
    .input(type({ 'lang?': 'string' }))
    .output(ItvSubscriptionStateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvUpcominginvoice: t.procedure
    .input(type({ 'lang?': 'string' }))
    .output(ItvGetDiscountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItvUpdateIntentStrongPlatform: t.procedure
    .input(
      type({
        platform: 'string',
        'lang?': 'string',
        'paymentMethodFromToken?': type('string').describe('A paymentMethodFromToken.'),
        'paymentMethodId?': type('string').describe('The paymentMethodId from Stripe.'),
        profileToken: type('string').describe('The ITV profile token.'),
      }),
    )
    .output(ItvUpdateIntentStrongResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItvUpdatePaymentStrongPlatform: t.procedure
    .input(
      type({
        platform: 'string',
        'lang?': 'string',
        'paymentMethodFromToken?': type('string').describe('A paymentMethodFromToken.'),
        'paymentMethodId?': type('string').describe('The paymentMethodId from Stripe.'),
        profileToken: type('string').describe('The ITV profile token.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvVoucherPlanIdVoucherId: t.procedure
    .input(type({ voucherId: 'string', planId: 'string', 'lang?': 'string' }))
    .output(ItvVoucherSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvVoucherPlatform: t.procedure
    .input(
      type({
        platform: 'string',
        'lang?': 'string',
        voucher: type('string').describe('The voucher.'),
      }),
    )
    .output(ItvVoucherSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
