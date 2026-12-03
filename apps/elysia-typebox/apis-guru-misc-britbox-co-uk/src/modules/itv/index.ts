import { Elysia, t } from 'elysia'
import {
  AccessTokenSchema,
  ClassificationSummarySchema,
  ContinueWatchingListDataSchema,
  ContinueWatchingListDataExpansionSchema,
  CreditSchema,
  ExclusionRuleSchema,
  ItemClipFileSchema,
  ItemClipFilesSchema,
  ItemClipFilesListSchema,
  ItemCustomMetadataSchema,
  ItemDetailSchema,
  ItemDownloadableSchema,
  ItemDownloadableListSchema,
  ItemDownloadableRequestSchema,
  ItemListSchema,
  ItemSummarySchema,
  ItvBillingHistorySchema,
  ItvBillingHistoryRecordSchema,
  ItvBillingHistoryRequestSchema,
  ItvCancelSubscriptionRequestSchema,
  ItvCardDetailsSchema,
  ItvChangeCardDetailsRequestSchema,
  ItvChangeEmailRequestSchema,
  ItvChangeMarketingRequestSchema,
  ItvCurrentSubscriptionSchema,
  ItvDeleteAccountRequestSchema,
  ItvEntitlementSchema,
  ItvEntitlementCancelationSchema,
  ItvEntitlementCurrentSchema,
  ItvEntitlementsHistorySchema,
  ItvFeatureFlagSchema,
  ItvGetCardDetailsRequestSchema,
  ItvGetDiscountResponseSchema,
  ItvGooglePaySubscriptionRequestSchema,
  ItvHadEntitlementSchema,
  ItvPinAuthRequestSchema,
  ItvPlanListItemSchema,
  ItvPlansSchema,
  ItvProfileTokenSchema,
  ItvProfileTokenRequestSchema,
  ItvPurchaseSchema,
  ItvPurchaseRequestSchema,
  ItvPurchaseStrongRequestSchema,
  ItvPurchaseStrongResponseSchema,
  ItvPurchaseWithOfferRequestSchema,
  ItvPurchaseWithOfferResponseSchema,
  ItvRokuTransactionRequestSchema,
  ItvSubscriptionFullPriceRenewalSchema,
  ItvSubscriptionStateSchema,
  ItvSubscriptionStatusResponseSchema,
  ItvUpdateIntentStrongRequestSchema,
  ItvUpdateIntentStrongResponseSchema,
  ItvUpdatePaymentStrongRequestSchema,
  ItvUpdateProfileRequestSchema,
  ItvUpgradePlanRequestSchema,
  ItvVoucherSchema,
  ItvVoucherDisplaySchema,
  ItvVoucherLinksSchema,
  ItvVoucherLinksHrefSchema,
  ItvVoucherRequestSchema,
  ListDataSchema,
  OfferSchema,
  OfferRightsSchema,
  PageSchema,
  PageEntrySchema,
  PageMetadataSchema,
  PageSummarySchema,
  PaginationSchema,
  PaginationAuthSchema,
  PaginationOptionsSchema,
  PersonSchema,
  RokuPlanListItemSchema,
  RokuPlansSchema,
  ServiceErrorSchema,
  ThemeSchema,
  ThemeColorSchema,
} from '../../components/schemas'
import { ItvModel } from './model'

export const itv = new Elysia()
  .model({
    AccessToken: AccessTokenSchema,
    ClassificationSummary: ClassificationSummarySchema,
    ContinueWatchingListData: ContinueWatchingListDataSchema,
    ContinueWatchingListDataExpansion: ContinueWatchingListDataExpansionSchema,
    Credit: CreditSchema,
    ExclusionRule: ExclusionRuleSchema,
    ItemClipFile: ItemClipFileSchema,
    ItemClipFiles: ItemClipFilesSchema,
    ItemClipFilesList: ItemClipFilesListSchema,
    ItemCustomMetadata: ItemCustomMetadataSchema,
    ItemDetail: ItemDetailSchema,
    ItemDownloadable: ItemDownloadableSchema,
    ItemDownloadableList: ItemDownloadableListSchema,
    ItemDownloadableRequest: ItemDownloadableRequestSchema,
    ItemList: ItemListSchema,
    ItemSummary: ItemSummarySchema,
    ItvBillingHistory: ItvBillingHistorySchema,
    ItvBillingHistoryRecord: ItvBillingHistoryRecordSchema,
    ItvBillingHistoryRequest: ItvBillingHistoryRequestSchema,
    ItvCancelSubscriptionRequest: ItvCancelSubscriptionRequestSchema,
    ItvCardDetails: ItvCardDetailsSchema,
    ItvChangeCardDetailsRequest: ItvChangeCardDetailsRequestSchema,
    ItvChangeEmailRequest: ItvChangeEmailRequestSchema,
    ItvChangeMarketingRequest: ItvChangeMarketingRequestSchema,
    ItvCurrentSubscription: ItvCurrentSubscriptionSchema,
    ItvDeleteAccountRequest: ItvDeleteAccountRequestSchema,
    ItvEntitlement: ItvEntitlementSchema,
    ItvEntitlementCancelation: ItvEntitlementCancelationSchema,
    ItvEntitlementCurrent: ItvEntitlementCurrentSchema,
    ItvEntitlementsHistory: ItvEntitlementsHistorySchema,
    ItvFeatureFlag: ItvFeatureFlagSchema,
    ItvGetCardDetailsRequest: ItvGetCardDetailsRequestSchema,
    ItvGetDiscountResponse: ItvGetDiscountResponseSchema,
    ItvGooglePaySubscriptionRequest: ItvGooglePaySubscriptionRequestSchema,
    ItvHadEntitlement: ItvHadEntitlementSchema,
    ItvPinAuthRequest: ItvPinAuthRequestSchema,
    ItvPlanListItem: ItvPlanListItemSchema,
    ItvPlans: ItvPlansSchema,
    ItvProfileToken: ItvProfileTokenSchema,
    ItvProfileTokenRequest: ItvProfileTokenRequestSchema,
    ItvPurchase: ItvPurchaseSchema,
    ItvPurchaseRequest: ItvPurchaseRequestSchema,
    ItvPurchaseStrongRequest: ItvPurchaseStrongRequestSchema,
    ItvPurchaseStrongResponse: ItvPurchaseStrongResponseSchema,
    ItvPurchaseWithOfferRequest: ItvPurchaseWithOfferRequestSchema,
    ItvPurchaseWithOfferResponse: ItvPurchaseWithOfferResponseSchema,
    ItvRokuTransactionRequest: ItvRokuTransactionRequestSchema,
    ItvSubscriptionFullPriceRenewal: ItvSubscriptionFullPriceRenewalSchema,
    ItvSubscriptionState: ItvSubscriptionStateSchema,
    ItvSubscriptionStatusResponse: ItvSubscriptionStatusResponseSchema,
    ItvUpdateIntentStrongRequest: ItvUpdateIntentStrongRequestSchema,
    ItvUpdateIntentStrongResponse: ItvUpdateIntentStrongResponseSchema,
    ItvUpdatePaymentStrongRequest: ItvUpdatePaymentStrongRequestSchema,
    ItvUpdateProfileRequest: ItvUpdateProfileRequestSchema,
    ItvUpgradePlanRequest: ItvUpgradePlanRequestSchema,
    ItvVoucher: ItvVoucherSchema,
    ItvVoucherDisplay: ItvVoucherDisplaySchema,
    ItvVoucherLinks: ItvVoucherLinksSchema,
    ItvVoucherLinksHref: ItvVoucherLinksHrefSchema,
    ItvVoucherRequest: ItvVoucherRequestSchema,
    ListData: ListDataSchema,
    Offer: OfferSchema,
    OfferRights: OfferRightsSchema,
    Page: PageSchema,
    PageEntry: PageEntrySchema,
    PageMetadata: PageMetadataSchema,
    PageSummary: PageSummarySchema,
    Pagination: PaginationSchema,
    PaginationAuth: PaginationAuthSchema,
    PaginationOptions: PaginationOptionsSchema,
    Person: PersonSchema,
    RokuPlanListItem: RokuPlanListItemSchema,
    RokuPlans: RokuPlansSchema,
    ServiceError: ServiceErrorSchema,
    Theme: ThemeSchema,
    ThemeColor: ThemeColorSchema,
  })
  .post('/itv/billinghistory/:platform', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ItvModel.getBillingHistoryParams,
    query: ItvModel.getBillingHistoryQuery,
    body: 'ItvBillingHistoryRequest',
    response: {
      200: 'ItvBillingHistory',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description: 'Returns the list of billing records for specified payment platform.',
      operationId: 'getBillingHistory',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .put('/itv/cards/:platform', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ItvModel.changeCardDetailsParams,
    query: ItvModel.changeCardDetailsQuery,
    body: 'ItvChangeCardDetailsRequest',
    response: {
      204: t.Void(),
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description: 'Change payment card details.',
      operationId: 'changeCardDetails',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .post('/itv/cards/:platform', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ItvModel.getCardDetailsParams,
    query: ItvModel.getCardDetailsQuery,
    body: 'ItvGetCardDetailsRequest',
    response: {
      200: 'ItvCardDetails',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description: 'Get payment card details.',
      operationId: 'getCardDetails',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .post('/itv/changeemail', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ItvModel.changeEmailQuery,
    body: 'ItvChangeEmailRequest',
    response: {
      204: t.Void(),
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description:
        'Change email address related to account/profile.\n\nThe expected token scope is Settings.\n',
      operationId: 'changeEmail',
      security: [{ accountAuth: ['Settings'] }],
    },
  })
  .post('/itv/changemarketing', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ItvModel.changeMarketingQuery,
    body: 'ItvChangeMarketingRequest',
    response: {
      204: t.Void(),
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description:
        'Change marketing preferences related to account/profile.\n\nThe expected token scope is Settings.\n',
      operationId: 'changeMarketing',
      security: [{ accountAuth: ['Settings'] }],
    },
  })
  .post('/itv/deleteaccount', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ItvModel.deleteAccountQuery,
    body: 'ItvDeleteAccountRequest',
    response: {
      204: t.Void(),
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description:
        'Delete account in compliance with GDPR.\n\nThe expected token scope is Settings.\n',
      operationId: 'deleteAccount',
      security: [{ accountAuth: ['Settings'] }],
    },
  })
  .get('/itv/entitlements/current', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItvModel.getCurrentEntitlementQuery,
    response: {
      200: 'ItvEntitlementCurrent',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description: 'Returns current entitlement.',
      operationId: 'getCurrentEntitlement',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .get('/itv/entitlements/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItvModel.getEntitlementsHistoryQuery,
    response: {
      200: 'ItvEntitlementsHistory',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description: 'Returns the state of subscription for any payment platform.',
      operationId: 'getEntitlementsHistory',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .get('/itv/featureFlag/:feature', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItvModel.getFeatureFlagParams,
    query: ItvModel.getFeatureFlagQuery,
    response: {
      200: 'ItvFeatureFlag',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description:
        'Gets info whether or not a feature is enabled or disabled using a feature flag. Feature flags are set as a custom field within PM. It also supports custom feature flag data if needed. Such data can be return as well.',
      operationId: 'getFeatureFlag',
    },
  })
  .post('/itv/googlepay/subscription', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ItvModel.googlePaySubscriptionQuery,
    body: 'ItvGooglePaySubscriptionRequest',
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      409: t.Void(),
      415: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['itv'],
      description: 'Get the list of recommended items under the active profile.',
      operationId: 'googlePaySubscription',
      security: [{ profileAuth: ['Catalog'] }],
    },
  })
  .get('/itv/had/entitlements', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItvModel.checkPreviousEntitlementsQuery,
    response: {
      200: 'ItvHadEntitlement',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description: 'Check whether the user has been previously entitled.',
      operationId: 'checkPreviousEntitlements',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .post('/itv/items/clips', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ItvModel.getItemsMediaClipFilesQuery,
    body: 'ItemDownloadableRequest',
    response: {
      200: 'ItemClipFilesList',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['content'],
      description: 'Get the media clip files associated with items.\n',
      operationId: 'getItemsMediaClipFiles',
    },
  })
  .post('/itv/items/downloadable', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ItvModel.getItemDownloadablesQuery,
    body: 'ItemDownloadableRequest',
    response: {
      200: 'ItemDownloadableList',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['content'],
      description: 'Returns the details of an item with the specified id.',
      operationId: 'getItemDownloadables',
    },
  })
  .get('/itv/itemsummary/:externalId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ItvModel.getItvItemsummaryByExternalIdParams,
    response: {
      302: ItvModel.getItvItemsummaryByExternalIdResponse302,
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description: 'Redirects to corresponding Axis Item details page.',
      operationId: 'getItvItemsummaryByExternalId',
    },
  })
  .get('/itv/page', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItvModel.getItvPageQuery,
    response: {
      200: 'Page',
      301: t.Void(),
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['app'],
      description:
        'Returns a page with the specified id.\n\nThis is a cut down version for low memory devices.123\n\nIf targeting the search page you must url encode the search term as a parameter\nusing the `q` key. For example if your browser path looks like `/search?q=the`\nthen what you pass to this endpoint would look like `/itv/page?path=/search%3Fq%3Dthe`.\n',
      operationId: 'getItvPage',
    },
  })
  .post('/itv/pinauthorization', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ItvModel.getAccountTokenWithPinQuery,
    body: 'ItvPinAuthRequest',
    response: {
      200: ItvModel.getAccountTokenWithPinResponse200,
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description:
        'Provides authorization with parental control pin.\n\nReturns an array containing account token with Playback scope.\n\nRequires access token with Catalog scope.\n\nPin must be a 4-digit string\n',
      operationId: 'getAccountTokenWithPin',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .post('/itv/plan/:platform', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ItvModel.upgradePlanParams,
    query: ItvModel.upgradePlanQuery,
    body: 'ItvUpgradePlanRequest',
    response: {
      200: t.Void(),
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description: 'Upgrades the plan for the current user.',
      operationId: 'upgradePlan',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .get('/itv/plans/:platform', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItvModel.getItvPlansByPlatformParams,
    query: ItvModel.getItvPlansByPlatformQuery,
    response: {
      200: 'ItvPlans',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description: 'Returns the plans available for specified payment platform.',
      operationId: 'getItvPlansByPlatform',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .get('/itv/profile', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItvModel.getItvProfileQuery,
    response: {
      200: ItvModel.getItvProfileResponse200,
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description: 'Returns the ITV profile object.',
      operationId: 'getItvProfile',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .put('/itv/profile', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ItvModel.updateProfileQuery,
    body: 'ItvUpdateProfileRequest',
    response: {
      204: t.Void(),
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description: 'Update ITV profile.\n\nThe expected token scope is Settings.\n',
      operationId: 'updateProfile',
      security: [{ accountAuth: ['Settings'] }],
    },
  })
  .get('/itv/profile/recommendation/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItvModel.getRecommendedListQuery,
    response: {
      200: 'ItemList',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description: 'Get the list of recommended items under the active profile.',
      operationId: 'getRecommendedList',
      security: [{ profileAuth: ['Catalog'] }],
    },
  })
  .post('/itv/profiletoken', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ItvModel.getItvProfileTokenQuery,
    body: 'ItvProfileTokenRequest',
    response: {
      200: 'ItvProfileToken',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description: 'Returns the ITV profile token.',
      operationId: 'getItvProfileToken',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .get('/itv/purchase/:platform', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItvModel.getCurrentSubscriptionParams,
    query: ItvModel.getCurrentSubscriptionQuery,
    response: {
      200: 'ItvCurrentSubscription',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description: 'Returns the details of current subscription for specified payment platform.',
      operationId: 'getCurrentSubscription',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .post('/itv/purchase/:platform', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ItvModel.confirmPurchaseParams,
    query: ItvModel.confirmPurchaseQuery,
    body: 'ItvPurchaseRequest',
    response: {
      200: 'ItvPurchase',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description:
        'Confirms purchase and returns the details of purchased subscription for specified payment platform.',
      operationId: 'confirmPurchase',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .delete('/itv/purchase/:platform', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ItvModel.deleteItvPurchaseByPlatformParams,
    query: ItvModel.deleteItvPurchaseByPlatformQuery,
    body: 'ItvCancelSubscriptionRequest',
    response: {
      204: t.Void(),
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description:
        'Cancel a plan subscription.\n\nA cancelled subscription will continue to be valid until the subscription\nexpiry date or next renewal date.\n',
      operationId: 'deleteItvPurchaseByPlatform',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .post('/itv/purchase/:platform/strong', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ItvModel.confirmPurchaseStrongParams,
    query: ItvModel.confirmPurchaseStrongQuery,
    body: 'ItvPurchaseStrongRequest',
    response: {
      200: 'ItvPurchaseStrongResponse',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description:
        'Confirms purchase and returns the details of purchased subscription for specified payment platform.',
      operationId: 'confirmPurchaseStrong',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .post('/itv/purchase/:platform/withoffer', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ItvModel.confirmPurchaseWithOfferParams,
    query: ItvModel.confirmPurchaseWithOfferQuery,
    body: 'ItvPurchaseWithOfferRequest',
    response: {
      200: 'ItvPurchaseWithOfferResponse',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description:
        'Confirms purchase and returns the details of purchased subscription for specified payment platform.',
      operationId: 'confirmPurchaseWithOffer',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .post('/itv/resubscribe/:platform', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItvModel.resubscribeParams,
    query: ItvModel.resubscribeQuery,
    response: {
      200: ItvModel.resubscribeResponse200,
      401: t.Void(),
      404: t.Void(),
      406: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['itv'],
      description: 'Resubscription for a user.',
      operationId: 'resubscribe',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .get('/itv/roku/plans', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItvModel.getItvRokuPlansQuery,
    response: {
      200: 'RokuPlans',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description: 'Gets available Roku plans.',
      operationId: 'getItvRokuPlans',
    },
  })
  .post('/itv/roku/transaction/:transactionid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ItvModel.executeTransactionParams,
    query: ItvModel.executeTransactionQuery,
    body: 'ItvRokuTransactionRequest',
    response: {
      200: t.Void(),
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description: 'Sends request to execute specified transaction.',
      operationId: 'executeTransaction',
    },
  })
  .get('/itv/save-offer', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItvModel.getSaveOfferQuery,
    response: {
      200: 'ItvGetDiscountResponse',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description:
        'Checks the provided coupon id for a user. Only Stripe platform is currently supported.',
      operationId: 'getSaveOffer',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .post('/itv/save-offer', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ItvModel.activateSaveOfferQuery,
    body: ItvModel.activateSaveOfferBody,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void(), 406: t.Void() },
    detail: {
      tags: ['itv'],
      description:
        'Activates the discount for a user. Only Stripe platform is currently supported.',
      operationId: 'activateSaveOffer',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .get('/itv/subscription/fullpricerenewal', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItvModel.getFullPriceRenewalQuery,
    response: { 200: 'ItvSubscriptionFullPriceRenewal' },
    detail: {
      tags: ['itv'],
      description: 'Returns full price renewal state and reason for specific user.',
      operationId: 'getFullPriceRenewal',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .get('/itv/subscription/status/:platform', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItvModel.getSubscriptionStatusParams,
    query: ItvModel.getSubscriptionStatusQuery,
    response: { 200: 'ItvSubscriptionStatusResponse' },
    detail: {
      tags: ['itv'],
      description: 'Returns status of latest payment intent.',
      operationId: 'getSubscriptionStatus',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .get('/itv/subscriptionstate', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItvModel.getSubscriptionStateQuery,
    response: {
      200: 'ItvSubscriptionState',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description: 'Returns the state of subscription for any payment platform.',
      operationId: 'getSubscriptionState',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .get('/itv/upcominginvoice', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItvModel.getUpcomingInvoiceQuery,
    response: {
      200: 'ItvGetDiscountResponse',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description: 'Returns an upcoming invoice',
      operationId: 'getUpcomingInvoice',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .put('/itv/updateIntent/strong/:platform', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ItvModel.updatePaymentIntentStrongParams,
    query: ItvModel.updatePaymentIntentStrongQuery,
    body: 'ItvUpdateIntentStrongRequest',
    response: {
      200: 'ItvUpdateIntentStrongResponse',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description: 'Change payment method details.',
      operationId: 'updatePaymentIntentStrong',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .put('/itv/updatePayment/strong/:platform', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ItvModel.updatePaymentMethodStrongParams,
    query: ItvModel.updatePaymentMethodStrongQuery,
    body: 'ItvUpdatePaymentStrongRequest',
    response: {
      204: t.Void(),
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description: 'Change payment method details.',
      operationId: 'updatePaymentMethodStrong',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .get('/itv/voucher/:platform/:voucherId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItvModel.getVoucherByIdParams,
    query: ItvModel.getVoucherByIdQuery,
    response: {
      200: 'ItvVoucher',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description:
        'Checks the provided coupon id for a user. Only Stripe platform is currently supported.',
      operationId: 'getVoucherById',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
  .post('/itv/voucher/:platform', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ItvModel.checkVoucherParams,
    query: ItvModel.checkVoucherQuery,
    body: 'ItvVoucherRequest',
    response: {
      200: 'ItvVoucher',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['itv'],
      description: 'Validates the coupon/voucher for specified payment platform.',
      operationId: 'checkVoucher',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
