import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnalyticsDataLinkInterfaceSchema,
  AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema,
  AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema,
  BundleDataLinkInterfaceSchema,
  BundleDataOptionInterfaceSchema,
  BundleDataOptionTypeInterfaceSchema,
  CatalogDataBasePriceInterfaceSchema,
  CatalogDataCategoryAttributeInterfaceSchema,
  CatalogDataCategoryAttributeSearchResultsInterfaceSchema,
  CatalogDataCategoryInterfaceSchema,
  CatalogDataCategoryProductLinkInterfaceSchema,
  CatalogDataCategorySearchResultsInterfaceSchema,
  CatalogDataCategoryTreeInterfaceSchema,
  CatalogDataCostInterfaceSchema,
  CatalogDataPriceUpdateResultInterfaceSchema,
  CatalogDataProductAttributeInterfaceSchema,
  CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
  CatalogDataProductAttributeSearchResultsInterfaceSchema,
  CatalogDataProductAttributeTypeInterfaceSchema,
  CatalogDataProductCustomOptionInterfaceSchema,
  CatalogDataProductCustomOptionTypeInterfaceSchema,
  CatalogDataProductInterfaceSchema,
  CatalogDataProductLinkAttributeInterfaceSchema,
  CatalogDataProductLinkInterfaceSchema,
  CatalogDataProductLinkTypeInterfaceSchema,
  CatalogDataProductRenderSearchResultsInterfaceSchema,
  CatalogDataProductSearchResultsInterfaceSchema,
  CatalogDataProductTierPriceInterfaceSchema,
  CatalogDataProductTypeInterfaceSchema,
  CatalogDataProductWebsiteLinkInterfaceSchema,
  CatalogDataSpecialPriceInterfaceSchema,
  CatalogDataTierPriceInterfaceSchema,
  CatalogInventoryDataStockItemCollectionInterfaceSchema,
  CatalogInventoryDataStockItemInterfaceSchema,
  CatalogInventoryDataStockStatusInterfaceSchema,
  CheckoutAgreementsDataAgreementInterfaceSchema,
  CheckoutDataPaymentDetailsInterfaceSchema,
  CheckoutDataShippingInformationInterfaceSchema,
  CheckoutDataTotalsInformationInterfaceSchema,
  CmsDataBlockInterfaceSchema,
  CmsDataBlockSearchResultsInterfaceSchema,
  CmsDataPageInterfaceSchema,
  CmsDataPageSearchResultsInterfaceSchema,
  CompanyCreditDataCreditBalanceOptionsInterfaceSchema,
  CompanyCreditDataCreditLimitInterfaceSchema,
  CompanyCreditDataCreditLimitSearchResultsInterfaceSchema,
  CompanyCreditDataHistorySearchResultsInterfaceSchema,
  CompanyDataCompanyInterfaceSchema,
  CompanyDataCompanySearchResultsInterfaceSchema,
  CompanyDataHierarchyInterfaceSchema,
  CompanyDataRoleInterfaceSchema,
  CompanyDataRoleSearchResultsInterfaceSchema,
  CompanyDataTeamInterfaceSchema,
  CompanyDataTeamSearchResultsInterfaceSchema,
  ConfigurableProductDataOptionInterfaceSchema,
  CustomerDataAddressInterfaceSchema,
  CustomerDataAttributeMetadataInterfaceSchema,
  CustomerDataCustomerInterfaceSchema,
  CustomerDataCustomerSearchResultsInterfaceSchema,
  CustomerDataGroupInterfaceSchema,
  CustomerDataGroupSearchResultsInterfaceSchema,
  CustomerDataValidationResultsInterfaceSchema,
  DirectoryDataCountryInformationInterfaceSchema,
  DirectoryDataCurrencyInformationInterfaceSchema,
  DownloadableDataLinkInterfaceSchema,
  DownloadableDataSampleInterfaceSchema,
  EavDataAttributeGroupInterfaceSchema,
  EavDataAttributeGroupSearchResultsInterfaceSchema,
  EavDataAttributeOptionInterfaceSchema,
  EavDataAttributeSetInterfaceSchema,
  EavDataAttributeSetSearchResultsInterfaceSchema,
  FrameworkAttributeInterfaceSchema,
  FrameworkMetadataObjectInterfaceSchema,
  FrameworkSearchSearchResultInterfaceSchema,
  GiftCardAccountDataGiftCardAccountInterfaceSchema,
  GiftMessageDataMessageInterfaceSchema,
  GiftWrappingDataWrappingInterfaceSchema,
  GiftWrappingDataWrappingSearchResultsInterfaceSchema,
  NegotiableQuoteDataAttachmentContentInterfaceSchema,
  NegotiableQuoteDataCommentInterfaceSchema,
  QuoteDataAddressInterfaceSchema,
  QuoteDataCartInterfaceSchema,
  QuoteDataCartItemInterfaceSchema,
  QuoteDataCartSearchResultsInterfaceSchema,
  QuoteDataPaymentInterfaceSchema,
  QuoteDataPaymentMethodInterfaceSchema,
  QuoteDataShippingMethodInterfaceSchema,
  QuoteDataTotalsAdditionalDataInterfaceSchema,
  QuoteDataTotalsInterfaceSchema,
  RequisitionListDataRequisitionListInterfaceSchema,
  RmaDataCommentInterfaceSchema,
  RmaDataCommentSearchResultInterfaceSchema,
  RmaDataRmaInterfaceSchema,
  RmaDataRmaSearchResultInterfaceSchema,
  RmaDataTrackInterfaceSchema,
  RmaDataTrackSearchResultInterfaceSchema,
  SalesDataCreditmemoCommentCreationInterfaceSchema,
  SalesDataCreditmemoCommentInterfaceSchema,
  SalesDataCreditmemoCommentSearchResultInterfaceSchema,
  SalesDataCreditmemoCreationArgumentsInterfaceSchema,
  SalesDataCreditmemoInterfaceSchema,
  SalesDataCreditmemoItemCreationInterfaceSchema,
  SalesDataCreditmemoSearchResultInterfaceSchema,
  SalesDataInvoiceCommentCreationInterfaceSchema,
  SalesDataInvoiceCommentInterfaceSchema,
  SalesDataInvoiceCommentSearchResultInterfaceSchema,
  SalesDataInvoiceCreationArgumentsInterfaceSchema,
  SalesDataInvoiceInterfaceSchema,
  SalesDataInvoiceItemCreationInterfaceSchema,
  SalesDataInvoiceSearchResultInterfaceSchema,
  SalesDataOrderAddressInterfaceSchema,
  SalesDataOrderInterfaceSchema,
  SalesDataOrderItemInterfaceSchema,
  SalesDataOrderItemSearchResultInterfaceSchema,
  SalesDataOrderSearchResultInterfaceSchema,
  SalesDataOrderStatusHistoryInterfaceSchema,
  SalesDataOrderStatusHistorySearchResultInterfaceSchema,
  SalesDataShipmentCommentCreationInterfaceSchema,
  SalesDataShipmentCommentInterfaceSchema,
  SalesDataShipmentCommentSearchResultInterfaceSchema,
  SalesDataShipmentCreationArgumentsInterfaceSchema,
  SalesDataShipmentInterfaceSchema,
  SalesDataShipmentItemCreationInterfaceSchema,
  SalesDataShipmentPackageCreationInterfaceSchema,
  SalesDataShipmentSearchResultInterfaceSchema,
  SalesDataShipmentTrackCreationInterfaceSchema,
  SalesDataShipmentTrackInterfaceSchema,
  SalesDataTransactionInterfaceSchema,
  SalesDataTransactionSearchResultInterfaceSchema,
  SalesRuleDataCouponGenerationSpecInterfaceSchema,
  SalesRuleDataCouponInterfaceSchema,
  SalesRuleDataCouponMassDeleteResultInterfaceSchema,
  SalesRuleDataCouponSearchResultInterfaceSchema,
  SalesRuleDataRuleInterfaceSchema,
  SalesRuleDataRuleSearchResultInterfaceSchema,
  SharedCatalogDataSearchResultsInterfaceSchema,
  SharedCatalogDataSharedCatalogInterfaceSchema,
  StoreDataGroupInterfaceSchema,
  StoreDataStoreConfigInterfaceSchema,
  StoreDataStoreInterfaceSchema,
  StoreDataWebsiteInterfaceSchema,
  TaxDataTaxClassInterfaceSchema,
  TaxDataTaxClassSearchResultsInterfaceSchema,
  TaxDataTaxRateInterfaceSchema,
  TaxDataTaxRateSearchResultsInterfaceSchema,
  TaxDataTaxRuleInterfaceSchema,
  TaxDataTaxRuleSearchResultsInterfaceSchema,
  TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema,
  TemandoShippingDataCollectionPointSearchRequestInterfaceSchema,
} from '../components'

const t = initTRPC.create()

export const V1Router = t.router({
  deleteV1AddressesAddressId: t.procedure
    .input(type({ addressId: 'number.integer' }))
    .output(type('boolean').describe('true on success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AmazonBillingAddressAmazonOrderReferenceId: t.procedure
    .input(type({ amazonOrderReferenceId: 'string', addressConsentToken: 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AmazonShippingAddressAmazonOrderReferenceId: t.procedure
    .input(type({ amazonOrderReferenceId: 'string', addressConsentToken: 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AmazonOrderRef: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AnalyticsLink: t.procedure.output(AnalyticsDataLinkInterfaceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AttributeMetadataCustomer: t.procedure
    .output(type(CustomerDataAttributeMetadataInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerAttributeAttributeCode: t.procedure
    .input(type({ attributeCode: 'string' }))
    .output(CustomerDataAttributeMetadataInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerCustom: t.procedure
    .input(type({ 'dataInterfaceName?': 'string' }))
    .output(type(CustomerDataAttributeMetadataInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerFormFormCode: t.procedure
    .input(type({ formCode: 'string' }))
    .output(type(CustomerDataAttributeMetadataInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerAddress: t.procedure
    .output(type(CustomerDataAttributeMetadataInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerAddressAttributeAttributeCode: t.procedure
    .input(type({ attributeCode: 'string' }))
    .output(CustomerDataAttributeMetadataInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerAddressCustom: t.procedure
    .input(type({ 'dataInterfaceName?': 'string' }))
    .output(type(CustomerDataAttributeMetadataInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttributeMetadataCustomerAddressFormFormCode: t.procedure
    .input(type({ formCode: 'string' }))
    .output(type(CustomerDataAttributeMetadataInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BulkBulkUuidDetailedStatus: t.procedure
    .input(type({ bulkUuid: 'string' }))
    .output(AsynchronousOperationsDataDetailedBulkOperationsStatusInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BulkBulkUuidOperationStatusStatus: t.procedure
    .input(type({ bulkUuid: 'string', status: 'number.integer' }))
    .output(type('number.integer'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BulkBulkUuidStatus: t.procedure
    .input(type({ bulkUuid: 'string' }))
    .output(AsynchronousOperationsDataBulkOperationsStatusInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BundleProductsOptionsAdd: t.procedure
    .input(type({ option: BundleDataOptionInterfaceSchema }))
    .output(type('number.integer'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleProductsOptionsTypes: t.procedure
    .output(type(BundleDataOptionTypeInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BundleProductsOptionsOptionId: t.procedure
    .input(type({ optionId: 'string', option: BundleDataOptionInterfaceSchema }))
    .output(type('number.integer'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleProductsProductSkuChildren: t.procedure
    .input(type({ productSku: 'string', 'optionId?': 'number.integer' }))
    .output(type(BundleDataLinkInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BundleProductsSkuLinksId: t.procedure
    .input(type({ sku: 'string', id: 'string', linkedProduct: BundleDataLinkInterfaceSchema }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BundleProductsSkuLinksOptionId: t.procedure
    .input(
      type({
        sku: 'string',
        optionId: 'number.integer',
        linkedProduct: BundleDataLinkInterfaceSchema,
      }),
    )
    .output(type('number.integer'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleProductsSkuOptionsAll: t.procedure
    .input(type({ sku: 'string' }))
    .output(type(BundleDataOptionInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleProductsSkuOptionsOptionId: t.procedure
    .input(type({ sku: 'string', optionId: 'number.integer' }))
    .output(BundleDataOptionInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BundleProductsSkuOptionsOptionId: t.procedure
    .input(type({ sku: 'string', optionId: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BundleProductsSkuOptionsOptionIdChildrenChildSku: t.procedure
    .input(type({ sku: 'string', optionId: 'number.integer', childSku: 'string' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Carts: t.procedure.output(type('number.integer').describe('Cart ID.')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CartsGuestCartsCartIdCheckGiftCardGiftCardCode: t.procedure
    .input(type({ cartId: 'string', giftCardCode: 'string' }))
    .output(type('number'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsGuestCartsCartIdGiftCards: t.procedure
    .input(
      type({
        cartId: 'string',
        giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
      }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsGuestCartsCartIdGiftCardsGiftCardCode: t.procedure
    .input(type({ cartId: 'string', giftCardCode: 'string' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsLicence: t.procedure
    .output(type(CheckoutAgreementsDataAgreementInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMine: t.procedure.output(QuoteDataCartInterfaceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1CartsMine: t.procedure.input(type({ quote: QuoteDataCartInterfaceSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1CartsMine: t.procedure
    .output(
      type('number.integer').describe(
        'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineBalanceApply: t.procedure.output(type('boolean')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1CartsMineBalanceUnapply: t.procedure.output(type('boolean')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CartsMineBillingAddress: t.procedure.output(QuoteDataAddressInterfaceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1CartsMineBillingAddress: t.procedure
    .input(type({ address: QuoteDataAddressInterfaceSchema, 'useForShipping?': 'boolean' }))
    .output(type('number.integer').describe('Address ID.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineCheckGiftCardGiftCardCode: t.procedure
    .input(type({ giftCardCode: 'string' }))
    .output(type('number'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineCheckoutFields: t.procedure
    .input(type({ serviceSelection: type(FrameworkAttributeInterfaceSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsMineCollectTotals: t.procedure
    .input(
      type({
        'additionalData?': QuoteDataTotalsAdditionalDataInterfaceSchema,
        paymentMethod: QuoteDataPaymentInterfaceSchema,
        'shippingCarrierCode?': type('string').describe('The carrier code.'),
        'shippingMethodCode?': type('string').describe('The shipping method code.'),
      }),
    )
    .output(QuoteDataTotalsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsMineCollectionPointSearchRequest: t.procedure
    .input(type({ countryId: 'string', postcode: 'string' }))
    .output(TemandoShippingDataCollectionPointSearchRequestInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsMineCollectionPointSearchRequest: t.procedure
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineCollectionPointSearchResult: t.procedure
    .output(type(TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineCollectionPointSelect: t.procedure
    .input(type({ entityId: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineCoupons: t.procedure
    .output(type('string').describe('The coupon code data.'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsMineCoupons: t.procedure.output(type('boolean')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1CartsMineCouponsCouponCode: t.procedure
    .input(type({ couponCode: 'string' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineDeliveryOption: t.procedure
    .input(type({ selectedOption: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineEstimateShippingMethods: t.procedure
    .input(type({ address: QuoteDataAddressInterfaceSchema }))
    .output(
      type(QuoteDataShippingMethodInterfaceSchema).array().describe('An array of shipping methods'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineEstimateShippingMethodsByAddressId: t.procedure
    .input(type({ addressId: type('number.integer').describe('The estimate address id') }))
    .output(
      type(QuoteDataShippingMethodInterfaceSchema)
        .array()
        .describe('An array of shipping methods.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineGiftMessage: t.procedure.output(GiftMessageDataMessageInterfaceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1CartsMineGiftMessage: t.procedure
    .input(type({ giftMessage: GiftMessageDataMessageInterfaceSchema }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineGiftMessageItemId: t.procedure
    .input(type({ itemId: 'number.integer' }))
    .output(GiftMessageDataMessageInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineGiftMessageItemId: t.procedure
    .input(type({ itemId: 'number.integer', giftMessage: GiftMessageDataMessageInterfaceSchema }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineGiftCards: t.procedure
    .input(type({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsMineGiftCardsGiftCardCode: t.procedure
    .input(type({ giftCardCode: 'string' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineItems: t.procedure
    .output(type(QuoteDataCartItemInterfaceSchema).array().describe('Array of items.'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineItems: t.procedure
    .input(type({ cartItem: QuoteDataCartItemInterfaceSchema }))
    .output(QuoteDataCartItemInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsMineItemsItemId: t.procedure
    .input(type({ itemId: 'string', cartItem: QuoteDataCartItemInterfaceSchema }))
    .output(QuoteDataCartItemInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsMineItemsItemId: t.procedure
    .input(type({ itemId: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsMineOrder: t.procedure
    .input(type({ 'paymentMethod?': QuoteDataPaymentInterfaceSchema }))
    .output(type('number.integer').describe('Order ID.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMinePaymentInformation: t.procedure
    .output(CheckoutDataPaymentDetailsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMinePaymentInformation: t.procedure
    .input(
      type({
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(type('number.integer').describe('Order ID.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMinePaymentMethods: t.procedure
    .output(
      type(QuoteDataPaymentMethodInterfaceSchema).array().describe('Array of payment methods.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineSelectedPaymentMethod: t.procedure
    .output(QuoteDataPaymentInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsMineSelectedPaymentMethod: t.procedure
    .input(type({ method: QuoteDataPaymentInterfaceSchema }))
    .output(type('string').describe('redirect url or error message.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineSetPaymentInformation: t.procedure
    .input(
      type({
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(type('number.integer').describe('Order ID.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsMineShippingInformation: t.procedure
    .input(type({ addressInformation: CheckoutDataShippingInformationInterfaceSchema }))
    .output(CheckoutDataPaymentDetailsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineShippingMethods: t.procedure
    .output(
      type(QuoteDataShippingMethodInterfaceSchema)
        .array()
        .describe('An array of shipping methods.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsMineTotals: t.procedure.output(QuoteDataTotalsInterfaceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1CartsMineTotalsInformation: t.procedure
    .input(type({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema }))
    .output(QuoteDataTotalsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsSearch: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(QuoteDataCartSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartId: t.procedure
    .input(type({ cartId: 'number.integer' }))
    .output(QuoteDataCartInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartId: t.procedure
    .input(
      type({
        cartId: 'number.integer',
        customerId: type('number.integer').describe('The customer ID.'),
        storeId: 'number.integer',
      }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdBillingAddress: t.procedure
    .input(type({ cartId: 'number.integer' }))
    .output(QuoteDataAddressInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdBillingAddress: t.procedure
    .input(
      type({
        cartId: 'number.integer',
        address: QuoteDataAddressInterfaceSchema,
        'useForShipping?': 'boolean',
      }),
    )
    .output(type('number.integer').describe('Address ID.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdCoupons: t.procedure
    .input(type({ cartId: 'number.integer' }))
    .output(type('string').describe('The coupon code data.'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsCartIdCoupons: t.procedure
    .input(type({ cartId: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartIdCouponsCouponCode: t.procedure
    .input(type({ cartId: 'number.integer', couponCode: 'string' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdEstimateShippingMethods: t.procedure
    .input(type({ cartId: 'string', address: QuoteDataAddressInterfaceSchema }))
    .output(
      type(QuoteDataShippingMethodInterfaceSchema).array().describe('An array of shipping methods'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdEstimateShippingMethodsByAddressId: t.procedure
    .input(
      type({
        cartId: 'number.integer',
        addressId: type('number.integer').describe('The estimate address id'),
      }),
    )
    .output(
      type(QuoteDataShippingMethodInterfaceSchema)
        .array()
        .describe('An array of shipping methods.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdGiftMessage: t.procedure
    .input(type({ cartId: 'number.integer' }))
    .output(GiftMessageDataMessageInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdGiftMessage: t.procedure
    .input(type({ cartId: 'number.integer', giftMessage: GiftMessageDataMessageInterfaceSchema }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdGiftMessageItemId: t.procedure
    .input(type({ cartId: 'number.integer', itemId: 'number.integer' }))
    .output(GiftMessageDataMessageInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdGiftMessageItemId: t.procedure
    .input(
      type({
        cartId: 'number.integer',
        itemId: 'number.integer',
        giftMessage: GiftMessageDataMessageInterfaceSchema,
      }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartIdGiftCards: t.procedure
    .input(
      type({
        cartId: 'number.integer',
        giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
      }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsCartIdGiftCardsGiftCardCode: t.procedure
    .input(type({ cartId: 'number.integer', giftCardCode: 'string' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdItems: t.procedure
    .input(type({ cartId: 'number.integer' }))
    .output(type(QuoteDataCartItemInterfaceSchema).array().describe('Array of items.'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartIdItemsItemId: t.procedure
    .input(type({ cartId: 'string', itemId: 'string', cartItem: QuoteDataCartItemInterfaceSchema }))
    .output(QuoteDataCartItemInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CartsCartIdItemsItemId: t.procedure
    .input(type({ cartId: 'number.integer', itemId: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartIdOrder: t.procedure
    .input(type({ cartId: 'number.integer', 'paymentMethod?': QuoteDataPaymentInterfaceSchema }))
    .output(type('number.integer').describe('Order ID.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdPaymentMethods: t.procedure
    .input(type({ cartId: 'number.integer' }))
    .output(
      type(QuoteDataPaymentMethodInterfaceSchema).array().describe('Array of payment methods.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdSelectedPaymentMethod: t.procedure
    .input(type({ cartId: 'number.integer' }))
    .output(QuoteDataPaymentInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CartsCartIdSelectedPaymentMethod: t.procedure
    .input(type({ cartId: 'number.integer', method: QuoteDataPaymentInterfaceSchema }))
    .output(type('string').describe('redirect url or error message.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdShippingInformation: t.procedure
    .input(
      type({
        cartId: 'number.integer',
        addressInformation: CheckoutDataShippingInformationInterfaceSchema,
      }),
    )
    .output(CheckoutDataPaymentDetailsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdShippingMethods: t.procedure
    .input(type({ cartId: 'number.integer' }))
    .output(
      type(QuoteDataShippingMethodInterfaceSchema)
        .array()
        .describe('An array of shipping methods.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsCartIdTotals: t.procedure
    .input(type({ cartId: 'number.integer' }))
    .output(QuoteDataTotalsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsCartIdTotalsInformation: t.procedure
    .input(
      type({
        cartId: 'number.integer',
        addressInformation: CheckoutDataTotalsInformationInterfaceSchema,
      }),
    )
    .output(QuoteDataTotalsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CartsQuoteIdGiftCards: t.procedure
    .input(type({ quoteId: 'number.integer' }))
    .output(GiftCardAccountDataGiftCardAccountInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CartsQuoteIdItems: t.procedure
    .input(type({ quoteId: 'string', cartItem: QuoteDataCartItemInterfaceSchema }))
    .output(QuoteDataCartItemInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Categories: t.procedure
    .input(type({ 'rootCategoryId?': 'number.integer', 'depth?': 'number.integer' }))
    .output(CatalogDataCategoryTreeInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Categories: t.procedure
    .input(type({ category: CatalogDataCategoryInterfaceSchema }))
    .output(CatalogDataCategoryInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesAttributes: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(CatalogDataCategoryAttributeSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesAttributesAttributeCode: t.procedure
    .input(type({ attributeCode: 'string' }))
    .output(CatalogDataCategoryAttributeInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesAttributesAttributeCodeOptions: t.procedure
    .input(type({ attributeCode: 'string' }))
    .output(type(EavDataAttributeOptionInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesList: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(CatalogDataCategorySearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesCategoryId: t.procedure
    .input(type({ categoryId: 'number.integer', 'storeId?': 'number.integer' }))
    .output(CatalogDataCategoryInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CategoriesCategoryId: t.procedure
    .input(type({ categoryId: 'number.integer' }))
    .output(type('boolean').describe('Will returned True if deleted'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CategoriesCategoryIdMove: t.procedure
    .input(
      type({
        categoryId: 'number.integer',
        'afterId?': 'number.integer',
        parentId: 'number.integer',
      }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CategoriesCategoryIdProducts: t.procedure
    .input(type({ categoryId: 'number.integer' }))
    .output(type(CatalogDataCategoryProductLinkInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CategoriesCategoryIdProducts: t.procedure
    .input(
      type({ categoryId: 'string', productLink: CatalogDataCategoryProductLinkInterfaceSchema }),
    )
    .output(type('boolean').describe('will returned True if assigned'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CategoriesCategoryIdProducts: t.procedure
    .input(
      type({ categoryId: 'string', productLink: CatalogDataCategoryProductLinkInterfaceSchema }),
    )
    .output(type('boolean').describe('will returned True if assigned'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CategoriesCategoryIdProductsSku: t.procedure
    .input(type({ categoryId: 'string', sku: 'string' }))
    .output(type('boolean').describe('will returned True if products successfully deleted'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CategoriesId: t.procedure
    .input(type({ id: 'string', category: CatalogDataCategoryInterfaceSchema }))
    .output(CatalogDataCategoryInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CmsBlock: t.procedure
    .input(type({ block: CmsDataBlockInterfaceSchema }))
    .output(CmsDataBlockInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CmsBlockSearch: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(CmsDataBlockSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CmsBlockBlockId: t.procedure
    .input(type({ blockId: 'number.integer' }))
    .output(CmsDataBlockInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CmsBlockBlockId: t.procedure
    .input(type({ blockId: 'number.integer' }))
    .output(type('boolean').describe('true on success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CmsBlockId: t.procedure
    .input(type({ id: 'string', block: CmsDataBlockInterfaceSchema }))
    .output(CmsDataBlockInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CmsPage: t.procedure
    .input(type({ page: CmsDataPageInterfaceSchema }))
    .output(CmsDataPageInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CmsPageSearch: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(CmsDataPageSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CmsPageId: t.procedure
    .input(type({ id: 'string', page: CmsDataPageInterfaceSchema }))
    .output(CmsDataPageInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CmsPagePageId: t.procedure
    .input(type({ pageId: 'number.integer' }))
    .output(CmsDataPageInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CmsPagePageId: t.procedure
    .input(type({ pageId: 'number.integer' }))
    .output(type('boolean').describe('true on success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Company: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(CompanyDataCompanySearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Company: t.procedure
    .input(type({ company: CompanyDataCompanyInterfaceSchema }))
    .output(CompanyDataCompanyInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CompanyAssignRoles: t.procedure
    .input(type({ roles: type(CompanyDataRoleInterfaceSchema).array(), userId: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyRole: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(CompanyDataRoleSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CompanyRole: t.procedure
    .input(type({ role: CompanyDataRoleInterfaceSchema }))
    .output(CompanyDataRoleInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CompanyRoleId: t.procedure
    .input(type({ id: 'string', role: CompanyDataRoleInterfaceSchema }))
    .output(CompanyDataRoleInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyRoleRoleId: t.procedure
    .input(type({ roleId: 'number.integer' }))
    .output(CompanyDataRoleInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CompanyRoleRoleId: t.procedure
    .input(type({ roleId: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyRoleRoleIdUsers: t.procedure
    .input(type({ roleId: 'number.integer' }))
    .output(type(CustomerDataCustomerInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyCompanyId: t.procedure
    .input(type({ companyId: 'number.integer' }))
    .output(CompanyDataCompanyInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CompanyCompanyId: t.procedure
    .input(type({ companyId: 'string', company: CompanyDataCompanyInterfaceSchema }))
    .output(CompanyDataCompanyInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CompanyCompanyId: t.procedure
    .input(type({ companyId: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyCredits: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(CompanyCreditDataCreditLimitSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyCreditsCompanyCompanyId: t.procedure
    .input(type({ companyId: 'number.integer' }))
    .output(CompanyCreditDataCreditLimitInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyCreditsHistory: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(CompanyCreditDataHistorySearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CompanyCreditsHistoryHistoryId: t.procedure
    .input(
      type({
        historyId: 'number.integer',
        'comment?': type('string').describe('[optional]'),
        'purchaseOrder?': type('string').describe('[optional]'),
      }),
    )
    .output(type('boolean').describe('true on success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompanyCreditsCreditId: t.procedure
    .input(type({ creditId: 'number.integer', 'reload?': 'boolean' }))
    .output(CompanyCreditDataCreditLimitInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CompanyCreditsCreditIdDecreaseBalance: t.procedure
    .input(
      type({
        creditId: 'number.integer',
        'comment?': type('string').describe('[optional]'),
        currency: 'string',
        operationType: 'number.integer',
        'options?': CompanyCreditDataCreditBalanceOptionsInterfaceSchema,
        value: 'number',
      }),
    )
    .output(type('boolean').describe('true on success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CompanyCreditsCreditIdIncreaseBalance: t.procedure
    .input(
      type({
        creditId: 'number.integer',
        'comment?': type('string').describe('[optional]'),
        currency: 'string',
        operationType: 'number.integer',
        'options?': CompanyCreditDataCreditBalanceOptionsInterfaceSchema,
        value: 'number',
      }),
    )
    .output(type('boolean').describe('true on success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CompanyCreditsId: t.procedure
    .input(type({ id: 'string', creditLimit: CompanyCreditDataCreditLimitInterfaceSchema }))
    .output(CompanyCreditDataCreditLimitInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConfigurableProductsVariation: t.procedure
    .input(
      type({
        options: type(ConfigurableProductDataOptionInterfaceSchema).array(),
        product: CatalogDataProductInterfaceSchema,
      }),
    )
    .output(type(CatalogDataProductInterfaceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConfigurableProductsSkuChild: t.procedure
    .input(type({ sku: 'string', childSku: 'string' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurableProductsSkuChildren: t.procedure
    .input(type({ sku: 'string' }))
    .output(type(CatalogDataProductInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConfigurableProductsSkuChildrenChildSku: t.procedure
    .input(type({ sku: 'string', childSku: 'string' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConfigurableProductsSkuOptions: t.procedure
    .input(type({ sku: 'string', option: ConfigurableProductDataOptionInterfaceSchema }))
    .output(type('number.integer'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurableProductsSkuOptionsAll: t.procedure
    .input(type({ sku: 'string' }))
    .output(type(ConfigurableProductDataOptionInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurableProductsSkuOptionsId: t.procedure
    .input(type({ sku: 'string', id: 'number.integer' }))
    .output(ConfigurableProductDataOptionInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConfigurableProductsSkuOptionsId: t.procedure
    .input(
      type({ sku: 'string', id: 'string', option: ConfigurableProductDataOptionInterfaceSchema }),
    )
    .output(type('number.integer'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConfigurableProductsSkuOptionsId: t.procedure
    .input(type({ sku: 'string', id: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Coupons: t.procedure
    .input(type({ coupon: SalesRuleDataCouponInterfaceSchema }))
    .output(SalesRuleDataCouponInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CouponsDeleteByCodes: t.procedure
    .input(type({ codes: 'string[]', 'ignoreInvalidCoupons?': 'boolean' }))
    .output(SalesRuleDataCouponMassDeleteResultInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CouponsDeleteByIds: t.procedure
    .input(type({ ids: 'number.integer[]', 'ignoreInvalidCoupons?': 'boolean' }))
    .output(SalesRuleDataCouponMassDeleteResultInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CouponsGenerate: t.procedure
    .input(type({ couponSpec: SalesRuleDataCouponGenerationSpecInterfaceSchema }))
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CouponsSearch: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(SalesRuleDataCouponSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CouponsCouponId: t.procedure
    .input(type({ couponId: 'number.integer' }))
    .output(SalesRuleDataCouponInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CouponsCouponId: t.procedure
    .input(type({ couponId: 'string', coupon: SalesRuleDataCouponInterfaceSchema }))
    .output(SalesRuleDataCouponInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CouponsCouponId: t.procedure
    .input(type({ couponId: 'number.integer' }))
    .output(type('boolean').describe('true on success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Creditmemo: t.procedure
    .input(type({ entity: SalesDataCreditmemoInterfaceSchema }))
    .output(SalesDataCreditmemoInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemoRefund: t.procedure
    .input(type({ creditmemo: SalesDataCreditmemoInterfaceSchema, 'offlineRequested?': 'boolean' }))
    .output(SalesDataCreditmemoInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemoId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(SalesDataCreditmemoInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CreditmemoId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemoIdComments: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(SalesDataCreditmemoCommentSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemoIdComments: t.procedure
    .input(type({ id: 'string', entity: SalesDataCreditmemoCommentInterfaceSchema }))
    .output(SalesDataCreditmemoCommentInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemoIdEmails: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Creditmemos: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(SalesDataCreditmemoSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerGroups: t.procedure
    .input(type({ group: CustomerDataGroupInterfaceSchema }))
    .output(CustomerDataGroupInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerGroupsDefault: t.procedure
    .input(type({ 'storeId?': 'number.integer' }))
    .output(CustomerDataGroupInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomerGroupsDefaultId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('number.integer'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerGroupsDefaultStoreId: t.procedure
    .input(type({ storeId: 'number.integer' }))
    .output(CustomerDataGroupInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerGroupsSearch: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(CustomerDataGroupSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerGroupsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(CustomerDataGroupInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomerGroupsId: t.procedure
    .input(type({ id: 'string', group: CustomerDataGroupInterfaceSchema }))
    .output(CustomerDataGroupInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomerGroupsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('boolean').describe('true on success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerGroupsIdPermissions: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Customers: t.procedure
    .input(
      type({
        customer: CustomerDataCustomerInterfaceSchema,
        'password?': 'string',
        'redirectUrl?': 'string',
      }),
    )
    .output(CustomerDataCustomerInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersAddressesAddressId: t.procedure
    .input(type({ addressId: 'number.integer' }))
    .output(CustomerDataAddressInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersConfirm: t.procedure
    .input(type({ email: 'string', 'redirectUrl?': 'string', websiteId: 'number.integer' }))
    .output(type('boolean').describe('true on success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersIsEmailAvailable: t.procedure
    .input(
      type({
        customerEmail: 'string',
        'websiteId?': type('number.integer').describe('If not set, will use the current websiteId'),
      }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersMe: t.procedure.output(CustomerDataCustomerInterfaceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1CustomersMe: t.procedure
    .input(type({ customer: CustomerDataCustomerInterfaceSchema, 'passwordHash?': 'string' }))
    .output(CustomerDataCustomerInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersMeActivate: t.procedure
    .input(type({ confirmationKey: 'string' }))
    .output(CustomerDataCustomerInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersMeBillingAddress: t.procedure
    .output(CustomerDataAddressInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersMePassword: t.procedure
    .input(type({ currentPassword: 'string', newPassword: 'string' }))
    .output(type('boolean').describe('true on success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersMeShippingAddress: t.procedure
    .output(CustomerDataAddressInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersPassword: t.procedure
    .input(type({ email: 'string', template: 'string', 'websiteId?': 'number.integer' }))
    .output(type('boolean').describe('true on success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersResetPassword: t.procedure
    .input(
      type({
        email: type('string').describe(
          'If empty value given then the customer will be matched by the RP token.',
        ),
        newPassword: 'string',
        resetToken: 'string',
      }),
    )
    .output(type('boolean').describe('true on success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersSearch: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(CustomerDataCustomerSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersValidate: t.procedure
    .input(type({ customer: CustomerDataCustomerInterfaceSchema }))
    .output(CustomerDataValidationResultsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerId: t.procedure
    .input(type({ customerId: 'number.integer' }))
    .output(CustomerDataCustomerInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersCustomerId: t.procedure
    .input(
      type({
        customerId: 'string',
        customer: CustomerDataCustomerInterfaceSchema,
        'passwordHash?': 'string',
      }),
    )
    .output(CustomerDataCustomerInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomersCustomerId: t.procedure
    .input(type({ customerId: 'number.integer' }))
    .output(type('boolean').describe('true on success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerIdBillingAddress: t.procedure
    .input(type({ customerId: 'number.integer' }))
    .output(CustomerDataAddressInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerIdCarts: t.procedure
    .input(type({ customerId: 'number.integer' }))
    .output(
      type('number.integer').describe(
        'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerIdConfirm: t.procedure
    .input(type({ customerId: 'number.integer' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerIdPasswordResetLinkTokenResetPasswordLinkToken: t.procedure
    .input(type({ customerId: 'number.integer', resetPasswordLinkToken: 'string' }))
    .output(type('boolean').describe('True if the token is valid'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerIdPermissionsReadonly: t.procedure
    .input(type({ customerId: 'number.integer' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerIdShippingAddress: t.procedure
    .input(type({ customerId: 'number.integer' }))
    .output(CustomerDataAddressInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CustomersEmailActivate: t.procedure
    .input(type({ email: 'string', confirmationKey: 'string' }))
    .output(CustomerDataCustomerInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DirectoryCountries: t.procedure
    .output(type(DirectoryDataCountryInformationInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DirectoryCountriesCountryId: t.procedure
    .input(type({ countryId: 'string' }))
    .output(DirectoryDataCountryInformationInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DirectoryCurrency: t.procedure
    .output(DirectoryDataCurrencyInformationInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EavAttributeSets: t.procedure
    .input(
      type({
        attributeSet: EavDataAttributeSetInterfaceSchema,
        entityTypeCode: 'string',
        skeletonId: 'number.integer',
      }),
    )
    .output(EavDataAttributeSetInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EavAttributeSetsList: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(EavDataAttributeSetSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EavAttributeSetsAttributeSetId: t.procedure
    .input(type({ attributeSetId: 'number.integer' }))
    .output(EavDataAttributeSetInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EavAttributeSetsAttributeSetId: t.procedure
    .input(type({ attributeSetId: 'string', attributeSet: EavDataAttributeSetInterfaceSchema }))
    .output(EavDataAttributeSetInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EavAttributeSetsAttributeSetId: t.procedure
    .input(type({ attributeSetId: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GiftWrappings: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(GiftWrappingDataWrappingSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GiftWrappings: t.procedure
    .input(type({ data: GiftWrappingDataWrappingInterfaceSchema, 'storeId?': 'number.integer' }))
    .output(GiftWrappingDataWrappingInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GiftWrappingsId: t.procedure
    .input(type({ id: 'number.integer', 'storeId?': 'number.integer' }))
    .output(GiftWrappingDataWrappingInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GiftWrappingsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GiftWrappingsWrappingId: t.procedure
    .input(
      type({
        wrappingId: 'string',
        data: GiftWrappingDataWrappingInterfaceSchema,
        'storeId?': 'number.integer',
      }),
    )
    .output(GiftWrappingDataWrappingInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GiftregistryMineEstimateShippingMethods: t.procedure
    .input(type({ registryId: type('number.integer').describe('The estimate registry id') }))
    .output(
      type(QuoteDataShippingMethodInterfaceSchema)
        .array()
        .describe('An array of shipping methods.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCarts: t.procedure.output(type('string').describe('Cart ID.')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1GuestCartsCartId: t.procedure
    .input(type({ cartId: 'string' }))
    .output(QuoteDataCartInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartId: t.procedure
    .input(
      type({
        cartId: 'string',
        customerId: type('number.integer').describe('The customer ID.'),
        storeId: 'number.integer',
      }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdBillingAddress: t.procedure
    .input(type({ cartId: 'string' }))
    .output(QuoteDataAddressInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdBillingAddress: t.procedure
    .input(
      type({
        cartId: 'string',
        address: QuoteDataAddressInterfaceSchema,
        'useForShipping?': 'boolean',
      }),
    )
    .output(type('number.integer').describe('Address ID.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdCheckoutFields: t.procedure
    .input(
      type({ cartId: 'string', serviceSelection: type(FrameworkAttributeInterfaceSchema).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdCollectTotals: t.procedure
    .input(
      type({
        cartId: 'string',
        'additionalData?': QuoteDataTotalsAdditionalDataInterfaceSchema,
        paymentMethod: QuoteDataPaymentInterfaceSchema,
        'shippingCarrierCode?': type('string').describe('The carrier code.'),
        'shippingMethodCode?': type('string').describe('The shipping method code.'),
      }),
    )
    .output(QuoteDataTotalsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdCollectionPointSearchRequest: t.procedure
    .input(type({ cartId: 'string', countryId: 'string', postcode: 'string' }))
    .output(TemandoShippingDataCollectionPointSearchRequestInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GuestCartsCartIdCollectionPointSearchRequest: t.procedure
    .input(type({ cartId: 'string' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdCollectionPointSearchResult: t.procedure
    .input(type({ cartId: 'string' }))
    .output(type(TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdCollectionPointSelect: t.procedure
    .input(type({ cartId: 'string', entityId: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdCoupons: t.procedure
    .input(type({ cartId: 'string' }))
    .output(type('string').describe('The coupon code data.'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GuestCartsCartIdCoupons: t.procedure
    .input(type({ cartId: 'string' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdCouponsCouponCode: t.procedure
    .input(type({ cartId: 'string', couponCode: 'string' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdDeliveryOption: t.procedure
    .input(type({ cartId: 'string', selectedOption: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdEstimateShippingMethods: t.procedure
    .input(type({ cartId: 'string', address: QuoteDataAddressInterfaceSchema }))
    .output(
      type(QuoteDataShippingMethodInterfaceSchema).array().describe('An array of shipping methods'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdGiftMessage: t.procedure
    .input(type({ cartId: 'string' }))
    .output(GiftMessageDataMessageInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdGiftMessage: t.procedure
    .input(type({ cartId: 'string', giftMessage: GiftMessageDataMessageInterfaceSchema }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdGiftMessageItemId: t.procedure
    .input(type({ cartId: 'string', itemId: 'number.integer' }))
    .output(GiftMessageDataMessageInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdGiftMessageItemId: t.procedure
    .input(
      type({
        cartId: 'string',
        itemId: 'number.integer',
        giftMessage: GiftMessageDataMessageInterfaceSchema,
      }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdItems: t.procedure
    .input(type({ cartId: 'string' }))
    .output(type(QuoteDataCartItemInterfaceSchema).array().describe('Array of items.'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdItems: t.procedure
    .input(type({ cartId: 'string', cartItem: QuoteDataCartItemInterfaceSchema }))
    .output(QuoteDataCartItemInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdItemsItemId: t.procedure
    .input(type({ cartId: 'string', itemId: 'string', cartItem: QuoteDataCartItemInterfaceSchema }))
    .output(QuoteDataCartItemInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GuestCartsCartIdItemsItemId: t.procedure
    .input(type({ cartId: 'string', itemId: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdOrder: t.procedure
    .input(type({ cartId: 'string', 'paymentMethod?': QuoteDataPaymentInterfaceSchema }))
    .output(type('number.integer').describe('Order ID.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdPaymentInformation: t.procedure
    .input(type({ cartId: 'string' }))
    .output(CheckoutDataPaymentDetailsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdPaymentInformation: t.procedure
    .input(
      type({
        cartId: 'string',
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        email: 'string',
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(type('number.integer').describe('Order ID.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdPaymentMethods: t.procedure
    .input(type({ cartId: 'string' }))
    .output(
      type(QuoteDataPaymentMethodInterfaceSchema).array().describe('Array of payment methods.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdSelectedPaymentMethod: t.procedure
    .input(type({ cartId: 'string' }))
    .output(QuoteDataPaymentInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1GuestCartsCartIdSelectedPaymentMethod: t.procedure
    .input(type({ cartId: 'string', method: QuoteDataPaymentInterfaceSchema }))
    .output(type('number.integer').describe('Payment method ID.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdSetPaymentInformation: t.procedure
    .input(
      type({
        cartId: 'string',
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        email: 'string',
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(type('number.integer').describe('Order ID.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdShippingInformation: t.procedure
    .input(
      type({
        cartId: 'string',
        addressInformation: CheckoutDataShippingInformationInterfaceSchema,
      }),
    )
    .output(CheckoutDataPaymentDetailsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdShippingMethods: t.procedure
    .input(type({ cartId: 'string' }))
    .output(
      type(QuoteDataShippingMethodInterfaceSchema)
        .array()
        .describe('An array of shipping methods.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GuestCartsCartIdTotals: t.procedure
    .input(type({ cartId: 'string' }))
    .output(QuoteDataTotalsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestCartsCartIdTotalsInformation: t.procedure
    .input(
      type({ cartId: 'string', addressInformation: CheckoutDataTotalsInformationInterfaceSchema }),
    )
    .output(QuoteDataTotalsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GuestGiftregistryCartIdEstimateShippingMethods: t.procedure
    .input(
      type({
        cartId: 'string',
        registryId: type('number.integer').describe('The estimate registry id'),
      }),
    )
    .output(
      type(QuoteDataShippingMethodInterfaceSchema)
        .array()
        .describe('An array of shipping methods.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1HierarchyMoveId: t.procedure
    .input(type({ id: 'number.integer', newParentId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HierarchyId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(CompanyDataHierarchyInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationAdminToken: t.procedure
    .input(type({ password: 'string', username: 'string' }))
    .output(type('string').describe('Token created'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationCustomerToken: t.procedure
    .input(type({ password: 'string', username: 'string' }))
    .output(type('string').describe('Token created'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoiceInvoiceIdRefund: t.procedure
    .input(
      type({
        invoiceId: 'number.integer',
        'appendComment?': 'boolean',
        'arguments?': SalesDataCreditmemoCreationArgumentsInterfaceSchema,
        'comment?': SalesDataCreditmemoCommentCreationInterfaceSchema,
        'isOnline?': 'boolean',
        'items?': type(SalesDataCreditmemoItemCreationInterfaceSchema).array(),
        'notify?': 'boolean',
      }),
    )
    .output(type('number.integer'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Invoices: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(SalesDataInvoiceSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Invoices: t.procedure
    .input(type({ entity: SalesDataInvoiceInterfaceSchema }))
    .output(SalesDataInvoiceInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesComments: t.procedure
    .input(type({ entity: SalesDataInvoiceCommentInterfaceSchema }))
    .output(SalesDataInvoiceCommentInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(SalesDataInvoiceInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesIdCapture: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesIdComments: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(SalesDataInvoiceCommentSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesIdEmails: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesIdVoid: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Modules: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1NegotiableCartsCartIdBillingAddress: t.procedure
    .input(type({ cartId: 'number.integer' }))
    .output(QuoteDataAddressInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdBillingAddress: t.procedure
    .input(
      type({
        cartId: 'number.integer',
        address: QuoteDataAddressInterfaceSchema,
        'useForShipping?': 'boolean',
      }),
    )
    .output(type('number.integer').describe('Address ID.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1NegotiableCartsCartIdCoupons: t.procedure
    .input(type({ cartId: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1NegotiableCartsCartIdCouponsCouponCode: t.procedure
    .input(type({ cartId: 'number.integer', couponCode: 'string' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdEstimateShippingMethods: t.procedure
    .input(type({ cartId: 'string', address: QuoteDataAddressInterfaceSchema }))
    .output(
      type(QuoteDataShippingMethodInterfaceSchema).array().describe('An array of shipping methods'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdEstimateShippingMethodsByAddressId: t.procedure
    .input(
      type({
        cartId: 'number.integer',
        addressId: type('number.integer').describe('The estimate address id'),
      }),
    )
    .output(
      type(QuoteDataShippingMethodInterfaceSchema)
        .array()
        .describe('An array of shipping methods.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdGiftCards: t.procedure
    .input(
      type({
        cartId: 'number.integer',
        giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
      }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1NegotiableCartsCartIdGiftCardsGiftCardCode: t.procedure
    .input(type({ cartId: 'number.integer', giftCardCode: 'string' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NegotiableCartsCartIdPaymentInformation: t.procedure
    .input(type({ cartId: 'number.integer' }))
    .output(CheckoutDataPaymentDetailsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdPaymentInformation: t.procedure
    .input(
      type({
        cartId: 'number.integer',
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(type('number.integer').describe('Order ID.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdSetPaymentInformation: t.procedure
    .input(
      type({
        cartId: 'number.integer',
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(type('number.integer').describe('Order ID.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableCartsCartIdShippingInformation: t.procedure
    .input(
      type({
        cartId: 'number.integer',
        addressInformation: CheckoutDataShippingInformationInterfaceSchema,
      }),
    )
    .output(CheckoutDataPaymentDetailsInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NegotiableCartsCartIdTotals: t.procedure
    .input(type({ cartId: 'number.integer' }))
    .output(QuoteDataTotalsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NegotiableQuoteAttachmentContent: t.procedure
    .input(type({ attachmentIds: 'number.integer[]' }))
    .output(type(NegotiableQuoteDataAttachmentContentInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableQuoteDecline: t.procedure
    .input(type({ quoteId: 'number.integer', reason: 'string' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableQuotePricesUpdated: t.procedure
    .input(type({ quoteIds: 'number.integer[]' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableQuoteRequest: t.procedure
    .input(
      type({
        'comment?': 'string',
        'files?': type(NegotiableQuoteDataAttachmentContentInterfaceSchema).array(),
        quoteId: 'number.integer',
        quoteName: 'string',
      }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NegotiableQuoteSubmitToCustomer: t.procedure
    .input(
      type({
        'comment?': 'string',
        'files?': type(NegotiableQuoteDataAttachmentContentInterfaceSchema).array(),
        quoteId: 'number.integer',
      }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1NegotiableQuoteQuoteId: t.procedure
    .input(type({ quoteId: 'string', quote: QuoteDataCartInterfaceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NegotiableQuoteQuoteIdComments: t.procedure
    .input(type({ quoteId: 'number.integer' }))
    .output(
      type(NegotiableQuoteDataCommentInterfaceSchema)
        .array()
        .describe('An array of quote comments.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1NegotiableQuoteQuoteIdShippingMethod: t.procedure
    .input(
      type({
        quoteId: 'number.integer',
        shippingMethod: type('string').describe('The shipping method code.'),
      }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrderOrderIdInvoice: t.procedure
    .input(
      type({
        orderId: 'number.integer',
        'appendComment?': 'boolean',
        'arguments?': SalesDataInvoiceCreationArgumentsInterfaceSchema,
        'capture?': 'boolean',
        'comment?': SalesDataInvoiceCommentCreationInterfaceSchema,
        'items?': type(SalesDataInvoiceItemCreationInterfaceSchema).array(),
        'notify?': 'boolean',
      }),
    )
    .output(type('number.integer'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrderOrderIdRefund: t.procedure
    .input(
      type({
        orderId: 'number.integer',
        'appendComment?': 'boolean',
        'arguments?': SalesDataCreditmemoCreationArgumentsInterfaceSchema,
        'comment?': SalesDataCreditmemoCommentCreationInterfaceSchema,
        'items?': type(SalesDataCreditmemoItemCreationInterfaceSchema).array(),
        'notify?': 'boolean',
      }),
    )
    .output(type('number.integer'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrderOrderIdShip: t.procedure
    .input(
      type({
        orderId: 'number.integer',
        'appendComment?': 'boolean',
        'arguments?': SalesDataShipmentCreationArgumentsInterfaceSchema,
        'comment?': SalesDataShipmentCommentCreationInterfaceSchema,
        'items?': type(SalesDataShipmentItemCreationInterfaceSchema).array(),
        'notify?': 'boolean',
        'packages?': type(SalesDataShipmentPackageCreationInterfaceSchema).array(),
        'tracks?': type(SalesDataShipmentTrackCreationInterfaceSchema).array(),
      }),
    )
    .output(type('number.integer').describe('Id of created Shipment.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Orders: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(SalesDataOrderSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Orders: t.procedure
    .input(type({ entity: SalesDataOrderInterfaceSchema }))
    .output(SalesDataOrderInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrdersCreate: t.procedure
    .input(type({ entity: SalesDataOrderInterfaceSchema }))
    .output(SalesDataOrderInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersItems: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(SalesDataOrderItemSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersItemsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(SalesDataOrderItemInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(SalesDataOrderInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrdersIdCancel: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersIdComments: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(SalesDataOrderStatusHistorySearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrdersIdComments: t.procedure
    .input(
      type({ id: 'number.integer', statusHistory: SalesDataOrderStatusHistoryInterfaceSchema }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrdersIdEmails: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrdersIdHold: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersIdStatuses: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('string').describe('Order status.'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrdersIdUnhold: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrdersParentId: t.procedure
    .input(type({ parent_id: 'string', entity: SalesDataOrderAddressInterfaceSchema }))
    .output(SalesDataOrderAddressInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Products: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(CatalogDataProductSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Products: t.procedure
    .input(type({ product: CatalogDataProductInterfaceSchema, 'saveOptions?': 'boolean' }))
    .output(CatalogDataProductInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsRenderInfo: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
        storeId: 'number.integer',
        currencyCode: 'string',
      }),
    )
    .output(CatalogDataProductRenderSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsAttributeSets: t.procedure
    .input(type({ attributeSet: EavDataAttributeSetInterfaceSchema, skeletonId: 'number.integer' }))
    .output(EavDataAttributeSetInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsAttributeSetsAttributes: t.procedure
    .input(
      type({
        attributeCode: 'string',
        attributeGroupId: 'number.integer',
        attributeSetId: 'number.integer',
        sortOrder: 'number.integer',
      }),
    )
    .output(type('number.integer'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsAttributeSetsGroups: t.procedure
    .input(type({ group: EavDataAttributeGroupInterfaceSchema }))
    .output(EavDataAttributeGroupInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributeSetsGroupsList: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(EavDataAttributeGroupSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsAttributeSetsGroupsGroupId: t.procedure
    .input(type({ groupId: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributeSetsSetsList: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(EavDataAttributeSetSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributeSetsAttributeSetId: t.procedure
    .input(type({ attributeSetId: 'number.integer' }))
    .output(EavDataAttributeSetInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsAttributeSetsAttributeSetId: t.procedure
    .input(type({ attributeSetId: 'string', attributeSet: EavDataAttributeSetInterfaceSchema }))
    .output(EavDataAttributeSetInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsAttributeSetsAttributeSetId: t.procedure
    .input(type({ attributeSetId: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributeSetsAttributeSetIdAttributes: t.procedure
    .input(type({ attributeSetId: 'string' }))
    .output(type(CatalogDataProductAttributeInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsAttributeSetsAttributeSetIdAttributesAttributeCode: t.procedure
    .input(type({ attributeSetId: 'string', attributeCode: 'string' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsAttributeSetsAttributeSetIdGroups: t.procedure
    .input(type({ attributeSetId: 'string', group: EavDataAttributeGroupInterfaceSchema }))
    .output(EavDataAttributeGroupInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributes: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(CatalogDataProductAttributeSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsAttributes: t.procedure
    .input(type({ attribute: CatalogDataProductAttributeInterfaceSchema }))
    .output(CatalogDataProductAttributeInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributesTypes: t.procedure
    .output(type(CatalogDataProductAttributeTypeInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributesAttributeCode: t.procedure
    .input(type({ attributeCode: 'string' }))
    .output(CatalogDataProductAttributeInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsAttributesAttributeCode: t.procedure
    .input(type({ attributeCode: 'string', attribute: CatalogDataProductAttributeInterfaceSchema }))
    .output(CatalogDataProductAttributeInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsAttributesAttributeCode: t.procedure
    .input(type({ attributeCode: 'string' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsAttributesAttributeCodeOptions: t.procedure
    .input(type({ attributeCode: 'string' }))
    .output(type(EavDataAttributeOptionInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsAttributesAttributeCodeOptions: t.procedure
    .input(type({ attributeCode: 'string', option: EavDataAttributeOptionInterfaceSchema }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsAttributesAttributeCodeOptionsOptionId: t.procedure
    .input(type({ attributeCode: 'string', optionId: 'string' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsBasePrices: t.procedure
    .input(type({ prices: type(CatalogDataBasePriceInterfaceSchema).array() }))
    .output(type(CatalogDataPriceUpdateResultInterfaceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsBasePricesInformation: t.procedure
    .input(type({ skus: 'string[]' }))
    .output(type(CatalogDataBasePriceInterfaceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsCost: t.procedure
    .input(type({ prices: type(CatalogDataCostInterfaceSchema).array() }))
    .output(type(CatalogDataPriceUpdateResultInterfaceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsCostDelete: t.procedure
    .input(type({ skus: 'string[]' }))
    .output(type('boolean').describe('Will return True if deleted.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsCostInformation: t.procedure
    .input(type({ skus: 'string[]' }))
    .output(type(CatalogDataCostInterfaceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsDownloadableLinksSamplesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsDownloadableLinksId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsLinksTypes: t.procedure
    .output(type(CatalogDataProductLinkTypeInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsLinksTypeAttributes: t.procedure
    .input(type({ type: 'string' }))
    .output(type(CatalogDataProductLinkAttributeInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsMediaTypesAttributeSetName: t.procedure
    .input(type({ attributeSetName: 'string' }))
    .output(
      type(CatalogDataProductAttributeInterfaceSchema).array().describe('list of media attributes'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsOptions: t.procedure
    .input(type({ option: CatalogDataProductCustomOptionInterfaceSchema }))
    .output(CatalogDataProductCustomOptionInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsOptionsTypes: t.procedure
    .output(type(CatalogDataProductCustomOptionTypeInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsOptionsOptionId: t.procedure
    .input(type({ optionId: 'string', option: CatalogDataProductCustomOptionInterfaceSchema }))
    .output(CatalogDataProductCustomOptionInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSpecialPrice: t.procedure
    .input(type({ prices: type(CatalogDataSpecialPriceInterfaceSchema).array() }))
    .output(type(CatalogDataPriceUpdateResultInterfaceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSpecialPriceDelete: t.procedure
    .input(type({ prices: type(CatalogDataSpecialPriceInterfaceSchema).array() }))
    .output(type(CatalogDataPriceUpdateResultInterfaceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSpecialPriceInformation: t.procedure
    .input(type({ skus: 'string[]' }))
    .output(type(CatalogDataSpecialPriceInterfaceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsTierPrices: t.procedure
    .input(type({ prices: type(CatalogDataTierPriceInterfaceSchema).array() }))
    .output(type(CatalogDataPriceUpdateResultInterfaceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsTierPrices: t.procedure
    .input(type({ prices: type(CatalogDataTierPriceInterfaceSchema).array() }))
    .output(type(CatalogDataPriceUpdateResultInterfaceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsTierPricesDelete: t.procedure
    .input(type({ prices: type(CatalogDataTierPriceInterfaceSchema).array() }))
    .output(type(CatalogDataPriceUpdateResultInterfaceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsTierPricesInformation: t.procedure
    .input(type({ skus: 'string[]' }))
    .output(type(CatalogDataTierPriceInterfaceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsTypes: t.procedure
    .output(type(CatalogDataProductTypeInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsProductSkuStockItemsItemId: t.procedure
    .input(
      type({
        productSku: 'string',
        itemId: 'string',
        stockItem: CatalogInventoryDataStockItemInterfaceSchema,
      }),
    )
    .output(type('number.integer'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSku: t.procedure
    .input(
      type({
        sku: 'string',
        'editMode?': 'boolean',
        'storeId?': 'number.integer',
        'forceReload?': 'boolean',
      }),
    )
    .output(CatalogDataProductInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSku: t.procedure
    .input(
      type({
        sku: 'string',
        product: CatalogDataProductInterfaceSchema,
        'saveOptions?': 'boolean',
      }),
    )
    .output(CatalogDataProductInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSku: t.procedure
    .input(type({ sku: 'string' }))
    .output(type('boolean').describe('Will returned True if deleted'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuDownloadableLinks: t.procedure
    .input(type({ sku: 'string' }))
    .output(type(DownloadableDataLinkInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuDownloadableLinks: t.procedure
    .input(
      type({
        sku: 'string',
        'isGlobalScopeContent?': 'boolean',
        link: DownloadableDataLinkInterfaceSchema,
      }),
    )
    .output(type('number.integer'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuDownloadableLinksSamples: t.procedure
    .input(type({ sku: 'string' }))
    .output(type(DownloadableDataSampleInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuDownloadableLinksSamples: t.procedure
    .input(
      type({
        sku: 'string',
        'isGlobalScopeContent?': 'boolean',
        sample: DownloadableDataSampleInterfaceSchema,
      }),
    )
    .output(type('number.integer'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSkuDownloadableLinksSamplesId: t.procedure
    .input(
      type({
        sku: 'string',
        id: 'string',
        'isGlobalScopeContent?': 'boolean',
        sample: DownloadableDataSampleInterfaceSchema,
      }),
    )
    .output(type('number.integer'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSkuDownloadableLinksId: t.procedure
    .input(
      type({
        sku: 'string',
        id: 'string',
        'isGlobalScopeContent?': 'boolean',
        link: DownloadableDataLinkInterfaceSchema,
      }),
    )
    .output(type('number.integer'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuGroupPricesCustomerGroupIdTiers: t.procedure
    .input(type({ sku: 'string', customerGroupId: 'string' }))
    .output(type(CatalogDataProductTierPriceInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSkuGroupPricesCustomerGroupIdTiersQty: t.procedure
    .input(type({ sku: 'string', customerGroupId: 'string', qty: 'number' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuGroupPricesCustomerGroupIdTiersQtyPricePrice: t.procedure
    .input(type({ sku: 'string', customerGroupId: 'string', price: 'number', qty: 'number' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSkuLinks: t.procedure
    .input(type({ sku: 'string', entity: CatalogDataProductLinkInterfaceSchema }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuLinks: t.procedure
    .input(type({ sku: 'string', items: type(CatalogDataProductLinkInterfaceSchema).array() }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuLinksType: t.procedure
    .input(type({ sku: 'string', type: 'string' }))
    .output(type(CatalogDataProductLinkInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSkuLinksTypeLinkedProductSku: t.procedure
    .input(type({ sku: 'string', type: 'string', linkedProductSku: 'string' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuMedia: t.procedure
    .input(type({ sku: 'string' }))
    .output(type(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuMedia: t.procedure
    .input(
      type({ sku: 'string', entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema }),
    )
    .output(type('number.integer').describe('gallery entry ID'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuMediaEntryId: t.procedure
    .input(type({ sku: 'string', entryId: 'number.integer' }))
    .output(CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSkuMediaEntryId: t.procedure
    .input(
      type({
        sku: 'string',
        entryId: 'string',
        entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
      }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSkuMediaEntryId: t.procedure
    .input(type({ sku: 'string', entryId: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuOptions: t.procedure
    .input(type({ sku: 'string' }))
    .output(type(CatalogDataProductCustomOptionInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsSkuOptionsOptionId: t.procedure
    .input(type({ sku: 'string', optionId: 'number.integer' }))
    .output(CatalogDataProductCustomOptionInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSkuOptionsOptionId: t.procedure
    .input(type({ sku: 'string', optionId: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProductsSkuWebsites: t.procedure
    .input(
      type({ sku: 'string', productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
    )
    .output(
      type('boolean').describe('will returned True if website successfully assigned to product'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsSkuWebsites: t.procedure
    .input(
      type({ sku: 'string', productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema }),
    )
    .output(
      type('boolean').describe('will returned True if website successfully assigned to product'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsSkuWebsitesWebsiteId: t.procedure
    .input(type({ sku: 'string', websiteId: 'number.integer' }))
    .output(
      type('boolean').describe(
        'will returned True if website successfully unassigned from product',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RequisitionLists: t.procedure
    .input(type({ requisitionList: RequisitionListDataRequisitionListInterfaceSchema }))
    .output(RequisitionListDataRequisitionListInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Returns: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(RmaDataRmaSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Returns: t.procedure
    .input(type({ rmaDataObject: RmaDataRmaInterfaceSchema }))
    .output(RmaDataRmaInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(RmaDataRmaInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReturnsId: t.procedure
    .input(type({ id: 'string', rmaDataObject: RmaDataRmaInterfaceSchema }))
    .output(RmaDataRmaInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReturnsId: t.procedure
    .input(type({ id: 'string', rmaDataObject: RmaDataRmaInterfaceSchema }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsIdComments: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(RmaDataCommentSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReturnsIdComments: t.procedure
    .input(type({ id: 'string', data: RmaDataCommentInterfaceSchema }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsIdLabels: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsIdTrackingNumbers: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(RmaDataTrackSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReturnsIdTrackingNumbers: t.procedure
    .input(type({ id: 'number.integer', track: RmaDataTrackInterfaceSchema }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReturnsIdTrackingNumbersTrackId: t.procedure
    .input(type({ id: 'number.integer', trackId: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsAttributeMetadata: t.procedure
    .output(type(CustomerDataAttributeMetadataInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsAttributeMetadataCustom: t.procedure
    .input(type({ 'dataObjectClassName?': 'string' }))
    .output(type(FrameworkMetadataObjectInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsAttributeMetadataFormFormCode: t.procedure
    .input(type({ formCode: 'string' }))
    .output(type(CustomerDataAttributeMetadataInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReturnsAttributeMetadataAttributeCode: t.procedure
    .input(type({ attributeCode: 'string' }))
    .output(CustomerDataAttributeMetadataInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RewardMineUseReward: t.procedure.output(type('boolean')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SalesRules: t.procedure
    .input(type({ rule: SalesRuleDataRuleInterfaceSchema }))
    .output(SalesRuleDataRuleInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SalesRulesSearch: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(SalesRuleDataRuleSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SalesRulesRuleId: t.procedure
    .input(type({ ruleId: 'number.integer' }))
    .output(SalesRuleDataRuleInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SalesRulesRuleId: t.procedure
    .input(type({ ruleId: 'string', rule: SalesRuleDataRuleInterfaceSchema }))
    .output(SalesRuleDataRuleInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SalesRulesRuleId: t.procedure
    .input(type({ ruleId: 'number.integer' }))
    .output(type('boolean').describe('true on success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Search: t.procedure
    .input(
      type({
        'searchCriteria[requestName]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(FrameworkSearchSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalog: t.procedure
    .input(type({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }))
    .output(type('number.integer'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedCatalog: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(SharedCatalogDataSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SharedCatalogId: t.procedure
    .input(type({ id: 'string', sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema }))
    .output(type('number.integer'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogIdAssignCategories: t.procedure
    .input(
      type({ id: 'number.integer', categories: type(CatalogDataCategoryInterfaceSchema).array() }),
    )
    .output(type('boolean').describe('true on success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogIdAssignProducts: t.procedure
    .input(
      type({ id: 'number.integer', products: type(CatalogDataProductInterfaceSchema).array() }),
    )
    .output(type('boolean').describe('true on success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedCatalogIdCategories: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('number.integer[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedCatalogIdProducts: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogIdUnassignCategories: t.procedure
    .input(
      type({ id: 'number.integer', categories: type(CatalogDataCategoryInterfaceSchema).array() }),
    )
    .output(type('boolean').describe('true on success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogIdUnassignProducts: t.procedure
    .input(
      type({ id: 'number.integer', products: type(CatalogDataProductInterfaceSchema).array() }),
    )
    .output(type('boolean').describe('true on success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedCatalogSharedCatalogId: t.procedure
    .input(type({ sharedCatalogId: 'number.integer' }))
    .output(SharedCatalogDataSharedCatalogInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SharedCatalogSharedCatalogId: t.procedure
    .input(type({ sharedCatalogId: 'number.integer' }))
    .output(type('boolean').describe('true on success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogSharedCatalogIdAssignCompanies: t.procedure
    .input(
      type({
        sharedCatalogId: 'number.integer',
        companies: type(CompanyDataCompanyInterfaceSchema).array(),
      }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedCatalogSharedCatalogIdCompanies: t.procedure
    .input(type({ sharedCatalogId: 'number.integer' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SharedCatalogSharedCatalogIdUnassignCompanies: t.procedure
    .input(
      type({
        sharedCatalogId: 'number.integer',
        companies: type(CompanyDataCompanyInterfaceSchema).array(),
      }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Shipment: t.procedure
    .input(type({ entity: SalesDataShipmentInterfaceSchema }))
    .output(SalesDataShipmentInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShipmentTrack: t.procedure
    .input(type({ entity: SalesDataShipmentTrackInterfaceSchema }))
    .output(SalesDataShipmentTrackInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ShipmentTrackId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShipmentId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(SalesDataShipmentInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShipmentIdComments: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(SalesDataShipmentCommentSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShipmentIdComments: t.procedure
    .input(type({ id: 'string', entity: SalesDataShipmentCommentInterfaceSchema }))
    .output(SalesDataShipmentCommentInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShipmentIdEmails: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShipmentIdLabel: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('string').describe('Shipment label.'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Shipments: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(SalesDataShipmentSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StockItemsLowStock: t.procedure
    .input(
      type({
        scopeId: 'number.integer',
        qty: 'number',
        'currentPage?': 'number.integer',
        'pageSize?': 'number.integer',
      }),
    )
    .output(CatalogInventoryDataStockItemCollectionInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StockItemsProductSku: t.procedure
    .input(type({ productSku: 'string', 'scopeId?': 'number.integer' }))
    .output(CatalogInventoryDataStockItemInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StockStatusesProductSku: t.procedure
    .input(type({ productSku: 'string', 'scopeId?': 'number.integer' }))
    .output(CatalogInventoryDataStockStatusInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StoreStoreConfigs: t.procedure
    .input(type({ 'storeCodes?': 'string[]' }))
    .output(type(StoreDataStoreConfigInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StoreStoreGroups: t.procedure
    .output(type(StoreDataGroupInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StoreStoreViews: t.procedure
    .output(type(StoreDataStoreInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StoreWebsites: t.procedure
    .output(type(StoreDataWebsiteInterfaceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TaxClasses: t.procedure
    .input(type({ taxClass: TaxDataTaxClassInterfaceSchema }))
    .output(type('string').describe('id for the newly created Tax class'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxClassesSearch: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(TaxDataTaxClassSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TaxClassesClassId: t.procedure
    .input(type({ classId: 'string', taxClass: TaxDataTaxClassInterfaceSchema }))
    .output(type('string').describe('id for the newly created Tax class'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxClassesTaxClassId: t.procedure
    .input(type({ taxClassId: 'number.integer' }))
    .output(TaxDataTaxClassInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TaxClassesTaxClassId: t.procedure
    .input(type({ taxClassId: 'number.integer' }))
    .output(type('boolean').describe('True if the tax class was deleted, false otherwise'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TaxRates: t.procedure
    .input(type({ taxRate: TaxDataTaxRateInterfaceSchema }))
    .output(TaxDataTaxRateInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TaxRates: t.procedure
    .input(type({ taxRate: TaxDataTaxRateInterfaceSchema }))
    .output(TaxDataTaxRateInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxRatesSearch: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(TaxDataTaxRateSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxRatesRateId: t.procedure
    .input(type({ rateId: 'number.integer' }))
    .output(TaxDataTaxRateInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TaxRatesRateId: t.procedure
    .input(type({ rateId: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TaxRules: t.procedure
    .input(type({ rule: TaxDataTaxRuleInterfaceSchema }))
    .output(TaxDataTaxRuleInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TaxRules: t.procedure
    .input(type({ rule: TaxDataTaxRuleInterfaceSchema }))
    .output(TaxDataTaxRuleInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxRulesSearch: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(TaxDataTaxRuleSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxRulesRuleId: t.procedure
    .input(type({ ruleId: 'number.integer' }))
    .output(TaxDataTaxRuleInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TaxRulesRuleId: t.procedure
    .input(type({ ruleId: 'number.integer' }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Team: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(CompanyDataTeamSearchResultsInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TeamCompanyId: t.procedure
    .input(type({ companyId: 'number.integer', team: CompanyDataTeamInterfaceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamTeamId: t.procedure
    .input(type({ teamId: 'number.integer' }))
    .output(CompanyDataTeamInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TeamTeamId: t.procedure
    .input(type({ teamId: 'string', team: CompanyDataTeamInterfaceSchema }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TeamTeamId: t.procedure.input(type({ teamId: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1TemandoRmaRmaIdShipments: t.procedure
    .input(type({ rmaId: 'number.integer', returnShipmentIds: 'string[]' }))
    .output(type('number.integer').describe('Number of successfully assigned shipment IDs.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Transactions: t.procedure
    .input(
      type({
        'searchCriteria[filterGroups][0][filters][0][field]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][value]?': 'string',
        'searchCriteria[filterGroups][0][filters][0][conditionType]?': 'string',
        'searchCriteria[sortOrders][0][field]?': 'string',
        'searchCriteria[sortOrders][0][direction]?': 'string',
        'searchCriteria[pageSize]?': 'number.integer',
        'searchCriteria[currentPage]?': 'number.integer',
      }),
    )
    .output(SalesDataTransactionSearchResultInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransactionsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(SalesDataTransactionInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorldpayGuestCartsCartIdPaymentInformation: t.procedure
    .input(
      type({
        cartId: 'string',
        'billingAddress?': QuoteDataAddressInterfaceSchema,
        email: 'string',
        paymentMethod: QuoteDataPaymentInterfaceSchema,
      }),
    )
    .output(type('number.integer').describe('Order ID.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
