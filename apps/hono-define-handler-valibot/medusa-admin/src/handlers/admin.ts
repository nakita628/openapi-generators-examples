import { Hono } from 'hono'
import {
  getAdminApiKeysHandler,
  postAdminApiKeysHandler,
  getAdminApiKeysIdHandler,
  postAdminApiKeysIdHandler,
  deleteAdminApiKeysIdHandler,
  postAdminApiKeysIdRevokeHandler,
  postAdminApiKeysIdSalesChannelsHandler,
  getAdminAuditLogsHandler,
  getAdminAuditLogsIdHandler,
  getAdminCampaignsHandler,
  postAdminCampaignsHandler,
  getAdminCampaignsIdHandler,
  postAdminCampaignsIdHandler,
  deleteAdminCampaignsIdHandler,
  postAdminCampaignsIdPromotionsHandler,
  getAdminClaimsHandler,
  postAdminClaimsHandler,
  getAdminClaimsIdHandler,
  postAdminClaimsIdCancelHandler,
  postAdminClaimsIdClaimItemsHandler,
  postAdminClaimsIdClaimItemsActionIdHandler,
  deleteAdminClaimsIdClaimItemsActionIdHandler,
  postAdminClaimsIdInboundItemsHandler,
  postAdminClaimsIdInboundItemsActionIdHandler,
  deleteAdminClaimsIdInboundItemsActionIdHandler,
  postAdminClaimsIdInboundShippingMethodHandler,
  postAdminClaimsIdInboundShippingMethodActionIdHandler,
  deleteAdminClaimsIdInboundShippingMethodActionIdHandler,
  postAdminClaimsIdOutboundItemsHandler,
  postAdminClaimsIdOutboundItemsActionIdHandler,
  deleteAdminClaimsIdOutboundItemsActionIdHandler,
  postAdminClaimsIdOutboundShippingMethodHandler,
  postAdminClaimsIdOutboundShippingMethodActionIdHandler,
  deleteAdminClaimsIdOutboundShippingMethodActionIdHandler,
  postAdminClaimsIdRequestHandler,
  deleteAdminClaimsIdRequestHandler,
  getAdminCollectionsHandler,
  postAdminCollectionsHandler,
  getAdminCollectionsIdHandler,
  postAdminCollectionsIdHandler,
  deleteAdminCollectionsIdHandler,
  postAdminCollectionsIdProductsHandler,
  getAdminCurrenciesHandler,
  getAdminCurrenciesCodeHandler,
  getAdminCustomerGroupsHandler,
  postAdminCustomerGroupsHandler,
  getAdminCustomerGroupsIdHandler,
  postAdminCustomerGroupsIdHandler,
  deleteAdminCustomerGroupsIdHandler,
  postAdminCustomerGroupsIdCustomersHandler,
  getAdminCustomersHandler,
  postAdminCustomersHandler,
  postAdminCustomersExportHandler,
  getAdminCustomersIdHandler,
  postAdminCustomersIdHandler,
  deleteAdminCustomersIdHandler,
  getAdminCustomersIdAddressesHandler,
  postAdminCustomersIdAddressesHandler,
  getAdminCustomersIdAddressesAddressIdHandler,
  postAdminCustomersIdAddressesAddressIdHandler,
  deleteAdminCustomersIdAddressesAddressIdHandler,
  postAdminCustomersIdCustomerGroupsHandler,
  getAdminDraftOrdersHandler,
  postAdminDraftOrdersHandler,
  getAdminDraftOrdersIdHandler,
  postAdminDraftOrdersIdHandler,
  deleteAdminDraftOrdersIdHandler,
  postAdminDraftOrdersIdConvertToOrderHandler,
  postAdminDraftOrdersIdEditHandler,
  deleteAdminDraftOrdersIdEditHandler,
  postAdminDraftOrdersIdEditConfirmHandler,
  postAdminDraftOrdersIdEditItemsHandler,
  postAdminDraftOrdersIdEditItemsItemItemIdHandler,
  postAdminDraftOrdersIdEditItemsActionIdHandler,
  deleteAdminDraftOrdersIdEditItemsActionIdHandler,
  postAdminDraftOrdersIdEditPromotionsHandler,
  deleteAdminDraftOrdersIdEditPromotionsHandler,
  postAdminDraftOrdersIdEditRequestHandler,
  postAdminDraftOrdersIdEditShippingMethodsHandler,
  postAdminDraftOrdersIdEditShippingMethodsMethodMethodIdHandler,
  deleteAdminDraftOrdersIdEditShippingMethodsMethodMethodIdHandler,
  postAdminDraftOrdersIdEditShippingMethodsActionIdHandler,
  deleteAdminDraftOrdersIdEditShippingMethodsActionIdHandler,
  getAdminExchangesHandler,
  postAdminExchangesHandler,
  getAdminExchangesIdHandler,
  postAdminExchangesIdCancelHandler,
  postAdminExchangesIdInboundItemsHandler,
  postAdminExchangesIdInboundItemsActionIdHandler,
  deleteAdminExchangesIdInboundItemsActionIdHandler,
  postAdminExchangesIdInboundShippingMethodHandler,
  postAdminExchangesIdInboundShippingMethodActionIdHandler,
  deleteAdminExchangesIdInboundShippingMethodActionIdHandler,
  postAdminExchangesIdOutboundItemsHandler,
  postAdminExchangesIdOutboundItemsActionIdHandler,
  deleteAdminExchangesIdOutboundItemsActionIdHandler,
  postAdminExchangesIdOutboundShippingMethodHandler,
  postAdminExchangesIdOutboundShippingMethodActionIdHandler,
  deleteAdminExchangesIdOutboundShippingMethodActionIdHandler,
  postAdminExchangesIdRequestHandler,
  deleteAdminExchangesIdRequestHandler,
  getAdminFeatureFlagsHandler,
  getAdminFulfillmentProvidersHandler,
  getAdminFulfillmentProvidersIdOptionsHandler,
  deleteAdminFulfillmentSetsIdHandler,
  postAdminFulfillmentSetsIdServiceZonesHandler,
  getAdminFulfillmentSetsIdServiceZonesZoneIdHandler,
  postAdminFulfillmentSetsIdServiceZonesZoneIdHandler,
  deleteAdminFulfillmentSetsIdServiceZonesZoneIdHandler,
  postAdminFulfillmentsHandler,
  postAdminFulfillmentsIdCancelHandler,
  postAdminFulfillmentsIdShipmentHandler,
  getAdminGiftCardsHandler,
  postAdminGiftCardsHandler,
  getAdminGiftCardsIdHandler,
  postAdminGiftCardsIdHandler,
  getAdminGiftCardsIdOrdersHandler,
  getAdminIndexDetailsHandler,
  postAdminIndexSyncHandler,
  getAdminInventoryItemsHandler,
  postAdminInventoryItemsHandler,
  postAdminInventoryItemsExportHandler,
  postAdminInventoryItemsLocationLevelsBatchHandler,
  getAdminInventoryItemsIdHandler,
  postAdminInventoryItemsIdHandler,
  deleteAdminInventoryItemsIdHandler,
  getAdminInventoryItemsIdLocationLevelsHandler,
  postAdminInventoryItemsIdLocationLevelsHandler,
  postAdminInventoryItemsIdLocationLevelsBatchHandler,
  postAdminInventoryItemsIdLocationLevelsLocationIdHandler,
  deleteAdminInventoryItemsIdLocationLevelsLocationIdHandler,
  getAdminInvitesHandler,
  postAdminInvitesHandler,
  postAdminInvitesAcceptHandler,
  getAdminInvitesIdHandler,
  deleteAdminInvitesIdHandler,
  postAdminInvitesIdResendHandler,
  getAdminLayoutsConfigurationsHandler,
  getAdminLayoutsZoneConfigurationHandler,
  postAdminLayoutsZoneConfigurationHandler,
  deleteAdminLayoutsZoneConfigurationHandler,
  getAdminLocalesHandler,
  getAdminLocalesCodeHandler,
  getAdminModulesHandler,
  getAdminNotificationsHandler,
  getAdminNotificationsIdHandler,
  postAdminOrderChangesIdHandler,
  postAdminOrderEditsHandler,
  deleteAdminOrderEditsIdHandler,
  postAdminOrderEditsIdConfirmHandler,
  postAdminOrderEditsIdItemsHandler,
  postAdminOrderEditsIdItemsItemItemIdHandler,
  postAdminOrderEditsIdItemsActionIdHandler,
  deleteAdminOrderEditsIdItemsActionIdHandler,
  postAdminOrderEditsIdRequestHandler,
  postAdminOrderEditsIdShippingMethodHandler,
  postAdminOrderEditsIdShippingMethodActionIdHandler,
  deleteAdminOrderEditsIdShippingMethodActionIdHandler,
  getAdminOrdersHandler,
  postAdminOrdersExportHandler,
  getAdminOrdersIdHandler,
  postAdminOrdersIdHandler,
  postAdminOrdersIdArchiveHandler,
  postAdminOrdersIdCancelHandler,
  getAdminOrdersIdChangesHandler,
  postAdminOrdersIdCompleteHandler,
  postAdminOrdersIdCreditLinesHandler,
  postAdminOrdersIdFulfillmentsHandler,
  postAdminOrdersIdFulfillmentsFulfillmentIdCancelHandler,
  postAdminOrdersIdFulfillmentsFulfillmentIdMarkAsDeliveredHandler,
  postAdminOrdersIdFulfillmentsFulfillmentIdShipmentsHandler,
  getAdminOrdersIdLineItemsHandler,
  postAdminOrdersIdPaymentSessionsAuthorizeHandler,
  getAdminOrdersIdPreviewHandler,
  getAdminOrdersIdShippingOptionsHandler,
  postAdminOrdersIdTransferHandler,
  postAdminOrdersIdTransferCancelHandler,
  postAdminOrdersIdTransferGuestHandler,
  postAdminPaymentCollectionsHandler,
  deleteAdminPaymentCollectionsIdHandler,
  postAdminPaymentCollectionsIdMarkAsPaidHandler,
  postAdminPaymentCollectionsIdPaymentSessionsHandler,
  getAdminPaymentsHandler,
  getAdminPaymentsPaymentProvidersHandler,
  getAdminPaymentsIdHandler,
  postAdminPaymentsIdCaptureHandler,
  postAdminPaymentsIdRefundHandler,
  getAdminPluginsHandler,
  getAdminPriceListsHandler,
  postAdminPriceListsHandler,
  getAdminPriceListsIdHandler,
  postAdminPriceListsIdHandler,
  deleteAdminPriceListsIdHandler,
  getAdminPriceListsIdPricesHandler,
  postAdminPriceListsIdPricesBatchHandler,
  postAdminPriceListsIdProductsHandler,
  getAdminPricePreferencesHandler,
  postAdminPricePreferencesHandler,
  getAdminPricePreferencesIdHandler,
  postAdminPricePreferencesIdHandler,
  deleteAdminPricePreferencesIdHandler,
  getAdminProductCategoriesHandler,
  postAdminProductCategoriesHandler,
  getAdminProductCategoriesIdHandler,
  postAdminProductCategoriesIdHandler,
  deleteAdminProductCategoriesIdHandler,
  postAdminProductCategoriesIdProductsHandler,
  getAdminProductOptionsHandler,
  postAdminProductOptionsHandler,
  getAdminProductOptionsIdHandler,
  postAdminProductOptionsIdHandler,
  deleteAdminProductOptionsIdHandler,
  getAdminProductOptionsIdValuesHandler,
  getAdminProductOptionsIdValuesValueIdHandler,
  postAdminProductOptionsIdValuesValueIdHandler,
  deleteAdminProductOptionsIdValuesValueIdHandler,
  getAdminProductTagsHandler,
  postAdminProductTagsHandler,
  getAdminProductTagsIdHandler,
  postAdminProductTagsIdHandler,
  deleteAdminProductTagsIdHandler,
  getAdminProductTypesHandler,
  postAdminProductTypesHandler,
  getAdminProductTypesIdHandler,
  postAdminProductTypesIdHandler,
  deleteAdminProductTypesIdHandler,
  getAdminProductVariantsHandler,
  getAdminProductsHandler,
  postAdminProductsHandler,
  postAdminProductsBatchHandler,
  postAdminProductsExportHandler,
  postAdminProductsImportHandler,
  postAdminProductsImportTransactionIdConfirmHandler,
  postAdminProductsImportsHandler,
  postAdminProductsImportsTransactionIdConfirmHandler,
  getAdminProductsIdHandler,
  postAdminProductsIdHandler,
  deleteAdminProductsIdHandler,
  postAdminProductsIdImagesImageIdVariantsBatchHandler,
  getAdminProductsIdOptionsHandler,
  postAdminProductsIdOptionsBatchHandler,
  getAdminProductsIdVariantsHandler,
  postAdminProductsIdVariantsHandler,
  postAdminProductsIdVariantsBatchHandler,
  postAdminProductsIdVariantsInventoryItemsBatchHandler,
  getAdminProductsIdVariantsVariantIdHandler,
  postAdminProductsIdVariantsVariantIdHandler,
  deleteAdminProductsIdVariantsVariantIdHandler,
  postAdminProductsIdVariantsVariantIdImagesBatchHandler,
  postAdminProductsIdVariantsVariantIdInventoryItemsHandler,
  postAdminProductsIdVariantsVariantIdInventoryItemsInventoryItemIdHandler,
  deleteAdminProductsIdVariantsVariantIdInventoryItemsInventoryItemIdHandler,
  getAdminPromotionsHandler,
  postAdminPromotionsHandler,
  getAdminPromotionsRuleAttributeOptionsRuleTypeHandler,
  getAdminPromotionsRuleValueOptionsRuleTypeRuleAttributeIdHandler,
  getAdminPromotionsIdHandler,
  postAdminPromotionsIdHandler,
  deleteAdminPromotionsIdHandler,
  postAdminPromotionsIdBuyRulesBatchHandler,
  postAdminPromotionsIdRulesBatchHandler,
  postAdminPromotionsIdTargetRulesBatchHandler,
  getAdminPromotionsIdRuleTypeHandler,
  getAdminPropertyLabelsHandler,
  postAdminPropertyLabelsHandler,
  postAdminPropertyLabelsBatchHandler,
  getAdminPropertyLabelsIdHandler,
  postAdminPropertyLabelsIdHandler,
  deleteAdminPropertyLabelsIdHandler,
  getAdminRefundReasonsHandler,
  postAdminRefundReasonsHandler,
  getAdminRefundReasonsIdHandler,
  postAdminRefundReasonsIdHandler,
  deleteAdminRefundReasonsIdHandler,
  getAdminRegionsHandler,
  postAdminRegionsHandler,
  getAdminRegionsIdHandler,
  postAdminRegionsIdHandler,
  deleteAdminRegionsIdHandler,
  getAdminReservationsHandler,
  postAdminReservationsHandler,
  getAdminReservationsIdHandler,
  postAdminReservationsIdHandler,
  deleteAdminReservationsIdHandler,
  getAdminReturnReasonsHandler,
  postAdminReturnReasonsHandler,
  getAdminReturnReasonsIdHandler,
  postAdminReturnReasonsIdHandler,
  deleteAdminReturnReasonsIdHandler,
  getAdminReturnsHandler,
  postAdminReturnsHandler,
  getAdminReturnsIdHandler,
  postAdminReturnsIdHandler,
  postAdminReturnsIdCancelHandler,
  postAdminReturnsIdDismissItemsHandler,
  postAdminReturnsIdDismissItemsActionIdHandler,
  deleteAdminReturnsIdDismissItemsActionIdHandler,
  postAdminReturnsIdReceiveHandler,
  deleteAdminReturnsIdReceiveHandler,
  postAdminReturnsIdReceiveItemsHandler,
  postAdminReturnsIdReceiveItemsActionIdHandler,
  deleteAdminReturnsIdReceiveItemsActionIdHandler,
  postAdminReturnsIdReceiveConfirmHandler,
  postAdminReturnsIdRequestHandler,
  deleteAdminReturnsIdRequestHandler,
  postAdminReturnsIdRequestItemsHandler,
  postAdminReturnsIdRequestItemsActionIdHandler,
  deleteAdminReturnsIdRequestItemsActionIdHandler,
  postAdminReturnsIdShippingMethodHandler,
  postAdminReturnsIdShippingMethodActionIdHandler,
  deleteAdminReturnsIdShippingMethodActionIdHandler,
  getAdminSalesChannelsHandler,
  postAdminSalesChannelsHandler,
  getAdminSalesChannelsIdHandler,
  postAdminSalesChannelsIdHandler,
  deleteAdminSalesChannelsIdHandler,
  postAdminSalesChannelsIdProductsHandler,
  getAdminSearchHandler,
  getAdminSearchIndexesHandler,
  deleteAdminSearchIndexesIdHandler,
  postAdminSearchIndexesIdReindexHandler,
  getAdminShippingOptionTypesHandler,
  postAdminShippingOptionTypesHandler,
  getAdminShippingOptionTypesIdHandler,
  postAdminShippingOptionTypesIdHandler,
  deleteAdminShippingOptionTypesIdHandler,
  getAdminShippingOptionsHandler,
  postAdminShippingOptionsHandler,
  getAdminShippingOptionsIdHandler,
  postAdminShippingOptionsIdHandler,
  deleteAdminShippingOptionsIdHandler,
  postAdminShippingOptionsIdRulesBatchHandler,
  getAdminShippingProfilesHandler,
  postAdminShippingProfilesHandler,
  getAdminShippingProfilesIdHandler,
  postAdminShippingProfilesIdHandler,
  deleteAdminShippingProfilesIdHandler,
  getAdminStockLocationsHandler,
  postAdminStockLocationsHandler,
  getAdminStockLocationsIdHandler,
  postAdminStockLocationsIdHandler,
  deleteAdminStockLocationsIdHandler,
  postAdminStockLocationsIdFulfillmentProvidersHandler,
  postAdminStockLocationsIdFulfillmentSetsHandler,
  postAdminStockLocationsIdSalesChannelsHandler,
  getAdminStoreCreditAccountsHandler,
  postAdminStoreCreditAccountsHandler,
  getAdminStoreCreditAccountsIdHandler,
  postAdminStoreCreditAccountsIdCreditHandler,
  postAdminStoreCreditAccountsIdDebitHandler,
  getAdminStoreCreditAccountsIdTransactionsHandler,
  getAdminStoresHandler,
  getAdminStoresIdHandler,
  postAdminStoresIdHandler,
  getAdminTaxProvidersHandler,
  getAdminTaxRatesHandler,
  postAdminTaxRatesHandler,
  getAdminTaxRatesIdHandler,
  postAdminTaxRatesIdHandler,
  deleteAdminTaxRatesIdHandler,
  postAdminTaxRatesIdRulesHandler,
  deleteAdminTaxRatesIdRulesRuleIdHandler,
  getAdminTaxRegionsHandler,
  postAdminTaxRegionsHandler,
  getAdminTaxRegionsIdHandler,
  postAdminTaxRegionsIdHandler,
  deleteAdminTaxRegionsIdHandler,
  getAdminTranslationsHandler,
  postAdminTranslationsBatchHandler,
  getAdminTranslationsEntitiesHandler,
  getAdminTranslationsSettingsHandler,
  postAdminTranslationsSettingsBatchHandler,
  getAdminTranslationsStatisticsHandler,
  postAdminUploadsHandler,
  postAdminUploadsPresignedUrlsHandler,
  getAdminUploadsIdHandler,
  deleteAdminUploadsIdHandler,
  getAdminUsersHandler,
  getAdminUsersMeHandler,
  postAdminUsersMeHandler,
  getAdminUsersIdHandler,
  postAdminUsersIdHandler,
  deleteAdminUsersIdHandler,
  getAdminUsersIdAuthProvidersHandler,
  postAdminUsersIdResetPasswordHandler,
  getAdminUsersIdRolesHandler,
  postAdminUsersIdRolesHandler,
  deleteAdminUsersIdRolesHandler,
  deleteAdminUsersIdRolesRoleIdHandler,
  getAdminViewsEntitiesHandler,
  getAdminViewsEntityColumnsHandler,
  getAdminViewsEntityConfigurationsHandler,
  postAdminViewsEntityConfigurationsHandler,
  getAdminViewsEntityConfigurationsActiveHandler,
  postAdminViewsEntityConfigurationsActiveHandler,
  getAdminViewsEntityConfigurationsIdHandler,
  postAdminViewsEntityConfigurationsIdHandler,
  deleteAdminViewsEntityConfigurationsIdHandler,
  getAdminWorkflowsExecutionsHandler,
  getAdminWorkflowsExecutionsIdHandler,
  postAdminWorkflowsExecutionsWorkflowIdRunHandler,
  postAdminWorkflowsExecutionsWorkflowIdStepsFailureHandler,
  postAdminWorkflowsExecutionsWorkflowIdStepsSuccessHandler,
  getAdminWorkflowsExecutionsWorkflowIdSubscribeHandler,
  getAdminWorkflowsExecutionsWorkflowIdTransactionIdHandler,
  getAdminWorkflowsExecutionsWorkflowIdTransactionIdSubscribeHandler,
} from '../routes'

export const adminHandler = new Hono()
  .get(
    '/admin/api-keys',
    getAdminApiKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/api-keys',
    postAdminApiKeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/api-keys/:id',
    getAdminApiKeysIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/api-keys/:id',
    postAdminApiKeysIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/api-keys/:id',
    deleteAdminApiKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/api-keys/:id/revoke',
    postAdminApiKeysIdRevokeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/api-keys/:id/sales-channels',
    postAdminApiKeysIdSalesChannelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/audit-logs',
    getAdminAuditLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/audit-logs/:id',
    getAdminAuditLogsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/campaigns',
    getAdminCampaignsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/campaigns',
    postAdminCampaignsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/campaigns/:id',
    getAdminCampaignsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/campaigns/:id',
    postAdminCampaignsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/campaigns/:id',
    deleteAdminCampaignsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/campaigns/:id/promotions',
    postAdminCampaignsIdPromotionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/claims',
    getAdminClaimsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/claims',
    postAdminClaimsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/claims/:id',
    getAdminClaimsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/claims/:id/cancel',
    postAdminClaimsIdCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/claims/:id/claim-items',
    postAdminClaimsIdClaimItemsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/claims/:id/claim-items/:action_id',
    postAdminClaimsIdClaimItemsActionIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/claims/:id/claim-items/:action_id',
    deleteAdminClaimsIdClaimItemsActionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/claims/:id/inbound/items',
    postAdminClaimsIdInboundItemsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/claims/:id/inbound/items/:action_id',
    postAdminClaimsIdInboundItemsActionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/claims/:id/inbound/items/:action_id',
    deleteAdminClaimsIdInboundItemsActionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/claims/:id/inbound/shipping-method',
    postAdminClaimsIdInboundShippingMethodHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/claims/:id/inbound/shipping-method/:action_id',
    postAdminClaimsIdInboundShippingMethodActionIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/claims/:id/inbound/shipping-method/:action_id',
    deleteAdminClaimsIdInboundShippingMethodActionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/claims/:id/outbound/items',
    postAdminClaimsIdOutboundItemsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/claims/:id/outbound/items/:action_id',
    postAdminClaimsIdOutboundItemsActionIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/claims/:id/outbound/items/:action_id',
    deleteAdminClaimsIdOutboundItemsActionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/claims/:id/outbound/shipping-method',
    postAdminClaimsIdOutboundShippingMethodHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/claims/:id/outbound/shipping-method/:action_id',
    postAdminClaimsIdOutboundShippingMethodActionIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/claims/:id/outbound/shipping-method/:action_id',
    deleteAdminClaimsIdOutboundShippingMethodActionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/claims/:id/request',
    postAdminClaimsIdRequestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/claims/:id/request',
    deleteAdminClaimsIdRequestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/collections',
    getAdminCollectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/collections',
    postAdminCollectionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/collections/:id',
    getAdminCollectionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/collections/:id',
    postAdminCollectionsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/collections/:id',
    deleteAdminCollectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/collections/:id/products',
    postAdminCollectionsIdProductsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/currencies',
    getAdminCurrenciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/currencies/:code',
    getAdminCurrenciesCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/customer-groups',
    getAdminCustomerGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/customer-groups',
    postAdminCustomerGroupsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/customer-groups/:id',
    getAdminCustomerGroupsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/customer-groups/:id',
    postAdminCustomerGroupsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/customer-groups/:id',
    deleteAdminCustomerGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/customer-groups/:id/customers',
    postAdminCustomerGroupsIdCustomersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/customers',
    getAdminCustomersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/customers',
    postAdminCustomersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/customers/export',
    postAdminCustomersExportHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/customers/:id',
    getAdminCustomersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/customers/:id',
    postAdminCustomersIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/customers/:id',
    deleteAdminCustomersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/customers/:id/addresses',
    getAdminCustomersIdAddressesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/customers/:id/addresses',
    postAdminCustomersIdAddressesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/customers/:id/addresses/:address_id',
    getAdminCustomersIdAddressesAddressIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/customers/:id/addresses/:address_id',
    postAdminCustomersIdAddressesAddressIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/customers/:id/addresses/:address_id',
    deleteAdminCustomersIdAddressesAddressIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/customers/:id/customer-groups',
    postAdminCustomersIdCustomerGroupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/draft-orders',
    getAdminDraftOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/draft-orders',
    postAdminDraftOrdersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/draft-orders/:id',
    getAdminDraftOrdersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/draft-orders/:id',
    postAdminDraftOrdersIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/draft-orders/:id',
    deleteAdminDraftOrdersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/draft-orders/:id/convert-to-order',
    postAdminDraftOrdersIdConvertToOrderHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/draft-orders/:id/edit',
    postAdminDraftOrdersIdEditHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/draft-orders/:id/edit',
    deleteAdminDraftOrdersIdEditHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/draft-orders/:id/edit/confirm',
    postAdminDraftOrdersIdEditConfirmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/draft-orders/:id/edit/items',
    postAdminDraftOrdersIdEditItemsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/draft-orders/:id/edit/items/item/:item_id',
    postAdminDraftOrdersIdEditItemsItemItemIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/draft-orders/:id/edit/items/:action_id',
    postAdminDraftOrdersIdEditItemsActionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/draft-orders/:id/edit/items/:action_id',
    deleteAdminDraftOrdersIdEditItemsActionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/draft-orders/:id/edit/promotions',
    postAdminDraftOrdersIdEditPromotionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/draft-orders/:id/edit/promotions',
    deleteAdminDraftOrdersIdEditPromotionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/draft-orders/:id/edit/request',
    postAdminDraftOrdersIdEditRequestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/draft-orders/:id/edit/shipping-methods',
    postAdminDraftOrdersIdEditShippingMethodsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/draft-orders/:id/edit/shipping-methods/method/:method_id',
    postAdminDraftOrdersIdEditShippingMethodsMethodMethodIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/draft-orders/:id/edit/shipping-methods/method/:method_id',
    deleteAdminDraftOrdersIdEditShippingMethodsMethodMethodIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/draft-orders/:id/edit/shipping-methods/:action_id',
    postAdminDraftOrdersIdEditShippingMethodsActionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/draft-orders/:id/edit/shipping-methods/:action_id',
    deleteAdminDraftOrdersIdEditShippingMethodsActionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/exchanges',
    getAdminExchangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/exchanges',
    postAdminExchangesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/exchanges/:id',
    getAdminExchangesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/exchanges/:id/cancel',
    postAdminExchangesIdCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/exchanges/:id/inbound/items',
    postAdminExchangesIdInboundItemsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/exchanges/:id/inbound/items/:action_id',
    postAdminExchangesIdInboundItemsActionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/exchanges/:id/inbound/items/:action_id',
    deleteAdminExchangesIdInboundItemsActionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/exchanges/:id/inbound/shipping-method',
    postAdminExchangesIdInboundShippingMethodHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/exchanges/:id/inbound/shipping-method/:action_id',
    postAdminExchangesIdInboundShippingMethodActionIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/exchanges/:id/inbound/shipping-method/:action_id',
    deleteAdminExchangesIdInboundShippingMethodActionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/exchanges/:id/outbound/items',
    postAdminExchangesIdOutboundItemsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/exchanges/:id/outbound/items/:action_id',
    postAdminExchangesIdOutboundItemsActionIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/exchanges/:id/outbound/items/:action_id',
    deleteAdminExchangesIdOutboundItemsActionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/exchanges/:id/outbound/shipping-method',
    postAdminExchangesIdOutboundShippingMethodHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/exchanges/:id/outbound/shipping-method/:action_id',
    postAdminExchangesIdOutboundShippingMethodActionIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/exchanges/:id/outbound/shipping-method/:action_id',
    deleteAdminExchangesIdOutboundShippingMethodActionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/exchanges/:id/request',
    postAdminExchangesIdRequestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/exchanges/:id/request',
    deleteAdminExchangesIdRequestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/feature-flags',
    getAdminFeatureFlagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/fulfillment-providers',
    getAdminFulfillmentProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/fulfillment-providers/:id/options',
    getAdminFulfillmentProvidersIdOptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/fulfillment-sets/:id',
    deleteAdminFulfillmentSetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/fulfillment-sets/:id/service-zones',
    postAdminFulfillmentSetsIdServiceZonesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/fulfillment-sets/:id/service-zones/:zone_id',
    getAdminFulfillmentSetsIdServiceZonesZoneIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/fulfillment-sets/:id/service-zones/:zone_id',
    postAdminFulfillmentSetsIdServiceZonesZoneIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/fulfillment-sets/:id/service-zones/:zone_id',
    deleteAdminFulfillmentSetsIdServiceZonesZoneIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/fulfillments',
    postAdminFulfillmentsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/fulfillments/:id/cancel',
    postAdminFulfillmentsIdCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/fulfillments/:id/shipment',
    postAdminFulfillmentsIdShipmentHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/gift-cards',
    getAdminGiftCardsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/gift-cards',
    postAdminGiftCardsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/gift-cards/:id',
    getAdminGiftCardsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/gift-cards/:id',
    postAdminGiftCardsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/gift-cards/:id/orders',
    getAdminGiftCardsIdOrdersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/index/details',
    getAdminIndexDetailsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/index/sync',
    postAdminIndexSyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/inventory-items',
    getAdminInventoryItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/inventory-items',
    postAdminInventoryItemsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/inventory-items/export',
    postAdminInventoryItemsExportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/inventory-items/location-levels/batch',
    postAdminInventoryItemsLocationLevelsBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/inventory-items/:id',
    getAdminInventoryItemsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/inventory-items/:id',
    postAdminInventoryItemsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/inventory-items/:id',
    deleteAdminInventoryItemsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/inventory-items/:id/location-levels',
    getAdminInventoryItemsIdLocationLevelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/inventory-items/:id/location-levels',
    postAdminInventoryItemsIdLocationLevelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/inventory-items/:id/location-levels/batch',
    postAdminInventoryItemsIdLocationLevelsBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/inventory-items/:id/location-levels/:location_id',
    postAdminInventoryItemsIdLocationLevelsLocationIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/inventory-items/:id/location-levels/:location_id',
    deleteAdminInventoryItemsIdLocationLevelsLocationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/invites',
    getAdminInvitesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/invites',
    postAdminInvitesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/invites/accept',
    postAdminInvitesAcceptHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/invites/:id',
    getAdminInvitesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/invites/:id',
    deleteAdminInvitesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/invites/:id/resend',
    postAdminInvitesIdResendHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/layouts/configurations',
    getAdminLayoutsConfigurationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/layouts/:zone/configuration',
    getAdminLayoutsZoneConfigurationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/layouts/:zone/configuration',
    postAdminLayoutsZoneConfigurationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/layouts/:zone/configuration',
    deleteAdminLayoutsZoneConfigurationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/locales',
    getAdminLocalesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/locales/:code',
    getAdminLocalesCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/modules',
    getAdminModulesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/notifications',
    getAdminNotificationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/notifications/:id',
    getAdminNotificationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/order-changes/:id',
    postAdminOrderChangesIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/order-edits',
    postAdminOrderEditsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/order-edits/:id',
    deleteAdminOrderEditsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/order-edits/:id/confirm',
    postAdminOrderEditsIdConfirmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/order-edits/:id/items',
    postAdminOrderEditsIdItemsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/order-edits/:id/items/item/:item_id',
    postAdminOrderEditsIdItemsItemItemIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/order-edits/:id/items/:action_id',
    postAdminOrderEditsIdItemsActionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/order-edits/:id/items/:action_id',
    deleteAdminOrderEditsIdItemsActionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/order-edits/:id/request',
    postAdminOrderEditsIdRequestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/order-edits/:id/shipping-method',
    postAdminOrderEditsIdShippingMethodHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/order-edits/:id/shipping-method/:action_id',
    postAdminOrderEditsIdShippingMethodActionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/order-edits/:id/shipping-method/:action_id',
    deleteAdminOrderEditsIdShippingMethodActionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/orders',
    getAdminOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/orders/export',
    postAdminOrdersExportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/orders/:id',
    getAdminOrdersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/orders/:id',
    postAdminOrdersIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/orders/:id/archive',
    postAdminOrdersIdArchiveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/orders/:id/cancel',
    postAdminOrdersIdCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/orders/:id/changes',
    getAdminOrdersIdChangesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/orders/:id/complete',
    postAdminOrdersIdCompleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/orders/:id/credit-lines',
    postAdminOrdersIdCreditLinesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/orders/:id/fulfillments',
    postAdminOrdersIdFulfillmentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/orders/:id/fulfillments/:fulfillment_id/cancel',
    postAdminOrdersIdFulfillmentsFulfillmentIdCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/orders/:id/fulfillments/:fulfillment_id/mark-as-delivered',
    postAdminOrdersIdFulfillmentsFulfillmentIdMarkAsDeliveredHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/orders/:id/fulfillments/:fulfillment_id/shipments',
    postAdminOrdersIdFulfillmentsFulfillmentIdShipmentsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/orders/:id/line-items',
    getAdminOrdersIdLineItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/orders/:id/payment-sessions/authorize',
    postAdminOrdersIdPaymentSessionsAuthorizeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/orders/:id/preview',
    getAdminOrdersIdPreviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/orders/:id/shipping-options',
    getAdminOrdersIdShippingOptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/orders/:id/transfer',
    postAdminOrdersIdTransferHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/orders/:id/transfer/cancel',
    postAdminOrdersIdTransferCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/orders/:id/transfer/guest',
    postAdminOrdersIdTransferGuestHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/payment-collections',
    postAdminPaymentCollectionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/payment-collections/:id',
    deleteAdminPaymentCollectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/payment-collections/:id/mark-as-paid',
    postAdminPaymentCollectionsIdMarkAsPaidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/payment-collections/:id/payment-sessions',
    postAdminPaymentCollectionsIdPaymentSessionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/payments',
    getAdminPaymentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/payments/payment-providers',
    getAdminPaymentsPaymentProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/payments/:id',
    getAdminPaymentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/payments/:id/capture',
    postAdminPaymentsIdCaptureHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/payments/:id/refund',
    postAdminPaymentsIdRefundHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/plugins',
    getAdminPluginsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/price-lists',
    getAdminPriceListsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/price-lists',
    postAdminPriceListsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/price-lists/:id',
    getAdminPriceListsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/price-lists/:id',
    postAdminPriceListsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/price-lists/:id',
    deleteAdminPriceListsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/price-lists/:id/prices',
    getAdminPriceListsIdPricesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/price-lists/:id/prices/batch',
    postAdminPriceListsIdPricesBatchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/price-lists/:id/products',
    postAdminPriceListsIdProductsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/price-preferences',
    getAdminPricePreferencesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/price-preferences',
    postAdminPricePreferencesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/price-preferences/:id',
    getAdminPricePreferencesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/price-preferences/:id',
    postAdminPricePreferencesIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/price-preferences/:id',
    deleteAdminPricePreferencesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/product-categories',
    getAdminProductCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/product-categories',
    postAdminProductCategoriesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/product-categories/:id',
    getAdminProductCategoriesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/product-categories/:id',
    postAdminProductCategoriesIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/product-categories/:id',
    deleteAdminProductCategoriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/product-categories/:id/products',
    postAdminProductCategoriesIdProductsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/product-options',
    getAdminProductOptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/product-options',
    postAdminProductOptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/product-options/:id',
    getAdminProductOptionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/product-options/:id',
    postAdminProductOptionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/product-options/:id',
    deleteAdminProductOptionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/product-options/:id/values',
    getAdminProductOptionsIdValuesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/product-options/:id/values/:value_id',
    getAdminProductOptionsIdValuesValueIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/product-options/:id/values/:value_id',
    postAdminProductOptionsIdValuesValueIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/product-options/:id/values/:value_id',
    deleteAdminProductOptionsIdValuesValueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/product-tags',
    getAdminProductTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/product-tags',
    postAdminProductTagsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/product-tags/:id',
    getAdminProductTagsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/product-tags/:id',
    postAdminProductTagsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/product-tags/:id',
    deleteAdminProductTagsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/product-types',
    getAdminProductTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/product-types',
    postAdminProductTypesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/product-types/:id',
    getAdminProductTypesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/product-types/:id',
    postAdminProductTypesIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/product-types/:id',
    deleteAdminProductTypesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/product-variants',
    getAdminProductVariantsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/products',
    getAdminProductsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/products',
    postAdminProductsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/products/batch',
    postAdminProductsBatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/products/export',
    postAdminProductsExportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/products/import',
    postAdminProductsImportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/products/import/:transaction_id/confirm',
    postAdminProductsImportTransactionIdConfirmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/products/imports',
    postAdminProductsImportsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/products/imports/:transaction_id/confirm',
    postAdminProductsImportsTransactionIdConfirmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/products/:id',
    getAdminProductsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/products/:id',
    postAdminProductsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/products/:id',
    deleteAdminProductsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/products/:id/images/:image_id/variants/batch',
    postAdminProductsIdImagesImageIdVariantsBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/products/:id/options',
    getAdminProductsIdOptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/products/:id/options/batch',
    postAdminProductsIdOptionsBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/products/:id/variants',
    getAdminProductsIdVariantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/products/:id/variants',
    postAdminProductsIdVariantsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/products/:id/variants/batch',
    postAdminProductsIdVariantsBatchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/products/:id/variants/inventory-items/batch',
    postAdminProductsIdVariantsInventoryItemsBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/products/:id/variants/:variant_id',
    getAdminProductsIdVariantsVariantIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/products/:id/variants/:variant_id',
    postAdminProductsIdVariantsVariantIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/products/:id/variants/:variant_id',
    deleteAdminProductsIdVariantsVariantIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/products/:id/variants/:variant_id/images/batch',
    postAdminProductsIdVariantsVariantIdImagesBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/products/:id/variants/:variant_id/inventory-items',
    postAdminProductsIdVariantsVariantIdInventoryItemsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/admin/products/:id/variants/:variant_id/inventory-items/:inventory_item_id',
    postAdminProductsIdVariantsVariantIdInventoryItemsInventoryItemIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/admin/products/:id/variants/:variant_id/inventory-items/:inventory_item_id',
    deleteAdminProductsIdVariantsVariantIdInventoryItemsInventoryItemIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/promotions',
    getAdminPromotionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/promotions',
    postAdminPromotionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/promotions/rule-attribute-options/:rule_type',
    getAdminPromotionsRuleAttributeOptionsRuleTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/promotions/rule-value-options/:rule_type/:rule_attribute_id',
    getAdminPromotionsRuleValueOptionsRuleTypeRuleAttributeIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/promotions/:id',
    getAdminPromotionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/promotions/:id',
    postAdminPromotionsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/promotions/:id',
    deleteAdminPromotionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/promotions/:id/buy-rules/batch',
    postAdminPromotionsIdBuyRulesBatchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/promotions/:id/rules/batch',
    postAdminPromotionsIdRulesBatchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/promotions/:id/target-rules/batch',
    postAdminPromotionsIdTargetRulesBatchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/promotions/:id/:rule_type',
    getAdminPromotionsIdRuleTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/property-labels',
    getAdminPropertyLabelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/property-labels',
    postAdminPropertyLabelsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/property-labels/batch',
    postAdminPropertyLabelsBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/property-labels/:id',
    getAdminPropertyLabelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/property-labels/:id',
    postAdminPropertyLabelsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/property-labels/:id',
    deleteAdminPropertyLabelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/refund-reasons',
    getAdminRefundReasonsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/refund-reasons',
    postAdminRefundReasonsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/refund-reasons/:id',
    getAdminRefundReasonsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/refund-reasons/:id',
    postAdminRefundReasonsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/refund-reasons/:id',
    deleteAdminRefundReasonsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/regions',
    getAdminRegionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/regions',
    postAdminRegionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/regions/:id',
    getAdminRegionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/regions/:id',
    postAdminRegionsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/regions/:id',
    deleteAdminRegionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/reservations',
    getAdminReservationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/reservations',
    postAdminReservationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/reservations/:id',
    getAdminReservationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/reservations/:id',
    postAdminReservationsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/reservations/:id',
    deleteAdminReservationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/return-reasons',
    getAdminReturnReasonsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/return-reasons',
    postAdminReturnReasonsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/return-reasons/:id',
    getAdminReturnReasonsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/return-reasons/:id',
    postAdminReturnReasonsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/return-reasons/:id',
    deleteAdminReturnReasonsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/returns',
    getAdminReturnsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/returns',
    postAdminReturnsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/returns/:id',
    getAdminReturnsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/returns/:id',
    postAdminReturnsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/returns/:id/cancel',
    postAdminReturnsIdCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/returns/:id/dismiss-items',
    postAdminReturnsIdDismissItemsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/returns/:id/dismiss-items/:action_id',
    postAdminReturnsIdDismissItemsActionIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/returns/:id/dismiss-items/:action_id',
    deleteAdminReturnsIdDismissItemsActionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/returns/:id/receive',
    postAdminReturnsIdReceiveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/returns/:id/receive',
    deleteAdminReturnsIdReceiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/returns/:id/receive-items',
    postAdminReturnsIdReceiveItemsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/returns/:id/receive-items/:action_id',
    postAdminReturnsIdReceiveItemsActionIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/returns/:id/receive-items/:action_id',
    deleteAdminReturnsIdReceiveItemsActionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/returns/:id/receive/confirm',
    postAdminReturnsIdReceiveConfirmHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/returns/:id/request',
    postAdminReturnsIdRequestHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/returns/:id/request',
    deleteAdminReturnsIdRequestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/returns/:id/request-items',
    postAdminReturnsIdRequestItemsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/returns/:id/request-items/:action_id',
    postAdminReturnsIdRequestItemsActionIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/returns/:id/request-items/:action_id',
    deleteAdminReturnsIdRequestItemsActionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/returns/:id/shipping-method',
    postAdminReturnsIdShippingMethodHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/returns/:id/shipping-method/:action_id',
    postAdminReturnsIdShippingMethodActionIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/returns/:id/shipping-method/:action_id',
    deleteAdminReturnsIdShippingMethodActionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/sales-channels',
    getAdminSalesChannelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/sales-channels',
    postAdminSalesChannelsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/sales-channels/:id',
    getAdminSalesChannelsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/sales-channels/:id',
    postAdminSalesChannelsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/sales-channels/:id',
    deleteAdminSalesChannelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/sales-channels/:id/products',
    postAdminSalesChannelsIdProductsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/search',
    getAdminSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/search-indexes',
    getAdminSearchIndexesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/search-indexes/:id',
    deleteAdminSearchIndexesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/search-indexes/:id/reindex',
    postAdminSearchIndexesIdReindexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/shipping-option-types',
    getAdminShippingOptionTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/shipping-option-types',
    postAdminShippingOptionTypesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/shipping-option-types/:id',
    getAdminShippingOptionTypesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/shipping-option-types/:id',
    postAdminShippingOptionTypesIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/shipping-option-types/:id',
    deleteAdminShippingOptionTypesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/shipping-options',
    getAdminShippingOptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/shipping-options',
    postAdminShippingOptionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/shipping-options/:id',
    getAdminShippingOptionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/shipping-options/:id',
    postAdminShippingOptionsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/shipping-options/:id',
    deleteAdminShippingOptionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/shipping-options/:id/rules/batch',
    postAdminShippingOptionsIdRulesBatchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/shipping-profiles',
    getAdminShippingProfilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/shipping-profiles',
    postAdminShippingProfilesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/shipping-profiles/:id',
    getAdminShippingProfilesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/shipping-profiles/:id',
    postAdminShippingProfilesIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/shipping-profiles/:id',
    deleteAdminShippingProfilesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/stock-locations',
    getAdminStockLocationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/stock-locations',
    postAdminStockLocationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/stock-locations/:id',
    getAdminStockLocationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/stock-locations/:id',
    postAdminStockLocationsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/stock-locations/:id',
    deleteAdminStockLocationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/stock-locations/:id/fulfillment-providers',
    postAdminStockLocationsIdFulfillmentProvidersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/stock-locations/:id/fulfillment-sets',
    postAdminStockLocationsIdFulfillmentSetsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/stock-locations/:id/sales-channels',
    postAdminStockLocationsIdSalesChannelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/store-credit-accounts',
    getAdminStoreCreditAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/store-credit-accounts',
    postAdminStoreCreditAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/store-credit-accounts/:id',
    getAdminStoreCreditAccountsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/store-credit-accounts/:id/credit',
    postAdminStoreCreditAccountsIdCreditHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/store-credit-accounts/:id/debit',
    postAdminStoreCreditAccountsIdDebitHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/store-credit-accounts/:id/transactions',
    getAdminStoreCreditAccountsIdTransactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/stores',
    getAdminStoresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/stores/:id',
    getAdminStoresIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/stores/:id',
    postAdminStoresIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/tax-providers',
    getAdminTaxProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/tax-rates',
    getAdminTaxRatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/tax-rates',
    postAdminTaxRatesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/tax-rates/:id',
    getAdminTaxRatesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/tax-rates/:id',
    postAdminTaxRatesIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/tax-rates/:id',
    deleteAdminTaxRatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/tax-rates/:id/rules',
    postAdminTaxRatesIdRulesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/tax-rates/:id/rules/:rule_id',
    deleteAdminTaxRatesIdRulesRuleIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/tax-regions',
    getAdminTaxRegionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/tax-regions',
    postAdminTaxRegionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/tax-regions/:id',
    getAdminTaxRegionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/tax-regions/:id',
    postAdminTaxRegionsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/tax-regions/:id',
    deleteAdminTaxRegionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/translations',
    getAdminTranslationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/translations/batch',
    postAdminTranslationsBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/translations/entities',
    getAdminTranslationsEntitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/translations/settings',
    getAdminTranslationsSettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/translations/settings/batch',
    postAdminTranslationsSettingsBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/translations/statistics',
    getAdminTranslationsStatisticsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/uploads',
    postAdminUploadsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/uploads/presigned-urls',
    postAdminUploadsPresignedUrlsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/uploads/:id',
    getAdminUploadsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/uploads/:id',
    deleteAdminUploadsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users',
    getAdminUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users/me',
    getAdminUsersMeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/users/me',
    postAdminUsersMeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users/:id',
    getAdminUsersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/users/:id',
    postAdminUsersIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/users/:id',
    deleteAdminUsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users/:id/auth-providers',
    getAdminUsersIdAuthProvidersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/users/:id/reset-password',
    postAdminUsersIdResetPasswordHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users/:id/roles',
    getAdminUsersIdRolesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/users/:id/roles',
    postAdminUsersIdRolesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/users/:id/roles',
    deleteAdminUsersIdRolesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/users/:id/roles/:role_id',
    deleteAdminUsersIdRolesRoleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/views/entities',
    getAdminViewsEntitiesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/views/:entity/columns',
    getAdminViewsEntityColumnsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/views/:entity/configurations',
    getAdminViewsEntityConfigurationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/views/:entity/configurations',
    postAdminViewsEntityConfigurationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/views/:entity/configurations/active',
    getAdminViewsEntityConfigurationsActiveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/views/:entity/configurations/active',
    postAdminViewsEntityConfigurationsActiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/views/:entity/configurations/:id',
    getAdminViewsEntityConfigurationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/views/:entity/configurations/:id',
    postAdminViewsEntityConfigurationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/views/:entity/configurations/:id',
    deleteAdminViewsEntityConfigurationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/workflows-executions',
    getAdminWorkflowsExecutionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/workflows-executions/:id',
    getAdminWorkflowsExecutionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/workflows-executions/:workflow_id/run',
    postAdminWorkflowsExecutionsWorkflowIdRunHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/workflows-executions/:workflow_id/steps/failure',
    postAdminWorkflowsExecutionsWorkflowIdStepsFailureHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/workflows-executions/:workflow_id/steps/success',
    postAdminWorkflowsExecutionsWorkflowIdStepsSuccessHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/workflows-executions/:workflow_id/subscribe',
    getAdminWorkflowsExecutionsWorkflowIdSubscribeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/workflows-executions/:workflow_id/:transaction_id',
    getAdminWorkflowsExecutionsWorkflowIdTransactionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/workflows-executions/:workflow_id/:transaction_id/subscribe',
    getAdminWorkflowsExecutionsWorkflowIdTransactionIdSubscribeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
