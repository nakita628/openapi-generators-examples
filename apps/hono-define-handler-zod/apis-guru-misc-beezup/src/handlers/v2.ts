import { Hono } from 'hono'
import {
  getV2PublicChannelsIndexHandler,
  getV2PublicChannelsCountryIsoCodeHandler,
  getV2PublicLovIndexHandler,
  getV2PublicLovListNameHandler,
  postV2PublicSecurityLoginHandler,
  postV2PublicSecurityLostpasswordHandler,
  postV2PublicSecurityRegisterHandler,
  getV2UserAnalyticsIndexHandler,
  postV2UserAnalyticsReportsBydayHandler,
  getV2UserAnalyticsTrackingStatusHandler,
  getV2UserAnalyticsStoreIdHandler,
  postV2UserAnalyticsStoreIdOptimisationsAllActionNameHandler,
  postV2UserAnalyticsStoreIdOptimisationsBycategoryCatalogCategoryIdActionNameHandler,
  postV2UserAnalyticsStoreIdOptimisationsBychannelChannelIdActionNameHandler,
  postV2UserAnalyticsStoreIdOptimisationsByproductProductIdActionNameHandler,
  postV2UserAnalyticsStoreIdOptimisationsCopyHandler,
  postV2UserAnalyticsStoreIdOptimisationsActionNameHandler,
  postV2UserAnalyticsStoreIdReportsBycategoryHandler,
  postV2UserAnalyticsStoreIdReportsBychannelHandler,
  postV2UserAnalyticsStoreIdReportsBydayHandler,
  postV2UserAnalyticsStoreIdReportsByproductHandler,
  getV2UserAnalyticsStoreIdReportsFiltersHandler,
  getV2UserAnalyticsStoreIdReportsFiltersReportFilterIdHandler,
  putV2UserAnalyticsStoreIdReportsFiltersReportFilterIdHandler,
  deleteV2UserAnalyticsStoreIdReportsFiltersReportFilterIdHandler,
  getV2UserAnalyticsStoreIdRulesHandler,
  postV2UserAnalyticsStoreIdRulesHandler,
  getV2UserAnalyticsStoreIdRulesExecutionsHandler,
  postV2UserAnalyticsStoreIdRulesRunHandler,
  getV2UserAnalyticsStoreIdRulesRuleIdHandler,
  deleteV2UserAnalyticsStoreIdRulesRuleIdHandler,
  patchV2UserAnalyticsStoreIdRulesRuleIdHandler,
  postV2UserAnalyticsStoreIdRulesRuleIdDisableHandler,
  postV2UserAnalyticsStoreIdRulesRuleIdEnableHandler,
  postV2UserAnalyticsStoreIdRulesRuleIdMovedownHandler,
  postV2UserAnalyticsStoreIdRulesRuleIdMoveupHandler,
  postV2UserAnalyticsStoreIdRulesRuleIdRunHandler,
  getV2UserAnalyticsStoreIdTrackingClicksHandler,
  getV2UserAnalyticsStoreIdTrackingExternalordersHandler,
  getV2UserAnalyticsStoreIdTrackingOrdersHandler,
  getV2UserAnalyticsStoreIdTrackingStatusHandler,
  getV2UserCatalogsIndexHandler,
  getV2UserCatalogsBeezupColumnsHandler,
  getV2UserCatalogsImportationsHandler,
  getV2UserCatalogsStoreIdHandler,
  getV2UserCatalogsStoreIdAutoImportHandler,
  deleteV2UserCatalogsStoreIdAutoImportHandler,
  postV2UserCatalogsStoreIdAutoImportActivateHandler,
  postV2UserCatalogsStoreIdAutoImportPauseHandler,
  postV2UserCatalogsStoreIdAutoImportResumeHandler,
  postV2UserCatalogsStoreIdAutoImportSchedulingIntervalHandler,
  postV2UserCatalogsStoreIdAutoImportSchedulingSchedulesHandler,
  postV2UserCatalogsStoreIdAutoImportStartHandler,
  getV2UserCatalogsStoreIdCatalogColumnsHandler,
  postV2UserCatalogsStoreIdCatalogColumnsColumnIdRenameHandler,
  getV2UserCatalogsStoreIdCategoriesHandler,
  getV2UserCatalogsStoreIdCustomColumnsHandler,
  postV2UserCatalogsStoreIdCustomColumnsComputeExpressionHandler,
  putV2UserCatalogsStoreIdCustomColumnsColumnIdHandler,
  deleteV2UserCatalogsStoreIdCustomColumnsColumnIdHandler,
  getV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionHandler,
  putV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionHandler,
  postV2UserCatalogsStoreIdCustomColumnsColumnIdRenameHandler,
  getV2UserCatalogsStoreIdImportationsHandler,
  postV2UserCatalogsStoreIdImportationsStartHandler,
  getV2UserCatalogsStoreIdImportationsExecutionIdHandler,
  postV2UserCatalogsStoreIdImportationsExecutionIdCancelHandler,
  getV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsHandler,
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdHandler,
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdIgnoreHandler,
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdMapHandler,
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdReattendHandler,
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdUnmapHandler,
  postV2UserCatalogsStoreIdImportationsExecutionIdCommitHandler,
  postV2UserCatalogsStoreIdImportationsExecutionIdCommitColumnsHandler,
  postV2UserCatalogsStoreIdImportationsExecutionIdConfigureRemainingCatalogColumnsHandler,
  getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsHandler,
  putV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdHandler,
  deleteV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdHandler,
  getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpressionHandler,
  postV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMapHandler,
  postV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdUnmapHandler,
  getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexHandler,
  getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnIdHandler,
  postV2UserCatalogsStoreIdImportationsExecutionIdProductsListHandler,
  getV2UserCatalogsStoreIdImportationsExecutionIdReportHandler,
  getV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgressionHandler,
  getV2UserCatalogsStoreIdInputConfigurationHandler,
  getV2UserCatalogsStoreIdProductsHandler,
  postV2UserCatalogsStoreIdProductsListHandler,
  getV2UserCatalogsStoreIdProductsRandomHandler,
  getV2UserCatalogsStoreIdProductsProductIdHandler,
  getV2UserChannelCatalogsIndexHandler,
  postV2UserChannelCatalogsIndexHandler,
  getV2UserChannelCatalogsFilterOperatorsHandler,
  postV2UserChannelCatalogsProductsHandler,
  getV2UserChannelCatalogsChannelCatalogIdHandler,
  deleteV2UserChannelCatalogsChannelCatalogIdHandler,
  getV2UserChannelCatalogsChannelCatalogIdCategoriesHandler,
  postV2UserChannelCatalogsChannelCatalogIdCategoriesConfigureHandler,
  postV2UserChannelCatalogsChannelCatalogIdCategoriesDisableMappingHandler,
  postV2UserChannelCatalogsChannelCatalogIdCategoriesReenableMappingHandler,
  putV2UserChannelCatalogsChannelCatalogIdColumnMappingsHandler,
  postV2UserChannelCatalogsChannelCatalogIdDisableHandler,
  postV2UserChannelCatalogsChannelCatalogIdEnableHandler,
  getV2UserChannelCatalogsChannelCatalogIdExclusionFiltersHandler,
  putV2UserChannelCatalogsChannelCatalogIdExclusionFiltersHandler,
  getV2UserChannelCatalogsChannelCatalogIdExportationsCacheHandler,
  postV2UserChannelCatalogsChannelCatalogIdExportationsCacheClearHandler,
  getV2UserChannelCatalogsChannelCatalogIdExportationsHistoryHandler,
  postV2UserChannelCatalogsChannelCatalogIdProductsHandler,
  getV2UserChannelCatalogsChannelCatalogIdProductsCountersHandler,
  postV2UserChannelCatalogsChannelCatalogIdProductsExportHandler,
  getV2UserChannelCatalogsChannelCatalogIdProductsProductIdHandler,
  postV2UserChannelCatalogsChannelCatalogIdProductsProductIdDisableHandler,
  putV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesHandler,
  getV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyHandler,
  postV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyHandler,
  deleteV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesChannelColumnIdHandler,
  postV2UserChannelCatalogsChannelCatalogIdProductsProductIdReenableHandler,
  putV2UserChannelCatalogsChannelCatalogIdSettingsCostHandler,
  putV2UserChannelCatalogsChannelCatalogIdSettingsGeneralHandler,
  getV2UserChannelsIndexHandler,
  getV2UserChannelsChannelIdHandler,
  getV2UserChannelsChannelIdCategoriesHandler,
  postV2UserChannelsChannelIdColumnsHandler,
  getV2UserCustomerIndexHandler,
  getV2UserCustomerAccountHandler,
  postV2UserCustomerAccountActivateHandler,
  postV2UserCustomerAccountChangeEmailHandler,
  postV2UserCustomerAccountChangePasswordHandler,
  putV2UserCustomerAccountCompanyInfoHandler,
  getV2UserCustomerAccountCreditCardInfoHandler,
  putV2UserCustomerAccountCreditCardInfoHandler,
  putV2UserCustomerAccountPersonalInfoHandler,
  getV2UserCustomerAccountProfilePictureInfoHandler,
  putV2UserCustomerAccountProfilePictureInfoHandler,
  postV2UserCustomerAccountResendEmailActivationHandler,
  getV2UserCustomerBillingPeriodsHandler,
  getV2UserCustomerContractsHandler,
  postV2UserCustomerContractsHandler,
  postV2UserCustomerContractsCurrentDisableAutoRenewalHandler,
  postV2UserCustomerContractsCurrentReenableAutoRenewalHandler,
  deleteV2UserCustomerContractsNextHandler,
  getV2UserCustomerFriendsUserIdHandler,
  getV2UserCustomerInvoicesHandler,
  getV2UserCustomerOffersHandler,
  postV2UserCustomerOffersHandler,
  postV2UserCustomerSecurityLogoutHandler,
  getV2UserCustomerStoresHandler,
  postV2UserCustomerStoresHandler,
  getV2UserCustomerStoresStoreIdHandler,
  deleteV2UserCustomerStoresStoreIdHandler,
  patchV2UserCustomerStoresStoreIdHandler,
  getV2UserCustomerStoresStoreIdAlertsHandler,
  postV2UserCustomerStoresStoreIdAlertsHandler,
  getV2UserCustomerStoresStoreIdRightsHandler,
  getV2UserCustomerStoresStoreIdSharesHandler,
  postV2UserCustomerStoresStoreIdSharesHandler,
  deleteV2UserCustomerStoresStoreIdSharesUserIdHandler,
  getV2UserCustomerZendeskTokenHandler,
  getV2UserLegacyTrackingChannelCatalogsIndexHandler,
  getV2UserLegacyTrackingChannelCatalogsChannelCatalogIdHandler,
  postV2UserLegacyTrackingChannelCatalogsChannelCatalogIdMigrateHandler,
  getV2UserLovIndexHandler,
  getV2UserLovListNameHandler,
  getV2UserMarketplacesChannelcatalogsIndexHandler,
  getV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistoryHandler,
  postV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdPublishHandler,
  getV2UserMarketplacesChannelcatalogsChannelCatalogIdPropertiesHandler,
  getV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsHandler,
  postV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsHandler,
  getV2UserMarketplacesOrdersIndexHandler,
  getV2UserMarketplacesOrdersAutomaticTransitionsHandler,
  postV2UserMarketplacesOrdersAutomaticTransitionsHandler,
  postV2UserMarketplacesOrdersBatchesChangeOrdersChangeOrderTypeHandler,
  postV2UserMarketplacesOrdersBatchesClearMerchantOrderInfosHandler,
  postV2UserMarketplacesOrdersBatchesSetMerchantOrderInfosHandler,
  getV2UserMarketplacesOrdersExportationsHandler,
  postV2UserMarketplacesOrdersExportationsHandler,
  postV2UserMarketplacesOrdersHarvestHandler,
  postV2UserMarketplacesOrdersInvoicesGenerateHandler,
  postV2UserMarketplacesOrdersInvoicesGetPdfInvoiceHandler,
  getV2UserMarketplacesOrdersInvoicesSettingsDesignHandler,
  putV2UserMarketplacesOrdersInvoicesSettingsDesignHandler,
  postV2UserMarketplacesOrdersInvoicesSettingsDesignPreviewHandler,
  getV2UserMarketplacesOrdersInvoicesSettingsGeneralHandler,
  putV2UserMarketplacesOrdersInvoicesSettingsGeneralHandler,
  postV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDGenerateHandler,
  postV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDPreviewHandler,
  postV2UserMarketplacesOrdersListFullHandler,
  postV2UserMarketplacesOrdersListLightHandler,
  getV2UserMarketplacesOrdersStatusHandler,
  getV2UserMarketplacesOrdersSubscriptionsIndexHandler,
  getV2UserMarketplacesOrdersSubscriptionsIdHandler,
  postV2UserMarketplacesOrdersSubscriptionsIdHandler,
  deleteV2UserMarketplacesOrdersSubscriptionsIdHandler,
  postV2UserMarketplacesOrdersSubscriptionsIdActivateHandler,
  postV2UserMarketplacesOrdersSubscriptionsIdDeactivateHandler,
  getV2UserMarketplacesOrdersSubscriptionsIdReportingHandler,
  postV2UserMarketplacesOrdersSubscriptionsIdRetryHandler,
  getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHandler,
  headV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHandler,
  postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfoHandler,
  postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvestHandler,
  getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryHandler,
  postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfoHandler,
  postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderTypeHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/public/channels/',
    getV2PublicChannelsIndexHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/public/channels/:countryIsoCode',
    getV2PublicChannelsCountryIsoCodeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/public/lov/',
    getV2PublicLovIndexHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/public/lov/:listName',
    getV2PublicLovListNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/public/security/login',
    postV2PublicSecurityLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/public/security/lostpassword',
    postV2PublicSecurityLostpasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/public/security/register',
    postV2PublicSecurityRegisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/analytics/',
    getV2UserAnalyticsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/analytics/reports/byday',
    postV2UserAnalyticsReportsBydayHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/analytics/tracking/status',
    getV2UserAnalyticsTrackingStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/analytics/:storeId',
    getV2UserAnalyticsStoreIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/all/:actionName',
    postV2UserAnalyticsStoreIdOptimisationsAllActionNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/bycategory/:catalogCategoryId/:actionName',
    postV2UserAnalyticsStoreIdOptimisationsBycategoryCatalogCategoryIdActionNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/bychannel/:channelId/:actionName',
    postV2UserAnalyticsStoreIdOptimisationsBychannelChannelIdActionNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/byproduct/:productId/:actionName',
    postV2UserAnalyticsStoreIdOptimisationsByproductProductIdActionNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/copy',
    postV2UserAnalyticsStoreIdOptimisationsCopyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/:actionName',
    postV2UserAnalyticsStoreIdOptimisationsActionNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/analytics/:storeId/reports/bycategory',
    postV2UserAnalyticsStoreIdReportsBycategoryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/analytics/:storeId/reports/bychannel',
    postV2UserAnalyticsStoreIdReportsBychannelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/analytics/:storeId/reports/byday',
    postV2UserAnalyticsStoreIdReportsBydayHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/analytics/:storeId/reports/byproduct',
    postV2UserAnalyticsStoreIdReportsByproductHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/analytics/:storeId/reports/filters',
    getV2UserAnalyticsStoreIdReportsFiltersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/analytics/:storeId/reports/filters/:reportFilterId',
    getV2UserAnalyticsStoreIdReportsFiltersReportFilterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/user/analytics/:storeId/reports/filters/:reportFilterId',
    putV2UserAnalyticsStoreIdReportsFiltersReportFilterIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/user/analytics/:storeId/reports/filters/:reportFilterId',
    deleteV2UserAnalyticsStoreIdReportsFiltersReportFilterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/analytics/:storeId/rules',
    getV2UserAnalyticsStoreIdRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/analytics/:storeId/rules',
    postV2UserAnalyticsStoreIdRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/analytics/:storeId/rules/executions',
    getV2UserAnalyticsStoreIdRulesExecutionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/analytics/:storeId/rules/run',
    postV2UserAnalyticsStoreIdRulesRunHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/analytics/:storeId/rules/:ruleId',
    getV2UserAnalyticsStoreIdRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/user/analytics/:storeId/rules/:ruleId',
    deleteV2UserAnalyticsStoreIdRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/user/analytics/:storeId/rules/:ruleId',
    patchV2UserAnalyticsStoreIdRulesRuleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/disable',
    postV2UserAnalyticsStoreIdRulesRuleIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/enable',
    postV2UserAnalyticsStoreIdRulesRuleIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/movedown',
    postV2UserAnalyticsStoreIdRulesRuleIdMovedownHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/moveup',
    postV2UserAnalyticsStoreIdRulesRuleIdMoveupHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/run',
    postV2UserAnalyticsStoreIdRulesRuleIdRunHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/analytics/:storeId/tracking/clicks',
    getV2UserAnalyticsStoreIdTrackingClicksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/analytics/:storeId/tracking/externalorders',
    getV2UserAnalyticsStoreIdTrackingExternalordersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/analytics/:storeId/tracking/orders',
    getV2UserAnalyticsStoreIdTrackingOrdersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/analytics/:storeId/tracking/status',
    getV2UserAnalyticsStoreIdTrackingStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/catalogs/',
    getV2UserCatalogsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/catalogs/beezupColumns',
    getV2UserCatalogsBeezupColumnsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/catalogs/importations',
    getV2UserCatalogsImportationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/catalogs/:storeId',
    getV2UserCatalogsStoreIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/catalogs/:storeId/autoImport',
    getV2UserCatalogsStoreIdAutoImportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/user/catalogs/:storeId/autoImport',
    deleteV2UserCatalogsStoreIdAutoImportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/activate',
    postV2UserCatalogsStoreIdAutoImportActivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/pause',
    postV2UserCatalogsStoreIdAutoImportPauseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/resume',
    postV2UserCatalogsStoreIdAutoImportResumeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/scheduling/interval',
    postV2UserCatalogsStoreIdAutoImportSchedulingIntervalHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/scheduling/schedules',
    postV2UserCatalogsStoreIdAutoImportSchedulingSchedulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/start',
    postV2UserCatalogsStoreIdAutoImportStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/catalogs/:storeId/catalogColumns',
    getV2UserCatalogsStoreIdCatalogColumnsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/catalogs/:storeId/catalogColumns/:columnId/rename',
    postV2UserCatalogsStoreIdCatalogColumnsColumnIdRenameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/catalogs/:storeId/categories',
    getV2UserCatalogsStoreIdCategoriesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/catalogs/:storeId/customColumns',
    getV2UserCatalogsStoreIdCustomColumnsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/catalogs/:storeId/customColumns/computeExpression',
    postV2UserCatalogsStoreIdCustomColumnsComputeExpressionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2/user/catalogs/:storeId/customColumns/:columnId',
    putV2UserCatalogsStoreIdCustomColumnsColumnIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/user/catalogs/:storeId/customColumns/:columnId',
    deleteV2UserCatalogsStoreIdCustomColumnsColumnIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/catalogs/:storeId/customColumns/:columnId/expression',
    getV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/user/catalogs/:storeId/customColumns/:columnId/expression',
    putV2UserCatalogsStoreIdCustomColumnsColumnIdExpressionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/catalogs/:storeId/customColumns/:columnId/rename',
    postV2UserCatalogsStoreIdCustomColumnsColumnIdRenameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/catalogs/:storeId/importations',
    getV2UserCatalogsStoreIdImportationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/start',
    postV2UserCatalogsStoreIdImportationsStartHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId',
    getV2UserCatalogsStoreIdImportationsExecutionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/cancel',
    postV2UserCatalogsStoreIdImportationsExecutionIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns',
    getV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId',
    postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/ignore',
    postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdIgnoreHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/map',
    postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdMapHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/reattend',
    postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdReattendHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/unmap',
    postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdUnmapHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/commit',
    postV2UserCatalogsStoreIdImportationsExecutionIdCommitHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/commitColumns',
    postV2UserCatalogsStoreIdImportationsExecutionIdCommitColumnsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/configureRemainingCatalogColumns',
    postV2UserCatalogsStoreIdImportationsExecutionIdConfigureRemainingCatalogColumnsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns',
    getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId',
    putV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId',
    deleteV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId/expression',
    getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpressionHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId/map',
    postV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMapHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId/unmap',
    postV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdUnmapHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/productSamples/:productSampleIndex',
    getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/productSamples/:productSampleIndex/customColumns/:columnId',
    getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/products/list',
    postV2UserCatalogsStoreIdImportationsExecutionIdProductsListHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/report',
    getV2UserCatalogsStoreIdImportationsExecutionIdReportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/technicalProgression',
    getV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgressionHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/user/catalogs/:storeId/inputConfiguration',
    getV2UserCatalogsStoreIdInputConfigurationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/catalogs/:storeId/products',
    getV2UserCatalogsStoreIdProductsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/catalogs/:storeId/products/list',
    postV2UserCatalogsStoreIdProductsListHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/catalogs/:storeId/products/random',
    getV2UserCatalogsStoreIdProductsRandomHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/catalogs/:storeId/products/:productId',
    getV2UserCatalogsStoreIdProductsProductIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/channelCatalogs/',
    getV2UserChannelCatalogsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/channelCatalogs/',
    postV2UserChannelCatalogsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/channelCatalogs/filterOperators',
    getV2UserChannelCatalogsFilterOperatorsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/channelCatalogs/products',
    postV2UserChannelCatalogsProductsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId',
    getV2UserChannelCatalogsChannelCatalogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/user/channelCatalogs/:channelCatalogId',
    deleteV2UserChannelCatalogsChannelCatalogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/categories',
    getV2UserChannelCatalogsChannelCatalogIdCategoriesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/categories/configure',
    postV2UserChannelCatalogsChannelCatalogIdCategoriesConfigureHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/categories/disableMapping',
    postV2UserChannelCatalogsChannelCatalogIdCategoriesDisableMappingHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/categories/reenableMapping',
    postV2UserChannelCatalogsChannelCatalogIdCategoriesReenableMappingHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/columnMappings',
    putV2UserChannelCatalogsChannelCatalogIdColumnMappingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/disable',
    postV2UserChannelCatalogsChannelCatalogIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/enable',
    postV2UserChannelCatalogsChannelCatalogIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/exclusionFilters',
    getV2UserChannelCatalogsChannelCatalogIdExclusionFiltersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/exclusionFilters',
    putV2UserChannelCatalogsChannelCatalogIdExclusionFiltersHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/exportations/cache',
    getV2UserChannelCatalogsChannelCatalogIdExportationsCacheHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/exportations/cache/clear',
    postV2UserChannelCatalogsChannelCatalogIdExportationsCacheClearHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/exportations/history',
    getV2UserChannelCatalogsChannelCatalogIdExportationsHistoryHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products',
    postV2UserChannelCatalogsChannelCatalogIdProductsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/products/counters',
    getV2UserChannelCatalogsChannelCatalogIdProductsCountersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/export',
    postV2UserChannelCatalogsChannelCatalogIdProductsExportHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId',
    getV2UserChannelCatalogsChannelCatalogIdProductsProductIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/disable',
    postV2UserChannelCatalogsChannelCatalogIdProductsProductIdDisableHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides',
    putV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides/copy',
    getV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides/copy',
    postV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides/:channelColumnId',
    deleteV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesChannelColumnIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/reenable',
    postV2UserChannelCatalogsChannelCatalogIdProductsProductIdReenableHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/settings/cost',
    putV2UserChannelCatalogsChannelCatalogIdSettingsCostHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/settings/general',
    putV2UserChannelCatalogsChannelCatalogIdSettingsGeneralHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/user/channels/',
    getV2UserChannelsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/channels/:channelId',
    getV2UserChannelsChannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/channels/:channelId/categories',
    getV2UserChannelsChannelIdCategoriesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/channels/:channelId/columns',
    postV2UserChannelsChannelIdColumnsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/customer/',
    getV2UserCustomerIndexHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/customer/account',
    getV2UserCustomerAccountHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/customer/account/activate',
    postV2UserCustomerAccountActivateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/customer/account/changeEmail',
    postV2UserCustomerAccountChangeEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/customer/account/changePassword',
    postV2UserCustomerAccountChangePasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/user/customer/account/companyInfo',
    putV2UserCustomerAccountCompanyInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/customer/account/creditCardInfo',
    getV2UserCustomerAccountCreditCardInfoHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/user/customer/account/creditCardInfo',
    putV2UserCustomerAccountCreditCardInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/user/customer/account/personalInfo',
    putV2UserCustomerAccountPersonalInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/customer/account/profilePictureInfo',
    getV2UserCustomerAccountProfilePictureInfoHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/user/customer/account/profilePictureInfo',
    putV2UserCustomerAccountProfilePictureInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/customer/account/resendEmailActivation',
    postV2UserCustomerAccountResendEmailActivationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/customer/billingPeriods',
    getV2UserCustomerBillingPeriodsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/customer/contracts',
    getV2UserCustomerContractsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/customer/contracts',
    postV2UserCustomerContractsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/customer/contracts/current/disableAutoRenewal',
    postV2UserCustomerContractsCurrentDisableAutoRenewalHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/customer/contracts/current/reenableAutoRenewal',
    postV2UserCustomerContractsCurrentReenableAutoRenewalHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/user/customer/contracts/next',
    deleteV2UserCustomerContractsNextHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/customer/friends/:userId',
    getV2UserCustomerFriendsUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/customer/invoices',
    getV2UserCustomerInvoicesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/customer/offers',
    getV2UserCustomerOffersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/customer/offers',
    postV2UserCustomerOffersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/customer/security/logout',
    postV2UserCustomerSecurityLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/customer/stores',
    getV2UserCustomerStoresHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/customer/stores',
    postV2UserCustomerStoresHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/customer/stores/:storeId',
    getV2UserCustomerStoresStoreIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/user/customer/stores/:storeId',
    deleteV2UserCustomerStoresStoreIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/user/customer/stores/:storeId',
    patchV2UserCustomerStoresStoreIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/customer/stores/:storeId/alerts',
    getV2UserCustomerStoresStoreIdAlertsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/customer/stores/:storeId/alerts',
    postV2UserCustomerStoresStoreIdAlertsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/customer/stores/:storeId/rights',
    getV2UserCustomerStoresStoreIdRightsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/customer/stores/:storeId/shares',
    getV2UserCustomerStoresStoreIdSharesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/customer/stores/:storeId/shares',
    postV2UserCustomerStoresStoreIdSharesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/user/customer/stores/:storeId/shares/:userId',
    deleteV2UserCustomerStoresStoreIdSharesUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/customer/zendeskToken',
    getV2UserCustomerZendeskTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/legacyTracking/channelCatalogs/',
    getV2UserLegacyTrackingChannelCatalogsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/legacyTracking/channelCatalogs/:channelCatalogId',
    getV2UserLegacyTrackingChannelCatalogsChannelCatalogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/legacyTracking/channelCatalogs/:channelCatalogId/migrate',
    postV2UserLegacyTrackingChannelCatalogsChannelCatalogIdMigrateHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/user/lov/',
    getV2UserLovIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/lov/:listName',
    getV2UserLovListNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/marketplaces/channelcatalogs/',
    getV2UserMarketplacesChannelcatalogsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/marketplaces/channelcatalogs/publications/:marketplaceTechnicalCode/:accountId/history',
    getV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistoryHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/marketplaces/channelcatalogs/publications/:marketplaceTechnicalCode/:accountId/publish',
    postV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdPublishHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/user/marketplaces/channelcatalogs/:channelCatalogId/properties',
    getV2UserMarketplacesChannelcatalogsChannelCatalogIdPropertiesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/user/marketplaces/channelcatalogs/:channelCatalogId/settings',
    getV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/marketplaces/channelcatalogs/:channelCatalogId/settings',
    postV2UserMarketplacesChannelcatalogsChannelCatalogIdSettingsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/user/marketplaces/orders/',
    getV2UserMarketplacesOrdersIndexHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/marketplaces/orders/automaticTransitions',
    getV2UserMarketplacesOrdersAutomaticTransitionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/marketplaces/orders/automaticTransitions',
    postV2UserMarketplacesOrdersAutomaticTransitionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/marketplaces/orders/batches/changeOrders/:changeOrderType',
    postV2UserMarketplacesOrdersBatchesChangeOrdersChangeOrderTypeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/marketplaces/orders/batches/clearMerchantOrderInfos',
    postV2UserMarketplacesOrdersBatchesClearMerchantOrderInfosHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/marketplaces/orders/batches/setMerchantOrderInfos',
    postV2UserMarketplacesOrdersBatchesSetMerchantOrderInfosHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/marketplaces/orders/exportations',
    getV2UserMarketplacesOrdersExportationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/marketplaces/orders/exportations',
    postV2UserMarketplacesOrdersExportationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/marketplaces/orders/harvest',
    postV2UserMarketplacesOrdersHarvestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/generate',
    postV2UserMarketplacesOrdersInvoicesGenerateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/getPdfInvoice',
    postV2UserMarketplacesOrdersInvoicesGetPdfInvoiceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/marketplaces/orders/invoices/settings/design',
    getV2UserMarketplacesOrdersInvoicesSettingsDesignHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/user/marketplaces/orders/invoices/settings/design',
    putV2UserMarketplacesOrdersInvoicesSettingsDesignHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/settings/design/preview',
    postV2UserMarketplacesOrdersInvoicesSettingsDesignPreviewHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/user/marketplaces/orders/invoices/settings/general',
    getV2UserMarketplacesOrdersInvoicesSettingsGeneralHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/user/marketplaces/orders/invoices/settings/general',
    putV2UserMarketplacesOrdersInvoicesSettingsGeneralHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/:marketplaceTechnicalCode/:accountId/:beezUPOrderUUID/generate',
    postV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDGenerateHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/:marketplaceTechnicalCode/:accountId/:beezUPOrderUUID/preview',
    postV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDPreviewHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/marketplaces/orders/list/full',
    postV2UserMarketplacesOrdersListFullHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/marketplaces/orders/list/light',
    postV2UserMarketplacesOrdersListLightHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/marketplaces/orders/status',
    getV2UserMarketplacesOrdersStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/marketplaces/orders/subscriptions/',
    getV2UserMarketplacesOrdersSubscriptionsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/marketplaces/orders/subscriptions/:id',
    getV2UserMarketplacesOrdersSubscriptionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id',
    postV2UserMarketplacesOrdersSubscriptionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/user/marketplaces/orders/subscriptions/:id',
    deleteV2UserMarketplacesOrdersSubscriptionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id/activate',
    postV2UserMarketplacesOrdersSubscriptionsIdActivateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id/deactivate',
    postV2UserMarketplacesOrdersSubscriptionsIdDeactivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/marketplaces/orders/subscriptions/:id/reporting',
    getV2UserMarketplacesOrdersSubscriptionsIdReportingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id/retry',
    postV2UserMarketplacesOrdersSubscriptionsIdRetryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId',
    getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .on(
    'HEAD',
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId',
    headV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/clearMerchantOrderInfo',
    postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfoHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/harvest',
    postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvestHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/history',
    getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/setMerchantOrderInfo',
    postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfoHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/:changeOrderType',
    postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderTypeHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
