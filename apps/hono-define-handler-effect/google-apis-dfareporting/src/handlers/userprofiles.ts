import { Hono } from 'hono'
import {
  getUserprofilesHandler,
  getUserprofilesProfileIdHandler,
  getUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountIdHandler,
  getUserprofilesProfileIdAccountPermissionGroupsHandler,
  getUserprofilesProfileIdAccountPermissionGroupsIdHandler,
  getUserprofilesProfileIdAccountPermissionsHandler,
  getUserprofilesProfileIdAccountPermissionsIdHandler,
  getUserprofilesProfileIdAccountUserProfilesHandler,
  putUserprofilesProfileIdAccountUserProfilesHandler,
  postUserprofilesProfileIdAccountUserProfilesHandler,
  patchUserprofilesProfileIdAccountUserProfilesHandler,
  getUserprofilesProfileIdAccountUserProfilesIdHandler,
  getUserprofilesProfileIdAccountsHandler,
  putUserprofilesProfileIdAccountsHandler,
  patchUserprofilesProfileIdAccountsHandler,
  getUserprofilesProfileIdAccountsIdHandler,
  getUserprofilesProfileIdAdsHandler,
  putUserprofilesProfileIdAdsHandler,
  postUserprofilesProfileIdAdsHandler,
  patchUserprofilesProfileIdAdsHandler,
  getUserprofilesProfileIdAdsIdHandler,
  getUserprofilesProfileIdAdvertiserGroupsHandler,
  putUserprofilesProfileIdAdvertiserGroupsHandler,
  postUserprofilesProfileIdAdvertiserGroupsHandler,
  patchUserprofilesProfileIdAdvertiserGroupsHandler,
  getUserprofilesProfileIdAdvertiserGroupsIdHandler,
  deleteUserprofilesProfileIdAdvertiserGroupsIdHandler,
  getUserprofilesProfileIdAdvertiserLandingPagesHandler,
  putUserprofilesProfileIdAdvertiserLandingPagesHandler,
  postUserprofilesProfileIdAdvertiserLandingPagesHandler,
  patchUserprofilesProfileIdAdvertiserLandingPagesHandler,
  getUserprofilesProfileIdAdvertiserLandingPagesIdHandler,
  getUserprofilesProfileIdAdvertisersHandler,
  putUserprofilesProfileIdAdvertisersHandler,
  postUserprofilesProfileIdAdvertisersHandler,
  patchUserprofilesProfileIdAdvertisersHandler,
  getUserprofilesProfileIdAdvertisersIdHandler,
  getUserprofilesProfileIdBrowsersHandler,
  getUserprofilesProfileIdCampaignsHandler,
  putUserprofilesProfileIdCampaignsHandler,
  postUserprofilesProfileIdCampaignsHandler,
  patchUserprofilesProfileIdCampaignsHandler,
  getUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsHandler,
  postUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsHandler,
  getUserprofilesProfileIdCampaignsIdHandler,
  getUserprofilesProfileIdChangeLogsHandler,
  getUserprofilesProfileIdChangeLogsIdHandler,
  getUserprofilesProfileIdCitiesHandler,
  getUserprofilesProfileIdConnectionTypesHandler,
  getUserprofilesProfileIdConnectionTypesIdHandler,
  getUserprofilesProfileIdContentCategoriesHandler,
  putUserprofilesProfileIdContentCategoriesHandler,
  postUserprofilesProfileIdContentCategoriesHandler,
  patchUserprofilesProfileIdContentCategoriesHandler,
  getUserprofilesProfileIdContentCategoriesIdHandler,
  deleteUserprofilesProfileIdContentCategoriesIdHandler,
  postUserprofilesProfileIdConversionsBatchinsertHandler,
  postUserprofilesProfileIdConversionsBatchupdateHandler,
  getUserprofilesProfileIdCountriesHandler,
  getUserprofilesProfileIdCountriesDartIdHandler,
  postUserprofilesProfileIdCreativeAssetsAdvertiserIdCreativeAssetsHandler,
  getUserprofilesProfileIdCreativeFieldsHandler,
  putUserprofilesProfileIdCreativeFieldsHandler,
  postUserprofilesProfileIdCreativeFieldsHandler,
  patchUserprofilesProfileIdCreativeFieldsHandler,
  getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler,
  putUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler,
  postUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler,
  patchUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler,
  getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdHandler,
  deleteUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdHandler,
  getUserprofilesProfileIdCreativeFieldsIdHandler,
  deleteUserprofilesProfileIdCreativeFieldsIdHandler,
  getUserprofilesProfileIdCreativeGroupsHandler,
  putUserprofilesProfileIdCreativeGroupsHandler,
  postUserprofilesProfileIdCreativeGroupsHandler,
  patchUserprofilesProfileIdCreativeGroupsHandler,
  getUserprofilesProfileIdCreativeGroupsIdHandler,
  getUserprofilesProfileIdCreativesHandler,
  putUserprofilesProfileIdCreativesHandler,
  postUserprofilesProfileIdCreativesHandler,
  patchUserprofilesProfileIdCreativesHandler,
  getUserprofilesProfileIdCreativesIdHandler,
  postUserprofilesProfileIdCustomEventsBatchinsertHandler,
  postUserprofilesProfileIdDimensionvaluesQueryHandler,
  getUserprofilesProfileIdDirectorySitesHandler,
  postUserprofilesProfileIdDirectorySitesHandler,
  getUserprofilesProfileIdDirectorySitesIdHandler,
  getUserprofilesProfileIdDynamicTargetingKeysHandler,
  postUserprofilesProfileIdDynamicTargetingKeysHandler,
  deleteUserprofilesProfileIdDynamicTargetingKeysObjectIdHandler,
  getUserprofilesProfileIdEventTagsHandler,
  putUserprofilesProfileIdEventTagsHandler,
  postUserprofilesProfileIdEventTagsHandler,
  patchUserprofilesProfileIdEventTagsHandler,
  getUserprofilesProfileIdEventTagsIdHandler,
  deleteUserprofilesProfileIdEventTagsIdHandler,
  getUserprofilesProfileIdFilesHandler,
  getUserprofilesProfileIdFloodlightActivitiesHandler,
  putUserprofilesProfileIdFloodlightActivitiesHandler,
  postUserprofilesProfileIdFloodlightActivitiesHandler,
  patchUserprofilesProfileIdFloodlightActivitiesHandler,
  postUserprofilesProfileIdFloodlightActivitiesGeneratetagHandler,
  getUserprofilesProfileIdFloodlightActivitiesIdHandler,
  deleteUserprofilesProfileIdFloodlightActivitiesIdHandler,
  getUserprofilesProfileIdFloodlightActivityGroupsHandler,
  putUserprofilesProfileIdFloodlightActivityGroupsHandler,
  postUserprofilesProfileIdFloodlightActivityGroupsHandler,
  patchUserprofilesProfileIdFloodlightActivityGroupsHandler,
  getUserprofilesProfileIdFloodlightActivityGroupsIdHandler,
  getUserprofilesProfileIdFloodlightConfigurationsHandler,
  putUserprofilesProfileIdFloodlightConfigurationsHandler,
  patchUserprofilesProfileIdFloodlightConfigurationsHandler,
  getUserprofilesProfileIdFloodlightConfigurationsIdHandler,
  getUserprofilesProfileIdLanguagesHandler,
  getUserprofilesProfileIdMetrosHandler,
  getUserprofilesProfileIdMobileAppsHandler,
  getUserprofilesProfileIdMobileAppsIdHandler,
  getUserprofilesProfileIdMobileCarriersHandler,
  getUserprofilesProfileIdMobileCarriersIdHandler,
  getUserprofilesProfileIdOperatingSystemVersionsHandler,
  getUserprofilesProfileIdOperatingSystemVersionsIdHandler,
  getUserprofilesProfileIdOperatingSystemsHandler,
  getUserprofilesProfileIdOperatingSystemsDartIdHandler,
  getUserprofilesProfileIdPlacementGroupsHandler,
  putUserprofilesProfileIdPlacementGroupsHandler,
  postUserprofilesProfileIdPlacementGroupsHandler,
  patchUserprofilesProfileIdPlacementGroupsHandler,
  getUserprofilesProfileIdPlacementGroupsIdHandler,
  getUserprofilesProfileIdPlacementStrategiesHandler,
  putUserprofilesProfileIdPlacementStrategiesHandler,
  postUserprofilesProfileIdPlacementStrategiesHandler,
  patchUserprofilesProfileIdPlacementStrategiesHandler,
  getUserprofilesProfileIdPlacementStrategiesIdHandler,
  deleteUserprofilesProfileIdPlacementStrategiesIdHandler,
  getUserprofilesProfileIdPlacementsHandler,
  putUserprofilesProfileIdPlacementsHandler,
  postUserprofilesProfileIdPlacementsHandler,
  patchUserprofilesProfileIdPlacementsHandler,
  postUserprofilesProfileIdPlacementsGeneratetagsHandler,
  getUserprofilesProfileIdPlacementsIdHandler,
  getUserprofilesProfileIdPlatformTypesHandler,
  getUserprofilesProfileIdPlatformTypesIdHandler,
  getUserprofilesProfileIdPostalCodesHandler,
  getUserprofilesProfileIdPostalCodesCodeHandler,
  getUserprofilesProfileIdProjectsHandler,
  getUserprofilesProfileIdProjectsIdHandler,
  getUserprofilesProfileIdProjectsProjectIdInventoryItemsHandler,
  getUserprofilesProfileIdProjectsProjectIdInventoryItemsIdHandler,
  getUserprofilesProfileIdProjectsProjectIdOrderDocumentsHandler,
  getUserprofilesProfileIdProjectsProjectIdOrderDocumentsIdHandler,
  getUserprofilesProfileIdProjectsProjectIdOrdersHandler,
  getUserprofilesProfileIdProjectsProjectIdOrdersIdHandler,
  getUserprofilesProfileIdRegionsHandler,
  putUserprofilesProfileIdRemarketingListSharesHandler,
  patchUserprofilesProfileIdRemarketingListSharesHandler,
  getUserprofilesProfileIdRemarketingListSharesRemarketingListIdHandler,
  getUserprofilesProfileIdRemarketingListsHandler,
  putUserprofilesProfileIdRemarketingListsHandler,
  postUserprofilesProfileIdRemarketingListsHandler,
  patchUserprofilesProfileIdRemarketingListsHandler,
  getUserprofilesProfileIdRemarketingListsIdHandler,
  getUserprofilesProfileIdReportsHandler,
  postUserprofilesProfileIdReportsHandler,
  postUserprofilesProfileIdReportsCompatiblefieldsQueryHandler,
  getUserprofilesProfileIdReportsReportIdHandler,
  putUserprofilesProfileIdReportsReportIdHandler,
  deleteUserprofilesProfileIdReportsReportIdHandler,
  patchUserprofilesProfileIdReportsReportIdHandler,
  getUserprofilesProfileIdReportsReportIdFilesHandler,
  getUserprofilesProfileIdReportsReportIdFilesFileIdHandler,
  postUserprofilesProfileIdReportsReportIdRunHandler,
  getUserprofilesProfileIdSitesHandler,
  putUserprofilesProfileIdSitesHandler,
  postUserprofilesProfileIdSitesHandler,
  patchUserprofilesProfileIdSitesHandler,
  getUserprofilesProfileIdSitesIdHandler,
  getUserprofilesProfileIdSizesHandler,
  postUserprofilesProfileIdSizesHandler,
  getUserprofilesProfileIdSizesIdHandler,
  getUserprofilesProfileIdSubaccountsHandler,
  putUserprofilesProfileIdSubaccountsHandler,
  postUserprofilesProfileIdSubaccountsHandler,
  patchUserprofilesProfileIdSubaccountsHandler,
  getUserprofilesProfileIdSubaccountsIdHandler,
  getUserprofilesProfileIdTargetableRemarketingListsHandler,
  getUserprofilesProfileIdTargetableRemarketingListsIdHandler,
  getUserprofilesProfileIdTargetingTemplatesHandler,
  putUserprofilesProfileIdTargetingTemplatesHandler,
  postUserprofilesProfileIdTargetingTemplatesHandler,
  patchUserprofilesProfileIdTargetingTemplatesHandler,
  getUserprofilesProfileIdTargetingTemplatesIdHandler,
  getUserprofilesProfileIdUserRolePermissionGroupsHandler,
  getUserprofilesProfileIdUserRolePermissionGroupsIdHandler,
  getUserprofilesProfileIdUserRolePermissionsHandler,
  getUserprofilesProfileIdUserRolePermissionsIdHandler,
  getUserprofilesProfileIdUserRolesHandler,
  putUserprofilesProfileIdUserRolesHandler,
  postUserprofilesProfileIdUserRolesHandler,
  patchUserprofilesProfileIdUserRolesHandler,
  getUserprofilesProfileIdUserRolesIdHandler,
  deleteUserprofilesProfileIdUserRolesIdHandler,
  getUserprofilesProfileIdVideoFormatsHandler,
  getUserprofilesProfileIdVideoFormatsIdHandler,
} from '../routes'

export const userprofilesHandler = new Hono()
  .get(
    '/userprofiles',
    getUserprofilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId',
    getUserprofilesProfileIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/accountActiveAdSummaries/:summaryAccountId',
    getUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/userprofiles/:profileId/accountPermissionGroups',
    getUserprofilesProfileIdAccountPermissionGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/accountPermissionGroups/:id',
    getUserprofilesProfileIdAccountPermissionGroupsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/accountPermissions',
    getUserprofilesProfileIdAccountPermissionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/accountPermissions/:id',
    getUserprofilesProfileIdAccountPermissionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/accountUserProfiles',
    getUserprofilesProfileIdAccountUserProfilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/accountUserProfiles',
    putUserprofilesProfileIdAccountUserProfilesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/accountUserProfiles',
    postUserprofilesProfileIdAccountUserProfilesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/accountUserProfiles',
    patchUserprofilesProfileIdAccountUserProfilesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/accountUserProfiles/:id',
    getUserprofilesProfileIdAccountUserProfilesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/accounts',
    getUserprofilesProfileIdAccountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/accounts',
    putUserprofilesProfileIdAccountsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/accounts',
    patchUserprofilesProfileIdAccountsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/accounts/:id',
    getUserprofilesProfileIdAccountsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/ads',
    getUserprofilesProfileIdAdsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/ads',
    putUserprofilesProfileIdAdsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/ads',
    postUserprofilesProfileIdAdsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/ads',
    patchUserprofilesProfileIdAdsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/ads/:id',
    getUserprofilesProfileIdAdsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/advertiserGroups',
    getUserprofilesProfileIdAdvertiserGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/advertiserGroups',
    putUserprofilesProfileIdAdvertiserGroupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/advertiserGroups',
    postUserprofilesProfileIdAdvertiserGroupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/advertiserGroups',
    patchUserprofilesProfileIdAdvertiserGroupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/advertiserGroups/:id',
    getUserprofilesProfileIdAdvertiserGroupsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/userprofiles/:profileId/advertiserGroups/:id',
    deleteUserprofilesProfileIdAdvertiserGroupsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/advertiserLandingPages',
    getUserprofilesProfileIdAdvertiserLandingPagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/advertiserLandingPages',
    putUserprofilesProfileIdAdvertiserLandingPagesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/advertiserLandingPages',
    postUserprofilesProfileIdAdvertiserLandingPagesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/advertiserLandingPages',
    patchUserprofilesProfileIdAdvertiserLandingPagesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/userprofiles/:profileId/advertiserLandingPages/:id',
    getUserprofilesProfileIdAdvertiserLandingPagesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/advertisers',
    getUserprofilesProfileIdAdvertisersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/advertisers',
    putUserprofilesProfileIdAdvertisersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/advertisers',
    postUserprofilesProfileIdAdvertisersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/advertisers',
    patchUserprofilesProfileIdAdvertisersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/advertisers/:id',
    getUserprofilesProfileIdAdvertisersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/browsers',
    getUserprofilesProfileIdBrowsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/campaigns',
    getUserprofilesProfileIdCampaignsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/campaigns',
    putUserprofilesProfileIdCampaignsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/campaigns',
    postUserprofilesProfileIdCampaignsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/campaigns',
    patchUserprofilesProfileIdCampaignsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/campaigns/:campaignId/campaignCreativeAssociations',
    getUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/userprofiles/:profileId/campaigns/:campaignId/campaignCreativeAssociations',
    postUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/userprofiles/:profileId/campaigns/:id',
    getUserprofilesProfileIdCampaignsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/changeLogs',
    getUserprofilesProfileIdChangeLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/changeLogs/:id',
    getUserprofilesProfileIdChangeLogsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/cities',
    getUserprofilesProfileIdCitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/connectionTypes',
    getUserprofilesProfileIdConnectionTypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/connectionTypes/:id',
    getUserprofilesProfileIdConnectionTypesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/contentCategories',
    getUserprofilesProfileIdContentCategoriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/contentCategories',
    putUserprofilesProfileIdContentCategoriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/contentCategories',
    postUserprofilesProfileIdContentCategoriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/contentCategories',
    patchUserprofilesProfileIdContentCategoriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/contentCategories/:id',
    getUserprofilesProfileIdContentCategoriesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/userprofiles/:profileId/contentCategories/:id',
    deleteUserprofilesProfileIdContentCategoriesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/conversions/batchinsert',
    postUserprofilesProfileIdConversionsBatchinsertHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/conversions/batchupdate',
    postUserprofilesProfileIdConversionsBatchupdateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/countries',
    getUserprofilesProfileIdCountriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/countries/:dartId',
    getUserprofilesProfileIdCountriesDartIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/creativeAssets/:advertiserId/creativeAssets',
    postUserprofilesProfileIdCreativeAssetsAdvertiserIdCreativeAssetsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/userprofiles/:profileId/creativeFields',
    getUserprofilesProfileIdCreativeFieldsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/creativeFields',
    putUserprofilesProfileIdCreativeFieldsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/creativeFields',
    postUserprofilesProfileIdCreativeFieldsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/creativeFields',
    patchUserprofilesProfileIdCreativeFieldsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/creativeFields/:creativeFieldId/creativeFieldValues',
    getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/userprofiles/:profileId/creativeFields/:creativeFieldId/creativeFieldValues',
    putUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/userprofiles/:profileId/creativeFields/:creativeFieldId/creativeFieldValues',
    postUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/userprofiles/:profileId/creativeFields/:creativeFieldId/creativeFieldValues',
    patchUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/userprofiles/:profileId/creativeFields/:creativeFieldId/creativeFieldValues/:id',
    getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/userprofiles/:profileId/creativeFields/:creativeFieldId/creativeFieldValues/:id',
    deleteUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/userprofiles/:profileId/creativeFields/:id',
    getUserprofilesProfileIdCreativeFieldsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/userprofiles/:profileId/creativeFields/:id',
    deleteUserprofilesProfileIdCreativeFieldsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/creativeGroups',
    getUserprofilesProfileIdCreativeGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/creativeGroups',
    putUserprofilesProfileIdCreativeGroupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/creativeGroups',
    postUserprofilesProfileIdCreativeGroupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/creativeGroups',
    patchUserprofilesProfileIdCreativeGroupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/creativeGroups/:id',
    getUserprofilesProfileIdCreativeGroupsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/creatives',
    getUserprofilesProfileIdCreativesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/creatives',
    putUserprofilesProfileIdCreativesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/creatives',
    postUserprofilesProfileIdCreativesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/creatives',
    patchUserprofilesProfileIdCreativesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/creatives/:id',
    getUserprofilesProfileIdCreativesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/customEvents/batchinsert',
    postUserprofilesProfileIdCustomEventsBatchinsertHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/userprofiles/:profileId/dimensionvalues/query',
    postUserprofilesProfileIdDimensionvaluesQueryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/directorySites',
    getUserprofilesProfileIdDirectorySitesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/directorySites',
    postUserprofilesProfileIdDirectorySitesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/directorySites/:id',
    getUserprofilesProfileIdDirectorySitesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/dynamicTargetingKeys',
    getUserprofilesProfileIdDynamicTargetingKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/dynamicTargetingKeys',
    postUserprofilesProfileIdDynamicTargetingKeysHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/userprofiles/:profileId/dynamicTargetingKeys/:objectId',
    deleteUserprofilesProfileIdDynamicTargetingKeysObjectIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/userprofiles/:profileId/eventTags',
    getUserprofilesProfileIdEventTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/eventTags',
    putUserprofilesProfileIdEventTagsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/eventTags',
    postUserprofilesProfileIdEventTagsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/eventTags',
    patchUserprofilesProfileIdEventTagsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/eventTags/:id',
    getUserprofilesProfileIdEventTagsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/userprofiles/:profileId/eventTags/:id',
    deleteUserprofilesProfileIdEventTagsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/files',
    getUserprofilesProfileIdFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/floodlightActivities',
    getUserprofilesProfileIdFloodlightActivitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/floodlightActivities',
    putUserprofilesProfileIdFloodlightActivitiesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/floodlightActivities',
    postUserprofilesProfileIdFloodlightActivitiesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/floodlightActivities',
    patchUserprofilesProfileIdFloodlightActivitiesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/floodlightActivities/generatetag',
    postUserprofilesProfileIdFloodlightActivitiesGeneratetagHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/userprofiles/:profileId/floodlightActivities/:id',
    getUserprofilesProfileIdFloodlightActivitiesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/userprofiles/:profileId/floodlightActivities/:id',
    deleteUserprofilesProfileIdFloodlightActivitiesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/floodlightActivityGroups',
    getUserprofilesProfileIdFloodlightActivityGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/floodlightActivityGroups',
    putUserprofilesProfileIdFloodlightActivityGroupsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/userprofiles/:profileId/floodlightActivityGroups',
    postUserprofilesProfileIdFloodlightActivityGroupsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/userprofiles/:profileId/floodlightActivityGroups',
    patchUserprofilesProfileIdFloodlightActivityGroupsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/userprofiles/:profileId/floodlightActivityGroups/:id',
    getUserprofilesProfileIdFloodlightActivityGroupsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/floodlightConfigurations',
    getUserprofilesProfileIdFloodlightConfigurationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/floodlightConfigurations',
    putUserprofilesProfileIdFloodlightConfigurationsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/userprofiles/:profileId/floodlightConfigurations',
    patchUserprofilesProfileIdFloodlightConfigurationsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/userprofiles/:profileId/floodlightConfigurations/:id',
    getUserprofilesProfileIdFloodlightConfigurationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/languages',
    getUserprofilesProfileIdLanguagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/metros',
    getUserprofilesProfileIdMetrosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/mobileApps',
    getUserprofilesProfileIdMobileAppsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/mobileApps/:id',
    getUserprofilesProfileIdMobileAppsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/mobileCarriers',
    getUserprofilesProfileIdMobileCarriersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/mobileCarriers/:id',
    getUserprofilesProfileIdMobileCarriersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/operatingSystemVersions',
    getUserprofilesProfileIdOperatingSystemVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/operatingSystemVersions/:id',
    getUserprofilesProfileIdOperatingSystemVersionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/operatingSystems',
    getUserprofilesProfileIdOperatingSystemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/operatingSystems/:dartId',
    getUserprofilesProfileIdOperatingSystemsDartIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/placementGroups',
    getUserprofilesProfileIdPlacementGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/placementGroups',
    putUserprofilesProfileIdPlacementGroupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/placementGroups',
    postUserprofilesProfileIdPlacementGroupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/placementGroups',
    patchUserprofilesProfileIdPlacementGroupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/placementGroups/:id',
    getUserprofilesProfileIdPlacementGroupsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/placementStrategies',
    getUserprofilesProfileIdPlacementStrategiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/placementStrategies',
    putUserprofilesProfileIdPlacementStrategiesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/placementStrategies',
    postUserprofilesProfileIdPlacementStrategiesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/placementStrategies',
    patchUserprofilesProfileIdPlacementStrategiesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/placementStrategies/:id',
    getUserprofilesProfileIdPlacementStrategiesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/userprofiles/:profileId/placementStrategies/:id',
    deleteUserprofilesProfileIdPlacementStrategiesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/placements',
    getUserprofilesProfileIdPlacementsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/placements',
    putUserprofilesProfileIdPlacementsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/placements',
    postUserprofilesProfileIdPlacementsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/placements',
    patchUserprofilesProfileIdPlacementsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/placements/generatetags',
    postUserprofilesProfileIdPlacementsGeneratetagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/placements/:id',
    getUserprofilesProfileIdPlacementsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/platformTypes',
    getUserprofilesProfileIdPlatformTypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/platformTypes/:id',
    getUserprofilesProfileIdPlatformTypesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/postalCodes',
    getUserprofilesProfileIdPostalCodesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/postalCodes/:code',
    getUserprofilesProfileIdPostalCodesCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/projects',
    getUserprofilesProfileIdProjectsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/projects/:id',
    getUserprofilesProfileIdProjectsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/projects/:projectId/inventoryItems',
    getUserprofilesProfileIdProjectsProjectIdInventoryItemsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/userprofiles/:profileId/projects/:projectId/inventoryItems/:id',
    getUserprofilesProfileIdProjectsProjectIdInventoryItemsIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/userprofiles/:profileId/projects/:projectId/orderDocuments',
    getUserprofilesProfileIdProjectsProjectIdOrderDocumentsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/userprofiles/:profileId/projects/:projectId/orderDocuments/:id',
    getUserprofilesProfileIdProjectsProjectIdOrderDocumentsIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/userprofiles/:profileId/projects/:projectId/orders',
    getUserprofilesProfileIdProjectsProjectIdOrdersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/projects/:projectId/orders/:id',
    getUserprofilesProfileIdProjectsProjectIdOrdersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/regions',
    getUserprofilesProfileIdRegionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/remarketingListShares',
    putUserprofilesProfileIdRemarketingListSharesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/remarketingListShares',
    patchUserprofilesProfileIdRemarketingListSharesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/remarketingListShares/:remarketingListId',
    getUserprofilesProfileIdRemarketingListSharesRemarketingListIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/userprofiles/:profileId/remarketingLists',
    getUserprofilesProfileIdRemarketingListsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/remarketingLists',
    putUserprofilesProfileIdRemarketingListsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/remarketingLists',
    postUserprofilesProfileIdRemarketingListsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/remarketingLists',
    patchUserprofilesProfileIdRemarketingListsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/remarketingLists/:id',
    getUserprofilesProfileIdRemarketingListsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/reports',
    getUserprofilesProfileIdReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/reports',
    postUserprofilesProfileIdReportsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/reports/compatiblefields/query',
    postUserprofilesProfileIdReportsCompatiblefieldsQueryHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/userprofiles/:profileId/reports/:reportId',
    getUserprofilesProfileIdReportsReportIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/reports/:reportId',
    putUserprofilesProfileIdReportsReportIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/userprofiles/:profileId/reports/:reportId',
    deleteUserprofilesProfileIdReportsReportIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/reports/:reportId',
    patchUserprofilesProfileIdReportsReportIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/reports/:reportId/files',
    getUserprofilesProfileIdReportsReportIdFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/reports/:reportId/files/:fileId',
    getUserprofilesProfileIdReportsReportIdFilesFileIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/reports/:reportId/run',
    postUserprofilesProfileIdReportsReportIdRunHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/sites',
    getUserprofilesProfileIdSitesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/sites',
    putUserprofilesProfileIdSitesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/sites',
    postUserprofilesProfileIdSitesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/sites',
    patchUserprofilesProfileIdSitesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/sites/:id',
    getUserprofilesProfileIdSitesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/sizes',
    getUserprofilesProfileIdSizesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/sizes',
    postUserprofilesProfileIdSizesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/sizes/:id',
    getUserprofilesProfileIdSizesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/subaccounts',
    getUserprofilesProfileIdSubaccountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/subaccounts',
    putUserprofilesProfileIdSubaccountsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/subaccounts',
    postUserprofilesProfileIdSubaccountsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/subaccounts',
    patchUserprofilesProfileIdSubaccountsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/subaccounts/:id',
    getUserprofilesProfileIdSubaccountsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/targetableRemarketingLists',
    getUserprofilesProfileIdTargetableRemarketingListsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/targetableRemarketingLists/:id',
    getUserprofilesProfileIdTargetableRemarketingListsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/targetingTemplates',
    getUserprofilesProfileIdTargetingTemplatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/targetingTemplates',
    putUserprofilesProfileIdTargetingTemplatesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/targetingTemplates',
    postUserprofilesProfileIdTargetingTemplatesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/targetingTemplates',
    patchUserprofilesProfileIdTargetingTemplatesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/targetingTemplates/:id',
    getUserprofilesProfileIdTargetingTemplatesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/userRolePermissionGroups',
    getUserprofilesProfileIdUserRolePermissionGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/userRolePermissionGroups/:id',
    getUserprofilesProfileIdUserRolePermissionGroupsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/userRolePermissions',
    getUserprofilesProfileIdUserRolePermissionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/userRolePermissions/:id',
    getUserprofilesProfileIdUserRolePermissionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/userRoles',
    getUserprofilesProfileIdUserRolesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/userprofiles/:profileId/userRoles',
    putUserprofilesProfileIdUserRolesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userprofiles/:profileId/userRoles',
    postUserprofilesProfileIdUserRolesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userprofiles/:profileId/userRoles',
    patchUserprofilesProfileIdUserRolesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/userRoles/:id',
    getUserprofilesProfileIdUserRolesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/userprofiles/:profileId/userRoles/:id',
    deleteUserprofilesProfileIdUserRolesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/videoFormats',
    getUserprofilesProfileIdVideoFormatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userprofiles/:profileId/videoFormats/:id',
    getUserprofilesProfileIdVideoFormatsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
