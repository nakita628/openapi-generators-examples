import { Elysia, t } from 'elysia'
import {
  AdminAddClaimItemsSchema,
  AdminAddClaimOutboundItemsSchema,
  AdminAddDraftOrderItemsSchema,
  AdminAddDraftOrderPromotionsSchema,
  AdminAddDraftOrderShippingMethodSchema,
  AdminAddExchangeInboundItemsSchema,
  AdminAddExchangeOutboundItemsSchema,
  AdminAddReturnItemSchema,
  AdminAddReturnItemsSchema,
  AdminAddReturnShippingSchema,
  AdminApiKeySchema,
  AdminApiKeyResponseSchema,
  AdminApplicationMethodSchema,
  AdminAssignUserRolesSchema,
  AdminAuditLogSchema,
  AdminAuditLogRequestSchema,
  AdminAuditLogResponseSchema,
  AdminAuthorizeOrderPaymentSessionSchema,
  AdminAuthorizeOrderPaymentSessionResponseSchema,
  AdminBatchCreateInventoryItemLocationLevelsSchema,
  AdminBatchCreateInventoryItemsLocationLevelsSchema,
  AdminBatchCreateVariantInventoryItemSchema,
  AdminBatchDeleteVariantInventoryItemSchema,
  AdminBatchImageVariantRequestSchema,
  AdminBatchImageVariantResponseSchema,
  AdminBatchInventoryItemLocationLevelsSchema,
  AdminBatchInventoryItemsLocationLevelsSchema,
  AdminBatchInventoryItemsLocationLevelsResponseSchema,
  AdminBatchLinkSchema,
  AdminBatchProductRequestSchema,
  AdminBatchProductResponseSchema,
  AdminBatchProductVariantRequestSchema,
  AdminBatchProductVariantResponseSchema,
  AdminBatchPropertyLabelResponseSchema,
  AdminBatchPropertyLabelsSchema,
  AdminBatchTranslationSettingsSchema,
  AdminBatchTranslationSettingsResponseSchema,
  AdminBatchUpdateInventoryItemLocationLevelsSchema,
  AdminBatchUpdateInventoryItemsLocationLevelsSchema,
  AdminBatchUpdateProductSchema,
  AdminBatchUpdateProductVariantSchema,
  AdminBatchUpdateVariantInventoryItemSchema,
  AdminBatchVariantImagesRequestSchema,
  AdminBatchVariantImagesResponseSchema,
  AdminBatchVariantInventoryItemsSchema,
  AdminCampaignSchema,
  AdminCampaignResponseSchema,
  AdminCapturePaymentSchema,
  AdminClaimSchema,
  AdminClaimAddOutboundShippingSchema,
  AdminClaimDeleteResponseSchema,
  AdminClaimListResponseSchema,
  AdminClaimOrderResponseSchema,
  AdminClaimPreviewResponseSchema,
  AdminClaimRequestResponseSchema,
  AdminClaimResponseSchema,
  AdminClaimReturnPreviewResponseSchema,
  AdminClaimUpdateInboundShippingSchema,
  AdminClaimUpdateOutboundShippingSchema,
  AdminCollectionSchema,
  AdminCollectionDeleteResponseSchema,
  AdminCollectionListResponseSchema,
  AdminCollectionResponseSchema,
  AdminColumnSchema,
  AdminConfirmReceiveReturnSchema,
  AdminConfirmReturnRequestSchema,
  AdminCreateApiKeySchema,
  AdminCreateCalculatedShippingOptionSchema,
  AdminCreateClaimSchema,
  AdminCreateCustomerGroupSchema,
  AdminCreateExchangeSchema,
  AdminCreateFlatRateShippingOptionSchema,
  AdminCreateFulfillmentSchema,
  AdminCreateFulfillmentItemSchema,
  AdminCreateFulfillmentLabelSchema,
  AdminCreateFulfillmentSetServiceZoneSchema,
  AdminCreateFulfillmentShipmentSchema,
  AdminCreateGiftCardParamsSchema,
  AdminCreateInventoryItemSchema,
  AdminCreateOrderCreditLineSchema,
  AdminCreatePaymentCollectionSchema,
  AdminCreatePriceListSchema,
  AdminCreatePriceListPriceSchema,
  AdminCreatePricePreferenceSchema,
  AdminCreateProductSchema,
  AdminCreateProductCategorySchema,
  AdminCreateProductOptionSchema,
  AdminCreateProductTagSchema,
  AdminCreateProductTypeSchema,
  AdminCreateProductVariantSchema,
  AdminCreateProductVariantInventoryKitSchema,
  AdminCreateProductVariantPriceSchema,
  AdminCreatePromotionRuleSchema,
  AdminCreatePropertyLabelSchema,
  AdminCreateRefundReasonSchema,
  AdminCreateRegionSchema,
  AdminCreateReservationSchema,
  AdminCreateReturnReasonSchema,
  AdminCreateSalesChannelSchema,
  AdminCreateShippingOptionRuleSchema,
  AdminCreateShippingOptionTypeSchema,
  AdminCreateShippingProfileSchema,
  AdminCreateStockLocationSchema,
  AdminCreateStockLocationFulfillmentSetSchema,
  AdminCreateStoreCreditAccountSchema,
  AdminCreateTaxRateSchema,
  AdminCreateTaxRateRuleSchema,
  AdminCreateTaxRegionSchema,
  AdminCreateTranslationSchema,
  AdminCreateTranslationSettingsSchema,
  AdminCreateVariantInventoryItemSchema,
  AdminCreateViewConfigurationSchema,
  AdminCreateWorkflowsAsyncResponseSchema,
  AdminCreateWorkflowsRunSchema,
  AdminCreditStoreCreditAccountParamsSchema,
  AdminCurrencySchema,
  AdminCurrencyListResponseSchema,
  AdminCurrencyResponseSchema,
  AdminCustomerSchema,
  AdminCustomerAddressSchema,
  AdminCustomerAddressResponseSchema,
  AdminCustomerGroupSchema,
  AdminCustomerGroupResponseSchema,
  AdminCustomerInGroupFiltersSchema,
  AdminCustomerResponseSchema,
  AdminDebitStoreCreditAccountParamsSchema,
  AdminDeletePaymentCollectionResponseSchema,
  AdminDismissItemsSchema,
  AdminDraftOrderSchema,
  AdminDraftOrderListResponseSchema,
  AdminDraftOrderParamsSchema,
  AdminDraftOrderPreviewSchema,
  AdminDraftOrderPreviewResponseSchema,
  AdminDraftOrderResponseSchema,
  AdminEntityInfoSchema,
  AdminEntityListResponseSchema,
  AdminExchangeSchema,
  AdminExchangeAddOutboundShippingSchema,
  AdminExchangeDeleteResponseSchema,
  AdminExchangeOrderResponseSchema,
  AdminExchangePreviewResponseSchema,
  AdminExchangeRequestResponseSchema,
  AdminExchangeResponseSchema,
  AdminExchangeReturnResponseSchema,
  AdminExchangeUpdateInboundShippingSchema,
  AdminExchangeUpdateOutboundShippingSchema,
  AdminExportCustomerRequestSchema,
  AdminExportCustomerResponseSchema,
  AdminExportInventoryItemResponseSchema,
  AdminExportOrderResponseSchema,
  AdminExportProductResponseSchema,
  AdminFileSchema,
  AdminFileListResponseSchema,
  AdminFileResponseSchema,
  AdminFulfillmentSchema,
  AdminFulfillmentAddressSchema,
  AdminFulfillmentDeliveryAddressSchema,
  AdminFulfillmentItemSchema,
  AdminFulfillmentLabelSchema,
  AdminFulfillmentProviderSchema,
  AdminFulfillmentProviderListResponseSchema,
  AdminFulfillmentProviderOptionSchema,
  AdminFulfillmentProviderOptionsListResponseSchema,
  AdminFulfillmentResponseSchema,
  AdminFulfillmentSetSchema,
  AdminFulfillmentSetDeleteResponseSchema,
  AdminFulfillmentSetResponseSchema,
  AdminGeoZoneSchema,
  AdminGetInviteAcceptParamsSchema,
  AdminGiftCardSchema,
  AdminGiftCardResponseSchema,
  AdminGiftCardsResponseSchema,
  AdminImportProductRequestSchema,
  AdminImportProductResponseSchema,
  AdminImportProductsSchema,
  AdminIndexDetailsResponseSchema,
  AdminIndexSyncPayloadSchema,
  AdminInitializePaymentSessionSchema,
  AdminInitiateReceiveReturnSchema,
  AdminInitiateReturnRequestSchema,
  AdminInventoryItemSchema,
  AdminInventoryItemResponseSchema,
  AdminInventoryLevelSchema,
  AdminInviteSchema,
  AdminInviteResponseSchema,
  AdminLayoutConfigurationSchema,
  AdminLayoutConfigurationResponseSchema,
  AdminLinkPriceListProductsSchema,
  AdminLinkProductOptionWithValuesSchema,
  AdminLinkProductOptionsSchema,
  AdminLocaleSchema,
  AdminLocaleListResponseSchema,
  AdminLocaleResponseSchema,
  AdminMarkOrderFulfillmentAsDeliveredSchema,
  AdminMarkPaymentCollectionAsPaidSchema,
  AdminModuleSchema,
  AdminModulesListResponseSchema,
  AdminNotificationSchema,
  AdminNotificationListResponseSchema,
  AdminNotificationResponseSchema,
  AdminOrderSchema,
  AdminOrderAddressSchema,
  AdminOrderChangeSchema,
  AdminOrderChangeActionSchema,
  AdminOrderChangeResponseSchema,
  AdminOrderChangesResponseSchema,
  AdminOrderEditPreviewResponseSchema,
  AdminOrderEditResponseSchema,
  AdminOrderFulfillmentSchema,
  AdminOrderItemSchema,
  AdminOrderLineItemSchema,
  AdminOrderLinePreviewSchema,
  AdminOrderPreviewSchema,
  AdminOrderPreviewResponseSchema,
  AdminOrderResponseSchema,
  AdminOrderReturnResponseSchema,
  AdminOrderShippingMethodSchema,
  AdminPaymentSchema,
  AdminPaymentCollectionSchema,
  AdminPaymentCollectionResponseSchema,
  AdminPaymentProviderSchema,
  AdminPaymentResponseSchema,
  AdminPaymentSessionSchema,
  AdminPluginSchema,
  AdminPluginsListResponseSchema,
  AdminPostCancelClaimReqSchemaSchema,
  AdminPostCancelExchangeReqSchemaSchema,
  AdminPostCancelReturnReqSchemaSchema,
  AdminPostExchangesRequestItemsReturnActionReqSchemaSchema,
  AdminPostOrderEditsAddItemsReqSchemaSchema,
  AdminPostOrderEditsItemsActionReqSchemaSchema,
  AdminPostOrderEditsReqSchemaSchema,
  AdminPostOrderEditsShippingActionReqSchemaSchema,
  AdminPostOrderEditsShippingReqSchemaSchema,
  AdminPostOrderEditsUpdateItemQuantityReqSchemaSchema,
  AdminPostReturnsDismissItemsActionReqSchemaSchema,
  AdminPostReturnsReceiveItemsActionReqSchemaSchema,
  AdminPostReturnsRequestItemsActionReqSchemaSchema,
  AdminPostReturnsRequestItemsReqSchemaSchema,
  AdminPostReturnsShippingReqSchemaSchema,
  AdminPriceSchema,
  AdminPriceListSchema,
  AdminPriceListBatchResponseSchema,
  AdminPriceListDeleteResponseSchema,
  AdminPriceListListResponseSchema,
  AdminPriceListPriceSchema,
  AdminPriceListPriceListResponseSchema,
  AdminPriceListResponseSchema,
  AdminPricePreferenceSchema,
  AdminPricePreferenceDeleteResponseSchema,
  AdminPricePreferenceListResponseSchema,
  AdminPricePreferenceResponseSchema,
  AdminProductSchema,
  AdminProductCategorySchema,
  AdminProductCategoryDeleteResponseSchema,
  AdminProductCategoryListResponseSchema,
  AdminProductCategoryResponseSchema,
  AdminProductDeleteResponseSchema,
  AdminProductImageSchema,
  AdminProductOptionSchema,
  AdminProductOptionDeleteResponseSchema,
  AdminProductOptionResponseSchema,
  AdminProductOptionValueSchema,
  AdminProductOptionValueDeleteResponseSchema,
  AdminProductOptionValueResponseSchema,
  AdminProductResponseSchema,
  AdminProductTagSchema,
  AdminProductTagDeleteResponseSchema,
  AdminProductTagListResponseSchema,
  AdminProductTagResponseSchema,
  AdminProductTypeSchema,
  AdminProductTypeDeleteResponseSchema,
  AdminProductTypeListResponseSchema,
  AdminProductTypeResponseSchema,
  AdminProductVariantSchema,
  AdminProductVariantDeleteResponseSchema,
  AdminProductVariantInventoryBatchResponseSchema,
  AdminProductVariantInventoryItemLinkSchema,
  AdminProductVariantInventoryLinkSchema,
  AdminProductVariantInventoryLinkDeleteResponseSchema,
  AdminProductVariantResponseSchema,
  AdminPromotionSchema,
  AdminPromotionResponseSchema,
  AdminPromotionRuleSchema,
  AdminPropertyLabelSchema,
  AdminPropertyLabelDeleteResponseSchema,
  AdminPropertyLabelListResponseSchema,
  AdminPropertyLabelResponseSchema,
  AdminRbacPolicySchema,
  AdminRbacRoleSchema,
  AdminReceiveItemsSchema,
  AdminRefundSchema,
  AdminRefundPaymentSchema,
  AdminRefundReasonSchema,
  AdminRefundReasonDeleteResponseSchema,
  AdminRegionSchema,
  AdminRegionCountrySchema,
  AdminRegionResponseSchema,
  AdminReindexSearchIndexSchema,
  AdminRemoveDraftOrderPromotionsSchema,
  AdminRequestOrderEditSchema,
  AdminRequestOrderTransferSchema,
  AdminReservationSchema,
  AdminReservationResponseSchema,
  AdminReturnSchema,
  AdminReturnItemSchema,
  AdminReturnPreviewResponseSchema,
  AdminReturnReasonSchema,
  AdminReturnReasonDeleteResponseSchema,
  AdminReturnReasonListResponseSchema,
  AdminReturnReasonResponseSchema,
  AdminReturnResponseSchema,
  AdminRevokeApiKeySchema,
  AdminRuleAttributeOptionSchema,
  AdminRuleValueOptionSchema,
  AdminSalesChannelSchema,
  AdminSalesChannelDeleteResponseSchema,
  AdminSalesChannelResponseSchema,
  AdminSearchIndexSchema,
  AdminSearchIndexDeleteResponseSchema,
  AdminSearchIndexFieldSchema,
  AdminSearchIndexListResponseSchema,
  AdminSearchIndexReindexResponseSchema,
  AdminServiceZoneSchema,
  AdminServiceZoneDeleteResponseSchema,
  AdminServiceZoneResponseSchema,
  AdminSetActiveViewConfigurationSchema,
  AdminSetLayoutConfigurationSchema,
  AdminShippingOptionSchema,
  AdminShippingOptionDeleteResponseSchema,
  AdminShippingOptionPriceSchema,
  AdminShippingOptionPriceRuleSchema,
  AdminShippingOptionResponseSchema,
  AdminShippingOptionRuleSchema,
  AdminShippingOptionTypeSchema,
  AdminShippingOptionTypeDeleteResponseSchema,
  AdminShippingOptionTypeListResponseSchema,
  AdminShippingOptionTypeResponseSchema,
  AdminShippingProfileSchema,
  AdminShippingProfileDeleteResponseSchema,
  AdminShippingProfileResponseSchema,
  AdminStockLocationSchema,
  AdminStockLocationAddressSchema,
  AdminStockLocationDeleteResponseSchema,
  AdminStockLocationListResponseSchema,
  AdminStockLocationResponseSchema,
  AdminStoreSchema,
  AdminStoreCreditAccountSchema,
  AdminStoreCreditAccountResponseSchema,
  AdminStoreCreditAccountsResponseSchema,
  AdminStoreCurrencySchema,
  AdminStoreListResponseSchema,
  AdminStoreLocaleSchema,
  AdminStoreResponseSchema,
  AdminTaxProviderSchema,
  AdminTaxRateSchema,
  AdminTaxRateDeleteResponseSchema,
  AdminTaxRateResponseSchema,
  AdminTaxRateRuleSchema,
  AdminTaxRegionSchema,
  AdminTaxRegionDeleteResponseSchema,
  AdminTaxRegionResponseSchema,
  AdminTransactionSchema,
  AdminTransactionsResponseSchema,
  AdminTransferOrderToGuestSchema,
  AdminTranslationSchema,
  AdminTranslationEntitiesResponseSchema,
  AdminTranslationSettingsSchema,
  AdminTranslationSettingsResponseSchema,
  AdminTranslationStatisticsResponseSchema,
  AdminTranslationsBatchResponseSchema,
  AdminUnassignUserRoleSchema,
  AdminUnassignUserRolesSchema,
  AdminUpdateApiKeySchema,
  AdminUpdateClaimItemSchema,
  AdminUpdateClaimOutboundItemSchema,
  AdminUpdateCustomerGroupSchema,
  AdminUpdateDraftOrderSchema,
  AdminUpdateDraftOrderActionItemSchema,
  AdminUpdateDraftOrderActionShippingMethodSchema,
  AdminUpdateDraftOrderItemSchema,
  AdminUpdateDraftOrderShippingMethodSchema,
  AdminUpdateExchangeOutboundItemSchema,
  AdminUpdateFulfillmentSetServiceZoneSchema,
  AdminUpdateGiftCardParamsSchema,
  AdminUpdateInventoryItemSchema,
  AdminUpdateInventoryLevelSchema,
  AdminUpdateOrderSchema,
  AdminUpdateOrderChangeSchema,
  AdminUpdatePriceListSchema,
  AdminUpdatePricePreferenceSchema,
  AdminUpdateProductSchema,
  AdminUpdateProductCategorySchema,
  AdminUpdateProductOptionSchema,
  AdminUpdateProductOptionValueSchema,
  AdminUpdateProductOptionValuesSchema,
  AdminUpdateProductTagSchema,
  AdminUpdateProductTypeSchema,
  AdminUpdateProductVariantSchema,
  AdminUpdateProductVariantPriceSchema,
  AdminUpdatePromotionRuleSchema,
  AdminUpdatePropertyLabelSchema,
  AdminUpdateRefundReasonSchema,
  AdminUpdateRegionSchema,
  AdminUpdateReservationSchema,
  AdminUpdateReturnItemsSchema,
  AdminUpdateReturnReasonSchema,
  AdminUpdateReturnRequestSchema,
  AdminUpdateReturnShippingSchema,
  AdminUpdateSalesChannelSchema,
  AdminUpdateShippingOptionSchema,
  AdminUpdateShippingOptionPriceWithCurrencySchema,
  AdminUpdateShippingOptionPriceWithRegionSchema,
  AdminUpdateShippingOptionRuleSchema,
  AdminUpdateShippingOptionTypeSchema,
  AdminUpdateShippingProfileSchema,
  AdminUpdateStockLocationSchema,
  AdminUpdateStoreSchema,
  AdminUpdateStoreSupportedCurrencySchema,
  AdminUpdateStoreSupportedLocaleSchema,
  AdminUpdateTaxRateSchema,
  AdminUpdateTaxRegionSchema,
  AdminUpdateTranslationSchema,
  AdminUpdateTranslationSettingsSchema,
  AdminUpdateUserSchema,
  AdminUpdateVariantInventoryItemSchema,
  AdminUpdateViewConfigurationSchema,
  AdminUploadPreSignedUrlSchema,
  AdminUploadPreSignedUrlResponseSchema,
  AdminUpsertStockLocationAddressSchema,
  AdminUserSchema,
  AdminUserAuthProvidersResponseSchema,
  AdminUserDeleteResponseSchema,
  AdminUserListResponseSchema,
  AdminUserResetPasswordTokenResponseSchema,
  AdminUserResponseSchema,
  AdminUserRoleListResponseSchema,
  AdminViewConfigurationSchema,
  AdminViewConfigurationResponseSchema,
  AdminViewsEntityColumnsResponseSchema,
  AdminWorkflowExecutionSchema,
  AdminWorkflowExecutionExecutionSchema,
  AdminWorkflowExecutionResponseSchema,
  ApiKeyResponseSchema,
  BaseCalculatedPriceSetSchema,
  BaseCaptureSchema,
  BaseClaimItemSchema,
  BaseCollectionSchema,
  BaseExchangeItemSchema,
  BaseOrderSchema,
  BaseOrderAddressSchema,
  BaseOrderChangeActionSchema,
  BaseOrderFulfillmentSchema,
  BaseOrderItemDetailSchema,
  BaseOrderLineItemSchema,
  BaseOrderLineItemAdjustmentSchema,
  BaseOrderLineItemTaxLineSchema,
  BaseOrderShippingDetailSchema,
  BaseOrderShippingMethodSchema,
  BaseOrderShippingMethodAdjustmentSchema,
  BaseOrderShippingMethodTaxLineSchema,
  BaseOrderSummarySchema,
  BaseOrderTransactionSchema,
  BasePaymentSchema,
  BasePaymentCollectionSchema,
  BasePaymentProviderSchema,
  BasePaymentSessionSchema,
  BaseProductSchema,
  BaseProductCategorySchema,
  BaseProductImageSchema,
  BaseProductOptionSchema,
  BaseProductOptionValueSchema,
  BaseProductTagSchema,
  BaseProductTypeSchema,
  BaseProductVariantSchema,
  BasePromotionRuleValueSchema,
  BaseRefundSchema,
  BaseRefundReasonSchema,
  BaseRuleOperatorOptionsSchema,
  CampaignResponseSchema,
  CustomerGroupInCustomerFiltersSchema,
  ErrorSchema,
  IndexInfoSchema,
  InventoryLevelSchema,
  OrderSchema,
  OrderAddressSchema,
  OrderCreditLineSchema,
  OrderItemSchema,
  OrderLineItemSchema,
  OrderLineItemAdjustmentSchema,
  OrderLineItemTaxLineSchema,
  OrderShippingMethodSchema,
  OrderShippingMethodAdjustmentSchema,
  OrderShippingMethodTaxLineSchema,
  OrderTransactionSchema,
  PriceRuleSchema,
  RefundReasonResponseSchema,
  RelationshipFilterConfigSchema,
  WorkflowExecutionContextSchema,
  WorkflowExecutionDefinitionSchema,
  WorkflowExecutionFnSchema,
} from '../../components/schemas'
import { AdminModel } from './model'

export const admin = new Elysia()
  .model({
    AdminAddClaimItems: AdminAddClaimItemsSchema,
    AdminAddClaimOutboundItems: AdminAddClaimOutboundItemsSchema,
    AdminAddDraftOrderItems: AdminAddDraftOrderItemsSchema,
    AdminAddDraftOrderPromotions: AdminAddDraftOrderPromotionsSchema,
    AdminAddDraftOrderShippingMethod: AdminAddDraftOrderShippingMethodSchema,
    AdminAddExchangeInboundItems: AdminAddExchangeInboundItemsSchema,
    AdminAddExchangeOutboundItems: AdminAddExchangeOutboundItemsSchema,
    AdminAddReturnItem: AdminAddReturnItemSchema,
    AdminAddReturnItems: AdminAddReturnItemsSchema,
    AdminAddReturnShipping: AdminAddReturnShippingSchema,
    AdminApiKey: AdminApiKeySchema,
    AdminApiKeyResponse: AdminApiKeyResponseSchema,
    AdminApplicationMethod: AdminApplicationMethodSchema,
    AdminAssignUserRoles: AdminAssignUserRolesSchema,
    AdminAuditLog: AdminAuditLogSchema,
    AdminAuditLogRequest: AdminAuditLogRequestSchema,
    AdminAuditLogResponse: AdminAuditLogResponseSchema,
    AdminAuthorizeOrderPaymentSession: AdminAuthorizeOrderPaymentSessionSchema,
    AdminAuthorizeOrderPaymentSessionResponse: AdminAuthorizeOrderPaymentSessionResponseSchema,
    AdminBatchCreateInventoryItemLocationLevels: AdminBatchCreateInventoryItemLocationLevelsSchema,
    AdminBatchCreateInventoryItemsLocationLevels:
      AdminBatchCreateInventoryItemsLocationLevelsSchema,
    AdminBatchCreateVariantInventoryItem: AdminBatchCreateVariantInventoryItemSchema,
    AdminBatchDeleteVariantInventoryItem: AdminBatchDeleteVariantInventoryItemSchema,
    AdminBatchImageVariantRequest: AdminBatchImageVariantRequestSchema,
    AdminBatchImageVariantResponse: AdminBatchImageVariantResponseSchema,
    AdminBatchInventoryItemLocationLevels: AdminBatchInventoryItemLocationLevelsSchema,
    AdminBatchInventoryItemsLocationLevels: AdminBatchInventoryItemsLocationLevelsSchema,
    AdminBatchInventoryItemsLocationLevelsResponse:
      AdminBatchInventoryItemsLocationLevelsResponseSchema,
    AdminBatchLink: AdminBatchLinkSchema,
    AdminBatchProductRequest: AdminBatchProductRequestSchema,
    AdminBatchProductResponse: AdminBatchProductResponseSchema,
    AdminBatchProductVariantRequest: AdminBatchProductVariantRequestSchema,
    AdminBatchProductVariantResponse: AdminBatchProductVariantResponseSchema,
    AdminBatchPropertyLabelResponse: AdminBatchPropertyLabelResponseSchema,
    AdminBatchPropertyLabels: AdminBatchPropertyLabelsSchema,
    AdminBatchTranslationSettings: AdminBatchTranslationSettingsSchema,
    AdminBatchTranslationSettingsResponse: AdminBatchTranslationSettingsResponseSchema,
    AdminBatchUpdateInventoryItemLocationLevels: AdminBatchUpdateInventoryItemLocationLevelsSchema,
    AdminBatchUpdateInventoryItemsLocationLevels:
      AdminBatchUpdateInventoryItemsLocationLevelsSchema,
    AdminBatchUpdateProduct: AdminBatchUpdateProductSchema,
    AdminBatchUpdateProductVariant: AdminBatchUpdateProductVariantSchema,
    AdminBatchUpdateVariantInventoryItem: AdminBatchUpdateVariantInventoryItemSchema,
    AdminBatchVariantImagesRequest: AdminBatchVariantImagesRequestSchema,
    AdminBatchVariantImagesResponse: AdminBatchVariantImagesResponseSchema,
    AdminBatchVariantInventoryItems: AdminBatchVariantInventoryItemsSchema,
    AdminCampaign: AdminCampaignSchema,
    AdminCampaignResponse: AdminCampaignResponseSchema,
    AdminCapturePayment: AdminCapturePaymentSchema,
    AdminClaim: AdminClaimSchema,
    AdminClaimAddOutboundShipping: AdminClaimAddOutboundShippingSchema,
    AdminClaimDeleteResponse: AdminClaimDeleteResponseSchema,
    AdminClaimListResponse: AdminClaimListResponseSchema,
    AdminClaimOrderResponse: AdminClaimOrderResponseSchema,
    AdminClaimPreviewResponse: AdminClaimPreviewResponseSchema,
    AdminClaimRequestResponse: AdminClaimRequestResponseSchema,
    AdminClaimResponse: AdminClaimResponseSchema,
    AdminClaimReturnPreviewResponse: AdminClaimReturnPreviewResponseSchema,
    AdminClaimUpdateInboundShipping: AdminClaimUpdateInboundShippingSchema,
    AdminClaimUpdateOutboundShipping: AdminClaimUpdateOutboundShippingSchema,
    AdminCollection: AdminCollectionSchema,
    AdminCollectionDeleteResponse: AdminCollectionDeleteResponseSchema,
    AdminCollectionListResponse: AdminCollectionListResponseSchema,
    AdminCollectionResponse: AdminCollectionResponseSchema,
    AdminColumn: AdminColumnSchema,
    AdminConfirmReceiveReturn: AdminConfirmReceiveReturnSchema,
    AdminConfirmReturnRequest: AdminConfirmReturnRequestSchema,
    AdminCreateApiKey: AdminCreateApiKeySchema,
    AdminCreateCalculatedShippingOption: AdminCreateCalculatedShippingOptionSchema,
    AdminCreateClaim: AdminCreateClaimSchema,
    AdminCreateCustomerGroup: AdminCreateCustomerGroupSchema,
    AdminCreateExchange: AdminCreateExchangeSchema,
    AdminCreateFlatRateShippingOption: AdminCreateFlatRateShippingOptionSchema,
    AdminCreateFulfillment: AdminCreateFulfillmentSchema,
    AdminCreateFulfillmentItem: AdminCreateFulfillmentItemSchema,
    AdminCreateFulfillmentLabel: AdminCreateFulfillmentLabelSchema,
    AdminCreateFulfillmentSetServiceZone: AdminCreateFulfillmentSetServiceZoneSchema,
    AdminCreateFulfillmentShipment: AdminCreateFulfillmentShipmentSchema,
    AdminCreateGiftCardParams: AdminCreateGiftCardParamsSchema,
    AdminCreateInventoryItem: AdminCreateInventoryItemSchema,
    AdminCreateOrderCreditLine: AdminCreateOrderCreditLineSchema,
    AdminCreatePaymentCollection: AdminCreatePaymentCollectionSchema,
    AdminCreatePriceList: AdminCreatePriceListSchema,
    AdminCreatePriceListPrice: AdminCreatePriceListPriceSchema,
    AdminCreatePricePreference: AdminCreatePricePreferenceSchema,
    AdminCreateProduct: AdminCreateProductSchema,
    AdminCreateProductCategory: AdminCreateProductCategorySchema,
    AdminCreateProductOption: AdminCreateProductOptionSchema,
    AdminCreateProductTag: AdminCreateProductTagSchema,
    AdminCreateProductType: AdminCreateProductTypeSchema,
    AdminCreateProductVariant: AdminCreateProductVariantSchema,
    AdminCreateProductVariantInventoryKit: AdminCreateProductVariantInventoryKitSchema,
    AdminCreateProductVariantPrice: AdminCreateProductVariantPriceSchema,
    AdminCreatePromotionRule: AdminCreatePromotionRuleSchema,
    AdminCreatePropertyLabel: AdminCreatePropertyLabelSchema,
    AdminCreateRefundReason: AdminCreateRefundReasonSchema,
    AdminCreateRegion: AdminCreateRegionSchema,
    AdminCreateReservation: AdminCreateReservationSchema,
    AdminCreateReturnReason: AdminCreateReturnReasonSchema,
    AdminCreateSalesChannel: AdminCreateSalesChannelSchema,
    AdminCreateShippingOptionRule: AdminCreateShippingOptionRuleSchema,
    AdminCreateShippingOptionType: AdminCreateShippingOptionTypeSchema,
    AdminCreateShippingProfile: AdminCreateShippingProfileSchema,
    AdminCreateStockLocation: AdminCreateStockLocationSchema,
    AdminCreateStockLocationFulfillmentSet: AdminCreateStockLocationFulfillmentSetSchema,
    AdminCreateStoreCreditAccount: AdminCreateStoreCreditAccountSchema,
    AdminCreateTaxRate: AdminCreateTaxRateSchema,
    AdminCreateTaxRateRule: AdminCreateTaxRateRuleSchema,
    AdminCreateTaxRegion: AdminCreateTaxRegionSchema,
    AdminCreateTranslation: AdminCreateTranslationSchema,
    AdminCreateTranslationSettings: AdminCreateTranslationSettingsSchema,
    AdminCreateVariantInventoryItem: AdminCreateVariantInventoryItemSchema,
    AdminCreateViewConfiguration: AdminCreateViewConfigurationSchema,
    AdminCreateWorkflowsAsyncResponse: AdminCreateWorkflowsAsyncResponseSchema,
    AdminCreateWorkflowsRun: AdminCreateWorkflowsRunSchema,
    AdminCreditStoreCreditAccountParams: AdminCreditStoreCreditAccountParamsSchema,
    AdminCurrency: AdminCurrencySchema,
    AdminCurrencyListResponse: AdminCurrencyListResponseSchema,
    AdminCurrencyResponse: AdminCurrencyResponseSchema,
    AdminCustomer: AdminCustomerSchema,
    AdminCustomerAddress: AdminCustomerAddressSchema,
    AdminCustomerAddressResponse: AdminCustomerAddressResponseSchema,
    AdminCustomerGroup: AdminCustomerGroupSchema,
    AdminCustomerGroupResponse: AdminCustomerGroupResponseSchema,
    AdminCustomerInGroupFilters: AdminCustomerInGroupFiltersSchema,
    AdminCustomerResponse: AdminCustomerResponseSchema,
    AdminDebitStoreCreditAccountParams: AdminDebitStoreCreditAccountParamsSchema,
    AdminDeletePaymentCollectionResponse: AdminDeletePaymentCollectionResponseSchema,
    AdminDismissItems: AdminDismissItemsSchema,
    AdminDraftOrder: AdminDraftOrderSchema,
    AdminDraftOrderListResponse: AdminDraftOrderListResponseSchema,
    AdminDraftOrderParams: AdminDraftOrderParamsSchema,
    AdminDraftOrderPreview: AdminDraftOrderPreviewSchema,
    AdminDraftOrderPreviewResponse: AdminDraftOrderPreviewResponseSchema,
    AdminDraftOrderResponse: AdminDraftOrderResponseSchema,
    AdminEntityInfo: AdminEntityInfoSchema,
    AdminEntityListResponse: AdminEntityListResponseSchema,
    AdminExchange: AdminExchangeSchema,
    AdminExchangeAddOutboundShipping: AdminExchangeAddOutboundShippingSchema,
    AdminExchangeDeleteResponse: AdminExchangeDeleteResponseSchema,
    AdminExchangeOrderResponse: AdminExchangeOrderResponseSchema,
    AdminExchangePreviewResponse: AdminExchangePreviewResponseSchema,
    AdminExchangeRequestResponse: AdminExchangeRequestResponseSchema,
    AdminExchangeResponse: AdminExchangeResponseSchema,
    AdminExchangeReturnResponse: AdminExchangeReturnResponseSchema,
    AdminExchangeUpdateInboundShipping: AdminExchangeUpdateInboundShippingSchema,
    AdminExchangeUpdateOutboundShipping: AdminExchangeUpdateOutboundShippingSchema,
    AdminExportCustomerRequest: AdminExportCustomerRequestSchema,
    AdminExportCustomerResponse: AdminExportCustomerResponseSchema,
    AdminExportInventoryItemResponse: AdminExportInventoryItemResponseSchema,
    AdminExportOrderResponse: AdminExportOrderResponseSchema,
    AdminExportProductResponse: AdminExportProductResponseSchema,
    AdminFile: AdminFileSchema,
    AdminFileListResponse: AdminFileListResponseSchema,
    AdminFileResponse: AdminFileResponseSchema,
    AdminFulfillment: AdminFulfillmentSchema,
    AdminFulfillmentAddress: AdminFulfillmentAddressSchema,
    AdminFulfillmentDeliveryAddress: AdminFulfillmentDeliveryAddressSchema,
    AdminFulfillmentItem: AdminFulfillmentItemSchema,
    AdminFulfillmentLabel: AdminFulfillmentLabelSchema,
    AdminFulfillmentProvider: AdminFulfillmentProviderSchema,
    AdminFulfillmentProviderListResponse: AdminFulfillmentProviderListResponseSchema,
    AdminFulfillmentProviderOption: AdminFulfillmentProviderOptionSchema,
    AdminFulfillmentProviderOptionsListResponse: AdminFulfillmentProviderOptionsListResponseSchema,
    AdminFulfillmentResponse: AdminFulfillmentResponseSchema,
    AdminFulfillmentSet: AdminFulfillmentSetSchema,
    AdminFulfillmentSetDeleteResponse: AdminFulfillmentSetDeleteResponseSchema,
    AdminFulfillmentSetResponse: AdminFulfillmentSetResponseSchema,
    AdminGeoZone: AdminGeoZoneSchema,
    AdminGetInviteAcceptParams: AdminGetInviteAcceptParamsSchema,
    AdminGiftCard: AdminGiftCardSchema,
    AdminGiftCardResponse: AdminGiftCardResponseSchema,
    AdminGiftCardsResponse: AdminGiftCardsResponseSchema,
    AdminImportProductRequest: AdminImportProductRequestSchema,
    AdminImportProductResponse: AdminImportProductResponseSchema,
    AdminImportProducts: AdminImportProductsSchema,
    AdminIndexDetailsResponse: AdminIndexDetailsResponseSchema,
    AdminIndexSyncPayload: AdminIndexSyncPayloadSchema,
    AdminInitializePaymentSession: AdminInitializePaymentSessionSchema,
    AdminInitiateReceiveReturn: AdminInitiateReceiveReturnSchema,
    AdminInitiateReturnRequest: AdminInitiateReturnRequestSchema,
    AdminInventoryItem: AdminInventoryItemSchema,
    AdminInventoryItemResponse: AdminInventoryItemResponseSchema,
    AdminInventoryLevel: AdminInventoryLevelSchema,
    AdminInvite: AdminInviteSchema,
    AdminInviteResponse: AdminInviteResponseSchema,
    AdminLayoutConfiguration: AdminLayoutConfigurationSchema,
    AdminLayoutConfigurationResponse: AdminLayoutConfigurationResponseSchema,
    AdminLinkPriceListProducts: AdminLinkPriceListProductsSchema,
    AdminLinkProductOptionWithValues: AdminLinkProductOptionWithValuesSchema,
    AdminLinkProductOptions: AdminLinkProductOptionsSchema,
    AdminLocale: AdminLocaleSchema,
    AdminLocaleListResponse: AdminLocaleListResponseSchema,
    AdminLocaleResponse: AdminLocaleResponseSchema,
    AdminMarkOrderFulfillmentAsDelivered: AdminMarkOrderFulfillmentAsDeliveredSchema,
    AdminMarkPaymentCollectionAsPaid: AdminMarkPaymentCollectionAsPaidSchema,
    AdminModule: AdminModuleSchema,
    AdminModulesListResponse: AdminModulesListResponseSchema,
    AdminNotification: AdminNotificationSchema,
    AdminNotificationListResponse: AdminNotificationListResponseSchema,
    AdminNotificationResponse: AdminNotificationResponseSchema,
    AdminOrder: AdminOrderSchema,
    AdminOrderAddress: AdminOrderAddressSchema,
    AdminOrderChange: AdminOrderChangeSchema,
    AdminOrderChangeAction: AdminOrderChangeActionSchema,
    AdminOrderChangeResponse: AdminOrderChangeResponseSchema,
    AdminOrderChangesResponse: AdminOrderChangesResponseSchema,
    AdminOrderEditPreviewResponse: AdminOrderEditPreviewResponseSchema,
    AdminOrderEditResponse: AdminOrderEditResponseSchema,
    AdminOrderFulfillment: AdminOrderFulfillmentSchema,
    AdminOrderItem: AdminOrderItemSchema,
    AdminOrderLineItem: AdminOrderLineItemSchema,
    AdminOrderLinePreview: AdminOrderLinePreviewSchema,
    AdminOrderPreview: AdminOrderPreviewSchema,
    AdminOrderPreviewResponse: AdminOrderPreviewResponseSchema,
    AdminOrderResponse: AdminOrderResponseSchema,
    AdminOrderReturnResponse: AdminOrderReturnResponseSchema,
    AdminOrderShippingMethod: AdminOrderShippingMethodSchema,
    AdminPayment: AdminPaymentSchema,
    AdminPaymentCollection: AdminPaymentCollectionSchema,
    AdminPaymentCollectionResponse: AdminPaymentCollectionResponseSchema,
    AdminPaymentProvider: AdminPaymentProviderSchema,
    AdminPaymentResponse: AdminPaymentResponseSchema,
    AdminPaymentSession: AdminPaymentSessionSchema,
    AdminPlugin: AdminPluginSchema,
    AdminPluginsListResponse: AdminPluginsListResponseSchema,
    AdminPostCancelClaimReqSchema: AdminPostCancelClaimReqSchemaSchema,
    AdminPostCancelExchangeReqSchema: AdminPostCancelExchangeReqSchemaSchema,
    AdminPostCancelReturnReqSchema: AdminPostCancelReturnReqSchemaSchema,
    AdminPostExchangesRequestItemsReturnActionReqSchema:
      AdminPostExchangesRequestItemsReturnActionReqSchemaSchema,
    AdminPostOrderEditsAddItemsReqSchema: AdminPostOrderEditsAddItemsReqSchemaSchema,
    AdminPostOrderEditsItemsActionReqSchema: AdminPostOrderEditsItemsActionReqSchemaSchema,
    AdminPostOrderEditsReqSchema: AdminPostOrderEditsReqSchemaSchema,
    AdminPostOrderEditsShippingActionReqSchema: AdminPostOrderEditsShippingActionReqSchemaSchema,
    AdminPostOrderEditsShippingReqSchema: AdminPostOrderEditsShippingReqSchemaSchema,
    AdminPostOrderEditsUpdateItemQuantityReqSchema:
      AdminPostOrderEditsUpdateItemQuantityReqSchemaSchema,
    AdminPostReturnsDismissItemsActionReqSchema: AdminPostReturnsDismissItemsActionReqSchemaSchema,
    AdminPostReturnsReceiveItemsActionReqSchema: AdminPostReturnsReceiveItemsActionReqSchemaSchema,
    AdminPostReturnsRequestItemsActionReqSchema: AdminPostReturnsRequestItemsActionReqSchemaSchema,
    AdminPostReturnsRequestItemsReqSchema: AdminPostReturnsRequestItemsReqSchemaSchema,
    AdminPostReturnsShippingReqSchema: AdminPostReturnsShippingReqSchemaSchema,
    AdminPrice: AdminPriceSchema,
    AdminPriceList: AdminPriceListSchema,
    AdminPriceListBatchResponse: AdminPriceListBatchResponseSchema,
    AdminPriceListDeleteResponse: AdminPriceListDeleteResponseSchema,
    AdminPriceListListResponse: AdminPriceListListResponseSchema,
    AdminPriceListPrice: AdminPriceListPriceSchema,
    AdminPriceListPriceListResponse: AdminPriceListPriceListResponseSchema,
    AdminPriceListResponse: AdminPriceListResponseSchema,
    AdminPricePreference: AdminPricePreferenceSchema,
    AdminPricePreferenceDeleteResponse: AdminPricePreferenceDeleteResponseSchema,
    AdminPricePreferenceListResponse: AdminPricePreferenceListResponseSchema,
    AdminPricePreferenceResponse: AdminPricePreferenceResponseSchema,
    AdminProduct: AdminProductSchema,
    AdminProductCategory: AdminProductCategorySchema,
    AdminProductCategoryDeleteResponse: AdminProductCategoryDeleteResponseSchema,
    AdminProductCategoryListResponse: AdminProductCategoryListResponseSchema,
    AdminProductCategoryResponse: AdminProductCategoryResponseSchema,
    AdminProductDeleteResponse: AdminProductDeleteResponseSchema,
    AdminProductImage: AdminProductImageSchema,
    AdminProductOption: AdminProductOptionSchema,
    AdminProductOptionDeleteResponse: AdminProductOptionDeleteResponseSchema,
    AdminProductOptionResponse: AdminProductOptionResponseSchema,
    AdminProductOptionValue: AdminProductOptionValueSchema,
    AdminProductOptionValueDeleteResponse: AdminProductOptionValueDeleteResponseSchema,
    AdminProductOptionValueResponse: AdminProductOptionValueResponseSchema,
    AdminProductResponse: AdminProductResponseSchema,
    AdminProductTag: AdminProductTagSchema,
    AdminProductTagDeleteResponse: AdminProductTagDeleteResponseSchema,
    AdminProductTagListResponse: AdminProductTagListResponseSchema,
    AdminProductTagResponse: AdminProductTagResponseSchema,
    AdminProductType: AdminProductTypeSchema,
    AdminProductTypeDeleteResponse: AdminProductTypeDeleteResponseSchema,
    AdminProductTypeListResponse: AdminProductTypeListResponseSchema,
    AdminProductTypeResponse: AdminProductTypeResponseSchema,
    AdminProductVariant: AdminProductVariantSchema,
    AdminProductVariantDeleteResponse: AdminProductVariantDeleteResponseSchema,
    AdminProductVariantInventoryBatchResponse: AdminProductVariantInventoryBatchResponseSchema,
    AdminProductVariantInventoryItemLink: AdminProductVariantInventoryItemLinkSchema,
    AdminProductVariantInventoryLink: AdminProductVariantInventoryLinkSchema,
    AdminProductVariantInventoryLinkDeleteResponse:
      AdminProductVariantInventoryLinkDeleteResponseSchema,
    AdminProductVariantResponse: AdminProductVariantResponseSchema,
    AdminPromotion: AdminPromotionSchema,
    AdminPromotionResponse: AdminPromotionResponseSchema,
    AdminPromotionRule: AdminPromotionRuleSchema,
    AdminPropertyLabel: AdminPropertyLabelSchema,
    AdminPropertyLabelDeleteResponse: AdminPropertyLabelDeleteResponseSchema,
    AdminPropertyLabelListResponse: AdminPropertyLabelListResponseSchema,
    AdminPropertyLabelResponse: AdminPropertyLabelResponseSchema,
    AdminRbacPolicy: AdminRbacPolicySchema,
    AdminRbacRole: AdminRbacRoleSchema,
    AdminReceiveItems: AdminReceiveItemsSchema,
    AdminRefund: AdminRefundSchema,
    AdminRefundPayment: AdminRefundPaymentSchema,
    AdminRefundReason: AdminRefundReasonSchema,
    AdminRefundReasonDeleteResponse: AdminRefundReasonDeleteResponseSchema,
    AdminRegion: AdminRegionSchema,
    AdminRegionCountry: AdminRegionCountrySchema,
    AdminRegionResponse: AdminRegionResponseSchema,
    AdminReindexSearchIndex: AdminReindexSearchIndexSchema,
    AdminRemoveDraftOrderPromotions: AdminRemoveDraftOrderPromotionsSchema,
    AdminRequestOrderEdit: AdminRequestOrderEditSchema,
    AdminRequestOrderTransfer: AdminRequestOrderTransferSchema,
    AdminReservation: AdminReservationSchema,
    AdminReservationResponse: AdminReservationResponseSchema,
    AdminReturn: AdminReturnSchema,
    AdminReturnItem: AdminReturnItemSchema,
    AdminReturnPreviewResponse: AdminReturnPreviewResponseSchema,
    AdminReturnReason: AdminReturnReasonSchema,
    AdminReturnReasonDeleteResponse: AdminReturnReasonDeleteResponseSchema,
    AdminReturnReasonListResponse: AdminReturnReasonListResponseSchema,
    AdminReturnReasonResponse: AdminReturnReasonResponseSchema,
    AdminReturnResponse: AdminReturnResponseSchema,
    AdminRevokeApiKey: AdminRevokeApiKeySchema,
    AdminRuleAttributeOption: AdminRuleAttributeOptionSchema,
    AdminRuleValueOption: AdminRuleValueOptionSchema,
    AdminSalesChannel: AdminSalesChannelSchema,
    AdminSalesChannelDeleteResponse: AdminSalesChannelDeleteResponseSchema,
    AdminSalesChannelResponse: AdminSalesChannelResponseSchema,
    AdminSearchIndex: AdminSearchIndexSchema,
    AdminSearchIndexDeleteResponse: AdminSearchIndexDeleteResponseSchema,
    AdminSearchIndexField: AdminSearchIndexFieldSchema,
    AdminSearchIndexListResponse: AdminSearchIndexListResponseSchema,
    AdminSearchIndexReindexResponse: AdminSearchIndexReindexResponseSchema,
    AdminServiceZone: AdminServiceZoneSchema,
    AdminServiceZoneDeleteResponse: AdminServiceZoneDeleteResponseSchema,
    AdminServiceZoneResponse: AdminServiceZoneResponseSchema,
    AdminSetActiveViewConfiguration: AdminSetActiveViewConfigurationSchema,
    AdminSetLayoutConfiguration: AdminSetLayoutConfigurationSchema,
    AdminShippingOption: AdminShippingOptionSchema,
    AdminShippingOptionDeleteResponse: AdminShippingOptionDeleteResponseSchema,
    AdminShippingOptionPrice: AdminShippingOptionPriceSchema,
    AdminShippingOptionPriceRule: AdminShippingOptionPriceRuleSchema,
    AdminShippingOptionResponse: AdminShippingOptionResponseSchema,
    AdminShippingOptionRule: AdminShippingOptionRuleSchema,
    AdminShippingOptionType: AdminShippingOptionTypeSchema,
    AdminShippingOptionTypeDeleteResponse: AdminShippingOptionTypeDeleteResponseSchema,
    AdminShippingOptionTypeListResponse: AdminShippingOptionTypeListResponseSchema,
    AdminShippingOptionTypeResponse: AdminShippingOptionTypeResponseSchema,
    AdminShippingProfile: AdminShippingProfileSchema,
    AdminShippingProfileDeleteResponse: AdminShippingProfileDeleteResponseSchema,
    AdminShippingProfileResponse: AdminShippingProfileResponseSchema,
    AdminStockLocation: AdminStockLocationSchema,
    AdminStockLocationAddress: AdminStockLocationAddressSchema,
    AdminStockLocationDeleteResponse: AdminStockLocationDeleteResponseSchema,
    AdminStockLocationListResponse: AdminStockLocationListResponseSchema,
    AdminStockLocationResponse: AdminStockLocationResponseSchema,
    AdminStore: AdminStoreSchema,
    AdminStoreCreditAccount: AdminStoreCreditAccountSchema,
    AdminStoreCreditAccountResponse: AdminStoreCreditAccountResponseSchema,
    AdminStoreCreditAccountsResponse: AdminStoreCreditAccountsResponseSchema,
    AdminStoreCurrency: AdminStoreCurrencySchema,
    AdminStoreListResponse: AdminStoreListResponseSchema,
    AdminStoreLocale: AdminStoreLocaleSchema,
    AdminStoreResponse: AdminStoreResponseSchema,
    AdminTaxProvider: AdminTaxProviderSchema,
    AdminTaxRate: AdminTaxRateSchema,
    AdminTaxRateDeleteResponse: AdminTaxRateDeleteResponseSchema,
    AdminTaxRateResponse: AdminTaxRateResponseSchema,
    AdminTaxRateRule: AdminTaxRateRuleSchema,
    AdminTaxRegion: AdminTaxRegionSchema,
    AdminTaxRegionDeleteResponse: AdminTaxRegionDeleteResponseSchema,
    AdminTaxRegionResponse: AdminTaxRegionResponseSchema,
    AdminTransaction: AdminTransactionSchema,
    AdminTransactionsResponse: AdminTransactionsResponseSchema,
    AdminTransferOrderToGuest: AdminTransferOrderToGuestSchema,
    AdminTranslation: AdminTranslationSchema,
    AdminTranslationEntitiesResponse: AdminTranslationEntitiesResponseSchema,
    AdminTranslationSettings: AdminTranslationSettingsSchema,
    AdminTranslationSettingsResponse: AdminTranslationSettingsResponseSchema,
    AdminTranslationStatisticsResponse: AdminTranslationStatisticsResponseSchema,
    AdminTranslationsBatchResponse: AdminTranslationsBatchResponseSchema,
    AdminUnassignUserRole: AdminUnassignUserRoleSchema,
    AdminUnassignUserRoles: AdminUnassignUserRolesSchema,
    AdminUpdateApiKey: AdminUpdateApiKeySchema,
    AdminUpdateClaimItem: AdminUpdateClaimItemSchema,
    AdminUpdateClaimOutboundItem: AdminUpdateClaimOutboundItemSchema,
    AdminUpdateCustomerGroup: AdminUpdateCustomerGroupSchema,
    AdminUpdateDraftOrder: AdminUpdateDraftOrderSchema,
    AdminUpdateDraftOrderActionItem: AdminUpdateDraftOrderActionItemSchema,
    AdminUpdateDraftOrderActionShippingMethod: AdminUpdateDraftOrderActionShippingMethodSchema,
    AdminUpdateDraftOrderItem: AdminUpdateDraftOrderItemSchema,
    AdminUpdateDraftOrderShippingMethod: AdminUpdateDraftOrderShippingMethodSchema,
    AdminUpdateExchangeOutboundItem: AdminUpdateExchangeOutboundItemSchema,
    AdminUpdateFulfillmentSetServiceZone: AdminUpdateFulfillmentSetServiceZoneSchema,
    AdminUpdateGiftCardParams: AdminUpdateGiftCardParamsSchema,
    AdminUpdateInventoryItem: AdminUpdateInventoryItemSchema,
    AdminUpdateInventoryLevel: AdminUpdateInventoryLevelSchema,
    AdminUpdateOrder: AdminUpdateOrderSchema,
    AdminUpdateOrderChange: AdminUpdateOrderChangeSchema,
    AdminUpdatePriceList: AdminUpdatePriceListSchema,
    AdminUpdatePricePreference: AdminUpdatePricePreferenceSchema,
    AdminUpdateProduct: AdminUpdateProductSchema,
    AdminUpdateProductCategory: AdminUpdateProductCategorySchema,
    AdminUpdateProductOption: AdminUpdateProductOptionSchema,
    AdminUpdateProductOptionValue: AdminUpdateProductOptionValueSchema,
    AdminUpdateProductOptionValues: AdminUpdateProductOptionValuesSchema,
    AdminUpdateProductTag: AdminUpdateProductTagSchema,
    AdminUpdateProductType: AdminUpdateProductTypeSchema,
    AdminUpdateProductVariant: AdminUpdateProductVariantSchema,
    AdminUpdateProductVariantPrice: AdminUpdateProductVariantPriceSchema,
    AdminUpdatePromotionRule: AdminUpdatePromotionRuleSchema,
    AdminUpdatePropertyLabel: AdminUpdatePropertyLabelSchema,
    AdminUpdateRefundReason: AdminUpdateRefundReasonSchema,
    AdminUpdateRegion: AdminUpdateRegionSchema,
    AdminUpdateReservation: AdminUpdateReservationSchema,
    AdminUpdateReturnItems: AdminUpdateReturnItemsSchema,
    AdminUpdateReturnReason: AdminUpdateReturnReasonSchema,
    AdminUpdateReturnRequest: AdminUpdateReturnRequestSchema,
    AdminUpdateReturnShipping: AdminUpdateReturnShippingSchema,
    AdminUpdateSalesChannel: AdminUpdateSalesChannelSchema,
    AdminUpdateShippingOption: AdminUpdateShippingOptionSchema,
    AdminUpdateShippingOptionPriceWithCurrency: AdminUpdateShippingOptionPriceWithCurrencySchema,
    AdminUpdateShippingOptionPriceWithRegion: AdminUpdateShippingOptionPriceWithRegionSchema,
    AdminUpdateShippingOptionRule: AdminUpdateShippingOptionRuleSchema,
    AdminUpdateShippingOptionType: AdminUpdateShippingOptionTypeSchema,
    AdminUpdateShippingProfile: AdminUpdateShippingProfileSchema,
    AdminUpdateStockLocation: AdminUpdateStockLocationSchema,
    AdminUpdateStore: AdminUpdateStoreSchema,
    AdminUpdateStoreSupportedCurrency: AdminUpdateStoreSupportedCurrencySchema,
    AdminUpdateStoreSupportedLocale: AdminUpdateStoreSupportedLocaleSchema,
    AdminUpdateTaxRate: AdminUpdateTaxRateSchema,
    AdminUpdateTaxRegion: AdminUpdateTaxRegionSchema,
    AdminUpdateTranslation: AdminUpdateTranslationSchema,
    AdminUpdateTranslationSettings: AdminUpdateTranslationSettingsSchema,
    AdminUpdateUser: AdminUpdateUserSchema,
    AdminUpdateVariantInventoryItem: AdminUpdateVariantInventoryItemSchema,
    AdminUpdateViewConfiguration: AdminUpdateViewConfigurationSchema,
    AdminUploadPreSignedUrl: AdminUploadPreSignedUrlSchema,
    AdminUploadPreSignedUrlResponse: AdminUploadPreSignedUrlResponseSchema,
    AdminUpsertStockLocationAddress: AdminUpsertStockLocationAddressSchema,
    AdminUser: AdminUserSchema,
    AdminUserAuthProvidersResponse: AdminUserAuthProvidersResponseSchema,
    AdminUserDeleteResponse: AdminUserDeleteResponseSchema,
    AdminUserListResponse: AdminUserListResponseSchema,
    AdminUserResetPasswordTokenResponse: AdminUserResetPasswordTokenResponseSchema,
    AdminUserResponse: AdminUserResponseSchema,
    AdminUserRoleListResponse: AdminUserRoleListResponseSchema,
    AdminViewConfiguration: AdminViewConfigurationSchema,
    AdminViewConfigurationResponse: AdminViewConfigurationResponseSchema,
    AdminViewsEntityColumnsResponse: AdminViewsEntityColumnsResponseSchema,
    AdminWorkflowExecution: AdminWorkflowExecutionSchema,
    AdminWorkflowExecutionExecution: AdminWorkflowExecutionExecutionSchema,
    AdminWorkflowExecutionResponse: AdminWorkflowExecutionResponseSchema,
    ApiKeyResponse: ApiKeyResponseSchema,
    BaseCalculatedPriceSet: BaseCalculatedPriceSetSchema,
    BaseCapture: BaseCaptureSchema,
    BaseClaimItem: BaseClaimItemSchema,
    BaseCollection: BaseCollectionSchema,
    BaseExchangeItem: BaseExchangeItemSchema,
    BaseOrder: BaseOrderSchema,
    BaseOrderAddress: BaseOrderAddressSchema,
    BaseOrderChangeAction: BaseOrderChangeActionSchema,
    BaseOrderFulfillment: BaseOrderFulfillmentSchema,
    BaseOrderItemDetail: BaseOrderItemDetailSchema,
    BaseOrderLineItem: BaseOrderLineItemSchema,
    BaseOrderLineItemAdjustment: BaseOrderLineItemAdjustmentSchema,
    BaseOrderLineItemTaxLine: BaseOrderLineItemTaxLineSchema,
    BaseOrderShippingDetail: BaseOrderShippingDetailSchema,
    BaseOrderShippingMethod: BaseOrderShippingMethodSchema,
    BaseOrderShippingMethodAdjustment: BaseOrderShippingMethodAdjustmentSchema,
    BaseOrderShippingMethodTaxLine: BaseOrderShippingMethodTaxLineSchema,
    BaseOrderSummary: BaseOrderSummarySchema,
    BaseOrderTransaction: BaseOrderTransactionSchema,
    BasePayment: BasePaymentSchema,
    BasePaymentCollection: BasePaymentCollectionSchema,
    BasePaymentProvider: BasePaymentProviderSchema,
    BasePaymentSession: BasePaymentSessionSchema,
    BaseProduct: BaseProductSchema,
    BaseProductCategory: BaseProductCategorySchema,
    BaseProductImage: BaseProductImageSchema,
    BaseProductOption: BaseProductOptionSchema,
    BaseProductOptionValue: BaseProductOptionValueSchema,
    BaseProductTag: BaseProductTagSchema,
    BaseProductType: BaseProductTypeSchema,
    BaseProductVariant: BaseProductVariantSchema,
    BasePromotionRuleValue: BasePromotionRuleValueSchema,
    BaseRefund: BaseRefundSchema,
    BaseRefundReason: BaseRefundReasonSchema,
    BaseRuleOperatorOptions: BaseRuleOperatorOptionsSchema,
    CampaignResponse: CampaignResponseSchema,
    CustomerGroupInCustomerFilters: CustomerGroupInCustomerFiltersSchema,
    Error: ErrorSchema,
    IndexInfo: IndexInfoSchema,
    InventoryLevel: InventoryLevelSchema,
    Order: OrderSchema,
    OrderAddress: OrderAddressSchema,
    OrderCreditLine: OrderCreditLineSchema,
    OrderItem: OrderItemSchema,
    OrderLineItem: OrderLineItemSchema,
    OrderLineItemAdjustment: OrderLineItemAdjustmentSchema,
    OrderLineItemTaxLine: OrderLineItemTaxLineSchema,
    OrderShippingMethod: OrderShippingMethodSchema,
    OrderShippingMethodAdjustment: OrderShippingMethodAdjustmentSchema,
    OrderShippingMethodTaxLine: OrderShippingMethodTaxLineSchema,
    OrderTransaction: OrderTransactionSchema,
    PriceRule: PriceRuleSchema,
    RefundReasonResponse: RefundReasonResponseSchema,
    RelationshipFilterConfig: RelationshipFilterConfigSchema,
    WorkflowExecutionContext: WorkflowExecutionContextSchema,
    WorkflowExecutionDefinition: WorkflowExecutionDefinitionSchema,
    WorkflowExecutionFn: WorkflowExecutionFnSchema,
  })
  .get('/admin/api-keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetApiKeysQuery,
    response: {
      200: AdminModel.GetApiKeysResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Api Keys'],
      summary: 'List API Keys',
      description:
        'Retrieve a list of API keys. The API keys can be filtered by fields such as `id`. The API keys can also be sorted or paginated.',
      operationId: 'GetApiKeys',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/api-keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminCreateApiKey',
    response: {
      200: 'AdminApiKeyResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Api Keys'],
      summary: 'Create Api Key',
      description:
        'Create a secret or publishable API key.\nA secret API key is used for admin authentication.\n\nA publishable API key is used by client applications to set the scope of the request.\n',
      operationId: 'PostApiKeys',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/api-keys/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetApiKeysIdParams,
    query: AdminModel.GetApiKeysIdQuery,
    response: {
      200: 'AdminApiKeyResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Api Keys'],
      summary: 'Get API Key',
      description:
        "Retrieve an API key by its ID. You can expand the API key's relations or select the fields that should be returned using the query parameters.",
      operationId: 'GetApiKeysId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/api-keys/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostApiKeysIdParams,
    query: AdminModel.PostApiKeysIdQuery,
    body: 'AdminUpdateApiKey',
    response: {
      200: 'AdminApiKeyResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Api Keys'],
      summary: 'Update an API Key',
      description: "Update an API key's details.",
      operationId: 'PostApiKeysId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/api-keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteApiKeysIdParams,
    response: {
      200: AdminModel.DeleteApiKeysIdResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Api Keys'],
      summary: 'Delete an Api Key',
      description: 'Delete a publishable or secret API key.\n',
      operationId: 'DeleteApiKeysId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/api-keys/:id/revoke', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostApiKeysIdRevokeParams,
    query: AdminModel.PostApiKeysIdRevokeQuery,
    body: 'AdminRevokeApiKey',
    response: {
      200: 'AdminApiKeyResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Api Keys'],
      summary: 'Revoke API Key',
      description:
        "Revokes an API key. If the API key is a secret, it can't be used for authentication anymore. If it's publishable, it can't be used by client applications.\n",
      operationId: 'PostApiKeysIdRevoke',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/api-keys/:id/sales-channels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostApiKeysIdSalesChannelsParams,
    query: AdminModel.PostApiKeysIdSalesChannelsQuery,
    body: 'AdminBatchLink',
    response: {
      200: 'AdminApiKeyResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Api Keys'],
      summary: 'Manage Sales Channels of a Publishable API Key',
      description:
        'Manage the sales channels of a publishable API key, either to associate them or remove them from the API key.',
      operationId: 'PostApiKeysIdSalesChannels',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/audit-logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetAuditLogsQuery,
    response: {
      200: AdminModel.GetAuditLogsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Audit Logs'],
      summary: 'List Audit Logs',
      description:
        'Retrieve a list of audit logs, newest first. The audit logs can be filtered by fields such as `actor_id`, `resource_type`, or `outcome`. The audit logs can also be sorted or paginated. This API route is only available when the Audit Module is installed.',
      operationId: 'GetAuditLogs',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/audit-logs/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetAuditLogsIdParams,
    query: AdminModel.GetAuditLogsIdQuery,
    response: {
      200: 'AdminAuditLogResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Audit Logs'],
      summary: 'Get an Audit Log',
      description:
        'Retrieve an audit log by its ID. You can select the fields that should be returned. This API route is only available when the Audit Module is installed.',
      operationId: 'GetAuditLogsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/campaigns', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetCampaignsQuery,
    response: {
      200: AdminModel.GetCampaignsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Campaigns'],
      summary: 'List Campaigns',
      description:
        'Retrieve a list of campaigns. The campaigns can be filtered by fields such as `id`. The campaigns can also be sorted or paginated.',
      operationId: 'GetCampaigns',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/campaigns', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostCampaignsQuery,
    body: AdminModel.PostCampaignsBody,
    response: {
      200: 'AdminCampaignResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Campaigns'],
      summary: 'Create Campaign',
      description: 'Create a campaign.',
      operationId: 'PostCampaigns',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/campaigns/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetCampaignsIdParams,
    query: AdminModel.GetCampaignsIdQuery,
    response: {
      200: 'AdminCampaignResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Campaigns'],
      summary: 'Get a Campaign',
      description:
        "Retrieve a campaign by its ID. You can expand the campaign's relations or select the fields that should be returned using the query parameters.",
      operationId: 'GetCampaignsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/campaigns/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostCampaignsIdParams,
    query: AdminModel.PostCampaignsIdQuery,
    body: AdminModel.PostCampaignsIdBody,
    response: {
      200: 'AdminCampaignResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Campaigns'],
      summary: 'Update a Campaign',
      description: "Update a campaign's details.",
      operationId: 'PostCampaignsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/campaigns/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteCampaignsIdParams,
    response: {
      200: AdminModel.DeleteCampaignsIdResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Campaigns'],
      summary: 'Delete a Campaign',
      description:
        "Delete a campaign by its ID. This doesn't delete promotions that belong to this campaign.\n",
      operationId: 'DeleteCampaignsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/campaigns/:id/promotions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostCampaignsIdPromotionsParams,
    query: AdminModel.PostCampaignsIdPromotionsQuery,
    body: 'AdminBatchLink',
    response: {
      200: 'AdminCampaignResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Campaigns'],
      summary: 'Manage the Promotions of a Campaign',
      description:
        'Manage the promotions of a campaign, either by adding them or removing them from the campaign.',
      operationId: 'PostCampaignsIdPromotions',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/claims', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetClaimsQuery,
    response: {
      200: 'AdminClaimListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Claims'],
      summary: 'List Claims',
      description:
        'Retrieve a list of claims. The claims can be filtered by fields such as `id`. The claims can also be sorted or paginated.',
      operationId: 'GetClaims',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/claims', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostClaimsQuery,
    body: 'AdminCreateClaim',
    response: {
      200: 'AdminClaimOrderResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Claims'],
      summary: 'Create a Claim',
      description:
        'Create a claim. The claim is still in the request state, and the changes are only applied on the order once the claim is confirmed.',
      operationId: 'PostClaims',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/claims/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetClaimsIdParams,
    query: AdminModel.GetClaimsIdQuery,
    response: {
      200: 'AdminClaimResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Claims'],
      summary: 'Get a Claim',
      description:
        "Retrieve a claim by its ID. You can expand the claim's relations or select the fields that should be returned using the query parameters.",
      operationId: 'GetClaimsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/claims/:id/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostClaimsIdCancelParams,
    body: 'AdminPostCancelClaimReqSchema',
    response: {
      200: 'AdminClaimResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Claims'],
      summary: 'Cancel a Claim',
      description: 'Cancel a claim and its associated return.',
      operationId: 'PostClaimsIdCancel',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/claims/:id/claim-items', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostClaimsIdClaimItemsParams,
    query: AdminModel.PostClaimsIdClaimItemsQuery,
    body: 'AdminAddClaimItems',
    response: {
      200: 'AdminClaimPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Claims'],
      summary: 'Add Claim Items to a Claim',
      description:
        'Add order items to a claim as claim items. These claim items will have the action `WRITE_OFF_ITEM`.',
      operationId: 'PostClaimsIdClaimItems',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/claims/:id/claim-items/:action_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostClaimsIdClaimItemsAction_idParams,
    query: AdminModel.PostClaimsIdClaimItemsAction_idQuery,
    body: 'AdminUpdateClaimItem',
    response: {
      200: 'AdminClaimPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Claims'],
      summary: 'Update a Claim Item',
      description:
        "Update an order item in a claim by the ID of the item's `WRITE_OFF_ITEM` action.\n\nEvery item has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'PostClaimsIdClaimItemsAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/claims/:id/claim-items/:action_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteClaimsIdClaimItemsAction_idParams,
    query: AdminModel.DeleteClaimsIdClaimItemsAction_idQuery,
    response: {
      200: 'AdminClaimPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Claims'],
      summary: 'Remove a Claim Item from a Claim',
      description:
        "Remove an order item from a claim by the ID of the item's `WRITE_OFF_ITEM` action.\n\nEvery item has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'DeleteClaimsIdClaimItemsAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/claims/:id/inbound/items', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostClaimsIdInboundItemsParams,
    body: 'AdminPostReturnsRequestItemsReqSchema',
    response: {
      200: 'AdminClaimReturnPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Claims'],
      summary: 'Add Inbound Items to a Claim',
      description:
        'Add inbound (or return) items to a claim. These inbound items will have a `RETURN_ITEM` action.\n',
      operationId: 'PostClaimsIdInboundItems',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/claims/:id/inbound/items/:action_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostClaimsIdInboundItemsAction_idParams,
    body: 'AdminPostReturnsRequestItemsActionReqSchema',
    response: {
      200: 'AdminClaimReturnPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Claims'],
      summary: 'Update Inbound Items of a Claim',
      description:
        "Update an inbound (or return) item of a claim using the `ID` of the item's `RETURN_ITEM` action.\n\nEvery item has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'PostClaimsIdInboundItemsAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/claims/:id/inbound/items/:action_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteClaimsIdInboundItemsAction_idParams,
    query: AdminModel.DeleteClaimsIdInboundItemsAction_idQuery,
    response: {
      200: 'AdminClaimReturnPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Claims'],
      summary: 'Remove an Inbound Item from Claim',
      description:
        "Remove an inbound (or return) item from a claim using the `ID` of the item's `RETURN_ITEM` action.\n\nEvery item has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'DeleteClaimsIdInboundItemsAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/claims/:id/inbound/shipping-method', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostClaimsIdInboundShippingMethodParams,
    body: 'AdminPostReturnsShippingReqSchema',
    response: {
      200: 'AdminClaimReturnPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Claims'],
      summary: 'Add an Inbound Shipping Method to a Claim',
      description:
        'Add an inbound (or return) shipping method to a claim. The inbound shipping method will have a `SHIPPING_ADD` action.\n',
      operationId: 'PostClaimsIdInboundShippingMethod',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/claims/:id/inbound/shipping-method/:action_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostClaimsIdInboundShippingMethodAction_idParams,
    query: AdminModel.PostClaimsIdInboundShippingMethodAction_idQuery,
    body: 'AdminClaimUpdateInboundShipping',
    response: {
      200: 'AdminClaimPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Claims'],
      summary: 'Update Inbound Shipping Method of a Claim',
      description:
        "Update the shipping method for returning items in the claim using the `ID` of the method's `SHIPPING_ADD` action.\n\nEvery shipping method has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'PostClaimsIdInboundShippingMethodAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/claims/:id/inbound/shipping-method/:action_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteClaimsIdInboundShippingMethodAction_idParams,
    query: AdminModel.DeleteClaimsIdInboundShippingMethodAction_idQuery,
    response: {
      200: 'AdminClaimReturnPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Claims'],
      summary: 'Remove Inbound Shipping Method from Claim',
      description:
        "Remove the shipping method for returning items in the claim using the `ID` of the method's `SHIPPING_ADD` action.\n\nEvery shipping method has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'DeleteClaimsIdInboundShippingMethodAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/claims/:id/outbound/items', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostClaimsIdOutboundItemsParams,
    query: AdminModel.PostClaimsIdOutboundItemsQuery,
    body: 'AdminAddClaimOutboundItems',
    response: {
      200: 'AdminClaimPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Claims'],
      summary: 'Add Outbound Items to a Claim',
      description:
        'Add outbound (or new) items to a claim. These outbound items will have an `ITEM_ADD` action.\n',
      operationId: 'PostClaimsIdOutboundItems',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/claims/:id/outbound/items/:action_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostClaimsIdOutboundItemsAction_idParams,
    query: AdminModel.PostClaimsIdOutboundItemsAction_idQuery,
    body: 'AdminUpdateClaimOutboundItem',
    response: {
      200: 'AdminClaimPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Claims'],
      summary: 'Update Outbound Item of a Claim',
      description:
        "Update an outbound (or new) item of a claim using the `ID` of the item's `ITEM_ADD` action.\n\nEvery item has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'PostClaimsIdOutboundItemsAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/claims/:id/outbound/items/:action_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteClaimsIdOutboundItemsAction_idParams,
    query: AdminModel.DeleteClaimsIdOutboundItemsAction_idQuery,
    response: {
      200: 'AdminClaimPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Claims'],
      summary: 'Remove an Outbound Item from Claim',
      description:
        "Remove an outbound (or new) item from a claim using the `ID` of the item's `ITEM_ADD` action.\n\nEvery item has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'DeleteClaimsIdOutboundItemsAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/claims/:id/outbound/shipping-method', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostClaimsIdOutboundShippingMethodParams,
    query: AdminModel.PostClaimsIdOutboundShippingMethodQuery,
    body: 'AdminClaimAddOutboundShipping',
    response: {
      200: 'AdminClaimPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Claims'],
      summary: 'Add Outbound Shipping Methods to a Claim',
      description:
        'Add an outbound shipping method to a claim. The outbound shipping method will have a `SHIPPING_ADD` action.\n',
      operationId: 'PostClaimsIdOutboundShippingMethod',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/claims/:id/outbound/shipping-method/:action_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostClaimsIdOutboundShippingMethodAction_idParams,
    query: AdminModel.PostClaimsIdOutboundShippingMethodAction_idQuery,
    body: 'AdminClaimUpdateOutboundShipping',
    response: {
      200: 'AdminClaimPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Claims'],
      summary: 'Update Outbound Shipping Method of a Claim',
      description:
        "Update the shipping method for delivering outbound items in a claim using the `ID` of the method's `SHIPPING_ADD` action.\n\nEvery shipping method has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'PostClaimsIdOutboundShippingMethodAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/claims/:id/outbound/shipping-method/:action_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteClaimsIdOutboundShippingMethodAction_idParams,
    query: AdminModel.DeleteClaimsIdOutboundShippingMethodAction_idQuery,
    response: {
      200: 'AdminClaimPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Claims'],
      summary: 'Remove Outbound Shipping Method from Claim',
      description:
        "Remove the shipping method for delivering outbound items in the claim using the `ID` of the method's `SHIPPING_ADD` action.\n\nEvery shipping method has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'DeleteClaimsIdOutboundShippingMethodAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/claims/:id/request', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostClaimsIdRequestParams,
    query: AdminModel.PostClaimsIdRequestQuery,
    response: {
      200: 'AdminClaimRequestResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Claims'],
      summary: 'Confirm a Claim Request',
      description: 'Confirm a claim request, applying its changes on the associated order.',
      operationId: 'PostClaimsIdRequest',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/claims/:id/request', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteClaimsIdRequestParams,
    response: {
      200: 'AdminClaimDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Claims'],
      summary: 'Cancel Claim Request',
      description: 'Cancel a requested claim.',
      operationId: 'DeleteClaimsIdRequest',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/collections', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetCollectionsQuery,
    response: {
      200: 'AdminCollectionListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Collections'],
      summary: 'List Collections',
      description:
        'Retrieve a list of collections. The collections can be filtered by fields such as `id`. The collections can also be sorted or paginated.',
      operationId: 'GetCollections',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/collections', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostCollectionsQuery,
    body: AdminModel.PostCollectionsBody,
    response: {
      200: 'AdminCollectionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Collections'],
      summary: 'Create Collection',
      description: 'Create a collection.',
      operationId: 'PostCollections',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/collections/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetCollectionsIdParams,
    query: AdminModel.GetCollectionsIdQuery,
    response: {
      200: 'AdminCollectionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Collections'],
      summary: 'Get a Collection',
      description:
        "Retrieve a collection by its ID. You can expand the collection's relations or select the fields that should be returned using the query parameters.",
      operationId: 'GetCollectionsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/collections/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostCollectionsIdParams,
    query: AdminModel.PostCollectionsIdQuery,
    body: AdminModel.PostCollectionsIdBody,
    response: {
      200: 'AdminCollectionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Collections'],
      summary: 'Update a Collection',
      description: "Update a collection's details.",
      operationId: 'PostCollectionsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/collections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteCollectionsIdParams,
    response: {
      200: 'AdminCollectionDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Collections'],
      summary: 'Delete a Collection',
      description: 'Delete a product collection.',
      operationId: 'DeleteCollectionsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/collections/:id/products', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostCollectionsIdProductsParams,
    query: AdminModel.PostCollectionsIdProductsQuery,
    body: 'AdminBatchLink',
    response: {
      200: 'AdminCollectionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Collections'],
      summary: 'Manage Products of a Collection',
      description:
        'Manage the products of a collection by adding or removing them from the collection.',
      operationId: 'PostCollectionsIdProducts',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/currencies', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetCurrenciesQuery,
    response: {
      200: 'AdminCurrencyListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Currencies'],
      summary: 'List Currencies',
      description:
        'Retrieve a list of currencies. The currencies can be filtered by fields such as `id`. The currencies can also be sorted or paginated.',
      operationId: 'GetCurrencies',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/currencies/:code', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetCurrenciesCodeParams,
    query: AdminModel.GetCurrenciesCodeQuery,
    response: {
      200: 'AdminCurrencyResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Currencies'],
      summary: 'Get a Currency',
      description:
        "Retrieve a currency by its code. You can expand the currency's relations or select the fields that should be returned using the query parameters.",
      operationId: 'GetCurrenciesCode',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/customer-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetCustomerGroupsQuery,
    response: {
      200: AdminModel.GetCustomerGroupsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Customer Groups'],
      summary: 'List Customer Groups',
      description:
        'Retrieve a list of customer groups. The customer groups can be filtered by fields such as `id`. The customer groups can also be sorted or paginated.',
      operationId: 'GetCustomerGroups',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/customer-groups', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostCustomerGroupsQuery,
    body: 'AdminCreateCustomerGroup',
    response: {
      200: 'AdminCustomerGroupResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Customer Groups'],
      summary: 'Create Customer Group',
      description: 'Create a customer group.',
      operationId: 'PostCustomerGroups',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/customer-groups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetCustomerGroupsIdParams,
    query: AdminModel.GetCustomerGroupsIdQuery,
    response: {
      200: 'AdminCustomerGroupResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Customer Groups'],
      summary: 'Get a Customer Group',
      description:
        "Retrieve a customer group by its ID. You can expand the customer group's relations or select the fields that should be returned.",
      operationId: 'GetCustomerGroupsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/customer-groups/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostCustomerGroupsIdParams,
    query: AdminModel.PostCustomerGroupsIdQuery,
    body: 'AdminUpdateCustomerGroup',
    response: {
      200: 'AdminCustomerGroupResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Customer Groups'],
      summary: 'Update a Customer Group',
      description: "Update a customer group's details.",
      operationId: 'PostCustomerGroupsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/customer-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteCustomerGroupsIdParams,
    response: {
      200: AdminModel.DeleteCustomerGroupsIdResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Customer Groups'],
      summary: 'Delete a Customer Group',
      description: "Delete a customer group. Customers in the group aren't deleted.\n",
      operationId: 'DeleteCustomerGroupsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/customer-groups/:id/customers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostCustomerGroupsIdCustomersParams,
    query: AdminModel.PostCustomerGroupsIdCustomersQuery,
    body: 'AdminBatchLink',
    response: {
      200: 'AdminCustomerGroupResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Customer Groups'],
      summary: 'Manage Customers of a Customer Group',
      description: 'Manage the customers of a group to add or remove them from the group.',
      operationId: 'PostCustomerGroupsIdCustomers',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/customers', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetCustomersQuery,
    response: {
      200: AdminModel.GetCustomersResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Customers'],
      summary: 'List Customers',
      description:
        'Retrieve a list of customers. The customers can be filtered by fields such as `id`. The customers can also be sorted or paginated.',
      operationId: 'GetCustomers',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/customers', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostCustomersQuery,
    body: AdminModel.PostCustomersBody,
    response: {
      200: 'AdminCustomerResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Customers'],
      summary: 'Create Customer',
      description: 'Create a customer.',
      operationId: 'PostCustomers',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/customers/export', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostCustomersExportQuery,
    body: 'AdminExportCustomerRequest',
    response: {
      202: 'AdminExportCustomerResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Customers'],
      summary: 'Export Customers',
      description:
        "Start a customer export process to retrieve a file of exported customers. Use the query parameters to filter the exported customers and select the fields to include.\n\nYou'll receive in the response the transaction ID of the workflow generating the file. To check the status of the execution, send a GET request to `/admin/workflows-executions/export-customers/:transaction-id`.\n\nOnce the execution finishes successfully, a notification is created for the export. You can retrieve the notifications using the `/admin/notification` API route to retrieve the file's download URL.\n",
      operationId: 'PostCustomersExport',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/customers/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetCustomersIdParams,
    query: AdminModel.GetCustomersIdQuery,
    response: {
      200: 'AdminCustomerResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Customers'],
      summary: 'Get a Customer',
      description:
        "Retrieve a customer by its ID. You can expand the customer's relations or select the fields that should be returned.",
      operationId: 'GetCustomersId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/customers/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostCustomersIdParams,
    query: AdminModel.PostCustomersIdQuery,
    body: AdminModel.PostCustomersIdBody,
    response: {
      200: 'AdminCustomerResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Customers'],
      summary: 'Update a Customer',
      description: "Update a customer's details.",
      operationId: 'PostCustomersId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/customers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteCustomersIdParams,
    response: {
      200: AdminModel.DeleteCustomersIdResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Customers'],
      summary: 'Delete a Customer',
      description: 'Delete a customer.',
      operationId: 'DeleteCustomersId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/customers/:id/addresses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetCustomersIdAddressesParams,
    query: AdminModel.GetCustomersIdAddressesQuery,
    response: {
      200: AdminModel.GetCustomersIdAddressesResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Customers'],
      summary: 'List Addresses',
      description:
        'Retrieve a list of addresses in a customer. The addresses can be filtered by fields like `query`. The addresses can also be paginated.',
      operationId: 'GetCustomersIdAddresses',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/customers/:id/addresses', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostCustomersIdAddressesParams,
    query: AdminModel.PostCustomersIdAddressesQuery,
    body: AdminModel.PostCustomersIdAddressesBody,
    response: {
      200: 'AdminCustomerResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Customers'],
      summary: 'Add a Customer Address',
      description: 'Add an address to a customer.',
      operationId: 'PostCustomersIdAddresses',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/customers/:id/addresses/:address_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetCustomersIdAddressesAddress_idParams,
    query: AdminModel.GetCustomersIdAddressesAddress_idQuery,
    response: {
      200: 'AdminCustomerAddressResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Customers'],
      summary: 'List Addresses',
      description:
        "Retrieve a list of a customer's addresses. The addresses can be filtered by fields like `company`. The addresses can also be paginated.",
      operationId: 'GetCustomersIdAddressesAddress_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/customers/:id/addresses/:address_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostCustomersIdAddressesAddress_idParams,
    query: AdminModel.PostCustomersIdAddressesAddress_idQuery,
    body: AdminModel.PostCustomersIdAddressesAddress_idBody,
    response: {
      200: 'AdminCustomerResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Customers'],
      summary: "Update a Customer's Address",
      description: "Update a customer address's details.",
      operationId: 'PostCustomersIdAddressesAddress_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/customers/:id/addresses/:address_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteCustomersIdAddressesAddress_idParams,
    query: AdminModel.DeleteCustomersIdAddressesAddress_idQuery,
    response: {
      200: AdminModel.DeleteCustomersIdAddressesAddress_idResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Customers'],
      summary: 'Remove an Address from Customer',
      description: "Remove a customer's address.",
      operationId: 'DeleteCustomersIdAddressesAddress_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/customers/:id/customer-groups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostCustomersIdCustomerGroupsParams,
    query: AdminModel.PostCustomersIdCustomerGroupsQuery,
    body: 'AdminBatchLink',
    response: {
      200: 'AdminCustomerResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Customers'],
      summary: 'Manage Customer Groups of Customer',
      description:
        'Manage the customer groups of a customer, adding or removing the customer from those groups.',
      operationId: 'PostCustomersIdCustomerGroups',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/draft-orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetDraftOrdersQuery,
    response: {
      200: 'AdminDraftOrderListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Draft Orders'],
      summary: 'List Draft Orders',
      description:
        'Retrieve a list of draft orders. The draft orders can be filtered by fields such as `id`. The draft orders can also be sorted or paginated.',
      operationId: 'GetDraftOrders',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/draft-orders', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostDraftOrdersQuery,
    body: AdminModel.PostDraftOrdersBody,
    response: {
      200: 'AdminDraftOrderResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Draft Orders'],
      summary: 'Create Draft Order',
      description:
        'Create a draft order. This creates an order with the `is_draft_order` property enabled. You can later convert the draft order to an order.',
      operationId: 'PostDraftOrders',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/draft-orders/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetDraftOrdersIdParams,
    query: AdminModel.GetDraftOrdersIdQuery,
    response: {
      200: 'AdminDraftOrderResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Draft Orders'],
      summary: 'Get a Draft Order',
      description:
        "Retrieve a draft order by its ID. You can expand the draft order's relations or select the fields that should be returned using the query parameters.",
      operationId: 'GetDraftOrdersId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/draft-orders/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostDraftOrdersIdParams,
    query: AdminModel.PostDraftOrdersIdQuery,
    body: 'AdminUpdateDraftOrder',
    response: {
      200: 'AdminDraftOrderResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Draft Orders'],
      summary: 'Update a Draft Order',
      description:
        "Update a draft order's details. This doesn't include updating the draft order's items, shipping methods, or promotions. To update those, you need to create an edit that you can later request or confirm.",
      operationId: 'PostDraftOrdersId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/draft-orders/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteDraftOrdersIdParams,
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Draft Orders'],
      summary: 'Delete a Draft Order',
      description: 'Delete a draft order.',
      operationId: 'DeleteDraftOrdersId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/draft-orders/:id/convert-to-order', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostDraftOrdersIdConvertToOrderParams,
    body: 'AdminDraftOrderParams',
    response: {
      200: 'AdminOrderResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Draft Orders'],
      summary: 'Convert a Draft Order to an Order',
      description:
        'Convert a draft order to an order. This will finalize the draft order and create a new order with the same details.',
      operationId: 'PostDraftOrdersIdConvertToOrder',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/draft-orders/:id/edit', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostDraftOrdersIdEditParams,
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Draft Orders'],
      summary: 'Create a Draft Order Edit',
      description:
        "Create an edit on a draft order. This will allow you to make changes to the draft order's items, shipping methods, or promotions. Once you've made the necessar changes, you can later either request the edit (which requires a confirmation from the customer), or force-confirm the edit.",
      operationId: 'PostDraftOrdersIdEdit',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/draft-orders/:id/edit', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteDraftOrdersIdEditParams,
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Draft Orders'],
      summary: 'Cancel Edit on Draft Order',
      description: 'Cancel an unconfirmed edit on a draft order.',
      operationId: 'DeleteDraftOrdersIdEdit',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/draft-orders/:id/edit/confirm', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostDraftOrdersIdEditConfirmParams,
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Draft Orders'],
      summary: 'Confirm an Edit on a Draft Order',
      description:
        'Confirm an edit on a draft order. This will apply the changes made to the draft order.',
      operationId: 'PostDraftOrdersIdEditConfirm',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/draft-orders/:id/edit/items', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostDraftOrdersIdEditItemsParams,
    body: 'AdminAddDraftOrderItems',
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Draft Orders'],
      summary: 'Add Item to Draft Order Edit',
      description: 'Add an item to a draft order edit.',
      operationId: 'PostDraftOrdersIdEditItems',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/draft-orders/:id/edit/items/item/:item_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostDraftOrdersIdEditItemsItemItem_idParams,
    body: 'AdminUpdateDraftOrderItem',
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Draft Orders'],
      summary: 'Update Existing Item in Draft Order Edit',
      description: 'Update an existing item in a draft order edit.',
      operationId: 'PostDraftOrdersIdEditItemsItemItem_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/draft-orders/:id/edit/items/:action_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostDraftOrdersIdEditItemsAction_idParams,
    body: 'AdminUpdateDraftOrderActionItem',
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Draft Orders'],
      summary: 'Update New Item in Draft Order Edit',
      description:
        "Update a new item that was added to a draft order edit by the ID of the item's `ITEM_ADD` action.\n\nEvery item has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'PostDraftOrdersIdEditItemsAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/draft-orders/:id/edit/items/:action_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteDraftOrdersIdEditItemsAction_idParams,
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Draft Orders'],
      summary: 'Remove Item from Draft Order Edit',
      description:
        "Remove an order item from a draft order edit by the ID of the item's `ITEM_ADD` or `ITEM_UPDATE` action.\n\nEvery item has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'DeleteDraftOrdersIdEditItemsAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/draft-orders/:id/edit/promotions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostDraftOrdersIdEditPromotionsParams,
    body: 'AdminAddDraftOrderPromotions',
    response: {
      200: 'AdminDraftOrderPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Draft Orders'],
      summary: 'Add Promotions to Draft Order Edit',
      description: 'Add promotions to a draft order edit.',
      operationId: 'PostDraftOrdersIdEditPromotions',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/draft-orders/:id/edit/promotions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteDraftOrdersIdEditPromotionsParams,
    body: 'AdminRemoveDraftOrderPromotions',
    response: {
      200: 'AdminDraftOrderPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Draft Orders'],
      summary: 'Remove Promotions from Draft Order Edit',
      description: 'Remove specified promotions from a draft order edit.',
      operationId: 'DeleteDraftOrdersIdEditPromotions',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/draft-orders/:id/edit/request', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostDraftOrdersIdEditRequestParams,
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Draft Orders'],
      summary: 'Request Edit on Draft Order',
      description:
        "Change the status of a draft order's edit to be requested. Later, the edit can be confirmed or canceled.",
      operationId: 'PostDraftOrdersIdEditRequest',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/draft-orders/:id/edit/shipping-methods', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostDraftOrdersIdEditShippingMethodsParams,
    body: 'AdminAddDraftOrderShippingMethod',
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Draft Orders'],
      summary: 'Add Shipping Method to Draft Order Edit',
      description: 'Add a shipping method to a draft order edit.',
      operationId: 'PostDraftOrdersIdEditShippingMethods',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post(
    '/admin/draft-orders/:id/edit/shipping-methods/method/:method_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.PostDraftOrdersIdEditShippingMethodsMethodMethod_idParams,
      body: 'AdminUpdateDraftOrderShippingMethod',
      response: {
        200: t.Void(),
        400: 'Error',
        401: t.Void(),
        404: 'Error',
        409: 'Error',
        422: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Draft Orders'],
        summary: 'Update Existing Shipping Method in Draft Order Edit',
        description: 'Update an existing shipping method in a draft order edit.',
        operationId: 'PostDraftOrdersIdEditShippingMethodsMethodMethod_id',
        security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
      },
    },
  )
  .delete('/admin/draft-orders/:id/edit/shipping-methods/method/:method_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteDraftOrdersIdEditShippingMethodsMethodMethod_idParams,
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Draft Orders'],
      summary: 'Remove Shipping Method from Draft Order Edit',
      description: 'Remove an existing shipping method from a draft order edit.',
      operationId: 'DeleteDraftOrdersIdEditShippingMethodsMethodMethod_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/draft-orders/:id/edit/shipping-methods/:action_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostDraftOrdersIdEditShippingMethodsAction_idParams,
    body: 'AdminUpdateDraftOrderActionShippingMethod',
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Draft Orders'],
      summary: 'Update New Shipping Method in Draft Order Edit',
      description:
        "Update a new shipping method that was added to a draft order edit using the `ID` of the method's `SHIPPING_ADD` action.\n\nEvery shipping method has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'PostDraftOrdersIdEditShippingMethodsAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/draft-orders/:id/edit/shipping-methods/:action_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteDraftOrdersIdEditShippingMethodsAction_idParams,
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Draft Orders'],
      summary: 'Remove New Shipping Method from Draft Order',
      description:
        "Remove a shipping method that was added to a draft order edit using the `ID` of the method's `SHIPPING_ADD` action.\n\nEvery shipping method has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'DeleteDraftOrdersIdEditShippingMethodsAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/exchanges', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetExchangesQuery,
    response: {
      200: AdminModel.GetExchangesResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Exchanges'],
      summary: 'List Exchanges',
      description:
        'Retrieve a list of exchanges. The exchanges can be filtered by fields such as `id`. The exchanges can also be sorted or paginated.',
      operationId: 'GetExchanges',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/exchanges', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostExchangesQuery,
    body: 'AdminCreateExchange',
    response: {
      200: 'AdminExchangeOrderResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Exchanges'],
      summary: 'Create Exchange',
      description:
        "Create an exchange request. Its changes aren't applied on the order until the exchange is confirmed.",
      operationId: 'PostExchanges',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/exchanges/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetExchangesIdParams,
    query: AdminModel.GetExchangesIdQuery,
    response: {
      200: 'AdminExchangeResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Exchanges'],
      summary: 'Get an Exchange',
      description:
        "Retrieve an exchange by its ID. You can expand the exchange's relations or select the fields that should be returned using query parameters.",
      operationId: 'GetExchangesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/exchanges/:id/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostExchangesIdCancelParams,
    body: 'AdminPostCancelExchangeReqSchema',
    response: {
      200: 'AdminExchangeResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Exchanges'],
      summary: 'Cancel an Exchange',
      description: 'Cancel an exchange and its associated return.',
      operationId: 'PostExchangesIdCancel',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/exchanges/:id/inbound/items', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostExchangesIdInboundItemsParams,
    query: AdminModel.PostExchangesIdInboundItemsQuery,
    body: 'AdminAddExchangeInboundItems',
    response: {
      200: 'AdminExchangeReturnResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Exchanges'],
      summary: 'Add Inbound Items to an Exchange',
      description:
        'Add inbound (or return) items to an exchange. These inbound items will have the action `RETURN_ITEM`.',
      operationId: 'PostExchangesIdInboundItems',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/exchanges/:id/inbound/items/:action_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostExchangesIdInboundItemsAction_idParams,
    body: 'AdminPostExchangesRequestItemsReturnActionReqSchema',
    response: {
      200: 'AdminExchangeReturnResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Exchanges'],
      summary: 'Update an Inbount Item of an Exchange',
      description:
        "Update an inbound (or return) item from an exchange using the `ID` of the item's `RETURN_ITEM` action.\n\nEvery item has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'PostExchangesIdInboundItemsAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/exchanges/:id/inbound/items/:action_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteExchangesIdInboundItemsAction_idParams,
    query: AdminModel.DeleteExchangesIdInboundItemsAction_idQuery,
    response: {
      200: 'AdminExchangeReturnResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Exchanges'],
      summary: 'Remove Inbound Item from Exchange',
      description:
        "Remove an inbound (or return) item from an exchange using the `ID` of the item's `RETURN_ITEM` action.\n\nEvery item has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'DeleteExchangesIdInboundItemsAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/exchanges/:id/inbound/shipping-method', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostExchangesIdInboundShippingMethodParams,
    body: 'AdminPostReturnsShippingReqSchema',
    response: {
      200: 'AdminExchangeReturnResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Exchanges'],
      summary: 'Add an Inbound Shipping Method to an Exchange',
      description:
        'Add an inbound (or return) shipping method to an exchange. The inbound shipping method will have a `SHIPPING_ADD` action.',
      operationId: 'PostExchangesIdInboundShippingMethod',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post(
    '/admin/exchanges/:id/inbound/shipping-method/:action_id',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.PostExchangesIdInboundShippingMethodAction_idParams,
      query: AdminModel.PostExchangesIdInboundShippingMethodAction_idQuery,
      body: 'AdminExchangeUpdateInboundShipping',
      response: {
        200: 'AdminExchangePreviewResponse',
        400: 'Error',
        401: t.Void(),
        404: 'Error',
        409: 'Error',
        422: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Exchanges'],
        summary: 'Update Inbound Shipping Method of an Exchange',
        description:
          "Update the shipping method for returning items in the exchange using the `ID` of the method's `SHIPPING_ADD` action.\n\nEvery shipping method has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
        operationId: 'PostExchangesIdInboundShippingMethodAction_id',
        security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
      },
    },
  )
  .delete('/admin/exchanges/:id/inbound/shipping-method/:action_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteExchangesIdInboundShippingMethodAction_idParams,
    query: AdminModel.DeleteExchangesIdInboundShippingMethodAction_idQuery,
    response: {
      200: 'AdminExchangeReturnResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Exchanges'],
      summary: 'Remove Inbound Shipping Method from Exchange',
      description:
        "Remove the shipping method for returning items in the exchange using the `ID` of the method's `SHIPPING_ADD` action.\n\nEvery shipping method has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'DeleteExchangesIdInboundShippingMethodAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/exchanges/:id/outbound/items', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostExchangesIdOutboundItemsParams,
    query: AdminModel.PostExchangesIdOutboundItemsQuery,
    body: 'AdminAddExchangeOutboundItems',
    response: {
      200: 'AdminExchangePreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Exchanges'],
      summary: 'Add Outbound Items to Exchange',
      description:
        'Add outbound (or new) items to an exchange. These outbound items will have the action `ITEM_ADD`.',
      operationId: 'PostExchangesIdOutboundItems',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/exchanges/:id/outbound/items/:action_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostExchangesIdOutboundItemsAction_idParams,
    query: AdminModel.PostExchangesIdOutboundItemsAction_idQuery,
    body: 'AdminUpdateExchangeOutboundItem',
    response: {
      200: 'AdminExchangePreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Exchanges'],
      summary: 'Update Outbound Item of an Exchange',
      description:
        "Update an outbound (or new) item from an exchange using the `ID` of the item's `ITEM_ADD` action.\n\nEvery item has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'PostExchangesIdOutboundItemsAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/exchanges/:id/outbound/items/:action_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteExchangesIdOutboundItemsAction_idParams,
    query: AdminModel.DeleteExchangesIdOutboundItemsAction_idQuery,
    response: {
      200: 'AdminExchangePreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Exchanges'],
      summary: 'Remove Outbound Item from Exchange',
      description:
        "Remove an outbound (or new) item from an exchange using the `ID` of the item's `ITEM_ADD` action.\n\nEvery item has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'DeleteExchangesIdOutboundItemsAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/exchanges/:id/outbound/shipping-method', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostExchangesIdOutboundShippingMethodParams,
    query: AdminModel.PostExchangesIdOutboundShippingMethodQuery,
    body: 'AdminExchangeAddOutboundShipping',
    response: {
      200: 'AdminExchangePreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Exchanges'],
      summary: 'Add Outbound Shipping Method to Exchange',
      description:
        'Add an outbound shipping method to an exchange. The outbound shipping method will have a `SHIPPING_ADD` action.',
      operationId: 'PostExchangesIdOutboundShippingMethod',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post(
    '/admin/exchanges/:id/outbound/shipping-method/:action_id',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.PostExchangesIdOutboundShippingMethodAction_idParams,
      query: AdminModel.PostExchangesIdOutboundShippingMethodAction_idQuery,
      body: 'AdminExchangeUpdateOutboundShipping',
      response: {
        200: 'AdminExchangePreviewResponse',
        400: 'Error',
        401: t.Void(),
        404: 'Error',
        409: 'Error',
        422: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Exchanges'],
        summary: 'Update Outbound Shipping Method of Exchange',
        description:
          "Update the shipping method for delivering outbound items in the exchange using the `ID` of the method's `SHIPPING_ADD` action.\n\nEvery shipping method has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
        operationId: 'PostExchangesIdOutboundShippingMethodAction_id',
        security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
      },
    },
  )
  .delete('/admin/exchanges/:id/outbound/shipping-method/:action_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteExchangesIdOutboundShippingMethodAction_idParams,
    query: AdminModel.DeleteExchangesIdOutboundShippingMethodAction_idQuery,
    response: {
      200: 'AdminExchangePreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Exchanges'],
      summary: 'Remove Outbound Shipping Method from Exchange',
      description:
        "Remove the shipping method for delivering outbound items in the exchange using the `ID` of the method's `SHIPPING_ADD` action.\n\nEvery shipping method has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'DeleteExchangesIdOutboundShippingMethodAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/exchanges/:id/request', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostExchangesIdRequestParams,
    query: AdminModel.PostExchangesIdRequestQuery,
    response: {
      200: 'AdminExchangeRequestResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Exchanges'],
      summary: 'Confirm an Exchange',
      description: 'Confirm an exchange request, applying its changes on the associated order.',
      operationId: 'PostExchangesIdRequest',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/exchanges/:id/request', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteExchangesIdRequestParams,
    response: {
      200: 'AdminExchangeDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Exchanges'],
      summary: 'Cancel Exchange Request',
      description: 'Cancel a requested exchange.',
      operationId: 'DeleteExchangesIdRequest',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/feature-flags', () => { throw new Error('Not implemented') }, {
    response: {
      200: AdminModel.GetFeatureFlagsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Feature Flags'],
      summary: 'List Feature Flags',
      description:
        'Retrieve a list of feature flags. The feature flags can be filtered by fields such as `id`. The feature flags can also be sorted or paginated.',
      operationId: 'GetFeatureFlags',
    },
  })
  .get('/admin/fulfillment-providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetFulfillmentProvidersQuery,
    response: {
      200: 'AdminFulfillmentProviderListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Fulfillment Providers'],
      summary: 'List Fulfillment Providers',
      description:
        'Retrieve a list of fulfillment providers. The fulfillment providers can be filtered by fields such as `id`. The fulfillment providers can also be sorted or paginated.',
      operationId: 'GetFulfillmentProviders',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/fulfillment-providers/:id/options', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetFulfillmentProvidersIdOptionsParams,
    response: {
      200: 'AdminFulfillmentProviderOptionsListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Fulfillment Providers'],
      summary: 'List Fulfillment Options',
      description:
        'Retrieve the list of fulfillment options of a fulfillment provider. These options may be retrieved from an integrated third-party service.',
      operationId: 'GetFulfillmentProvidersIdOptions',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/fulfillment-sets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteFulfillmentSetsIdParams,
    response: {
      200: 'AdminFulfillmentSetDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Fulfillment Sets'],
      summary: 'Delete Fulfillment Set',
      description: 'Delete a fulfillment set.',
      operationId: 'DeleteFulfillmentSetsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/fulfillment-sets/:id/service-zones', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostFulfillmentSetsIdServiceZonesParams,
    query: AdminModel.PostFulfillmentSetsIdServiceZonesQuery,
    body: 'AdminCreateFulfillmentSetServiceZone',
    response: {
      200: 'AdminFulfillmentSetResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Fulfillment Sets'],
      summary: 'Add a Service Zone to a Fulfillment Set',
      description: 'Add a service zone to a fulfillment set.',
      operationId: 'PostFulfillmentSetsIdServiceZones',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/fulfillment-sets/:id/service-zones/:zone_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetFulfillmentSetsIdServiceZonesZone_idParams,
    query: AdminModel.GetFulfillmentSetsIdServiceZonesZone_idQuery,
    response: {
      200: 'AdminServiceZoneResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Fulfillment Sets'],
      summary: 'Get a Service Zone in a Fulfillment Set',
      description: 'Retrieve a service zone that belongs to a fulfillment set. be paginated.',
      operationId: 'GetFulfillmentSetsIdServiceZonesZone_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/fulfillment-sets/:id/service-zones/:zone_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostFulfillmentSetsIdServiceZonesZone_idParams,
    query: AdminModel.PostFulfillmentSetsIdServiceZonesZone_idQuery,
    body: 'AdminUpdateFulfillmentSetServiceZone',
    response: {
      200: 'AdminFulfillmentSetResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Fulfillment Sets'],
      summary: 'Update the Service Zone of a Fulfillment Set',
      description: 'Update the details of a service zone in a fulfillment set.',
      operationId: 'PostFulfillmentSetsIdServiceZonesZone_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/fulfillment-sets/:id/service-zones/:zone_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteFulfillmentSetsIdServiceZonesZone_idParams,
    response: {
      200: 'AdminServiceZoneDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Fulfillment Sets'],
      summary: 'Remove a Service Zone from Fulfillment Set',
      description: 'Remove a service zone that belongs to a fulfillment set.',
      operationId: 'DeleteFulfillmentSetsIdServiceZonesZone_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/fulfillments', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostFulfillmentsQuery,
    body: 'AdminCreateFulfillment',
    response: {
      200: 'AdminFulfillmentResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Fulfillments'],
      summary: 'Create Fulfillment',
      description: 'Create a fulfillment for an order, return, exchange, and more.',
      operationId: 'PostFulfillments',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/fulfillments/:id/cancel', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostFulfillmentsIdCancelParams,
    query: AdminModel.PostFulfillmentsIdCancelQuery,
    response: {
      200: 'AdminFulfillmentResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Fulfillments'],
      summary: 'Cancel a Fulfillment',
      description:
        "Cancel a fulfillment. The fulfillment can't be shipped or delivered.\n\nTo cancel the fulfillment, the `cancelFulfillment` method of the associated fulfillment provider is used.\n",
      operationId: 'PostFulfillmentsIdCancel',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/fulfillments/:id/shipment', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostFulfillmentsIdShipmentParams,
    query: AdminModel.PostFulfillmentsIdShipmentQuery,
    body: 'AdminCreateFulfillmentShipment',
    response: {
      200: 'AdminFulfillmentResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Fulfillments'],
      summary: 'Create a Shipment for a Fulfillment',
      description:
        'Create a shipment for a fulfillment. The fulfillment must not be shipped or canceled.',
      operationId: 'PostFulfillmentsIdShipment',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/gift-cards', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetGiftCardsQuery,
    response: {
      200: 'AdminGiftCardsResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Gift Cards'],
      summary: 'List Gift Cards',
      description:
        'Retrieve a list of gift cards. The gift cards can be filtered by fields such as `id`. The gift cards can also be sorted or paginated.',
      operationId: 'GetGiftCards',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/gift-cards', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminCreateGiftCardParams',
    response: {
      200: 'AdminGiftCardResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Gift Cards'],
      summary: 'Create Gift Card',
      description: 'Create a gift card.',
      operationId: 'PostGiftCards',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/gift-cards/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetGiftCardsIdParams,
    response: {
      200: 'AdminGiftCardResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Gift Cards'],
      summary: 'Get a Gift Card',
      description:
        "Retrieve a gift card by its ID. You can expand the gift card's relations or select the fields that should be returned.",
      operationId: 'GetGiftCardsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/gift-cards/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostGiftCardsIdParams,
    body: 'AdminUpdateGiftCardParams',
    response: {
      200: 'AdminGiftCardResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Gift Cards'],
      summary: 'Update a Gift Card',
      description: "Update a gift card's details.",
      operationId: 'PostGiftCardsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/gift-cards/:id/orders', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetGiftCardsIdOrdersParams,
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Gift Cards'],
      summary: "List Gift Card's Orders",
      description: 'Retrieve the list of orders that a gift card was used in.',
      operationId: 'GetGiftCardsIdOrders',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/index/details', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'AdminIndexDetailsResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Index'],
      summary: 'Get Index Details',
      description:
        'Retrieve index metadata, including entity type, status, last synced key, and last updated timestamp.',
      operationId: 'GetIndexDetails',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/index/sync', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminIndexSyncPayload',
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Index'],
      summary: 'Trigger Index Sync',
      description: 'Trigger reindexing or re-ingestion of the Index Module.',
      operationId: 'PostIndexSync',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/inventory-items', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetInventoryItemsQuery,
    response: {
      200: AdminModel.GetInventoryItemsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Inventory Items'],
      summary: 'List Inventory Items',
      description:
        'Retrieve a list of inventory items. The inventory items can be filtered by fields such as `id`. The inventory items can also be sorted or paginated.',
      operationId: 'GetInventoryItems',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/inventory-items', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostInventoryItemsQuery,
    body: 'AdminCreateInventoryItem',
    response: {
      200: 'AdminInventoryItemResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Inventory Items'],
      summary: 'Create Inventory Item',
      description: 'Create an inventory item.',
      operationId: 'PostInventoryItems',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/inventory-items/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostInventoryItemsExportQuery,
    response: {
      202: 'AdminExportInventoryItemResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Inventory Items'],
      summary: 'Export Inventory Items',
      description:
        "Start an inventory items export process to retrieve a CSV of exported inventory items.\n\nYou'll receive in the response the transaction ID of the workflow generating the CSV file. To check the status of the execution, send a GET request to `/admin/workflows-executions/export-inventory-items/:transaction-id`.\nOnce the execution finishes successfully, a notification is created for the export. You can retrieve the notifications using the `/admin/notification` API route to retrieve the file's download URL.\n",
      operationId: 'PostInventoryItemsExport',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/inventory-items/location-levels/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminBatchInventoryItemsLocationLevels',
    response: {
      200: 'AdminBatchInventoryItemsLocationLevelsResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Inventory Items'],
      summary: 'Manage Inventory Levels',
      description: 'Manage inventory levels to create, update, or delete them.',
      operationId: 'PostInventoryItemsLocationLevelsBatch',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/inventory-items/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetInventoryItemsIdParams,
    query: AdminModel.GetInventoryItemsIdQuery,
    response: {
      200: 'AdminInventoryItemResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Inventory Items'],
      summary: 'Get a Inventory Item',
      description:
        "Retrieve a inventory item by its ID. You can expand the inventory item's relations or select the fields that should be returned.",
      operationId: 'GetInventoryItemsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/inventory-items/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostInventoryItemsIdParams,
    query: AdminModel.PostInventoryItemsIdQuery,
    body: 'AdminUpdateInventoryItem',
    response: {
      200: 'AdminInventoryItemResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Inventory Items'],
      summary: 'Update an Inventory Item',
      description: "Update an inventory item's details.",
      operationId: 'PostInventoryItemsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/inventory-items/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteInventoryItemsIdParams,
    response: {
      200: AdminModel.DeleteInventoryItemsIdResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Inventory Items'],
      summary: 'Delete Inventory Item',
      description: 'Delete an inventory item.',
      operationId: 'DeleteInventoryItemsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/inventory-items/:id/location-levels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetInventoryItemsIdLocationLevelsParams,
    query: AdminModel.GetInventoryItemsIdLocationLevelsQuery,
    response: {
      200: AdminModel.GetInventoryItemsIdLocationLevelsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Inventory Items'],
      summary: 'List Inventory Levels',
      description:
        'Retrieve a list of inventory levels associated with an inventory item. The inventory levels can be filtered by fields like `location_id`. The inventory levels can also be paginated.',
      operationId: 'GetInventoryItemsIdLocationLevels',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/inventory-items/:id/location-levels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostInventoryItemsIdLocationLevelsParams,
    query: AdminModel.PostInventoryItemsIdLocationLevelsQuery,
    body: 'AdminBatchCreateInventoryItemLocationLevels',
    response: {
      200: 'AdminInventoryItemResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Inventory Items'],
      summary: 'Create Inventory Level for Inventory Item',
      description: 'Create an inventory level for an inventory item.',
      operationId: 'PostInventoryItemsIdLocationLevels',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/inventory-items/:id/location-levels/batch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostInventoryItemsIdLocationLevelsBatchParams,
    body: 'AdminBatchInventoryItemLocationLevels',
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Inventory Items'],
      summary: 'Manage Inventory Levels of Inventory Item',
      description: 'Manage the inventory levels of an inventory item to create or delete them.',
      operationId: 'PostInventoryItemsIdLocationLevelsBatch',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post(
    '/admin/inventory-items/:id/location-levels/:location_id',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.PostInventoryItemsIdLocationLevelsLocation_idParams,
      query: AdminModel.PostInventoryItemsIdLocationLevelsLocation_idQuery,
      body: 'AdminUpdateInventoryLevel',
      response: {
        200: 'AdminInventoryItemResponse',
        400: 'Error',
        401: t.Void(),
        404: 'Error',
        409: 'Error',
        422: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Inventory Items'],
        summary: 'Update an Inventory Level of an Inventory Item',
        description:
          "Updates the details of an inventory item's inventory level using its associated location ID.",
        operationId: 'PostInventoryItemsIdLocationLevelsLocation_id',
        security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
      },
    },
  )
  .delete('/admin/inventory-items/:id/location-levels/:location_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteInventoryItemsIdLocationLevelsLocation_idParams,
    query: AdminModel.DeleteInventoryItemsIdLocationLevelsLocation_idQuery,
    response: {
      200: AdminModel.DeleteInventoryItemsIdLocationLevelsLocation_idResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Inventory Items'],
      summary: 'Remove Inventory Level of Inventory Item',
      description:
        'Remove the inventory level of an inventory item.\n\nIf the inventory level has reserved quantity greater than `0`, an error is thrown.\n',
      operationId: 'DeleteInventoryItemsIdLocationLevelsLocation_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/invites', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetInvitesQuery,
    response: {
      200: AdminModel.GetInvitesResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Invites'],
      summary: 'List Invites',
      description:
        'Retrieve a list of invites. The invites can be filtered by fields such as `id`. The invites can also be sorted or paginated.',
      operationId: 'GetInvites',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/invites', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostInvitesQuery,
    body: AdminModel.PostInvitesBody,
    response: {
      200: 'AdminInviteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Invites'],
      summary: 'Create Invite',
      description: 'Create a invite.',
      operationId: 'PostInvites',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/invites/accept', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostInvitesAcceptQuery,
    body: 'AdminGetInviteAcceptParams',
    response: {
      200: AdminModel.PostInvitesAcceptResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Invites'],
      summary: 'Accept Invite',
      description:
        "Accept an invite and create a new user.\nSince the user isn't created yet, the JWT token used in the authorization header is retrieved from the `/auth/user/emailpass/register` API route (or a provider other than `emailpass`). The user can then authenticate using the `/auth/user/emailpass` API route.\n",
      operationId: 'PostInvitesAccept',
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/invites/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetInvitesIdParams,
    query: AdminModel.GetInvitesIdQuery,
    response: {
      200: 'AdminInviteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Invites'],
      summary: 'Get an Invite',
      description:
        "Retrieve an invite by its ID. You can expand the invite's relations or select the fields that should be returned.",
      operationId: 'GetInvitesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/invites/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteInvitesIdParams,
    response: {
      200: AdminModel.DeleteInvitesIdResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Invites'],
      summary: 'Delete Invite',
      description: 'Delete an invite.',
      operationId: 'DeleteInvitesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/invites/:id/resend', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostInvitesIdResendParams,
    query: AdminModel.PostInvitesIdResendQuery,
    response: {
      200: 'AdminInviteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Invites'],
      summary: 'Refresh Invite Token',
      description: 'Refresh the token of an invite.',
      operationId: 'PostInvitesIdResend',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/layouts/configurations', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetLayoutsConfigurationsQuery,
    response: {
      200: AdminModel.GetLayoutsConfigurationsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Layouts'],
      summary: 'List Layout Configurations',
      description:
        'Retrieve a list of layout configurations made by admin users. The layouts can be filtered by fields such as `id`. The layouts can also be sorted or paginated.',
      operationId: 'GetLayoutsConfigurations',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/layouts/:zone/configuration', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetLayoutsZoneConfigurationParams,
    response: {
      200: 'AdminLayoutConfigurationResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Layouts'],
      summary: 'List Layout Configurations',
      description:
        'Retrieve a list of layout configurations for a specific zone. These are the configurations made by the users for their admin dashboard layouts.',
      operationId: 'GetLayoutsZoneConfiguration',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/layouts/:zone/configuration', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostLayoutsZoneConfigurationParams,
    body: 'AdminSetLayoutConfiguration',
    response: {
      200: 'AdminLayoutConfigurationResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Layouts'],
      summary: 'Add Layout Configuration',
      description:
        'Add a layout configuration for a specific zone. This allows you to customize the layout of the admin dashboard for that zone, including the arrangement of widgets and other UI elements.',
      operationId: 'PostLayoutsZoneConfiguration',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/layouts/:zone/configuration', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteLayoutsZoneConfigurationParams,
    response: {
      200: AdminModel.DeleteLayoutsZoneConfigurationResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Layouts'],
      summary: 'Clear Configuration of Layout',
      description:
        'Clears all user layout configurations for a given zone. This action will remove any customizations made by the user and revert to the system defaults.',
      operationId: 'DeleteLayoutsZoneConfiguration',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/locales', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetLocalesQuery,
    response: {
      200: 'AdminLocaleListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Locales'],
      summary: 'List Locales',
      description:
        'Retrieve a list of locales. The locales can be filtered by fields such as `code`. The locales can also be sorted or paginated.',
      operationId: 'GetLocales',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/locales/:code', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetLocalesCodeParams,
    query: AdminModel.GetLocalesCodeQuery,
    response: {
      200: 'AdminLocaleResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Locales'],
      summary: 'Get a Locale',
      description:
        "Retrieve a locale by its code. You can expand the locale's relations or select the fields that should be returned.",
      operationId: 'GetLocalesCode',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/modules', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'AdminModulesListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Modules'],
      summary: 'List Modules',
      description:
        'Retrieve the modules installed in the Medusa application. You can use this API route to check whether a module, such as the RBAC Module, is installed.',
      operationId: 'GetModules',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/notifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetNotificationsQuery,
    response: {
      200: 'AdminNotificationListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'List Notifications',
      description:
        'Retrieve a list of notifications. The notifications can be filtered by fields such as `id`. The notifications can also be sorted or paginated.',
      operationId: 'GetNotifications',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/notifications/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetNotificationsIdParams,
    query: AdminModel.GetNotificationsIdQuery,
    response: {
      200: 'AdminNotificationResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Get a Notification',
      description:
        "Retrieve a notification by its ID. You can expand the notification's relations or select the fields that should be returned.",
      operationId: 'GetNotificationsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/order-changes/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostOrderChangesIdParams,
    query: AdminModel.PostOrderChangesIdQuery,
    body: 'AdminUpdateOrderChange',
    response: {
      200: 'AdminOrderChangeResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Order Changes'],
      summary: 'Update an Order Change',
      description:
        "Update an order change's details. An order change can be an exchange, claim, or edit. For example, you can edit whether an exchange carries over the parent order's promotion.",
      operationId: 'PostOrderChangesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/order-edits', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminPostOrderEditsReqSchema',
    response: {
      200: 'AdminOrderEditResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Order Edits'],
      summary: 'Create Order Edit',
      description: 'Create an order edit.',
      operationId: 'PostOrderEdits',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/order-edits/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteOrderEditsIdParams,
    response: {
      200: AdminModel.DeleteOrderEditsIdResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Order Edits'],
      summary: 'Cancel Order Edit',
      description: 'Cancel a requested order edit.',
      operationId: 'DeleteOrderEditsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/order-edits/:id/confirm', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostOrderEditsIdConfirmParams,
    response: {
      200: 'AdminOrderEditPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Order Edits'],
      summary: 'Confirm Order Edit',
      description: 'Confirm an order edit request and apply the changes on the order.',
      operationId: 'PostOrderEditsIdConfirm',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/order-edits/:id/items', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostOrderEditsIdItemsParams,
    body: 'AdminPostOrderEditsAddItemsReqSchema',
    response: {
      200: 'AdminOrderEditPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Order Edits'],
      summary: 'Add Items to Order Edit',
      description: 'Add new items to an order edit. These items will have the action `ITEM_ADD`.',
      operationId: 'PostOrderEditsIdItems',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/order-edits/:id/items/item/:item_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostOrderEditsIdItemsItemItem_idParams,
    body: 'AdminPostOrderEditsUpdateItemQuantityReqSchema',
    response: {
      200: 'AdminOrderEditPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Order Edits'],
      summary: 'Update Order Item Quantity of Order Edit',
      description:
        "Update an existing order item's quantity of an order edit.\nYou can also use this API route to remove an item from an order by setting its quantity to `0`.\n",
      operationId: 'PostOrderEditsIdItemsItemItem_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/order-edits/:id/items/:action_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostOrderEditsIdItemsAction_idParams,
    body: 'AdminPostOrderEditsItemsActionReqSchema',
    response: {
      200: 'AdminOrderEditPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Order Edits'],
      summary: 'Update an Item in an Order Edit',
      description:
        "Update an added item in the order edit by the ID of the item's `ITEM_ADD` action.\n\nEvery item has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'PostOrderEditsIdItemsAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/order-edits/:id/items/:action_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteOrderEditsIdItemsAction_idParams,
    response: {
      200: 'AdminOrderEditPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Order Edits'],
      summary: 'Remove Item from Order Edit',
      description:
        "Remove an added item in the order edit by the ID of the item's `ITEM_ADD` action.\n\nEvery item has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'DeleteOrderEditsIdItemsAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/order-edits/:id/request', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostOrderEditsIdRequestParams,
    body: 'AdminRequestOrderEdit',
    response: {
      200: 'AdminOrderEditPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Order Edits'],
      summary: 'Request Order Edit',
      description: 'Change the status of an active order edit to requested.',
      operationId: 'PostOrderEditsIdRequest',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/order-edits/:id/shipping-method', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostOrderEditsIdShippingMethodParams,
    body: 'AdminPostOrderEditsShippingReqSchema',
    response: {
      200: 'AdminOrderEditPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Order Edits'],
      summary: 'Add Shipping Method to Order Edit',
      description:
        'Add a shipping method to an exchange. The shipping method will have a `SHIPPING_ADD` action.',
      operationId: 'PostOrderEditsIdShippingMethod',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/order-edits/:id/shipping-method/:action_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostOrderEditsIdShippingMethodAction_idParams,
    body: 'AdminPostOrderEditsShippingActionReqSchema',
    response: {
      200: 'AdminOrderEditPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Order Edits'],
      summary: 'Update Shipping Method of an Order Edit',
      description:
        "Update a shipping method in the order edit by the ID of the method's `SHIPPING_ADD` action.\n\nEvery shipping method has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'PostOrderEditsIdShippingMethodAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/order-edits/:id/shipping-method/:action_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteOrderEditsIdShippingMethodAction_idParams,
    response: {
      200: 'AdminOrderEditPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Order Edits'],
      summary: 'Remove Shipping Method from Order Edit',
      description:
        "Remove a shipping method in the order edit by the ID of the method's `SHIPPING_ADD` action.\n\nEvery shipping method has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'DeleteOrderEditsIdShippingMethodAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetOrdersQuery,
    response: {
      200: AdminModel.GetOrdersResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Orders'],
      summary: 'List Orders',
      description:
        'Retrieve a list of orders. The orders can be filtered by fields such as `id`. The orders can also be sorted or paginated.',
      operationId: 'GetOrders',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/orders/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostOrdersExportQuery,
    response: {
      202: 'AdminExportOrderResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Orders'],
      summary: 'Export Orders',
      description:
        "Start an order export process to retrieve a CSV of exported orders.\n\nYou'll receive in the response the transaction ID of the workflow generating the CSV file. To check the status of the execution, send a GET request to `/admin/workflows-executions/export-orders/:transaction-id`.\n\nOnce the execution finishes successfully, a notification is created for the export. You can retrieve the notifications using the `/admin/notification` API route to retrieve the file's download URL.\n",
      operationId: 'PostOrdersExport',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/orders/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetOrdersIdParams,
    query: AdminModel.GetOrdersIdQuery,
    response: {
      200: 'AdminOrderResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Orders'],
      summary: 'Get an Order',
      description:
        "Retrieve an order by its ID. You can expand the order's relations or select the fields that should be returned.",
      operationId: 'GetOrdersId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/orders/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostOrdersIdParams,
    query: AdminModel.PostOrdersIdQuery,
    body: 'AdminUpdateOrder',
    response: {
      200: 'AdminOrderResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Orders'],
      summary: 'Update Order',
      description:
        "Update an order's details.\n\nUpdating the order's shipping or billing address doesn't recalculate the order's taxes or totals; the existing tax lines are preserved as-is. You also can't change the address's `country_code`.",
      operationId: 'PostOrdersId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/orders/:id/archive', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostOrdersIdArchiveParams,
    query: AdminModel.PostOrdersIdArchiveQuery,
    response: {
      200: 'AdminOrderResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Orders'],
      summary: 'Archive an Order',
      description: 'Change the status of an order to archived.',
      operationId: 'PostOrdersIdArchive',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/orders/:id/cancel', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostOrdersIdCancelParams,
    query: AdminModel.PostOrdersIdCancelQuery,
    response: {
      200: 'AdminOrderResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Orders'],
      summary: 'Cancel Order',
      description:
        "Cancel an order. The cancelation fails if:\n- The order has captured payments.\n\n\n- The order has refund payments.\n\n\n- The order has fulfillments that aren't canceled.\n",
      operationId: 'PostOrdersIdCancel',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/orders/:id/changes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetOrdersIdChangesParams,
    query: AdminModel.GetOrdersIdChangesQuery,
    response: {
      200: 'AdminOrderChangesResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Orders'],
      summary: 'List Changes on an Order',
      description:
        'Retrieve a list of changes made on an order, including returns, exchanges, etc...\n\nThe changes can be filtered by fields like `created_at`. The changes can also be paginated.\n',
      operationId: 'GetOrdersIdChanges',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/orders/:id/complete', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostOrdersIdCompleteParams,
    query: AdminModel.PostOrdersIdCompleteQuery,
    body: AdminModel.PostOrdersIdCompleteBody,
    response: {
      200: 'AdminOrderResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Orders'],
      summary: 'Complete Order',
      description: 'Mark an order as completed.',
      operationId: 'PostOrdersIdComplete',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/orders/:id/credit-lines', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostOrdersIdCreditLinesParams,
    query: AdminModel.PostOrdersIdCreditLinesQuery,
    body: 'AdminCreateOrderCreditLine',
    response: {
      200: 'AdminOrderResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Orders'],
      summary: 'Create Credit Line for Order',
      description: 'Create a credit line for an order.',
      operationId: 'PostOrdersIdCreditLines',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/orders/:id/fulfillments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostOrdersIdFulfillmentsParams,
    query: AdminModel.PostOrdersIdFulfillmentsQuery,
    body: AdminModel.PostOrdersIdFulfillmentsBody,
    response: {
      200: 'AdminOrderResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Orders'],
      summary: 'Create an Order Fulfillment',
      description:
        'Create a fulfillment for an order. The creation fails if the order is canceled.',
      operationId: 'PostOrdersIdFulfillments',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/orders/:id/fulfillments/:fulfillment_id/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostOrdersIdFulfillmentsFulfillment_idCancelParams,
    body: AdminModel.PostOrdersIdFulfillmentsFulfillment_idCancelBody,
    response: {
      200: 'AdminOrderResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Orders'],
      summary: 'Cancel Fulfillment',
      description:
        "Cancel an order's fulfillment. The fulfillment can't be canceled if it's shipped.",
      operationId: 'PostOrdersIdFulfillmentsFulfillment_idCancel',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post(
    '/admin/orders/:id/fulfillments/:fulfillment_id/mark-as-delivered',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.PostOrdersIdFulfillmentsFulfillment_idMarkAsDeliveredParams,
      query: AdminModel.PostOrdersIdFulfillmentsFulfillment_idMarkAsDeliveredQuery,
      body: 'AdminMarkOrderFulfillmentAsDelivered',
      response: {
        200: 'AdminOrderResponse',
        400: 'Error',
        401: t.Void(),
        404: 'Error',
        409: 'Error',
        422: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Orders'],
        summary: 'Mark a Fulfillment as Delivered.',
        description: "Mark an order's fulfillment as delivered.",
        operationId: 'PostOrdersIdFulfillmentsFulfillment_idMarkAsDelivered',
        security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
      },
    },
  )
  .post(
    '/admin/orders/:id/fulfillments/:fulfillment_id/shipments',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.PostOrdersIdFulfillmentsFulfillment_idShipmentsParams,
      query: AdminModel.PostOrdersIdFulfillmentsFulfillment_idShipmentsQuery,
      body: AdminModel.PostOrdersIdFulfillmentsFulfillment_idShipmentsBody,
      response: {
        200: 'AdminOrderResponse',
        400: 'Error',
        401: t.Void(),
        404: 'Error',
        409: 'Error',
        422: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Orders'],
        summary: "Create Shipment for an Order's Fulfillment",
        description: "Create a shipment for an order's fulfillment.",
        operationId: 'PostOrdersIdFulfillmentsFulfillment_idShipments',
        security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
      },
    },
  )
  .get('/admin/orders/:id/line-items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetOrdersIdLineItemsParams,
    query: AdminModel.GetOrdersIdLineItemsQuery,
    response: {
      200: AdminModel.GetOrdersIdLineItemsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Orders'],
      summary: 'List Line Items',
      description:
        'Retrieve a list of line items in a order. The line items can be filtered by fields like FILTER FIELDS. The line items can also be paginated.',
      operationId: 'GetOrdersIdLineItems',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/orders/:id/payment-sessions/authorize', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostOrdersIdPaymentSessionsAuthorizeParams,
    body: 'AdminAuthorizeOrderPaymentSession',
    response: {
      200: 'AdminAuthorizeOrderPaymentSessionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Orders'],
      summary: 'Authorize Payment Session',
      description:
        'Authorize a payment session for an order. This is useful for orders created from draft orders.',
      operationId: 'PostOrdersIdPaymentSessionsAuthorize',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/orders/:id/preview', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetOrdersIdPreviewParams,
    response: {
      200: 'AdminOrderPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Orders'],
      summary: 'Get Preview',
      description: 'Retrieve a preview of an order using its associated change, such as an edit.',
      operationId: 'GetOrdersIdPreview',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/orders/:id/shipping-options', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetOrdersIdShippingOptionsParams,
    response: {
      200: AdminModel.GetOrdersIdShippingOptionsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Orders'],
      summary: 'List Shipping Options for Order',
      description:
        'Retrieve a list of shipping options that can be used for outbound shipping in an order. This is especially useful when adding outbound shipping to order exchanges or claims.',
      operationId: 'GetOrdersIdShippingOptions',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/orders/:id/transfer', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostOrdersIdTransferParams,
    query: AdminModel.PostOrdersIdTransferQuery,
    body: 'AdminRequestOrderTransfer',
    response: {
      200: 'AdminOrderResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Orders'],
      summary: 'Request Order Transfer',
      description:
        'Request an order to be transfered to another customer. The transfer is confirmed by sending a request to the [Accept Order Transfer](https://docs.medusajs.com/api/store#orders_postordersidtransferaccept) Store API route.',
      operationId: 'PostOrdersIdTransfer',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/orders/:id/transfer/cancel', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostOrdersIdTransferCancelParams,
    query: AdminModel.PostOrdersIdTransferCancelQuery,
    response: {
      200: 'AdminOrderResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Orders'],
      summary: 'Cancel Transfer Request',
      description: 'Cancel a request to transfer an order to another customer.',
      operationId: 'PostOrdersIdTransferCancel',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/orders/:id/transfer/guest', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostOrdersIdTransferGuestParams,
    query: AdminModel.PostOrdersIdTransferGuestQuery,
    body: 'AdminTransferOrderToGuest',
    response: {
      200: 'AdminOrderResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Orders'],
      summary: 'Transfer Order to Guest Customer',
      description:
        'Transfer an order to a guest customer. This is useful when the order email was incorrectly entered and you want to set it to a guest customer. The order will be transferred to a new guest customer with the provided email. For transferring orders to registered customer, check out the [Request Order Transfer](https://docs.medusajs.com/api/admin#orders_postordersidtransfer) API route instead.',
      operationId: 'PostOrdersIdTransferGuest',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/payment-collections', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostPaymentCollectionsQuery,
    body: 'AdminCreatePaymentCollection',
    response: {
      200: 'AdminPaymentCollectionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Payment Collections'],
      summary: 'Create Payment Collection',
      description: 'Create a payment collection.',
      operationId: 'PostPaymentCollections',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/payment-collections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeletePaymentCollectionsIdParams,
    response: {
      200: 'AdminDeletePaymentCollectionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Payment Collections'],
      summary: 'Delete a Payment Collection',
      description: 'Delete a payment collection.',
      operationId: 'DeletePaymentCollectionsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/payment-collections/:id/mark-as-paid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostPaymentCollectionsIdMarkAsPaidParams,
    query: AdminModel.PostPaymentCollectionsIdMarkAsPaidQuery,
    body: 'AdminMarkPaymentCollectionAsPaid',
    response: {
      200: 'AdminPaymentCollectionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Payment Collections'],
      summary: 'Mark a Payment Collection as Paid',
      description:
        'Mark a payment collection as paid. This creates and authorizes a payment session, then capture its payment, using the manual payment provider.',
      operationId: 'PostPaymentCollectionsIdMarkAsPaid',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/payment-collections/:id/payment-sessions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostPaymentCollectionsIdPaymentSessionsParams,
    query: AdminModel.PostPaymentCollectionsIdPaymentSessionsQuery,
    body: 'AdminInitializePaymentSession',
    response: {
      200: 'AdminPaymentCollectionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Payment Collections'],
      summary: 'Initialize Payment Session in Payment Collection',
      description:
        'Initialize a Payment Session in a payment collection. This is useful for orders placed outside the checkout flow, such as draft orders, or when a payment session needs to be re-initialized for an existing payment collection.',
      operationId: 'PostPaymentCollectionsIdPaymentSessions',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/payments', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetPaymentsQuery,
    response: {
      200: AdminModel.GetPaymentsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Payments'],
      summary: 'List Payments',
      description:
        'Retrieve a list of payments. The payments can be filtered by fields such as `id`. The payments can also be sorted or paginated.',
      operationId: 'GetPayments',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/payments/payment-providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetPaymentsPaymentProvidersQuery,
    response: {
      200: AdminModel.GetPaymentsPaymentProvidersResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Payments'],
      summary: 'List Payment Providers',
      description:
        'Retrieve a list of payment providers. The payment providers can be filtered by fields such as `id`. The payment providers can also be sorted or paginated.',
      operationId: 'GetPaymentsPaymentProviders',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/payments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetPaymentsIdParams,
    query: AdminModel.GetPaymentsIdQuery,
    response: {
      200: 'AdminPaymentResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Payments'],
      summary: 'Get a Payment',
      description:
        "Retrieve a payment by its ID. You can expand the payment's relations or select the fields that should be returned.",
      operationId: 'GetPaymentsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/payments/:id/capture', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostPaymentsIdCaptureParams,
    query: AdminModel.PostPaymentsIdCaptureQuery,
    body: 'AdminCapturePayment',
    response: {
      200: 'AdminPaymentResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Payments'],
      summary: 'Capture Payment',
      description:
        "Capture an amount of a payment. This uses the `capturePayment` method of the payment provider associated with the payment's collection.",
      operationId: 'PostPaymentsIdCapture',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/payments/:id/refund', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostPaymentsIdRefundParams,
    query: AdminModel.PostPaymentsIdRefundQuery,
    body: 'AdminRefundPayment',
    response: {
      200: 'AdminPaymentResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Payments'],
      summary: 'Refund Payment',
      description:
        "Refund an amount of a payment. This uses the `refundPayment` method of the payment provider associated with the payment's collection.",
      operationId: 'PostPaymentsIdRefund',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/plugins', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'AdminPluginsListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Plugins'],
      summary: 'List Plugins',
      description: 'Retrieve the list of plugins installed in the Medusa application.',
      operationId: 'GetPlugins',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/price-lists', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetPriceListsQuery,
    response: {
      200: 'AdminPriceListListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Price Lists'],
      summary: 'List Price Lists',
      description:
        'Retrieve a list of price lists. The price lists can be filtered by fields such as `id`. The price lists can also be sorted or paginated.',
      operationId: 'GetPriceLists',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/price-lists', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostPriceListsQuery,
    body: 'AdminCreatePriceList',
    response: {
      200: 'AdminPriceListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Price Lists'],
      summary: 'Create Price List',
      description: 'Create a price list.',
      operationId: 'PostPriceLists',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/price-lists/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetPriceListsIdParams,
    query: AdminModel.GetPriceListsIdQuery,
    response: {
      200: 'AdminPriceListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Price Lists'],
      summary: 'Get a Price List',
      description:
        "Retrieve a price list by its ID. You can expand the price list's relations or select the fields that should be returned.",
      operationId: 'GetPriceListsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/price-lists/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostPriceListsIdParams,
    query: AdminModel.PostPriceListsIdQuery,
    body: 'AdminUpdatePriceList',
    response: {
      200: 'AdminPriceListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Price Lists'],
      summary: 'Update a Price List',
      description: "Update a price list's details.",
      operationId: 'PostPriceListsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/price-lists/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeletePriceListsIdParams,
    response: {
      200: 'AdminPriceListDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Price Lists'],
      summary: 'Delete a Price List',
      description: 'Delete a price list.',
      operationId: 'DeletePriceListsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/price-lists/:id/prices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetPriceListsIdPricesParams,
    query: AdminModel.GetPriceListsIdPricesQuery,
    response: {
      200: 'AdminPriceListPriceListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Price Lists'],
      summary: 'List Prices for a Price List',
      description:
        'Retrieve a list of prices in a price list. The prices can be filtered by fields like FILTER FIELDS. The prices can also be paginated.',
      operationId: 'GetPriceListsIdPrices',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/price-lists/:id/prices/batch', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostPriceListsIdPricesBatchParams,
    query: AdminModel.PostPriceListsIdPricesBatchQuery,
    body: AdminModel.PostPriceListsIdPricesBatchBody,
    response: {
      200: 'AdminPriceListBatchResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Price Lists'],
      summary: 'Manage Prices in Price List',
      description: 'Manage the prices of a price list to create, update, or delete them.',
      operationId: 'PostPriceListsIdPricesBatch',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/price-lists/:id/products', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostPriceListsIdProductsParams,
    query: AdminModel.PostPriceListsIdProductsQuery,
    body: 'AdminLinkPriceListProducts',
    response: {
      200: 'AdminPriceListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Price Lists'],
      summary: 'Remove Products from Price List',
      description: 'Remove products from a price list.',
      operationId: 'PostPriceListsIdProducts',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/price-preferences', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetPricePreferencesQuery,
    response: {
      200: 'AdminPricePreferenceListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Price Preferences'],
      summary: 'List Price Preferences',
      description:
        'Retrieve a list of price preferences. The price preferences can be filtered by fields such as `id`. The price preferences can also be sorted or paginated.',
      operationId: 'GetPricePreferences',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/price-preferences', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostPricePreferencesQuery,
    body: 'AdminCreatePricePreference',
    response: {
      200: 'AdminPricePreferenceResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Price Preferences'],
      summary: 'Create Price Preference',
      description: 'Create a price preference.',
      operationId: 'PostPricePreferences',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/price-preferences/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetPricePreferencesIdParams,
    query: AdminModel.GetPricePreferencesIdQuery,
    response: {
      200: 'AdminPricePreferenceResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Price Preferences'],
      summary: 'Get a Price Preference',
      description:
        "Retrieve a price preference by its ID. You can expand the price preference's relations or select the fields that should be returned.",
      operationId: 'GetPricePreferencesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/price-preferences/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostPricePreferencesIdParams,
    query: AdminModel.PostPricePreferencesIdQuery,
    body: 'AdminUpdatePricePreference',
    response: {
      200: 'AdminPricePreferenceResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Price Preferences'],
      summary: 'Update a Price Preference',
      description: "Update a price preference's details.",
      operationId: 'PostPricePreferencesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/price-preferences/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeletePricePreferencesIdParams,
    response: {
      200: 'AdminPricePreferenceDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Price Preferences'],
      summary: 'Delete a Price Preference',
      description: 'Delete a price preference.',
      operationId: 'DeletePricePreferencesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/product-categories', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetProductCategoriesQuery,
    response: {
      200: 'AdminProductCategoryListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Categories'],
      summary: 'List Product Categories',
      description:
        'Retrieve a list of product categories. The product categories can be filtered by fields such as `id`. The product categories can also be sorted or paginated.',
      operationId: 'GetProductCategories',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/product-categories', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostProductCategoriesQuery,
    body: 'AdminCreateProductCategory',
    response: {
      200: 'AdminProductCategoryResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Categories'],
      summary: 'Create Product Category',
      description: 'Create a product category.',
      operationId: 'PostProductCategories',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/product-categories/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetProductCategoriesIdParams,
    query: AdminModel.GetProductCategoriesIdQuery,
    response: {
      200: 'AdminProductCategoryResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Categories'],
      summary: 'Get a Product Category',
      description:
        "Retrieve a product category by its ID. You can expand the product category's relations or select the fields that should be returned.",
      operationId: 'GetProductCategoriesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/product-categories/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostProductCategoriesIdParams,
    query: AdminModel.PostProductCategoriesIdQuery,
    body: 'AdminUpdateProductCategory',
    response: {
      200: 'AdminProductCategoryResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Categories'],
      summary: 'Update a Product Category',
      description: "Update a product category's details.",
      operationId: 'PostProductCategoriesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/product-categories/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteProductCategoriesIdParams,
    response: {
      200: 'AdminProductCategoryDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Categories'],
      summary: 'Delete a Product Category',
      description:
        "Delete a product category. This doesn't delete the products in that category. A product category that has child categories can't be deleted, so you must delete its child categories first.",
      operationId: 'DeleteProductCategoriesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/product-categories/:id/products', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostProductCategoriesIdProductsParams,
    query: AdminModel.PostProductCategoriesIdProductsQuery,
    body: 'AdminBatchLink',
    response: {
      200: 'AdminProductCategoryResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Categories'],
      summary: 'Manage Products in Product Category',
      description: 'Manage products of a category to add or remove them.',
      operationId: 'PostProductCategoriesIdProducts',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/product-options', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetProductOptionsQuery,
    response: {
      200: AdminModel.GetProductOptionsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Options'],
      summary: 'List Product Options',
      description:
        'Retrieve a list of product options. The product options can be filtered by fields such as `id`. The product options can also be sorted or paginated.',
      operationId: 'GetProductOptions',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/product-options', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminCreateProductOption',
    response: {
      200: 'AdminProductOptionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Options'],
      summary: 'Create Product Option',
      description: 'Create a product option.',
      operationId: 'PostProductOptions',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/product-options/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetProductOptionsIdParams,
    query: AdminModel.GetProductOptionsIdQuery,
    response: {
      200: 'AdminProductOptionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Options'],
      summary: 'Get a Product Option',
      description:
        "Retrieve a product option by its ID. You can expand the product option's relations or select the fields that should be returned.",
      operationId: 'GetProductOptionsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/product-options/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostProductOptionsIdParams,
    body: 'AdminUpdateProductOption',
    response: {
      200: 'AdminProductOptionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Options'],
      summary: 'Update a Product Option',
      description: "Update a product option's details.",
      operationId: 'PostProductOptionsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/product-options/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteProductOptionsIdParams,
    response: {
      200: 'AdminProductOptionDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Options'],
      summary: 'Delete a Product Option',
      description: 'Delete a product option.',
      operationId: 'DeleteProductOptionsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/product-options/:id/values', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetProductOptionsIdValuesParams,
    query: AdminModel.GetProductOptionsIdValuesQuery,
    response: {
      200: AdminModel.GetProductOptionsIdValuesResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Options'],
      summary: 'List Product Option Values',
      description:
        'Retrieve a list of values in a product option. The values can be filtered by fields like `id`. The values can also be paginated.',
      operationId: 'GetProductOptionsIdValues',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/product-options/:id/values/:value_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetProductOptionsIdValuesValue_idParams,
    query: AdminModel.GetProductOptionsIdValuesValue_idQuery,
    response: {
      200: 'AdminProductOptionValueResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Options'],
      summary: 'Get Product Option Value',
      description: 'Get a product option value by its ID.',
      operationId: 'GetProductOptionsIdValuesValue_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/product-options/:id/values/:value_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostProductOptionsIdValuesValue_idParams,
    body: 'AdminUpdateProductOptionValue',
    response: {
      200: 'AdminProductOptionValueResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Options'],
      summary: 'Update Product Option Value',
      description: "Update a product option value's details.",
      operationId: 'PostProductOptionsIdValuesValue_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/product-options/:id/values/:value_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteProductOptionsIdValuesValue_idParams,
    response: {
      200: 'AdminProductOptionValueDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Options'],
      summary: 'Remove Value from Product Option',
      description: 'Remove a Value from a product option.',
      operationId: 'DeleteProductOptionsIdValuesValue_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/product-tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetProductTagsQuery,
    response: {
      200: 'AdminProductTagListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Tags'],
      summary: 'List Product Tags',
      description:
        'Retrieve a list of product tags. The product tags can be filtered by fields such as `id`. The product tags can also be sorted or paginated.',
      operationId: 'GetProductTags',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/product-tags', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostProductTagsQuery,
    body: 'AdminCreateProductTag',
    response: {
      200: 'AdminProductTagResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Tags'],
      summary: 'Create Product Tag',
      description: 'Create a product tag.',
      operationId: 'PostProductTags',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/product-tags/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetProductTagsIdParams,
    query: AdminModel.GetProductTagsIdQuery,
    response: {
      200: 'AdminProductTagResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Tags'],
      summary: 'Get a Product Tag',
      description:
        "Retrieve a product tag by its ID. You can expand the product tag's relations or select the fields that should be returned.",
      operationId: 'GetProductTagsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/product-tags/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostProductTagsIdParams,
    query: AdminModel.PostProductTagsIdQuery,
    body: 'AdminUpdateProductTag',
    response: {
      200: 'AdminProductTagResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Tags'],
      summary: 'Update a Product Tag',
      description: "Update a product tag's details.",
      operationId: 'PostProductTagsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/product-tags/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteProductTagsIdParams,
    response: {
      200: 'AdminProductTagDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Tags'],
      summary: 'Delete a Product Tag',
      description: "Delete a product tag. This doesn't delete products using the tag.",
      operationId: 'DeleteProductTagsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/product-types', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetProductTypesQuery,
    response: {
      200: 'AdminProductTypeListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Types'],
      summary: 'List Product Types',
      description:
        'Retrieve a list of product types. The product types can be filtered by fields such as `id`. The product types can also be sorted or paginated.',
      operationId: 'GetProductTypes',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/product-types', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostProductTypesQuery,
    body: 'AdminCreateProductType',
    response: {
      200: 'AdminProductTypeResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Types'],
      summary: 'Create Product Type',
      description: 'Create a product type.',
      operationId: 'PostProductTypes',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/product-types/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetProductTypesIdParams,
    query: AdminModel.GetProductTypesIdQuery,
    response: {
      200: 'AdminProductTypeResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Types'],
      summary: 'Get a Product Type',
      description:
        "Retrieve a product type by its ID. You can expand the product type's relations or select the fields that should be returned.",
      operationId: 'GetProductTypesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/product-types/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostProductTypesIdParams,
    query: AdminModel.PostProductTypesIdQuery,
    body: 'AdminUpdateProductType',
    response: {
      200: 'AdminProductTypeResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Types'],
      summary: 'Update a Product Type',
      description: "Update a product type's details.",
      operationId: 'PostProductTypesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/product-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteProductTypesIdParams,
    response: {
      200: 'AdminProductTypeDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Types'],
      summary: 'Delete a Product Type',
      description: "Delete a product type. This doesn't delete products of this type.",
      operationId: 'DeleteProductTypesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/product-variants', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetProductVariantsQuery,
    response: {
      200: AdminModel.GetProductVariantsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Product Variants'],
      summary: 'List Product Variants',
      description:
        'Retrieve a list of product variants. The product variants can be filtered by fields such as `id`. The product variants can also be sorted or paginated.',
      operationId: 'GetProductVariants',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/products', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetProductsQuery,
    response: {
      200: AdminModel.GetProductsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Products'],
      summary: 'List Products',
      description:
        'Retrieve a list of products. The products can be filtered by fields such as `id`. The products can also be sorted or paginated.',
      operationId: 'GetProducts',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/products', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostProductsQuery,
    body: AdminModel.PostProductsBody,
    response: {
      200: 'AdminProductResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Products'],
      summary: 'Create Product',
      description: 'Create a product.',
      operationId: 'PostProducts',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/products/batch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostProductsBatchQuery,
    body: 'AdminBatchProductRequest',
    response: {
      200: 'AdminBatchProductResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Products'],
      summary: 'Manage Products',
      description: 'Manage products to create, update, or delete them.',
      operationId: 'PostProductsBatch',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/products/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostProductsExportQuery,
    response: {
      202: 'AdminExportProductResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Products'],
      summary: 'Export Products',
      description:
        "Start a product export process to retrieve a CSV of exported products.\n\nYou'll receive in the response the transaction ID of the workflow generating the CSV file. To check the status of the execution, send a GET request to `/admin/workflows-executions/export-products/:transaction-id`.\nOnce the execution finishes successfully, a notification is created for the export. You can retrieve the notifications using the `/admin/notification` API route to retrieve the file's download URL.\n",
      operationId: 'PostProductsExport',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/products/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminImportProductRequest',
    response: {
      202: 'AdminImportProductResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Products'],
      summary: 'Create Product Import',
      description:
        "Create a new product import process. The products aren't imported until the import is confirmed with the `/admin/products/:transaction-id/import` API route.",
      operationId: 'PostProductsImport',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/products/import/:transaction_id/confirm', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostProductsImportTransaction_idConfirmParams,
    response: {
      202: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Products'],
      summary: 'Confirm Product Import',
      description:
        'Confirm that a created product import should start importing the products into Medusa.',
      operationId: 'PostProductsImportTransaction_idConfirm',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/products/imports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminImportProducts',
    response: {
      202: 'AdminImportProductResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Products'],
      summary: 'Create Product Import',
      description:
        "Create a new product import process. The products aren't imported until the import is confirmed with the `/admin/products/:transaction-id/imports` API route.",
      operationId: 'PostProductsImports',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/products/imports/:transaction_id/confirm', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostProductsImportsTransaction_idConfirmParams,
    response: {
      202: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Products'],
      summary: 'Confirm Product Import',
      description:
        'Confirm that a created product import should start importing the products into Medusa.',
      operationId: 'PostProductsImportsTransaction_idConfirm',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/products/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetProductsIdParams,
    query: AdminModel.GetProductsIdQuery,
    response: {
      200: 'AdminProductResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Products'],
      summary: 'Get a Product',
      description:
        "Retrieve a product by its ID. You can expand the product's relations or select the fields that should be returned.",
      operationId: 'GetProductsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/products/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostProductsIdParams,
    query: AdminModel.PostProductsIdQuery,
    body: AdminModel.PostProductsIdBody,
    response: {
      200: 'AdminProductResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Products'],
      summary: 'Update a Product',
      description:
        "Update a product's details. If you pass `variants` in the request body, they replace the product's full variant list, and existing variants that aren't included are deleted.",
      operationId: 'PostProductsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/products/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteProductsIdParams,
    response: {
      200: 'AdminProductDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Products'],
      summary: 'Delete a Product',
      description: 'Delete a product.',
      operationId: 'DeleteProductsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/products/:id/images/:image_id/variants/batch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostProductsIdImagesImage_idVariantsBatchParams,
    body: 'AdminBatchImageVariantRequest',
    response: {
      200: 'AdminBatchImageVariantResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Products'],
      summary: 'Manage Variants of Product Image',
      description:
        'Manage the association between product variants and a product image. You can add or remove associations between variants and the image.',
      operationId: 'PostProductsIdImagesImage_idVariantsBatch',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/products/:id/options', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetProductsIdOptionsParams,
    query: AdminModel.GetProductsIdOptionsQuery,
    response: {
      200: AdminModel.GetProductsIdOptionsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Products'],
      summary: "List a Product's Options",
      description:
        'Retrieve a list of options of a product. The options can be filtered by fields like `id`. The options can also be paginated.',
      operationId: 'GetProductsIdOptions',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/products/:id/options/batch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostProductsIdOptionsBatchParams,
    body: 'AdminLinkProductOptions',
    response: {
      200: 'AdminProductResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Products'],
      summary: 'Add Options to Product',
      description: 'Add a list of options to a product.',
      operationId: 'PostProductsIdOptionsBatch',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/products/:id/variants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetProductsIdVariantsParams,
    query: AdminModel.GetProductsIdVariantsQuery,
    response: {
      200: AdminModel.GetProductsIdVariantsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Products'],
      summary: 'List Variants of a Product',
      description:
        'Retrieve a list of variants in a product. The variants can be filtered by fields like FILTER FIELDS. The variants can also be paginated.',
      operationId: 'GetProductsIdVariants',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/products/:id/variants', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostProductsIdVariantsParams,
    query: AdminModel.PostProductsIdVariantsQuery,
    body: AdminModel.PostProductsIdVariantsBody,
    response: {
      200: 'AdminProductResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Products'],
      summary: 'Create a Product Variant',
      description: 'Create a variant for a product.',
      operationId: 'PostProductsIdVariants',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/products/:id/variants/batch', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostProductsIdVariantsBatchParams,
    query: AdminModel.PostProductsIdVariantsBatchQuery,
    body: 'AdminBatchProductVariantRequest',
    response: {
      200: 'AdminBatchProductVariantResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Products'],
      summary: 'Manage Variants in a Product',
      description: 'Manage variants in a product to create, update, or delete them.',
      operationId: 'PostProductsIdVariantsBatch',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/products/:id/variants/inventory-items/batch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostProductsIdVariantsInventoryItemsBatchParams,
    body: 'AdminBatchVariantInventoryItems',
    response: {
      200: 'AdminProductVariantInventoryBatchResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Products'],
      summary: 'Manage Variants Inventory in a Product',
      description:
        "Manage a product's variant's inventoris to associate them with inventory items, update their inventory items, or delete their association with inventory items.",
      operationId: 'PostProductsIdVariantsInventoryItemsBatch',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/products/:id/variants/:variant_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetProductsIdVariantsVariant_idParams,
    query: AdminModel.GetProductsIdVariantsVariant_idQuery,
    response: {
      200: 'AdminProductVariantResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Products'],
      summary: 'Get Variant of a Product',
      description: "Retrieve a product's variant by its ID.",
      operationId: 'GetProductsIdVariantsVariant_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/products/:id/variants/:variant_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostProductsIdVariantsVariant_idParams,
    query: AdminModel.PostProductsIdVariantsVariant_idQuery,
    body: AdminModel.PostProductsIdVariantsVariant_idBody,
    response: {
      200: 'AdminProductResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Products'],
      summary: 'Update a Product Variant',
      description: "Update a variant's details.",
      operationId: 'PostProductsIdVariantsVariant_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/products/:id/variants/:variant_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteProductsIdVariantsVariant_idParams,
    query: AdminModel.DeleteProductsIdVariantsVariant_idQuery,
    response: {
      200: 'AdminProductVariantDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Products'],
      summary: 'Delete Product Variant',
      description: 'Delete a variant of a product.',
      operationId: 'DeleteProductsIdVariantsVariant_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/products/:id/variants/:variant_id/images/batch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostProductsIdVariantsVariant_idImagesBatchParams,
    body: 'AdminBatchVariantImagesRequest',
    response: {
      200: 'AdminBatchVariantImagesResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Products'],
      summary: 'Manage Images of Product Variant',
      description:
        'Manage the association between product images and a product variant. You can add or remove associations between images and the variant.',
      operationId: 'PostProductsIdVariantsVariant_idImagesBatch',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post(
    '/admin/products/:id/variants/:variant_id/inventory-items',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.PostProductsIdVariantsVariant_idInventoryItemsParams,
      query: AdminModel.PostProductsIdVariantsVariant_idInventoryItemsQuery,
      body: 'AdminCreateVariantInventoryItem',
      response: {
        200: 'AdminProductVariantResponse',
        400: 'Error',
        401: t.Void(),
        404: 'Error',
        409: 'Error',
        422: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Products'],
        summary: 'Associate Variant with Inventory Item',
        description:
          'Associate with a product variant an inventory item that manages its inventory details.',
        operationId: 'PostProductsIdVariantsVariant_idInventoryItems',
        security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
      },
    },
  )
  .post(
    '/admin/products/:id/variants/:variant_id/inventory-items/:inventory_item_id',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.PostProductsIdVariantsVariant_idInventoryItemsInventory_item_idParams,
      query: AdminModel.PostProductsIdVariantsVariant_idInventoryItemsInventory_item_idQuery,
      body: 'AdminUpdateVariantInventoryItem',
      response: {
        200: 'AdminProductVariantResponse',
        400: 'Error',
        401: t.Void(),
        404: 'Error',
        409: 'Error',
        422: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Products'],
        summary: "Update Product Variant's Inventory Details",
        description:
          'Update the inventory item that manages the inventory details of a product variant.',
        operationId: 'PostProductsIdVariantsVariant_idInventoryItemsInventory_item_id',
        security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
      },
    },
  )
  .delete(
    '/admin/products/:id/variants/:variant_id/inventory-items/:inventory_item_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.DeleteProductsIdVariantsVariant_idInventoryItemsInventory_item_idParams,
      query: AdminModel.DeleteProductsIdVariantsVariant_idInventoryItemsInventory_item_idQuery,
      response: {
        200: 'AdminProductVariantInventoryLinkDeleteResponse',
        400: 'Error',
        401: t.Void(),
        404: 'Error',
        409: 'Error',
        422: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Products'],
        summary: 'Remove Inventory Item Association with Product Variant',
        description: 'Remove the association between an inventory item and its product variant.',
        operationId: 'DeleteProductsIdVariantsVariant_idInventoryItemsInventory_item_id',
        security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
      },
    },
  )
  .get('/admin/promotions', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetPromotionsQuery,
    response: {
      200: AdminModel.GetPromotionsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Promotions'],
      summary: 'List Promotions',
      description:
        'Retrieve a list of promotions. The promotions can be filtered by fields such as `id`. The promotions can also be sorted or paginated.',
      operationId: 'GetPromotions',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/promotions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostPromotionsQuery,
    body: AdminModel.PostPromotionsBody,
    response: {
      200: 'AdminPromotionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Promotions'],
      summary: 'Create Promotion',
      description: 'Create a promotion.',
      operationId: 'PostPromotions',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/promotions/rule-attribute-options/:rule_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetPromotionsRuleAttributeOptionsRule_typeParams,
    query: AdminModel.GetPromotionsRuleAttributeOptionsRule_typeQuery,
    response: {
      200: AdminModel.GetPromotionsRuleAttributeOptionsRule_typeResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Promotions'],
      summary: 'List Rule Attribute Options of a Rule Type',
      description:
        "Retrieve a list of potential rule attributes for the promotion and application method types specified in the query parameters.\nOnly the attributes of the rule type specified in the path parameter are retrieved:\n- If `rule_type` is `rules`, the attributes of the promotion's type are retrieved.\n\n- If `rule_type` is `target-rules`, the target rules' attributes of the application method's type are retrieved.\n\n- If `rule_type` is `buy-rules`, the buy rules' attributes of the application method's type are retrieved.\n",
      operationId: 'GetPromotionsRuleAttributeOptionsRule_type',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get(
    '/admin/promotions/rule-value-options/:rule_type/:rule_attribute_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.GetPromotionsRuleValueOptionsRule_typeRule_attribute_idParams,
      query: AdminModel.GetPromotionsRuleValueOptionsRule_typeRule_attribute_idQuery,
      response: {
        200: AdminModel.GetPromotionsRuleValueOptionsRule_typeRule_attribute_idResponse200,
        400: 'Error',
        401: t.Void(),
        404: 'Error',
        409: 'Error',
        422: 'Error',
        500: 'Error',
      },
      detail: {
        tags: ['Promotions'],
        summary: 'List Rule Values Given a Rule Attribute',
        description:
          'Retrieve all potential values for promotion rules and target and buy rules based on the specified rule attribute and type.\nFor example, if you provide the ID of the `currency_code` rule attribute, and set `rule_type` to `rules`, a list of currencies are retrieved in label-value pairs.\n',
        operationId: 'GetPromotionsRuleValueOptionsRule_typeRule_attribute_id',
        security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
      },
    },
  )
  .get('/admin/promotions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetPromotionsIdParams,
    query: AdminModel.GetPromotionsIdQuery,
    response: {
      200: 'AdminPromotionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Promotions'],
      summary: 'Get a Promotion',
      description:
        "Retrieve a promotion by its ID. You can expand the promotion's relations or select the fields that should be returned.",
      operationId: 'GetPromotionsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/promotions/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostPromotionsIdParams,
    query: AdminModel.PostPromotionsIdQuery,
    body: AdminModel.PostPromotionsIdBody,
    response: {
      200: 'AdminPromotionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Promotions'],
      summary: 'Update a Promotion',
      description: "Update a promotion's details.",
      operationId: 'PostPromotionsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/promotions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeletePromotionsIdParams,
    response: {
      200: AdminModel.DeletePromotionsIdResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Promotions'],
      summary: 'Delete a Promotion',
      description: 'Delete a promotion.',
      operationId: 'DeletePromotionsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/promotions/:id/buy-rules/batch', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostPromotionsIdBuyRulesBatchParams,
    query: AdminModel.PostPromotionsIdBuyRulesBatchQuery,
    body: AdminModel.PostPromotionsIdBuyRulesBatchBody,
    response: {
      200: AdminModel.PostPromotionsIdBuyRulesBatchResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Promotions'],
      summary: 'Manage the Buy Rules of a Promotion',
      description:
        'Manage the buy rules of a `buyget` promotion to create, update, or delete them.',
      operationId: 'PostPromotionsIdBuyRulesBatch',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/promotions/:id/rules/batch', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostPromotionsIdRulesBatchParams,
    query: AdminModel.PostPromotionsIdRulesBatchQuery,
    body: AdminModel.PostPromotionsIdRulesBatchBody,
    response: {
      200: AdminModel.PostPromotionsIdRulesBatchResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Promotions'],
      summary: "Manage a Promotion's Rules",
      description: 'Manage the rules of a promotion to create, update, or delete them.',
      operationId: 'PostPromotionsIdRulesBatch',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/promotions/:id/target-rules/batch', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostPromotionsIdTargetRulesBatchParams,
    query: AdminModel.PostPromotionsIdTargetRulesBatchQuery,
    body: AdminModel.PostPromotionsIdTargetRulesBatchBody,
    response: {
      200: AdminModel.PostPromotionsIdTargetRulesBatchResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Promotions'],
      summary: 'Manage Target Rules of a Promotion',
      description: 'Manage the target rules of a promotion to create, update, or delete them.',
      operationId: 'PostPromotionsIdTargetRulesBatch',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/promotions/:id/:rule_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetPromotionsIdRule_typeParams,
    query: AdminModel.GetPromotionsIdRule_typeQuery,
    response: {
      200: AdminModel.GetPromotionsIdRule_typeResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Promotions'],
      summary: 'List Rules of a Promotion',
      description:
        "Retrieve a list of rules in a promotion. The type of rules retrieved depend on the value of the `rule_type` path parameter:\n- If `rule_type` is `rules`, the promotion's rules are retrivied. - If `rule_type` is `target-rules`, the target rules of the promotion's application method are retrieved.\n\n- If `rule_type` is `buy-rules`, the buy rules of the promotion's application method are retrieved.\n",
      operationId: 'GetPromotionsIdRule_type',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/property-labels', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetPropertyLabelsQuery,
    response: {
      200: 'AdminPropertyLabelListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Property Labels'],
      summary: 'List Property Labels',
      description:
        'Retrieve a list of property labels. The property labels can be filtered by fields such as `id`. The property labels can also be sorted or paginated.',
      operationId: 'GetPropertyLabels',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/property-labels', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminCreatePropertyLabel',
    response: {
      201: 'AdminPropertyLabelResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Property Labels'],
      summary: 'Create Property Label',
      description: 'Create a property label.',
      operationId: 'PostPropertyLabels',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/property-labels/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminBatchPropertyLabels',
    response: {
      200: 'AdminBatchPropertyLabelResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Property Labels'],
      summary: 'Create Property Label',
      description: 'Create a property label.',
      operationId: 'PostPropertyLabelsBatch',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/property-labels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetPropertyLabelsIdParams,
    response: {
      200: 'AdminPropertyLabelResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Property Labels'],
      summary: 'Get a Property Label',
      description: 'Retrieve a property label by its ID.',
      operationId: 'GetPropertyLabelsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/property-labels/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostPropertyLabelsIdParams,
    body: 'AdminUpdatePropertyLabel',
    response: {
      200: 'AdminPropertyLabelResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Property Labels'],
      summary: 'Update a Property Label',
      description: "Update a property label's details.",
      operationId: 'PostPropertyLabelsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/property-labels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeletePropertyLabelsIdParams,
    response: {
      200: 'AdminPropertyLabelDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Property Labels'],
      summary: 'Delete a Property Label',
      description: 'Delete a property label.',
      operationId: 'DeletePropertyLabelsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/refund-reasons', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetRefundReasonsQuery,
    response: {
      200: AdminModel.GetRefundReasonsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Refund Reasons'],
      summary: 'List Refund Reasons',
      description:
        'Retrieve a list of refund reasons. The refund reasons can be filtered by fields such as `id`. The refund reasons can also be sorted or paginated.',
      operationId: 'GetRefundReasons',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/refund-reasons', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostRefundReasonsQuery,
    body: 'AdminCreateRefundReason',
    response: {
      200: 'RefundReasonResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Refund Reasons'],
      summary: 'Create Refund Reason',
      description: 'Create a refund reason.',
      operationId: 'PostRefundReasons',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/refund-reasons/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetRefundReasonsIdParams,
    query: AdminModel.GetRefundReasonsIdQuery,
    response: {
      200: 'RefundReasonResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Refund Reasons'],
      summary: 'Get a Refund Reason',
      description:
        "Retrieve a refund reason by its ID. You can expand the refund reason's relations or select the fields that should be returned.",
      operationId: 'GetRefundReasonsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/refund-reasons/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostRefundReasonsIdParams,
    query: AdminModel.PostRefundReasonsIdQuery,
    body: 'AdminUpdateRefundReason',
    response: {
      200: 'RefundReasonResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Refund Reasons'],
      summary: 'Update a Refund Reason',
      description: "Update a refund reason's details.",
      operationId: 'PostRefundReasonsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/refund-reasons/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteRefundReasonsIdParams,
    response: {
      200: 'AdminRefundReasonDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Refund Reasons'],
      summary: 'Delete a Refund Reason',
      description: 'Delete a refund reason.',
      operationId: 'DeleteRefundReasonsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/regions', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetRegionsQuery,
    response: {
      200: AdminModel.GetRegionsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Regions'],
      summary: 'List Regions',
      description:
        'Retrieve a list of regions. The regions can be filtered by fields such as `id`. The regions can also be sorted or paginated.',
      operationId: 'GetRegions',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/regions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostRegionsQuery,
    body: 'AdminCreateRegion',
    response: {
      200: 'AdminRegionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Regions'],
      summary: 'Create Region',
      description: 'Create a region.',
      operationId: 'PostRegions',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/regions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetRegionsIdParams,
    query: AdminModel.GetRegionsIdQuery,
    response: {
      200: 'AdminRegionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Regions'],
      summary: 'Get a Region',
      description:
        "Retrieve a region by its ID. You can expand the region's relations or select the fields that should be returned.",
      operationId: 'GetRegionsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/regions/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostRegionsIdParams,
    query: AdminModel.PostRegionsIdQuery,
    body: 'AdminUpdateRegion',
    response: {
      200: 'AdminRegionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Regions'],
      summary: 'Update a Region',
      description: "Update a region's details.",
      operationId: 'PostRegionsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/regions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteRegionsIdParams,
    response: {
      200: AdminModel.DeleteRegionsIdResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Regions'],
      summary: 'Delete a Region',
      description: 'Delete a region.',
      operationId: 'DeleteRegionsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/reservations', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetReservationsQuery,
    response: {
      200: AdminModel.GetReservationsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Reservations'],
      summary: 'List Reservations',
      description:
        'Retrieve a list of reservations. The reservations can be filtered by fields such as `id`. The reservations can also be sorted or paginated.',
      operationId: 'GetReservations',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/reservations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostReservationsQuery,
    body: 'AdminCreateReservation',
    response: {
      200: 'AdminReservationResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Reservations'],
      summary: 'Create Reservation',
      description: 'Create a reservation.',
      operationId: 'PostReservations',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/reservations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetReservationsIdParams,
    query: AdminModel.GetReservationsIdQuery,
    response: {
      200: 'AdminReservationResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Reservations'],
      summary: 'Get a Reservation',
      description:
        "Retrieve a reservation by its ID. You can expand the reservation's relations or select the fields that should be returned.",
      operationId: 'GetReservationsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/reservations/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostReservationsIdParams,
    query: AdminModel.PostReservationsIdQuery,
    body: 'AdminUpdateReservation',
    response: {
      200: 'AdminReservationResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Reservations'],
      summary: 'Update a Reservation',
      description: "Update a reservation's details.",
      operationId: 'PostReservationsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/reservations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteReservationsIdParams,
    response: {
      200: AdminModel.DeleteReservationsIdResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Reservations'],
      summary: 'Delete a Reservation',
      description: 'Delete a reservation.',
      operationId: 'DeleteReservationsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/return-reasons', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetReturnReasonsQuery,
    response: {
      200: 'AdminReturnReasonListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Return Reasons'],
      summary: 'List Return Reasons',
      description:
        'Retrieve a list of return reasons. The return reasons can be filtered by fields such as `id`. The return reasons can also be sorted or paginated.',
      operationId: 'GetReturnReasons',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/return-reasons', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostReturnReasonsQuery,
    body: 'AdminCreateReturnReason',
    response: {
      200: 'AdminReturnReasonResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Return Reasons'],
      summary: 'Create Return Reason',
      description: 'Create a return reason.',
      operationId: 'PostReturnReasons',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/return-reasons/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetReturnReasonsIdParams,
    query: AdminModel.GetReturnReasonsIdQuery,
    response: {
      200: 'AdminReturnReasonResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Return Reasons'],
      summary: 'Get a Return Reason',
      description:
        "Retrieve a return reason by its ID. You can expand the return reason's relations or select the fields that should be returned.",
      operationId: 'GetReturnReasonsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/return-reasons/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostReturnReasonsIdParams,
    query: AdminModel.PostReturnReasonsIdQuery,
    body: 'AdminUpdateReturnReason',
    response: {
      200: 'AdminReturnReasonResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Return Reasons'],
      summary: 'Update a Return Reason',
      description: "Update a return reason's details.",
      operationId: 'PostReturnReasonsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/return-reasons/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteReturnReasonsIdParams,
    response: {
      200: 'AdminReturnReasonDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Return Reasons'],
      summary: 'Delete a Return Reason',
      description: 'Delete a return reason.',
      operationId: 'DeleteReturnReasonsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/returns', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetReturnsQuery,
    response: {
      200: AdminModel.GetReturnsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Returns'],
      summary: 'List Returns',
      description:
        'Retrieve a list of returns. The returns can be filtered by fields such as `id`. The returns can also be sorted or paginated.',
      operationId: 'GetReturns',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/returns', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostReturnsQuery,
    body: 'AdminInitiateReturnRequest',
    response: {
      200: 'AdminOrderReturnResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Returns'],
      summary: 'Create Return',
      description: 'Create a return. The return can later be requested or confirmed.',
      operationId: 'PostReturns',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/returns/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetReturnsIdParams,
    query: AdminModel.GetReturnsIdQuery,
    response: {
      200: 'AdminReturnResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Returns'],
      summary: 'Get a Return',
      description:
        "Retrieve a return by its ID. You can expand the return's relations or select the fields that should be returned.",
      operationId: 'GetReturnsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/returns/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostReturnsIdParams,
    query: AdminModel.PostReturnsIdQuery,
    body: 'AdminUpdateReturnRequest',
    response: {
      200: 'AdminReturnPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Returns'],
      summary: 'Update a Return',
      description: "Update a return's details.",
      operationId: 'PostReturnsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/returns/:id/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostReturnsIdCancelParams,
    body: 'AdminPostCancelReturnReqSchema',
    response: {
      200: 'AdminReturnResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Returns'],
      summary: 'Cancel a return.',
      description: 'Cancel a return.',
      operationId: 'PostReturnsIdCancel',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/returns/:id/dismiss-items', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostReturnsIdDismissItemsParams,
    query: AdminModel.PostReturnsIdDismissItemsQuery,
    body: 'AdminDismissItems',
    response: {
      200: 'AdminReturnPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Returns'],
      summary: 'Add Damaged Items to Return',
      description:
        'Add damaged items, whose quantity is to be dismissed, to a return. These items will have the action `RECEIVE_DAMAGED_RETURN_ITEM`.',
      operationId: 'PostReturnsIdDismissItems',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/returns/:id/dismiss-items/:action_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostReturnsIdDismissItemsAction_idParams,
    query: AdminModel.PostReturnsIdDismissItemsAction_idQuery,
    body: 'AdminPostReturnsDismissItemsActionReqSchema',
    response: {
      200: 'AdminReturnPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Returns'],
      summary: 'Update Damaged Item of Return',
      description:
        "Update a damaged item, whose quantity is to be dismissed, in the return by the ID of the  item's `RECEIVE_DAMAGED_RETURN_ITEM` action.\n\nEvery item has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property. return.\n",
      operationId: 'PostReturnsIdDismissItemsAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/returns/:id/dismiss-items/:action_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteReturnsIdDismissItemsAction_idParams,
    query: AdminModel.DeleteReturnsIdDismissItemsAction_idQuery,
    response: {
      200: 'AdminReturnPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Returns'],
      summary: 'Remove Damaged Item from Return',
      description:
        "Remove a damaged item, whose quantity is to be dismissed, in the return by the ID of the  item's `RECEIVE_DAMAGED_RETURN_ITEM` action.\n\nEvery item has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property. return.\n",
      operationId: 'DeleteReturnsIdDismissItemsAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/returns/:id/receive', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostReturnsIdReceiveParams,
    query: AdminModel.PostReturnsIdReceiveQuery,
    body: 'AdminInitiateReceiveReturn',
    response: {
      200: 'AdminOrderReturnResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Returns'],
      summary: 'Start Return Receival',
      description:
        'Start a return receival process to be later confirmed using the `/admin/returns/:id/receive/confirm` API route.',
      operationId: 'PostReturnsIdReceive',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/returns/:id/receive', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteReturnsIdReceiveParams,
    response: {
      200: AdminModel.DeleteReturnsIdReceiveResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Returns'],
      summary: 'Cancel Return Receival',
      description:
        "Cancel the receival process previously started, and hasn't been confirmed, of a return.",
      operationId: 'DeleteReturnsIdReceive',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/returns/:id/receive-items', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostReturnsIdReceiveItemsParams,
    query: AdminModel.PostReturnsIdReceiveItemsQuery,
    body: 'AdminReceiveItems',
    response: {
      200: 'AdminReturnPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Returns'],
      summary: 'Add Received Items to Return',
      description:
        'Add received items in a return. These items will have the action `RECEIVE_RETURN_ITEM`.',
      operationId: 'PostReturnsIdReceiveItems',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/returns/:id/receive-items/:action_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostReturnsIdReceiveItemsAction_idParams,
    query: AdminModel.PostReturnsIdReceiveItemsAction_idQuery,
    body: 'AdminPostReturnsReceiveItemsActionReqSchema',
    response: {
      200: 'AdminReturnPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Returns'],
      summary: 'Update a Received Item in a Return',
      description:
        "Update a received item in the return by the ID of the  item's `RECEIVE_RETURN_ITEM` action.\n\nEvery item has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property. return.\n",
      operationId: 'PostReturnsIdReceiveItemsAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/returns/:id/receive-items/:action_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteReturnsIdReceiveItemsAction_idParams,
    query: AdminModel.DeleteReturnsIdReceiveItemsAction_idQuery,
    response: {
      200: 'AdminReturnPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Returns'],
      summary: 'Remove a Received Item from Return',
      description:
        "Remove a received item in the return by the ID of the  item's `RECEIVE_RETURN_ITEM` action.\n\nEvery item has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property. return.\n",
      operationId: 'DeleteReturnsIdReceiveItemsAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/returns/:id/receive/confirm', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostReturnsIdReceiveConfirmParams,
    query: AdminModel.PostReturnsIdReceiveConfirmQuery,
    body: 'AdminConfirmReceiveReturn',
    response: {
      200: 'AdminReturnPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Returns'],
      summary: 'Confirm Return Receival',
      description:
        'Confirm that a return has been received. This updates the quantity of the items received, if not damaged, and  reflects the changes on the order.\n',
      operationId: 'PostReturnsIdReceiveConfirm',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/returns/:id/request', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostReturnsIdRequestParams,
    query: AdminModel.PostReturnsIdRequestQuery,
    body: 'AdminConfirmReturnRequest',
    response: {
      200: 'AdminReturnPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Returns'],
      summary: 'Confirm Return Request',
      description:
        'Confirm a requested return. The changes are applied on the inventory quantity and the order only after the return has been confirmed as received using the `/admin/returns/:id/received/confirm`.\n',
      operationId: 'PostReturnsIdRequest',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/returns/:id/request', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteReturnsIdRequestParams,
    response: {
      200: AdminModel.DeleteReturnsIdRequestResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Returns'],
      summary: 'Cancel Return Request',
      description: 'Cancel a requested return.',
      operationId: 'DeleteReturnsIdRequest',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/returns/:id/request-items', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostReturnsIdRequestItemsParams,
    query: AdminModel.PostReturnsIdRequestItemsQuery,
    body: 'AdminAddReturnItems',
    response: {
      200: 'AdminReturnPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Returns'],
      summary: 'Add Requested Items to Return',
      description:
        'Add items that are requested to be returned. These items will have the action `RETURN_ITEM`.',
      operationId: 'PostReturnsIdRequestItems',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/returns/:id/request-items/:action_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostReturnsIdRequestItemsAction_idParams,
    query: AdminModel.PostReturnsIdRequestItemsAction_idQuery,
    body: 'AdminUpdateReturnItems',
    response: {
      200: 'AdminReturnPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Returns'],
      summary: 'Update Requested Item in Return',
      description:
        "Update a requested item to be returned by the ID of the  item's `RETURN_ITEM` action.\n\nEvery item has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property. return.\n",
      operationId: 'PostReturnsIdRequestItemsAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/returns/:id/request-items/:action_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteReturnsIdRequestItemsAction_idParams,
    query: AdminModel.DeleteReturnsIdRequestItemsAction_idQuery,
    response: {
      200: 'AdminReturnPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Returns'],
      summary: 'Remove Item from Return',
      description:
        "Remove a requested item to be returned by the ID of the item's `RETURN_ITEM` action.\n\nEvery item has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property. return.\n",
      operationId: 'DeleteReturnsIdRequestItemsAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/returns/:id/shipping-method', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostReturnsIdShippingMethodParams,
    query: AdminModel.PostReturnsIdShippingMethodQuery,
    body: 'AdminAddReturnShipping',
    response: {
      200: 'AdminReturnPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Returns'],
      summary: 'Add a Shipping Method to a Return',
      description:
        'Add a shipping method to a return. The shipping method will have a `SHIPPING_ADD` action.',
      operationId: 'PostReturnsIdShippingMethod',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/returns/:id/shipping-method/:action_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostReturnsIdShippingMethodAction_idParams,
    query: AdminModel.PostReturnsIdShippingMethodAction_idQuery,
    body: 'AdminUpdateReturnShipping',
    response: {
      200: 'AdminReturnPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Returns'],
      summary: 'Update a Shipping Method of a Return',
      description:
        "Update a shipping method of the return by the ID of the item's `SHIPPING_ADD` action.\n\nEvery item has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'PostReturnsIdShippingMethodAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/returns/:id/shipping-method/:action_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteReturnsIdShippingMethodAction_idParams,
    query: AdminModel.DeleteReturnsIdShippingMethodAction_idQuery,
    response: {
      200: 'AdminReturnPreviewResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Returns'],
      summary: 'Remove Shipping Method from Return',
      description:
        "Remove a shipping method of the return by the ID of the item's `SHIPPING_ADD` action.\n\nEvery item has an `actions` property, whose value is an array of actions. You can check the action's name using its `action` property, and use the value of the `id` property.\n",
      operationId: 'DeleteReturnsIdShippingMethodAction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/sales-channels', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetSalesChannelsQuery,
    response: {
      200: AdminModel.GetSalesChannelsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Sales Channels'],
      summary: 'List Sales Channels',
      description:
        'Retrieve a list of sales channels. The sales channels can be filtered by fields such as `id`. The sales channels can also be sorted or paginated.',
      operationId: 'GetSalesChannels',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/sales-channels', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostSalesChannelsQuery,
    body: 'AdminCreateSalesChannel',
    response: {
      200: 'AdminSalesChannelResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Sales Channels'],
      summary: 'Create Sales Channel',
      description: 'Create a sales channel.',
      operationId: 'PostSalesChannels',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/sales-channels/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetSalesChannelsIdParams,
    query: AdminModel.GetSalesChannelsIdQuery,
    response: {
      200: 'AdminSalesChannelResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Sales Channels'],
      summary: 'Get a Sales Channel',
      description:
        "Retrieve a sales channel by its ID. You can expand the sales channel's relations or select the fields that should be returned.",
      operationId: 'GetSalesChannelsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/sales-channels/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostSalesChannelsIdParams,
    query: AdminModel.PostSalesChannelsIdQuery,
    body: 'AdminUpdateSalesChannel',
    response: {
      200: 'AdminSalesChannelResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Sales Channels'],
      summary: 'Update a Sales Channel',
      description: "Update a sales channel's details.",
      operationId: 'PostSalesChannelsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/sales-channels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteSalesChannelsIdParams,
    response: {
      200: 'AdminSalesChannelDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Sales Channels'],
      summary: 'Delete a Sales Channel',
      description: 'Delete a sales channel.',
      operationId: 'DeleteSalesChannelsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/sales-channels/:id/products', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostSalesChannelsIdProductsParams,
    query: AdminModel.PostSalesChannelsIdProductsQuery,
    body: 'AdminBatchLink',
    response: {
      200: 'AdminSalesChannelResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Sales Channels'],
      summary: 'Manage Products in Sales Channel',
      description: 'Manage products in a sales channel to add or remove them from the channel.',
      operationId: 'PostSalesChannelsIdProducts',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetSearchQuery,
    response: {
      200: AdminModel.GetSearchResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Search'],
      summary: 'Search Admin',
      description:
        'Search entities that have a search index and are defined as search entities in the Medusa Admin.',
      operationId: 'GetSearch',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/search-indexes', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'AdminSearchIndexListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Search Indexes'],
      summary: 'List Search Indexes',
      description:
        "Retrieve the list of search indexes registered in your application, including each index's provider, lifecycle status, and the fields it stores. If the Search Module isn't installed in your application, `enabled` is `false` and `search_indexes` is an empty array.",
      operationId: 'GetSearchIndexes',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/search-indexes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteSearchIndexesIdParams,
    response: {
      200: 'AdminSearchIndexDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Search Indexes'],
      summary: 'Delete a Search Index',
      description:
        "Delete a search index and every physical index built for it in the search engine. The index's definition isn't removed, so the next time search index migrations run, the index is built again from scratch at version 1.",
      operationId: 'DeleteSearchIndexesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/search-indexes/:id/reindex', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostSearchIndexesIdReindexParams,
    body: 'AdminReindexSearchIndex',
    response: {
      202: 'AdminSearchIndexReindexResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Search Indexes'],
      summary: 'Reindex a Search Index',
      description:
        "Rebuild a search index's documents using the `seed` function of its index definition. The rebuild runs in the background, so the response is returned immediately with the ID of the triggered job. Use the List Search Indexes API route to check the index's `status` and know when the rebuild is done.",
      operationId: 'PostSearchIndexesIdReindex',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/shipping-option-types', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetShippingOptionTypesQuery,
    response: {
      200: 'AdminShippingOptionTypeListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Shipping Option Types'],
      summary: 'List Shipping Option Types',
      description:
        'Retrieve a list of shipping option types. The shipping option types can be filtered by fields such as `id`. The shipping option types can also be sorted or paginated.',
      operationId: 'GetShippingOptionTypes',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/shipping-option-types', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostShippingOptionTypesQuery,
    body: 'AdminCreateShippingOptionType',
    response: {
      200: 'AdminShippingOptionTypeResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Shipping Option Types'],
      summary: 'Create Shipping Option Type',
      description: 'Create a shipping option type.',
      operationId: 'PostShippingOptionTypes',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/shipping-option-types/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetShippingOptionTypesIdParams,
    query: AdminModel.GetShippingOptionTypesIdQuery,
    response: {
      200: 'AdminShippingOptionTypeResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Shipping Option Types'],
      summary: 'Get a Shipping Option Type',
      description:
        "Retrieve a shipping option type by its ID. You can expand the shipping option type's relations or select the fields that should be returned.",
      operationId: 'GetShippingOptionTypesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/shipping-option-types/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostShippingOptionTypesIdParams,
    query: AdminModel.PostShippingOptionTypesIdQuery,
    body: 'AdminUpdateShippingOptionType',
    response: {
      200: 'AdminShippingOptionTypeResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Shipping Option Types'],
      summary: 'Update a Shipping Option Type',
      description: "Update a shipping option type's details.",
      operationId: 'PostShippingOptionTypesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/shipping-option-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteShippingOptionTypesIdParams,
    response: {
      200: 'AdminShippingOptionTypeDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Shipping Option Types'],
      summary: 'Delete a Shipping Option Type',
      description: 'Delete a shipping option type.',
      operationId: 'DeleteShippingOptionTypesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/shipping-options', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetShippingOptionsQuery,
    response: {
      200: AdminModel.GetShippingOptionsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Shipping Options'],
      summary: 'List Shipping Options',
      description:
        'Retrieve a list of shipping options. The shipping options can be filtered by fields such as `id`. The shipping options can also be sorted or paginated.',
      operationId: 'GetShippingOptions',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/shipping-options', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostShippingOptionsQuery,
    body: AdminModel.PostShippingOptionsBody,
    response: {
      200: 'AdminShippingOptionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Shipping Options'],
      summary: 'Create Shipping Option',
      description: 'Create a shipping option.',
      operationId: 'PostShippingOptions',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/shipping-options/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetShippingOptionsIdParams,
    query: AdminModel.GetShippingOptionsIdQuery,
    response: {
      200: 'AdminShippingOptionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Shipping Options'],
      summary: 'Get a Shipping Option',
      description:
        "Retrieve a shipping option by its ID. You can expand the shipping option's relations or select the fields that should be returned.",
      operationId: 'GetShippingOptionsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/shipping-options/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostShippingOptionsIdParams,
    query: AdminModel.PostShippingOptionsIdQuery,
    body: 'AdminUpdateShippingOption',
    response: {
      200: 'AdminShippingOptionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Shipping Options'],
      summary: 'Update a Shipping Option',
      description:
        "Update a shipping option's details.\n\nWhen you provide the `prices` array, it replaces the shipping option's existing flat-rate prices:\n\n- A price with a matching `id` is updated.\n- A price without an `id` is created\n- Any existing price whose `id` isn't included in the array is deleted.\n\nThe `rules` you provide for a price similarly replace that price's existing rules, so omit a rule to remove it.\n\nOmitting the `prices` property entirely leaves the existing prices unchanged, whereas setting `price_type` to `calculated` removes all flat-rate prices.\n",
      operationId: 'PostShippingOptionsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/shipping-options/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteShippingOptionsIdParams,
    response: {
      200: 'AdminShippingOptionDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Shipping Options'],
      summary: 'Delete a Shipping Option',
      description: 'Delete a shipping option.',
      operationId: 'DeleteShippingOptionsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/shipping-options/:id/rules/batch', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostShippingOptionsIdRulesBatchParams,
    query: AdminModel.PostShippingOptionsIdRulesBatchQuery,
    body: AdminModel.PostShippingOptionsIdRulesBatchBody,
    response: {
      200: AdminModel.PostShippingOptionsIdRulesBatchResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Shipping Options'],
      summary: 'Manage the Rules of a Shipping Option',
      description: 'Manage the rules of a shipping option to create, update, or delete them.',
      operationId: 'PostShippingOptionsIdRulesBatch',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/shipping-profiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetShippingProfilesQuery,
    response: {
      200: AdminModel.GetShippingProfilesResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Shipping Profiles'],
      summary: 'List Shipping Profiles',
      description:
        'Retrieve a list of shipping profiles. The shipping profiles can be filtered by fields such as `id`. The shipping profiles can also be sorted or paginated.',
      operationId: 'GetShippingProfiles',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/shipping-profiles', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostShippingProfilesQuery,
    body: 'AdminCreateShippingProfile',
    response: {
      200: 'AdminShippingProfileResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Shipping Profiles'],
      summary: 'Create Shipping Profile',
      description: 'Create a shipping profile.',
      operationId: 'PostShippingProfiles',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/shipping-profiles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetShippingProfilesIdParams,
    query: AdminModel.GetShippingProfilesIdQuery,
    response: {
      200: 'AdminShippingProfileResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Shipping Profiles'],
      summary: 'Get a Shipping Profile',
      description:
        "Retrieve a shipping profile by its ID. You can expand the shipping profile's relations or select the fields that should be returned.",
      operationId: 'GetShippingProfilesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/shipping-profiles/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostShippingProfilesIdParams,
    query: AdminModel.PostShippingProfilesIdQuery,
    body: 'AdminUpdateShippingProfile',
    response: {
      200: 'AdminShippingProfileResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Shipping Profiles'],
      summary: 'Update a Shipping Profile',
      description: "Update a shipping profile's details.",
      operationId: 'PostShippingProfilesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/shipping-profiles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteShippingProfilesIdParams,
    response: {
      200: 'AdminShippingProfileDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Shipping Profiles'],
      summary: 'Delete a Shipping Profile',
      description: 'Delete a shipping profile.',
      operationId: 'DeleteShippingProfilesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/stock-locations', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetStockLocationsQuery,
    response: {
      200: 'AdminStockLocationListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Stock Locations'],
      summary: 'List Stock Locations',
      description:
        'Retrieve a list of stock locations. The stock locations can be filtered by fields such as `id`. The stock locations can also be sorted or paginated.',
      operationId: 'GetStockLocations',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/stock-locations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostStockLocationsQuery,
    body: 'AdminCreateStockLocation',
    response: {
      200: 'AdminStockLocationResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Stock Locations'],
      summary: 'Create Stock Location',
      description: 'Create a stock location.',
      operationId: 'PostStockLocations',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/stock-locations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetStockLocationsIdParams,
    query: AdminModel.GetStockLocationsIdQuery,
    response: {
      200: 'AdminStockLocationResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Stock Locations'],
      summary: 'Get a Stock Location',
      description:
        "Retrieve a stock location by its ID. You can expand the stock location's relations or select the fields that should be returned.",
      operationId: 'GetStockLocationsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/stock-locations/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostStockLocationsIdParams,
    query: AdminModel.PostStockLocationsIdQuery,
    body: 'AdminUpdateStockLocation',
    response: {
      200: 'AdminStockLocationResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Stock Locations'],
      summary: 'Update a Stock Location',
      description: "Update a stock location's details.",
      operationId: 'PostStockLocationsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/stock-locations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteStockLocationsIdParams,
    response: {
      200: 'AdminStockLocationDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Stock Locations'],
      summary: 'Delete a Stock Location',
      description: 'Delete a stock location.',
      operationId: 'DeleteStockLocationsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/stock-locations/:id/fulfillment-providers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostStockLocationsIdFulfillmentProvidersParams,
    query: AdminModel.PostStockLocationsIdFulfillmentProvidersQuery,
    body: 'AdminBatchLink',
    response: {
      200: 'AdminStockLocationResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Stock Locations'],
      summary: 'Manage Fulfillment Providers of a Stock Location',
      description: 'Manage the fulfillment providers to add or remove them from a stock location.',
      operationId: 'PostStockLocationsIdFulfillmentProviders',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/stock-locations/:id/fulfillment-sets', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostStockLocationsIdFulfillmentSetsParams,
    query: AdminModel.PostStockLocationsIdFulfillmentSetsQuery,
    body: 'AdminCreateStockLocationFulfillmentSet',
    response: {
      200: 'AdminStockLocationResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Stock Locations'],
      summary: 'Add Fulfillment Set to Stock Location',
      description: 'Create and add a fulfillment set to a stock location.',
      operationId: 'PostStockLocationsIdFulfillmentSets',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/stock-locations/:id/sales-channels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostStockLocationsIdSalesChannelsParams,
    query: AdminModel.PostStockLocationsIdSalesChannelsQuery,
    body: 'AdminBatchLink',
    response: {
      200: 'AdminStockLocationResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Stock Locations'],
      summary: 'Manage Sales Channels of a Stock Location',
      description: 'Manage the sales channels in a stock location by adding or removing them.',
      operationId: 'PostStockLocationsIdSalesChannels',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/store-credit-accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetStoreCreditAccountsQuery,
    response: {
      200: 'AdminStoreCreditAccountsResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Store Credit Accounts'],
      summary: 'List Store Credit Accounts',
      description:
        'Retrieve a list of store credit accounts. The store credit accounts can be filtered by fields such as `id`. The store credit accounts can also be sorted or paginated.',
      operationId: 'GetStoreCreditAccounts',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/store-credit-accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminCreateStoreCreditAccount',
    response: {
      200: 'AdminStoreCreditAccountResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Store Credit Accounts'],
      summary: 'Create Store Credit Account',
      description: 'Create a store credit account.',
      operationId: 'PostStoreCreditAccounts',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/store-credit-accounts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetStoreCreditAccountsIdParams,
    query: AdminModel.GetStoreCreditAccountsIdQuery,
    response: {
      200: 'AdminStoreCreditAccountResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Store Credit Accounts'],
      summary: 'Get a Store Credit Account',
      description:
        "Retrieve a store credit account by its ID. You can expand the store credit account's relations or select the fields that should be returned.",
      operationId: 'GetStoreCreditAccountsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/store-credit-accounts/:id/credit', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostStoreCreditAccountsIdCreditParams,
    body: 'AdminCreditStoreCreditAccountParams',
    response: {
      200: 'AdminStoreCreditAccountResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Store Credit Accounts'],
      summary: 'Add Credit to Store Credit Account',
      description: 'Add credit to a store credit account',
      operationId: 'PostStoreCreditAccountsIdCredit',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/store-credit-accounts/:id/debit', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostStoreCreditAccountsIdDebitParams,
    body: 'AdminDebitStoreCreditAccountParams',
    response: {
      200: 'AdminStoreCreditAccountResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Store Credit Accounts'],
      summary: 'Debit a Store Credit Account',
      description:
        "Debit an amount from a store credit account, deducting it from the customer's store credit balance. The debit is recorded as a `debit` transaction on the account that references the authenticated admin user.",
      operationId: 'PostStoreCreditAccountsIdDebit',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/store-credit-accounts/:id/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetStoreCreditAccountsIdTransactionsParams,
    query: AdminModel.GetStoreCreditAccountsIdTransactionsQuery,
    response: {
      200: 'AdminTransactionsResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Store Credit Accounts'],
      summary: 'List Transactions',
      description:
        'Retrieve a list of transactions in a store credit account. The transactions can be filtered by fields like FILTER FIELDS. The transactions can also be paginated.',
      operationId: 'GetStoreCreditAccountsIdTransactions',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/stores', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetStoresQuery,
    response: {
      200: 'AdminStoreListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Stores'],
      summary: 'List Stores',
      description:
        'Retrieve a list of stores. The stores can be filtered by fields such as `id`. The stores can also be sorted or paginated.',
      operationId: 'GetStores',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/stores/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetStoresIdParams,
    query: AdminModel.GetStoresIdQuery,
    response: {
      200: 'AdminStoreResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Stores'],
      summary: 'Get a Store',
      description:
        "Retrieve a store by its ID. You can expand the store's relations or select the fields that should be returned.",
      operationId: 'GetStoresId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/stores/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostStoresIdParams,
    query: AdminModel.PostStoresIdQuery,
    body: 'AdminUpdateStore',
    response: {
      200: 'AdminStoreResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Stores'],
      summary: 'Update a Store',
      description: "Update a store's details.",
      operationId: 'PostStoresId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/tax-providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetTaxProvidersQuery,
    response: {
      200: AdminModel.GetTaxProvidersResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Tax Providers'],
      summary: 'List Tax Providers',
      description:
        'Retrieve a list of tax providers installed in the Medusa application through Tax Module Providers. The tax providers can be filtered by fields such as `id`. The tax providers can also be sorted or paginated.',
      operationId: 'GetTaxProviders',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/tax-rates', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetTaxRatesQuery,
    response: {
      200: AdminModel.GetTaxRatesResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Tax Rates'],
      summary: 'List Tax Rates',
      description:
        'Retrieve a list of tax rates. The tax rates can be filtered by fields such as `id`. The tax rates can also be sorted or paginated.',
      operationId: 'GetTaxRates',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/tax-rates', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostTaxRatesQuery,
    body: 'AdminCreateTaxRate',
    response: {
      200: 'AdminTaxRateResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Tax Rates'],
      summary: 'Create Tax Rate',
      description: 'Create a tax rate.',
      operationId: 'PostTaxRates',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/tax-rates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetTaxRatesIdParams,
    query: AdminModel.GetTaxRatesIdQuery,
    response: {
      200: 'AdminTaxRateResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Tax Rates'],
      summary: 'Get a Tax Rate',
      description:
        "Retrieve a tax rate by its ID. You can expand the tax rate's relations or select the fields that should be returned.",
      operationId: 'GetTaxRatesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/tax-rates/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostTaxRatesIdParams,
    query: AdminModel.PostTaxRatesIdQuery,
    body: 'AdminUpdateTaxRate',
    response: {
      200: 'AdminTaxRateResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Tax Rates'],
      summary: 'Update a Tax Rate',
      description: "Update a tax rate's details.",
      operationId: 'PostTaxRatesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/tax-rates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteTaxRatesIdParams,
    response: {
      200: 'AdminTaxRateDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Tax Rates'],
      summary: 'Delete a Tax Rate',
      description: 'Delete a tax rate.',
      operationId: 'DeleteTaxRatesId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/tax-rates/:id/rules', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostTaxRatesIdRulesParams,
    query: AdminModel.PostTaxRatesIdRulesQuery,
    body: 'AdminCreateTaxRateRule',
    response: {
      200: 'AdminTaxRateResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Tax Rates'],
      summary: 'Create Tax Rule for a Rate',
      description: 'Create a tax rule for a rate.',
      operationId: 'PostTaxRatesIdRules',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/tax-rates/:id/rules/:rule_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteTaxRatesIdRulesRule_idParams,
    query: AdminModel.DeleteTaxRatesIdRulesRule_idQuery,
    response: {
      200: AdminModel.DeleteTaxRatesIdRulesRule_idResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Tax Rates'],
      summary: 'Remove Rule of Tax Rate',
      description: "Remove a tax rate's rule.",
      operationId: 'DeleteTaxRatesIdRulesRule_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/tax-regions', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetTaxRegionsQuery,
    response: {
      200: AdminModel.GetTaxRegionsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Tax Regions'],
      summary: 'List Tax Regions',
      description:
        'Retrieve a list of tax regions. The tax regions can be filtered by fields such as `id`. The tax regions can also be sorted or paginated.',
      operationId: 'GetTaxRegions',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/tax-regions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.PostTaxRegionsQuery,
    body: 'AdminCreateTaxRegion',
    response: {
      200: 'AdminTaxRegionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Tax Regions'],
      summary: 'Create Tax Region',
      description: 'Create a tax region.',
      operationId: 'PostTaxRegions',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/tax-regions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetTaxRegionsIdParams,
    query: AdminModel.GetTaxRegionsIdQuery,
    response: {
      200: 'AdminTaxRegionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Tax Regions'],
      summary: 'Get a Tax Region',
      description:
        "Retrieve a tax region by its ID. You can expand the tax region's relations or select the fields that should be returned.",
      operationId: 'GetTaxRegionsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/tax-regions/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostTaxRegionsIdParams,
    query: AdminModel.PostTaxRegionsIdQuery,
    body: 'AdminUpdateTaxRegion',
    response: {
      200: 'AdminTaxRegionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Tax Regions'],
      summary: 'Update a Tax Region',
      description: "Update a tax region's details.",
      operationId: 'PostTaxRegionsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/tax-regions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteTaxRegionsIdParams,
    response: {
      200: 'AdminTaxRegionDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Tax Regions'],
      summary: 'Delete a Tax Region',
      description: 'Delete a tax region.',
      operationId: 'DeleteTaxRegionsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/translations', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetTranslationsQuery,
    response: {
      200: AdminModel.GetTranslationsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Translations'],
      summary: 'List Translations',
      description:
        'Retrieve a list of translations. The translations can be filtered by fields such as `reference_id` (For example, the ID of a product). The translations can also be sorted or paginated.',
      operationId: 'GetTranslations',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/translations/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.PostTranslationsBatchBody,
    response: {
      200: 'AdminTranslationsBatchResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Translations'],
      summary: 'Manage Translations',
      description:
        'Manage translations in bulk by creating, updating, or deleting multiple translations in a single request. You can manage translations for various resources such as products, product variants, categories, and more.',
      operationId: 'PostTranslationsBatch',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/translations/entities', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetTranslationsEntitiesQuery,
    response: {
      200: 'AdminTranslationEntitiesResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Translations'],
      summary: 'List Translatable Entities',
      description:
        'Retrieve a list of translatable entities. The entities can be filtered by fields such as `id`. The entities can also be sorted or paginated.',
      operationId: 'GetTranslationsEntities',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/translations/settings', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetTranslationsSettingsQuery,
    response: {
      200: 'AdminTranslationSettingsResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Translations'],
      summary: 'List Translation Settings',
      description:
        'Retrieve the list of translatable fields for all entities, such as products and collections. You can also filter the results by entity type or active entities.',
      operationId: 'GetTranslationsSettings',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/translations/settings/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminBatchTranslationSettings',
    response: {
      200: 'AdminBatchTranslationSettingsResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Translations'],
      summary: 'Manage Translation Settings',
      description: 'Create, update, or delete multiple translation settings.',
      operationId: 'PostTranslationsSettingsBatch',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/translations/statistics', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetTranslationsStatisticsQuery,
    response: {
      200: 'AdminTranslationStatisticsResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Translations'],
      summary: 'Retrieve Translation Statistics',
      description:
        'Get statistics on translations for specified locales and entity types. This includes overall translation progress for each entity type, and statistics for each locale within those entity types.',
      operationId: 'GetTranslationsStatistics',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/uploads', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.PostUploadsBody,
    response: {
      200: 'AdminFileListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Uploads'],
      summary: 'Upload Files',
      description: 'Upload files to the configured File Module Provider.',
      operationId: 'PostUploads',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/uploads/presigned-urls', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminUploadPreSignedUrl',
    response: {
      200: 'AdminUploadPreSignedUrlResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Uploads'],
      summary: 'Get Presigned Upload URL',
      description:
        'Get a presigned URL for uploading a file to the configured File Module Provider. The presigned URL can be used to upload files directly to the third-party provider. This only works if your configured provider supports presigned URLs, such as the S3 provider.',
      operationId: 'PostUploadsPresignedUrls',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/uploads/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetUploadsIdParams,
    query: AdminModel.GetUploadsIdQuery,
    response: {
      200: 'AdminFileResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Uploads'],
      summary: 'Get a File',
      description:
        "Retrieve an uploaded file by its ID. You can expand the file's relations or select the fields that should be returned.",
      operationId: 'GetUploadsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/uploads/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteUploadsIdParams,
    response: {
      200: AdminModel.DeleteUploadsIdResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Uploads'],
      summary: 'Delete a File',
      description: 'Delete a file. Uses the installed file module provider to delete the file.',
      operationId: 'DeleteUploadsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetUsersQuery,
    response: {
      200: 'AdminUserListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Users'],
      summary: 'List Users',
      description:
        'Retrieve a list of users. The users can be filtered by fields such as `id`. The users can also be sorted or paginated.',
      operationId: 'GetUsers',
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/users/me', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetUsersMeQuery,
    response: {
      200: 'AdminUserResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Users'],
      summary: 'Get Logged-In User',
      description: "Retrieve the logged-in user's details.",
      operationId: 'GetUsersMe',
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/users/me', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminUpdateUser',
    response: {
      200: 'AdminUserResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Users'],
      summary: 'Update Logged-In User',
      description:
        "Update the logged-in user's details. Unlike the Update a User API route, this API route doesn't require the `user:update` permission, so any user can update their own details.",
      operationId: 'PostUsersMe',
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/users/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetUsersIdParams,
    query: AdminModel.GetUsersIdQuery,
    response: {
      200: 'AdminUserResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Users'],
      summary: 'Get a User',
      description:
        "Retrieve a user by its ID. You can expand the user's relations or select the fields that should be returned.",
      operationId: 'GetUsersId',
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/users/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostUsersIdParams,
    query: AdminModel.PostUsersIdQuery,
    body: 'AdminUpdateUser',
    response: {
      200: 'AdminUserResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Users'],
      summary: 'Update a User',
      description: "Update a user's details.",
      operationId: 'PostUsersId',
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteUsersIdParams,
    response: {
      200: 'AdminUserDeleteResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Users'],
      summary: 'Delete a User',
      description: 'Delete a user.',
      operationId: 'DeleteUsersId',
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/users/:id/auth-providers', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetUsersIdAuthProvidersParams,
    response: {
      200: 'AdminUserAuthProvidersResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Users'],
      summary: 'List Auth Providers of a User',
      description:
        'Retrieve a list of auth providers that a user can authenticate with. These represent the auth providers that the user has previously used to log in or register with the system.',
      operationId: 'GetUsersIdAuthProviders',
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/users/:id/reset-password', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostUsersIdResetPasswordParams,
    response: {
      200: 'AdminUserResetPasswordTokenResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Users'],
      summary: 'Generate Reset Password Token for a User',
      description:
        "Generate a reset password token for a user. This is useful if another user wants to reset the password of a user. The reset password token can be used to reset the user's password. This route only emits the `auth.password_reset` event. You can listen to this event to send a reset password email to the user, for example.",
      operationId: 'PostUsersIdResetPassword',
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/users/:id/roles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetUsersIdRolesParams,
    query: AdminModel.GetUsersIdRolesQuery,
    response: {
      200: 'AdminUserRoleListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Users'],
      summary: "List User's Roles",
      description:
        'Retrieve a list of roles assigned to a user, including the scope of each assignment. The roles can be paginated.',
      operationId: 'GetUsersIdRoles',
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/users/:id/roles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostUsersIdRolesParams,
    body: 'AdminAssignUserRoles',
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Users'],
      summary: 'Add Roles to User',
      description:
        'Assign one or more roles to a user, optionally constrained to a scope. You can only assign roles whose policies you have.',
      operationId: 'PostUsersIdRoles',
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/users/:id/roles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteUsersIdRolesParams,
    body: 'AdminUnassignUserRoles',
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Users'],
      summary: 'Remove Roles from User',
      description: 'Unassign one or more roles from a user.',
      operationId: 'DeleteUsersIdRoles',
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/users/:id/roles/:role_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteUsersIdRolesRole_idParams,
    body: 'AdminUnassignUserRole',
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Users'],
      summary: 'Remove Role from User',
      description:
        "Unassign a role from a user. Pass `scope` and `scope_id` in the request body to remove the role's assignment in that scope.",
      operationId: 'DeleteUsersIdRolesRole_id',
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/views/entities', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'AdminEntityListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Views'],
      summary: 'List Views',
      description:
        'Retrieve a list of views. The views can be filtered by fields such as `id`. The views can also be sorted or paginated.',
      operationId: 'GetViewsEntities',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/views/:entity/columns', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetViewsEntityColumnsParams,
    response: {
      200: 'AdminViewsEntityColumnsResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Views'],
      summary: 'List Columns in View',
      description:
        'Retrieve a list of columns in a view for an entity. The columns are retrieved for the authenticated admin user.',
      operationId: 'GetViewsEntityColumns',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/views/:entity/configurations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetViewsEntityConfigurationsParams,
    query: AdminModel.GetViewsEntityConfigurationsQuery,
    response: {
      200: AdminModel.GetViewsEntityConfigurationsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Views'],
      summary: 'List View Configurations',
      description:
        'Retrieve a list of view configurations of an entity. The configurations can be filtered by fields like `id`. The configurations can also be paginated. An admin user can only retrieve their own configurations.',
      operationId: 'GetViewsEntityConfigurations',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/views/:entity/configurations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostViewsEntityConfigurationsParams,
    body: 'AdminCreateViewConfiguration',
    response: {
      200: 'AdminViewConfigurationResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Views'],
      summary: 'Create View Configuration',
      description:
        'Create a new view configuration for an entity. If `is_system_default` is set to true, the created configuration will be set as the system default for the specified entity. Otherwise, it will be a custom configuration for the admin user.',
      operationId: 'PostViewsEntityConfigurations',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/views/:entity/configurations/active', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetViewsEntityConfigurationsActiveParams,
    query: AdminModel.GetViewsEntityConfigurationsActiveQuery,
    response: {
      200: AdminModel.GetViewsEntityConfigurationsActiveResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Views'],
      summary: 'Get Active View Configuration',
      description:
        'Get the active view configurations for an entity. If no active view is set, `null` is returned. An admin user can only retrieve their own active configuration.',
      operationId: 'GetViewsEntityConfigurationsActive',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/views/:entity/configurations/active', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostViewsEntityConfigurationsActiveParams,
    body: 'AdminSetActiveViewConfiguration',
    response: {
      200: AdminModel.PostViewsEntityConfigurationsActiveResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Views'],
      summary: 'Make View Configuration Active',
      description:
        'Make a view configuration active. This will set the given view configuration as the active one for the specified entity for the admin user. An admin user can only set their own configurations as active. If the view configuration ID is `null`, the active view configuration will be cleared, and the `code` or system default view configuration type will be used as the active view.',
      operationId: 'PostViewsEntityConfigurationsActive',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/views/:entity/configurations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetViewsEntityConfigurationsIdParams,
    query: AdminModel.GetViewsEntityConfigurationsIdQuery,
    response: {
      200: 'AdminViewConfigurationResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Views'],
      summary: 'Get View Configuration',
      description:
        'Retrieve a view configuration for an entity. An admin user can only retrieve their own configurations.',
      operationId: 'GetViewsEntityConfigurationsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/views/:entity/configurations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostViewsEntityConfigurationsIdParams,
    body: 'AdminUpdateViewConfiguration',
    response: {
      200: 'AdminViewConfigurationResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Views'],
      summary: 'Update View Configuration',
      description:
        'Update the view configuration of an entity. An admin user can only update their own configurations.',
      operationId: 'PostViewsEntityConfigurationsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .delete('/admin/views/:entity/configurations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.DeleteViewsEntityConfigurationsIdParams,
    response: {
      200: AdminModel.DeleteViewsEntityConfigurationsIdResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Views'],
      summary: 'Remove View Configurations',
      description:
        'Remove view configurations of an entity. An admin user can only delete their own configurations.',
      operationId: 'DeleteViewsEntityConfigurationsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/workflows-executions', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetWorkflowsExecutionsQuery,
    response: {
      200: AdminModel.GetWorkflowsExecutionsResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Workflows Executions'],
      summary: 'List Workflows Executions',
      description:
        'Retrieve a list of workflows executions. The workflows executions can be filtered by fields such as `id`. The workflows executions can also be sorted or paginated.',
      operationId: 'GetWorkflowsExecutions',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/workflows-executions/:workflow_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetWorkflowsExecutionsIdParams,
    query: AdminModel.GetWorkflowsExecutionsIdQuery,
    response: {
      200: 'AdminWorkflowExecutionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Workflows Executions'],
      summary: 'Get a Workflows Execution',
      description:
        "Retrieve a workflows execution by its ID. You can expand the workflows execution's relations or select the fields that should be returned.",
      operationId: 'GetWorkflowsExecutionsId',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/workflows-executions/:workflow_id/run', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostWorkflowsExecutionsWorkflow_idRunParams,
    body: 'AdminCreateWorkflowsRun',
    response: {
      200: AdminModel.PostWorkflowsExecutionsWorkflow_idRunResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Workflows Executions'],
      summary: 'Execute a Workflow',
      description: 'Execute a workflow by its ID.',
      operationId: 'PostWorkflowsExecutionsWorkflow_idRun',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/workflows-executions/:workflow_id/steps/failure', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostWorkflowsExecutionsWorkflow_idStepsFailureParams,
    body: 'AdminCreateWorkflowsAsyncResponse',
    response: {
      200: AdminModel.PostWorkflowsExecutionsWorkflow_idStepsFailureResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Workflows Executions'],
      summary: "Fail a Step in a Workflow's Execution",
      description:
        "Set the status of a step in a workflow's execution as failed. This is useful for long-running workflows.",
      operationId: 'PostWorkflowsExecutionsWorkflow_idStepsFailure',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .post('/admin/workflows-executions/:workflow_id/steps/success', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.PostWorkflowsExecutionsWorkflow_idStepsSuccessParams,
    body: 'AdminCreateWorkflowsAsyncResponse',
    response: {
      200: AdminModel.PostWorkflowsExecutionsWorkflow_idStepsSuccessResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Workflows Executions'],
      summary: "Succeed a Step in a Workflow's Execution",
      description:
        "Set the status of a step in a workflow's execution as successful. This is useful for long-running workflows.",
      operationId: 'PostWorkflowsExecutionsWorkflow_idStepsSuccess',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/workflows-executions/:workflow_id/subscribe', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetWorkflowsExecutionsWorkflow_idSubscribeParams,
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Workflows Executions'],
      summary: "Subscribe to a Workflow's Execution",
      description:
        "Subscribe to a workflow's execution to receive real-time information about its steps, status, and data.\nThis route returns an event stream that you can consume using the [EventSource API](https://developer.mozilla.org/en-US/docs/Web/API/EventSource).\n",
      operationId: 'GetWorkflowsExecutionsWorkflow_idSubscribe',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/workflows-executions/:workflow_id/:transaction_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetWorkflowsExecutionsWorkflow_idTransaction_idParams,
    query: AdminModel.GetWorkflowsExecutionsWorkflow_idTransaction_idQuery,
    response: {
      200: 'AdminWorkflowExecutionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Workflows Executions'],
      summary: "Get Workflow Execution's Details",
      description: "Get the details of the workflow's execution.",
      operationId: 'GetWorkflowsExecutionsWorkflow_idTransaction_id',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
  .get('/admin/workflows-executions/:workflow_id/:transaction_id/subscribe', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.GetWorkflowsExecutionsWorkflow_idTransaction_idSubscribeParams,
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Workflows Executions'],
      summary: 'Subscribe to Workflow Execution Events',
      description:
        'Subscribe to workflow execution events for a specific workflow and transaction. This endpoint establishes a Server-Sent Events (SSE) connection, allowing clients to receive real-time updates about the workflow execution. The events include details such as the event type, workflow ID, transaction ID, step information, response, result, and any errors that occur during the execution.',
      operationId: 'GetWorkflowsExecutionsWorkflow_idTransaction_idSubscribe',
      security: [{ api_token: [] }, { cookie_auth: [] }, { jwt_token: [] }],
    },
  })
