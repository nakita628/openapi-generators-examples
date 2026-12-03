import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          platform: Schema.String,
          lang: Schema.optionalKey(Schema.String),
          profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItvBillingHistorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItvCardsPlatform: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          platform: Schema.String,
          lang: Schema.optionalKey(Schema.String),
          cardToken: Schema.String.annotate({ description: 'The credit card token.' }),
          profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvCardsPlatform: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          platform: Schema.String,
          lang: Schema.optionalKey(Schema.String),
          profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItvCardDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvChangeemail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          email: Schema.String.annotate({ description: 'New email address for account/profile.' }),
          profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvChangemarketing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          emailOptIn: Schema.Boolean.annotate({
            description: 'Updated marketing preferences for account/profile.',
          }),
          profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvDeleteaccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvEntitlementsCurrent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(ItvEntitlementCurrentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvEntitlementsHistory: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(ItvEntitlementsHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvFeatureFlagFeature: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ feature: Schema.String, lang: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItvFeatureFlagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvGooglepaySubscription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lang: Schema.optionalKey(Schema.String),
          purchaseToken: Schema.String.annotate({
            description: 'the unique identifier for this purchase',
          }),
          subscriptionItem: Schema.String.annotate({
            description: 'the SKU of the item from the play console',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvHadEntitlements: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(ItvHadEntitlementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvItemsClips: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          ids: Schema.String.annotate({ description: 'Comma-separated list of AXIS item ids.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItemClipFilesListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvItemsDownloadable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          ids: Schema.String.annotate({ description: 'Comma-separated list of AXIS item ids.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItemDownloadableListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvItemsummaryExternalId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ externalId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvPage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String,
          list_page_size: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(12))),
          list_page_size_large: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          max_list_prefetch: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(15),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(2))),
          item_detail_expand: Schema.optionalKey(Schema.Literals(['all', 'children', 'ancestors'])),
          item_detail_select_season: Schema.optionalKey(Schema.Literals(['first', 'latest'])),
          text_entry_format: Schema.Literals(['markdown', 'html']).pipe(
            Schema.withDecodingDefault(Effect.succeed('markdown')),
          ),
          max_rating: Schema.optionalKey(Schema.String),
          device: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('web_browser'))),
          sub: Schema.optionalKey(Schema.String),
          segments: Schema.optionalKey(Schema.Array(Schema.String)),
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvPinauthorization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          cookieType: Schema.optionalKey(
            Schema.Literals(['Session', 'Persistent']).annotate({
              description:
                "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
            }),
          ),
          pin: Schema.String.annotate({ description: 'The 4-digit parental control pin.' }),
          scopes: Schema.optionalKey(
            Schema.Array(Schema.Literals(['Catalog', 'Commerce', 'Settings', 'Playback'])).annotate(
              { description: 'The scope(s) of the token(s) required.' },
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AccessTokenSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvPlanPlatform: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          platform: Schema.String,
          lang: Schema.optionalKey(Schema.String),
          planId: Schema.String.annotate({
            description: 'The identifier of the plan to purchase.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvPlansPlatform: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ platform: Schema.String, lang: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItvPlansSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvProfile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItvProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          dateOfBirth: Schema.optionalKey(
            Schema.String.annotate({ description: 'The date of birth.' }),
          ),
          email: Schema.optionalKey(Schema.String.annotate({ description: 'The email address.' })),
          firstName: Schema.optionalKey(Schema.String.annotate({ description: 'Last name.' })),
          lastName: Schema.optionalKey(Schema.String.annotate({ description: 'First name.' })),
          postcode: Schema.optionalKey(Schema.String.annotate({ description: 'The postal code.' })),
          profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
          title: Schema.optionalKey(Schema.String.annotate({ description: 'The title.' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvProfileRecommendationList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          item_types: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ description: 'item type name' }),
            ),
          ),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          page_size: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(12))),
          device: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('web_browser'))),
          sub: Schema.optionalKey(Schema.String),
          segments: Schema.optionalKey(Schema.Array(Schema.String)),
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItemListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvProfiletoken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lang: Schema.optionalKey(Schema.String),
          password: Schema.String.annotate({ description: 'The password.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItvProfileTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvPurchasePlatform: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ platform: Schema.String, lang: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItvCurrentSubscriptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvPurchasePlatform: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          platform: Schema.String,
          lang: Schema.optionalKey(Schema.String),
          cardToken: Schema.String.annotate({ description: 'The credit card token.' }),
          planId: Schema.String.annotate({
            description: 'The identifier of the plan to purchase.',
          }),
          profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
          voucher: Schema.optionalKey(
            Schema.String.annotate({ description: 'A coupon/voucher for a discount.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItvPurchaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItvPurchasePlatform: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          platform: Schema.String,
          lang: Schema.optionalKey(Schema.String),
          profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvPurchasePlatformStrong: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          platform: Schema.String,
          lang: Schema.optionalKey(Schema.String),
          paymentMethodFromToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'A paymentMethodFromToken.' }),
          ),
          paymentMethodId: Schema.optionalKey(
            Schema.String.annotate({ description: 'A paymentMethodId from Stripe.' }),
          ),
          planId: Schema.String.annotate({
            description: 'The identifier of the plan to purchase.',
          }),
          profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
          voucher: Schema.optionalKey(
            Schema.String.annotate({ description: 'A coupon/voucher for a discount.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItvPurchaseStrongResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvPurchasePlatformWithoffer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          platform: Schema.String,
          lang: Schema.optionalKey(Schema.String),
          couponId: Schema.String.annotate({
            description:
              'A coupon/voucher for a discount. Can be retrieved from GET itv/voucher/{platform} endpoint',
          }),
          paymentMethodFromToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'A paymentMethodFromToken.' }),
          ),
          paymentMethodId: Schema.optionalKey(
            Schema.String.annotate({ description: 'A paymentMethodId from Stripe.' }),
          ),
          planId: Schema.String.annotate({
            description: 'The identifier of the plan to purchase.',
          }),
          profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItvPurchaseWithOfferResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvResubscribePlatform: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.String,
          platform: Schema.String,
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvRokuPlans: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(RokuPlansSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvRokuTransactionTransactionid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionid: Schema.String,
          lang: Schema.optionalKey(Schema.String),
          profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvSaveOffer: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(ItvGetDiscountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvSaveOffer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ lang: Schema.optionalKey(Schema.String), body: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvSubscriptionFullpricerenewal: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(ItvSubscriptionFullPriceRenewalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvSubscriptionStatusPlatform: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ platform: Schema.String, lang: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItvSubscriptionStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvSubscriptionstate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(ItvSubscriptionStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvUpcominginvoice: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(ItvGetDiscountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItvUpdateIntentStrongPlatform: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          platform: Schema.String,
          lang: Schema.optionalKey(Schema.String),
          paymentMethodFromToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'A paymentMethodFromToken.' }),
          ),
          paymentMethodId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The paymentMethodId from Stripe.' }),
          ),
          profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItvUpdateIntentStrongResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItvUpdatePaymentStrongPlatform: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          platform: Schema.String,
          lang: Schema.optionalKey(Schema.String),
          paymentMethodFromToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'A paymentMethodFromToken.' }),
          ),
          paymentMethodId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The paymentMethodId from Stripe.' }),
          ),
          profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItvVoucherPlanIdVoucherId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voucherId: Schema.String,
          planId: Schema.String,
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItvVoucherSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItvVoucherPlatform: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          platform: Schema.String,
          lang: Schema.optionalKey(Schema.String),
          voucher: Schema.String.annotate({ description: 'The voucher.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItvVoucherSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
