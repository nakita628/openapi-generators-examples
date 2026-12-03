import { Hono } from 'hono'
import {
  patchV1AgeRatingDeclarationsIdHandler,
  getV1AppCategoriesHandler,
  getV1AppCategoriesIdHandler,
  getV1AppCategoriesIdParentHandler,
  getV1AppCategoriesIdSubcategoriesHandler,
  getV1AppEncryptionDeclarationsHandler,
  getV1AppEncryptionDeclarationsIdHandler,
  getV1AppEncryptionDeclarationsIdAppHandler,
  postV1AppEncryptionDeclarationsIdRelationshipsBuildsHandler,
  postV1AppInfoLocalizationsHandler,
  getV1AppInfoLocalizationsIdHandler,
  deleteV1AppInfoLocalizationsIdHandler,
  patchV1AppInfoLocalizationsIdHandler,
  getV1AppInfosIdHandler,
  patchV1AppInfosIdHandler,
  getV1AppInfosIdAgeRatingDeclarationHandler,
  getV1AppInfosIdAppInfoLocalizationsHandler,
  getV1AppInfosIdPrimaryCategoryHandler,
  getV1AppInfosIdPrimarySubcategoryOneHandler,
  getV1AppInfosIdPrimarySubcategoryTwoHandler,
  getV1AppInfosIdSecondaryCategoryHandler,
  getV1AppInfosIdSecondarySubcategoryOneHandler,
  getV1AppInfosIdSecondarySubcategoryTwoHandler,
  postV1AppPreOrdersHandler,
  getV1AppPreOrdersIdHandler,
  deleteV1AppPreOrdersIdHandler,
  patchV1AppPreOrdersIdHandler,
  postV1AppPreviewSetsHandler,
  getV1AppPreviewSetsIdHandler,
  deleteV1AppPreviewSetsIdHandler,
  getV1AppPreviewSetsIdAppPreviewsHandler,
  getV1AppPreviewSetsIdRelationshipsAppPreviewsHandler,
  patchV1AppPreviewSetsIdRelationshipsAppPreviewsHandler,
  postV1AppPreviewsHandler,
  getV1AppPreviewsIdHandler,
  deleteV1AppPreviewsIdHandler,
  patchV1AppPreviewsIdHandler,
  getV1AppPricePointsHandler,
  getV1AppPricePointsIdHandler,
  getV1AppPricePointsIdTerritoryHandler,
  getV1AppPriceTiersHandler,
  getV1AppPriceTiersIdHandler,
  getV1AppPriceTiersIdPricePointsHandler,
  getV1AppPricesIdHandler,
  postV1AppScreenshotSetsHandler,
  getV1AppScreenshotSetsIdHandler,
  deleteV1AppScreenshotSetsIdHandler,
  getV1AppScreenshotSetsIdAppScreenshotsHandler,
  getV1AppScreenshotSetsIdRelationshipsAppScreenshotsHandler,
  patchV1AppScreenshotSetsIdRelationshipsAppScreenshotsHandler,
  postV1AppScreenshotsHandler,
  getV1AppScreenshotsIdHandler,
  deleteV1AppScreenshotsIdHandler,
  patchV1AppScreenshotsIdHandler,
  postV1AppStoreReviewAttachmentsHandler,
  getV1AppStoreReviewAttachmentsIdHandler,
  deleteV1AppStoreReviewAttachmentsIdHandler,
  patchV1AppStoreReviewAttachmentsIdHandler,
  postV1AppStoreReviewDetailsHandler,
  getV1AppStoreReviewDetailsIdHandler,
  patchV1AppStoreReviewDetailsIdHandler,
  getV1AppStoreReviewDetailsIdAppStoreReviewAttachmentsHandler,
  postV1AppStoreVersionLocalizationsHandler,
  getV1AppStoreVersionLocalizationsIdHandler,
  deleteV1AppStoreVersionLocalizationsIdHandler,
  patchV1AppStoreVersionLocalizationsIdHandler,
  getV1AppStoreVersionLocalizationsIdAppPreviewSetsHandler,
  getV1AppStoreVersionLocalizationsIdAppScreenshotSetsHandler,
  postV1AppStoreVersionPhasedReleasesHandler,
  deleteV1AppStoreVersionPhasedReleasesIdHandler,
  patchV1AppStoreVersionPhasedReleasesIdHandler,
  postV1AppStoreVersionSubmissionsHandler,
  deleteV1AppStoreVersionSubmissionsIdHandler,
  postV1AppStoreVersionsHandler,
  getV1AppStoreVersionsIdHandler,
  deleteV1AppStoreVersionsIdHandler,
  patchV1AppStoreVersionsIdHandler,
  getV1AppStoreVersionsIdAgeRatingDeclarationHandler,
  getV1AppStoreVersionsIdAppStoreReviewDetailHandler,
  getV1AppStoreVersionsIdAppStoreVersionLocalizationsHandler,
  getV1AppStoreVersionsIdAppStoreVersionPhasedReleaseHandler,
  getV1AppStoreVersionsIdAppStoreVersionSubmissionHandler,
  getV1AppStoreVersionsIdBuildHandler,
  getV1AppStoreVersionsIdIdfaDeclarationHandler,
  getV1AppStoreVersionsIdRelationshipsBuildHandler,
  patchV1AppStoreVersionsIdRelationshipsBuildHandler,
  getV1AppStoreVersionsIdRoutingAppCoverageHandler,
  getV1AppsHandler,
  getV1AppsIdHandler,
  patchV1AppsIdHandler,
  getV1AppsIdAppInfosHandler,
  getV1AppsIdAppStoreVersionsHandler,
  getV1AppsIdAvailableTerritoriesHandler,
  getV1AppsIdBetaAppLocalizationsHandler,
  getV1AppsIdBetaAppReviewDetailHandler,
  getV1AppsIdBetaGroupsHandler,
  getV1AppsIdBetaLicenseAgreementHandler,
  getV1AppsIdBuildsHandler,
  getV1AppsIdEndUserLicenseAgreementHandler,
  getV1AppsIdGameCenterEnabledVersionsHandler,
  getV1AppsIdInAppPurchasesHandler,
  getV1AppsIdPerfPowerMetricsHandler,
  getV1AppsIdPreOrderHandler,
  getV1AppsIdPreReleaseVersionsHandler,
  getV1AppsIdPricesHandler,
  deleteV1AppsIdRelationshipsBetaTestersHandler,
  getV1BetaAppLocalizationsHandler,
  postV1BetaAppLocalizationsHandler,
  getV1BetaAppLocalizationsIdHandler,
  deleteV1BetaAppLocalizationsIdHandler,
  patchV1BetaAppLocalizationsIdHandler,
  getV1BetaAppLocalizationsIdAppHandler,
  getV1BetaAppReviewDetailsHandler,
  getV1BetaAppReviewDetailsIdHandler,
  patchV1BetaAppReviewDetailsIdHandler,
  getV1BetaAppReviewDetailsIdAppHandler,
  getV1BetaAppReviewSubmissionsHandler,
  postV1BetaAppReviewSubmissionsHandler,
  getV1BetaAppReviewSubmissionsIdHandler,
  getV1BetaAppReviewSubmissionsIdBuildHandler,
  getV1BetaBuildLocalizationsHandler,
  postV1BetaBuildLocalizationsHandler,
  getV1BetaBuildLocalizationsIdHandler,
  deleteV1BetaBuildLocalizationsIdHandler,
  patchV1BetaBuildLocalizationsIdHandler,
  getV1BetaBuildLocalizationsIdBuildHandler,
  getV1BetaGroupsHandler,
  postV1BetaGroupsHandler,
  getV1BetaGroupsIdHandler,
  deleteV1BetaGroupsIdHandler,
  patchV1BetaGroupsIdHandler,
  getV1BetaGroupsIdAppHandler,
  getV1BetaGroupsIdBetaTestersHandler,
  getV1BetaGroupsIdBuildsHandler,
  getV1BetaGroupsIdRelationshipsBetaTestersHandler,
  postV1BetaGroupsIdRelationshipsBetaTestersHandler,
  deleteV1BetaGroupsIdRelationshipsBetaTestersHandler,
  getV1BetaGroupsIdRelationshipsBuildsHandler,
  postV1BetaGroupsIdRelationshipsBuildsHandler,
  deleteV1BetaGroupsIdRelationshipsBuildsHandler,
  getV1BetaLicenseAgreementsHandler,
  getV1BetaLicenseAgreementsIdHandler,
  patchV1BetaLicenseAgreementsIdHandler,
  getV1BetaLicenseAgreementsIdAppHandler,
  postV1BetaTesterInvitationsHandler,
  getV1BetaTestersHandler,
  postV1BetaTestersHandler,
  getV1BetaTestersIdHandler,
  deleteV1BetaTestersIdHandler,
  getV1BetaTestersIdAppsHandler,
  getV1BetaTestersIdBetaGroupsHandler,
  getV1BetaTestersIdBuildsHandler,
  getV1BetaTestersIdRelationshipsAppsHandler,
  deleteV1BetaTestersIdRelationshipsAppsHandler,
  getV1BetaTestersIdRelationshipsBetaGroupsHandler,
  postV1BetaTestersIdRelationshipsBetaGroupsHandler,
  deleteV1BetaTestersIdRelationshipsBetaGroupsHandler,
  getV1BetaTestersIdRelationshipsBuildsHandler,
  postV1BetaTestersIdRelationshipsBuildsHandler,
  deleteV1BetaTestersIdRelationshipsBuildsHandler,
  getV1BuildBetaDetailsHandler,
  getV1BuildBetaDetailsIdHandler,
  patchV1BuildBetaDetailsIdHandler,
  getV1BuildBetaDetailsIdBuildHandler,
  postV1BuildBetaNotificationsHandler,
  getV1BuildsHandler,
  getV1BuildsIdHandler,
  patchV1BuildsIdHandler,
  getV1BuildsIdAppHandler,
  getV1BuildsIdAppEncryptionDeclarationHandler,
  getV1BuildsIdAppStoreVersionHandler,
  getV1BuildsIdBetaAppReviewSubmissionHandler,
  getV1BuildsIdBetaBuildLocalizationsHandler,
  getV1BuildsIdBuildBetaDetailHandler,
  getV1BuildsIdDiagnosticSignaturesHandler,
  getV1BuildsIdIconsHandler,
  getV1BuildsIdIndividualTestersHandler,
  getV1BuildsIdPerfPowerMetricsHandler,
  getV1BuildsIdPreReleaseVersionHandler,
  getV1BuildsIdRelationshipsAppEncryptionDeclarationHandler,
  patchV1BuildsIdRelationshipsAppEncryptionDeclarationHandler,
  postV1BuildsIdRelationshipsBetaGroupsHandler,
  deleteV1BuildsIdRelationshipsBetaGroupsHandler,
  getV1BuildsIdRelationshipsIndividualTestersHandler,
  postV1BuildsIdRelationshipsIndividualTestersHandler,
  deleteV1BuildsIdRelationshipsIndividualTestersHandler,
  postV1BundleIdCapabilitiesHandler,
  deleteV1BundleIdCapabilitiesIdHandler,
  patchV1BundleIdCapabilitiesIdHandler,
  getV1BundleIdsHandler,
  postV1BundleIdsHandler,
  getV1BundleIdsIdHandler,
  deleteV1BundleIdsIdHandler,
  patchV1BundleIdsIdHandler,
  getV1BundleIdsIdAppHandler,
  getV1BundleIdsIdBundleIdCapabilitiesHandler,
  getV1BundleIdsIdProfilesHandler,
  getV1CertificatesHandler,
  postV1CertificatesHandler,
  getV1CertificatesIdHandler,
  deleteV1CertificatesIdHandler,
  getV1DevicesHandler,
  postV1DevicesHandler,
  getV1DevicesIdHandler,
  patchV1DevicesIdHandler,
  getV1DiagnosticSignaturesIdLogsHandler,
  postV1EndUserLicenseAgreementsHandler,
  getV1EndUserLicenseAgreementsIdHandler,
  deleteV1EndUserLicenseAgreementsIdHandler,
  patchV1EndUserLicenseAgreementsIdHandler,
  getV1EndUserLicenseAgreementsIdTerritoriesHandler,
  getV1FinanceReportsHandler,
  getV1GameCenterEnabledVersionsIdCompatibleVersionsHandler,
  getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler,
  postV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler,
  deleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler,
  patchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler,
  postV1IdfaDeclarationsHandler,
  deleteV1IdfaDeclarationsIdHandler,
  patchV1IdfaDeclarationsIdHandler,
  getV1InAppPurchasesIdHandler,
  getV1PreReleaseVersionsHandler,
  getV1PreReleaseVersionsIdHandler,
  getV1PreReleaseVersionsIdAppHandler,
  getV1PreReleaseVersionsIdBuildsHandler,
  getV1ProfilesHandler,
  postV1ProfilesHandler,
  getV1ProfilesIdHandler,
  deleteV1ProfilesIdHandler,
  getV1ProfilesIdBundleIdHandler,
  getV1ProfilesIdCertificatesHandler,
  getV1ProfilesIdDevicesHandler,
  postV1RoutingAppCoveragesHandler,
  getV1RoutingAppCoveragesIdHandler,
  deleteV1RoutingAppCoveragesIdHandler,
  patchV1RoutingAppCoveragesIdHandler,
  getV1SalesReportsHandler,
  getV1TerritoriesHandler,
  getV1UserInvitationsHandler,
  postV1UserInvitationsHandler,
  getV1UserInvitationsIdHandler,
  deleteV1UserInvitationsIdHandler,
  getV1UserInvitationsIdVisibleAppsHandler,
  getV1UsersHandler,
  getV1UsersIdHandler,
  deleteV1UsersIdHandler,
  patchV1UsersIdHandler,
  getV1UsersIdRelationshipsVisibleAppsHandler,
  postV1UsersIdRelationshipsVisibleAppsHandler,
  deleteV1UsersIdRelationshipsVisibleAppsHandler,
  patchV1UsersIdRelationshipsVisibleAppsHandler,
  getV1UsersIdVisibleAppsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .patch(
    '/v1/ageRatingDeclarations/:id',
    patchV1AgeRatingDeclarationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appCategories',
    getV1AppCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appCategories/:id',
    getV1AppCategoriesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appCategories/:id/parent',
    getV1AppCategoriesIdParentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appCategories/:id/subcategories',
    getV1AppCategoriesIdSubcategoriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appEncryptionDeclarations',
    getV1AppEncryptionDeclarationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appEncryptionDeclarations/:id',
    getV1AppEncryptionDeclarationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appEncryptionDeclarations/:id/app',
    getV1AppEncryptionDeclarationsIdAppHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/appEncryptionDeclarations/:id/relationships/builds',
    postV1AppEncryptionDeclarationsIdRelationshipsBuildsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/appInfoLocalizations',
    postV1AppInfoLocalizationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appInfoLocalizations/:id',
    getV1AppInfoLocalizationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/appInfoLocalizations/:id',
    deleteV1AppInfoLocalizationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/appInfoLocalizations/:id',
    patchV1AppInfoLocalizationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appInfos/:id',
    getV1AppInfosIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/appInfos/:id',
    patchV1AppInfosIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appInfos/:id/ageRatingDeclaration',
    getV1AppInfosIdAgeRatingDeclarationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appInfos/:id/appInfoLocalizations',
    getV1AppInfosIdAppInfoLocalizationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appInfos/:id/primaryCategory',
    getV1AppInfosIdPrimaryCategoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appInfos/:id/primarySubcategoryOne',
    getV1AppInfosIdPrimarySubcategoryOneHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appInfos/:id/primarySubcategoryTwo',
    getV1AppInfosIdPrimarySubcategoryTwoHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appInfos/:id/secondaryCategory',
    getV1AppInfosIdSecondaryCategoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appInfos/:id/secondarySubcategoryOne',
    getV1AppInfosIdSecondarySubcategoryOneHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appInfos/:id/secondarySubcategoryTwo',
    getV1AppInfosIdSecondarySubcategoryTwoHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/appPreOrders',
    postV1AppPreOrdersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appPreOrders/:id',
    getV1AppPreOrdersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/appPreOrders/:id',
    deleteV1AppPreOrdersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/appPreOrders/:id',
    patchV1AppPreOrdersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/appPreviewSets',
    postV1AppPreviewSetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appPreviewSets/:id',
    getV1AppPreviewSetsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/appPreviewSets/:id',
    deleteV1AppPreviewSetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appPreviewSets/:id/appPreviews',
    getV1AppPreviewSetsIdAppPreviewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appPreviewSets/:id/relationships/appPreviews',
    getV1AppPreviewSetsIdRelationshipsAppPreviewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/appPreviewSets/:id/relationships/appPreviews',
    patchV1AppPreviewSetsIdRelationshipsAppPreviewsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/appPreviews',
    postV1AppPreviewsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appPreviews/:id',
    getV1AppPreviewsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/appPreviews/:id',
    deleteV1AppPreviewsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/appPreviews/:id',
    patchV1AppPreviewsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appPricePoints',
    getV1AppPricePointsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appPricePoints/:id',
    getV1AppPricePointsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appPricePoints/:id/territory',
    getV1AppPricePointsIdTerritoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appPriceTiers',
    getV1AppPriceTiersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appPriceTiers/:id',
    getV1AppPriceTiersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appPriceTiers/:id/pricePoints',
    getV1AppPriceTiersIdPricePointsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appPrices/:id',
    getV1AppPricesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/appScreenshotSets',
    postV1AppScreenshotSetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appScreenshotSets/:id',
    getV1AppScreenshotSetsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/appScreenshotSets/:id',
    deleteV1AppScreenshotSetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appScreenshotSets/:id/appScreenshots',
    getV1AppScreenshotSetsIdAppScreenshotsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appScreenshotSets/:id/relationships/appScreenshots',
    getV1AppScreenshotSetsIdRelationshipsAppScreenshotsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/appScreenshotSets/:id/relationships/appScreenshots',
    patchV1AppScreenshotSetsIdRelationshipsAppScreenshotsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/appScreenshots',
    postV1AppScreenshotsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appScreenshots/:id',
    getV1AppScreenshotsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/appScreenshots/:id',
    deleteV1AppScreenshotsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/appScreenshots/:id',
    patchV1AppScreenshotsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/appStoreReviewAttachments',
    postV1AppStoreReviewAttachmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appStoreReviewAttachments/:id',
    getV1AppStoreReviewAttachmentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/appStoreReviewAttachments/:id',
    deleteV1AppStoreReviewAttachmentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/appStoreReviewAttachments/:id',
    patchV1AppStoreReviewAttachmentsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/appStoreReviewDetails',
    postV1AppStoreReviewDetailsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appStoreReviewDetails/:id',
    getV1AppStoreReviewDetailsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/appStoreReviewDetails/:id',
    patchV1AppStoreReviewDetailsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appStoreReviewDetails/:id/appStoreReviewAttachments',
    getV1AppStoreReviewDetailsIdAppStoreReviewAttachmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/appStoreVersionLocalizations',
    postV1AppStoreVersionLocalizationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appStoreVersionLocalizations/:id',
    getV1AppStoreVersionLocalizationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/appStoreVersionLocalizations/:id',
    deleteV1AppStoreVersionLocalizationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/appStoreVersionLocalizations/:id',
    patchV1AppStoreVersionLocalizationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appStoreVersionLocalizations/:id/appPreviewSets',
    getV1AppStoreVersionLocalizationsIdAppPreviewSetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appStoreVersionLocalizations/:id/appScreenshotSets',
    getV1AppStoreVersionLocalizationsIdAppScreenshotSetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/appStoreVersionPhasedReleases',
    postV1AppStoreVersionPhasedReleasesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/appStoreVersionPhasedReleases/:id',
    deleteV1AppStoreVersionPhasedReleasesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/appStoreVersionPhasedReleases/:id',
    patchV1AppStoreVersionPhasedReleasesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/appStoreVersionSubmissions',
    postV1AppStoreVersionSubmissionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/appStoreVersionSubmissions/:id',
    deleteV1AppStoreVersionSubmissionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/appStoreVersions',
    postV1AppStoreVersionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appStoreVersions/:id',
    getV1AppStoreVersionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/appStoreVersions/:id',
    deleteV1AppStoreVersionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/appStoreVersions/:id',
    patchV1AppStoreVersionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appStoreVersions/:id/ageRatingDeclaration',
    getV1AppStoreVersionsIdAgeRatingDeclarationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appStoreVersions/:id/appStoreReviewDetail',
    getV1AppStoreVersionsIdAppStoreReviewDetailHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appStoreVersions/:id/appStoreVersionLocalizations',
    getV1AppStoreVersionsIdAppStoreVersionLocalizationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appStoreVersions/:id/appStoreVersionPhasedRelease',
    getV1AppStoreVersionsIdAppStoreVersionPhasedReleaseHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appStoreVersions/:id/appStoreVersionSubmission',
    getV1AppStoreVersionsIdAppStoreVersionSubmissionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appStoreVersions/:id/build',
    getV1AppStoreVersionsIdBuildHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appStoreVersions/:id/idfaDeclaration',
    getV1AppStoreVersionsIdIdfaDeclarationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appStoreVersions/:id/relationships/build',
    getV1AppStoreVersionsIdRelationshipsBuildHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/appStoreVersions/:id/relationships/build',
    patchV1AppStoreVersionsIdRelationshipsBuildHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/appStoreVersions/:id/routingAppCoverage',
    getV1AppStoreVersionsIdRoutingAppCoverageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps',
    getV1AppsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:id',
    getV1AppsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/apps/:id',
    patchV1AppsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:id/appInfos',
    getV1AppsIdAppInfosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:id/appStoreVersions',
    getV1AppsIdAppStoreVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:id/availableTerritories',
    getV1AppsIdAvailableTerritoriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:id/betaAppLocalizations',
    getV1AppsIdBetaAppLocalizationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:id/betaAppReviewDetail',
    getV1AppsIdBetaAppReviewDetailHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:id/betaGroups',
    getV1AppsIdBetaGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:id/betaLicenseAgreement',
    getV1AppsIdBetaLicenseAgreementHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:id/builds',
    getV1AppsIdBuildsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:id/endUserLicenseAgreement',
    getV1AppsIdEndUserLicenseAgreementHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:id/gameCenterEnabledVersions',
    getV1AppsIdGameCenterEnabledVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:id/inAppPurchases',
    getV1AppsIdInAppPurchasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:id/perfPowerMetrics',
    getV1AppsIdPerfPowerMetricsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:id/preOrder',
    getV1AppsIdPreOrderHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:id/preReleaseVersions',
    getV1AppsIdPreReleaseVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:id/prices',
    getV1AppsIdPricesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/apps/:id/relationships/betaTesters',
    deleteV1AppsIdRelationshipsBetaTestersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaAppLocalizations',
    getV1BetaAppLocalizationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/betaAppLocalizations',
    postV1BetaAppLocalizationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaAppLocalizations/:id',
    getV1BetaAppLocalizationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/betaAppLocalizations/:id',
    deleteV1BetaAppLocalizationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/betaAppLocalizations/:id',
    patchV1BetaAppLocalizationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaAppLocalizations/:id/app',
    getV1BetaAppLocalizationsIdAppHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaAppReviewDetails',
    getV1BetaAppReviewDetailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaAppReviewDetails/:id',
    getV1BetaAppReviewDetailsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/betaAppReviewDetails/:id',
    patchV1BetaAppReviewDetailsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaAppReviewDetails/:id/app',
    getV1BetaAppReviewDetailsIdAppHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaAppReviewSubmissions',
    getV1BetaAppReviewSubmissionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/betaAppReviewSubmissions',
    postV1BetaAppReviewSubmissionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaAppReviewSubmissions/:id',
    getV1BetaAppReviewSubmissionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaAppReviewSubmissions/:id/build',
    getV1BetaAppReviewSubmissionsIdBuildHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaBuildLocalizations',
    getV1BetaBuildLocalizationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/betaBuildLocalizations',
    postV1BetaBuildLocalizationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaBuildLocalizations/:id',
    getV1BetaBuildLocalizationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/betaBuildLocalizations/:id',
    deleteV1BetaBuildLocalizationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/betaBuildLocalizations/:id',
    patchV1BetaBuildLocalizationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaBuildLocalizations/:id/build',
    getV1BetaBuildLocalizationsIdBuildHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaGroups',
    getV1BetaGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/betaGroups',
    postV1BetaGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaGroups/:id',
    getV1BetaGroupsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/betaGroups/:id',
    deleteV1BetaGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/betaGroups/:id',
    patchV1BetaGroupsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaGroups/:id/app',
    getV1BetaGroupsIdAppHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaGroups/:id/betaTesters',
    getV1BetaGroupsIdBetaTestersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaGroups/:id/builds',
    getV1BetaGroupsIdBuildsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaGroups/:id/relationships/betaTesters',
    getV1BetaGroupsIdRelationshipsBetaTestersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/betaGroups/:id/relationships/betaTesters',
    postV1BetaGroupsIdRelationshipsBetaTestersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/betaGroups/:id/relationships/betaTesters',
    deleteV1BetaGroupsIdRelationshipsBetaTestersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaGroups/:id/relationships/builds',
    getV1BetaGroupsIdRelationshipsBuildsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/betaGroups/:id/relationships/builds',
    postV1BetaGroupsIdRelationshipsBuildsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/betaGroups/:id/relationships/builds',
    deleteV1BetaGroupsIdRelationshipsBuildsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaLicenseAgreements',
    getV1BetaLicenseAgreementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaLicenseAgreements/:id',
    getV1BetaLicenseAgreementsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/betaLicenseAgreements/:id',
    patchV1BetaLicenseAgreementsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaLicenseAgreements/:id/app',
    getV1BetaLicenseAgreementsIdAppHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/betaTesterInvitations',
    postV1BetaTesterInvitationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaTesters',
    getV1BetaTestersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/betaTesters',
    postV1BetaTestersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaTesters/:id',
    getV1BetaTestersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/betaTesters/:id',
    deleteV1BetaTestersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaTesters/:id/apps',
    getV1BetaTestersIdAppsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaTesters/:id/betaGroups',
    getV1BetaTestersIdBetaGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaTesters/:id/builds',
    getV1BetaTestersIdBuildsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaTesters/:id/relationships/apps',
    getV1BetaTestersIdRelationshipsAppsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/betaTesters/:id/relationships/apps',
    deleteV1BetaTestersIdRelationshipsAppsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaTesters/:id/relationships/betaGroups',
    getV1BetaTestersIdRelationshipsBetaGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/betaTesters/:id/relationships/betaGroups',
    postV1BetaTestersIdRelationshipsBetaGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/betaTesters/:id/relationships/betaGroups',
    deleteV1BetaTestersIdRelationshipsBetaGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/betaTesters/:id/relationships/builds',
    getV1BetaTestersIdRelationshipsBuildsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/betaTesters/:id/relationships/builds',
    postV1BetaTestersIdRelationshipsBuildsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/betaTesters/:id/relationships/builds',
    deleteV1BetaTestersIdRelationshipsBuildsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/buildBetaDetails',
    getV1BuildBetaDetailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/buildBetaDetails/:id',
    getV1BuildBetaDetailsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/buildBetaDetails/:id',
    patchV1BuildBetaDetailsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/buildBetaDetails/:id/build',
    getV1BuildBetaDetailsIdBuildHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/buildBetaNotifications',
    postV1BuildBetaNotificationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/builds',
    getV1BuildsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/builds/:id',
    getV1BuildsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/builds/:id',
    patchV1BuildsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/builds/:id/app',
    getV1BuildsIdAppHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/builds/:id/appEncryptionDeclaration',
    getV1BuildsIdAppEncryptionDeclarationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/builds/:id/appStoreVersion',
    getV1BuildsIdAppStoreVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/builds/:id/betaAppReviewSubmission',
    getV1BuildsIdBetaAppReviewSubmissionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/builds/:id/betaBuildLocalizations',
    getV1BuildsIdBetaBuildLocalizationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/builds/:id/buildBetaDetail',
    getV1BuildsIdBuildBetaDetailHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/builds/:id/diagnosticSignatures',
    getV1BuildsIdDiagnosticSignaturesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/builds/:id/icons',
    getV1BuildsIdIconsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/builds/:id/individualTesters',
    getV1BuildsIdIndividualTestersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/builds/:id/perfPowerMetrics',
    getV1BuildsIdPerfPowerMetricsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/builds/:id/preReleaseVersion',
    getV1BuildsIdPreReleaseVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/builds/:id/relationships/appEncryptionDeclaration',
    getV1BuildsIdRelationshipsAppEncryptionDeclarationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/builds/:id/relationships/appEncryptionDeclaration',
    patchV1BuildsIdRelationshipsAppEncryptionDeclarationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/builds/:id/relationships/betaGroups',
    postV1BuildsIdRelationshipsBetaGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/builds/:id/relationships/betaGroups',
    deleteV1BuildsIdRelationshipsBetaGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/builds/:id/relationships/individualTesters',
    getV1BuildsIdRelationshipsIndividualTestersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/builds/:id/relationships/individualTesters',
    postV1BuildsIdRelationshipsIndividualTestersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/builds/:id/relationships/individualTesters',
    deleteV1BuildsIdRelationshipsIndividualTestersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/bundleIdCapabilities',
    postV1BundleIdCapabilitiesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/bundleIdCapabilities/:id',
    deleteV1BundleIdCapabilitiesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/bundleIdCapabilities/:id',
    patchV1BundleIdCapabilitiesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/bundleIds',
    getV1BundleIdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/bundleIds',
    postV1BundleIdsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/bundleIds/:id',
    getV1BundleIdsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/bundleIds/:id',
    deleteV1BundleIdsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/bundleIds/:id',
    patchV1BundleIdsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/bundleIds/:id/app',
    getV1BundleIdsIdAppHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/bundleIds/:id/bundleIdCapabilities',
    getV1BundleIdsIdBundleIdCapabilitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/bundleIds/:id/profiles',
    getV1BundleIdsIdProfilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/certificates',
    getV1CertificatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/certificates',
    postV1CertificatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/certificates/:id',
    getV1CertificatesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/certificates/:id',
    deleteV1CertificatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/devices',
    getV1DevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/devices',
    postV1DevicesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/devices/:id',
    getV1DevicesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/devices/:id',
    patchV1DevicesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/diagnosticSignatures/:id/logs',
    getV1DiagnosticSignaturesIdLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/endUserLicenseAgreements',
    postV1EndUserLicenseAgreementsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/endUserLicenseAgreements/:id',
    getV1EndUserLicenseAgreementsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/endUserLicenseAgreements/:id',
    deleteV1EndUserLicenseAgreementsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/endUserLicenseAgreements/:id',
    patchV1EndUserLicenseAgreementsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/endUserLicenseAgreements/:id/territories',
    getV1EndUserLicenseAgreementsIdTerritoriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/financeReports',
    getV1FinanceReportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/gameCenterEnabledVersions/:id/compatibleVersions',
    getV1GameCenterEnabledVersionsIdCompatibleVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    postV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    deleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    patchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/idfaDeclarations',
    postV1IdfaDeclarationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/idfaDeclarations/:id',
    deleteV1IdfaDeclarationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/idfaDeclarations/:id',
    patchV1IdfaDeclarationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/inAppPurchases/:id',
    getV1InAppPurchasesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/preReleaseVersions',
    getV1PreReleaseVersionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/preReleaseVersions/:id',
    getV1PreReleaseVersionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/preReleaseVersions/:id/app',
    getV1PreReleaseVersionsIdAppHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/preReleaseVersions/:id/builds',
    getV1PreReleaseVersionsIdBuildsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/profiles',
    getV1ProfilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/profiles',
    postV1ProfilesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/profiles/:id',
    getV1ProfilesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/profiles/:id',
    deleteV1ProfilesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/profiles/:id/bundleId',
    getV1ProfilesIdBundleIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/profiles/:id/certificates',
    getV1ProfilesIdCertificatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/profiles/:id/devices',
    getV1ProfilesIdDevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/routingAppCoverages',
    postV1RoutingAppCoveragesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/routingAppCoverages/:id',
    getV1RoutingAppCoveragesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/routingAppCoverages/:id',
    deleteV1RoutingAppCoveragesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/routingAppCoverages/:id',
    patchV1RoutingAppCoveragesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/salesReports',
    getV1SalesReportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/territories',
    getV1TerritoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/userInvitations',
    getV1UserInvitationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/userInvitations',
    postV1UserInvitationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/userInvitations/:id',
    getV1UserInvitationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/userInvitations/:id',
    deleteV1UserInvitationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/userInvitations/:id/visibleApps',
    getV1UserInvitationsIdVisibleAppsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users',
    getV1UsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/:id',
    getV1UsersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/users/:id',
    deleteV1UsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/users/:id',
    patchV1UsersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/:id/relationships/visibleApps',
    getV1UsersIdRelationshipsVisibleAppsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/users/:id/relationships/visibleApps',
    postV1UsersIdRelationshipsVisibleAppsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/users/:id/relationships/visibleApps',
    deleteV1UsersIdRelationshipsVisibleAppsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/users/:id/relationships/visibleApps',
    patchV1UsersIdRelationshipsVisibleAppsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/:id/visibleApps',
    getV1UsersIdVisibleAppsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
