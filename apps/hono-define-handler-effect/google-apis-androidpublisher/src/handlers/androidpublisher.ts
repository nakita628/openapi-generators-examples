import { Hono } from 'hono'
import {
  postAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsApkHandler,
  postAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsBundleHandler,
  getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsHandler,
  postAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsHandler,
  getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigIdHandler,
  postAndroidpublisherV3ApplicationsPackageNameEditsHandler,
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdHandler,
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdHandler,
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksHandler,
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksHandler,
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksExternallyHostedHandler,
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeDeobfuscationFilesDeobfuscationFileTypeHandler,
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler,
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler,
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler,
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler,
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesHandler,
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesHandler,
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrackHandler,
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsHandler,
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsHandler,
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsHandler,
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsHandler,
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsHandler,
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler,
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler,
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler,
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler,
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeHandler,
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeHandler,
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeHandler,
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeImageIdHandler,
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackHandler,
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackHandler,
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackHandler,
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksHandler,
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackHandler,
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackHandler,
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackHandler,
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdCommitHandler,
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdValidateHandler,
  getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeHandler,
  getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeDownloadsDownloadIdDownloadHandler,
  getAndroidpublisherV3ApplicationsPackageNameInappproductsHandler,
  postAndroidpublisherV3ApplicationsPackageNameInappproductsHandler,
  getAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler,
  putAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler,
  deleteAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler,
  patchAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler,
  postAndroidpublisherV3ApplicationsPackageNameOrdersOrderIdRefundHandler,
  postAndroidpublisherV3ApplicationsPackageNamePricingConvertRegionPricesHandler,
  getAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenHandler,
  postAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenAcknowledgeHandler,
  postAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenConsumeHandler,
  getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenHandler,
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenAcknowledgeHandler,
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenCancelHandler,
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenDeferHandler,
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenRefundHandler,
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenRevokeHandler,
  getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensTokenHandler,
  getAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchasesHandler,
  getAndroidpublisherV3ApplicationsPackageNameReviewsHandler,
  getAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdHandler,
  postAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdReplyHandler,
  getAndroidpublisherV3ApplicationsPackageNameSubscriptionsHandler,
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsHandler,
  getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdHandler,
  deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdHandler,
  patchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdHandler,
  deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdHandler,
  getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersHandler,
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersHandler,
  getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdHandler,
  deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdHandler,
  patchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdHandler,
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdActivateHandler,
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdDeactivateHandler,
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdActivateHandler,
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdDeactivateHandler,
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdMigratePricesHandler,
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdArchiveHandler,
  getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsHandler,
  postAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsHandler,
  getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdHandler,
  getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdDownloadHandler,
  getAndroidpublisherV3NameHandler,
  deleteAndroidpublisherV3NameHandler,
  patchAndroidpublisherV3NameHandler,
  postAndroidpublisherV3NameRefundHandler,
  postAndroidpublisherV3ParentExternalTransactionsHandler,
  postAndroidpublisherV3ParentGrantsHandler,
  getAndroidpublisherV3ParentUsersHandler,
  postAndroidpublisherV3ParentUsersHandler,
} from '../routes'

export const androidpublisherHandler = new Hono()
  .post(
    '/androidpublisher/v3/applications/internalappsharing/:packageName/artifacts/apk',
    postAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsApkHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/internalappsharing/:packageName/artifacts/bundle',
    postAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsBundleHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/deviceTierConfigs',
    getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/deviceTierConfigs',
    postAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/deviceTierConfigs/:deviceTierConfigId',
    getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/edits',
    postAndroidpublisherV3ApplicationsPackageNameEditsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId',
    getAndroidpublisherV3ApplicationsPackageNameEditsEditIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/androidpublisher/v3/applications/:packageName/edits/:editId',
    deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/apks',
    getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/apks',
    postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/apks/externallyHosted',
    postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksExternallyHostedHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/apks/:apkVersionCode/deobfuscationFiles/:deobfuscationFileType',
    postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeDeobfuscationFilesDeobfuscationFileTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/apks/:apkVersionCode/expansionFiles/:expansionFileType',
    getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/apks/:apkVersionCode/expansionFiles/:expansionFileType',
    putAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/apks/:apkVersionCode/expansionFiles/:expansionFileType',
    postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/apks/:apkVersionCode/expansionFiles/:expansionFileType',
    patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/bundles',
    getAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/bundles',
    postAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/countryAvailability/:track',
    getAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrackHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/details',
    getAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/details',
    putAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/details',
    patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/listings',
    getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/listings',
    deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/listings/:language',
    getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/listings/:language',
    putAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/listings/:language',
    deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/listings/:language',
    patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/listings/:language/:imageType',
    getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/listings/:language/:imageType',
    postAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/listings/:language/:imageType',
    deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/listings/:language/:imageType/:imageId',
    deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeImageIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/testers/:track',
    getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/testers/:track',
    putAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/testers/:track',
    patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/tracks',
    getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/tracks/:track',
    getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/tracks/:track',
    putAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/tracks/:track',
    patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/edits/:editId:commit',
    postAndroidpublisherV3ApplicationsPackageNameEditsEditIdCommitHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/edits/:editId:validate',
    postAndroidpublisherV3ApplicationsPackageNameEditsEditIdValidateHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/generatedApks/:versionCode',
    getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/generatedApks/:versionCode/downloads/:downloadId:download',
    getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeDownloadsDownloadIdDownloadHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/inappproducts',
    getAndroidpublisherV3ApplicationsPackageNameInappproductsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/inappproducts',
    postAndroidpublisherV3ApplicationsPackageNameInappproductsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/inappproducts/:sku',
    getAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/androidpublisher/v3/applications/:packageName/inappproducts/:sku',
    putAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/androidpublisher/v3/applications/:packageName/inappproducts/:sku',
    deleteAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/androidpublisher/v3/applications/:packageName/inappproducts/:sku',
    patchAndroidpublisherV3ApplicationsPackageNameInappproductsSkuHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/orders/:orderId:refund',
    postAndroidpublisherV3ApplicationsPackageNameOrdersOrderIdRefundHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/pricing:convertRegionPrices',
    postAndroidpublisherV3ApplicationsPackageNamePricingConvertRegionPricesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/purchases/products/:productId/tokens/:token',
    getAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/purchases/products/:productId/tokens/:token:acknowledge',
    postAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenAcknowledgeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/purchases/products/:productId/tokens/:token:consume',
    postAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenConsumeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/purchases/subscriptions/:subscriptionId/tokens/:token',
    getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/purchases/subscriptions/:subscriptionId/tokens/:token:acknowledge',
    postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenAcknowledgeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/purchases/subscriptions/:subscriptionId/tokens/:token:cancel',
    postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenCancelHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/purchases/subscriptions/:subscriptionId/tokens/:token:defer',
    postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenDeferHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/purchases/subscriptions/:subscriptionId/tokens/:token:refund',
    postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenRefundHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/purchases/subscriptions/:subscriptionId/tokens/:token:revoke',
    postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenRevokeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/purchases/subscriptionsv2/tokens/:token',
    getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensTokenHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/purchases/voidedpurchases',
    getAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchasesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/reviews',
    getAndroidpublisherV3ApplicationsPackageNameReviewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/reviews/:reviewId',
    getAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/reviews/:reviewId:reply',
    postAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdReplyHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/subscriptions',
    getAndroidpublisherV3ApplicationsPackageNameSubscriptionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/subscriptions',
    postAndroidpublisherV3ApplicationsPackageNameSubscriptionsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId',
    getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId',
    deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId',
    patchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId/basePlans/:basePlanId',
    deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId/basePlans/:basePlanId/offers',
    getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId/basePlans/:basePlanId/offers',
    postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId/basePlans/:basePlanId/offers/:offerId',
    getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId/basePlans/:basePlanId/offers/:offerId',
    deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId/basePlans/:basePlanId/offers/:offerId',
    patchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId/basePlans/:basePlanId/offers/:offerId:activate',
    postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdActivateHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId/basePlans/:basePlanId/offers/:offerId:deactivate',
    postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdDeactivateHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId/basePlans/:basePlanId:activate',
    postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdActivateHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId/basePlans/:basePlanId:deactivate',
    postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdDeactivateHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId/basePlans/:basePlanId:migratePrices',
    postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdMigratePricesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId:archive',
    postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdArchiveHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/systemApks/:versionCode/variants',
    getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/systemApks/:versionCode/variants',
    postAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/systemApks/:versionCode/variants/:variantId',
    getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/systemApks/:versionCode/variants/:variantId:download',
    getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdDownloadHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/androidpublisher/v3/:name',
    getAndroidpublisherV3NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/androidpublisher/v3/:name',
    deleteAndroidpublisherV3NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/androidpublisher/v3/:name',
    patchAndroidpublisherV3NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/androidpublisher/v3/:name:refund',
    postAndroidpublisherV3NameRefundHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/androidpublisher/v3/:parent/externalTransactions',
    postAndroidpublisherV3ParentExternalTransactionsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/androidpublisher/v3/:parent/grants',
    postAndroidpublisherV3ParentGrantsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/androidpublisher/v3/:parent/users',
    getAndroidpublisherV3ParentUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/androidpublisher/v3/:parent/users',
    postAndroidpublisherV3ParentUsersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
