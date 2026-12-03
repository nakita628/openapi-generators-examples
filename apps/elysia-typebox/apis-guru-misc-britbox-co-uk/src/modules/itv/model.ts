import { t, type UnwrapSchema } from 'elysia'
import { AccessTokenSchema } from '../../components/schemas'

export const ItvModel = {
  getBillingHistoryParams: t.Object({ platform: t.String() }),
  getBillingHistoryQuery: t.Object({ lang: t.Optional(t.String()) }),
  changeCardDetailsParams: t.Object({ platform: t.String() }),
  changeCardDetailsQuery: t.Object({ lang: t.Optional(t.String()) }),
  getCardDetailsParams: t.Object({ platform: t.String() }),
  getCardDetailsQuery: t.Object({ lang: t.Optional(t.String()) }),
  changeEmailQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  changeMarketingQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  deleteAccountQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getCurrentEntitlementQuery: t.Object({ lang: t.Optional(t.String()) }),
  getEntitlementsHistoryQuery: t.Object({ lang: t.Optional(t.String()) }),
  getFeatureFlagParams: t.Object({ feature: t.String() }),
  getFeatureFlagQuery: t.Object({ lang: t.Optional(t.String()) }),
  googlePaySubscriptionQuery: t.Object({ lang: t.Optional(t.String()) }),
  checkPreviousEntitlementsQuery: t.Object({ lang: t.Optional(t.String()) }),
  getItemsMediaClipFilesQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getItemDownloadablesQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getItvItemsummaryByExternalIdParams: t.Object({ externalId: t.String() }),
  getItvItemsummaryByExternalIdResponse302: t.Object({}),
  getItvPageQuery: t.Object({
    path: t.String(),
    list_page_size: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 12 }),
    ),
    list_page_size_large: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 50 }),
    ),
    max_list_prefetch: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 15, default: 2 }),
    ),
    item_detail_expand: t.Optional(
      t.UnionEnum(['all', 'children', 'ancestors'], { default: undefined }),
    ),
    item_detail_select_season: t.Optional(t.UnionEnum(['first', 'latest'], { default: undefined })),
    text_entry_format: t.Optional(t.UnionEnum(['markdown', 'html'], { default: 'markdown' })),
    max_rating: t.Optional(t.String()),
    device: t.Optional(t.String({ default: 'web_browser' })),
    sub: t.Optional(t.String()),
    segments: t.Optional(t.Array(t.String())),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getAccountTokenWithPinQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getAccountTokenWithPinResponse200: t.Array(AccessTokenSchema),
  upgradePlanParams: t.Object({ platform: t.String() }),
  upgradePlanQuery: t.Object({ lang: t.Optional(t.String()) }),
  getItvPlansByPlatformParams: t.Object({ platform: t.String() }),
  getItvPlansByPlatformQuery: t.Object({ lang: t.Optional(t.String()) }),
  getItvProfileQuery: t.Object({ lang: t.Optional(t.String()) }),
  getItvProfileResponse200: t.Object({}),
  updateProfileQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getRecommendedListQuery: t.Object({
    item_types: t.Optional(t.Array(t.String({ minLength: 1, description: 'item type name' }))),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    page_size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 50, default: 12 })),
    device: t.Optional(t.String({ default: 'web_browser' })),
    sub: t.Optional(t.String()),
    segments: t.Optional(t.Array(t.String())),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getItvProfileTokenQuery: t.Object({ lang: t.Optional(t.String()) }),
  getCurrentSubscriptionParams: t.Object({ platform: t.String() }),
  getCurrentSubscriptionQuery: t.Object({ lang: t.Optional(t.String()) }),
  confirmPurchaseParams: t.Object({ platform: t.String() }),
  confirmPurchaseQuery: t.Object({ lang: t.Optional(t.String()) }),
  deleteItvPurchaseByPlatformParams: t.Object({ platform: t.String() }),
  deleteItvPurchaseByPlatformQuery: t.Object({ lang: t.Optional(t.String()) }),
  confirmPurchaseStrongParams: t.Object({ platform: t.String() }),
  confirmPurchaseStrongQuery: t.Object({ lang: t.Optional(t.String()) }),
  confirmPurchaseWithOfferParams: t.Object({ platform: t.String() }),
  confirmPurchaseWithOfferQuery: t.Object({ lang: t.Optional(t.String()) }),
  resubscribeParams: t.Object({ platform: t.String() }),
  resubscribeQuery: t.Object({ planId: t.String(), lang: t.Optional(t.String()) }),
  resubscribeResponse200: t.Object({}),
  getItvRokuPlansQuery: t.Object({ lang: t.Optional(t.String()) }),
  executeTransactionParams: t.Object({ transactionid: t.String() }),
  executeTransactionQuery: t.Object({ lang: t.Optional(t.String()) }),
  getSaveOfferQuery: t.Object({ lang: t.Optional(t.String()) }),
  activateSaveOfferQuery: t.Object({ lang: t.Optional(t.String()) }),
  activateSaveOfferBody: t.String(),
  getFullPriceRenewalQuery: t.Object({ lang: t.Optional(t.String()) }),
  getSubscriptionStatusParams: t.Object({ platform: t.String() }),
  getSubscriptionStatusQuery: t.Object({ lang: t.Optional(t.String()) }),
  getSubscriptionStateQuery: t.Object({ lang: t.Optional(t.String()) }),
  getUpcomingInvoiceQuery: t.Object({ lang: t.Optional(t.String()) }),
  updatePaymentIntentStrongParams: t.Object({ platform: t.String() }),
  updatePaymentIntentStrongQuery: t.Object({ lang: t.Optional(t.String()) }),
  updatePaymentMethodStrongParams: t.Object({ platform: t.String() }),
  updatePaymentMethodStrongQuery: t.Object({ lang: t.Optional(t.String()) }),
  getVoucherByIdParams: t.Object({ voucherId: t.String(), platform: t.String() }),
  getVoucherByIdQuery: t.Object({ lang: t.Optional(t.String()) }),
  checkVoucherParams: t.Object({ platform: t.String() }),
  checkVoucherQuery: t.Object({ lang: t.Optional(t.String()) }),
} as const

export type ItvModel = { [k in keyof typeof ItvModel]: UnwrapSchema<(typeof ItvModel)[k]> }
