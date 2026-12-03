import { t } from 'elysia'
import {
  BundleDataLinkInterfaceSchema,
  BundleDataOptionInterfaceSchema,
  CatalogDataCategoryInterfaceSchema,
  CatalogDataCategoryProductLinkInterfaceSchema,
  CatalogDataProductAttributeInterfaceSchema,
  CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema,
  CatalogDataProductCustomOptionInterfaceSchema,
  CatalogDataProductInterfaceSchema,
  CatalogDataProductWebsiteLinkInterfaceSchema,
  CatalogDataSpecialPriceInterfaceSchema,
  CatalogDataTierPriceInterfaceSchema,
  CheckoutDataShippingInformationInterfaceSchema,
  CheckoutDataTotalsInformationInterfaceSchema,
  CmsDataBlockInterfaceSchema,
  CmsDataPageInterfaceSchema,
  CompanyCreditDataCreditBalanceOptionsInterfaceSchema,
  CompanyDataCompanyInterfaceSchema,
  CompanyDataRoleInterfaceSchema,
  CompanyDataTeamInterfaceSchema,
  ConfigurableProductDataOptionInterfaceSchema,
  CustomerDataCustomerInterfaceSchema,
  CustomerDataGroupInterfaceSchema,
  DownloadableDataLinkInterfaceSchema,
  DownloadableDataSampleInterfaceSchema,
  EavDataAttributeGroupInterfaceSchema,
  EavDataAttributeSetInterfaceSchema,
  FrameworkAttributeInterfaceSchema,
  GiftCardAccountDataGiftCardAccountInterfaceSchema,
  GiftMessageDataMessageInterfaceSchema,
  GiftWrappingDataWrappingInterfaceSchema,
  QuoteDataAddressInterfaceSchema,
  QuoteDataCartInterfaceSchema,
  QuoteDataCartItemInterfaceSchema,
  QuoteDataPaymentInterfaceSchema,
  QuoteDataTotalsAdditionalDataInterfaceSchema,
  RmaDataRmaInterfaceSchema,
  SalesDataOrderInterfaceSchema,
  SalesRuleDataCouponInterfaceSchema,
  SalesRuleDataRuleInterfaceSchema,
  SharedCatalogDataSharedCatalogInterfaceSchema,
  TaxDataTaxClassInterfaceSchema,
  TaxDataTaxRateInterfaceSchema,
  TaxDataTaxRuleInterfaceSchema,
} from './schemas'

export const AmazonPaymentAddressManagementV1GetBillingAddressPutAmazonpaymentaddressmanagementv1getbillingaddressputbodyRequestBodySchema =
  t.Object({ addressConsentToken: t.String() })

export const BundleProductLinkManagementV1SaveChildPutBundleproductlinkmanagementv1savechildputbodyRequestBodySchema =
  t.Object({ linkedProduct: BundleDataLinkInterfaceSchema })

export const BundleProductOptionManagementV1SavePostBundleproductoptionmanagementv1savepostbodyRequestBodySchema =
  t.Object({ option: BundleDataOptionInterfaceSchema })

export const CatalogBasePriceStorageV1GetPostCatalogbasepricestoragev1getpostbodyRequestBodySchema =
  t.Object({ skus: t.Array(t.String()) })

export const CatalogCategoryLinkRepositoryV1SavePostCatalogcategorylinkrepositoryv1savepostbodyRequestBodySchema =
  t.Object({ productLink: CatalogDataCategoryProductLinkInterfaceSchema })

export const CatalogCategoryRepositoryV1SavePostCatalogcategoryrepositoryv1savepostbodyRequestBodySchema =
  t.Object({ category: CatalogDataCategoryInterfaceSchema })

export const CatalogProductAttributeGroupRepositoryV1SavePostCatalogproductattributegrouprepositoryv1savepostbodyRequestBodySchema =
  t.Object({ group: EavDataAttributeGroupInterfaceSchema })

export const CatalogProductAttributeMediaGalleryManagementV1CreatePostCatalogproductattributemediagallerymanagementv1createpostbodyRequestBodySchema =
  t.Object({ entry: CatalogDataProductAttributeMediaGalleryEntryInterfaceSchema })

export const CatalogProductAttributeRepositoryV1SavePostCatalogproductattributerepositoryv1savepostbodyRequestBodySchema =
  t.Object({ attribute: CatalogDataProductAttributeInterfaceSchema })

export const CatalogProductCustomOptionRepositoryV1SavePostCatalogproductcustomoptionrepositoryv1savepostbodyRequestBodySchema =
  t.Object({ option: CatalogDataProductCustomOptionInterfaceSchema })

export const CatalogProductRepositoryV1SavePostCatalogproductrepositoryv1savepostbodyRequestBodySchema =
  t.Object({ product: CatalogDataProductInterfaceSchema, saveOptions: t.Optional(t.Boolean()) })

export const CatalogProductWebsiteLinkRepositoryV1SavePostCatalogproductwebsitelinkrepositoryv1savepostbodyRequestBodySchema =
  t.Object({ productWebsiteLink: CatalogDataProductWebsiteLinkInterfaceSchema })

export const CatalogSpecialPriceStorageV1UpdatePostCatalogspecialpricestoragev1updatepostbodyRequestBodySchema =
  t.Object({ prices: t.Array(CatalogDataSpecialPriceInterfaceSchema) })

export const CatalogTierPriceStorageV1UpdatePostCatalogtierpricestoragev1updatepostbodyRequestBodySchema =
  t.Object({ prices: t.Array(CatalogDataTierPriceInterfaceSchema) })

export const CheckoutGuestPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostCheckoutguestpaymentinformationmanagementv1savepaymentinformationandplaceorderpostbodyRequestBodySchema =
  t.Object({
    billingAddress: t.Optional(QuoteDataAddressInterfaceSchema),
    email: t.String(),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
  })

export const CheckoutPaymentInformationManagementV1SavePaymentInformationAndPlaceOrderPostCheckoutpaymentinformationmanagementv1savepaymentinformationandplaceorderpostbodyRequestBodySchema =
  t.Object({
    billingAddress: t.Optional(QuoteDataAddressInterfaceSchema),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
  })

export const CheckoutShippingInformationManagementV1SaveAddressInformationPostCheckoutshippinginformationmanagementv1saveaddressinformationpostbodyRequestBodySchema =
  t.Object({ addressInformation: CheckoutDataShippingInformationInterfaceSchema })

export const CheckoutTotalsInformationManagementV1CalculatePostCheckouttotalsinformationmanagementv1calculatepostbodyRequestBodySchema =
  t.Object({ addressInformation: CheckoutDataTotalsInformationInterfaceSchema })

export const CmsBlockRepositoryV1SavePostCmsblockrepositoryv1savepostbodyRequestBodySchema =
  t.Object({ block: CmsDataBlockInterfaceSchema })

export const CmsPageRepositoryV1SavePostCmspagerepositoryv1savepostbodyRequestBodySchema = t.Object(
  { page: CmsDataPageInterfaceSchema },
)

export const CompanyCompanyRepositoryV1SavePostCompanycompanyrepositoryv1savepostbodyRequestBodySchema =
  t.Object({ company: CompanyDataCompanyInterfaceSchema })

export const CompanyCreditCreditBalanceManagementV1DecreasePostCompanycreditcreditbalancemanagementv1decreasepostbodyRequestBodySchema =
  t.Object({
    comment: t.Optional(t.String({ description: '[optional]' })),
    currency: t.String(),
    operationType: t.Integer({ maximum: 9007199254740991 }),
    options: t.Optional(CompanyCreditDataCreditBalanceOptionsInterfaceSchema),
    value: t.Number(),
  })

export const CompanyRoleRepositoryV1SavePostCompanyrolerepositoryv1savepostbodyRequestBodySchema =
  t.Object({ role: CompanyDataRoleInterfaceSchema })

export const CompanyTeamRepositoryV1CreatePostCompanyteamrepositoryv1createpostbodyRequestBodySchema =
  t.Object({ team: CompanyDataTeamInterfaceSchema })

export const ConfigurableProductOptionRepositoryV1SavePostConfigurableproductoptionrepositoryv1savepostbodyRequestBodySchema =
  t.Object({ option: ConfigurableProductDataOptionInterfaceSchema })

export const CustomerAccountManagementV1ActivateByIdPutCustomeraccountmanagementv1activatebyidputbodyRequestBodySchema =
  t.Object({ confirmationKey: t.String() })

export const CustomerCustomerRepositoryV1SavePutCustomercustomerrepositoryv1saveputbodyRequestBodySchema =
  t.Object({ customer: CustomerDataCustomerInterfaceSchema, passwordHash: t.Optional(t.String()) })

export const CustomerGroupRepositoryV1SavePostCustomergrouprepositoryv1savepostbodyRequestBodySchema =
  t.Object({ group: CustomerDataGroupInterfaceSchema })

export const DownloadableLinkRepositoryV1SavePostDownloadablelinkrepositoryv1savepostbodyRequestBodySchema =
  t.Object({
    isGlobalScopeContent: t.Optional(t.Boolean()),
    link: DownloadableDataLinkInterfaceSchema,
  })

export const DownloadableSampleRepositoryV1SavePostDownloadablesamplerepositoryv1savepostbodyRequestBodySchema =
  t.Object({
    isGlobalScopeContent: t.Optional(t.Boolean()),
    sample: DownloadableDataSampleInterfaceSchema,
  })

export const EavAttributeSetRepositoryV1SavePutEavattributesetrepositoryv1saveputbodyRequestBodySchema =
  t.Object({ attributeSet: EavDataAttributeSetInterfaceSchema })

export const GiftCardAccountGuestGiftCardAccountManagementV1AddGiftCardPostGiftcardaccountguestgiftcardaccountmanagementv1addgiftcardpostbodyRequestBodySchema =
  t.Object({ giftCardAccountData: GiftCardAccountDataGiftCardAccountInterfaceSchema })

export const GiftMessageCartRepositoryV1SavePostGiftmessagecartrepositoryv1savepostbodyRequestBodySchema =
  t.Object({ giftMessage: GiftMessageDataMessageInterfaceSchema })

export const GiftRegistryShippingMethodManagementV1EstimateByRegistryIdPostGiftregistryshippingmethodmanagementv1estimatebyregistryidpostbodyRequestBodySchema =
  t.Object({
    registryId: t.Integer({ maximum: 9007199254740991, description: 'The estimate registry id' }),
  })

export const GiftWrappingWrappingRepositoryV1SavePostGiftwrappingwrappingrepositoryv1savepostbodyRequestBodySchema =
  t.Object({
    data: GiftWrappingDataWrappingInterfaceSchema,
    storeId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  })

export const IntegrationAdminTokenServiceV1CreateAdminAccessTokenPostIntegrationadmintokenservicev1createadminaccesstokenpostbodyRequestBodySchema =
  t.Object({ password: t.String(), username: t.String() })

export const QuoteBillingAddressManagementV1AssignPostQuotebillingaddressmanagementv1assignpostbodyRequestBodySchema =
  t.Object({ address: QuoteDataAddressInterfaceSchema, useForShipping: t.Optional(t.Boolean()) })

export const QuoteCartItemRepositoryV1SavePostQuotecartitemrepositoryv1savepostbodyRequestBodySchema =
  t.Object({ cartItem: QuoteDataCartItemInterfaceSchema })

export const QuoteCartManagementV1AssignCustomerPutQuotecartmanagementv1assigncustomerputbodyRequestBodySchema =
  t.Object({
    customerId: t.Integer({ maximum: 9007199254740991, description: 'The customer ID.' }),
    storeId: t.Integer({ maximum: 9007199254740991 }),
  })

export const QuoteCartManagementV1PlaceOrderPutQuotecartmanagementv1placeorderputbodyRequestBodySchema =
  t.Object({ paymentMethod: t.Optional(QuoteDataPaymentInterfaceSchema) })

export const QuoteCartRepositoryV1SavePutQuotecartrepositoryv1saveputbodyRequestBodySchema =
  t.Object({ quote: QuoteDataCartInterfaceSchema })

export const QuoteCartTotalManagementV1CollectTotalsPutQuotecarttotalmanagementv1collecttotalsputbodyRequestBodySchema =
  t.Object({
    additionalData: t.Optional(QuoteDataTotalsAdditionalDataInterfaceSchema),
    paymentMethod: QuoteDataPaymentInterfaceSchema,
    shippingCarrierCode: t.Optional(t.String({ description: 'The carrier code.' })),
    shippingMethodCode: t.Optional(t.String({ description: 'The shipping method code.' })),
  })

export const QuotePaymentMethodManagementV1SetPutQuotepaymentmethodmanagementv1setputbodyRequestBodySchema =
  t.Object({ method: QuoteDataPaymentInterfaceSchema })

export const QuoteShipmentEstimationV1EstimateByExtendedAddressPostQuoteshipmentestimationv1estimatebyextendedaddresspostbodyRequestBodySchema =
  t.Object({ address: QuoteDataAddressInterfaceSchema })

export const QuoteShippingMethodManagementV1EstimateByAddressIdPostQuoteshippingmethodmanagementv1estimatebyaddressidpostbodyRequestBodySchema =
  t.Object({
    addressId: t.Integer({ maximum: 9007199254740991, description: 'The estimate address id' }),
  })

export const RmaRmaManagementV1SaveRmaPostRmarmamanagementv1savermapostbodyRequestBodySchema =
  t.Object({ rmaDataObject: RmaDataRmaInterfaceSchema })

export const SalesOrderRepositoryV1SavePostSalesorderrepositoryv1savepostbodyRequestBodySchema =
  t.Object({ entity: SalesDataOrderInterfaceSchema })

export const SalesRuleCouponRepositoryV1SavePostSalesrulecouponrepositoryv1savepostbodyRequestBodySchema =
  t.Object({ coupon: SalesRuleDataCouponInterfaceSchema })

export const SalesRuleRuleRepositoryV1SavePostSalesrulerulerepositoryv1savepostbodyRequestBodySchema =
  t.Object({ rule: SalesRuleDataRuleInterfaceSchema })

export const SharedCatalogCategoryManagementV1AssignCategoriesPostSharedcatalogcategorymanagementv1assigncategoriespostbodyRequestBodySchema =
  t.Object({ categories: t.Array(CatalogDataCategoryInterfaceSchema) })

export const SharedCatalogCompanyManagementV1AssignCompaniesPostSharedcatalogcompanymanagementv1assigncompaniespostbodyRequestBodySchema =
  t.Object({ companies: t.Array(CompanyDataCompanyInterfaceSchema) })

export const SharedCatalogProductManagementV1AssignProductsPostSharedcatalogproductmanagementv1assignproductspostbodyRequestBodySchema =
  t.Object({ products: t.Array(CatalogDataProductInterfaceSchema) })

export const SharedCatalogSharedCatalogRepositoryV1SavePostSharedcatalogsharedcatalogrepositoryv1savepostbodyRequestBodySchema =
  t.Object({ sharedCatalog: SharedCatalogDataSharedCatalogInterfaceSchema })

export const TaxTaxClassRepositoryV1SavePostTaxtaxclassrepositoryv1savepostbodyRequestBodySchema =
  t.Object({ taxClass: TaxDataTaxClassInterfaceSchema })

export const TaxTaxRateRepositoryV1SavePostTaxtaxraterepositoryv1savepostbodyRequestBodySchema =
  t.Object({ taxRate: TaxDataTaxRateInterfaceSchema })

export const TaxTaxRuleRepositoryV1SavePostTaxtaxrulerepositoryv1savepostbodyRequestBodySchema =
  t.Object({ rule: TaxDataTaxRuleInterfaceSchema })

export const TemandoShippingCollectionPointCartCollectionPointManagementV1SaveSearchRequestPutTemandoshippingcollectionpointcartcollectionpointmanagementv1savesearchrequestputbodyRequestBodySchema =
  t.Object({ countryId: t.String(), postcode: t.String() })

export const TemandoShippingCollectionPointCartCollectionPointManagementV1SelectCollectionPointPostTemandoshippingcollectionpointcartcollectionpointmanagementv1selectcollectionpointpostbodyRequestBodySchema =
  t.Object({ entityId: t.Integer({ maximum: 9007199254740991 }) })

export const TemandoShippingQuoteCartCheckoutFieldManagementV1SaveCheckoutFieldsPostTemandoshippingquotecartcheckoutfieldmanagementv1savecheckoutfieldspostbodyRequestBodySchema =
  t.Object({ serviceSelection: t.Array(FrameworkAttributeInterfaceSchema) })

export const TemandoShippingQuoteCartDeliveryOptionManagementV1SavePostTemandoshippingquotecartdeliveryoptionmanagementv1savepostbodyRequestBodySchema =
  t.Object({ selectedOption: t.String() })
