import { Hono } from 'hono'
import {
  getApiV2AftermarketServicesCertificatesHandler,
  putApiV2AftermarketServicesECUsSerialNumberHandler,
  getApiV2AftermarketServicesEnginesSerialNumberIQACodesHandler,
  putApiV2AftermarketServicesEnginesSerialNumberIQACodesHandler,
  getApiV2AftermarketServicesEnginesSerialNumberProductionDataHandler,
  getApiV2AftermarketServicesHelloHandler,
  getApiV2AftermarketServicesUserStatusesHandler,
  putApiV2AftermarketServicesUserStatusesHandler,
  putApiV2AuthenticatedUsersUserIDTokensHandler,
  postApiV2AuthenticationHandler,
  getApiV2AuthenticationIsAliveHandler,
  postApiV2AuthenticationRequestPasswordResetHandler,
  postApiV2AuthenticationResetPaswordHandler,
  getApiV2AuthorizationCategoriesHandler,
  postApiV2AuthorizationCategoriesHandler,
  getApiV2AuthorizationCategoriesUsersHandler,
  putApiV2AuthorizationCategoriesIdHandler,
  deleteApiV2AuthorizationCategoriesIdHandler,
  postApiV2AuthorizationCategoriesIdUsersUserIDHandler,
  deleteApiV2AuthorizationCategoriesIdUsersUserIDHandler,
  getApiV2AuthorizationCodeDefinitionsHandler,
  postApiV2AuthorizationCodeDefinitionsHandler,
  postApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDHandler,
  deleteApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDHandler,
  getApiV2AuthorizationCodeDefinitionsIdHandler,
  putApiV2AuthorizationCodeDefinitionsIdHandler,
  deleteApiV2AuthorizationCodeDefinitionsIdHandler,
  getApiV2AuthorizationCodesHandler,
  postApiV2AuthorizationCodesHandler,
  getApiV2AuthorizationCodesIdHandler,
  putApiV2AuthorizationCodesIdHandler,
  deleteApiV2AuthorizationCodesIdHandler,
  getApiV2AuthorizationCodesIdContactInformationHandler,
  getApiV2AuthorizationCodesIdValidateHandler,
  getApiV2AuthorizationContactInformationHandler,
  postApiV2AuthorizationContactInformationHandler,
  getApiV2BrandsHandler,
  getApiV2BundlesHandler,
  postApiV2BundlesHandler,
  getApiV2BundlesIDHandler,
  putApiV2BundlesIDHandler,
  deleteApiV2BundlesIDHandler,
  getApiV2ClientsHandler,
  getApiV2ClientsClientIDCachedFilesHandler,
  getApiV2ClientsClientIDPackageReportsHandler,
  putApiV2ClientsClientIDPackageReportsHandler,
  putApiV2ClientsClientIDPackageReportsBatchHandler,
  getApiV2ClientsIDHandler,
  putApiV2ClientsIDHandler,
  getApiV2ClientsIDAvailableUpdateGroupSubscriptionsHandler,
  getApiV2ClientsIDUpdateGroupSubscriptionsHandler,
  putApiV2ContentDefinitionAttributesBatchHandler,
  putApiV2ContentDefinitionAttributesContentDefinitionAttributeIDHandler,
  deleteApiV2ContentDefinitionAttributesContentDefinitionAttributeIDHandler,
  getApiV2ContentDefinitionsHandler,
  postApiV2ContentDefinitionsHandler,
  getApiV2ContentDefinitionsContentDefinitionIDHandler,
  putApiV2ContentDefinitionsContentDefinitionIDHandler,
  deleteApiV2ContentDefinitionsContentDefinitionIDHandler,
  getApiV2ContentDefinitionsContentDefinitionIDAttributesHandler,
  postApiV2ContentDefinitionsContentDefinitionIDAttributesHandler,
  postApiV2ContentDefinitionsContentDefinitionIDAttributesBatchHandler,
  getApiV2ContentReleasesHandler,
  postApiV2ContentReleasesHandler,
  getApiV2ContentReleasesContentReleaseIdHandler,
  putApiV2ContentReleasesContentReleaseIdHandler,
  deleteApiV2ContentReleasesContentReleaseIdHandler,
  putApiV2ContentSubmissionAttributesBatchHandler,
  putApiV2ContentSubmissionAttributesContentSubmissionAttributeIDHandler,
  deleteApiV2ContentSubmissionAttributesContentSubmissionAttributeIDHandler,
  getApiV2ContentSubmissionTypesHandler,
  postApiV2ContentSubmissionTypesHandler,
  getApiV2ContentSubmissionTypesIdHandler,
  putApiV2ContentSubmissionTypesIdHandler,
  deleteApiV2ContentSubmissionTypesIdHandler,
  getApiV2ContentSubmissionsHandler,
  postApiV2ContentSubmissionsHandler,
  getApiV2ContentSubmissionsContentSubmissionIDHandler,
  putApiV2ContentSubmissionsContentSubmissionIDHandler,
  deleteApiV2ContentSubmissionsContentSubmissionIDHandler,
  getApiV2ContentSubmissionsContentSubmissionIDAttributesHandler,
  postApiV2ContentSubmissionsContentSubmissionIDAttributesHandler,
  postApiV2ContentSubmissionsContentSubmissionIDAttributesBatchHandler,
  getApiV2ContentSubmissionsContentSubmissionIDStatusHandler,
  getApiV2DealerByCountryHandler,
  getApiV2DealersHandler,
  getApiV2DealersDealerCodeHandler,
  getApiV2FilesHandler,
  postApiV2FilesHandler,
  getApiV2FilesIDHandler,
  putApiV2FilesIDHandler,
  deleteApiV2FilesIDHandler,
  getApiV2FilesIDFileContentsHandler,
  putApiV2FilesIDFileContentsHandler,
  getApiV2GlobalImageCategoriesHandler,
  postApiV2GlobalImageCategoriesHandler,
  getApiV2GlobalImageCategoriesIDHandler,
  getApiV2GlobalImagesHandler,
  postApiV2GlobalImagesHandler,
  getApiV2GlobalImagesIDHandler,
  putApiV2GlobalImagesIDHandler,
  deleteApiV2GlobalImagesIDHandler,
  getApiV2GlobalImagesIDImageContentsHandler,
  putApiV2GlobalImagesIDImageContentsHandler,
  getApiV2LanguagesHandler,
  postApiV2LanguagesHandler,
  getApiV2LanguagesLocaleIDHandler,
  putApiV2LanguagesLocaleIDHandler,
  deleteApiV2LanguagesLocaleIDHandler,
  postApiV2LicenseActivationsHandler,
  postApiV2LicenseActivationsRegisterEDTLiteHandler,
  putApiV2LicenseActivationsIDHandler,
  putApiV2LicenseActivationsIDConfirmHandler,
  getApiV2LicensesHandler,
  getApiV2LicensesIDHandler,
  getApiV2LogsHandler,
  postApiV2LogsHandler,
  getApiV2LogsIDHandler,
  postApiV2NotificationsHandler,
  getApiV2PackageTypesHandler,
  postApiV2PackageTypesHandler,
  getApiV2PackageTypesIDHandler,
  putApiV2PackageTypesIDHandler,
  deleteApiV2PackageTypesIDHandler,
  postApiV2PackageTypesIdUsersUserIDHandler,
  deleteApiV2PackageTypesIdUsersUserIDHandler,
  getApiV2PackageTypetoBundlesHandler,
  putApiV2PackageTypetoBundlesHandler,
  postApiV2PackageTypetoBundlesHandler,
  deleteApiV2PackageTypetoBundlesHandler,
  getApiV2PackagesHandler,
  postApiV2PackagesHandler,
  getApiV2PackagesIDHandler,
  putApiV2PackagesIDHandler,
  deleteApiV2PackagesIDHandler,
  getApiV2PermissionsHandler,
  postApiV2PermissionsHandler,
  getApiV2PermissionsIdHandler,
  putApiV2PermissionsIdHandler,
  deleteApiV2PermissionsIdHandler,
  getApiV2PriorityPackagesHandler,
  postApiV2PriorityPackagesHandler,
  getApiV2PriorityPackagesIDHandler,
  deleteApiV2PriorityPackagesIDHandler,
  getApiV2ReleasesHandler,
  postApiV2ReleasesHandler,
  getApiV2ReleasesReleaseIdHandler,
  postApiV2ReleasesReleaseIdBundleBundleIdHandler,
  deleteApiV2ReleasesReleaseIdBundleBundleIdHandler,
  putApiV2ReleasesReleaseIdHandler,
  getApiV2ReportingBundleStatusSummaryHandler,
  getApiV2ReportingBundlesInUpdateGroupHandler,
  getApiV2ReportingClientInfoHandler,
  getApiV2ReportingCurrentPackagesInUpdateGroupHandler,
  getApiV2ReportingGetClientHandler,
  getApiV2ReportingGetSubscriptionsHandler,
  getApiV2ReportingPackageStatusSummaryHandler,
  getApiV2ReportingRegisteredClientsHandler,
  getApiV2ReportingUpdateGroupsHandler,
  getApiV2ReportingUpdateMetricsHandler,
  getApiV2RolesHandler,
  postApiV2RolesHandler,
  getApiV2RolesIdHandler,
  putApiV2RolesIdHandler,
  deleteApiV2RolesIdHandler,
  getApiV2RolesIdPermissionsHandler,
  putApiV2RolesIdPermissionsHandler,
  getApiV2RolesIdUsersHandler,
  putApiV2RolesIdUsersHandler,
  getApiV2StringDefinitionsHandler,
  putApiV2StringDefinitionsBatchHandler,
  postApiV2StringDefinitionsBatchHandler,
  getApiV2StringDefinitionsIDHandler,
  getApiV2StringTranslationsHandler,
  putApiV2StringTranslationsBatchHandler,
  getApiV2StringTranslationsStringIdLanguageIdHandler,
  putApiV2StringTranslationsStringIdLanguageIdHandler,
  getApiV2TranslationKeysHandler,
  postApiV2TranslationKeysHandler,
  getApiV2TranslationKeysIDHandler,
  putApiV2TranslationKeysIDHandler,
  getApiV2TranslationRequestsHandler,
  postApiV2TranslationRequestsHandler,
  getApiV2TranslationRequestsIdHandler,
  putApiV2TranslationRequestsIdHandler,
  putApiV2TranslationRequestsIdStringsHandler,
  putApiV2TranslationSetAttributesBatchHandler,
  putApiV2TranslationSetAttributesIDHandler,
  deleteApiV2TranslationSetAttributesIDHandler,
  getApiV2TranslationSetsHandler,
  getApiV2TranslationSetsIDHandler,
  putApiV2TranslationSetsIDHandler,
  getApiV2TranslationSetsIDAttributesHandler,
  postApiV2TranslationSetsIDAttributesHandler,
  postApiV2TranslationSetsIDAttributesBatchHandler,
  getApiV2TranslationSetsIDSourceStringsHandler,
  getApiV2TranslationSetsIDStatisticsHandler,
  getApiV2TranslationSetsIDStringsHandler,
  putApiV2TranslationSetsIDStringsHandler,
  getApiV2UpdateGroupClientRelationshipsHandler,
  putApiV2UpdateGroupClientRelationshipsHandler,
  postApiV2UpdateGroupClientRelationshipsHandler,
  getApiV2UpdateGroupClientRelationshipsRelationshipIDHandler,
  putApiV2UpdateGroupClientRelationshipsRelationshipIDHandler,
  getApiV2UpdateGroupSubscriptionsHandler,
  postApiV2UpdateGroupSubscriptionsHandler,
  putApiV2UpdateGroupSubscriptionsBatchHandler,
  postApiV2UpdateGroupSubscriptionsBatchHandler,
  getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDHandler,
  putApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDHandler,
  deleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDHandler,
  getApiV2UpdateGroupsHandler,
  postApiV2UpdateGroupsHandler,
  getApiV2UpdateGroupsIDHandler,
  putApiV2UpdateGroupsIDHandler,
  deleteApiV2UpdateGroupsIDHandler,
  getApiV2UpdateGroupsIDBundlesHandler,
  postApiV2UpdateGroupsIdUsersUserIDHandler,
  deleteApiV2UpdateGroupsIdUsersUserIDHandler,
  getApiV2UpdateSystemHandler,
  getApiV2UserContentDefinitionsHandler,
  postApiV2UserContentDefinitionsHandler,
  getApiV2UserContentDefinitionsUserContentDefinitionIDHandler,
  deleteApiV2UserContentDefinitionsUserContentDefinitionIDHandler,
  getApiV2UsersHandler,
  postApiV2UsersHandler,
  getApiV2UsersCurrentHandler,
  putApiV2UsersCurrentHandler,
  getApiV2UsersCurrentPermissionsHandler,
  getApiV2UsersCurrentRolesHandler,
  getApiV2UsersIdHandler,
  putApiV2UsersIdHandler,
  deleteApiV2UsersIdHandler,
  getApiV2UsersIdPermissionsHandler,
  getApiV2UsersIdRolesHandler,
  putApiV2UsersIdRolesHandler,
  getApiV2VoucherHistoryHandler,
  getApiV2VouchersHandler,
  postApiV2VouchersHandler,
  getApiV2VouchersVoucherCodeHandler,
  putApiV2VouchersVoucherCodeHandler,
  deleteApiV2VouchersVoucherCodeHandler,
  getApiV2VouchersVoucherCodeVoucherHistoryHandler,
  getApiV2ActivitiesHandler,
  postApiV2ActivitiesHandler,
  getApiV2ActivitiesActivityIDHandler,
  putApiV2ActivitiesActivityIDHandler,
  deleteApiV2ActivitiesActivityIDHandler,
  getApiV2ActivityRunsHandler,
  getApiV2ActivityRunsActivityRunIDHandler,
  putApiV2ActivityRunsActivityRunIDHandler,
  getApiV2ActivityRunsActivityRunIDStatusHandler,
  putApiV2ActivityRunsActivityRunIDStatusHandler,
  getApiV2AgentsHandler,
  postApiV2AgentsHandler,
  getApiV2AgentsCurrentHandler,
  getApiV2AgentsCurrentActivityRunHandler,
  getApiV2AgentsAgentIDHandler,
  putApiV2AgentsAgentIDHandler,
  deleteApiV2AgentsAgentIDHandler,
  getApiV2AgentsAgentIDActivityRunHandler,
  putApiV2AgentsAgentIDActivityRunHandler,
  putApiV2AgentsAgentIDStatusHandler,
  getApiV2JobRunsHandler,
  postApiV2JobRunsHandler,
  getApiV2JobRunsJobRunIDHandler,
  putApiV2JobRunsJobRunIDHandler,
  deleteApiV2JobRunsJobRunIDHandler,
  getApiV2JobsHandler,
  postApiV2JobsHandler,
  getApiV2JobsJobIDHandler,
  putApiV2JobsJobIDHandler,
  deleteApiV2JobsJobIDHandler,
  getApiV2StepsHandler,
  postApiV2StepsHandler,
  getApiV2StepsStepIDHandler,
  putApiV2StepsStepIDHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v2/AftermarketServices/Certificates',
    getApiV2AftermarketServicesCertificatesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/AftermarketServices/ECUs/:serialNumber',
    putApiV2AftermarketServicesECUsSerialNumberHandler(
      async (c, { param, query, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/AftermarketServices/Engines/:serialNumber/IQACodes',
    getApiV2AftermarketServicesEnginesSerialNumberIQACodesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v2/AftermarketServices/Engines/:serialNumber/IQACodes',
    putApiV2AftermarketServicesEnginesSerialNumberIQACodesHandler(
      async (c, { param, query, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/AftermarketServices/Engines/:serialNumber/ProductionData',
    getApiV2AftermarketServicesEnginesSerialNumberProductionDataHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/AftermarketServices/Hello',
    getApiV2AftermarketServicesHelloHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/AftermarketServices/UserStatuses',
    getApiV2AftermarketServicesUserStatusesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/AftermarketServices/UserStatuses',
    putApiV2AftermarketServicesUserStatusesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/AuthenticatedUsers/:UserID/Tokens',
    putApiV2AuthenticatedUsersUserIDTokensHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/Authentication',
    postApiV2AuthenticationHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Authentication/IsAlive',
    getApiV2AuthenticationIsAliveHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/Authentication/RequestPasswordReset',
    postApiV2AuthenticationRequestPasswordResetHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/Authentication/ResetPasword',
    postApiV2AuthenticationResetPaswordHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/AuthorizationCategories',
    getApiV2AuthorizationCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/AuthorizationCategories',
    postApiV2AuthorizationCategoriesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/AuthorizationCategories/Users',
    getApiV2AuthorizationCategoriesUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/AuthorizationCategories/:id',
    putApiV2AuthorizationCategoriesIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/AuthorizationCategories/:id',
    deleteApiV2AuthorizationCategoriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/AuthorizationCategories/:id/Users/:userID',
    postApiV2AuthorizationCategoriesIdUsersUserIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/AuthorizationCategories/:id/Users/:userID',
    deleteApiV2AuthorizationCategoriesIdUsersUserIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/AuthorizationCodeDefinitions',
    getApiV2AuthorizationCodeDefinitionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/AuthorizationCodeDefinitions',
    postApiV2AuthorizationCodeDefinitionsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/AuthorizationCodeDefinitions/:ID/Categories/:categoryID',
    postApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/AuthorizationCodeDefinitions/:ID/Categories/:categoryID',
    deleteApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/AuthorizationCodeDefinitions/:id',
    getApiV2AuthorizationCodeDefinitionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/AuthorizationCodeDefinitions/:id',
    putApiV2AuthorizationCodeDefinitionsIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/AuthorizationCodeDefinitions/:id',
    deleteApiV2AuthorizationCodeDefinitionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/AuthorizationCodes',
    getApiV2AuthorizationCodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/AuthorizationCodes',
    postApiV2AuthorizationCodesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/AuthorizationCodes/:id',
    getApiV2AuthorizationCodesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/AuthorizationCodes/:id',
    putApiV2AuthorizationCodesIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/AuthorizationCodes/:id',
    deleteApiV2AuthorizationCodesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/AuthorizationCodes/:id/ContactInformation',
    getApiV2AuthorizationCodesIdContactInformationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/AuthorizationCodes/:id/Validate',
    getApiV2AuthorizationCodesIdValidateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/AuthorizationContactInformation',
    getApiV2AuthorizationContactInformationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/AuthorizationContactInformation',
    postApiV2AuthorizationContactInformationHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Brands',
    getApiV2BrandsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Bundles',
    getApiV2BundlesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/Bundles',
    postApiV2BundlesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Bundles/:ID',
    getApiV2BundlesIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/Bundles/:ID',
    putApiV2BundlesIDHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/Bundles/:ID',
    deleteApiV2BundlesIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Clients',
    getApiV2ClientsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Clients/:ClientID/CachedFiles',
    getApiV2ClientsClientIDCachedFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Clients/:ClientID/PackageReports',
    getApiV2ClientsClientIDPackageReportsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/Clients/:ClientID/PackageReports',
    putApiV2ClientsClientIDPackageReportsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/Clients/:ClientID/PackageReports/Batch',
    putApiV2ClientsClientIDPackageReportsBatchHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Clients/:ID',
    getApiV2ClientsIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/Clients/:ID',
    putApiV2ClientsIDHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Clients/:ID/AvailableUpdateGroupSubscriptions',
    getApiV2ClientsIDAvailableUpdateGroupSubscriptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Clients/:ID/UpdateGroupSubscriptions',
    getApiV2ClientsIDUpdateGroupSubscriptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/ContentDefinitionAttributes/Batch',
    putApiV2ContentDefinitionAttributesBatchHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/ContentDefinitionAttributes/:contentDefinitionAttributeID',
    putApiV2ContentDefinitionAttributesContentDefinitionAttributeIDHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/ContentDefinitionAttributes/:contentDefinitionAttributeID',
    deleteApiV2ContentDefinitionAttributesContentDefinitionAttributeIDHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/ContentDefinitions',
    getApiV2ContentDefinitionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/ContentDefinitions',
    postApiV2ContentDefinitionsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ContentDefinitions/:contentDefinitionID',
    getApiV2ContentDefinitionsContentDefinitionIDHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/ContentDefinitions/:contentDefinitionID',
    putApiV2ContentDefinitionsContentDefinitionIDHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/ContentDefinitions/:contentDefinitionID',
    deleteApiV2ContentDefinitionsContentDefinitionIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ContentDefinitions/:contentDefinitionID/Attributes',
    getApiV2ContentDefinitionsContentDefinitionIDAttributesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/ContentDefinitions/:contentDefinitionID/Attributes',
    postApiV2ContentDefinitionsContentDefinitionIDAttributesHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/ContentDefinitions/:contentDefinitionID/Attributes/Batch',
    postApiV2ContentDefinitionsContentDefinitionIDAttributesBatchHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/ContentReleases',
    getApiV2ContentReleasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/ContentReleases',
    postApiV2ContentReleasesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ContentReleases/:ContentReleaseId',
    getApiV2ContentReleasesContentReleaseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/ContentReleases/:ContentReleaseId',
    putApiV2ContentReleasesContentReleaseIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/ContentReleases/:ContentReleaseId',
    deleteApiV2ContentReleasesContentReleaseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/ContentSubmissionAttributes/Batch',
    putApiV2ContentSubmissionAttributesBatchHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/ContentSubmissionAttributes/:contentSubmissionAttributeID',
    putApiV2ContentSubmissionAttributesContentSubmissionAttributeIDHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/ContentSubmissionAttributes/:contentSubmissionAttributeID',
    deleteApiV2ContentSubmissionAttributesContentSubmissionAttributeIDHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/ContentSubmissionTypes',
    getApiV2ContentSubmissionTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/ContentSubmissionTypes',
    postApiV2ContentSubmissionTypesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ContentSubmissionTypes/:id',
    getApiV2ContentSubmissionTypesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/ContentSubmissionTypes/:id',
    putApiV2ContentSubmissionTypesIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/ContentSubmissionTypes/:id',
    deleteApiV2ContentSubmissionTypesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ContentSubmissions',
    getApiV2ContentSubmissionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/ContentSubmissions',
    postApiV2ContentSubmissionsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ContentSubmissions/:contentSubmissionID',
    getApiV2ContentSubmissionsContentSubmissionIDHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/ContentSubmissions/:contentSubmissionID',
    putApiV2ContentSubmissionsContentSubmissionIDHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/ContentSubmissions/:contentSubmissionID',
    deleteApiV2ContentSubmissionsContentSubmissionIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ContentSubmissions/:contentSubmissionID/Attributes',
    getApiV2ContentSubmissionsContentSubmissionIDAttributesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/ContentSubmissions/:contentSubmissionID/Attributes',
    postApiV2ContentSubmissionsContentSubmissionIDAttributesHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/ContentSubmissions/:contentSubmissionID/Attributes/Batch',
    postApiV2ContentSubmissionsContentSubmissionIDAttributesBatchHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/ContentSubmissions/:contentSubmissionID/Status',
    getApiV2ContentSubmissionsContentSubmissionIDStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/DealerByCountry',
    getApiV2DealerByCountryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Dealers',
    getApiV2DealersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Dealers/:DealerCode',
    getApiV2DealersDealerCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Files',
    getApiV2FilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/Files',
    postApiV2FilesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Files/:ID',
    getApiV2FilesIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/Files/:ID',
    putApiV2FilesIDHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/Files/:ID',
    deleteApiV2FilesIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Files/:ID/FileContents',
    getApiV2FilesIDFileContentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/Files/:ID/FileContents',
    putApiV2FilesIDFileContentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/GlobalImageCategories',
    getApiV2GlobalImageCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/GlobalImageCategories',
    postApiV2GlobalImageCategoriesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/GlobalImageCategories/:ID',
    getApiV2GlobalImageCategoriesIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/GlobalImages',
    getApiV2GlobalImagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/GlobalImages',
    postApiV2GlobalImagesHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/GlobalImages/:ID',
    getApiV2GlobalImagesIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/GlobalImages/:ID',
    putApiV2GlobalImagesIDHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/GlobalImages/:ID',
    deleteApiV2GlobalImagesIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/GlobalImages/:ID/ImageContents',
    getApiV2GlobalImagesIDImageContentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/GlobalImages/:ID/ImageContents',
    putApiV2GlobalImagesIDImageContentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Languages',
    getApiV2LanguagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/Languages',
    postApiV2LanguagesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Languages/:LocaleID',
    getApiV2LanguagesLocaleIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/Languages/:LocaleID',
    putApiV2LanguagesLocaleIDHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/Languages/:LocaleID',
    deleteApiV2LanguagesLocaleIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/LicenseActivations',
    postApiV2LicenseActivationsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/LicenseActivations/RegisterEDTLite',
    postApiV2LicenseActivationsRegisterEDTLiteHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/LicenseActivations/:ID',
    putApiV2LicenseActivationsIDHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/LicenseActivations/:ID/Confirm',
    putApiV2LicenseActivationsIDConfirmHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Licenses',
    getApiV2LicensesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Licenses/:ID',
    getApiV2LicensesIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Logs',
    getApiV2LogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/Logs',
    postApiV2LogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Logs/:ID',
    getApiV2LogsIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/Notifications',
    postApiV2NotificationsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/PackageTypes',
    getApiV2PackageTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/PackageTypes',
    postApiV2PackageTypesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/PackageTypes/:ID',
    getApiV2PackageTypesIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/PackageTypes/:ID',
    putApiV2PackageTypesIDHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/PackageTypes/:ID',
    deleteApiV2PackageTypesIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/PackageTypes/:id/Users/:userID',
    postApiV2PackageTypesIdUsersUserIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/PackageTypes/:id/Users/:userID',
    deleteApiV2PackageTypesIdUsersUserIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/PackageTypetoBundles',
    getApiV2PackageTypetoBundlesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/PackageTypetoBundles',
    putApiV2PackageTypetoBundlesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/PackageTypetoBundles',
    postApiV2PackageTypetoBundlesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/PackageTypetoBundles',
    deleteApiV2PackageTypetoBundlesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Packages',
    getApiV2PackagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/Packages',
    postApiV2PackagesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Packages/:ID',
    getApiV2PackagesIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/Packages/:ID',
    putApiV2PackagesIDHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/Packages/:ID',
    deleteApiV2PackagesIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Permissions',
    getApiV2PermissionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/Permissions',
    postApiV2PermissionsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Permissions/:id',
    getApiV2PermissionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/Permissions/:id',
    putApiV2PermissionsIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/Permissions/:id',
    deleteApiV2PermissionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/PriorityPackages',
    getApiV2PriorityPackagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/PriorityPackages',
    postApiV2PriorityPackagesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/PriorityPackages/:ID',
    getApiV2PriorityPackagesIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/PriorityPackages/:ID',
    deleteApiV2PriorityPackagesIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Releases',
    getApiV2ReleasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/Releases',
    postApiV2ReleasesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Releases/:ReleaseId',
    getApiV2ReleasesReleaseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/Releases/:ReleaseId/Bundle/:BundleId',
    postApiV2ReleasesReleaseIdBundleBundleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/Releases/:ReleaseId/Bundle/:BundleId',
    deleteApiV2ReleasesReleaseIdBundleBundleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/Releases/:releaseId',
    putApiV2ReleasesReleaseIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Reporting/BundleStatusSummary',
    getApiV2ReportingBundleStatusSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Reporting/BundlesInUpdateGroup',
    getApiV2ReportingBundlesInUpdateGroupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Reporting/ClientInfo',
    getApiV2ReportingClientInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Reporting/CurrentPackagesInUpdateGroup',
    getApiV2ReportingCurrentPackagesInUpdateGroupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Reporting/GetClient',
    getApiV2ReportingGetClientHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Reporting/GetSubscriptions',
    getApiV2ReportingGetSubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Reporting/PackageStatusSummary',
    getApiV2ReportingPackageStatusSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Reporting/RegisteredClients',
    getApiV2ReportingRegisteredClientsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Reporting/UpdateGroups',
    getApiV2ReportingUpdateGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Reporting/UpdateMetrics',
    getApiV2ReportingUpdateMetricsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Roles',
    getApiV2RolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/Roles',
    postApiV2RolesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Roles/:id',
    getApiV2RolesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/Roles/:id',
    putApiV2RolesIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/Roles/:id',
    deleteApiV2RolesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Roles/:id/Permissions',
    getApiV2RolesIdPermissionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/Roles/:id/Permissions',
    putApiV2RolesIdPermissionsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Roles/:id/Users',
    getApiV2RolesIdUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/Roles/:id/Users',
    putApiV2RolesIdUsersHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/StringDefinitions',
    getApiV2StringDefinitionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/StringDefinitions/Batch',
    putApiV2StringDefinitionsBatchHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/StringDefinitions/Batch',
    postApiV2StringDefinitionsBatchHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/StringDefinitions/:ID',
    getApiV2StringDefinitionsIDHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/StringTranslations',
    getApiV2StringTranslationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/StringTranslations/Batch',
    putApiV2StringTranslationsBatchHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/StringTranslations/:stringId/:languageId',
    getApiV2StringTranslationsStringIdLanguageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/StringTranslations/:stringId/:languageId',
    putApiV2StringTranslationsStringIdLanguageIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/TranslationKeys',
    getApiV2TranslationKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/TranslationKeys',
    postApiV2TranslationKeysHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/TranslationKeys/:ID',
    getApiV2TranslationKeysIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/TranslationKeys/:ID',
    putApiV2TranslationKeysIDHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/TranslationRequests',
    getApiV2TranslationRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/TranslationRequests',
    postApiV2TranslationRequestsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/TranslationRequests/:Id',
    getApiV2TranslationRequestsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/TranslationRequests/:Id',
    putApiV2TranslationRequestsIdHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/TranslationRequests/:Id/Strings',
    putApiV2TranslationRequestsIdStringsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/TranslationSetAttributes/Batch',
    putApiV2TranslationSetAttributesBatchHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/TranslationSetAttributes/:ID',
    putApiV2TranslationSetAttributesIDHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/TranslationSetAttributes/:ID',
    deleteApiV2TranslationSetAttributesIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/TranslationSets',
    getApiV2TranslationSetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/TranslationSets/:ID',
    getApiV2TranslationSetsIDHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/TranslationSets/:ID',
    putApiV2TranslationSetsIDHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/TranslationSets/:ID/Attributes',
    getApiV2TranslationSetsIDAttributesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/TranslationSets/:ID/Attributes',
    postApiV2TranslationSetsIDAttributesHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/TranslationSets/:ID/Attributes/Batch',
    postApiV2TranslationSetsIDAttributesBatchHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/TranslationSets/:ID/SourceStrings',
    getApiV2TranslationSetsIDSourceStringsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/TranslationSets/:ID/Statistics',
    getApiV2TranslationSetsIDStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/TranslationSets/:ID/Strings',
    getApiV2TranslationSetsIDStringsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/TranslationSets/:ID/Strings',
    putApiV2TranslationSetsIDStringsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/UpdateGroupClientRelationships',
    getApiV2UpdateGroupClientRelationshipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/UpdateGroupClientRelationships',
    putApiV2UpdateGroupClientRelationshipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/UpdateGroupClientRelationships',
    postApiV2UpdateGroupClientRelationshipsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/UpdateGroupClientRelationships/:RelationshipID',
    getApiV2UpdateGroupClientRelationshipsRelationshipIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/UpdateGroupClientRelationships/:RelationshipID',
    putApiV2UpdateGroupClientRelationshipsRelationshipIDHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/UpdateGroupSubscriptions',
    getApiV2UpdateGroupSubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/UpdateGroupSubscriptions',
    postApiV2UpdateGroupSubscriptionsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/UpdateGroupSubscriptions/Batch',
    putApiV2UpdateGroupSubscriptionsBatchHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/UpdateGroupSubscriptions/Batch',
    postApiV2UpdateGroupSubscriptionsBatchHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/UpdateGroupSubscriptions/:UpdateGroupSubscriptionID',
    getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/UpdateGroupSubscriptions/:UpdateGroupSubscriptionID',
    putApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/UpdateGroupSubscriptions/:UpdateGroupSubscriptionID',
    deleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/UpdateGroups',
    getApiV2UpdateGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/UpdateGroups',
    postApiV2UpdateGroupsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/UpdateGroups/:ID',
    getApiV2UpdateGroupsIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/UpdateGroups/:ID',
    putApiV2UpdateGroupsIDHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/UpdateGroups/:ID',
    deleteApiV2UpdateGroupsIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/UpdateGroups/:ID/Bundles',
    getApiV2UpdateGroupsIDBundlesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/UpdateGroups/:id/Users/:userID',
    postApiV2UpdateGroupsIdUsersUserIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/UpdateGroups/:id/Users/:userID',
    deleteApiV2UpdateGroupsIdUsersUserIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/UpdateSystem',
    getApiV2UpdateSystemHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/UserContentDefinitions',
    getApiV2UserContentDefinitionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/UserContentDefinitions',
    postApiV2UserContentDefinitionsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/UserContentDefinitions/:userContentDefinitionID',
    getApiV2UserContentDefinitionsUserContentDefinitionIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/UserContentDefinitions/:userContentDefinitionID',
    deleteApiV2UserContentDefinitionsUserContentDefinitionIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Users',
    getApiV2UsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/Users',
    postApiV2UsersHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Users/Current',
    getApiV2UsersCurrentHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/Users/Current',
    putApiV2UsersCurrentHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Users/Current/Permissions',
    getApiV2UsersCurrentPermissionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Users/Current/Roles',
    getApiV2UsersCurrentRolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Users/:id',
    getApiV2UsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/Users/:id',
    putApiV2UsersIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/Users/:id',
    deleteApiV2UsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Users/:id/Permissions',
    getApiV2UsersIdPermissionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Users/:id/Roles',
    getApiV2UsersIdRolesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/Users/:id/Roles',
    putApiV2UsersIdRolesHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/VoucherHistory',
    getApiV2VoucherHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Vouchers',
    getApiV2VouchersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/Vouchers',
    postApiV2VouchersHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Vouchers/:VoucherCode',
    getApiV2VouchersVoucherCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/Vouchers/:VoucherCode',
    putApiV2VouchersVoucherCodeHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/Vouchers/:VoucherCode',
    deleteApiV2VouchersVoucherCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/Vouchers/:VoucherCode/VoucherHistory',
    getApiV2VouchersVoucherCodeVoucherHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/activities',
    getApiV2ActivitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/activities',
    postApiV2ActivitiesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/activities/:activityID',
    getApiV2ActivitiesActivityIDHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/activities/:activityID',
    putApiV2ActivitiesActivityIDHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/activities/:activityID',
    deleteApiV2ActivitiesActivityIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/activityRuns',
    getApiV2ActivityRunsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/activityRuns/:activityRunID',
    getApiV2ActivityRunsActivityRunIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/activityRuns/:activityRunID',
    putApiV2ActivityRunsActivityRunIDHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/activityRuns/:activityRunID/status',
    getApiV2ActivityRunsActivityRunIDStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/activityRuns/:activityRunID/status',
    putApiV2ActivityRunsActivityRunIDStatusHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/agents',
    getApiV2AgentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/agents',
    postApiV2AgentsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/agents/Current',
    getApiV2AgentsCurrentHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/agents/Current/ActivityRun',
    getApiV2AgentsCurrentActivityRunHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/agents/:agentID',
    getApiV2AgentsAgentIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/agents/:agentID',
    putApiV2AgentsAgentIDHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/agents/:agentID',
    deleteApiV2AgentsAgentIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/agents/:agentID/ActivityRun',
    getApiV2AgentsAgentIDActivityRunHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/agents/:agentID/ActivityRun',
    putApiV2AgentsAgentIDActivityRunHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/agents/:agentID/Status',
    putApiV2AgentsAgentIDStatusHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/jobRuns',
    getApiV2JobRunsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/jobRuns',
    postApiV2JobRunsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/jobRuns/:jobRunID',
    getApiV2JobRunsJobRunIDHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/jobRuns/:jobRunID',
    putApiV2JobRunsJobRunIDHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/jobRuns/:jobRunID',
    deleteApiV2JobRunsJobRunIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/jobs',
    getApiV2JobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/jobs',
    postApiV2JobsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/jobs/:jobID',
    getApiV2JobsJobIDHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/jobs/:jobID',
    putApiV2JobsJobIDHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/jobs/:jobID',
    deleteApiV2JobsJobIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/steps',
    getApiV2StepsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/steps',
    postApiV2StepsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/steps/:stepID',
    getApiV2StepsStepIDHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/steps/:stepID',
    putApiV2StepsStepIDHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
