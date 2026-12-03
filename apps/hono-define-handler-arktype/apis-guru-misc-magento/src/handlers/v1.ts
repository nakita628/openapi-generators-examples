import { Hono } from 'hono'
import {
  deleteV1AddressesAddressIdHandler,
  putV1AmazonBillingAddressAmazonOrderReferenceIdHandler,
  putV1AmazonShippingAddressAmazonOrderReferenceIdHandler,
  deleteV1AmazonOrderRefHandler,
  getV1AnalyticsLinkHandler,
  getV1AttributeMetadataCustomerHandler,
  getV1AttributeMetadataCustomerAttributeAttributeCodeHandler,
  getV1AttributeMetadataCustomerCustomHandler,
  getV1AttributeMetadataCustomerFormFormCodeHandler,
  getV1AttributeMetadataCustomerAddressHandler,
  getV1AttributeMetadataCustomerAddressAttributeAttributeCodeHandler,
  getV1AttributeMetadataCustomerAddressCustomHandler,
  getV1AttributeMetadataCustomerAddressFormFormCodeHandler,
  getV1BulkBulkUuidDetailedStatusHandler,
  getV1BulkBulkUuidOperationStatusStatusHandler,
  getV1BulkBulkUuidStatusHandler,
  postV1BundleProductsOptionsAddHandler,
  getV1BundleProductsOptionsTypesHandler,
  putV1BundleProductsOptionsOptionIdHandler,
  getV1BundleProductsProductSkuChildrenHandler,
  putV1BundleProductsSkuLinksIdHandler,
  postV1BundleProductsSkuLinksOptionIdHandler,
  getV1BundleProductsSkuOptionsAllHandler,
  getV1BundleProductsSkuOptionsOptionIdHandler,
  deleteV1BundleProductsSkuOptionsOptionIdHandler,
  deleteV1BundleProductsSkuOptionsOptionIdChildrenChildSkuHandler,
  postV1CartsIndexHandler,
  getV1CartsGuestCartsCartIdCheckGiftCardGiftCardCodeHandler,
  postV1CartsGuestCartsCartIdGiftCardsHandler,
  deleteV1CartsGuestCartsCartIdGiftCardsGiftCardCodeHandler,
  getV1CartsLicenceHandler,
  getV1CartsMineHandler,
  putV1CartsMineHandler,
  postV1CartsMineHandler,
  postV1CartsMineBalanceApplyHandler,
  postV1CartsMineBalanceUnapplyHandler,
  getV1CartsMineBillingAddressHandler,
  postV1CartsMineBillingAddressHandler,
  getV1CartsMineCheckGiftCardGiftCardCodeHandler,
  postV1CartsMineCheckoutFieldsHandler,
  putV1CartsMineCollectTotalsHandler,
  putV1CartsMineCollectionPointSearchRequestHandler,
  deleteV1CartsMineCollectionPointSearchRequestHandler,
  getV1CartsMineCollectionPointSearchResultHandler,
  postV1CartsMineCollectionPointSelectHandler,
  getV1CartsMineCouponsHandler,
  deleteV1CartsMineCouponsHandler,
  putV1CartsMineCouponsCouponCodeHandler,
  postV1CartsMineDeliveryOptionHandler,
  postV1CartsMineEstimateShippingMethodsHandler,
  postV1CartsMineEstimateShippingMethodsByAddressIdHandler,
  getV1CartsMineGiftMessageHandler,
  postV1CartsMineGiftMessageHandler,
  getV1CartsMineGiftMessageItemIdHandler,
  postV1CartsMineGiftMessageItemIdHandler,
  postV1CartsMineGiftCardsHandler,
  deleteV1CartsMineGiftCardsGiftCardCodeHandler,
  getV1CartsMineItemsHandler,
  postV1CartsMineItemsHandler,
  putV1CartsMineItemsItemIdHandler,
  deleteV1CartsMineItemsItemIdHandler,
  putV1CartsMineOrderHandler,
  getV1CartsMinePaymentInformationHandler,
  postV1CartsMinePaymentInformationHandler,
  getV1CartsMinePaymentMethodsHandler,
  getV1CartsMineSelectedPaymentMethodHandler,
  putV1CartsMineSelectedPaymentMethodHandler,
  postV1CartsMineSetPaymentInformationHandler,
  postV1CartsMineShippingInformationHandler,
  getV1CartsMineShippingMethodsHandler,
  getV1CartsMineTotalsHandler,
  postV1CartsMineTotalsInformationHandler,
  getV1CartsSearchHandler,
  getV1CartsCartIdHandler,
  putV1CartsCartIdHandler,
  getV1CartsCartIdBillingAddressHandler,
  postV1CartsCartIdBillingAddressHandler,
  getV1CartsCartIdCouponsHandler,
  deleteV1CartsCartIdCouponsHandler,
  putV1CartsCartIdCouponsCouponCodeHandler,
  postV1CartsCartIdEstimateShippingMethodsHandler,
  postV1CartsCartIdEstimateShippingMethodsByAddressIdHandler,
  getV1CartsCartIdGiftMessageHandler,
  postV1CartsCartIdGiftMessageHandler,
  getV1CartsCartIdGiftMessageItemIdHandler,
  postV1CartsCartIdGiftMessageItemIdHandler,
  putV1CartsCartIdGiftCardsHandler,
  deleteV1CartsCartIdGiftCardsGiftCardCodeHandler,
  getV1CartsCartIdItemsHandler,
  putV1CartsCartIdItemsItemIdHandler,
  deleteV1CartsCartIdItemsItemIdHandler,
  putV1CartsCartIdOrderHandler,
  getV1CartsCartIdPaymentMethodsHandler,
  getV1CartsCartIdSelectedPaymentMethodHandler,
  putV1CartsCartIdSelectedPaymentMethodHandler,
  postV1CartsCartIdShippingInformationHandler,
  getV1CartsCartIdShippingMethodsHandler,
  getV1CartsCartIdTotalsHandler,
  postV1CartsCartIdTotalsInformationHandler,
  getV1CartsQuoteIdGiftCardsHandler,
  postV1CartsQuoteIdItemsHandler,
  getV1CategoriesHandler,
  postV1CategoriesHandler,
  getV1CategoriesAttributesHandler,
  getV1CategoriesAttributesAttributeCodeHandler,
  getV1CategoriesAttributesAttributeCodeOptionsHandler,
  getV1CategoriesListHandler,
  getV1CategoriesCategoryIdHandler,
  deleteV1CategoriesCategoryIdHandler,
  putV1CategoriesCategoryIdMoveHandler,
  getV1CategoriesCategoryIdProductsHandler,
  putV1CategoriesCategoryIdProductsHandler,
  postV1CategoriesCategoryIdProductsHandler,
  deleteV1CategoriesCategoryIdProductsSkuHandler,
  putV1CategoriesIdHandler,
  postV1CmsBlockHandler,
  getV1CmsBlockSearchHandler,
  getV1CmsBlockBlockIdHandler,
  deleteV1CmsBlockBlockIdHandler,
  putV1CmsBlockIdHandler,
  postV1CmsPageHandler,
  getV1CmsPageSearchHandler,
  putV1CmsPageIdHandler,
  getV1CmsPagePageIdHandler,
  deleteV1CmsPagePageIdHandler,
  getV1CompanyIndexHandler,
  postV1CompanyIndexHandler,
  putV1CompanyAssignRolesHandler,
  getV1CompanyRoleIndexHandler,
  postV1CompanyRoleIndexHandler,
  putV1CompanyRoleIdHandler,
  getV1CompanyRoleRoleIdHandler,
  deleteV1CompanyRoleRoleIdHandler,
  getV1CompanyRoleRoleIdUsersHandler,
  getV1CompanyCompanyIdHandler,
  putV1CompanyCompanyIdHandler,
  deleteV1CompanyCompanyIdHandler,
  getV1CompanyCreditsIndexHandler,
  getV1CompanyCreditsCompanyCompanyIdHandler,
  getV1CompanyCreditsHistoryHandler,
  putV1CompanyCreditsHistoryHistoryIdHandler,
  getV1CompanyCreditsCreditIdHandler,
  postV1CompanyCreditsCreditIdDecreaseBalanceHandler,
  postV1CompanyCreditsCreditIdIncreaseBalanceHandler,
  putV1CompanyCreditsIdHandler,
  putV1ConfigurableProductsVariationHandler,
  postV1ConfigurableProductsSkuChildHandler,
  getV1ConfigurableProductsSkuChildrenHandler,
  deleteV1ConfigurableProductsSkuChildrenChildSkuHandler,
  postV1ConfigurableProductsSkuOptionsHandler,
  getV1ConfigurableProductsSkuOptionsAllHandler,
  getV1ConfigurableProductsSkuOptionsIdHandler,
  putV1ConfigurableProductsSkuOptionsIdHandler,
  deleteV1ConfigurableProductsSkuOptionsIdHandler,
  postV1CouponsHandler,
  postV1CouponsDeleteByCodesHandler,
  postV1CouponsDeleteByIdsHandler,
  postV1CouponsGenerateHandler,
  getV1CouponsSearchHandler,
  getV1CouponsCouponIdHandler,
  putV1CouponsCouponIdHandler,
  deleteV1CouponsCouponIdHandler,
  postV1CreditmemoHandler,
  postV1CreditmemoRefundHandler,
  getV1CreditmemoIdHandler,
  putV1CreditmemoIdHandler,
  getV1CreditmemoIdCommentsHandler,
  postV1CreditmemoIdCommentsHandler,
  postV1CreditmemoIdEmailsHandler,
  getV1CreditmemosHandler,
  postV1CustomerGroupsHandler,
  getV1CustomerGroupsDefaultHandler,
  putV1CustomerGroupsDefaultIdHandler,
  getV1CustomerGroupsDefaultStoreIdHandler,
  getV1CustomerGroupsSearchHandler,
  getV1CustomerGroupsIdHandler,
  putV1CustomerGroupsIdHandler,
  deleteV1CustomerGroupsIdHandler,
  getV1CustomerGroupsIdPermissionsHandler,
  postV1CustomersHandler,
  getV1CustomersAddressesAddressIdHandler,
  postV1CustomersConfirmHandler,
  postV1CustomersIsEmailAvailableHandler,
  getV1CustomersMeHandler,
  putV1CustomersMeHandler,
  putV1CustomersMeActivateHandler,
  getV1CustomersMeBillingAddressHandler,
  putV1CustomersMePasswordHandler,
  getV1CustomersMeShippingAddressHandler,
  putV1CustomersPasswordHandler,
  postV1CustomersResetPasswordHandler,
  getV1CustomersSearchHandler,
  putV1CustomersValidateHandler,
  getV1CustomersCustomerIdHandler,
  putV1CustomersCustomerIdHandler,
  deleteV1CustomersCustomerIdHandler,
  getV1CustomersCustomerIdBillingAddressHandler,
  postV1CustomersCustomerIdCartsHandler,
  getV1CustomersCustomerIdConfirmHandler,
  getV1CustomersCustomerIdPasswordResetLinkTokenResetPasswordLinkTokenHandler,
  getV1CustomersCustomerIdPermissionsReadonlyHandler,
  getV1CustomersCustomerIdShippingAddressHandler,
  putV1CustomersEmailActivateHandler,
  getV1DirectoryCountriesHandler,
  getV1DirectoryCountriesCountryIdHandler,
  getV1DirectoryCurrencyHandler,
  postV1EavAttributeSetsHandler,
  getV1EavAttributeSetsListHandler,
  getV1EavAttributeSetsAttributeSetIdHandler,
  putV1EavAttributeSetsAttributeSetIdHandler,
  deleteV1EavAttributeSetsAttributeSetIdHandler,
  getV1GiftWrappingsHandler,
  postV1GiftWrappingsHandler,
  getV1GiftWrappingsIdHandler,
  deleteV1GiftWrappingsIdHandler,
  putV1GiftWrappingsWrappingIdHandler,
  postV1GiftregistryMineEstimateShippingMethodsHandler,
  postV1GuestCartsHandler,
  getV1GuestCartsCartIdHandler,
  putV1GuestCartsCartIdHandler,
  getV1GuestCartsCartIdBillingAddressHandler,
  postV1GuestCartsCartIdBillingAddressHandler,
  postV1GuestCartsCartIdCheckoutFieldsHandler,
  putV1GuestCartsCartIdCollectTotalsHandler,
  putV1GuestCartsCartIdCollectionPointSearchRequestHandler,
  deleteV1GuestCartsCartIdCollectionPointSearchRequestHandler,
  getV1GuestCartsCartIdCollectionPointSearchResultHandler,
  postV1GuestCartsCartIdCollectionPointSelectHandler,
  getV1GuestCartsCartIdCouponsHandler,
  deleteV1GuestCartsCartIdCouponsHandler,
  putV1GuestCartsCartIdCouponsCouponCodeHandler,
  postV1GuestCartsCartIdDeliveryOptionHandler,
  postV1GuestCartsCartIdEstimateShippingMethodsHandler,
  getV1GuestCartsCartIdGiftMessageHandler,
  postV1GuestCartsCartIdGiftMessageHandler,
  getV1GuestCartsCartIdGiftMessageItemIdHandler,
  postV1GuestCartsCartIdGiftMessageItemIdHandler,
  getV1GuestCartsCartIdItemsHandler,
  postV1GuestCartsCartIdItemsHandler,
  putV1GuestCartsCartIdItemsItemIdHandler,
  deleteV1GuestCartsCartIdItemsItemIdHandler,
  putV1GuestCartsCartIdOrderHandler,
  getV1GuestCartsCartIdPaymentInformationHandler,
  postV1GuestCartsCartIdPaymentInformationHandler,
  getV1GuestCartsCartIdPaymentMethodsHandler,
  getV1GuestCartsCartIdSelectedPaymentMethodHandler,
  putV1GuestCartsCartIdSelectedPaymentMethodHandler,
  postV1GuestCartsCartIdSetPaymentInformationHandler,
  postV1GuestCartsCartIdShippingInformationHandler,
  getV1GuestCartsCartIdShippingMethodsHandler,
  getV1GuestCartsCartIdTotalsHandler,
  postV1GuestCartsCartIdTotalsInformationHandler,
  postV1GuestGiftregistryCartIdEstimateShippingMethodsHandler,
  putV1HierarchyMoveIdHandler,
  getV1HierarchyIdHandler,
  postV1IntegrationAdminTokenHandler,
  postV1IntegrationCustomerTokenHandler,
  postV1InvoiceInvoiceIdRefundHandler,
  getV1InvoicesHandler,
  postV1InvoicesIndexHandler,
  postV1InvoicesCommentsHandler,
  getV1InvoicesIdHandler,
  postV1InvoicesIdCaptureHandler,
  getV1InvoicesIdCommentsHandler,
  postV1InvoicesIdEmailsHandler,
  postV1InvoicesIdVoidHandler,
  getV1ModulesHandler,
  getV1NegotiableCartsCartIdBillingAddressHandler,
  postV1NegotiableCartsCartIdBillingAddressHandler,
  deleteV1NegotiableCartsCartIdCouponsHandler,
  putV1NegotiableCartsCartIdCouponsCouponCodeHandler,
  postV1NegotiableCartsCartIdEstimateShippingMethodsHandler,
  postV1NegotiableCartsCartIdEstimateShippingMethodsByAddressIdHandler,
  postV1NegotiableCartsCartIdGiftCardsHandler,
  deleteV1NegotiableCartsCartIdGiftCardsGiftCardCodeHandler,
  getV1NegotiableCartsCartIdPaymentInformationHandler,
  postV1NegotiableCartsCartIdPaymentInformationHandler,
  postV1NegotiableCartsCartIdSetPaymentInformationHandler,
  postV1NegotiableCartsCartIdShippingInformationHandler,
  getV1NegotiableCartsCartIdTotalsHandler,
  getV1NegotiableQuoteAttachmentContentHandler,
  postV1NegotiableQuoteDeclineHandler,
  postV1NegotiableQuotePricesUpdatedHandler,
  postV1NegotiableQuoteRequestHandler,
  postV1NegotiableQuoteSubmitToCustomerHandler,
  putV1NegotiableQuoteQuoteIdHandler,
  getV1NegotiableQuoteQuoteIdCommentsHandler,
  putV1NegotiableQuoteQuoteIdShippingMethodHandler,
  postV1OrderOrderIdInvoiceHandler,
  postV1OrderOrderIdRefundHandler,
  postV1OrderOrderIdShipHandler,
  getV1OrdersHandler,
  postV1OrdersIndexHandler,
  putV1OrdersCreateHandler,
  getV1OrdersItemsHandler,
  getV1OrdersItemsIdHandler,
  getV1OrdersIdHandler,
  postV1OrdersIdCancelHandler,
  getV1OrdersIdCommentsHandler,
  postV1OrdersIdCommentsHandler,
  postV1OrdersIdEmailsHandler,
  postV1OrdersIdHoldHandler,
  getV1OrdersIdStatusesHandler,
  postV1OrdersIdUnholdHandler,
  putV1OrdersParentIdHandler,
  getV1ProductsHandler,
  postV1ProductsHandler,
  getV1ProductsRenderInfoHandler,
  postV1ProductsAttributeSetsHandler,
  postV1ProductsAttributeSetsAttributesHandler,
  postV1ProductsAttributeSetsGroupsHandler,
  getV1ProductsAttributeSetsGroupsListHandler,
  deleteV1ProductsAttributeSetsGroupsGroupIdHandler,
  getV1ProductsAttributeSetsSetsListHandler,
  getV1ProductsAttributeSetsAttributeSetIdHandler,
  putV1ProductsAttributeSetsAttributeSetIdHandler,
  deleteV1ProductsAttributeSetsAttributeSetIdHandler,
  getV1ProductsAttributeSetsAttributeSetIdAttributesHandler,
  deleteV1ProductsAttributeSetsAttributeSetIdAttributesAttributeCodeHandler,
  putV1ProductsAttributeSetsAttributeSetIdGroupsHandler,
  getV1ProductsAttributesHandler,
  postV1ProductsAttributesHandler,
  getV1ProductsAttributesTypesHandler,
  getV1ProductsAttributesAttributeCodeHandler,
  putV1ProductsAttributesAttributeCodeHandler,
  deleteV1ProductsAttributesAttributeCodeHandler,
  getV1ProductsAttributesAttributeCodeOptionsHandler,
  postV1ProductsAttributesAttributeCodeOptionsHandler,
  deleteV1ProductsAttributesAttributeCodeOptionsOptionIdHandler,
  postV1ProductsBasePricesHandler,
  postV1ProductsBasePricesInformationHandler,
  postV1ProductsCostHandler,
  postV1ProductsCostDeleteHandler,
  postV1ProductsCostInformationHandler,
  deleteV1ProductsDownloadableLinksSamplesIdHandler,
  deleteV1ProductsDownloadableLinksIdHandler,
  getV1ProductsLinksTypesHandler,
  getV1ProductsLinksTypeAttributesHandler,
  getV1ProductsMediaTypesAttributeSetNameHandler,
  postV1ProductsOptionsHandler,
  getV1ProductsOptionsTypesHandler,
  putV1ProductsOptionsOptionIdHandler,
  postV1ProductsSpecialPriceHandler,
  postV1ProductsSpecialPriceDeleteHandler,
  postV1ProductsSpecialPriceInformationHandler,
  putV1ProductsTierPricesHandler,
  postV1ProductsTierPricesHandler,
  postV1ProductsTierPricesDeleteHandler,
  postV1ProductsTierPricesInformationHandler,
  getV1ProductsTypesHandler,
  putV1ProductsProductSkuStockItemsItemIdHandler,
  getV1ProductsSkuHandler,
  putV1ProductsSkuHandler,
  deleteV1ProductsSkuHandler,
  getV1ProductsSkuDownloadableLinksHandler,
  postV1ProductsSkuDownloadableLinksHandler,
  getV1ProductsSkuDownloadableLinksSamplesHandler,
  postV1ProductsSkuDownloadableLinksSamplesHandler,
  putV1ProductsSkuDownloadableLinksSamplesIdHandler,
  putV1ProductsSkuDownloadableLinksIdHandler,
  getV1ProductsSkuGroupPricesCustomerGroupIdTiersHandler,
  deleteV1ProductsSkuGroupPricesCustomerGroupIdTiersQtyHandler,
  postV1ProductsSkuGroupPricesCustomerGroupIdTiersQtyPricePriceHandler,
  putV1ProductsSkuLinksHandler,
  postV1ProductsSkuLinksHandler,
  getV1ProductsSkuLinksTypeHandler,
  deleteV1ProductsSkuLinksTypeLinkedProductSkuHandler,
  getV1ProductsSkuMediaHandler,
  postV1ProductsSkuMediaHandler,
  getV1ProductsSkuMediaEntryIdHandler,
  putV1ProductsSkuMediaEntryIdHandler,
  deleteV1ProductsSkuMediaEntryIdHandler,
  getV1ProductsSkuOptionsHandler,
  getV1ProductsSkuOptionsOptionIdHandler,
  deleteV1ProductsSkuOptionsOptionIdHandler,
  putV1ProductsSkuWebsitesHandler,
  postV1ProductsSkuWebsitesHandler,
  deleteV1ProductsSkuWebsitesWebsiteIdHandler,
  postV1RequisitionListsHandler,
  getV1ReturnsHandler,
  postV1ReturnsHandler,
  getV1ReturnsIdHandler,
  putV1ReturnsIdHandler,
  deleteV1ReturnsIdHandler,
  getV1ReturnsIdCommentsHandler,
  postV1ReturnsIdCommentsHandler,
  getV1ReturnsIdLabelsHandler,
  getV1ReturnsIdTrackingNumbersHandler,
  postV1ReturnsIdTrackingNumbersHandler,
  deleteV1ReturnsIdTrackingNumbersTrackIdHandler,
  getV1ReturnsAttributeMetadataHandler,
  getV1ReturnsAttributeMetadataCustomHandler,
  getV1ReturnsAttributeMetadataFormFormCodeHandler,
  getV1ReturnsAttributeMetadataAttributeCodeHandler,
  postV1RewardMineUseRewardHandler,
  postV1SalesRulesHandler,
  getV1SalesRulesSearchHandler,
  getV1SalesRulesRuleIdHandler,
  putV1SalesRulesRuleIdHandler,
  deleteV1SalesRulesRuleIdHandler,
  getV1SearchHandler,
  postV1SharedCatalogHandler,
  getV1SharedCatalogIndexHandler,
  putV1SharedCatalogIdHandler,
  postV1SharedCatalogIdAssignCategoriesHandler,
  postV1SharedCatalogIdAssignProductsHandler,
  getV1SharedCatalogIdCategoriesHandler,
  getV1SharedCatalogIdProductsHandler,
  postV1SharedCatalogIdUnassignCategoriesHandler,
  postV1SharedCatalogIdUnassignProductsHandler,
  getV1SharedCatalogSharedCatalogIdHandler,
  deleteV1SharedCatalogSharedCatalogIdHandler,
  postV1SharedCatalogSharedCatalogIdAssignCompaniesHandler,
  getV1SharedCatalogSharedCatalogIdCompaniesHandler,
  postV1SharedCatalogSharedCatalogIdUnassignCompaniesHandler,
  postV1ShipmentIndexHandler,
  postV1ShipmentTrackHandler,
  deleteV1ShipmentTrackIdHandler,
  getV1ShipmentIdHandler,
  getV1ShipmentIdCommentsHandler,
  postV1ShipmentIdCommentsHandler,
  postV1ShipmentIdEmailsHandler,
  getV1ShipmentIdLabelHandler,
  getV1ShipmentsHandler,
  getV1StockItemsLowStockIndexHandler,
  getV1StockItemsProductSkuHandler,
  getV1StockStatusesProductSkuHandler,
  getV1StoreStoreConfigsHandler,
  getV1StoreStoreGroupsHandler,
  getV1StoreStoreViewsHandler,
  getV1StoreWebsitesHandler,
  postV1TaxClassesHandler,
  getV1TaxClassesSearchHandler,
  putV1TaxClassesClassIdHandler,
  getV1TaxClassesTaxClassIdHandler,
  deleteV1TaxClassesTaxClassIdHandler,
  putV1TaxRatesHandler,
  postV1TaxRatesHandler,
  getV1TaxRatesSearchHandler,
  getV1TaxRatesRateIdHandler,
  deleteV1TaxRatesRateIdHandler,
  putV1TaxRulesHandler,
  postV1TaxRulesHandler,
  getV1TaxRulesSearchHandler,
  getV1TaxRulesRuleIdHandler,
  deleteV1TaxRulesRuleIdHandler,
  getV1TeamIndexHandler,
  postV1TeamCompanyIdHandler,
  getV1TeamTeamIdHandler,
  putV1TeamTeamIdHandler,
  deleteV1TeamTeamIdHandler,
  putV1TemandoRmaRmaIdShipmentsHandler,
  getV1TransactionsHandler,
  getV1TransactionsIdHandler,
  postV1WorldpayGuestCartsCartIdPaymentInformationHandler,
} from '../routes'

export const v1Handler = new Hono()
  .delete(
    '/V1/addresses/:addressId',
    deleteV1AddressesAddressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/amazon-billing-address/:amazonOrderReferenceId',
    putV1AmazonBillingAddressAmazonOrderReferenceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/amazon-shipping-address/:amazonOrderReferenceId',
    putV1AmazonShippingAddressAmazonOrderReferenceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/amazon/order-ref',
    deleteV1AmazonOrderRefHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/analytics/link',
    getV1AnalyticsLinkHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/attributeMetadata/customer',
    getV1AttributeMetadataCustomerHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/attributeMetadata/customer/attribute/:attributeCode',
    getV1AttributeMetadataCustomerAttributeAttributeCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/attributeMetadata/customer/custom',
    getV1AttributeMetadataCustomerCustomHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/attributeMetadata/customer/form/:formCode',
    getV1AttributeMetadataCustomerFormFormCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/attributeMetadata/customerAddress',
    getV1AttributeMetadataCustomerAddressHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/attributeMetadata/customerAddress/attribute/:attributeCode',
    getV1AttributeMetadataCustomerAddressAttributeAttributeCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/attributeMetadata/customerAddress/custom',
    getV1AttributeMetadataCustomerAddressCustomHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/attributeMetadata/customerAddress/form/:formCode',
    getV1AttributeMetadataCustomerAddressFormFormCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/bulk/:bulkUuid/detailed-status',
    getV1BulkBulkUuidDetailedStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/bulk/:bulkUuid/operation-status/:status',
    getV1BulkBulkUuidOperationStatusStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/bulk/:bulkUuid/status',
    getV1BulkBulkUuidStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/bundle-products/options/add',
    postV1BundleProductsOptionsAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/bundle-products/options/types',
    getV1BundleProductsOptionsTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/bundle-products/options/:optionId',
    putV1BundleProductsOptionsOptionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/bundle-products/:productSku/children',
    getV1BundleProductsProductSkuChildrenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/bundle-products/:sku/links/:id',
    putV1BundleProductsSkuLinksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/bundle-products/:sku/links/:optionId',
    postV1BundleProductsSkuLinksOptionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/bundle-products/:sku/options/all',
    getV1BundleProductsSkuOptionsAllHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/bundle-products/:sku/options/:optionId',
    getV1BundleProductsSkuOptionsOptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/bundle-products/:sku/options/:optionId',
    deleteV1BundleProductsSkuOptionsOptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/bundle-products/:sku/options/:optionId/children/:childSku',
    deleteV1BundleProductsSkuOptionsOptionIdChildrenChildSkuHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/',
    postV1CartsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/guest-carts/:cartId/checkGiftCard/:giftCardCode',
    getV1CartsGuestCartsCartIdCheckGiftCardGiftCardCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/guest-carts/:cartId/giftCards',
    postV1CartsGuestCartsCartIdGiftCardsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/carts/guest-carts/:cartId/giftCards/:giftCardCode',
    deleteV1CartsGuestCartsCartIdGiftCardsGiftCardCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/licence',
    getV1CartsLicenceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/mine',
    getV1CartsMineHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/carts/mine',
    putV1CartsMineHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/mine',
    postV1CartsMineHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/mine/balance/apply',
    postV1CartsMineBalanceApplyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/mine/balance/unapply',
    postV1CartsMineBalanceUnapplyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/mine/billing-address',
    getV1CartsMineBillingAddressHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/mine/billing-address',
    postV1CartsMineBillingAddressHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/mine/checkGiftCard/:giftCardCode',
    getV1CartsMineCheckGiftCardGiftCardCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/mine/checkout-fields',
    postV1CartsMineCheckoutFieldsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/carts/mine/collect-totals',
    putV1CartsMineCollectTotalsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/carts/mine/collection-point/search-request',
    putV1CartsMineCollectionPointSearchRequestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/carts/mine/collection-point/search-request',
    deleteV1CartsMineCollectionPointSearchRequestHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/mine/collection-point/search-result',
    getV1CartsMineCollectionPointSearchResultHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/mine/collection-point/select',
    postV1CartsMineCollectionPointSelectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/mine/coupons',
    getV1CartsMineCouponsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/carts/mine/coupons',
    deleteV1CartsMineCouponsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/carts/mine/coupons/:couponCode',
    putV1CartsMineCouponsCouponCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/mine/delivery-option',
    postV1CartsMineDeliveryOptionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/mine/estimate-shipping-methods',
    postV1CartsMineEstimateShippingMethodsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/mine/estimate-shipping-methods-by-address-id',
    postV1CartsMineEstimateShippingMethodsByAddressIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/mine/gift-message',
    getV1CartsMineGiftMessageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/mine/gift-message',
    postV1CartsMineGiftMessageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/mine/gift-message/:itemId',
    getV1CartsMineGiftMessageItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/mine/gift-message/:itemId',
    postV1CartsMineGiftMessageItemIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/mine/giftCards',
    postV1CartsMineGiftCardsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/carts/mine/giftCards/:giftCardCode',
    deleteV1CartsMineGiftCardsGiftCardCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/mine/items',
    getV1CartsMineItemsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/mine/items',
    postV1CartsMineItemsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/carts/mine/items/:itemId',
    putV1CartsMineItemsItemIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/carts/mine/items/:itemId',
    deleteV1CartsMineItemsItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/carts/mine/order',
    putV1CartsMineOrderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/mine/payment-information',
    getV1CartsMinePaymentInformationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/mine/payment-information',
    postV1CartsMinePaymentInformationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/mine/payment-methods',
    getV1CartsMinePaymentMethodsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/mine/selected-payment-method',
    getV1CartsMineSelectedPaymentMethodHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/carts/mine/selected-payment-method',
    putV1CartsMineSelectedPaymentMethodHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/mine/set-payment-information',
    postV1CartsMineSetPaymentInformationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/mine/shipping-information',
    postV1CartsMineShippingInformationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/mine/shipping-methods',
    getV1CartsMineShippingMethodsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/mine/totals',
    getV1CartsMineTotalsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/mine/totals-information',
    postV1CartsMineTotalsInformationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/search',
    getV1CartsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/:cartId',
    getV1CartsCartIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/carts/:cartId',
    putV1CartsCartIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/:cartId/billing-address',
    getV1CartsCartIdBillingAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/:cartId/billing-address',
    postV1CartsCartIdBillingAddressHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/:cartId/coupons',
    getV1CartsCartIdCouponsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/carts/:cartId/coupons',
    deleteV1CartsCartIdCouponsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/carts/:cartId/coupons/:couponCode',
    putV1CartsCartIdCouponsCouponCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/:cartId/estimate-shipping-methods',
    postV1CartsCartIdEstimateShippingMethodsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/:cartId/estimate-shipping-methods-by-address-id',
    postV1CartsCartIdEstimateShippingMethodsByAddressIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/:cartId/gift-message',
    getV1CartsCartIdGiftMessageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/:cartId/gift-message',
    postV1CartsCartIdGiftMessageHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/:cartId/gift-message/:itemId',
    getV1CartsCartIdGiftMessageItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/:cartId/gift-message/:itemId',
    postV1CartsCartIdGiftMessageItemIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/carts/:cartId/giftCards',
    putV1CartsCartIdGiftCardsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/carts/:cartId/giftCards/:giftCardCode',
    deleteV1CartsCartIdGiftCardsGiftCardCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/:cartId/items',
    getV1CartsCartIdItemsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/carts/:cartId/items/:itemId',
    putV1CartsCartIdItemsItemIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/carts/:cartId/items/:itemId',
    deleteV1CartsCartIdItemsItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/carts/:cartId/order',
    putV1CartsCartIdOrderHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/:cartId/payment-methods',
    getV1CartsCartIdPaymentMethodsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/:cartId/selected-payment-method',
    getV1CartsCartIdSelectedPaymentMethodHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/carts/:cartId/selected-payment-method',
    putV1CartsCartIdSelectedPaymentMethodHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/:cartId/shipping-information',
    postV1CartsCartIdShippingInformationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/:cartId/shipping-methods',
    getV1CartsCartIdShippingMethodsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/:cartId/totals',
    getV1CartsCartIdTotalsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/:cartId/totals-information',
    postV1CartsCartIdTotalsInformationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/carts/:quoteId/giftCards',
    getV1CartsQuoteIdGiftCardsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/carts/:quoteId/items',
    postV1CartsQuoteIdItemsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/categories',
    getV1CategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/categories',
    postV1CategoriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/categories/attributes',
    getV1CategoriesAttributesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/categories/attributes/:attributeCode',
    getV1CategoriesAttributesAttributeCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/categories/attributes/:attributeCode/options',
    getV1CategoriesAttributesAttributeCodeOptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/categories/list',
    getV1CategoriesListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/categories/:categoryId',
    getV1CategoriesCategoryIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/categories/:categoryId',
    deleteV1CategoriesCategoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/categories/:categoryId/move',
    putV1CategoriesCategoryIdMoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/categories/:categoryId/products',
    getV1CategoriesCategoryIdProductsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/categories/:categoryId/products',
    putV1CategoriesCategoryIdProductsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/categories/:categoryId/products',
    postV1CategoriesCategoryIdProductsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/categories/:categoryId/products/:sku',
    deleteV1CategoriesCategoryIdProductsSkuHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/categories/:id',
    putV1CategoriesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/cmsBlock',
    postV1CmsBlockHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/cmsBlock/search',
    getV1CmsBlockSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/cmsBlock/:blockId',
    getV1CmsBlockBlockIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/cmsBlock/:blockId',
    deleteV1CmsBlockBlockIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/cmsBlock/:id',
    putV1CmsBlockIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/cmsPage',
    postV1CmsPageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/cmsPage/search',
    getV1CmsPageSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/cmsPage/:id',
    putV1CmsPageIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/cmsPage/:pageId',
    getV1CmsPagePageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/cmsPage/:pageId',
    deleteV1CmsPagePageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/company/',
    getV1CompanyIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/company/',
    postV1CompanyIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/company/assignRoles',
    putV1CompanyAssignRolesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/company/role/',
    getV1CompanyRoleIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/company/role/',
    postV1CompanyRoleIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/company/role/:id',
    putV1CompanyRoleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/company/role/:roleId',
    getV1CompanyRoleRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/company/role/:roleId',
    deleteV1CompanyRoleRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/company/role/:roleId/users',
    getV1CompanyRoleRoleIdUsersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/company/:companyId',
    getV1CompanyCompanyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/company/:companyId',
    putV1CompanyCompanyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/company/:companyId',
    deleteV1CompanyCompanyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/companyCredits/',
    getV1CompanyCreditsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/companyCredits/company/:companyId',
    getV1CompanyCreditsCompanyCompanyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/companyCredits/history',
    getV1CompanyCreditsHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/companyCredits/history/:historyId',
    putV1CompanyCreditsHistoryHistoryIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/companyCredits/:creditId',
    getV1CompanyCreditsCreditIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/companyCredits/:creditId/decreaseBalance',
    postV1CompanyCreditsCreditIdDecreaseBalanceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/companyCredits/:creditId/increaseBalance',
    postV1CompanyCreditsCreditIdIncreaseBalanceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/companyCredits/:id',
    putV1CompanyCreditsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/configurable-products/variation',
    putV1ConfigurableProductsVariationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/configurable-products/:sku/child',
    postV1ConfigurableProductsSkuChildHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/configurable-products/:sku/children',
    getV1ConfigurableProductsSkuChildrenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/configurable-products/:sku/children/:childSku',
    deleteV1ConfigurableProductsSkuChildrenChildSkuHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/configurable-products/:sku/options',
    postV1ConfigurableProductsSkuOptionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/configurable-products/:sku/options/all',
    getV1ConfigurableProductsSkuOptionsAllHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/configurable-products/:sku/options/:id',
    getV1ConfigurableProductsSkuOptionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/configurable-products/:sku/options/:id',
    putV1ConfigurableProductsSkuOptionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/configurable-products/:sku/options/:id',
    deleteV1ConfigurableProductsSkuOptionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/coupons',
    postV1CouponsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/coupons/deleteByCodes',
    postV1CouponsDeleteByCodesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/coupons/deleteByIds',
    postV1CouponsDeleteByIdsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/coupons/generate',
    postV1CouponsGenerateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/coupons/search',
    getV1CouponsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/coupons/:couponId',
    getV1CouponsCouponIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/coupons/:couponId',
    putV1CouponsCouponIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/coupons/:couponId',
    deleteV1CouponsCouponIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/creditmemo',
    postV1CreditmemoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/creditmemo/refund',
    postV1CreditmemoRefundHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/creditmemo/:id',
    getV1CreditmemoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/creditmemo/:id',
    putV1CreditmemoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/creditmemo/:id/comments',
    getV1CreditmemoIdCommentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/creditmemo/:id/comments',
    postV1CreditmemoIdCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/creditmemo/:id/emails',
    postV1CreditmemoIdEmailsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/creditmemos',
    getV1CreditmemosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/customerGroups',
    postV1CustomerGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/customerGroups/default',
    getV1CustomerGroupsDefaultHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/customerGroups/default/:id',
    putV1CustomerGroupsDefaultIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/customerGroups/default/:storeId',
    getV1CustomerGroupsDefaultStoreIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/customerGroups/search',
    getV1CustomerGroupsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/customerGroups/:id',
    getV1CustomerGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/customerGroups/:id',
    putV1CustomerGroupsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/customerGroups/:id',
    deleteV1CustomerGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/customerGroups/:id/permissions',
    getV1CustomerGroupsIdPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/customers',
    postV1CustomersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/customers/addresses/:addressId',
    getV1CustomersAddressesAddressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/customers/confirm',
    postV1CustomersConfirmHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/customers/isEmailAvailable',
    postV1CustomersIsEmailAvailableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/customers/me',
    getV1CustomersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/customers/me',
    putV1CustomersMeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/customers/me/activate',
    putV1CustomersMeActivateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/customers/me/billingAddress',
    getV1CustomersMeBillingAddressHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/customers/me/password',
    putV1CustomersMePasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/customers/me/shippingAddress',
    getV1CustomersMeShippingAddressHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/customers/password',
    putV1CustomersPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/customers/resetPassword',
    postV1CustomersResetPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/customers/search',
    getV1CustomersSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/customers/validate',
    putV1CustomersValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/customers/:customerId',
    getV1CustomersCustomerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/customers/:customerId',
    putV1CustomersCustomerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/customers/:customerId',
    deleteV1CustomersCustomerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/customers/:customerId/billingAddress',
    getV1CustomersCustomerIdBillingAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/customers/:customerId/carts',
    postV1CustomersCustomerIdCartsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/customers/:customerId/confirm',
    getV1CustomersCustomerIdConfirmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/customers/:customerId/password/resetLinkToken/:resetPasswordLinkToken',
    getV1CustomersCustomerIdPasswordResetLinkTokenResetPasswordLinkTokenHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/V1/customers/:customerId/permissions/readonly',
    getV1CustomersCustomerIdPermissionsReadonlyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/customers/:customerId/shippingAddress',
    getV1CustomersCustomerIdShippingAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/customers/:email/activate',
    putV1CustomersEmailActivateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/directory/countries',
    getV1DirectoryCountriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/directory/countries/:countryId',
    getV1DirectoryCountriesCountryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/directory/currency',
    getV1DirectoryCurrencyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/eav/attribute-sets',
    postV1EavAttributeSetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/eav/attribute-sets/list',
    getV1EavAttributeSetsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/eav/attribute-sets/:attributeSetId',
    getV1EavAttributeSetsAttributeSetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/eav/attribute-sets/:attributeSetId',
    putV1EavAttributeSetsAttributeSetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/eav/attribute-sets/:attributeSetId',
    deleteV1EavAttributeSetsAttributeSetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/gift-wrappings',
    getV1GiftWrappingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/gift-wrappings',
    postV1GiftWrappingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/gift-wrappings/:id',
    getV1GiftWrappingsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/gift-wrappings/:id',
    deleteV1GiftWrappingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/gift-wrappings/:wrappingId',
    putV1GiftWrappingsWrappingIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/giftregistry/mine/estimate-shipping-methods',
    postV1GiftregistryMineEstimateShippingMethodsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/guest-carts',
    postV1GuestCartsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/guest-carts/:cartId',
    getV1GuestCartsCartIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/guest-carts/:cartId',
    putV1GuestCartsCartIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/guest-carts/:cartId/billing-address',
    getV1GuestCartsCartIdBillingAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/guest-carts/:cartId/billing-address',
    postV1GuestCartsCartIdBillingAddressHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/guest-carts/:cartId/checkout-fields',
    postV1GuestCartsCartIdCheckoutFieldsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/guest-carts/:cartId/collect-totals',
    putV1GuestCartsCartIdCollectTotalsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/guest-carts/:cartId/collection-point/search-request',
    putV1GuestCartsCartIdCollectionPointSearchRequestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/guest-carts/:cartId/collection-point/search-request',
    deleteV1GuestCartsCartIdCollectionPointSearchRequestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/guest-carts/:cartId/collection-point/search-result',
    getV1GuestCartsCartIdCollectionPointSearchResultHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/guest-carts/:cartId/collection-point/select',
    postV1GuestCartsCartIdCollectionPointSelectHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/guest-carts/:cartId/coupons',
    getV1GuestCartsCartIdCouponsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/guest-carts/:cartId/coupons',
    deleteV1GuestCartsCartIdCouponsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/guest-carts/:cartId/coupons/:couponCode',
    putV1GuestCartsCartIdCouponsCouponCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/guest-carts/:cartId/delivery-option',
    postV1GuestCartsCartIdDeliveryOptionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/guest-carts/:cartId/estimate-shipping-methods',
    postV1GuestCartsCartIdEstimateShippingMethodsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/guest-carts/:cartId/gift-message',
    getV1GuestCartsCartIdGiftMessageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/guest-carts/:cartId/gift-message',
    postV1GuestCartsCartIdGiftMessageHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/guest-carts/:cartId/gift-message/:itemId',
    getV1GuestCartsCartIdGiftMessageItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/guest-carts/:cartId/gift-message/:itemId',
    postV1GuestCartsCartIdGiftMessageItemIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/guest-carts/:cartId/items',
    getV1GuestCartsCartIdItemsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/guest-carts/:cartId/items',
    postV1GuestCartsCartIdItemsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/guest-carts/:cartId/items/:itemId',
    putV1GuestCartsCartIdItemsItemIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/guest-carts/:cartId/items/:itemId',
    deleteV1GuestCartsCartIdItemsItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/guest-carts/:cartId/order',
    putV1GuestCartsCartIdOrderHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/guest-carts/:cartId/payment-information',
    getV1GuestCartsCartIdPaymentInformationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/guest-carts/:cartId/payment-information',
    postV1GuestCartsCartIdPaymentInformationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/guest-carts/:cartId/payment-methods',
    getV1GuestCartsCartIdPaymentMethodsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/guest-carts/:cartId/selected-payment-method',
    getV1GuestCartsCartIdSelectedPaymentMethodHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/guest-carts/:cartId/selected-payment-method',
    putV1GuestCartsCartIdSelectedPaymentMethodHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/guest-carts/:cartId/set-payment-information',
    postV1GuestCartsCartIdSetPaymentInformationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/guest-carts/:cartId/shipping-information',
    postV1GuestCartsCartIdShippingInformationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/guest-carts/:cartId/shipping-methods',
    getV1GuestCartsCartIdShippingMethodsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/guest-carts/:cartId/totals',
    getV1GuestCartsCartIdTotalsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/guest-carts/:cartId/totals-information',
    postV1GuestCartsCartIdTotalsInformationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/guest-giftregistry/:cartId/estimate-shipping-methods',
    postV1GuestGiftregistryCartIdEstimateShippingMethodsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/hierarchy/move/:id',
    putV1HierarchyMoveIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/hierarchy/:id',
    getV1HierarchyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/integration/admin/token',
    postV1IntegrationAdminTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/integration/customer/token',
    postV1IntegrationCustomerTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/invoice/:invoiceId/refund',
    postV1InvoiceInvoiceIdRefundHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/invoices',
    getV1InvoicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/invoices/',
    postV1InvoicesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/invoices/comments',
    postV1InvoicesCommentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/invoices/:id',
    getV1InvoicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/invoices/:id/capture',
    postV1InvoicesIdCaptureHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/invoices/:id/comments',
    getV1InvoicesIdCommentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/invoices/:id/emails',
    postV1InvoicesIdEmailsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/invoices/:id/void',
    postV1InvoicesIdVoidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/modules',
    getV1ModulesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/negotiable-carts/:cartId/billing-address',
    getV1NegotiableCartsCartIdBillingAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/negotiable-carts/:cartId/billing-address',
    postV1NegotiableCartsCartIdBillingAddressHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/negotiable-carts/:cartId/coupons',
    deleteV1NegotiableCartsCartIdCouponsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/negotiable-carts/:cartId/coupons/:couponCode',
    putV1NegotiableCartsCartIdCouponsCouponCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/negotiable-carts/:cartId/estimate-shipping-methods',
    postV1NegotiableCartsCartIdEstimateShippingMethodsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/negotiable-carts/:cartId/estimate-shipping-methods-by-address-id',
    postV1NegotiableCartsCartIdEstimateShippingMethodsByAddressIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/V1/negotiable-carts/:cartId/giftCards',
    postV1NegotiableCartsCartIdGiftCardsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/negotiable-carts/:cartId/giftCards/:giftCardCode',
    deleteV1NegotiableCartsCartIdGiftCardsGiftCardCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/negotiable-carts/:cartId/payment-information',
    getV1NegotiableCartsCartIdPaymentInformationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/negotiable-carts/:cartId/payment-information',
    postV1NegotiableCartsCartIdPaymentInformationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/negotiable-carts/:cartId/set-payment-information',
    postV1NegotiableCartsCartIdSetPaymentInformationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/negotiable-carts/:cartId/shipping-information',
    postV1NegotiableCartsCartIdShippingInformationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/negotiable-carts/:cartId/totals',
    getV1NegotiableCartsCartIdTotalsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/negotiableQuote/attachmentContent',
    getV1NegotiableQuoteAttachmentContentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/negotiableQuote/decline',
    postV1NegotiableQuoteDeclineHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/negotiableQuote/pricesUpdated',
    postV1NegotiableQuotePricesUpdatedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/negotiableQuote/request',
    postV1NegotiableQuoteRequestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/negotiableQuote/submitToCustomer',
    postV1NegotiableQuoteSubmitToCustomerHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/negotiableQuote/:quoteId',
    putV1NegotiableQuoteQuoteIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/negotiableQuote/:quoteId/comments',
    getV1NegotiableQuoteQuoteIdCommentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/negotiableQuote/:quoteId/shippingMethod',
    putV1NegotiableQuoteQuoteIdShippingMethodHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/order/:orderId/invoice',
    postV1OrderOrderIdInvoiceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/order/:orderId/refund',
    postV1OrderOrderIdRefundHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/order/:orderId/ship',
    postV1OrderOrderIdShipHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/orders',
    getV1OrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/orders/',
    postV1OrdersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/orders/create',
    putV1OrdersCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/orders/items',
    getV1OrdersItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/orders/items/:id',
    getV1OrdersItemsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/orders/:id',
    getV1OrdersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/orders/:id/cancel',
    postV1OrdersIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/orders/:id/comments',
    getV1OrdersIdCommentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/orders/:id/comments',
    postV1OrdersIdCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/orders/:id/emails',
    postV1OrdersIdEmailsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/orders/:id/hold',
    postV1OrdersIdHoldHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/orders/:id/statuses',
    getV1OrdersIdStatusesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/orders/:id/unhold',
    postV1OrdersIdUnholdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/orders/:parent_id',
    putV1OrdersParentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products',
    getV1ProductsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products',
    postV1ProductsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products-render-info',
    getV1ProductsRenderInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/attribute-sets',
    postV1ProductsAttributeSetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/attribute-sets/attributes',
    postV1ProductsAttributeSetsAttributesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/attribute-sets/groups',
    postV1ProductsAttributeSetsGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products/attribute-sets/groups/list',
    getV1ProductsAttributeSetsGroupsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/products/attribute-sets/groups/:groupId',
    deleteV1ProductsAttributeSetsGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products/attribute-sets/sets/list',
    getV1ProductsAttributeSetsSetsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products/attribute-sets/:attributeSetId',
    getV1ProductsAttributeSetsAttributeSetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/products/attribute-sets/:attributeSetId',
    putV1ProductsAttributeSetsAttributeSetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/products/attribute-sets/:attributeSetId',
    deleteV1ProductsAttributeSetsAttributeSetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products/attribute-sets/:attributeSetId/attributes',
    getV1ProductsAttributeSetsAttributeSetIdAttributesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/products/attribute-sets/:attributeSetId/attributes/:attributeCode',
    deleteV1ProductsAttributeSetsAttributeSetIdAttributesAttributeCodeHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/V1/products/attribute-sets/:attributeSetId/groups',
    putV1ProductsAttributeSetsAttributeSetIdGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products/attributes',
    getV1ProductsAttributesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/attributes',
    postV1ProductsAttributesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products/attributes/types',
    getV1ProductsAttributesTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products/attributes/:attributeCode',
    getV1ProductsAttributesAttributeCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/products/attributes/:attributeCode',
    putV1ProductsAttributesAttributeCodeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/products/attributes/:attributeCode',
    deleteV1ProductsAttributesAttributeCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products/attributes/:attributeCode/options',
    getV1ProductsAttributesAttributeCodeOptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/attributes/:attributeCode/options',
    postV1ProductsAttributesAttributeCodeOptionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/products/attributes/:attributeCode/options/:optionId',
    deleteV1ProductsAttributesAttributeCodeOptionsOptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/base-prices',
    postV1ProductsBasePricesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/base-prices-information',
    postV1ProductsBasePricesInformationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/cost',
    postV1ProductsCostHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/cost-delete',
    postV1ProductsCostDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/cost-information',
    postV1ProductsCostInformationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/products/downloadable-links/samples/:id',
    deleteV1ProductsDownloadableLinksSamplesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/products/downloadable-links/:id',
    deleteV1ProductsDownloadableLinksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products/links/types',
    getV1ProductsLinksTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products/links/:type/attributes',
    getV1ProductsLinksTypeAttributesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products/media/types/:attributeSetName',
    getV1ProductsMediaTypesAttributeSetNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/options',
    postV1ProductsOptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products/options/types',
    getV1ProductsOptionsTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/products/options/:optionId',
    putV1ProductsOptionsOptionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/special-price',
    postV1ProductsSpecialPriceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/special-price-delete',
    postV1ProductsSpecialPriceDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/special-price-information',
    postV1ProductsSpecialPriceInformationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/products/tier-prices',
    putV1ProductsTierPricesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/tier-prices',
    postV1ProductsTierPricesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/tier-prices-delete',
    postV1ProductsTierPricesDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/tier-prices-information',
    postV1ProductsTierPricesInformationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products/types',
    getV1ProductsTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/products/:productSku/stockItems/:itemId',
    putV1ProductsProductSkuStockItemsItemIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products/:sku',
    getV1ProductsSkuHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/products/:sku',
    putV1ProductsSkuHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/products/:sku',
    deleteV1ProductsSkuHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products/:sku/downloadable-links',
    getV1ProductsSkuDownloadableLinksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/:sku/downloadable-links',
    postV1ProductsSkuDownloadableLinksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products/:sku/downloadable-links/samples',
    getV1ProductsSkuDownloadableLinksSamplesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/:sku/downloadable-links/samples',
    postV1ProductsSkuDownloadableLinksSamplesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/products/:sku/downloadable-links/samples/:id',
    putV1ProductsSkuDownloadableLinksSamplesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/products/:sku/downloadable-links/:id',
    putV1ProductsSkuDownloadableLinksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products/:sku/group-prices/:customerGroupId/tiers',
    getV1ProductsSkuGroupPricesCustomerGroupIdTiersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/products/:sku/group-prices/:customerGroupId/tiers/:qty',
    deleteV1ProductsSkuGroupPricesCustomerGroupIdTiersQtyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/:sku/group-prices/:customerGroupId/tiers/:qty/price/:price',
    postV1ProductsSkuGroupPricesCustomerGroupIdTiersQtyPricePriceHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/V1/products/:sku/links',
    putV1ProductsSkuLinksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/:sku/links',
    postV1ProductsSkuLinksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products/:sku/links/:type',
    getV1ProductsSkuLinksTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/products/:sku/links/:type/:linkedProductSku',
    deleteV1ProductsSkuLinksTypeLinkedProductSkuHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products/:sku/media',
    getV1ProductsSkuMediaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/:sku/media',
    postV1ProductsSkuMediaHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products/:sku/media/:entryId',
    getV1ProductsSkuMediaEntryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/products/:sku/media/:entryId',
    putV1ProductsSkuMediaEntryIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/products/:sku/media/:entryId',
    deleteV1ProductsSkuMediaEntryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products/:sku/options',
    getV1ProductsSkuOptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/products/:sku/options/:optionId',
    getV1ProductsSkuOptionsOptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/products/:sku/options/:optionId',
    deleteV1ProductsSkuOptionsOptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/products/:sku/websites',
    putV1ProductsSkuWebsitesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/products/:sku/websites',
    postV1ProductsSkuWebsitesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/products/:sku/websites/:websiteId',
    deleteV1ProductsSkuWebsitesWebsiteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/requisition_lists',
    postV1RequisitionListsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/returns',
    getV1ReturnsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/returns',
    postV1ReturnsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/returns/:id',
    getV1ReturnsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/returns/:id',
    putV1ReturnsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/returns/:id',
    deleteV1ReturnsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/returns/:id/comments',
    getV1ReturnsIdCommentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/returns/:id/comments',
    postV1ReturnsIdCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/returns/:id/labels',
    getV1ReturnsIdLabelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/returns/:id/tracking-numbers',
    getV1ReturnsIdTrackingNumbersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/returns/:id/tracking-numbers',
    postV1ReturnsIdTrackingNumbersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/returns/:id/tracking-numbers/:trackId',
    deleteV1ReturnsIdTrackingNumbersTrackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/returnsAttributeMetadata',
    getV1ReturnsAttributeMetadataHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/returnsAttributeMetadata/custom',
    getV1ReturnsAttributeMetadataCustomHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/returnsAttributeMetadata/form/:formCode',
    getV1ReturnsAttributeMetadataFormFormCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/returnsAttributeMetadata/:attributeCode',
    getV1ReturnsAttributeMetadataAttributeCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/reward/mine/use-reward',
    postV1RewardMineUseRewardHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/salesRules',
    postV1SalesRulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/salesRules/search',
    getV1SalesRulesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/salesRules/:ruleId',
    getV1SalesRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/salesRules/:ruleId',
    putV1SalesRulesRuleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/salesRules/:ruleId',
    deleteV1SalesRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/search',
    getV1SearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/sharedCatalog',
    postV1SharedCatalogHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/sharedCatalog/',
    getV1SharedCatalogIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/sharedCatalog/:id',
    putV1SharedCatalogIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/sharedCatalog/:id/assignCategories',
    postV1SharedCatalogIdAssignCategoriesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/sharedCatalog/:id/assignProducts',
    postV1SharedCatalogIdAssignProductsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/sharedCatalog/:id/categories',
    getV1SharedCatalogIdCategoriesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/sharedCatalog/:id/products',
    getV1SharedCatalogIdProductsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/sharedCatalog/:id/unassignCategories',
    postV1SharedCatalogIdUnassignCategoriesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/sharedCatalog/:id/unassignProducts',
    postV1SharedCatalogIdUnassignProductsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/sharedCatalog/:sharedCatalogId',
    getV1SharedCatalogSharedCatalogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/sharedCatalog/:sharedCatalogId',
    deleteV1SharedCatalogSharedCatalogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/sharedCatalog/:sharedCatalogId/assignCompanies',
    postV1SharedCatalogSharedCatalogIdAssignCompaniesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/sharedCatalog/:sharedCatalogId/companies',
    getV1SharedCatalogSharedCatalogIdCompaniesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/sharedCatalog/:sharedCatalogId/unassignCompanies',
    postV1SharedCatalogSharedCatalogIdUnassignCompaniesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/shipment/',
    postV1ShipmentIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/shipment/track',
    postV1ShipmentTrackHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/shipment/track/:id',
    deleteV1ShipmentTrackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/shipment/:id',
    getV1ShipmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/shipment/:id/comments',
    getV1ShipmentIdCommentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/shipment/:id/comments',
    postV1ShipmentIdCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/shipment/:id/emails',
    postV1ShipmentIdEmailsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/shipment/:id/label',
    getV1ShipmentIdLabelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/shipments',
    getV1ShipmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/stockItems/lowStock/',
    getV1StockItemsLowStockIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/stockItems/:productSku',
    getV1StockItemsProductSkuHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/stockStatuses/:productSku',
    getV1StockStatusesProductSkuHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/store/storeConfigs',
    getV1StoreStoreConfigsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/store/storeGroups',
    getV1StoreStoreGroupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/store/storeViews',
    getV1StoreStoreViewsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/store/websites',
    getV1StoreWebsitesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/taxClasses',
    postV1TaxClassesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/taxClasses/search',
    getV1TaxClassesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/taxClasses/:classId',
    putV1TaxClassesClassIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/taxClasses/:taxClassId',
    getV1TaxClassesTaxClassIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/taxClasses/:taxClassId',
    deleteV1TaxClassesTaxClassIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/taxRates',
    putV1TaxRatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/taxRates',
    postV1TaxRatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/taxRates/search',
    getV1TaxRatesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/taxRates/:rateId',
    getV1TaxRatesRateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/taxRates/:rateId',
    deleteV1TaxRatesRateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/taxRules',
    putV1TaxRulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/taxRules',
    postV1TaxRulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/taxRules/search',
    getV1TaxRulesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/taxRules/:ruleId',
    getV1TaxRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/taxRules/:ruleId',
    deleteV1TaxRulesRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/team/',
    getV1TeamIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/team/:companyId',
    postV1TeamCompanyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/team/:teamId',
    getV1TeamTeamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/team/:teamId',
    putV1TeamTeamIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/V1/team/:teamId',
    deleteV1TeamTeamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/V1/temando/rma/:rmaId/shipments',
    putV1TemandoRmaRmaIdShipmentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/transactions',
    getV1TransactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/V1/transactions/:id',
    getV1TransactionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/V1/worldpay-guest-carts/:cartId/payment-information',
    postV1WorldpayGuestCartsCartIdPaymentInformationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
