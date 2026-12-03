import { t, type UnwrapSchema } from 'elysia'
import {
  BundleDataLinkInterfaceSchema,
  BundleDataOptionInterfaceSchema,
  BundleDataOptionTypeInterfaceSchema,
  CatalogDataBasePriceInterfaceSchema,
  CatalogDataCategoryInterfaceSchema,
  CatalogDataCategoryProductLinkInterfaceSchema,
  CatalogDataCostInterfaceSchema,
  CatalogDataPriceUpdateResultInterfaceSchema,
  CatalogDataProductAttributeInterfaceSchema,
  CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
  CatalogDataProductAttributeTypeInterfaceSchema,
  CatalogDataProductCustomOptionInterfaceSchema,
  CatalogDataProductCustomOptionTypeInterfaceSchema,
  CatalogDataProductInterfaceSchema,
  CatalogDataProductLinkAttributeInterfaceSchema,
  CatalogDataProductLinkInterfaceSchema,
  CatalogDataProductLinkTypeInterfaceSchema,
  CatalogDataProductTierPriceInterfaceSchema,
  CatalogDataProductTypeInterfaceSchema,
  CatalogDataProductWebsiteLinkInterfaceSchema,
  CatalogDataSpecialPriceInterfaceSchema,
  CatalogDataTierPriceInterfaceSchema,
  CatalogInventoryDataStockItemInterfaceSchema,
  CheckoutAgreementsDataAgreementInterfaceSchema,
  CheckoutDataShippingInformationInterfaceSchema,
  CheckoutDataTotalsInformationInterfaceSchema,
  CmsDataBlockInterfaceSchema,
  CmsDataPageInterfaceSchema,
  CompanyCreditDataCreditBalanceOptionsInterfaceSchema,
  CompanyCreditDataCreditLimitInterfaceSchema,
  CompanyDataCompanyInterfaceSchema,
  CompanyDataHierarchyInterfaceSchema,
  CompanyDataRoleInterfaceSchema,
  CompanyDataTeamInterfaceSchema,
  ConfigurableProductDataOptionInterfaceSchema,
  CustomerDataAttributeMetadataInterfaceSchema,
  CustomerDataCustomerInterfaceSchema,
  CustomerDataGroupInterfaceSchema,
  DirectoryDataCountryInformationInterfaceSchema,
  DownloadableDataLinkInterfaceSchema,
  DownloadableDataSampleInterfaceSchema,
  EavDataAttributeGroupInterfaceSchema,
  EavDataAttributeOptionInterfaceSchema,
  EavDataAttributeSetInterfaceSchema,
  FrameworkAttributeInterfaceSchema,
  FrameworkMetadataObjectInterfaceSchema,
  GiftCardAccountDataGiftCardAccountInterfaceSchema,
  GiftMessageDataMessageInterfaceSchema,
  GiftWrappingDataWrappingInterfaceSchema,
  NegotiableQuoteDataAttachmentContentInterfaceSchema,
  NegotiableQuoteDataCommentInterfaceSchema,
  QuoteDataAddressInterfaceSchema,
  QuoteDataCartInterfaceSchema,
  QuoteDataCartItemInterfaceSchema,
  QuoteDataPaymentInterfaceSchema,
  QuoteDataPaymentMethodInterfaceSchema,
  QuoteDataShippingMethodInterfaceSchema,
  QuoteDataTotalsAdditionalDataInterfaceSchema,
  RequisitionListDataRequisitionListInterfaceSchema,
  RmaDataCommentInterfaceSchema,
  RmaDataRmaInterfaceSchema,
  RmaDataTrackInterfaceSchema,
  SalesDataCreditmemoCommentCreationInterfaceSchema,
  SalesDataCreditmemoCommentInterfaceSchema,
  SalesDataCreditmemoCreationArgumentsInterfaceSchema,
  SalesDataCreditmemoInterfaceSchema,
  SalesDataCreditmemoItemCreationInterfaceSchema,
  SalesDataInvoiceCommentCreationInterfaceSchema,
  SalesDataInvoiceCommentInterfaceSchema,
  SalesDataInvoiceCreationArgumentsInterfaceSchema,
  SalesDataInvoiceInterfaceSchema,
  SalesDataInvoiceItemCreationInterfaceSchema,
  SalesDataOrderAddressInterfaceSchema,
  SalesDataOrderInterfaceSchema,
  SalesDataOrderStatusHistoryInterfaceSchema,
  SalesDataShipmentCommentCreationInterfaceSchema,
  SalesDataShipmentCommentInterfaceSchema,
  SalesDataShipmentCreationArgumentsInterfaceSchema,
  SalesDataShipmentInterfaceSchema,
  SalesDataShipmentItemCreationInterfaceSchema,
  SalesDataShipmentPackageCreationInterfaceSchema,
  SalesDataShipmentTrackCreationInterfaceSchema,
  SalesDataShipmentTrackInterfaceSchema,
  SalesRuleDataCouponGenerationSpecInterfaceSchema,
  SalesRuleDataCouponInterfaceSchema,
  SalesRuleDataRuleInterfaceSchema,
  SharedCatalogDataSharedCatalogInterfaceSchema,
  StoreDataGroupInterfaceSchema,
  StoreDataStoreConfigInterfaceSchema,
  StoreDataStoreInterfaceSchema,
  StoreDataWebsiteInterfaceSchema,
  TaxDataTaxClassInterfaceSchema,
  TaxDataTaxRateInterfaceSchema,
  TaxDataTaxRuleInterfaceSchema,
  TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema,
} from '../../components/schemas'

export const V1Model = {
  customerAddressRepositoryV1DeleteByIdDeleteParams: t.Object({
    addressId: t.Integer({ maximum: 9007199254740991 }),
  }),
  customerAddressRepositoryV1DeleteByIdDeleteResponse200: t.Boolean({
    description: 'true on success',
  }),
  amazonPaymentAddressManagementV1GetBillingAddressPutParams: t.Object({
    amazonOrderReferenceId: t.String(),
  }),
  amazonPaymentAddressManagementV1GetBillingAddressPutBody: t.Object({
    addressConsentToken: t.String(),
  }),
  amazonPaymentAddressManagementV1GetBillingAddressPutResponse200: t.String(),
  amazonPaymentAddressManagementV1GetShippingAddressPutParams: t.Object({
    amazonOrderReferenceId: t.String(),
  }),
  amazonPaymentAddressManagementV1GetShippingAddressPutBody: t.Object({
    addressConsentToken: t.String(),
  }),
  amazonPaymentAddressManagementV1GetShippingAddressPutResponse200: t.String(),
  customerCustomerMetadataV1GetAllAttributesMetadataGetResponse200: t.Array(
    CustomerDataAttributeMetadataInterfaceSchema,
  ),
  customerCustomerMetadataV1GetAttributeMetadataGetParams: t.Object({ attributeCode: t.String() }),
  customerCustomerMetadataV1GetCustomAttributesMetadataGetQuery: t.Object({
    dataInterfaceName: t.Optional(t.String()),
  }),
  customerCustomerMetadataV1GetCustomAttributesMetadataGetResponse200: t.Array(
    CustomerDataAttributeMetadataInterfaceSchema,
  ),
  customerCustomerMetadataV1GetAttributesGetParams: t.Object({ formCode: t.String() }),
  customerCustomerMetadataV1GetAttributesGetResponse200: t.Array(
    CustomerDataAttributeMetadataInterfaceSchema,
  ),
  customerAddressMetadataV1GetAllAttributesMetadataGetResponse200: t.Array(
    CustomerDataAttributeMetadataInterfaceSchema,
  ),
  customerAddressMetadataV1GetAttributeMetadataGetParams: t.Object({ attributeCode: t.String() }),
  customerAddressMetadataV1GetCustomAttributesMetadataGetQuery: t.Object({
    dataInterfaceName: t.Optional(t.String()),
  }),
  customerAddressMetadataV1GetCustomAttributesMetadataGetResponse200: t.Array(
    CustomerDataAttributeMetadataInterfaceSchema,
  ),
  customerAddressMetadataV1GetAttributesGetParams: t.Object({ formCode: t.String() }),
  customerAddressMetadataV1GetAttributesGetResponse200: t.Array(
    CustomerDataAttributeMetadataInterfaceSchema,
  ),
  asynchronousOperationsBulkStatusV1GetBulkDetailedStatusGetParams: t.Object({
    bulkUuid: t.String(),
  }),
  asynchronousOperationsBulkStatusV1GetOperationsCountByBulkIdAndStatusGetParams: t.Object({
    bulkUuid: t.String(),
    status: t.Integer({ maximum: 9007199254740991 }),
  }),
  asynchronousOperationsBulkStatusV1GetOperationsCountByBulkIdAndStatusGetResponse200: t.Integer({
    maximum: 9007199254740991,
  }),
  asynchronousOperationsBulkStatusV1GetBulkShortStatusGetParams: t.Object({ bulkUuid: t.String() }),
  bundleProductOptionManagementV1SavePostBody: t.Object({
    option: BundleDataOptionInterfaceSchema,
  }),
  bundleProductOptionManagementV1SavePostResponse200: t.Integer({ maximum: 9007199254740991 }),
  bundleProductOptionTypeListV1GetItemsGetResponse200: t.Array(BundleDataOptionTypeInterfaceSchema),
  bundleProductOptionManagementV1SavePutParams: t.Object({ optionId: t.String() }),
  bundleProductOptionManagementV1SavePutBody: t.Object({ option: BundleDataOptionInterfaceSchema }),
  bundleProductOptionManagementV1SavePutResponse200: t.Integer({ maximum: 9007199254740991 }),
  bundleProductLinkManagementV1GetChildrenGetParams: t.Object({ productSku: t.String() }),
  bundleProductLinkManagementV1GetChildrenGetQuery: t.Object({
    optionId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  bundleProductLinkManagementV1GetChildrenGetResponse200: t.Array(BundleDataLinkInterfaceSchema),
  bundleProductLinkManagementV1SaveChildPutParams: t.Object({
    productSku: t.String(),
    optionId: t.String(),
  }),
  bundleProductLinkManagementV1SaveChildPutBody: t.Object({
    linkedProduct: BundleDataLinkInterfaceSchema,
  }),
  bundleProductLinkManagementV1SaveChildPutResponse200: t.Boolean(),
  bundleProductLinkManagementV1AddChildByProductSkuPostParams: t.Object({
    productSku: t.String(),
    optionId: t.Integer({ maximum: 9007199254740991 }),
  }),
  bundleProductLinkManagementV1AddChildByProductSkuPostBody: t.Object({
    linkedProduct: BundleDataLinkInterfaceSchema,
  }),
  bundleProductLinkManagementV1AddChildByProductSkuPostResponse200: t.Integer({
    maximum: 9007199254740991,
  }),
  bundleProductOptionRepositoryV1GetListGetParams: t.Object({ productSku: t.String() }),
  bundleProductOptionRepositoryV1GetListGetResponse200: t.Array(BundleDataOptionInterfaceSchema),
  bundleProductOptionRepositoryV1GetGetParams: t.Object({
    productSku: t.String(),
    optionId: t.Integer({ maximum: 9007199254740991 }),
  }),
  bundleProductOptionRepositoryV1DeleteByIdDeleteParams: t.Object({
    productSku: t.String(),
    optionId: t.Integer({ maximum: 9007199254740991 }),
  }),
  bundleProductOptionRepositoryV1DeleteByIdDeleteResponse200: t.Boolean(),
  bundleProductLinkManagementV1RemoveChildDeleteParams: t.Object({
    productSku: t.String(),
    optionId: t.Integer({ maximum: 9007199254740991 }),
    childSku: t.String(),
  }),
  bundleProductLinkManagementV1RemoveChildDeleteResponse200: t.Boolean(),
  quoteCartManagementV1CreateEmptyCartPostResponse200: t.Integer({
    maximum: 9007199254740991,
    description: 'Cart ID.',
  }),
  giftCardAccountGuestGiftCardAccountManagementV1CheckGiftCardGetParams: t.Object({
    cartId: t.String(),
    giftCardCode: t.String(),
  }),
  giftCardAccountGuestGiftCardAccountManagementV1CheckGiftCardGetResponse200: t.Number(),
  giftCardAccountGuestGiftCardAccountManagementV1AddGiftCardPostParams: t.Object({
    cartId: t.String(),
  }),
  giftCardAccountGuestGiftCardAccountManagementV1AddGiftCardPostBody: t.Object({
    giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
  }),
  giftCardAccountGuestGiftCardAccountManagementV1AddGiftCardPostResponse200: t.Boolean(),
  giftCardAccountGuestGiftCardAccountManagementV1DeleteByQuoteIdDeleteParams: t.Object({
    cartId: t.String(),
    giftCardCode: t.String(),
  }),
  giftCardAccountGuestGiftCardAccountManagementV1DeleteByQuoteIdDeleteResponse200: t.Boolean(),
  checkoutAgreementsCheckoutAgreementsRepositoryV1GetListGetResponse200: t.Array(
    CheckoutAgreementsDataAgreementInterfaceSchema,
  ),
  quoteCartRepositoryV1SavePutBody: t.Object({ quote: QuoteDataCartInterfaceSchema }),
  quoteCartManagementV1CreateEmptyCartForCustomerPostResponse200: t.Integer({
    maximum: 9007199254740991,
    description:
      'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
  }),
  customerBalanceBalanceManagementFromQuoteV1ApplyPostResponse200: t.Boolean(),
  customerBalanceBalanceManagementFromQuoteV1UnapplyPostResponse200: t.Boolean(),
  quoteBillingAddressManagementV1AssignPostBody: t.Object({
    address: QuoteDataAddressInterfaceSchema,
    useForShipping: t.Optional(t.Boolean()),
  }),
  quoteBillingAddressManagementV1AssignPostResponse200: t.Integer({
    maximum: 9007199254740991,
    description: 'Address ID.',
  }),
  giftCardAccountGiftCardAccountManagementV1CheckGiftCardGetParams: t.Object({
    giftCardCode: t.String(),
  }),
  giftCardAccountGiftCardAccountManagementV1CheckGiftCardGetResponse200: t.Number(),
  temandoShippingQuoteCartCheckoutFieldManagementV1SaveCheckoutFieldsPostBody: t.Object({
    serviceSelection: t.Array(FrameworkAttributeInterfaceSchema),
  }),
  quoteCartTotalManagementV1CollectTotalsPutBody: t.Object({
    additionalData: t.Optional(QuoteDataTotalsAdditionalDataInterfaceSchema),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
    shippingCarrierCode: t.Optional(t.String({ description: 'The carrier code.' })),
    shippingMethodCode: t.Optional(t.String({ description: 'The shipping method code.' })),
  }),
  temandoShippingCollectionPointCartCollectionPointManagementV1SaveSearchRequestPutBody: t.Object({
    countryId: t.String(),
    postcode: t.String(),
  }),
  temandoShippingCollectionPointCartCollectionPointManagementV1DeleteSearchRequestDeleteResponse200:
    t.Boolean(),
  temandoShippingCollectionPointCartCollectionPointManagementV1GetCollectionPointsGetResponse200:
    t.Array(TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema),
  temandoShippingCollectionPointCartCollectionPointManagementV1SelectCollectionPointPostBody:
    t.Object({ entityId: t.Integer({ maximum: 9007199254740991 }) }),
  temandoShippingCollectionPointCartCollectionPointManagementV1SelectCollectionPointPostResponse200:
    t.Boolean(),
  quoteCouponManagementV1GetGetResponse200: t.String({ description: 'The coupon code data.' }),
  quoteCouponManagementV1RemoveDeleteResponse200: t.Boolean(),
  quoteCouponManagementV1SetPutParams: t.Object({ couponCode: t.String() }),
  quoteCouponManagementV1SetPutResponse200: t.Boolean(),
  temandoShippingQuoteCartDeliveryOptionManagementV1SavePostBody: t.Object({
    selectedOption: t.String(),
  }),
  quoteShipmentEstimationV1EstimateByExtendedAddressPostBody: t.Object({
    address: QuoteDataAddressInterfaceSchema,
  }),
  quoteShipmentEstimationV1EstimateByExtendedAddressPostResponse200: t.Array(
    QuoteDataShippingMethodInterfaceSchema,
    { description: 'An array of shipping methods' },
  ),
  quoteShippingMethodManagementV1EstimateByAddressIdPostBody: t.Object({
    addressId: t.Integer({ maximum: 9007199254740991, description: 'The estimate address id' }),
  }),
  quoteShippingMethodManagementV1EstimateByAddressIdPostResponse200: t.Array(
    QuoteDataShippingMethodInterfaceSchema,
    { description: 'An array of shipping methods.' },
  ),
  giftMessageCartRepositoryV1SavePostBody: t.Object({
    giftMessage: GiftMessageDataMessageInterfaceSchema,
  }),
  giftMessageCartRepositoryV1SavePostResponse200: t.Boolean(),
  giftMessageItemRepositoryV1GetGetParams: t.Object({
    itemId: t.Integer({ maximum: 9007199254740991 }),
  }),
  giftMessageItemRepositoryV1SavePostParams: t.Object({
    itemId: t.Integer({ maximum: 9007199254740991 }),
  }),
  giftMessageItemRepositoryV1SavePostBody: t.Object({
    giftMessage: GiftMessageDataMessageInterfaceSchema,
  }),
  giftMessageItemRepositoryV1SavePostResponse200: t.Boolean(),
  giftCardAccountGiftCardAccountManagementV1SaveByQuoteIdPostBody: t.Object({
    giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
  }),
  giftCardAccountGiftCardAccountManagementV1SaveByQuoteIdPostResponse200: t.Boolean(),
  giftCardAccountGiftCardAccountManagementV1DeleteByQuoteIdDeleteParams: t.Object({
    giftCardCode: t.String(),
  }),
  giftCardAccountGiftCardAccountManagementV1DeleteByQuoteIdDeleteResponse200: t.Boolean(),
  quoteCartItemRepositoryV1GetListGetResponse200: t.Array(QuoteDataCartItemInterfaceSchema, {
    description: 'Array of items.',
  }),
  quoteCartItemRepositoryV1SavePostBody: t.Object({ cartItem: QuoteDataCartItemInterfaceSchema }),
  quoteCartItemRepositoryV1SavePutParams: t.Object({ itemId: t.String() }),
  quoteCartItemRepositoryV1SavePutBody: t.Object({ cartItem: QuoteDataCartItemInterfaceSchema }),
  quoteCartItemRepositoryV1DeleteByIdDeleteParams: t.Object({
    itemId: t.Integer({ maximum: 9007199254740991 }),
  }),
  quoteCartItemRepositoryV1DeleteByIdDeleteResponse200: t.Boolean(),
  quoteCartManagementV1PlaceOrderPutBody: t.Object({
    paymentMethod: t.Optional(QuoteDataPaymentInterfaceSchema),
  }),
  quoteCartManagementV1PlaceOrderPutResponse200: t.Integer({
    maximum: 9007199254740991,
    description: 'Order ID.',
  }),
  checkoutPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostBody: t.Object({
    billingAddress: t.Optional(QuoteDataAddressInterfaceSchema),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
  }),
  checkoutPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostResponse200:
    t.Integer({ maximum: 9007199254740991, description: 'Order ID.' }),
  quotePaymentMethodManagementV1GetListGetResponse200: t.Array(
    QuoteDataPaymentMethodInterfaceSchema,
    { description: 'Array of payment methods.' },
  ),
  quotePaymentMethodManagementV1SetPutBody: t.Object({ method: QuoteDataPaymentInterfaceSchema }),
  quotePaymentMethodManagementV1SetPutResponse200: t.String({
    description: 'redirect url or error message.',
  }),
  checkoutPaymentInformationManagementV1SavePaymentInformationPostBody: t.Object({
    billingAddress: t.Optional(QuoteDataAddressInterfaceSchema),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
  }),
  checkoutPaymentInformationManagementV1SavePaymentInformationPostResponse200: t.Integer({
    maximum: 9007199254740991,
    description: 'Order ID.',
  }),
  checkoutShippingInformationManagementV1SaveAddressInformationPostBody: t.Object({
    addressInformation: CheckoutDataShippingInformationInterfaceSchema,
  }),
  quoteShippingMethodManagementV1GetListGetResponse200: t.Array(
    QuoteDataShippingMethodInterfaceSchema,
    { description: 'An array of shipping methods.' },
  ),
  checkoutTotalsInformationManagementV1CalculatePostBody: t.Object({
    addressInformation: CheckoutDataTotalsInformationInterfaceSchema,
  }),
  quoteCartRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  quoteCartRepositoryV1GetGetParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
  }),
  quoteCartManagementV1AssignCustomerPutParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
  }),
  quoteCartManagementV1AssignCustomerPutBody: t.Object({
    customerId: t.Integer({ maximum: 9007199254740991, description: 'The customer ID.' }),
    storeId: t.Integer({ maximum: 9007199254740991 }),
  }),
  quoteCartManagementV1AssignCustomerPutResponse200: t.Boolean(),
  getV1CartsByQuoteIdBillingAddressParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
  }),
  postV1CartsByQuoteIdBillingAddressParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
  }),
  postV1CartsByQuoteIdBillingAddressBody: t.Object({
    address: QuoteDataAddressInterfaceSchema,
    useForShipping: t.Optional(t.Boolean()),
  }),
  postV1CartsByQuoteIdBillingAddressResponse200: t.Integer({
    maximum: 9007199254740991,
    description: 'Address ID.',
  }),
  getV1CartsByQuoteIdCouponsParams: t.Object({ quoteId: t.Integer({ maximum: 9007199254740991 }) }),
  getV1CartsByQuoteIdCouponsResponse200: t.String({ description: 'The coupon code data.' }),
  deleteV1CartsByQuoteIdCouponsParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteV1CartsByQuoteIdCouponsResponse200: t.Boolean(),
  putV1CartsByQuoteIdCouponsByCouponCodeParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
    couponCode: t.String(),
  }),
  putV1CartsByQuoteIdCouponsByCouponCodeResponse200: t.Boolean(),
  postV1CartsByQuoteIdEstimateShippingMethodsParams: t.Object({ quoteId: t.String() }),
  postV1CartsByQuoteIdEstimateShippingMethodsBody: t.Object({
    address: QuoteDataAddressInterfaceSchema,
  }),
  postV1CartsByQuoteIdEstimateShippingMethodsResponse200: t.Array(
    QuoteDataShippingMethodInterfaceSchema,
    { description: 'An array of shipping methods' },
  ),
  postV1CartsByQuoteIdEstimateShippingMethodsByAddressIdParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
  }),
  postV1CartsByQuoteIdEstimateShippingMethodsByAddressIdBody: t.Object({
    addressId: t.Integer({ maximum: 9007199254740991, description: 'The estimate address id' }),
  }),
  postV1CartsByQuoteIdEstimateShippingMethodsByAddressIdResponse200: t.Array(
    QuoteDataShippingMethodInterfaceSchema,
    { description: 'An array of shipping methods.' },
  ),
  getV1CartsByQuoteIdGiftMessageParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
  }),
  postV1CartsByQuoteIdGiftMessageParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
  }),
  postV1CartsByQuoteIdGiftMessageBody: t.Object({
    giftMessage: GiftMessageDataMessageInterfaceSchema,
  }),
  postV1CartsByQuoteIdGiftMessageResponse200: t.Boolean(),
  getV1CartsByQuoteIdGiftMessageByItemIdParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
    itemId: t.Integer({ maximum: 9007199254740991 }),
  }),
  postV1CartsByQuoteIdGiftMessageByItemIdParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
    itemId: t.Integer({ maximum: 9007199254740991 }),
  }),
  postV1CartsByQuoteIdGiftMessageByItemIdBody: t.Object({
    giftMessage: GiftMessageDataMessageInterfaceSchema,
  }),
  postV1CartsByQuoteIdGiftMessageByItemIdResponse200: t.Boolean(),
  giftCardAccountGiftCardAccountManagementV1SaveByQuoteIdPutParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
  }),
  giftCardAccountGiftCardAccountManagementV1SaveByQuoteIdPutBody: t.Object({
    giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
  }),
  giftCardAccountGiftCardAccountManagementV1SaveByQuoteIdPutResponse200: t.Boolean(),
  deleteV1CartsByQuoteIdGiftCardsByGiftCardCodeParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
    giftCardCode: t.String(),
  }),
  deleteV1CartsByQuoteIdGiftCardsByGiftCardCodeResponse200: t.Boolean(),
  getV1CartsByQuoteIdItemsParams: t.Object({ quoteId: t.Integer({ maximum: 9007199254740991 }) }),
  getV1CartsByQuoteIdItemsResponse200: t.Array(QuoteDataCartItemInterfaceSchema, {
    description: 'Array of items.',
  }),
  putV1CartsByQuoteIdItemsByItemIdParams: t.Object({ quoteId: t.String(), itemId: t.String() }),
  putV1CartsByQuoteIdItemsByItemIdBody: t.Object({ cartItem: QuoteDataCartItemInterfaceSchema }),
  deleteV1CartsByQuoteIdItemsByItemIdParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
    itemId: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteV1CartsByQuoteIdItemsByItemIdResponse200: t.Boolean(),
  putV1CartsByQuoteIdOrderParams: t.Object({ quoteId: t.Integer({ maximum: 9007199254740991 }) }),
  putV1CartsByQuoteIdOrderBody: t.Object({
    paymentMethod: t.Optional(QuoteDataPaymentInterfaceSchema),
  }),
  putV1CartsByQuoteIdOrderResponse200: t.Integer({
    maximum: 9007199254740991,
    description: 'Order ID.',
  }),
  getV1CartsByQuoteIdPaymentMethodsParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
  }),
  getV1CartsByQuoteIdPaymentMethodsResponse200: t.Array(QuoteDataPaymentMethodInterfaceSchema, {
    description: 'Array of payment methods.',
  }),
  getV1CartsByQuoteIdSelectedPaymentMethodParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
  }),
  putV1CartsByQuoteIdSelectedPaymentMethodParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
  }),
  putV1CartsByQuoteIdSelectedPaymentMethodBody: t.Object({
    method: QuoteDataPaymentInterfaceSchema,
  }),
  putV1CartsByQuoteIdSelectedPaymentMethodResponse200: t.String({
    description: 'redirect url or error message.',
  }),
  postV1CartsByQuoteIdShippingInformationParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
  }),
  postV1CartsByQuoteIdShippingInformationBody: t.Object({
    addressInformation: CheckoutDataShippingInformationInterfaceSchema,
  }),
  getV1CartsByQuoteIdShippingMethodsParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
  }),
  getV1CartsByQuoteIdShippingMethodsResponse200: t.Array(QuoteDataShippingMethodInterfaceSchema, {
    description: 'An array of shipping methods.',
  }),
  getV1CartsByQuoteIdTotalsParams: t.Object({ quoteId: t.Integer({ maximum: 9007199254740991 }) }),
  postV1CartsByQuoteIdTotalsInformationParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
  }),
  postV1CartsByQuoteIdTotalsInformationBody: t.Object({
    addressInformation: CheckoutDataTotalsInformationInterfaceSchema,
  }),
  giftCardAccountGiftCardAccountManagementV1GetListByQuoteIdGetParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
  }),
  postV1CartsByQuoteIdItemsParams: t.Object({ quoteId: t.String() }),
  postV1CartsByQuoteIdItemsBody: t.Object({ cartItem: QuoteDataCartItemInterfaceSchema }),
  catalogCategoryManagementV1GetTreeGetQuery: t.Object({
    rootCategoryId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    depth: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  catalogCategoryRepositoryV1SavePostBody: t.Object({
    category: CatalogDataCategoryInterfaceSchema,
  }),
  catalogCategoryAttributeRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  catalogCategoryAttributeRepositoryV1GetGetParams: t.Object({ attributeCode: t.String() }),
  catalogCategoryAttributeOptionManagementV1GetItemsGetParams: t.Object({
    attributeCode: t.String(),
  }),
  catalogCategoryAttributeOptionManagementV1GetItemsGetResponse200: t.Array(
    EavDataAttributeOptionInterfaceSchema,
  ),
  catalogCategoryListV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  catalogCategoryRepositoryV1GetGetParams: t.Object({
    categoryId: t.Integer({ maximum: 9007199254740991 }),
  }),
  catalogCategoryRepositoryV1GetGetQuery: t.Object({
    storeId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  catalogCategoryRepositoryV1DeleteByIdentifierDeleteParams: t.Object({
    categoryId: t.Integer({ maximum: 9007199254740991 }),
  }),
  catalogCategoryRepositoryV1DeleteByIdentifierDeleteResponse200: t.Boolean({
    description: 'Will returned True if deleted',
  }),
  catalogCategoryManagementV1MovePutParams: t.Object({
    categoryId: t.Integer({ maximum: 9007199254740991 }),
  }),
  catalogCategoryManagementV1MovePutBody: t.Object({
    afterId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    parentId: t.Integer({ maximum: 9007199254740991 }),
  }),
  catalogCategoryManagementV1MovePutResponse200: t.Boolean(),
  catalogCategoryLinkManagementV1GetAssignedProductsGetParams: t.Object({
    categoryId: t.Integer({ maximum: 9007199254740991 }),
  }),
  catalogCategoryLinkManagementV1GetAssignedProductsGetResponse200: t.Array(
    CatalogDataCategoryProductLinkInterfaceSchema,
  ),
  catalogCategoryLinkRepositoryV1SavePutParams: t.Object({ categoryId: t.String() }),
  catalogCategoryLinkRepositoryV1SavePutBody: t.Object({
    productLink: CatalogDataCategoryProductLinkInterfaceSchema,
  }),
  catalogCategoryLinkRepositoryV1SavePutResponse200: t.Boolean({
    description: 'will returned True if assigned',
  }),
  catalogCategoryLinkRepositoryV1SavePostParams: t.Object({ categoryId: t.String() }),
  catalogCategoryLinkRepositoryV1SavePostBody: t.Object({
    productLink: CatalogDataCategoryProductLinkInterfaceSchema,
  }),
  catalogCategoryLinkRepositoryV1SavePostResponse200: t.Boolean({
    description: 'will returned True if assigned',
  }),
  catalogCategoryLinkRepositoryV1DeleteByIdsDeleteParams: t.Object({
    categoryId: t.String(),
    sku: t.String(),
  }),
  catalogCategoryLinkRepositoryV1DeleteByIdsDeleteResponse200: t.Boolean({
    description: 'will returned True if products successfully deleted',
  }),
  catalogCategoryRepositoryV1SavePutParams: t.Object({ categoryId: t.String() }),
  catalogCategoryRepositoryV1SavePutBody: t.Object({
    category: CatalogDataCategoryInterfaceSchema,
  }),
  cmsBlockRepositoryV1SavePostBody: t.Object({ block: CmsDataBlockInterfaceSchema }),
  cmsBlockRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  cmsBlockRepositoryV1GetByIdGetParams: t.Object({
    blockId: t.Integer({ maximum: 9007199254740991 }),
  }),
  cmsBlockRepositoryV1DeleteByIdDeleteParams: t.Object({
    blockId: t.Integer({ maximum: 9007199254740991 }),
  }),
  cmsBlockRepositoryV1DeleteByIdDeleteResponse200: t.Boolean({ description: 'true on success' }),
  cmsBlockRepositoryV1SavePutParams: t.Object({ blockId: t.String() }),
  cmsBlockRepositoryV1SavePutBody: t.Object({ block: CmsDataBlockInterfaceSchema }),
  cmsPageRepositoryV1SavePostBody: t.Object({ page: CmsDataPageInterfaceSchema }),
  cmsPageRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  cmsPageRepositoryV1SavePutParams: t.Object({ pageId: t.String() }),
  cmsPageRepositoryV1SavePutBody: t.Object({ page: CmsDataPageInterfaceSchema }),
  cmsPageRepositoryV1GetByIdGetParams: t.Object({
    pageId: t.Integer({ maximum: 9007199254740991 }),
  }),
  cmsPageRepositoryV1DeleteByIdDeleteParams: t.Object({
    pageId: t.Integer({ maximum: 9007199254740991 }),
  }),
  cmsPageRepositoryV1DeleteByIdDeleteResponse200: t.Boolean({ description: 'true on success' }),
  companyCompanyRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  companyCompanyRepositoryV1SavePostBody: t.Object({ company: CompanyDataCompanyInterfaceSchema }),
  companyAclV1AssignRolesPutBody: t.Object({
    roles: t.Array(CompanyDataRoleInterfaceSchema),
    userId: t.Integer({ maximum: 9007199254740991 }),
  }),
  companyAclV1AssignRolesPutResponse200: t.Boolean(),
  companyRoleRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  companyRoleRepositoryV1SavePostBody: t.Object({ role: CompanyDataRoleInterfaceSchema }),
  companyRoleRepositoryV1SavePutParams: t.Object({ roleId: t.String() }),
  companyRoleRepositoryV1SavePutBody: t.Object({ role: CompanyDataRoleInterfaceSchema }),
  companyRoleRepositoryV1GetGetParams: t.Object({
    roleId: t.Integer({ maximum: 9007199254740991 }),
  }),
  companyRoleRepositoryV1DeleteDeleteParams: t.Object({
    roleId: t.Integer({ maximum: 9007199254740991 }),
  }),
  companyRoleRepositoryV1DeleteDeleteResponse200: t.Boolean(),
  companyAclV1GetUsersByRoleIdGetParams: t.Object({
    roleId: t.Integer({ maximum: 9007199254740991 }),
  }),
  companyAclV1GetUsersByRoleIdGetResponse200: t.Array(CustomerDataCustomerInterfaceSchema),
  companyCompanyRepositoryV1GetGetParams: t.Object({
    companyId: t.Integer({ maximum: 9007199254740991 }),
  }),
  companyCompanyRepositoryV1SavePutParams: t.Object({ companyId: t.String() }),
  companyCompanyRepositoryV1SavePutBody: t.Object({ company: CompanyDataCompanyInterfaceSchema }),
  companyCompanyRepositoryV1DeleteByIdDeleteParams: t.Object({
    companyId: t.Integer({ maximum: 9007199254740991 }),
  }),
  companyCompanyRepositoryV1DeleteByIdDeleteResponse200: t.Boolean(),
  companyCreditCreditLimitRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  companyCreditCreditLimitManagementV1GetCreditByCompanyIdGetParams: t.Object({
    companyId: t.Integer({ maximum: 9007199254740991 }),
  }),
  companyCreditCreditHistoryManagementV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  companyCreditCreditHistoryManagementV1UpdatePutParams: t.Object({
    historyId: t.Integer({ maximum: 9007199254740991 }),
  }),
  companyCreditCreditHistoryManagementV1UpdatePutBody: t.Object({
    comment: t.Optional(t.String({ description: '[optional]' })),
    purchaseOrder: t.Optional(t.String({ description: '[optional]' })),
  }),
  companyCreditCreditHistoryManagementV1UpdatePutResponse200: t.Boolean({
    description: 'true on success',
  }),
  companyCreditCreditLimitRepositoryV1GetGetParams: t.Object({
    creditId: t.Integer({ maximum: 9007199254740991 }),
  }),
  companyCreditCreditLimitRepositoryV1GetGetQuery: t.Object({ reload: t.Optional(t.Boolean()) }),
  companyCreditCreditBalanceManagementV1DecreasePostParams: t.Object({
    creditId: t.Integer({ maximum: 9007199254740991 }),
  }),
  companyCreditCreditBalanceManagementV1DecreasePostBody: t.Object({
    comment: t.Optional(t.String({ description: '[optional]' })),
    currency: t.String(),
    operationType: t.Integer({ maximum: 9007199254740991 }),
    options: t.Optional(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
    value: t.Number(),
  }),
  companyCreditCreditBalanceManagementV1DecreasePostResponse200: t.Boolean({
    description: 'true on success',
  }),
  companyCreditCreditBalanceManagementV1IncreasePostParams: t.Object({
    creditId: t.Integer({ maximum: 9007199254740991 }),
  }),
  companyCreditCreditBalanceManagementV1IncreasePostBody: t.Object({
    comment: t.Optional(t.String({ description: '[optional]' })),
    currency: t.String(),
    operationType: t.Integer({ maximum: 9007199254740991 }),
    options: t.Optional(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
    value: t.Number(),
  }),
  companyCreditCreditBalanceManagementV1IncreasePostResponse200: t.Boolean({
    description: 'true on success',
  }),
  companyCreditCreditLimitRepositoryV1SavePutParams: t.Object({ creditId: t.String() }),
  companyCreditCreditLimitRepositoryV1SavePutBody: t.Object({
    creditLimit: CompanyCreditDataCreditLimitInterfaceSchema,
  }),
  configurableProductConfigurableProductManagementV1GenerateVariationPutBody: t.Object({
    options: t.Array(ConfigurableProductDataOptionInterfaceSchema),
    product: CatalogDataProductInterfaceSchema,
  }),
  configurableProductConfigurableProductManagementV1GenerateVariationPutResponse200: t.Array(
    CatalogDataProductInterfaceSchema,
  ),
  configurableProductLinkManagementV1AddChildPostParams: t.Object({ sku: t.String() }),
  configurableProductLinkManagementV1AddChildPostBody: t.Object({ childSku: t.String() }),
  configurableProductLinkManagementV1AddChildPostResponse200: t.Boolean(),
  configurableProductLinkManagementV1GetChildrenGetParams: t.Object({ sku: t.String() }),
  configurableProductLinkManagementV1GetChildrenGetResponse200: t.Array(
    CatalogDataProductInterfaceSchema,
  ),
  configurableProductLinkManagementV1RemoveChildDeleteParams: t.Object({
    sku: t.String(),
    childSku: t.String(),
  }),
  configurableProductLinkManagementV1RemoveChildDeleteResponse200: t.Boolean(),
  configurableProductOptionRepositoryV1SavePostParams: t.Object({ sku: t.String() }),
  configurableProductOptionRepositoryV1SavePostBody: t.Object({
    option: ConfigurableProductDataOptionInterfaceSchema,
  }),
  configurableProductOptionRepositoryV1SavePostResponse200: t.Integer({
    maximum: 9007199254740991,
  }),
  configurableProductOptionRepositoryV1GetListGetParams: t.Object({ sku: t.String() }),
  configurableProductOptionRepositoryV1GetListGetResponse200: t.Array(
    ConfigurableProductDataOptionInterfaceSchema,
  ),
  configurableProductOptionRepositoryV1GetGetParams: t.Object({
    sku: t.String(),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  configurableProductOptionRepositoryV1SavePutParams: t.Object({ sku: t.String(), id: t.String() }),
  configurableProductOptionRepositoryV1SavePutBody: t.Object({
    option: ConfigurableProductDataOptionInterfaceSchema,
  }),
  configurableProductOptionRepositoryV1SavePutResponse200: t.Integer({ maximum: 9007199254740991 }),
  configurableProductOptionRepositoryV1DeleteByIdDeleteParams: t.Object({
    sku: t.String(),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  configurableProductOptionRepositoryV1DeleteByIdDeleteResponse200: t.Boolean(),
  salesRuleCouponRepositoryV1SavePostBody: t.Object({ coupon: SalesRuleDataCouponInterfaceSchema }),
  salesRuleCouponManagementV1DeleteByCodesPostBody: t.Object({
    codes: t.Array(t.String()),
    ignoreInvalidCoupons: t.Optional(t.Boolean()),
  }),
  salesRuleCouponManagementV1DeleteByIdsPostBody: t.Object({
    ids: t.Array(t.Integer({ maximum: 9007199254740991 })),
    ignoreInvalidCoupons: t.Optional(t.Boolean()),
  }),
  salesRuleCouponManagementV1GeneratePostBody: t.Object({
    couponSpec: SalesRuleDataCouponGenerationSpecInterfaceSchema,
  }),
  salesRuleCouponManagementV1GeneratePostResponse200: t.Array(t.String()),
  salesRuleCouponRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  salesRuleCouponRepositoryV1GetByIdGetParams: t.Object({
    couponId: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesRuleCouponRepositoryV1SavePutParams: t.Object({ couponId: t.String() }),
  salesRuleCouponRepositoryV1SavePutBody: t.Object({ coupon: SalesRuleDataCouponInterfaceSchema }),
  salesRuleCouponRepositoryV1DeleteByIdDeleteParams: t.Object({
    couponId: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesRuleCouponRepositoryV1DeleteByIdDeleteResponse200: t.Boolean({
    description: 'true on success',
  }),
  salesCreditmemoRepositoryV1SavePostBody: t.Object({ entity: SalesDataCreditmemoInterfaceSchema }),
  salesCreditmemoManagementV1RefundPostBody: t.Object({
    creditmemo: SalesDataCreditmemoInterfaceSchema,
    offlineRequested: t.Optional(t.Boolean()),
  }),
  salesCreditmemoRepositoryV1GetGetParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesCreditmemoManagementV1CancelPutParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesCreditmemoManagementV1CancelPutResponse200: t.Boolean(),
  salesCreditmemoManagementV1GetCommentsListGetParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesCreditmemoCommentRepositoryV1SavePostParams: t.Object({ id: t.String() }),
  salesCreditmemoCommentRepositoryV1SavePostBody: t.Object({
    entity: SalesDataCreditmemoCommentInterfaceSchema,
  }),
  salesCreditmemoManagementV1NotifyPostParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesCreditmemoManagementV1NotifyPostResponse200: t.Boolean(),
  salesCreditmemoRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  customerGroupRepositoryV1SavePostBody: t.Object({ group: CustomerDataGroupInterfaceSchema }),
  customerGroupManagementV1GetDefaultGroupGetQuery: t.Object({
    storeId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  customerCustomerGroupConfigV1SetDefaultCustomerGroupPutParams: t.Object({
    storeId: t.Integer({ maximum: 9007199254740991 }),
  }),
  customerCustomerGroupConfigV1SetDefaultCustomerGroupPutResponse200: t.Integer({
    maximum: 9007199254740991,
  }),
  getV1CustomerGroupsDefaultByStoreIdParams: t.Object({
    storeId: t.Integer({ maximum: 9007199254740991 }),
  }),
  customerGroupRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  customerGroupRepositoryV1GetByIdGetParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  customerGroupRepositoryV1SavePutParams: t.Object({ id: t.String() }),
  customerGroupRepositoryV1SavePutBody: t.Object({ group: CustomerDataGroupInterfaceSchema }),
  customerGroupRepositoryV1DeleteByIdDeleteParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  customerGroupRepositoryV1DeleteByIdDeleteResponse200: t.Boolean({
    description: 'true on success',
  }),
  customerGroupManagementV1IsReadonlyGetParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  customerGroupManagementV1IsReadonlyGetResponse200: t.Boolean(),
  customerAccountManagementV1CreateAccountPostBody: t.Object({
    customer: CustomerDataCustomerInterfaceSchema,
    password: t.Optional(t.String()),
    redirectUrl: t.Optional(t.String()),
  }),
  customerAddressRepositoryV1GetByIdGetParams: t.Object({
    addressId: t.Integer({ maximum: 9007199254740991 }),
  }),
  customerAccountManagementV1ResendConfirmationPostBody: t.Object({
    email: t.String(),
    redirectUrl: t.Optional(t.String()),
    websiteId: t.Integer({ maximum: 9007199254740991 }),
  }),
  customerAccountManagementV1ResendConfirmationPostResponse200: t.Boolean({
    description: 'true on success',
  }),
  customerAccountManagementV1IsEmailAvailablePostBody: t.Object({
    customerEmail: t.String(),
    websiteId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'If not set, will use the current websiteId',
      }),
    ),
  }),
  customerAccountManagementV1IsEmailAvailablePostResponse200: t.Boolean(),
  customerCustomerRepositoryV1SavePutBody: t.Object({
    customer: CustomerDataCustomerInterfaceSchema,
    passwordHash: t.Optional(t.String()),
  }),
  customerAccountManagementV1ActivateByIdPutBody: t.Object({ confirmationKey: t.String() }),
  customerAccountManagementV1ChangePasswordByIdPutBody: t.Object({
    currentPassword: t.String(),
    newPassword: t.String(),
  }),
  customerAccountManagementV1ChangePasswordByIdPutResponse200: t.Boolean({
    description: 'true on success',
  }),
  customerAccountManagementV1InitiatePasswordResetPutBody: t.Object({
    email: t.String(),
    template: t.String(),
    websiteId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  customerAccountManagementV1InitiatePasswordResetPutResponse200: t.Boolean({
    description: 'true on success',
  }),
  customerAccountManagementV1ResetPasswordPostBody: t.Object({
    email: t.String({
      description: 'If empty value given then the customer will be matched by the RP token.',
    }),
    newPassword: t.String(),
    resetToken: t.String(),
  }),
  customerAccountManagementV1ResetPasswordPostResponse200: t.Boolean({
    description: 'true on success',
  }),
  customerCustomerRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  customerAccountManagementV1ValidatePutBody: t.Object({
    customer: CustomerDataCustomerInterfaceSchema,
  }),
  getV1CustomersByCustomerIdParams: t.Object({
    customerId: t.Integer({ maximum: 9007199254740991 }),
  }),
  putV1CustomersByCustomerIdParams: t.Object({ customerId: t.String() }),
  putV1CustomersByCustomerIdBody: t.Object({
    customer: CustomerDataCustomerInterfaceSchema,
    passwordHash: t.Optional(t.String()),
  }),
  customerCustomerRepositoryV1DeleteByIdDeleteParams: t.Object({
    customerId: t.Integer({ maximum: 9007199254740991 }),
  }),
  customerCustomerRepositoryV1DeleteByIdDeleteResponse200: t.Boolean({
    description: 'true on success',
  }),
  getV1CustomersByCustomerIdBillingAddressParams: t.Object({
    customerId: t.Integer({ maximum: 9007199254740991 }),
  }),
  postV1CustomersByCustomerIdCartsParams: t.Object({
    customerId: t.Integer({ maximum: 9007199254740991 }),
  }),
  postV1CustomersByCustomerIdCartsResponse200: t.Integer({
    maximum: 9007199254740991,
    description:
      'new cart ID if customer did not have a cart or ID of the existing cart otherwise.',
  }),
  customerAccountManagementV1GetConfirmationStatusGetParams: t.Object({
    customerId: t.Integer({ maximum: 9007199254740991 }),
  }),
  customerAccountManagementV1GetConfirmationStatusGetResponse200: t.String(),
  customerAccountManagementV1ValidateResetPasswordLinkTokenGetParams: t.Object({
    customerId: t.Integer({ maximum: 9007199254740991 }),
    resetPasswordLinkToken: t.String(),
  }),
  customerAccountManagementV1ValidateResetPasswordLinkTokenGetResponse200: t.Boolean({
    description: 'True if the token is valid',
  }),
  customerAccountManagementV1IsReadonlyGetParams: t.Object({
    customerId: t.Integer({ maximum: 9007199254740991 }),
  }),
  customerAccountManagementV1IsReadonlyGetResponse200: t.Boolean(),
  getV1CustomersByCustomerIdShippingAddressParams: t.Object({
    customerId: t.Integer({ maximum: 9007199254740991 }),
  }),
  customerAccountManagementV1ActivatePutParams: t.Object({ customerId: t.String() }),
  customerAccountManagementV1ActivatePutBody: t.Object({ confirmationKey: t.String() }),
  directoryCountryInformationAcquirerV1GetCountriesInfoGetResponse200: t.Array(
    DirectoryDataCountryInformationInterfaceSchema,
  ),
  directoryCountryInformationAcquirerV1GetCountryInfoGetParams: t.Object({ countryId: t.String() }),
  eavAttributeSetManagementV1CreatePostBody: t.Object({
    attributeSet: EavDataAttributeSetInterfaceSchema,
    entityTypeCode: t.String(),
    skeletonId: t.Integer({ maximum: 9007199254740991 }),
  }),
  eavAttributeSetRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  eavAttributeSetRepositoryV1GetGetParams: t.Object({
    attributeSetId: t.Integer({ maximum: 9007199254740991 }),
  }),
  eavAttributeSetRepositoryV1SavePutParams: t.Object({ attributeSetId: t.String() }),
  eavAttributeSetRepositoryV1SavePutBody: t.Object({
    attributeSet: EavDataAttributeSetInterfaceSchema,
  }),
  eavAttributeSetRepositoryV1DeleteByIdDeleteParams: t.Object({
    attributeSetId: t.Integer({ maximum: 9007199254740991 }),
  }),
  eavAttributeSetRepositoryV1DeleteByIdDeleteResponse200: t.Boolean(),
  giftWrappingWrappingRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  giftWrappingWrappingRepositoryV1SavePostBody: t.Object({
    data: GiftWrappingDataWrappingInterfaceSchema,
    storeId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  giftWrappingWrappingRepositoryV1GetGetParams: t.Object({
    wrappingId: t.Integer({ maximum: 9007199254740991 }),
  }),
  giftWrappingWrappingRepositoryV1GetGetQuery: t.Object({
    storeId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  giftWrappingWrappingRepositoryV1DeleteByIdDeleteParams: t.Object({
    wrappingId: t.Integer({ maximum: 9007199254740991 }),
  }),
  giftWrappingWrappingRepositoryV1DeleteByIdDeleteResponse200: t.Boolean(),
  giftWrappingWrappingRepositoryV1SavePutParams: t.Object({ wrappingId: t.String() }),
  giftWrappingWrappingRepositoryV1SavePutBody: t.Object({
    data: GiftWrappingDataWrappingInterfaceSchema,
    storeId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  giftRegistryShippingMethodManagementV1EstimateByRegistryIdPostBody: t.Object({
    registryId: t.Integer({ maximum: 9007199254740991, description: 'The estimate registry id' }),
  }),
  giftRegistryShippingMethodManagementV1EstimateByRegistryIdPostResponse200: t.Array(
    QuoteDataShippingMethodInterfaceSchema,
    { description: 'An array of shipping methods.' },
  ),
  quoteGuestCartManagementV1CreateEmptyCartPostResponse200: t.String({ description: 'Cart ID.' }),
  quoteGuestCartRepositoryV1GetGetParams: t.Object({ cartId: t.String() }),
  quoteGuestCartManagementV1AssignCustomerPutParams: t.Object({ cartId: t.String() }),
  quoteGuestCartManagementV1AssignCustomerPutBody: t.Object({
    customerId: t.Integer({ maximum: 9007199254740991, description: 'The customer ID.' }),
    storeId: t.Integer({ maximum: 9007199254740991 }),
  }),
  quoteGuestCartManagementV1AssignCustomerPutResponse200: t.Boolean(),
  quoteGuestBillingAddressManagementV1GetGetParams: t.Object({ cartId: t.String() }),
  quoteGuestBillingAddressManagementV1AssignPostParams: t.Object({ cartId: t.String() }),
  quoteGuestBillingAddressManagementV1AssignPostBody: t.Object({
    address: QuoteDataAddressInterfaceSchema,
    useForShipping: t.Optional(t.Boolean()),
  }),
  quoteGuestBillingAddressManagementV1AssignPostResponse200: t.Integer({
    maximum: 9007199254740991,
    description: 'Address ID.',
  }),
  temandoShippingQuoteGuestCartCheckoutFieldManagementV1SaveCheckoutFieldsPostParams: t.Object({
    cartId: t.String(),
  }),
  temandoShippingQuoteGuestCartCheckoutFieldManagementV1SaveCheckoutFieldsPostBody: t.Object({
    serviceSelection: t.Array(FrameworkAttributeInterfaceSchema),
  }),
  quoteGuestCartTotalManagementV1CollectTotalsPutParams: t.Object({ cartId: t.String() }),
  quoteGuestCartTotalManagementV1CollectTotalsPutBody: t.Object({
    additionalData: t.Optional(QuoteDataTotalsAdditionalDataInterfaceSchema),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
    shippingCarrierCode: t.Optional(t.String({ description: 'The carrier code.' })),
    shippingMethodCode: t.Optional(t.String({ description: 'The shipping method code.' })),
  }),
  temandoShippingCollectionPointGuestCartCollectionPointManagementV1SaveSearchRequestPutParams:
    t.Object({ cartId: t.String() }),
  temandoShippingCollectionPointGuestCartCollectionPointManagementV1SaveSearchRequestPutBody:
    t.Object({ countryId: t.String(), postcode: t.String() }),
  temandoShippingCollectionPointGuestCartCollectionPointManagementV1DeleteSearchRequestDeleteParams:
    t.Object({ cartId: t.String() }),
  temandoShippingCollectionPointGuestCartCollectionPointManagementV1DeleteSearchRequestDeleteResponse200:
    t.Boolean(),
  temandoShippingCollectionPointGuestCartCollectionPointManagementV1GetCollectionPointsGetParams:
    t.Object({ cartId: t.String() }),
  temandoShippingCollectionPointGuestCartCollectionPointManagementV1GetCollectionPointsGetResponse200:
    t.Array(TemandoShippingDataCollectionPointQuoteCollectionPointInterfaceSchema),
  temandoShippingCollectionPointGuestCartCollectionPointManagementV1SelectCollectionPointPostParams:
    t.Object({ cartId: t.String() }),
  temandoShippingCollectionPointGuestCartCollectionPointManagementV1SelectCollectionPointPostBody:
    t.Object({ entityId: t.Integer({ maximum: 9007199254740991 }) }),
  temandoShippingCollectionPointGuestCartCollectionPointManagementV1SelectCollectionPointPostResponse200:
    t.Boolean(),
  quoteGuestCouponManagementV1GetGetParams: t.Object({ cartId: t.String() }),
  quoteGuestCouponManagementV1GetGetResponse200: t.String({ description: 'The coupon code data.' }),
  quoteGuestCouponManagementV1RemoveDeleteParams: t.Object({ cartId: t.String() }),
  quoteGuestCouponManagementV1RemoveDeleteResponse200: t.Boolean(),
  quoteGuestCouponManagementV1SetPutParams: t.Object({
    cartId: t.String(),
    couponCode: t.String(),
  }),
  quoteGuestCouponManagementV1SetPutResponse200: t.Boolean(),
  temandoShippingQuoteGuestCartDeliveryOptionManagementV1SavePostParams: t.Object({
    cartId: t.String(),
  }),
  temandoShippingQuoteGuestCartDeliveryOptionManagementV1SavePostBody: t.Object({
    selectedOption: t.String(),
  }),
  quoteGuestShipmentEstimationV1EstimateByExtendedAddressPostParams: t.Object({
    cartId: t.String(),
  }),
  quoteGuestShipmentEstimationV1EstimateByExtendedAddressPostBody: t.Object({
    address: QuoteDataAddressInterfaceSchema,
  }),
  quoteGuestShipmentEstimationV1EstimateByExtendedAddressPostResponse200: t.Array(
    QuoteDataShippingMethodInterfaceSchema,
    { description: 'An array of shipping methods' },
  ),
  giftMessageGuestCartRepositoryV1GetGetParams: t.Object({ cartId: t.String() }),
  giftMessageGuestCartRepositoryV1SavePostParams: t.Object({ cartId: t.String() }),
  giftMessageGuestCartRepositoryV1SavePostBody: t.Object({
    giftMessage: GiftMessageDataMessageInterfaceSchema,
  }),
  giftMessageGuestCartRepositoryV1SavePostResponse200: t.Boolean(),
  giftMessageGuestItemRepositoryV1GetGetParams: t.Object({
    cartId: t.String(),
    itemId: t.Integer({ maximum: 9007199254740991 }),
  }),
  giftMessageGuestItemRepositoryV1SavePostParams: t.Object({
    cartId: t.String(),
    itemId: t.Integer({ maximum: 9007199254740991 }),
  }),
  giftMessageGuestItemRepositoryV1SavePostBody: t.Object({
    giftMessage: GiftMessageDataMessageInterfaceSchema,
  }),
  giftMessageGuestItemRepositoryV1SavePostResponse200: t.Boolean(),
  quoteGuestCartItemRepositoryV1GetListGetParams: t.Object({ cartId: t.String() }),
  quoteGuestCartItemRepositoryV1GetListGetResponse200: t.Array(QuoteDataCartItemInterfaceSchema, {
    description: 'Array of items.',
  }),
  quoteGuestCartItemRepositoryV1SavePostParams: t.Object({ cartId: t.String() }),
  quoteGuestCartItemRepositoryV1SavePostBody: t.Object({
    cartItem: QuoteDataCartItemInterfaceSchema,
  }),
  quoteGuestCartItemRepositoryV1SavePutParams: t.Object({ cartId: t.String(), itemId: t.String() }),
  quoteGuestCartItemRepositoryV1SavePutBody: t.Object({
    cartItem: QuoteDataCartItemInterfaceSchema,
  }),
  quoteGuestCartItemRepositoryV1DeleteByIdDeleteParams: t.Object({
    cartId: t.String(),
    itemId: t.Integer({ maximum: 9007199254740991 }),
  }),
  quoteGuestCartItemRepositoryV1DeleteByIdDeleteResponse200: t.Boolean(),
  quoteGuestCartManagementV1PlaceOrderPutParams: t.Object({ cartId: t.String() }),
  quoteGuestCartManagementV1PlaceOrderPutBody: t.Object({
    paymentMethod: t.Optional(QuoteDataPaymentInterfaceSchema),
  }),
  quoteGuestCartManagementV1PlaceOrderPutResponse200: t.Integer({
    maximum: 9007199254740991,
    description: 'Order ID.',
  }),
  checkoutGuestPaymentInformationManagementV1GetPaymentInformationGetParams: t.Object({
    cartId: t.String(),
  }),
  checkoutGuestPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostParams:
    t.Object({ cartId: t.String() }),
  checkoutGuestPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostBody: t.Object({
    billingAddress: t.Optional(QuoteDataAddressInterfaceSchema),
    email: t.String(),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
  }),
  checkoutGuestPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostResponse200:
    t.Integer({ maximum: 9007199254740991, description: 'Order ID.' }),
  quoteGuestPaymentMethodManagementV1GetListGetParams: t.Object({ cartId: t.String() }),
  quoteGuestPaymentMethodManagementV1GetListGetResponse200: t.Array(
    QuoteDataPaymentMethodInterfaceSchema,
    { description: 'Array of payment methods.' },
  ),
  quoteGuestPaymentMethodManagementV1GetGetParams: t.Object({ cartId: t.String() }),
  quoteGuestPaymentMethodManagementV1SetPutParams: t.Object({ cartId: t.String() }),
  quoteGuestPaymentMethodManagementV1SetPutBody: t.Object({
    method: QuoteDataPaymentInterfaceSchema,
  }),
  quoteGuestPaymentMethodManagementV1SetPutResponse200: t.Integer({
    maximum: 9007199254740991,
    description: 'Payment method ID.',
  }),
  checkoutGuestPaymentInformationManagementV1SavePaymentInformationPostParams: t.Object({
    cartId: t.String(),
  }),
  checkoutGuestPaymentInformationManagementV1SavePaymentInformationPostBody: t.Object({
    billingAddress: t.Optional(QuoteDataAddressInterfaceSchema),
    email: t.String(),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
  }),
  checkoutGuestPaymentInformationManagementV1SavePaymentInformationPostResponse200: t.Integer({
    maximum: 9007199254740991,
    description: 'Order ID.',
  }),
  checkoutGuestShippingInformationManagementV1SaveAddressInformationPostParams: t.Object({
    cartId: t.String(),
  }),
  checkoutGuestShippingInformationManagementV1SaveAddressInformationPostBody: t.Object({
    addressInformation: CheckoutDataShippingInformationInterfaceSchema,
  }),
  quoteGuestShippingMethodManagementV1GetListGetParams: t.Object({ cartId: t.String() }),
  quoteGuestShippingMethodManagementV1GetListGetResponse200: t.Array(
    QuoteDataShippingMethodInterfaceSchema,
    { description: 'An array of shipping methods.' },
  ),
  quoteGuestCartTotalRepositoryV1GetGetParams: t.Object({ cartId: t.String() }),
  checkoutGuestTotalsInformationManagementV1CalculatePostParams: t.Object({ cartId: t.String() }),
  checkoutGuestTotalsInformationManagementV1CalculatePostBody: t.Object({
    addressInformation: CheckoutDataTotalsInformationInterfaceSchema,
  }),
  giftRegistryGuestCartShippingMethodManagementV1EstimateByRegistryIdPostParams: t.Object({
    cartId: t.String(),
  }),
  giftRegistryGuestCartShippingMethodManagementV1EstimateByRegistryIdPostBody: t.Object({
    registryId: t.Integer({ maximum: 9007199254740991, description: 'The estimate registry id' }),
  }),
  giftRegistryGuestCartShippingMethodManagementV1EstimateByRegistryIdPostResponse200: t.Array(
    QuoteDataShippingMethodInterfaceSchema,
    { description: 'An array of shipping methods.' },
  ),
  companyCompanyHierarchyV1MoveNodePutParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  companyCompanyHierarchyV1MoveNodePutBody: t.Object({
    newParentId: t.Integer({ maximum: 9007199254740991 }),
  }),
  companyCompanyHierarchyV1GetCompanyHierarchyGetParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  companyCompanyHierarchyV1GetCompanyHierarchyGetResponse200: t.Array(
    CompanyDataHierarchyInterfaceSchema,
  ),
  integrationAdminTokenServiceV1CreateAdminAccessTokenPostBody: t.Object({
    password: t.String(),
    username: t.String(),
  }),
  integrationAdminTokenServiceV1CreateAdminAccessTokenPostResponse200: t.String({
    description: 'Token created',
  }),
  integrationCustomerTokenServiceV1CreateCustomerAccessTokenPostBody: t.Object({
    password: t.String(),
    username: t.String(),
  }),
  integrationCustomerTokenServiceV1CreateCustomerAccessTokenPostResponse200: t.String({
    description: 'Token created',
  }),
  salesRefundInvoiceV1ExecutePostParams: t.Object({
    invoiceId: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesRefundInvoiceV1ExecutePostBody: t.Object({
    appendComment: t.Optional(t.Boolean()),
    arguments: t.Optional(SalesDataCreditmemoCreationArgumentsInterfaceSchema),
    comment: t.Optional(SalesDataCreditmemoCommentCreationInterfaceSchema),
    isOnline: t.Optional(t.Boolean()),
    items: t.Optional(t.Array(SalesDataCreditmemoItemCreationInterfaceSchema)),
    notify: t.Optional(t.Boolean()),
  }),
  salesRefundInvoiceV1ExecutePostResponse200: t.Integer({ maximum: 9007199254740991 }),
  salesInvoiceRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  salesInvoiceRepositoryV1SavePostBody: t.Object({ entity: SalesDataInvoiceInterfaceSchema }),
  salesInvoiceCommentRepositoryV1SavePostBody: t.Object({
    entity: SalesDataInvoiceCommentInterfaceSchema,
  }),
  salesInvoiceRepositoryV1GetGetParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  salesInvoiceManagementV1SetCapturePostParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesInvoiceManagementV1SetCapturePostResponse200: t.String(),
  salesInvoiceManagementV1GetCommentsListGetParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesInvoiceManagementV1NotifyPostParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesInvoiceManagementV1NotifyPostResponse200: t.Boolean(),
  salesInvoiceManagementV1SetVoidPostParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesInvoiceManagementV1SetVoidPostResponse200: t.Boolean(),
  backendModuleServiceV1GetModulesGetResponse200: t.Array(t.String()),
  negotiableQuoteBillingAddressManagementV1GetGetParams: t.Object({
    cartId: t.Integer({ maximum: 9007199254740991 }),
  }),
  negotiableQuoteBillingAddressManagementV1AssignPostParams: t.Object({
    cartId: t.Integer({ maximum: 9007199254740991 }),
  }),
  negotiableQuoteBillingAddressManagementV1AssignPostBody: t.Object({
    address: QuoteDataAddressInterfaceSchema,
    useForShipping: t.Optional(t.Boolean()),
  }),
  negotiableQuoteBillingAddressManagementV1AssignPostResponse200: t.Integer({
    maximum: 9007199254740991,
    description: 'Address ID.',
  }),
  negotiableQuoteCouponManagementV1RemoveDeleteParams: t.Object({
    cartId: t.Integer({ maximum: 9007199254740991 }),
  }),
  negotiableQuoteCouponManagementV1RemoveDeleteResponse200: t.Boolean(),
  negotiableQuoteCouponManagementV1SetPutParams: t.Object({
    cartId: t.Integer({ maximum: 9007199254740991 }),
    couponCode: t.String(),
  }),
  negotiableQuoteCouponManagementV1SetPutResponse200: t.Boolean(),
  negotiableQuoteShipmentEstimationV1EstimateByExtendedAddressPostParams: t.Object({
    cartId: t.String(),
  }),
  negotiableQuoteShipmentEstimationV1EstimateByExtendedAddressPostBody: t.Object({
    address: QuoteDataAddressInterfaceSchema,
  }),
  negotiableQuoteShipmentEstimationV1EstimateByExtendedAddressPostResponse200: t.Array(
    QuoteDataShippingMethodInterfaceSchema,
    { description: 'An array of shipping methods' },
  ),
  negotiableQuoteShippingMethodManagementV1EstimateByAddressIdPostParams: t.Object({
    cartId: t.Integer({ maximum: 9007199254740991 }),
  }),
  negotiableQuoteShippingMethodManagementV1EstimateByAddressIdPostBody: t.Object({
    addressId: t.Integer({ maximum: 9007199254740991, description: 'The estimate address id' }),
  }),
  negotiableQuoteShippingMethodManagementV1EstimateByAddressIdPostResponse200: t.Array(
    QuoteDataShippingMethodInterfaceSchema,
    { description: 'An array of shipping methods.' },
  ),
  negotiableQuoteGiftCardAccountManagementV1SaveByQuoteIdPostParams: t.Object({
    cartId: t.Integer({ maximum: 9007199254740991 }),
  }),
  negotiableQuoteGiftCardAccountManagementV1SaveByQuoteIdPostBody: t.Object({
    giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema,
  }),
  negotiableQuoteGiftCardAccountManagementV1SaveByQuoteIdPostResponse200: t.Boolean(),
  negotiableQuoteGiftCardAccountManagementV1DeleteByQuoteIdDeleteParams: t.Object({
    cartId: t.Integer({ maximum: 9007199254740991 }),
    giftCardCode: t.String(),
  }),
  negotiableQuoteGiftCardAccountManagementV1DeleteByQuoteIdDeleteResponse200: t.Boolean(),
  negotiableQuotePaymentInformationManagementV1GetPaymentInformationGetParams: t.Object({
    cartId: t.Integer({ maximum: 9007199254740991 }),
  }),
  negotiableQuotePaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostParams:
    t.Object({ cartId: t.Integer({ maximum: 9007199254740991 }) }),
  negotiableQuotePaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostBody:
    t.Object({
      billingAddress: t.Optional(QuoteDataAddressInterfaceSchema),
      paymentMethod: QuoteDataPaymentInterfaceSchema,
    }),
  negotiableQuotePaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostResponse200:
    t.Integer({ maximum: 9007199254740991, description: 'Order ID.' }),
  negotiableQuotePaymentInformationManagementV1SavePaymentInformationPostParams: t.Object({
    cartId: t.Integer({ maximum: 9007199254740991 }),
  }),
  negotiableQuotePaymentInformationManagementV1SavePaymentInformationPostBody: t.Object({
    billingAddress: t.Optional(QuoteDataAddressInterfaceSchema),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
  }),
  negotiableQuotePaymentInformationManagementV1SavePaymentInformationPostResponse200: t.Integer({
    maximum: 9007199254740991,
    description: 'Order ID.',
  }),
  negotiableQuoteShippingInformationManagementV1SaveAddressInformationPostParams: t.Object({
    cartId: t.Integer({ maximum: 9007199254740991 }),
  }),
  negotiableQuoteShippingInformationManagementV1SaveAddressInformationPostBody: t.Object({
    addressInformation: CheckoutDataShippingInformationInterfaceSchema,
  }),
  negotiableQuoteCartTotalRepositoryV1GetGetParams: t.Object({
    cartId: t.Integer({ maximum: 9007199254740991 }),
  }),
  negotiableQuoteAttachmentContentManagementV1GetGetQuery: t.Object({
    attachmentIds: t.Array(t.Integer({ maximum: 9007199254740991 })),
  }),
  negotiableQuoteAttachmentContentManagementV1GetGetResponse200: t.Array(
    NegotiableQuoteDataAttachmentContentInterfaceSchema,
  ),
  negotiableQuoteNegotiableQuoteManagementV1DeclinePostBody: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
    reason: t.String(),
  }),
  negotiableQuoteNegotiableQuoteManagementV1DeclinePostResponse200: t.Boolean(),
  negotiableQuoteNegotiableQuotePriceManagementV1PricesUpdatedPostBody: t.Object({
    quoteIds: t.Array(t.Integer({ maximum: 9007199254740991 })),
  }),
  negotiableQuoteNegotiableQuotePriceManagementV1PricesUpdatedPostResponse200: t.Boolean(),
  negotiableQuoteNegotiableQuoteManagementV1CreatePostBody: t.Object({
    comment: t.Optional(t.String()),
    files: t.Optional(t.Array(NegotiableQuoteDataAttachmentContentInterfaceSchema)),
    quoteId: t.Integer({ maximum: 9007199254740991 }),
    quoteName: t.String(),
  }),
  negotiableQuoteNegotiableQuoteManagementV1CreatePostResponse200: t.Boolean(),
  negotiableQuoteNegotiableQuoteManagementV1AdminSendPostBody: t.Object({
    comment: t.Optional(t.String()),
    files: t.Optional(t.Array(NegotiableQuoteDataAttachmentContentInterfaceSchema)),
    quoteId: t.Integer({ maximum: 9007199254740991 }),
  }),
  negotiableQuoteNegotiableQuoteManagementV1AdminSendPostResponse200: t.Boolean(),
  negotiableQuoteNegotiableCartRepositoryV1SavePutParams: t.Object({ quoteId: t.String() }),
  negotiableQuoteNegotiableCartRepositoryV1SavePutBody: t.Object({
    quote: QuoteDataCartInterfaceSchema,
  }),
  negotiableQuoteCommentLocatorV1GetListForQuoteGetParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
  }),
  negotiableQuoteCommentLocatorV1GetListForQuoteGetResponse200: t.Array(
    NegotiableQuoteDataCommentInterfaceSchema,
    { description: 'An array of quote comments.' },
  ),
  negotiableQuoteNegotiableQuoteShippingManagementV1SetShippingMethodPutParams: t.Object({
    quoteId: t.Integer({ maximum: 9007199254740991 }),
  }),
  negotiableQuoteNegotiableQuoteShippingManagementV1SetShippingMethodPutBody: t.Object({
    shippingMethod: t.String({ description: 'The shipping method code.' }),
  }),
  negotiableQuoteNegotiableQuoteShippingManagementV1SetShippingMethodPutResponse200: t.Boolean(),
  salesInvoiceOrderV1ExecutePostParams: t.Object({
    orderId: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesInvoiceOrderV1ExecutePostBody: t.Object({
    appendComment: t.Optional(t.Boolean()),
    arguments: t.Optional(SalesDataInvoiceCreationArgumentsInterfaceSchema),
    capture: t.Optional(t.Boolean()),
    comment: t.Optional(SalesDataInvoiceCommentCreationInterfaceSchema),
    items: t.Optional(t.Array(SalesDataInvoiceItemCreationInterfaceSchema)),
    notify: t.Optional(t.Boolean()),
  }),
  salesInvoiceOrderV1ExecutePostResponse200: t.Integer({ maximum: 9007199254740991 }),
  salesRefundOrderV1ExecutePostParams: t.Object({
    orderId: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesRefundOrderV1ExecutePostBody: t.Object({
    appendComment: t.Optional(t.Boolean()),
    arguments: t.Optional(SalesDataCreditmemoCreationArgumentsInterfaceSchema),
    comment: t.Optional(SalesDataCreditmemoCommentCreationInterfaceSchema),
    items: t.Optional(t.Array(SalesDataCreditmemoItemCreationInterfaceSchema)),
    notify: t.Optional(t.Boolean()),
  }),
  salesRefundOrderV1ExecutePostResponse200: t.Integer({ maximum: 9007199254740991 }),
  salesShipOrderV1ExecutePostParams: t.Object({
    orderId: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesShipOrderV1ExecutePostBody: t.Object({
    appendComment: t.Optional(t.Boolean()),
    arguments: t.Optional(SalesDataShipmentCreationArgumentsInterfaceSchema),
    comment: t.Optional(SalesDataShipmentCommentCreationInterfaceSchema),
    items: t.Optional(t.Array(SalesDataShipmentItemCreationInterfaceSchema)),
    notify: t.Optional(t.Boolean()),
    packages: t.Optional(t.Array(SalesDataShipmentPackageCreationInterfaceSchema)),
    tracks: t.Optional(t.Array(SalesDataShipmentTrackCreationInterfaceSchema)),
  }),
  salesShipOrderV1ExecutePostResponse200: t.Integer({
    maximum: 9007199254740991,
    description: 'Id of created Shipment.',
  }),
  salesOrderRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  salesOrderRepositoryV1SavePostBody: t.Object({ entity: SalesDataOrderInterfaceSchema }),
  salesOrderRepositoryV1SavePutBody: t.Object({ entity: SalesDataOrderInterfaceSchema }),
  salesOrderItemRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  salesOrderItemRepositoryV1GetGetParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesOrderRepositoryV1GetGetParams: t.Object({
    parent_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesOrderManagementV1CancelPostParams: t.Object({
    parent_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesOrderManagementV1CancelPostResponse200: t.Boolean(),
  salesOrderManagementV1GetCommentsListGetParams: t.Object({
    parent_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesOrderManagementV1AddCommentPostParams: t.Object({
    parent_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesOrderManagementV1AddCommentPostBody: t.Object({
    statusHistory: SalesDataOrderStatusHistoryInterfaceSchema,
  }),
  salesOrderManagementV1AddCommentPostResponse200: t.Boolean(),
  salesOrderManagementV1NotifyPostParams: t.Object({
    parent_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesOrderManagementV1NotifyPostResponse200: t.Boolean(),
  salesOrderManagementV1HoldPostParams: t.Object({
    parent_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesOrderManagementV1HoldPostResponse200: t.Boolean(),
  salesOrderManagementV1GetStatusGetParams: t.Object({
    parent_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesOrderManagementV1GetStatusGetResponse200: t.String({ description: 'Order status.' }),
  salesOrderManagementV1UnHoldPostParams: t.Object({
    parent_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesOrderManagementV1UnHoldPostResponse200: t.Boolean(),
  salesOrderAddressRepositoryV1SavePutParams: t.Object({ parent_id: t.String() }),
  salesOrderAddressRepositoryV1SavePutBody: t.Object({
    entity: SalesDataOrderAddressInterfaceSchema,
  }),
  catalogProductRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  catalogProductRepositoryV1SavePostBody: t.Object({
    product: CatalogDataProductInterfaceSchema,
    saveOptions: t.Optional(t.Boolean()),
  }),
  catalogProductRenderListV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    storeId: t.Integer({ maximum: 9007199254740991 }),
    currencyCode: t.String(),
  }),
  catalogAttributeSetManagementV1CreatePostBody: t.Object({
    attributeSet: EavDataAttributeSetInterfaceSchema,
    skeletonId: t.Integer({ maximum: 9007199254740991 }),
  }),
  catalogProductAttributeManagementV1AssignPostBody: t.Object({
    attributeCode: t.String(),
    attributeGroupId: t.Integer({ maximum: 9007199254740991 }),
    attributeSetId: t.Integer({ maximum: 9007199254740991 }),
    sortOrder: t.Integer({ maximum: 9007199254740991 }),
  }),
  catalogProductAttributeManagementV1AssignPostResponse200: t.Integer({
    maximum: 9007199254740991,
  }),
  catalogProductAttributeGroupRepositoryV1SavePostBody: t.Object({
    group: EavDataAttributeGroupInterfaceSchema,
  }),
  catalogProductAttributeGroupRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  catalogProductAttributeGroupRepositoryV1DeleteByIdDeleteParams: t.Object({
    groupId: t.Integer({ maximum: 9007199254740991 }),
  }),
  catalogProductAttributeGroupRepositoryV1DeleteByIdDeleteResponse200: t.Boolean(),
  catalogAttributeSetRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  catalogAttributeSetRepositoryV1GetGetParams: t.Object({
    attributeSetId: t.Integer({ maximum: 9007199254740991 }),
  }),
  catalogAttributeSetRepositoryV1SavePutParams: t.Object({ attributeSetId: t.String() }),
  catalogAttributeSetRepositoryV1SavePutBody: t.Object({
    attributeSet: EavDataAttributeSetInterfaceSchema,
  }),
  catalogAttributeSetRepositoryV1DeleteByIdDeleteParams: t.Object({
    attributeSetId: t.Integer({ maximum: 9007199254740991 }),
  }),
  catalogAttributeSetRepositoryV1DeleteByIdDeleteResponse200: t.Boolean(),
  catalogProductAttributeManagementV1GetAttributesGetParams: t.Object({
    attributeSetId: t.String(),
  }),
  catalogProductAttributeManagementV1GetAttributesGetResponse200: t.Array(
    CatalogDataProductAttributeInterfaceSchema,
  ),
  catalogProductAttributeManagementV1UnassignDeleteParams: t.Object({
    attributeSetId: t.String(),
    attributeCode: t.String(),
  }),
  catalogProductAttributeManagementV1UnassignDeleteResponse200: t.Boolean(),
  catalogProductAttributeGroupRepositoryV1SavePutParams: t.Object({ attributeSetId: t.String() }),
  catalogProductAttributeGroupRepositoryV1SavePutBody: t.Object({
    group: EavDataAttributeGroupInterfaceSchema,
  }),
  catalogProductAttributeRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  catalogProductAttributeRepositoryV1SavePostBody: t.Object({
    attribute: CatalogDataProductAttributeInterfaceSchema,
  }),
  catalogProductAttributeTypesListV1GetItemsGetResponse200: t.Array(
    CatalogDataProductAttributeTypeInterfaceSchema,
  ),
  catalogProductAttributeRepositoryV1GetGetParams: t.Object({ attributeCode: t.String() }),
  catalogProductAttributeRepositoryV1SavePutParams: t.Object({ attributeCode: t.String() }),
  catalogProductAttributeRepositoryV1SavePutBody: t.Object({
    attribute: CatalogDataProductAttributeInterfaceSchema,
  }),
  catalogProductAttributeRepositoryV1DeleteByIdDeleteParams: t.Object({
    attributeCode: t.String(),
  }),
  catalogProductAttributeRepositoryV1DeleteByIdDeleteResponse200: t.Boolean(),
  catalogProductAttributeOptionManagementV1GetItemsGetParams: t.Object({
    attributeCode: t.String(),
  }),
  catalogProductAttributeOptionManagementV1GetItemsGetResponse200: t.Array(
    EavDataAttributeOptionInterfaceSchema,
  ),
  catalogProductAttributeOptionManagementV1AddPostParams: t.Object({ attributeCode: t.String() }),
  catalogProductAttributeOptionManagementV1AddPostBody: t.Object({
    option: EavDataAttributeOptionInterfaceSchema,
  }),
  catalogProductAttributeOptionManagementV1AddPostResponse200: t.Boolean(),
  catalogProductAttributeOptionManagementV1DeleteDeleteParams: t.Object({
    attributeCode: t.String(),
    optionId: t.String(),
  }),
  catalogProductAttributeOptionManagementV1DeleteDeleteResponse200: t.Boolean(),
  catalogBasePriceStorageV1UpdatePostBody: t.Object({
    prices: t.Array(CatalogDataBasePriceInterfaceSchema),
  }),
  catalogBasePriceStorageV1UpdatePostResponse200: t.Array(
    CatalogDataPriceUpdateResultInterfaceSchema,
  ),
  catalogBasePriceStorageV1GetPostBody: t.Object({ skus: t.Array(t.String()) }),
  catalogBasePriceStorageV1GetPostResponse200: t.Array(CatalogDataBasePriceInterfaceSchema),
  catalogCostStorageV1UpdatePostBody: t.Object({ prices: t.Array(CatalogDataCostInterfaceSchema) }),
  catalogCostStorageV1UpdatePostResponse200: t.Array(CatalogDataPriceUpdateResultInterfaceSchema),
  catalogCostStorageV1DeletePostBody: t.Object({ skus: t.Array(t.String()) }),
  catalogCostStorageV1DeletePostResponse200: t.Boolean({
    description: 'Will return True if deleted.',
  }),
  catalogCostStorageV1GetPostBody: t.Object({ skus: t.Array(t.String()) }),
  catalogCostStorageV1GetPostResponse200: t.Array(CatalogDataCostInterfaceSchema),
  downloadableSampleRepositoryV1DeleteDeleteParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  downloadableSampleRepositoryV1DeleteDeleteResponse200: t.Boolean(),
  downloadableLinkRepositoryV1DeleteDeleteParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  downloadableLinkRepositoryV1DeleteDeleteResponse200: t.Boolean(),
  catalogProductLinkTypeListV1GetItemsGetResponse200: t.Array(
    CatalogDataProductLinkTypeInterfaceSchema,
  ),
  catalogProductLinkTypeListV1GetItemAttributesGetParams: t.Object({ type: t.String() }),
  catalogProductLinkTypeListV1GetItemAttributesGetResponse200: t.Array(
    CatalogDataProductLinkAttributeInterfaceSchema,
  ),
  catalogProductMediaAttributeManagementV1GetListGetParams: t.Object({
    attributeSetName: t.String(),
  }),
  catalogProductMediaAttributeManagementV1GetListGetResponse200: t.Array(
    CatalogDataProductAttributeInterfaceSchema,
    { description: 'list of media attributes' },
  ),
  catalogProductCustomOptionRepositoryV1SavePostBody: t.Object({
    option: CatalogDataProductCustomOptionInterfaceSchema,
  }),
  catalogProductCustomOptionTypeListV1GetItemsGetResponse200: t.Array(
    CatalogDataProductCustomOptionTypeInterfaceSchema,
  ),
  catalogProductCustomOptionRepositoryV1SavePutParams: t.Object({ optionId: t.String() }),
  catalogProductCustomOptionRepositoryV1SavePutBody: t.Object({
    option: CatalogDataProductCustomOptionInterfaceSchema,
  }),
  catalogSpecialPriceStorageV1UpdatePostBody: t.Object({
    prices: t.Array(CatalogDataSpecialPriceInterfaceSchema),
  }),
  catalogSpecialPriceStorageV1UpdatePostResponse200: t.Array(
    CatalogDataPriceUpdateResultInterfaceSchema,
  ),
  catalogSpecialPriceStorageV1DeletePostBody: t.Object({
    prices: t.Array(CatalogDataSpecialPriceInterfaceSchema),
  }),
  catalogSpecialPriceStorageV1DeletePostResponse200: t.Array(
    CatalogDataPriceUpdateResultInterfaceSchema,
  ),
  catalogSpecialPriceStorageV1GetPostBody: t.Object({ skus: t.Array(t.String()) }),
  catalogSpecialPriceStorageV1GetPostResponse200: t.Array(CatalogDataSpecialPriceInterfaceSchema),
  catalogTierPriceStorageV1ReplacePutBody: t.Object({
    prices: t.Array(CatalogDataTierPriceInterfaceSchema),
  }),
  catalogTierPriceStorageV1ReplacePutResponse200: t.Array(
    CatalogDataPriceUpdateResultInterfaceSchema,
  ),
  catalogTierPriceStorageV1UpdatePostBody: t.Object({
    prices: t.Array(CatalogDataTierPriceInterfaceSchema),
  }),
  catalogTierPriceStorageV1UpdatePostResponse200: t.Array(
    CatalogDataPriceUpdateResultInterfaceSchema,
  ),
  catalogTierPriceStorageV1DeletePostBody: t.Object({
    prices: t.Array(CatalogDataTierPriceInterfaceSchema),
  }),
  catalogTierPriceStorageV1DeletePostResponse200: t.Array(
    CatalogDataPriceUpdateResultInterfaceSchema,
  ),
  catalogTierPriceStorageV1GetPostBody: t.Object({ skus: t.Array(t.String()) }),
  catalogTierPriceStorageV1GetPostResponse200: t.Array(CatalogDataTierPriceInterfaceSchema),
  catalogProductTypeListV1GetProductTypesGetResponse200: t.Array(
    CatalogDataProductTypeInterfaceSchema,
  ),
  catalogInventoryStockRegistryV1UpdateStockItemBySkuPutParams: t.Object({
    productSku: t.String(),
    itemId: t.String(),
  }),
  catalogInventoryStockRegistryV1UpdateStockItemBySkuPutBody: t.Object({
    stockItem: CatalogInventoryDataStockItemInterfaceSchema,
  }),
  catalogInventoryStockRegistryV1UpdateStockItemBySkuPutResponse200: t.Integer({
    maximum: 9007199254740991,
  }),
  catalogProductRepositoryV1GetGetParams: t.Object({ productSku: t.String() }),
  catalogProductRepositoryV1GetGetQuery: t.Object({
    editMode: t.Optional(t.Boolean()),
    storeId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    forceReload: t.Optional(t.Boolean()),
  }),
  catalogProductRepositoryV1SavePutParams: t.Object({ productSku: t.String() }),
  catalogProductRepositoryV1SavePutBody: t.Object({
    product: CatalogDataProductInterfaceSchema,
    saveOptions: t.Optional(t.Boolean()),
  }),
  catalogProductRepositoryV1DeleteByIdDeleteParams: t.Object({ productSku: t.String() }),
  catalogProductRepositoryV1DeleteByIdDeleteResponse200: t.Boolean({
    description: 'Will returned True if deleted',
  }),
  downloadableLinkRepositoryV1GetListGetParams: t.Object({ productSku: t.String() }),
  downloadableLinkRepositoryV1GetListGetResponse200: t.Array(DownloadableDataLinkInterfaceSchema),
  downloadableLinkRepositoryV1SavePostParams: t.Object({ productSku: t.String() }),
  downloadableLinkRepositoryV1SavePostBody: t.Object({
    isGlobalScopeContent: t.Optional(t.Boolean()),
    link: DownloadableDataLinkInterfaceSchema,
  }),
  downloadableLinkRepositoryV1SavePostResponse200: t.Integer({ maximum: 9007199254740991 }),
  downloadableSampleRepositoryV1GetListGetParams: t.Object({ productSku: t.String() }),
  downloadableSampleRepositoryV1GetListGetResponse200: t.Array(
    DownloadableDataSampleInterfaceSchema,
  ),
  downloadableSampleRepositoryV1SavePostParams: t.Object({ productSku: t.String() }),
  downloadableSampleRepositoryV1SavePostBody: t.Object({
    isGlobalScopeContent: t.Optional(t.Boolean()),
    sample: DownloadableDataSampleInterfaceSchema,
  }),
  downloadableSampleRepositoryV1SavePostResponse200: t.Integer({ maximum: 9007199254740991 }),
  downloadableSampleRepositoryV1SavePutParams: t.Object({ productSku: t.String(), id: t.String() }),
  downloadableSampleRepositoryV1SavePutBody: t.Object({
    isGlobalScopeContent: t.Optional(t.Boolean()),
    sample: DownloadableDataSampleInterfaceSchema,
  }),
  downloadableSampleRepositoryV1SavePutResponse200: t.Integer({ maximum: 9007199254740991 }),
  downloadableLinkRepositoryV1SavePutParams: t.Object({ productSku: t.String(), id: t.String() }),
  downloadableLinkRepositoryV1SavePutBody: t.Object({
    isGlobalScopeContent: t.Optional(t.Boolean()),
    link: DownloadableDataLinkInterfaceSchema,
  }),
  downloadableLinkRepositoryV1SavePutResponse200: t.Integer({ maximum: 9007199254740991 }),
  catalogProductTierPriceManagementV1GetListGetParams: t.Object({
    productSku: t.String(),
    customerGroupId: t.String(),
  }),
  catalogProductTierPriceManagementV1GetListGetResponse200: t.Array(
    CatalogDataProductTierPriceInterfaceSchema,
  ),
  catalogProductTierPriceManagementV1RemoveDeleteParams: t.Object({
    productSku: t.String(),
    customerGroupId: t.String(),
    qty: t.Number(),
  }),
  catalogProductTierPriceManagementV1RemoveDeleteResponse200: t.Boolean(),
  catalogProductTierPriceManagementV1AddPostParams: t.Object({
    productSku: t.String(),
    customerGroupId: t.String(),
    price: t.Number(),
    qty: t.Number(),
  }),
  catalogProductTierPriceManagementV1AddPostResponse200: t.Boolean(),
  catalogProductLinkRepositoryV1SavePutParams: t.Object({ productSku: t.String() }),
  catalogProductLinkRepositoryV1SavePutBody: t.Object({
    entity: CatalogDataProductLinkInterfaceSchema,
  }),
  catalogProductLinkRepositoryV1SavePutResponse200: t.Boolean(),
  catalogProductLinkManagementV1SetProductLinksPostParams: t.Object({ productSku: t.String() }),
  catalogProductLinkManagementV1SetProductLinksPostBody: t.Object({
    items: t.Array(CatalogDataProductLinkInterfaceSchema),
  }),
  catalogProductLinkManagementV1SetProductLinksPostResponse200: t.Boolean(),
  catalogProductLinkManagementV1GetLinkedItemsByTypeGetParams: t.Object({
    productSku: t.String(),
    type: t.String(),
  }),
  catalogProductLinkManagementV1GetLinkedItemsByTypeGetResponse200: t.Array(
    CatalogDataProductLinkInterfaceSchema,
  ),
  catalogProductLinkRepositoryV1DeleteByIdDeleteParams: t.Object({
    productSku: t.String(),
    type: t.String(),
    linkedProductSku: t.String(),
  }),
  catalogProductLinkRepositoryV1DeleteByIdDeleteResponse200: t.Boolean(),
  catalogProductAttributeMediaGalleryManagementV1GetListGetParams: t.Object({
    productSku: t.String(),
  }),
  catalogProductAttributeMediaGalleryManagementV1GetListGetResponse200: t.Array(
    CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
  ),
  catalogProductAttributeMediaGalleryManagementV1CreatePostParams: t.Object({
    productSku: t.String(),
  }),
  catalogProductAttributeMediaGalleryManagementV1CreatePostBody: t.Object({
    entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
  }),
  catalogProductAttributeMediaGalleryManagementV1CreatePostResponse200: t.Integer({
    maximum: 9007199254740991,
    description: 'gallery entry ID',
  }),
  catalogProductAttributeMediaGalleryManagementV1GetGetParams: t.Object({
    productSku: t.String(),
    entryId: t.Integer({ maximum: 9007199254740991 }),
  }),
  catalogProductAttributeMediaGalleryManagementV1UpdatePutParams: t.Object({
    productSku: t.String(),
    entryId: t.String(),
  }),
  catalogProductAttributeMediaGalleryManagementV1UpdatePutBody: t.Object({
    entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
  }),
  catalogProductAttributeMediaGalleryManagementV1UpdatePutResponse200: t.Boolean(),
  catalogProductAttributeMediaGalleryManagementV1RemoveDeleteParams: t.Object({
    productSku: t.String(),
    entryId: t.Integer({ maximum: 9007199254740991 }),
  }),
  catalogProductAttributeMediaGalleryManagementV1RemoveDeleteResponse200: t.Boolean(),
  catalogProductCustomOptionRepositoryV1GetListGetParams: t.Object({ productSku: t.String() }),
  catalogProductCustomOptionRepositoryV1GetListGetResponse200: t.Array(
    CatalogDataProductCustomOptionInterfaceSchema,
  ),
  catalogProductCustomOptionRepositoryV1GetGetParams: t.Object({
    productSku: t.String(),
    optionId: t.Integer({ maximum: 9007199254740991 }),
  }),
  catalogProductCustomOptionRepositoryV1DeleteByIdentifierDeleteParams: t.Object({
    productSku: t.String(),
    optionId: t.Integer({ maximum: 9007199254740991 }),
  }),
  catalogProductCustomOptionRepositoryV1DeleteByIdentifierDeleteResponse200: t.Boolean(),
  catalogProductWebsiteLinkRepositoryV1SavePutParams: t.Object({ productSku: t.String() }),
  catalogProductWebsiteLinkRepositoryV1SavePutBody: t.Object({
    productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema,
  }),
  catalogProductWebsiteLinkRepositoryV1SavePutResponse200: t.Boolean({
    description: 'will returned True if website successfully assigned to product',
  }),
  catalogProductWebsiteLinkRepositoryV1SavePostParams: t.Object({ productSku: t.String() }),
  catalogProductWebsiteLinkRepositoryV1SavePostBody: t.Object({
    productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema,
  }),
  catalogProductWebsiteLinkRepositoryV1SavePostResponse200: t.Boolean({
    description: 'will returned True if website successfully assigned to product',
  }),
  catalogProductWebsiteLinkRepositoryV1DeleteByIdDeleteParams: t.Object({
    productSku: t.String(),
    websiteId: t.Integer({ maximum: 9007199254740991 }),
  }),
  catalogProductWebsiteLinkRepositoryV1DeleteByIdDeleteResponse200: t.Boolean({
    description: 'will returned True if website successfully unassigned from product',
  }),
  requisitionListRequisitionListRepositoryV1SavePostBody: t.Object({
    requisitionList: RequisitionListDataRequisitionListInterfaceSchema,
  }),
  rmaRmaManagementV1SearchGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  rmaRmaManagementV1SaveRmaPostBody: t.Object({ rmaDataObject: RmaDataRmaInterfaceSchema }),
  rmaRmaRepositoryV1GetGetParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  rmaRmaManagementV1SaveRmaPutParams: t.Object({ id: t.String() }),
  rmaRmaManagementV1SaveRmaPutBody: t.Object({ rmaDataObject: RmaDataRmaInterfaceSchema }),
  rmaRmaRepositoryV1DeleteDeleteParams: t.Object({ id: t.String() }),
  rmaRmaRepositoryV1DeleteDeleteBody: t.Object({ rmaDataObject: RmaDataRmaInterfaceSchema }),
  rmaRmaRepositoryV1DeleteDeleteResponse200: t.Boolean(),
  rmaCommentManagementV1CommentsListGetParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  rmaCommentManagementV1AddCommentPostParams: t.Object({ id: t.String() }),
  rmaCommentManagementV1AddCommentPostBody: t.Object({ data: RmaDataCommentInterfaceSchema }),
  rmaCommentManagementV1AddCommentPostResponse200: t.Boolean(),
  rmaTrackManagementV1GetShippingLabelPdfGetParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  rmaTrackManagementV1GetShippingLabelPdfGetResponse200: t.String(),
  rmaTrackManagementV1GetTracksGetParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  rmaTrackManagementV1AddTrackPostParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  rmaTrackManagementV1AddTrackPostBody: t.Object({ track: RmaDataTrackInterfaceSchema }),
  rmaTrackManagementV1AddTrackPostResponse200: t.Boolean(),
  rmaTrackManagementV1RemoveTrackByIdDeleteParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
    trackId: t.Integer({ maximum: 9007199254740991 }),
  }),
  rmaTrackManagementV1RemoveTrackByIdDeleteResponse200: t.Boolean(),
  rmaRmaAttributesManagementV1GetAllAttributesMetadataGetResponse200: t.Array(
    CustomerDataAttributeMetadataInterfaceSchema,
  ),
  rmaRmaAttributesManagementV1GetCustomAttributesMetadataGetQuery: t.Object({
    dataObjectClassName: t.Optional(t.String()),
  }),
  rmaRmaAttributesManagementV1GetCustomAttributesMetadataGetResponse200: t.Array(
    FrameworkMetadataObjectInterfaceSchema,
  ),
  rmaRmaAttributesManagementV1GetAttributesGetParams: t.Object({ formCode: t.String() }),
  rmaRmaAttributesManagementV1GetAttributesGetResponse200: t.Array(
    CustomerDataAttributeMetadataInterfaceSchema,
  ),
  rmaRmaAttributesManagementV1GetAttributeMetadataGetParams: t.Object({
    attributeCode: t.String(),
  }),
  rewardRewardManagementV1SetPostResponse200: t.Boolean(),
  salesRuleRuleRepositoryV1SavePostBody: t.Object({ rule: SalesRuleDataRuleInterfaceSchema }),
  salesRuleRuleRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  salesRuleRuleRepositoryV1GetByIdGetParams: t.Object({
    ruleId: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesRuleRuleRepositoryV1SavePutParams: t.Object({ ruleId: t.String() }),
  salesRuleRuleRepositoryV1SavePutBody: t.Object({ rule: SalesRuleDataRuleInterfaceSchema }),
  salesRuleRuleRepositoryV1DeleteByIdDeleteParams: t.Object({
    ruleId: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesRuleRuleRepositoryV1DeleteByIdDeleteResponse200: t.Boolean({
    description: 'true on success',
  }),
  searchV1SearchGetQuery: t.Object({
    'searchCriteria[requestName]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  sharedCatalogSharedCatalogRepositoryV1SavePostBody: t.Object({
    sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema,
  }),
  sharedCatalogSharedCatalogRepositoryV1SavePostResponse200: t.Integer({
    maximum: 9007199254740991,
  }),
  sharedCatalogSharedCatalogRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  sharedCatalogSharedCatalogRepositoryV1SavePutParams: t.Object({ sharedCatalogId: t.String() }),
  sharedCatalogSharedCatalogRepositoryV1SavePutBody: t.Object({
    sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema,
  }),
  sharedCatalogSharedCatalogRepositoryV1SavePutResponse200: t.Integer({
    maximum: 9007199254740991,
  }),
  sharedCatalogCategoryManagementV1AssignCategoriesPostParams: t.Object({
    sharedCatalogId: t.Integer({ maximum: 9007199254740991 }),
  }),
  sharedCatalogCategoryManagementV1AssignCategoriesPostBody: t.Object({
    categories: t.Array(CatalogDataCategoryInterfaceSchema),
  }),
  sharedCatalogCategoryManagementV1AssignCategoriesPostResponse200: t.Boolean({
    description: 'true on success',
  }),
  sharedCatalogProductManagementV1AssignProductsPostParams: t.Object({
    sharedCatalogId: t.Integer({ maximum: 9007199254740991 }),
  }),
  sharedCatalogProductManagementV1AssignProductsPostBody: t.Object({
    products: t.Array(CatalogDataProductInterfaceSchema),
  }),
  sharedCatalogProductManagementV1AssignProductsPostResponse200: t.Boolean({
    description: 'true on success',
  }),
  sharedCatalogCategoryManagementV1GetCategoriesGetParams: t.Object({
    sharedCatalogId: t.Integer({ maximum: 9007199254740991 }),
  }),
  sharedCatalogCategoryManagementV1GetCategoriesGetResponse200: t.Array(
    t.Integer({ maximum: 9007199254740991 }),
  ),
  sharedCatalogProductManagementV1GetProductsGetParams: t.Object({
    sharedCatalogId: t.Integer({ maximum: 9007199254740991 }),
  }),
  sharedCatalogProductManagementV1GetProductsGetResponse200: t.Array(t.String()),
  sharedCatalogCategoryManagementV1UnassignCategoriesPostParams: t.Object({
    sharedCatalogId: t.Integer({ maximum: 9007199254740991 }),
  }),
  sharedCatalogCategoryManagementV1UnassignCategoriesPostBody: t.Object({
    categories: t.Array(CatalogDataCategoryInterfaceSchema),
  }),
  sharedCatalogCategoryManagementV1UnassignCategoriesPostResponse200: t.Boolean({
    description: 'true on success',
  }),
  sharedCatalogProductManagementV1UnassignProductsPostParams: t.Object({
    sharedCatalogId: t.Integer({ maximum: 9007199254740991 }),
  }),
  sharedCatalogProductManagementV1UnassignProductsPostBody: t.Object({
    products: t.Array(CatalogDataProductInterfaceSchema),
  }),
  sharedCatalogProductManagementV1UnassignProductsPostResponse200: t.Boolean({
    description: 'true on success',
  }),
  sharedCatalogSharedCatalogRepositoryV1GetGetParams: t.Object({
    sharedCatalogId: t.Integer({ maximum: 9007199254740991 }),
  }),
  sharedCatalogSharedCatalogRepositoryV1DeleteByIdDeleteParams: t.Object({
    sharedCatalogId: t.Integer({ maximum: 9007199254740991 }),
  }),
  sharedCatalogSharedCatalogRepositoryV1DeleteByIdDeleteResponse200: t.Boolean({
    description: 'true on success',
  }),
  sharedCatalogCompanyManagementV1AssignCompaniesPostParams: t.Object({
    sharedCatalogId: t.Integer({ maximum: 9007199254740991 }),
  }),
  sharedCatalogCompanyManagementV1AssignCompaniesPostBody: t.Object({
    companies: t.Array(CompanyDataCompanyInterfaceSchema),
  }),
  sharedCatalogCompanyManagementV1AssignCompaniesPostResponse200: t.Boolean(),
  sharedCatalogCompanyManagementV1GetCompaniesGetParams: t.Object({
    sharedCatalogId: t.Integer({ maximum: 9007199254740991 }),
  }),
  sharedCatalogCompanyManagementV1GetCompaniesGetResponse200: t.String(),
  sharedCatalogCompanyManagementV1UnassignCompaniesPostParams: t.Object({
    sharedCatalogId: t.Integer({ maximum: 9007199254740991 }),
  }),
  sharedCatalogCompanyManagementV1UnassignCompaniesPostBody: t.Object({
    companies: t.Array(CompanyDataCompanyInterfaceSchema),
  }),
  sharedCatalogCompanyManagementV1UnassignCompaniesPostResponse200: t.Boolean(),
  salesShipmentRepositoryV1SavePostBody: t.Object({ entity: SalesDataShipmentInterfaceSchema }),
  salesShipmentTrackRepositoryV1SavePostBody: t.Object({
    entity: SalesDataShipmentTrackInterfaceSchema,
  }),
  salesShipmentTrackRepositoryV1DeleteByIdDeleteParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesShipmentTrackRepositoryV1DeleteByIdDeleteResponse200: t.Boolean(),
  salesShipmentRepositoryV1GetGetParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  salesShipmentManagementV1GetCommentsListGetParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesShipmentCommentRepositoryV1SavePostParams: t.Object({ id: t.String() }),
  salesShipmentCommentRepositoryV1SavePostBody: t.Object({
    entity: SalesDataShipmentCommentInterfaceSchema,
  }),
  salesShipmentManagementV1NotifyPostParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesShipmentManagementV1NotifyPostResponse200: t.Boolean(),
  salesShipmentManagementV1GetLabelGetParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  salesShipmentManagementV1GetLabelGetResponse200: t.String({ description: 'Shipment label.' }),
  salesShipmentRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  catalogInventoryStockRegistryV1GetLowStockItemsGetQuery: t.Object({
    scopeId: t.Integer({ maximum: 9007199254740991 }),
    qty: t.Number(),
    currentPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  catalogInventoryStockRegistryV1GetStockItemBySkuGetParams: t.Object({ productSku: t.String() }),
  catalogInventoryStockRegistryV1GetStockItemBySkuGetQuery: t.Object({
    scopeId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  catalogInventoryStockRegistryV1GetStockStatusBySkuGetParams: t.Object({ productSku: t.String() }),
  catalogInventoryStockRegistryV1GetStockStatusBySkuGetQuery: t.Object({
    scopeId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  storeStoreConfigManagerV1GetStoreConfigsGetQuery: t.Object({
    storeCodes: t.Optional(t.Array(t.String())),
  }),
  storeStoreConfigManagerV1GetStoreConfigsGetResponse200: t.Array(
    StoreDataStoreConfigInterfaceSchema,
  ),
  storeGroupRepositoryV1GetListGetResponse200: t.Array(StoreDataGroupInterfaceSchema),
  storeStoreRepositoryV1GetListGetResponse200: t.Array(StoreDataStoreInterfaceSchema),
  storeWebsiteRepositoryV1GetListGetResponse200: t.Array(StoreDataWebsiteInterfaceSchema),
  taxTaxClassRepositoryV1SavePostBody: t.Object({ taxClass: TaxDataTaxClassInterfaceSchema }),
  taxTaxClassRepositoryV1SavePostResponse200: t.String({
    description: 'id for the newly created Tax class',
  }),
  taxTaxClassRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  taxTaxClassRepositoryV1SavePutParams: t.Object({ taxClassId: t.String() }),
  taxTaxClassRepositoryV1SavePutBody: t.Object({ taxClass: TaxDataTaxClassInterfaceSchema }),
  taxTaxClassRepositoryV1SavePutResponse200: t.String({
    description: 'id for the newly created Tax class',
  }),
  taxTaxClassRepositoryV1GetGetParams: t.Object({
    taxClassId: t.Integer({ maximum: 9007199254740991 }),
  }),
  taxTaxClassRepositoryV1DeleteByIdDeleteParams: t.Object({
    taxClassId: t.Integer({ maximum: 9007199254740991 }),
  }),
  taxTaxClassRepositoryV1DeleteByIdDeleteResponse200: t.Boolean({
    description: 'True if the tax class was deleted, false otherwise',
  }),
  taxTaxRateRepositoryV1SavePutBody: t.Object({ taxRate: TaxDataTaxRateInterfaceSchema }),
  taxTaxRateRepositoryV1SavePostBody: t.Object({ taxRate: TaxDataTaxRateInterfaceSchema }),
  taxTaxRateRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  taxTaxRateRepositoryV1GetGetParams: t.Object({
    rateId: t.Integer({ maximum: 9007199254740991 }),
  }),
  taxTaxRateRepositoryV1DeleteByIdDeleteParams: t.Object({
    rateId: t.Integer({ maximum: 9007199254740991 }),
  }),
  taxTaxRateRepositoryV1DeleteByIdDeleteResponse200: t.Boolean(),
  taxTaxRuleRepositoryV1SavePutBody: t.Object({ rule: TaxDataTaxRuleInterfaceSchema }),
  taxTaxRuleRepositoryV1SavePostBody: t.Object({ rule: TaxDataTaxRuleInterfaceSchema }),
  taxTaxRuleRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  taxTaxRuleRepositoryV1GetGetParams: t.Object({
    ruleId: t.Integer({ maximum: 9007199254740991 }),
  }),
  taxTaxRuleRepositoryV1DeleteByIdDeleteParams: t.Object({
    ruleId: t.Integer({ maximum: 9007199254740991 }),
  }),
  taxTaxRuleRepositoryV1DeleteByIdDeleteResponse200: t.Boolean(),
  companyTeamRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  companyTeamRepositoryV1CreatePostParams: t.Object({
    companyId: t.Integer({ maximum: 9007199254740991 }),
  }),
  companyTeamRepositoryV1CreatePostBody: t.Object({ team: CompanyDataTeamInterfaceSchema }),
  companyTeamRepositoryV1GetGetParams: t.Object({
    companyId: t.Integer({ maximum: 9007199254740991 }),
  }),
  companyTeamRepositoryV1SavePutParams: t.Object({ companyId: t.String() }),
  companyTeamRepositoryV1SavePutBody: t.Object({ team: CompanyDataTeamInterfaceSchema }),
  companyTeamRepositoryV1SavePutResponse200: t.Boolean(),
  companyTeamRepositoryV1DeleteByIdDeleteParams: t.Object({
    companyId: t.Integer({ maximum: 9007199254740991 }),
  }),
  temandoShippingRmaRmaShipmentManagementV1AssignShipmentIdsPutParams: t.Object({
    rmaId: t.Integer({ maximum: 9007199254740991 }),
  }),
  temandoShippingRmaRmaShipmentManagementV1AssignShipmentIdsPutBody: t.Object({
    returnShipmentIds: t.Array(t.String()),
  }),
  temandoShippingRmaRmaShipmentManagementV1AssignShipmentIdsPutResponse200: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of successfully assigned shipment IDs.',
  }),
  salesTransactionRepositoryV1GetListGetQuery: t.Object({
    'searchCriteria[filterGroups][0][filters][0][field]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][value]': t.Optional(t.String()),
    'searchCriteria[filterGroups][0][filters][0][conditionType]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][field]': t.Optional(t.String()),
    'searchCriteria[sortOrders][0][direction]': t.Optional(t.String()),
    'searchCriteria[pageSize]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'searchCriteria[currentPage]': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  salesTransactionRepositoryV1GetGetParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  worldpayGuestPaymentInformationManagementProxyV1SavePaymentInformationAndPlaceOrderPostParams:
    t.Object({ cartId: t.String() }),
  worldpayGuestPaymentInformationManagementProxyV1SavePaymentInformationAndPlaceOrderPostBody:
    t.Object({
      billingAddress: t.Optional(QuoteDataAddressInterfaceSchema),
      email: t.String(),
      paymentMethod: QuoteDataPaymentInterfaceSchema,
    }),
  worldpayGuestPaymentInformationManagementProxyV1SavePaymentInformationAndPlaceOrderPostResponse200:
    t.Integer({ maximum: 9007199254740991, description: 'Order ID.' }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
