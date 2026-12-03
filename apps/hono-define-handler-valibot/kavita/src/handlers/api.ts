import { Hono } from 'hono'
import {
  getApiAccountOidcAuthenticatedHandler,
  postApiAccountClearOidcLinkHandler,
  getApiAccountHandler,
  postApiAccountResetPasswordHandler,
  postApiAccountRegisterHandler,
  postApiAccountLoginHandler,
  getApiAccountRefreshAccountHandler,
  postApiAccountRefreshTokenHandler,
  getApiAccountRolesHandler,
  postApiAccountUpdateUsernameHandler,
  postApiAccountUpdateEmailHandler,
  postApiAccountUpdateAgeRestrictionHandler,
  postApiAccountUpdateHandler,
  getApiAccountInviteUrlHandler,
  postApiAccountInviteHandler,
  postApiAccountConfirmEmailHandler,
  postApiAccountConfirmEmailUpdateHandler,
  postApiAccountConfirmPasswordResetHandler,
  postApiAccountForgotPasswordHandler,
  getApiAccountEmailConfirmedHandler,
  postApiAccountConfirmMigrationEmailHandler,
  postApiAccountResendConfirmationEmailHandler,
  getApiAccountOpdsUrlHandler,
  getApiAccountIsEmailValidHandler,
  getApiAccountAuthKeysHandler,
  postApiAccountRotateAuthKeyHandler,
  postApiAccountCreateAuthKeyHandler,
  deleteApiAccountAuthKeyHandler,
  getApiActivityCurrentHandler,
  getApiAdminExistsHandler,
  postApiAnnotationAllFilteredHandler,
  getApiAnnotationAllHandler,
  getApiAnnotationAllForSeriesHandler,
  getApiAnnotationAnnotationIdHandler,
  postApiAnnotationCreateHandler,
  postApiAnnotationUpdateHandler,
  postApiAnnotationLikeHandler,
  postApiAnnotationUnlikeHandler,
  deleteApiAnnotationHandler,
  postApiAnnotationBulkDeleteHandler,
  postApiAnnotationExportFilterHandler,
  postApiAnnotationExportHandler,
  getApiBookChapterIdBookInfoHandler,
  getApiBookChapterIdBookResourcesHandler,
  getApiBookChapterIdChaptersHandler,
  getApiBookChapterIdBookPageHandler,
  postApiCblSyncHandler,
  postApiCblFileImportHandler,
  postApiCblUploadCblFileHandler,
  postApiCblRepoImportHandler,
  postApiCblReValidateHandler,
  postApiCblFinalizeImportHandler,
  getApiCblRemapRulesHandler,
  postApiCblRemapRulesHandler,
  getApiCblRemapRulesAllHandler,
  postApiCblRemapRulesIdPromoteHandler,
  postApiCblRemapRulesIdDemoteHandler,
  postApiCblRemapRulesIdHandler,
  deleteApiCblRemapRulesIdHandler,
  getApiCblBrowseHandler,
  getApiChapterHandler,
  deleteApiChapterHandler,
  getApiChapterRestoreInfoHandler,
  postApiChapterDeleteMultipleHandler,
  postApiChapterUpdateHandler,
  getApiChapterChapterDetailPlusHandler,
  getApiCollectionHandler,
  deleteApiCollectionHandler,
  getApiCollectionSingleHandler,
  getApiCollectionAllSeriesHandler,
  getApiCollectionNameExistsHandler,
  postApiCollectionUpdateHandler,
  postApiCollectionPromoteMultipleHandler,
  postApiCollectionDeleteMultipleHandler,
  postApiCollectionUpdateForSeriesHandler,
  postApiCollectionUpdateSeriesHandler,
  getApiCollectionMalStacksHandler,
  postApiCollectionImportStackHandler,
  getApiColorScapeSeriesHandler,
  getApiColorScapeVolumeHandler,
  getApiColorScapeChapterHandler,
  getApiColorScapePersonHandler,
  getApiColorScapeReadingListHandler,
  getApiColorScapeCollectionHandler,
  postApiDeviceCreateHandler,
  postApiDeviceUpdateHandler,
  getApiDeviceHandler,
  deleteApiDeviceHandler,
  postApiDeviceSendToHandler,
  postApiDeviceSendSeriesToHandler,
  getApiDeviceClientDevicesHandler,
  getApiDeviceClientAllDevicesHandler,
  deleteApiDeviceClientDeviceHandler,
  postApiDeviceClientUpdateNameHandler,
  getApiDownloadVolumeSizeHandler,
  postApiDownloadBulkVolumeSizeHandler,
  getApiDownloadChapterSizeHandler,
  postApiDownloadBulkChapterSizeHandler,
  getApiDownloadSeriesSizeHandler,
  getApiDownloadReadinglistSizeHandler,
  postApiDownloadBulkReadinglistSizeHandler,
  postApiDownloadBulkSeriesSizeHandler,
  getApiDownloadVolumeHandler,
  getApiDownloadChapterHandler,
  getApiDownloadSeriesHandler,
  postApiDownloadBookmarksHandler,
  getApiEmailAllHandler,
  postApiFilterUpdateSeriesHandler,
  postApiFilterUpdateReadingListHandler,
  postApiFilterUpdatePersonHandler,
  postApiFilterUpdateAnnotationHandler,
  getApiFilterHandler,
  deleteApiFilterHandler,
  postApiFilterEncodeSeriesHandler,
  postApiFilterEncodeReadingListHandler,
  postApiFilterEncodePersonHandler,
  postApiFilterEncodeAnnotationHandler,
  postApiFilterDecodeHandler,
  postApiFilterRenameHandler,
  getApiFontAllHandler,
  getApiFontHandler,
  deleteApiFontHandler,
  postApiFontUploadHandler,
  postApiFontUploadByUrlHandler,
  getApiHealthHandler,
  getApiImageChapterCoverHandler,
  getApiImageLibraryCoverHandler,
  getApiImageVolumeCoverHandler,
  getApiImageSeriesCoverHandler,
  getApiImageCollectionCoverHandler,
  getApiImageReadinglistCoverHandler,
  getApiImageBookmarkHandler,
  getApiImageWebLinkHandler,
  getApiImagePublisherHandler,
  getApiImagePersonCoverHandler,
  getApiImageUserCoverHandler,
  getApiImageCoverUploadHandler,
  getApiImageExternalSeriesHandler,
  getApiImageExternalVolumeHandler,
  getApiImageExternalChapterHandler,
  postApiKavitaPlusAuditEntriesHandler,
  getApiKavitaPlusAuditEntriesSeriesSeriesIdHandler,
  getApiKavitaPlusAuditStatsHandler,
  getApiKavitaPlusAuditMyStatsHandler,
  postApiKavitaPlusAuditMyActivityHandler,
  getApiKavitaPlusAuditFailedScrobbleEventsHandler,
  getApiV3ContentBookIdAnnotationsHandler,
  patchApiV3ContentBookIdAnnotationsHandler,
  postApiV3ContentCheckforchangesHandler,
  getApiKoreaderApiKeyUsersAuthHandler,
  putApiKoreaderApiKeySyncsProgressHandler,
  getApiKoreaderApiKeySyncsProgressEbookHashHandler,
  postApiLibraryCreateHandler,
  getApiLibraryListHandler,
  postApiLibraryHasFilesAtRootHandler,
  getApiLibraryHandler,
  getApiLibraryLibrariesHandler,
  getApiLibraryUserLibrariesHandler,
  getApiLibraryJumpBarHandler,
  postApiLibraryGrantAccessHandler,
  postApiLibraryScanHandler,
  postApiLibraryFolderWatchRetryHandler,
  getApiLibraryWatchStatusHandler,
  postApiLibraryScanMultipleHandler,
  postApiLibraryScanAllHandler,
  postApiLibraryRefreshMetadataHandler,
  postApiLibraryRefreshMetadataMultipleHandler,
  postApiLibraryCopySettingsFromHandler,
  postApiLibraryScanFolderHandler,
  deleteApiLibraryDeleteHandler,
  deleteApiLibraryDeleteMultipleHandler,
  getApiLibraryNameExistsHandler,
  postApiLibraryUpdateHandler,
  getApiLibraryMetadataProvidersHandler,
  getApiLibraryMetadataEnabledLibrariesHandler,
  getApiLibraryScrobbleEnabledLibrariesHandler,
  getApiLibraryTypeHandler,
  getApiLicenseValidLicenseHandler,
  getApiLicenseHasLicenseHandler,
  getApiLicenseInfoHandler,
  postApiLicenseHandler,
  deleteApiLicenseHandler,
  postApiLicenseResetHandler,
  postApiLicenseResendLicenseHandler,
  getApiLicenseProviderHealthHandler,
  getApiLicenseStatsHandler,
  deleteApiLicenseCancelHandler,
  getApiLicenseProductsHandler,
  postApiLicenseRenewHandler,
  postApiLicenseChangeEmailHandler,
  getApiLocaleHandler,
  postApiManageSeriesMetadataHandler,
  getApiManageMatchedSeriesCountsHandler,
  getApiMetadataGenresHandler,
  postApiMetadataGenresWithCountsHandler,
  getApiMetadataPeopleByRoleHandler,
  getApiMetadataPeopleHandler,
  getApiMetadataTagsHandler,
  getApiMetadataReadinglistTagsHandler,
  postApiMetadataTagsWithCountsHandler,
  getApiMetadataAgeRatingsHandler,
  getApiMetadataPublicationStatusHandler,
  getApiMetadataLanguagesHandler,
  getApiMetadataAllLanguagesHandler,
  getApiMetadataAllBcp47LanguagesHandler,
  getApiMetadataLanguageTitleHandler,
  getApiMetadataSeriesDetailPlusHandler,
  getApiOAuthStartHandler,
  getApiOAuthCallbackHandler,
  getApiOpdsApiKeyHandler,
  postApiOpdsApiKeyHandler,
  getApiOpdsApiKeySmartFiltersFilterIdHandler,
  getApiOpdsApiKeySmartFiltersHandler,
  getApiOpdsApiKeyLibrariesHandler,
  getApiOpdsApiKeyWantToReadHandler,
  getApiOpdsApiKeyCollectionsHandler,
  getApiOpdsApiKeyCollectionsCollectionIdHandler,
  getApiOpdsApiKeyReadingListHandler,
  getApiOpdsApiKeyReadingListReadingListIdHandler,
  getApiOpdsApiKeyLibrariesLibraryIdHandler,
  getApiOpdsApiKeyRecentlyAddedHandler,
  getApiOpdsApiKeyRecentlyUpdatedHandler,
  getApiOpdsApiKeyOnDeckHandler,
  getApiOpdsApiKeySeriesHandler,
  getApiOpdsApiKeySearchHandler,
  getApiOpdsApiKeySeriesSeriesIdHandler,
  getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdHandler,
  getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterIdHandler,
  getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterIdDownloadFilenameHandler,
  getApiOpdsApiKeyImageHandler,
  getApiOpdsApiKeyFaviconHandler,
  postApiPanelsSaveProgressHandler,
  getApiPanelsGetProgressHandler,
  getApiPersonHandler,
  getApiPersonSearchHandler,
  getApiPersonRolesHandler,
  postApiPersonAllHandler,
  postApiPersonUpdateHandler,
  getApiPersonCoversdbImageHandler,
  getApiPersonSeriesKnownForHandler,
  getApiPersonChaptersByRoleHandler,
  postApiPersonMergeHandler,
  postApiPersonValidAliasHandler,
  postApiPluginAuthenticateHandler,
  getApiPluginVersionHandler,
  getApiPluginAuthkeyExpiresHandler,
  getApiPluginParseHandler,
  postApiPluginParseBulkHandler,
  postApiRatingSeriesHandler,
  postApiRatingChapterHandler,
  getApiRatingOverallSeriesHandler,
  getApiRatingOverallChapterHandler,
  getApiReaderPdfHandler,
  getApiReaderImageHandler,
  getApiReaderThumbnailHandler,
  getApiReaderBookmarkImageHandler,
  getApiReaderFileDimensionsHandler,
  getApiReaderChapterInfoHandler,
  getApiReaderBookmarkInfoHandler,
  postApiReaderMarkChapterReadHandler,
  postApiReaderMarkReadHandler,
  postApiReaderMarkUnreadHandler,
  postApiReaderMarkVolumeUnreadHandler,
  postApiReaderMarkVolumeReadHandler,
  postApiReaderMarkMultipleReadHandler,
  postApiReaderMarkMultipleUnreadHandler,
  postApiReaderMarkMultipleSeriesReadHandler,
  postApiReaderMarkMultipleSeriesUnreadHandler,
  getApiReaderGetProgressHandler,
  postApiReaderProgressHandler,
  getApiReaderContinuePointHandler,
  getApiReaderHasProgressHandler,
  getApiReaderChapterBookmarksHandler,
  postApiReaderAllBookmarksHandler,
  postApiReaderRemoveBookmarksHandler,
  postApiReaderBulkRemoveBookmarksHandler,
  getApiReaderVolumeBookmarksHandler,
  getApiReaderSeriesBookmarksHandler,
  postApiReaderBookmarkHandler,
  postApiReaderUnbookmarkHandler,
  getApiReaderNextChapterHandler,
  getApiReaderPrevChapterHandler,
  getApiReaderTimeLeftHandler,
  getApiReaderTimeLeftForChapterHandler,
  getApiReaderPtocHandler,
  deleteApiReaderPtocHandler,
  postApiReaderCreatePtocHandler,
  getApiReaderPromptRereadSeriesHandler,
  getApiReaderPromptRereadVolumeHandler,
  getApiReaderPromptRereadChapterHandler,
  getApiReaderFirstProgressDateHandler,
  getApiReadingListHandler,
  deleteApiReadingListHandler,
  postApiReadingListListsHandler,
  postApiReadingListAllHandler,
  getApiReadingListListsForSeriesHandler,
  getApiReadingListListsForChapterHandler,
  getApiReadingListItemsHandler,
  postApiReadingListUpdatePositionHandler,
  postApiReadingListDeleteItemHandler,
  postApiReadingListRemoveReadHandler,
  postApiReadingListCreateHandler,
  postApiReadingListUpdateHandler,
  postApiReadingListUpdateBySeriesHandler,
  postApiReadingListUpdateByMultipleHandler,
  postApiReadingListUpdateByMultipleSeriesHandler,
  postApiReadingListUpdateByVolumeHandler,
  postApiReadingListUpdateByChapterHandler,
  getApiReadingListPeopleHandler,
  getApiReadingListAllPeopleHandler,
  getApiReadingListNextChapterHandler,
  getApiReadingListPrevChapterHandler,
  getApiReadingListNameExistsHandler,
  postApiReadingListPromoteMultipleHandler,
  postApiReadingListDeleteMultipleHandler,
  getApiReadingListInfoHandler,
  postApiReadingListExportAsCblHandler,
  postApiReadingListRegenerateCoverHandler,
  getApiReadingProfileAllHandler,
  getApiReadingProfileLibraryIdSeriesIdHandler,
  getApiReadingProfileSeriesHandler,
  postApiReadingProfileSeriesHandler,
  getApiReadingProfileLibraryHandler,
  postApiReadingProfileCreateHandler,
  postApiReadingProfilePromoteHandler,
  postApiReadingProfileUpdateParentHandler,
  postApiReadingProfileHandler,
  deleteApiReadingProfileHandler,
  postApiReadingProfileSeriesSeriesIdHandler,
  deleteApiReadingProfileSeriesSeriesIdHandler,
  postApiReadingProfileLibraryLibraryIdHandler,
  deleteApiReadingProfileLibraryLibraryIdHandler,
  postApiReadingProfileBulkHandler,
  postApiReadingProfileSetDevicesHandler,
  postApiReviewSeriesHandler,
  deleteApiReviewSeriesHandler,
  postApiReviewChapterHandler,
  deleteApiReviewChapterHandler,
  getApiReviewAllHandler,
  getApiReviewMySeriesHandler,
  getApiScrobblingScrobbleSettingsHandler,
  postApiScrobblingUpdateScrobbleSettingsHandler,
  postApiScrobblingUpdateUserScrobbleProviderHandler,
  postApiScrobblingGenerateScrobbleEventsHandler,
  postApiScrobblingGenerateScrobbleEventsAllHandler,
  getApiScrobblingTokenExpiredHandler,
  getApiScrobblingExpiredTokensHandler,
  getApiScrobblingScrobbleErrorsHandler,
  postApiScrobblingClearErrorsHandler,
  postApiScrobblingScrobbleEventsHandler,
  getApiScrobblingHoldsHandler,
  getApiScrobblingHasHoldHandler,
  getApiScrobblingLibraryAllowsScrobblingHandler,
  postApiScrobblingAddHoldHandler,
  deleteApiScrobblingRemoveHoldHandler,
  postApiScrobblingBulkRemoveEventsHandler,
  deleteApiScrobblingRemoveErrorIdHandler,
  postApiScrobblingRetryScrobbleHandler,
  getApiScrobblingNextScrobbleTimeHandler,
  getApiSearchSeriesForMangafileHandler,
  getApiSearchSeriesForChapterHandler,
  getApiSearchSearchHandler,
  getApiSearchChaptersBySeriesHandler,
  postApiSeriesV2Handler,
  getApiSeriesSeriesIdHandler,
  deleteApiSeriesSeriesIdHandler,
  postApiSeriesDeleteMultipleHandler,
  getApiSeriesVolumesHandler,
  getApiSeriesVolumeHandler,
  getApiSeriesChapterHandler,
  postApiSeriesUpdateHandler,
  postApiSeriesRecentlyAddedV2Handler,
  postApiSeriesRecentlyUpdatedSeriesHandler,
  postApiSeriesAllV2Handler,
  postApiSeriesOnDeckHandler,
  postApiSeriesRemoveFromOnDeckHandler,
  getApiSeriesCurrentlyReadingHandler,
  postApiSeriesRefreshMetadataHandler,
  postApiSeriesScanHandler,
  postApiSeriesAnalyzeHandler,
  getApiSeriesMetadataHandler,
  postApiSeriesMetadataHandler,
  getApiSeriesSeriesByCollectionHandler,
  postApiSeriesSeriesByIdsHandler,
  getApiSeriesAgeRatingHandler,
  getApiSeriesSeriesDetailHandler,
  getApiSeriesRelatedHandler,
  getApiSeriesAllRelatedHandler,
  postApiSeriesUpdateRelatedHandler,
  getApiSeriesExternalSeriesDetailHandler,
  getApiSeriesNextExpectedHandler,
  postApiSeriesMatchHandler,
  postApiSeriesUpdateMatchHandler,
  postApiSeriesDontMatchHandler,
  getApiSeriesMatchInfoHandler,
  getApiSeriesSeriesWithAnnotationsHandler,
  postApiServerClearCacheHandler,
  postApiServerCleanupWantToReadHandler,
  postApiServerCleanupHandler,
  postApiServerBackupDbHandler,
  postApiServerAnalyzeFilesHandler,
  getApiServerServerInfoSlimHandler,
  postApiServerConvertMediaHandler,
  getApiServerLogsHandler,
  postApiServerDebugExportHandler,
  getApiServerDebugExportExportIdHandler,
  getApiServerCheckForUpdatesHandler,
  getApiServerCheckUpdateHandler,
  getApiServerCheckOutOfDateHandler,
  getApiServerChangelogHandler,
  getApiServerJobsHandler,
  getApiServerActivityHandler,
  getApiServerMediaErrorsHandler,
  postApiServerMediaErrorsDismissHandler,
  postApiServerMediaErrorsUndismissHandler,
  getApiServerMediaErrorsForSeriesHandler,
  postApiServerClearMediaAlertsHandler,
  postApiServerBustKavitaplusCacheHandler,
  postApiServerSyncThemesHandler,
  getApiServerIsTaskRunningHandler,
  getApiSettingsBaseUrlHandler,
  getApiSettingsHandler,
  postApiSettingsHandler,
  postApiSettingsResetHandler,
  postApiSettingsResetIpAddressesHandler,
  postApiSettingsResetBaseUrlHandler,
  getApiSettingsIsEmailSetupHandler,
  getApiSettingsTaskFrequenciesHandler,
  getApiSettingsLibraryTypesHandler,
  getApiSettingsLogLevelsHandler,
  getApiSettingsOpdsEnabledHandler,
  getApiSettingsKoboEnabledHandler,
  getApiSettingsKepubifySupportedHandler,
  postApiSettingsKepubifyHandler,
  getApiSettingsIsValidCronHandler,
  postApiSettingsTestEmailUrlHandler,
  getApiSettingsMetadataSettingsHandler,
  postApiSettingsMetadataSettingsHandler,
  postApiSettingsRunMetadataMappingsHandler,
  postApiSettingsImportFieldMappingsHandler,
  getApiSettingsOidcHandler,
  postApiSettingsResetExternalIdsHandler,
  postApiSettingsIsValidAuthorityHandler,
  getApiStatsServerStatsHandler,
  getApiStatsServerCountPublicationStatusHandler,
  getApiStatsServerCountMangaFormatHandler,
  getApiStatsPopularDecadesHandler,
  getApiStatsPopularLibrariesHandler,
  getApiStatsPopularSeriesHandler,
  getApiStatsPopularReadingListHandler,
  getApiStatsPopularGenresHandler,
  getApiStatsPopularTagsHandler,
  getApiStatsPopularPeopleHandler,
  getApiStatsMostActiveUsersHandler,
  getApiStatsServerFileBreakdownHandler,
  getApiStatsServerFileExtensionHandler,
  getApiStatsReadingCountsHandler,
  getApiStatsDayBreakdownHandler,
  getApiStatsPagesPerYearHandler,
  getApiStatsWordsPerYearHandler,
  getApiStatsFilesAddedOverTimeHandler,
  getApiStatsDeviceClientTypeHandler,
  getApiStatsDeviceDeviceTypeHandler,
  getApiStatsReadingActivityHandler,
  getApiStatsReadingPaceHandler,
  getApiStatsGenreBreakdownHandler,
  getApiStatsTagBreakdownHandler,
  getApiStatsPageSpreadHandler,
  getApiStatsWordSpreadHandler,
  getApiStatsFavoriteAuthorsHandler,
  getApiStatsAvgTimeByHourHandler,
  getApiStatsReadsByMonthHandler,
  getApiStatsTotalReadsHandler,
  getApiStatsUserStatsHandler,
  getApiStatsUserReadHandler,
  getApiStatsReadingHistoryHandler,
  getApiStatsReadingHistorySeriesSeriesIdHandler,
  getApiStreamDashboardHandler,
  getApiStreamSidenavHandler,
  getApiStreamExternalSourcesHandler,
  postApiStreamCreateExternalSourceHandler,
  postApiStreamUpdateExternalSourceHandler,
  postApiStreamExternalSourceExistsHandler,
  deleteApiStreamDeleteExternalSourceHandler,
  postApiStreamAddDashboardStreamHandler,
  postApiStreamUpdateDashboardStreamHandler,
  postApiStreamUpdateDashboardPositionHandler,
  postApiStreamAddSidenavStreamHandler,
  postApiStreamAddSidenavStreamFromExternalSourceHandler,
  postApiStreamUpdateSidenavStreamHandler,
  postApiStreamUpdateSidenavPositionHandler,
  postApiStreamBulkSidenavStreamVisibilityHandler,
  deleteApiStreamSmartFilterSideNavStreamHandler,
  deleteApiStreamSmartFilterDashboardStreamHandler,
  getApiTachiyomiLatestChapterHandler,
  postApiTachiyomiMarkChapterUntilAsReadHandler,
  getApiThemeHandler,
  deleteApiThemeHandler,
  postApiThemeUpdateDefaultHandler,
  getApiThemeDownloadContentHandler,
  getApiThemeBrowseHandler,
  postApiThemeDownloadThemeHandler,
  postApiThemeUploadThemeHandler,
  postApiUploadUploadByUrlHandler,
  postApiUploadUploadChapterCoverHandler,
  postApiUploadUploadVolumeCoverHandler,
  postApiUploadUploadSeriesCoverHandler,
  postApiUploadUploadByFileHandler,
  postApiUploadSeriesHandler,
  postApiUploadCollectionHandler,
  postApiUploadReadingListHandler,
  postApiUploadChapterHandler,
  postApiUploadVolumeHandler,
  postApiUploadLibraryHandler,
  postApiUploadPersonHandler,
  postApiUploadUserHandler,
  deleteApiUsersDeleteUserHandler,
  getApiUsersHandler,
  getApiUsersProfileInfoHandler,
  getApiUsersHasProfileSharedHandler,
  getApiUsersHasReadingProgressHandler,
  getApiUsersHasLibraryAccessHandler,
  postApiUsersUpdatePreferencesHandler,
  getApiUsersGetPreferencesHandler,
  getApiUsersKoboSyncPointsHandler,
  deleteApiUsersKoboSyncPointHandler,
  postApiUsersKoboSyncPointUndoRemoveBooksHandler,
  getApiUsersNamesHandler,
  getApiUsersTokensHandler,
  getApiVolumeHandler,
  deleteApiVolumeHandler,
  postApiVolumeUpdateHandler,
  postApiVolumeMultipleHandler,
  postApiWantToReadV2Handler,
  getApiWantToReadHandler,
  postApiWantToReadAddSeriesHandler,
  postApiWantToReadRemoveSeriesHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/Account/oidc-authenticated',
    getApiAccountOidcAuthenticatedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Account/clear-oidc-link',
    postApiAccountClearOidcLinkHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Account',
    getApiAccountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Account/reset-password',
    postApiAccountResetPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Account/register',
    postApiAccountRegisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Account/login',
    postApiAccountLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Account/refresh-account',
    getApiAccountRefreshAccountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Account/refresh-token',
    postApiAccountRefreshTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Account/roles',
    getApiAccountRolesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Account/update/username',
    postApiAccountUpdateUsernameHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Account/update/email',
    postApiAccountUpdateEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Account/update/age-restriction',
    postApiAccountUpdateAgeRestrictionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Account/update',
    postApiAccountUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Account/invite-url',
    getApiAccountInviteUrlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Account/invite',
    postApiAccountInviteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Account/confirm-email',
    postApiAccountConfirmEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Account/confirm-email-update',
    postApiAccountConfirmEmailUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Account/confirm-password-reset',
    postApiAccountConfirmPasswordResetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Account/forgot-password',
    postApiAccountForgotPasswordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Account/email-confirmed',
    getApiAccountEmailConfirmedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Account/confirm-migration-email',
    postApiAccountConfirmMigrationEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Account/resend-confirmation-email',
    postApiAccountResendConfirmationEmailHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Account/opds-url',
    getApiAccountOpdsUrlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Account/is-email-valid',
    getApiAccountIsEmailValidHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Account/auth-keys',
    getApiAccountAuthKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Account/rotate-auth-key',
    postApiAccountRotateAuthKeyHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Account/create-auth-key',
    postApiAccountCreateAuthKeyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Account/auth-key',
    deleteApiAccountAuthKeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Activity/current',
    getApiActivityCurrentHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Admin/exists',
    getApiAdminExistsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Annotation/all-filtered',
    postApiAnnotationAllFilteredHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Annotation/all',
    getApiAnnotationAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Annotation/all-for-series',
    getApiAnnotationAllForSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Annotation/:annotationId',
    getApiAnnotationAnnotationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Annotation/create',
    postApiAnnotationCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Annotation/update',
    postApiAnnotationUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Annotation/like',
    postApiAnnotationLikeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Annotation/unlike',
    postApiAnnotationUnlikeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Annotation',
    deleteApiAnnotationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Annotation/bulk-delete',
    postApiAnnotationBulkDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Annotation/export-filter',
    postApiAnnotationExportFilterHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Annotation/export',
    postApiAnnotationExportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Book/:chapterId/book-info',
    getApiBookChapterIdBookInfoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Book/:chapterId/book-resources',
    getApiBookChapterIdBookResourcesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Book/:chapterId/chapters',
    getApiBookChapterIdChaptersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Book/:chapterId/book-page',
    getApiBookChapterIdBookPageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Cbl/sync',
    postApiCblSyncHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Cbl/file-import',
    postApiCblFileImportHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Cbl/upload-cbl-file',
    postApiCblUploadCblFileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Cbl/repo-import',
    postApiCblRepoImportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Cbl/re-validate',
    postApiCblReValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Cbl/finalize-import',
    postApiCblFinalizeImportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Cbl/remap-rules',
    getApiCblRemapRulesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Cbl/remap-rules',
    postApiCblRemapRulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Cbl/remap-rules/all',
    getApiCblRemapRulesAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Cbl/remap-rules/:id/promote',
    postApiCblRemapRulesIdPromoteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Cbl/remap-rules/:id/demote',
    postApiCblRemapRulesIdDemoteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Cbl/remap-rules/:id',
    postApiCblRemapRulesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Cbl/remap-rules/:id',
    deleteApiCblRemapRulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Cbl/browse',
    getApiCblBrowseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Chapter',
    getApiChapterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Chapter',
    deleteApiChapterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Chapter/restore-info',
    getApiChapterRestoreInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Chapter/delete-multiple',
    postApiChapterDeleteMultipleHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Chapter/update',
    postApiChapterUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Chapter/chapter-detail-plus',
    getApiChapterChapterDetailPlusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Collection',
    getApiCollectionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Collection',
    deleteApiCollectionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Collection/single',
    getApiCollectionSingleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Collection/all-series',
    getApiCollectionAllSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Collection/name-exists',
    getApiCollectionNameExistsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Collection/update',
    postApiCollectionUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Collection/promote-multiple',
    postApiCollectionPromoteMultipleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Collection/delete-multiple',
    postApiCollectionDeleteMultipleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Collection/update-for-series',
    postApiCollectionUpdateForSeriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Collection/update-series',
    postApiCollectionUpdateSeriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Collection/mal-stacks',
    getApiCollectionMalStacksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Collection/import-stack',
    postApiCollectionImportStackHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ColorScape/series',
    getApiColorScapeSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ColorScape/volume',
    getApiColorScapeVolumeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ColorScape/chapter',
    getApiColorScapeChapterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ColorScape/person',
    getApiColorScapePersonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ColorScape/reading-list',
    getApiColorScapeReadingListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ColorScape/collection',
    getApiColorScapeCollectionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Device/create',
    postApiDeviceCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Device/update',
    postApiDeviceUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Device',
    getApiDeviceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Device',
    deleteApiDeviceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Device/send-to',
    postApiDeviceSendToHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Device/send-series-to',
    postApiDeviceSendSeriesToHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Device/client/devices',
    getApiDeviceClientDevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Device/client/all-devices',
    getApiDeviceClientAllDevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Device/client/device',
    deleteApiDeviceClientDeviceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Device/client/update-name',
    postApiDeviceClientUpdateNameHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Download/volume-size',
    getApiDownloadVolumeSizeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Download/bulk-volume-size',
    postApiDownloadBulkVolumeSizeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Download/chapter-size',
    getApiDownloadChapterSizeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Download/bulk-chapter-size',
    postApiDownloadBulkChapterSizeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Download/series-size',
    getApiDownloadSeriesSizeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Download/readinglist-size',
    getApiDownloadReadinglistSizeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Download/bulk-readinglist-size',
    postApiDownloadBulkReadinglistSizeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Download/bulk-series-size',
    postApiDownloadBulkSeriesSizeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Download/volume',
    getApiDownloadVolumeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Download/chapter',
    getApiDownloadChapterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Download/series',
    getApiDownloadSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Download/bookmarks',
    postApiDownloadBookmarksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Email/all',
    getApiEmailAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Filter/update/series',
    postApiFilterUpdateSeriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Filter/update/reading-list',
    postApiFilterUpdateReadingListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Filter/update/person',
    postApiFilterUpdatePersonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Filter/update/annotation',
    postApiFilterUpdateAnnotationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Filter',
    getApiFilterHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Filter',
    deleteApiFilterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Filter/encode/series',
    postApiFilterEncodeSeriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Filter/encode/reading-list',
    postApiFilterEncodeReadingListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Filter/encode/person',
    postApiFilterEncodePersonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Filter/encode/annotation',
    postApiFilterEncodeAnnotationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Filter/decode',
    postApiFilterDecodeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Filter/rename',
    postApiFilterRenameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Font/all',
    getApiFontAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Font',
    getApiFontHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Font',
    deleteApiFontHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Font/upload',
    postApiFontUploadHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Font/upload-by-url',
    postApiFontUploadByUrlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Health',
    getApiHealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Image/chapter-cover',
    getApiImageChapterCoverHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Image/library-cover',
    getApiImageLibraryCoverHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Image/volume-cover',
    getApiImageVolumeCoverHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Image/series-cover',
    getApiImageSeriesCoverHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Image/collection-cover',
    getApiImageCollectionCoverHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Image/readinglist-cover',
    getApiImageReadinglistCoverHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Image/bookmark',
    getApiImageBookmarkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Image/web-link',
    getApiImageWebLinkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Image/publisher',
    getApiImagePublisherHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Image/person-cover',
    getApiImagePersonCoverHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Image/user-cover',
    getApiImageUserCoverHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Image/cover-upload',
    getApiImageCoverUploadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Image/external/series',
    getApiImageExternalSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Image/external/volume',
    getApiImageExternalVolumeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Image/external/chapter',
    getApiImageExternalChapterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/kavita-plus-audit/entries',
    postApiKavitaPlusAuditEntriesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/kavita-plus-audit/entries/series/:seriesId',
    getApiKavitaPlusAuditEntriesSeriesSeriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/kavita-plus-audit/stats',
    getApiKavitaPlusAuditStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/kavita-plus-audit/my-stats',
    getApiKavitaPlusAuditMyStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/kavita-plus-audit/my-activity',
    postApiKavitaPlusAuditMyActivityHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/kavita-plus-audit/failed-scrobble-events',
    getApiKavitaPlusAuditFailedScrobbleEventsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v3/content/:bookId/annotations',
    getApiV3ContentBookIdAnnotationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v3/content/:bookId/annotations',
    patchApiV3ContentBookIdAnnotationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v3/content/checkforchanges',
    postApiV3ContentCheckforchangesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Koreader/:apiKey/users/auth',
    getApiKoreaderApiKeyUsersAuthHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/Koreader/:apiKey/syncs/progress',
    putApiKoreaderApiKeySyncsProgressHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Koreader/:apiKey/syncs/progress/:ebookHash',
    getApiKoreaderApiKeySyncsProgressEbookHashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Library/create',
    postApiLibraryCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Library/list',
    getApiLibraryListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Library/has-files-at-root',
    postApiLibraryHasFilesAtRootHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Library',
    getApiLibraryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Library/libraries',
    getApiLibraryLibrariesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Library/user-libraries',
    getApiLibraryUserLibrariesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Library/jump-bar',
    getApiLibraryJumpBarHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Library/grant-access',
    postApiLibraryGrantAccessHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Library/scan',
    postApiLibraryScanHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Library/folder-watch/retry',
    postApiLibraryFolderWatchRetryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Library/watch-status',
    getApiLibraryWatchStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Library/scan-multiple',
    postApiLibraryScanMultipleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Library/scan-all',
    postApiLibraryScanAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Library/refresh-metadata',
    postApiLibraryRefreshMetadataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Library/refresh-metadata-multiple',
    postApiLibraryRefreshMetadataMultipleHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Library/copy-settings-from',
    postApiLibraryCopySettingsFromHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Library/scan-folder',
    postApiLibraryScanFolderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Library/delete',
    deleteApiLibraryDeleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Library/delete-multiple',
    deleteApiLibraryDeleteMultipleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Library/name-exists',
    getApiLibraryNameExistsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Library/update',
    postApiLibraryUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Library/metadata-providers',
    getApiLibraryMetadataProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Library/metadata-enabled-libraries',
    getApiLibraryMetadataEnabledLibrariesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Library/scrobble-enabled-libraries',
    getApiLibraryScrobbleEnabledLibrariesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Library/type',
    getApiLibraryTypeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/License/valid-license',
    getApiLicenseValidLicenseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/License/has-license',
    getApiLicenseHasLicenseHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/License/info',
    getApiLicenseInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/License',
    postApiLicenseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/License',
    deleteApiLicenseHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/License/reset',
    postApiLicenseResetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/License/resend-license',
    postApiLicenseResendLicenseHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/License/provider-health',
    getApiLicenseProviderHealthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/License/stats',
    getApiLicenseStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/License/cancel',
    deleteApiLicenseCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/License/products',
    getApiLicenseProductsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/License/renew',
    postApiLicenseRenewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/License/change-email',
    postApiLicenseChangeEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Locale',
    getApiLocaleHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Manage/series-metadata',
    postApiManageSeriesMetadataHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Manage/matched-series-counts',
    getApiManageMatchedSeriesCountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Metadata/genres',
    getApiMetadataGenresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Metadata/genres-with-counts',
    postApiMetadataGenresWithCountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Metadata/people-by-role',
    getApiMetadataPeopleByRoleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Metadata/people',
    getApiMetadataPeopleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Metadata/tags',
    getApiMetadataTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Metadata/readinglist-tags',
    getApiMetadataReadinglistTagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Metadata/tags-with-counts',
    postApiMetadataTagsWithCountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Metadata/age-ratings',
    getApiMetadataAgeRatingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Metadata/publication-status',
    getApiMetadataPublicationStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Metadata/languages',
    getApiMetadataLanguagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Metadata/all-languages',
    getApiMetadataAllLanguagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Metadata/all-bcp47-languages',
    getApiMetadataAllBcp47LanguagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Metadata/language-title',
    getApiMetadataLanguageTitleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Metadata/series-detail-plus',
    getApiMetadataSeriesDetailPlusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/OAuth/start',
    getApiOAuthStartHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/OAuth/callback',
    getApiOAuthCallbackHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Opds/:apiKey',
    getApiOpdsApiKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Opds/:apiKey',
    postApiOpdsApiKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Opds/:apiKey/smart-filters/:filterId',
    getApiOpdsApiKeySmartFiltersFilterIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Opds/:apiKey/smart-filters',
    getApiOpdsApiKeySmartFiltersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Opds/:apiKey/libraries',
    getApiOpdsApiKeyLibrariesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Opds/:apiKey/want-to-read',
    getApiOpdsApiKeyWantToReadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Opds/:apiKey/collections',
    getApiOpdsApiKeyCollectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Opds/:apiKey/collections/:collectionId',
    getApiOpdsApiKeyCollectionsCollectionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Opds/:apiKey/reading-list',
    getApiOpdsApiKeyReadingListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Opds/:apiKey/reading-list/:readingListId',
    getApiOpdsApiKeyReadingListReadingListIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Opds/:apiKey/libraries/:libraryId',
    getApiOpdsApiKeyLibrariesLibraryIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Opds/:apiKey/recently-added',
    getApiOpdsApiKeyRecentlyAddedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Opds/:apiKey/recently-updated',
    getApiOpdsApiKeyRecentlyUpdatedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Opds/:apiKey/on-deck',
    getApiOpdsApiKeyOnDeckHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Opds/:apiKey/series',
    getApiOpdsApiKeySeriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Opds/:apiKey/search',
    getApiOpdsApiKeySearchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Opds/:apiKey/series/:seriesId',
    getApiOpdsApiKeySeriesSeriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Opds/:apiKey/series/:seriesId/volume/:volumeId',
    getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Opds/:apiKey/series/:seriesId/volume/:volumeId/chapter/:chapterId',
    getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Opds/:apiKey/series/:seriesId/volume/:volumeId/chapter/:chapterId/download/:filename',
    getApiOpdsApiKeySeriesSeriesIdVolumeVolumeIdChapterChapterIdDownloadFilenameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/Opds/:apiKey/image',
    getApiOpdsApiKeyImageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Opds/:apiKey/favicon',
    getApiOpdsApiKeyFaviconHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Panels/save-progress',
    postApiPanelsSaveProgressHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Panels/get-progress',
    getApiPanelsGetProgressHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Person',
    getApiPersonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Person/search',
    getApiPersonSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Person/roles',
    getApiPersonRolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Person/all',
    postApiPersonAllHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Person/update',
    postApiPersonUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Person/coversdb-image',
    getApiPersonCoversdbImageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Person/series-known-for',
    getApiPersonSeriesKnownForHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Person/chapters-by-role',
    getApiPersonChaptersByRoleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Person/merge',
    postApiPersonMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Person/valid-alias',
    postApiPersonValidAliasHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Plugin/authenticate',
    postApiPluginAuthenticateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Plugin/version',
    getApiPluginVersionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Plugin/authkey-expires',
    getApiPluginAuthkeyExpiresHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Plugin/parse',
    getApiPluginParseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Plugin/parse-bulk',
    postApiPluginParseBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Rating/series',
    postApiRatingSeriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Rating/chapter',
    postApiRatingChapterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Rating/overall-series',
    getApiRatingOverallSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Rating/overall-chapter',
    getApiRatingOverallChapterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reader/pdf',
    getApiReaderPdfHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reader/image',
    getApiReaderImageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reader/thumbnail',
    getApiReaderThumbnailHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reader/bookmark-image',
    getApiReaderBookmarkImageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reader/file-dimensions',
    getApiReaderFileDimensionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reader/chapter-info',
    getApiReaderChapterInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reader/bookmark-info',
    getApiReaderBookmarkInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Reader/mark-chapter-read',
    postApiReaderMarkChapterReadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Reader/mark-read',
    postApiReaderMarkReadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Reader/mark-unread',
    postApiReaderMarkUnreadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Reader/mark-volume-unread',
    postApiReaderMarkVolumeUnreadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Reader/mark-volume-read',
    postApiReaderMarkVolumeReadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Reader/mark-multiple-read',
    postApiReaderMarkMultipleReadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Reader/mark-multiple-unread',
    postApiReaderMarkMultipleUnreadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Reader/mark-multiple-series-read',
    postApiReaderMarkMultipleSeriesReadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Reader/mark-multiple-series-unread',
    postApiReaderMarkMultipleSeriesUnreadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reader/get-progress',
    getApiReaderGetProgressHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Reader/progress',
    postApiReaderProgressHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reader/continue-point',
    getApiReaderContinuePointHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reader/has-progress',
    getApiReaderHasProgressHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reader/chapter-bookmarks',
    getApiReaderChapterBookmarksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Reader/all-bookmarks',
    postApiReaderAllBookmarksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Reader/remove-bookmarks',
    postApiReaderRemoveBookmarksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Reader/bulk-remove-bookmarks',
    postApiReaderBulkRemoveBookmarksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reader/volume-bookmarks',
    getApiReaderVolumeBookmarksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reader/series-bookmarks',
    getApiReaderSeriesBookmarksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Reader/bookmark',
    postApiReaderBookmarkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Reader/unbookmark',
    postApiReaderUnbookmarkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reader/next-chapter',
    getApiReaderNextChapterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reader/prev-chapter',
    getApiReaderPrevChapterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reader/time-left',
    getApiReaderTimeLeftHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reader/time-left-for-chapter',
    getApiReaderTimeLeftForChapterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reader/ptoc',
    getApiReaderPtocHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Reader/ptoc',
    deleteApiReaderPtocHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Reader/create-ptoc',
    postApiReaderCreatePtocHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reader/prompt-reread/series',
    getApiReaderPromptRereadSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reader/prompt-reread/volume',
    getApiReaderPromptRereadVolumeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reader/prompt-reread/chapter',
    getApiReaderPromptRereadChapterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Reader/first-progress-date',
    getApiReaderFirstProgressDateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ReadingList',
    getApiReadingListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/ReadingList',
    deleteApiReadingListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ReadingList/lists',
    postApiReadingListListsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ReadingList/all',
    postApiReadingListAllHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ReadingList/lists-for-series',
    getApiReadingListListsForSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ReadingList/lists-for-chapter',
    getApiReadingListListsForChapterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ReadingList/items',
    getApiReadingListItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ReadingList/update-position',
    postApiReadingListUpdatePositionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ReadingList/delete-item',
    postApiReadingListDeleteItemHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ReadingList/remove-read',
    postApiReadingListRemoveReadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ReadingList/create',
    postApiReadingListCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ReadingList/update',
    postApiReadingListUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ReadingList/update-by-series',
    postApiReadingListUpdateBySeriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ReadingList/update-by-multiple',
    postApiReadingListUpdateByMultipleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ReadingList/update-by-multiple-series',
    postApiReadingListUpdateByMultipleSeriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ReadingList/update-by-volume',
    postApiReadingListUpdateByVolumeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ReadingList/update-by-chapter',
    postApiReadingListUpdateByChapterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ReadingList/people',
    getApiReadingListPeopleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ReadingList/all-people',
    getApiReadingListAllPeopleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ReadingList/next-chapter',
    getApiReadingListNextChapterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ReadingList/prev-chapter',
    getApiReadingListPrevChapterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ReadingList/name-exists',
    getApiReadingListNameExistsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ReadingList/promote-multiple',
    postApiReadingListPromoteMultipleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ReadingList/delete-multiple',
    postApiReadingListDeleteMultipleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ReadingList/info',
    getApiReadingListInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ReadingList/export-as-cbl',
    postApiReadingListExportAsCblHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ReadingList/regenerate-cover',
    postApiReadingListRegenerateCoverHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/reading-profile/all',
    getApiReadingProfileAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/reading-profile/:libraryId/:seriesId',
    getApiReadingProfileLibraryIdSeriesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/reading-profile/series',
    getApiReadingProfileSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/reading-profile/series',
    postApiReadingProfileSeriesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/reading-profile/library',
    getApiReadingProfileLibraryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/reading-profile/create',
    postApiReadingProfileCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/reading-profile/promote',
    postApiReadingProfilePromoteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/reading-profile/update-parent',
    postApiReadingProfileUpdateParentHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/reading-profile',
    postApiReadingProfileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/reading-profile',
    deleteApiReadingProfileHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/reading-profile/series/:seriesId',
    postApiReadingProfileSeriesSeriesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/reading-profile/series/:seriesId',
    deleteApiReadingProfileSeriesSeriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/reading-profile/library/:libraryId',
    postApiReadingProfileLibraryLibraryIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/reading-profile/library/:libraryId',
    deleteApiReadingProfileLibraryLibraryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/reading-profile/bulk',
    postApiReadingProfileBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/reading-profile/set-devices',
    postApiReadingProfileSetDevicesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Review/series',
    postApiReviewSeriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Review/series',
    deleteApiReviewSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Review/chapter',
    postApiReviewChapterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Review/chapter',
    deleteApiReviewChapterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Review/all',
    getApiReviewAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Review/my-series',
    getApiReviewMySeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Scrobbling/scrobble-settings',
    getApiScrobblingScrobbleSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Scrobbling/update-scrobble-settings',
    postApiScrobblingUpdateScrobbleSettingsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Scrobbling/update-user-scrobble-provider',
    postApiScrobblingUpdateUserScrobbleProviderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Scrobbling/generate-scrobble-events',
    postApiScrobblingGenerateScrobbleEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Scrobbling/generate-scrobble-events-all',
    postApiScrobblingGenerateScrobbleEventsAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Scrobbling/token-expired',
    getApiScrobblingTokenExpiredHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Scrobbling/expired-tokens',
    getApiScrobblingExpiredTokensHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Scrobbling/scrobble-errors',
    getApiScrobblingScrobbleErrorsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Scrobbling/clear-errors',
    postApiScrobblingClearErrorsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Scrobbling/scrobble-events',
    postApiScrobblingScrobbleEventsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Scrobbling/holds',
    getApiScrobblingHoldsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Scrobbling/has-hold',
    getApiScrobblingHasHoldHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Scrobbling/library-allows-scrobbling',
    getApiScrobblingLibraryAllowsScrobblingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Scrobbling/add-hold',
    postApiScrobblingAddHoldHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Scrobbling/remove-hold',
    deleteApiScrobblingRemoveHoldHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Scrobbling/bulk-remove-events',
    postApiScrobblingBulkRemoveEventsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Scrobbling/remove-error/:id',
    deleteApiScrobblingRemoveErrorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Scrobbling/retry-scrobble',
    postApiScrobblingRetryScrobbleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Scrobbling/next-scrobble-time',
    getApiScrobblingNextScrobbleTimeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Search/series-for-mangafile',
    getApiSearchSeriesForMangafileHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Search/series-for-chapter',
    getApiSearchSeriesForChapterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Search/search',
    getApiSearchSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Search/chapters-by-series',
    getApiSearchChaptersBySeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Series/v2',
    postApiSeriesV2Handler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Series/:seriesId',
    getApiSeriesSeriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Series/:seriesId',
    deleteApiSeriesSeriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Series/delete-multiple',
    postApiSeriesDeleteMultipleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Series/volumes',
    getApiSeriesVolumesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Series/volume',
    getApiSeriesVolumeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Series/chapter',
    getApiSeriesChapterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Series/update',
    postApiSeriesUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Series/recently-added-v2',
    postApiSeriesRecentlyAddedV2Handler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Series/recently-updated-series',
    postApiSeriesRecentlyUpdatedSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Series/all-v2',
    postApiSeriesAllV2Handler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Series/on-deck',
    postApiSeriesOnDeckHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Series/remove-from-on-deck',
    postApiSeriesRemoveFromOnDeckHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Series/currently-reading',
    getApiSeriesCurrentlyReadingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Series/refresh-metadata',
    postApiSeriesRefreshMetadataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Series/scan',
    postApiSeriesScanHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Series/analyze',
    postApiSeriesAnalyzeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Series/metadata',
    getApiSeriesMetadataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Series/metadata',
    postApiSeriesMetadataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Series/series-by-collection',
    getApiSeriesSeriesByCollectionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Series/series-by-ids',
    postApiSeriesSeriesByIdsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Series/age-rating',
    getApiSeriesAgeRatingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Series/series-detail',
    getApiSeriesSeriesDetailHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Series/related',
    getApiSeriesRelatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Series/all-related',
    getApiSeriesAllRelatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Series/update-related',
    postApiSeriesUpdateRelatedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Series/external-series-detail',
    getApiSeriesExternalSeriesDetailHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Series/next-expected',
    getApiSeriesNextExpectedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Series/match',
    postApiSeriesMatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Series/update-match',
    postApiSeriesUpdateMatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Series/dont-match',
    postApiSeriesDontMatchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Series/match-info',
    getApiSeriesMatchInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Series/series-with-annotations',
    getApiSeriesSeriesWithAnnotationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Server/clear-cache',
    postApiServerClearCacheHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Server/cleanup-want-to-read',
    postApiServerCleanupWantToReadHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Server/cleanup',
    postApiServerCleanupHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Server/backup-db',
    postApiServerBackupDbHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Server/analyze-files',
    postApiServerAnalyzeFilesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Server/server-info-slim',
    getApiServerServerInfoSlimHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Server/convert-media',
    postApiServerConvertMediaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Server/logs',
    getApiServerLogsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Server/debug-export',
    postApiServerDebugExportHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Server/debug-export/:exportId',
    getApiServerDebugExportExportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Server/check-for-updates',
    getApiServerCheckForUpdatesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Server/check-update',
    getApiServerCheckUpdateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Server/check-out-of-date',
    getApiServerCheckOutOfDateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Server/changelog',
    getApiServerChangelogHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Server/jobs',
    getApiServerJobsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Server/activity',
    getApiServerActivityHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Server/media-errors',
    getApiServerMediaErrorsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Server/media-errors/dismiss',
    postApiServerMediaErrorsDismissHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Server/media-errors/undismiss',
    postApiServerMediaErrorsUndismissHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Server/media-errors-for-series',
    getApiServerMediaErrorsForSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Server/clear-media-alerts',
    postApiServerClearMediaAlertsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Server/bust-kavitaplus-cache',
    postApiServerBustKavitaplusCacheHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Server/sync-themes',
    postApiServerSyncThemesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Server/is-task-running',
    getApiServerIsTaskRunningHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Settings/base-url',
    getApiSettingsBaseUrlHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Settings',
    getApiSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Settings',
    postApiSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Settings/reset',
    postApiSettingsResetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Settings/reset-ip-addresses',
    postApiSettingsResetIpAddressesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Settings/reset-base-url',
    postApiSettingsResetBaseUrlHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Settings/is-email-setup',
    getApiSettingsIsEmailSetupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Settings/task-frequencies',
    getApiSettingsTaskFrequenciesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Settings/library-types',
    getApiSettingsLibraryTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Settings/log-levels',
    getApiSettingsLogLevelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Settings/opds-enabled',
    getApiSettingsOpdsEnabledHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Settings/kobo-enabled',
    getApiSettingsKoboEnabledHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Settings/kepubify-supported',
    getApiSettingsKepubifySupportedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Settings/kepubify',
    postApiSettingsKepubifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Settings/is-valid-cron',
    getApiSettingsIsValidCronHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Settings/test-email-url',
    postApiSettingsTestEmailUrlHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Settings/metadata-settings',
    getApiSettingsMetadataSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Settings/metadata-settings',
    postApiSettingsMetadataSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Settings/run-metadata-mappings',
    postApiSettingsRunMetadataMappingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Settings/import-field-mappings',
    postApiSettingsImportFieldMappingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Settings/oidc',
    getApiSettingsOidcHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Settings/reset-external-ids',
    postApiSettingsResetExternalIdsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Settings/is-valid-authority',
    postApiSettingsIsValidAuthorityHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/server/stats',
    getApiStatsServerStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/server/count/publication-status',
    getApiStatsServerCountPublicationStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/server/count/manga-format',
    getApiStatsServerCountMangaFormatHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/popular-decades',
    getApiStatsPopularDecadesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/popular-libraries',
    getApiStatsPopularLibrariesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/popular-series',
    getApiStatsPopularSeriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/popular-reading-list',
    getApiStatsPopularReadingListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/popular-genres',
    getApiStatsPopularGenresHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/popular-tags',
    getApiStatsPopularTagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/popular-people',
    getApiStatsPopularPeopleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/most-active-users',
    getApiStatsMostActiveUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/server/file-breakdown',
    getApiStatsServerFileBreakdownHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/server/file-extension',
    getApiStatsServerFileExtensionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/reading-counts',
    getApiStatsReadingCountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/day-breakdown',
    getApiStatsDayBreakdownHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/pages-per-year',
    getApiStatsPagesPerYearHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/words-per-year',
    getApiStatsWordsPerYearHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/files-added-over-time',
    getApiStatsFilesAddedOverTimeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/device/client-type',
    getApiStatsDeviceClientTypeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/device/device-type',
    getApiStatsDeviceDeviceTypeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/reading-activity',
    getApiStatsReadingActivityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/reading-pace',
    getApiStatsReadingPaceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/genre-breakdown',
    getApiStatsGenreBreakdownHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/tag-breakdown',
    getApiStatsTagBreakdownHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/page-spread',
    getApiStatsPageSpreadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/word-spread',
    getApiStatsWordSpreadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/favorite-authors',
    getApiStatsFavoriteAuthorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/avg-time-by-hour',
    getApiStatsAvgTimeByHourHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/reads-by-month',
    getApiStatsReadsByMonthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/total-reads',
    getApiStatsTotalReadsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/user-stats',
    getApiStatsUserStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/user-read',
    getApiStatsUserReadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/reading-history',
    getApiStatsReadingHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stats/reading-history/series/:seriesId',
    getApiStatsReadingHistorySeriesSeriesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stream/dashboard',
    getApiStreamDashboardHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stream/sidenav',
    getApiStreamSidenavHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Stream/external-sources',
    getApiStreamExternalSourcesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Stream/create-external-source',
    postApiStreamCreateExternalSourceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Stream/update-external-source',
    postApiStreamUpdateExternalSourceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Stream/external-source-exists',
    postApiStreamExternalSourceExistsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Stream/delete-external-source',
    deleteApiStreamDeleteExternalSourceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Stream/add-dashboard-stream',
    postApiStreamAddDashboardStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Stream/update-dashboard-stream',
    postApiStreamUpdateDashboardStreamHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Stream/update-dashboard-position',
    postApiStreamUpdateDashboardPositionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Stream/add-sidenav-stream',
    postApiStreamAddSidenavStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Stream/add-sidenav-stream-from-external-source',
    postApiStreamAddSidenavStreamFromExternalSourceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Stream/update-sidenav-stream',
    postApiStreamUpdateSidenavStreamHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Stream/update-sidenav-position',
    postApiStreamUpdateSidenavPositionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Stream/bulk-sidenav-stream-visibility',
    postApiStreamBulkSidenavStreamVisibilityHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Stream/smart-filter-side-nav-stream',
    deleteApiStreamSmartFilterSideNavStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Stream/smart-filter-dashboard-stream',
    deleteApiStreamSmartFilterDashboardStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Tachiyomi/latest-chapter',
    getApiTachiyomiLatestChapterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Tachiyomi/mark-chapter-until-as-read',
    postApiTachiyomiMarkChapterUntilAsReadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Theme',
    getApiThemeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Theme',
    deleteApiThemeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Theme/update-default',
    postApiThemeUpdateDefaultHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Theme/download-content',
    getApiThemeDownloadContentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Theme/browse',
    getApiThemeBrowseHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Theme/download-theme',
    postApiThemeDownloadThemeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Theme/upload-theme',
    postApiThemeUploadThemeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Upload/upload-by-url',
    postApiUploadUploadByUrlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Upload/upload-chapter-cover',
    postApiUploadUploadChapterCoverHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Upload/upload-volume-cover',
    postApiUploadUploadVolumeCoverHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Upload/upload-series-cover',
    postApiUploadUploadSeriesCoverHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Upload/upload-by-file',
    postApiUploadUploadByFileHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Upload/series',
    postApiUploadSeriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Upload/collection',
    postApiUploadCollectionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Upload/reading-list',
    postApiUploadReadingListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Upload/chapter',
    postApiUploadChapterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Upload/volume',
    postApiUploadVolumeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Upload/library',
    postApiUploadLibraryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Upload/person',
    postApiUploadPersonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Upload/user',
    postApiUploadUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Users/delete-user',
    deleteApiUsersDeleteUserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Users',
    getApiUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Users/profile-info',
    getApiUsersProfileInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Users/has-profile-shared',
    getApiUsersHasProfileSharedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Users/has-reading-progress',
    getApiUsersHasReadingProgressHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Users/has-library-access',
    getApiUsersHasLibraryAccessHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Users/update-preferences',
    postApiUsersUpdatePreferencesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Users/get-preferences',
    getApiUsersGetPreferencesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Users/kobo-sync-points',
    getApiUsersKoboSyncPointsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Users/kobo-sync-point',
    deleteApiUsersKoboSyncPointHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Users/kobo-sync-point/undo-remove-books',
    postApiUsersKoboSyncPointUndoRemoveBooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Users/names',
    getApiUsersNamesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Users/tokens',
    getApiUsersTokensHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Volume',
    getApiVolumeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/Volume',
    deleteApiVolumeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Volume/update',
    postApiVolumeUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/Volume/multiple',
    postApiVolumeMultipleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/want-to-read/v2',
    postApiWantToReadV2Handler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/want-to-read',
    getApiWantToReadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/want-to-read/add-series',
    postApiWantToReadAddSeriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/want-to-read/remove-series',
    postApiWantToReadRemoveSeriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
