import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountAdsLinkSchema,
  AccountAutomaticImprovementsSchema,
  AccountBusinessInformationSchema,
  AccountConversionSettingsSchema,
  AccountGoogleMyBusinessLinkSchema,
  AccountSchema,
  AccountStatusSchema,
  AccountTaxSchema,
  AccountTaxTaxRuleSchema,
  AccountUserSchema,
  AccountYouTubeChannelLinkSchema,
  AccountsClaimWebsiteResponseSchema,
  AccountsLinkResponseSchema,
  AccountsListLinksResponseSchema,
  AccountsListResponseSchema,
  AccountsUpdateLabelsResponseSchema,
  AccountstatusesListResponseSchema,
  AccounttaxListResponseSchema,
  BuyOnGoogleProgramStatusSchema,
  CaptureOrderResponseSchema,
  CollectionFeaturedProductSchema,
  CollectionSchema,
  CollectionStatusSchema,
  ConversionSourceSchema,
  CssSchema,
  CustomAttributeSchema,
  DatafeedFetchScheduleSchema,
  DatafeedFormatSchema,
  DatafeedSchema,
  DatafeedStatusSchema,
  DatafeedTargetSchema,
  DatafeedsFetchNowResponseSchema,
  DatafeedsListResponseSchema,
  DatafeedstatusesListResponseSchema,
  DateTimeSchema,
  ECommercePlatformLinkInfoSchema,
  FreeListingsProgramStatusSchema,
  GenerateRecommendationsResponseSchema,
  GoogleAnalyticsLinkSchema,
  InstallmentSchema,
  InvoiceSummarySchema,
  LiaCountrySettingsSchema,
  LiaSettingsSchema,
  LiasettingsGetAccessibleGmbAccountsResponseSchema,
  LiasettingsListResponseSchema,
  LiasettingsRequestGmbAccessResponseSchema,
  LiasettingsRequestInventoryVerificationResponseSchema,
  LiasettingsSetInventoryVerificationContactResponseSchema,
  LiasettingsSetPosDataProviderResponseSchema,
  ListCollectionStatusesResponseSchema,
  ListCollectionsResponseSchema,
  ListConversionSourcesResponseSchema,
  ListCssesResponseSchema,
  ListMethodQuotasResponseSchema,
  ListRegionsResponseSchema,
  ListRepricingProductReportsResponseSchema,
  ListRepricingRuleReportsResponseSchema,
  ListRepricingRulesResponseSchema,
  ListReturnPolicyOnlineResponseSchema,
  LocalInventorySchema,
  LoyaltyPointsSchema,
  MerchantCenterDestinationSchema,
  MerchantOrderReturnSchema,
  MonetaryAmountSchema,
  OrderMerchantProvidedAnnotationSchema,
  OrderSchema,
  OrderShipmentLineItemShipmentSchema,
  OrderTrackingSignalLineItemDetailsSchema,
  OrderTrackingSignalSchema,
  OrderTrackingSignalShipmentLineItemMappingSchema,
  OrderTrackingSignalShippingInfoSchema,
  OrderinvoicesCreateChargeInvoiceResponseSchema,
  OrderinvoicesCreateRefundInvoiceResponseSchema,
  OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema,
  OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema,
  OrderreportsListDisbursementsResponseSchema,
  OrderreportsListTransactionsResponseSchema,
  OrderreturnsAcknowledgeResponseSchema,
  OrderreturnsCreateOrderReturnResponseSchema,
  OrderreturnsLineItemSchema,
  OrderreturnsListResponseSchema,
  OrderreturnsProcessResponseSchema,
  OrderreturnsRefundOperationSchema,
  OrderreturnsReturnItemSchema,
  OrdersAcknowledgeResponseSchema,
  OrdersAdvanceTestOrderResponseSchema,
  OrdersCancelLineItemResponseSchema,
  OrdersCancelResponseSchema,
  OrdersCancelTestOrderByCustomerResponseSchema,
  OrdersCreateTestOrderResponseSchema,
  OrdersCreateTestReturnResponseSchema,
  OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema,
  OrdersCustomBatchRequestEntryRefundItemItemSchema,
  OrdersCustomBatchRequestEntryRefundItemShippingSchema,
  OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema,
  OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema,
  OrdersGetByMerchantOrderIdResponseSchema,
  OrdersGetTestOrderTemplateResponseSchema,
  OrdersInStoreRefundLineItemResponseSchema,
  OrdersListResponseSchema,
  OrdersRefundItemResponseSchema,
  OrdersRefundOrderResponseSchema,
  OrdersRejectReturnLineItemResponseSchema,
  OrdersReturnRefundLineItemResponseSchema,
  OrdersSetLineItemMetadataResponseSchema,
  OrdersShipLineItemsResponseSchema,
  OrdersUpdateLineItemShippingDetailsResponseSchema,
  OrdersUpdateMerchantOrderIdResponseSchema,
  OrdersUpdateShipmentResponseSchema,
  PaymentServiceProviderLinkInfoSchema,
  PosInventoryResponseSchema,
  PosListResponseSchema,
  PosSaleResponseSchema,
  PosStoreSchema,
  PostalCodeGroupSchema,
  PriceAmountSchema,
  PriceSchema,
  ProductDeliveryTimeAreaDeliveryTimeSchema,
  ProductDeliveryTimeSchema,
  ProductDimensionSchema,
  ProductIdSchema,
  ProductProductDetailSchema,
  ProductSchema,
  ProductShippingDimensionSchema,
  ProductShippingSchema,
  ProductShippingWeightSchema,
  ProductStatusSchema,
  ProductSubscriptionCostSchema,
  ProductTaxSchema,
  ProductUnitPricingBaseMeasureSchema,
  ProductUnitPricingMeasureSchema,
  ProductWeightSchema,
  ProductsListResponseSchema,
  ProductstatusesListResponseSchema,
  PromotionPromotionStatusSchema,
  PromotionSchema,
  PubsubNotificationSettingsSchema,
  RegionGeoTargetAreaSchema,
  RegionPostalCodeAreaSchema,
  RegionSchema,
  RegionalInventorySchema,
  RepricingRuleCostOfGoodsSaleRuleSchema,
  RepricingRuleEffectiveTimeSchema,
  RepricingRuleEligibleOfferMatcherSchema,
  RepricingRuleRestrictionSchema,
  RepricingRuleSchema,
  RepricingRuleStatsBasedRuleSchema,
  RequestPhoneVerificationResponseSchema,
  ReturnAddressAddressSchema,
  ReturnAddressSchema,
  ReturnPolicyOnlinePolicySchema,
  ReturnPolicyOnlineRestockingFeeSchema,
  ReturnPolicyOnlineReturnReasonCategoryInfoSchema,
  ReturnPolicyOnlineSchema,
  ReturnPolicyPolicySchema,
  ReturnPolicySchema,
  ReturnPolicySeasonalOverrideSchema,
  ReturnShippingLabelSchema,
  ReturnaddressListResponseSchema,
  ReturnpolicyListResponseSchema,
  SearchResponseSchema,
  ServiceSchema,
  SettlementReportSchema,
  SettlementreportsListResponseSchema,
  SettlementtransactionsListResponseSchema,
  ShipmentInvoiceLineItemInvoiceSchema,
  ShipmentInvoiceSchema,
  ShippingSettingsSchema,
  ShippingsettingsGetSupportedCarriersResponseSchema,
  ShippingsettingsGetSupportedHolidaysResponseSchema,
  ShippingsettingsGetSupportedPickupServicesResponseSchema,
  ShippingsettingsListResponseSchema,
  ShoppingAdsProgramStatusSchema,
  TestOrderSchema,
  TimePeriodSchema,
  VerifyPhoneNumberResponseSchema,
  WarehouseSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getCssGroupIdCsses: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        cssGroupId: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListCssesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCssGroupIdCssesCssDomainId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        cssGroupId: 'string',
        cssDomainId: 'string',
      }),
    )
    .output(CssSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCssGroupIdCssesCssDomainIdUpdatelabels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        cssGroupId: 'string',
        cssDomainId: 'string',
        'labelIds?': type('string[]').describe('The list of label IDs.'),
      }),
    )
    .output(CssSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccounts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'label?': 'string',
        'maxResults?': 'number.integer',
        'name?': 'string',
        'pageToken?': 'string',
        'view?': "'MERCHANT' | 'CSS'",
      }),
    )
    .output(AccountsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccounts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'accountManagement?': type('string').describe(
          'Output only. How the account is managed. Acceptable values are: - "`manual`" - "`automatic`" ',
        ),
        'adsLinks?': type(AccountAdsLinkSchema)
          .array()
          .describe(
            'Linked Ads accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the Ads interface or through the Google Ads API. To delete an active link, or to cancel a link request, remove it from the list.',
          ),
        'adultContent?': type('boolean').describe(
          'Indicates whether the merchant sells adult content.',
        ),
        'automaticImprovements?': AccountAutomaticImprovementsSchema.describe(
          'The automatic improvements of the account can be used to automatically update items, improve images and shipping. Each section inside AutomaticImprovements is updated separately.',
        ),
        'automaticLabelIds?': type('string[]').describe(
          'Automatically created label IDs that are assigned to the account by CSS Center.',
        ),
        'businessInformation?': AccountBusinessInformationSchema.describe(
          'The business information of the account.',
        ),
        'conversionSettings?': AccountConversionSettingsSchema.describe(
          'Settings for conversion tracking.',
        ),
        'cssId?': type('string').describe('ID of CSS the account belongs to.'),
        'googleMyBusinessLink?': AccountGoogleMyBusinessLinkSchema.describe(
          'The Business Profile which is linked or in the process of being linked with the Merchant Center account.',
        ),
        'id?': type('string').describe('Required. 64-bit Merchant Center account ID.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#account`".',
        ),
        'labelIds?': type('string[]').describe(
          'Manually created label IDs that are assigned to the account by CSS.',
        ),
        'name?': type('string').describe('Required. Display name for the account.'),
        'sellerId?': type('string').describe(
          'Client-specific, locally-unique, internal ID for the child account.',
        ),
        'users?': type(AccountUserSchema)
          .array()
          .describe(
            'Users with access to the account. Every account (except for subaccounts) must have at least one admin user.',
          ),
        'websiteUrl?': type('string').describe("The merchant's website."),
        'youtubeChannelLinks?': type(AccountYouTubeChannelLinkSchema)
          .array()
          .describe(
            'Linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
          ),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccountsAccountId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        accountId: 'string',
        'view?': "'MERCHANT' | 'CSS'",
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdAccountsAccountId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        accountId: 'string',
        'accountManagement?': type('string').describe(
          'Output only. How the account is managed. Acceptable values are: - "`manual`" - "`automatic`" ',
        ),
        'adsLinks?': type(AccountAdsLinkSchema)
          .array()
          .describe(
            'Linked Ads accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the Ads interface or through the Google Ads API. To delete an active link, or to cancel a link request, remove it from the list.',
          ),
        'adultContent?': type('boolean').describe(
          'Indicates whether the merchant sells adult content.',
        ),
        'automaticImprovements?': AccountAutomaticImprovementsSchema.describe(
          'The automatic improvements of the account can be used to automatically update items, improve images and shipping. Each section inside AutomaticImprovements is updated separately.',
        ),
        'automaticLabelIds?': type('string[]').describe(
          'Automatically created label IDs that are assigned to the account by CSS Center.',
        ),
        'businessInformation?': AccountBusinessInformationSchema.describe(
          'The business information of the account.',
        ),
        'conversionSettings?': AccountConversionSettingsSchema.describe(
          'Settings for conversion tracking.',
        ),
        'cssId?': type('string').describe('ID of CSS the account belongs to.'),
        'googleMyBusinessLink?': AccountGoogleMyBusinessLinkSchema.describe(
          'The Business Profile which is linked or in the process of being linked with the Merchant Center account.',
        ),
        'id?': type('string').describe('Required. 64-bit Merchant Center account ID.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#account`".',
        ),
        'labelIds?': type('string[]').describe(
          'Manually created label IDs that are assigned to the account by CSS.',
        ),
        'name?': type('string').describe('Required. Display name for the account.'),
        'sellerId?': type('string').describe(
          'Client-specific, locally-unique, internal ID for the child account.',
        ),
        'users?': type(AccountUserSchema)
          .array()
          .describe(
            'Users with access to the account. Every account (except for subaccounts) must have at least one admin user.',
          ),
        'websiteUrl?': type('string').describe("The merchant's website."),
        'youtubeChannelLinks?': type(AccountYouTubeChannelLinkSchema)
          .array()
          .describe(
            'Linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
          ),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdAccountsAccountId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        accountId: 'string',
        'force?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccountsAccountIdClaimwebsite: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        accountId: 'string',
        'overwrite?': 'boolean',
      }),
    )
    .output(AccountsClaimWebsiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccountsAccountIdLink: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        accountId: 'string',
        'action?': type('string').describe(
          'Action to perform for this link. The `"request"` action is only available to select merchants. Acceptable values are: - "`approve`" - "`remove`" - "`request`" ',
        ),
        'eCommercePlatformLinkInfo?': ECommercePlatformLinkInfoSchema.describe(
          'Additional information required for `eCommercePlatform` link type.',
        ),
        'linkType?': type('string').describe(
          'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" - "`paymentServiceProvider`" ',
        ),
        'linkedAccountId?': type('string').describe('The ID of the linked account.'),
        'paymentServiceProviderLinkInfo?': PaymentServiceProviderLinkInfoSchema.describe(
          'Additional information required for `paymentServiceProvider` link type.',
        ),
        'services?': type('string[]').describe(
          ' Acceptable values are: - "`shoppingAdsProductManagement`" - "`shoppingActionsProductManagement`" - "`shoppingActionsOrderManagement`" - "`paymentProcessing`" ',
        ),
      }),
    )
    .output(AccountsLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccountsAccountIdListlinks: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        accountId: 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(AccountsListLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccountsAccountIdRequestphoneverification: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        accountId: 'string',
        'languageCode?': type('string').describe(
          'Language code [IETF BCP 47 syntax](https://tools.ietf.org/html/bcp47) (for example, en-US). Language code is used to provide localized `SMS` and `PHONE_CALL`. Default language used is en-US if not provided.',
        ),
        'phoneNumber?': type('string').describe('Phone number to be verified.'),
        'phoneRegionCode?': type('string').describe(
          'Required. Two letter country code for the phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes.',
        ),
        'phoneVerificationMethod?': type(
          "'PHONE_VERIFICATION_METHOD_UNSPECIFIED' | 'SMS' | 'PHONE_CALL'",
        ).describe('Verification method to receive verification code.'),
      }),
    )
    .output(RequestPhoneVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccountsAccountIdUpdatelabels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        accountId: 'string',
        'labelIds?': type('string[]').describe(
          'The IDs of labels that should be assigned to the account.',
        ),
      }),
    )
    .output(AccountsUpdateLabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccountsAccountIdVerifyphonenumber: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        accountId: 'string',
        'phoneVerificationMethod?': type(
          "'PHONE_VERIFICATION_METHOD_UNSPECIFIED' | 'SMS' | 'PHONE_CALL'",
        ).describe('Verification method used to receive verification code.'),
        'verificationCode?': type('string').describe(
          'The verification code that was sent to the phone number for validation.',
        ),
        'verificationId?': type('string').describe(
          'The verification ID returned by `requestphoneverification`.',
        ),
      }),
    )
    .output(VerifyPhoneNumberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccountstatuses: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'destinations?': 'string[]',
        'maxResults?': 'number.integer',
        'name?': 'string',
        'pageToken?': 'string',
      }),
    )
    .output(AccountstatusesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccountstatusesAccountId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        accountId: 'string',
        'destinations?': 'string[]',
      }),
    )
    .output(AccountStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccounttax: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(AccounttaxListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccounttaxAccountId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        accountId: 'string',
      }),
    )
    .output(AccountTaxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdAccounttaxAccountId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        accountId: 'string',
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountTax`".',
        ),
        'rules?': type(AccountTaxTaxRuleSchema)
          .array()
          .describe(
            'Tax rules. Updating the tax rules will enable "US" taxes (not reversible). Defining no rules is equivalent to not charging tax at all.',
          ),
      }),
    )
    .output(AccountTaxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdBuyongoogleprogramsRegionCode: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        regionCode: 'string',
      }),
    )
    .output(BuyOnGoogleProgramStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdBuyongoogleprogramsRegionCode: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        regionCode: 'string',
        'updateMask?': 'string',
        'businessModel?': type(
          "'BUSINESS_MODEL_UNSPECIFIED' | 'MANUFACTURER' | 'IMPORTER' | 'RESELLER' | 'OTHER'",
        )
          .array()
          .describe('The business models in which merchant participates.'),
        'customerServicePendingEmail?': type('string').describe(
          'The customer service pending email. After verification this field becomes empty.',
        ),
        'customerServicePendingPhoneNumber?': type('string').describe(
          'The pending phone number specified for BuyOnGoogle program. It might be different than account level phone number. In order to update this field the customer_service_pending_phone_region_code must also be set. After verification this field becomes empty.',
        ),
        'customerServicePendingPhoneRegionCode?': type('string').describe(
          'Two letter country code for the pending phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes. In order to update this field the customer_service_pending_phone_number must also be set. After verification this field becomes empty.',
        ),
        'customerServiceVerifiedEmail?': type('string').describe(
          'Output only. The customer service verified email.',
        ),
        'customerServiceVerifiedPhoneNumber?': type('string').describe(
          'Output only. The verified phone number specified for BuyOnGoogle program. It might be different than account level phone number.',
        ),
        'customerServiceVerifiedPhoneRegionCode?': type('string').describe(
          'Output only. Two letter country code for the verified phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes.',
        ),
        'onlineSalesChannel?': type(
          "'ONLINE_SALES_CHANNEL_UNSPECIFIED' | 'GOOGLE_EXCLUSIVE' | 'GOOGLE_AND_OTHER_WEBSITES'",
        ).describe('The channels through which the merchant is selling.'),
        'participationStage?': type(
          "'PROGRAM_PARTICIPATION_STAGE_UNSPECIFIED' | 'NOT_ELIGIBLE' | 'ELIGIBLE' | 'ONBOARDING' | 'ELIGIBLE_FOR_REVIEW' | 'PENDING_REVIEW' | 'REVIEW_DISAPPROVED' | 'ACTIVE' | 'PAUSED'",
        ).describe('Output only. The current participation stage for the program.'),
      }),
    )
    .output(BuyOnGoogleProgramStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdBuyongoogleprogramsRegionCodeActivate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        regionCode: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdBuyongoogleprogramsRegionCodeOnboard: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        regionCode: 'string',
        'customerServiceEmail?': type('string').describe('The customer service email.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdBuyongoogleprogramsRegionCodePause: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        regionCode: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdBuyongoogleprogramsRegionCodeRequestreview: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        regionCode: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdCollections: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListCollectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdCollections: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'customLabel0?': type('string').describe(
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns. [Custom label](https://support.google.com/merchants/answer/9674217)',
        ),
        'customLabel1?': type('string').describe(
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
        ),
        'customLabel2?': type('string').describe(
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
        ),
        'customLabel3?': type('string').describe(
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
        ),
        'customLabel4?': type('string').describe(
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
        ),
        'featuredProduct?': type(CollectionFeaturedProductSchema)
          .array()
          .describe(
            'This identifies one or more products associated with the collection. Used as a lookup to the corresponding product ID in your product feeds. Provide a maximum of 100 featuredProduct (for collections). Provide up to 10 featuredProduct (for Shoppable Images only) with ID and X and Y coordinates. [featured_product attribute](https://support.google.com/merchants/answer/9703736)',
          ),
        'headline?': type('string[]').describe(
          "Your collection's name. [headline attribute](https://support.google.com/merchants/answer/9673580)",
        ),
        'id?': type('string').describe(
          'Required. The REST ID of the collection. Content API methods that operate on collections take this as their collectionId parameter. The REST ID for a collection is of the form collectionId. [id attribute](https://support.google.com/merchants/answer/9649290)',
        ),
        'imageLink?': type('string[]').describe(
          'The URL of a collection’s image. [image_link attribute](https://support.google.com/merchants/answer/9703236)',
        ),
        'language?': type('string').describe(
          'The language of a collection and the language of any featured products linked to the collection. [language attribute](https://support.google.com/merchants/answer/9673781)',
        ),
        'link?': type('string').describe(
          "A collection’s landing page. URL directly linking to your collection's page on your website. [link attribute](https://support.google.com/merchants/answer/9673983)",
        ),
        'mobileLink?': type('string').describe(
          'A collection’s mobile-optimized landing page when you have a different URL for mobile and desktop traffic. [mobile_link attribute](https://support.google.com/merchants/answer/9646123)',
        ),
        'productCountry?': type('string').describe(
          '[product_country attribute](https://support.google.com/merchants/answer/9674155)',
        ),
      }),
    )
    .output(CollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdCollectionsCollectionId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        collectionId: 'string',
      }),
    )
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdCollectionsCollectionId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        collectionId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdCollectionstatuses: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListCollectionStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdCollectionstatusesCollectionId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        collectionId: 'string',
      }),
    )
    .output(CollectionStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdConversionsources: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'showDeleted?': 'boolean',
      }),
    )
    .output(ListConversionSourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdConversionsources: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'conversionSourceId?': type('string').describe(
          'Output only. Generated by the Content API upon creation of a new `ConversionSource`. Format: [a-z]{4}:.+ The four characters before the colon represent the type of conversio source. Content after the colon represents the ID of the conversion source within that type. The ID of two different conversion sources might be the same across different types. The following type prefixes are supported: - galk: For GoogleAnalyticsLink sources. - mcdn: For MerchantCenterDestination sources.',
        ),
        'expireTime?': type('string').describe(
          'Output only. The time when an archived conversion source becomes permanently deleted and is no longer available to undelete.',
        ),
        'googleAnalyticsLink?': GoogleAnalyticsLinkSchema.describe(
          'Immutable. Conversion Source of type "Link to Google Analytics Property".',
        ),
        'merchantCenterDestination?': MerchantCenterDestinationSchema.describe(
          'Conversion Source of type "Merchant Center Tag Destination".',
        ),
        'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE' | 'ARCHIVED' | 'PENDING'").describe(
          "Output only. Current state of this conversion source. Can't be edited through the API.",
        ),
      }),
    )
    .output(ConversionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdConversionsourcesConversionSourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        conversionSourceId: 'string',
      }),
    )
    .output(ConversionSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdConversionsourcesConversionSourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        conversionSourceId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdConversionsourcesConversionSourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        conversionSourceId: 'string',
        'updateMask?': 'string',
        'expireTime?': type('string').describe(
          'Output only. The time when an archived conversion source becomes permanently deleted and is no longer available to undelete.',
        ),
        'googleAnalyticsLink?': GoogleAnalyticsLinkSchema.describe(
          'Immutable. Conversion Source of type "Link to Google Analytics Property".',
        ),
        'merchantCenterDestination?': MerchantCenterDestinationSchema.describe(
          'Conversion Source of type "Merchant Center Tag Destination".',
        ),
        'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE' | 'ARCHIVED' | 'PENDING'").describe(
          "Output only. Current state of this conversion source. Can't be edited through the API.",
        ),
      }),
    )
    .output(ConversionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdConversionsourcesConversionSourceIdUndelete: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        conversionSourceId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdDatafeeds: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(DatafeedsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdDatafeeds: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'attributeLanguage?': type('string').describe(
          'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
        ),
        'contentType?': type('string').describe(
          'Required. The type of data feed. For product inventory feeds, only feeds for local stores, not online stores, are supported. Acceptable values are: - "`local products`" - "`product inventory`" - "`products`" ',
        ),
        'fetchSchedule?': DatafeedFetchScheduleSchema.describe('Fetch schedule for the feed file.'),
        'fileName?': type('string').describe(
          'Required. The filename of the feed. All feeds must have a unique file name.',
        ),
        'format?': DatafeedFormatSchema.describe('Format of the feed file.'),
        'id?': type('string').describe('Required for update. The ID of the data feed.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#datafeed`"',
        ),
        'name?': type('string').describe(
          'Required for insert. A descriptive name of the data feed.',
        ),
        'targets?': type(DatafeedTargetSchema)
          .array()
          .describe('The targets this feed should apply to (country, language, destinations).'),
      }),
    )
    .output(DatafeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdDatafeedsDatafeedId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        datafeedId: 'string',
      }),
    )
    .output(DatafeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdDatafeedsDatafeedId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        datafeedId: 'string',
        'attributeLanguage?': type('string').describe(
          'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
        ),
        'contentType?': type('string').describe(
          'Required. The type of data feed. For product inventory feeds, only feeds for local stores, not online stores, are supported. Acceptable values are: - "`local products`" - "`product inventory`" - "`products`" ',
        ),
        'fetchSchedule?': DatafeedFetchScheduleSchema.describe('Fetch schedule for the feed file.'),
        'fileName?': type('string').describe(
          'Required. The filename of the feed. All feeds must have a unique file name.',
        ),
        'format?': DatafeedFormatSchema.describe('Format of the feed file.'),
        'id?': type('string').describe('Required for update. The ID of the data feed.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#datafeed`"',
        ),
        'name?': type('string').describe(
          'Required for insert. A descriptive name of the data feed.',
        ),
        'targets?': type(DatafeedTargetSchema)
          .array()
          .describe('The targets this feed should apply to (country, language, destinations).'),
      }),
    )
    .output(DatafeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdDatafeedsDatafeedId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        datafeedId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdDatafeedsDatafeedIdFetchNow: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        datafeedId: 'string',
      }),
    )
    .output(DatafeedsFetchNowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdDatafeedstatuses: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(DatafeedstatusesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdDatafeedstatusesDatafeedId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        datafeedId: 'string',
        'country?': 'string',
        'feedLabel?': 'string',
        'language?': 'string',
      }),
    )
    .output(DatafeedStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdFreelistingsprogram: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
      }),
    )
    .output(FreeListingsProgramStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdFreelistingsprogramRequestreview: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'regionCode?': type('string').describe(
          'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdLiasettings: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(LiasettingsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdLiasettingsAccountId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        accountId: 'string',
      }),
    )
    .output(LiaSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdLiasettingsAccountId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        accountId: 'string',
        'countrySettings?': type(LiaCountrySettingsSchema)
          .array()
          .describe('The LIA settings for each country.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#liaSettings`"',
        ),
      }),
    )
    .output(LiaSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdLiasettingsAccountIdAccessiblegmbaccounts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        accountId: 'string',
      }),
    )
    .output(LiasettingsGetAccessibleGmbAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdLiasettingsAccountIdRequestgmbaccess: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        accountId: 'string',
        gmbEmail: 'string',
      }),
    )
    .output(LiasettingsRequestGmbAccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdLiasettingsAccountIdRequestinventoryverificationCountry: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        accountId: 'string',
        country: 'string',
      }),
    )
    .output(LiasettingsRequestInventoryVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdLiasettingsAccountIdSetinventoryverificationcontact: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        accountId: 'string',
        country: 'string',
        language: 'string',
        contactName: 'string',
        contactEmail: 'string',
      }),
    )
    .output(LiasettingsSetInventoryVerificationContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdLiasettingsAccountIdSetposdataprovider: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        accountId: 'string',
        country: 'string',
        'posDataProviderId?': 'string',
        'posExternalAccountId?': 'string',
      }),
    )
    .output(LiasettingsSetPosDataProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderinvoicesOrderIdCreateChargeInvoice: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        orderId: 'string',
        'invoiceId?': type('string').describe('[required] The ID of the invoice.'),
        'invoiceSummary?': InvoiceSummarySchema.describe('[required] Invoice summary.'),
        'lineItemInvoices?': type(ShipmentInvoiceLineItemInvoiceSchema)
          .array()
          .describe('[required] Invoice details per line item.'),
        'operationId?': type('string').describe(
          '[required] The ID of the operation, unique across all operations for a given order.',
        ),
        'shipmentGroupId?': type('string').describe(
          '[required] ID of the shipment group. It is assigned by the merchant in the `shipLineItems` method and is used to group multiple line items that have the same kind of shipping charges.',
        ),
      }),
    )
    .output(OrderinvoicesCreateChargeInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderinvoicesOrderIdCreateRefundInvoice: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        orderId: 'string',
        'invoiceId?': type('string').describe('[required] The ID of the invoice.'),
        'operationId?': type('string').describe(
          '[required] The ID of the operation, unique across all operations for a given order.',
        ),
        'refundOnlyOption?':
          OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema.describe(
            'Option to create a refund-only invoice. Exactly one of `refundOnlyOption` or `returnOption` must be provided.',
          ),
        'returnOption?':
          OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema.describe(
            'Option to create an invoice for a refund and mark all items within the invoice as returned. Exactly one of `refundOnlyOption` or `returnOption` must be provided.',
          ),
        'shipmentInvoices?': type(ShipmentInvoiceSchema)
          .array()
          .describe('Invoice details for different shipment groups.'),
      }),
    )
    .output(OrderinvoicesCreateRefundInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrderreportsDisbursements: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'disbursementEndDate?': 'string',
        'disbursementStartDate?': 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(OrderreportsListDisbursementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrderreportsDisbursementsDisbursementIdTransactions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        disbursementId: 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
        'transactionEndDate?': 'string',
        'transactionStartDate?': 'string',
      }),
    )
    .output(OrderreportsListTransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrderreturns: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'acknowledged?': 'boolean',
        'createdEndDate?': 'string',
        'createdStartDate?': 'string',
        'googleOrderIds?': 'string[]',
        'maxResults?': 'number.integer',
        'orderBy?': "'RETURN_CREATION_TIME_DESC' | 'RETURN_CREATION_TIME_ASC'",
        'pageToken?': 'string',
        'shipmentStates?': type(
          "'NEW' | 'SHIPPED' | 'COMPLETED' | 'UNDELIVERABLE' | 'PENDING'",
        ).array(),
        'shipmentStatus?': type("'NEW' | 'IN_PROGRESS' | 'PROCESSED'").array(),
        'shipmentTrackingNumbers?': 'string[]',
        'shipmentTypes?': type("'BY_MAIL' | 'RETURNLESS' | 'CONTACT_CUSTOMER_SUPPORT'").array(),
      }),
    )
    .output(OrderreturnsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderreturnsCreateOrderReturn: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'lineItems?': type(OrderreturnsLineItemSchema)
          .array()
          .describe('The list of line items to return.'),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'orderId?': type('string').describe('The ID of the order.'),
        'returnMethodType?': type('string').describe('The way of the package being returned.'),
      }),
    )
    .output(OrderreturnsCreateOrderReturnResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrderreturnsReturnId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        returnId: 'string',
      }),
    )
    .output(MerchantOrderReturnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderreturnsReturnIdAcknowledge: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        returnId: 'string',
        'operationId?': type('string').describe(
          '[required] The ID of the operation, unique across all operations for a given order return.',
        ),
      }),
    )
    .output(OrderreturnsAcknowledgeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderreturnsReturnIdLabels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        returnId: 'string',
        'carrier?': type('string').describe('Name of the carrier.'),
        'labelUri?': type('string').describe('The URL for the return shipping label in PDF format'),
        'trackingId?': type('string').describe('The tracking id of this return label.'),
      }),
    )
    .output(ReturnShippingLabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderreturnsReturnIdProcess: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        returnId: 'string',
        'fullChargeReturnShippingCost?': type('boolean').describe(
          'Option to charge the customer return shipping cost.',
        ),
        'operationId?': type('string').describe(
          '[required] The ID of the operation, unique across all operations for a given order return.',
        ),
        'refundShippingFee?': OrderreturnsRefundOperationSchema.describe(
          'Refunds for original shipping fee.',
        ),
        'returnItems?': type(OrderreturnsReturnItemSchema)
          .array()
          .describe('The list of items to return.'),
      }),
    )
    .output(OrderreturnsProcessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrders: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'acknowledged?': 'boolean',
        'maxResults?': 'number.integer',
        'orderBy?': 'string',
        'pageToken?': 'string',
        'placedDateEnd?': 'string',
        'placedDateStart?': 'string',
        'statuses?': type(
          "'ACTIVE' | 'COMPLETED' | 'CANCELED' | 'IN_PROGRESS' | 'PENDING_SHIPMENT' | 'PARTIALLY_SHIPPED' | 'SHIPPED' | 'PARTIALLY_DELIVERED' | 'DELIVERED' | 'PARTIALLY_RETURNED' | 'RETURNED'",
        ).array(),
      }),
    )
    .output(OrdersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrdersOrderId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        orderId: 'string',
      }),
    )
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdAcknowledge: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        orderId: 'string',
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
      }),
    )
    .output(OrdersAcknowledgeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdCancel: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        orderId: 'string',
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'reason?': type('string').describe(
          'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
        ),
        'reasonText?': type('string').describe('The explanation of the reason.'),
      }),
    )
    .output(OrdersCancelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdCancelLineItem: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        orderId: 'string',
        'lineItemId?': type('string').describe(
          'The ID of the line item to cancel. Either lineItemId or productId is required.',
        ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'productId?': type('string').describe(
          'The ID of the product to cancel. This is the REST ID used in the products service. Either lineItemId or productId is required.',
        ),
        'quantity?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
          'The quantity to cancel.',
        ),
        'reason?': type('string').describe(
          'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
        ),
        'reasonText?': type('string').describe('The explanation of the reason.'),
      }),
    )
    .output(OrdersCancelLineItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdCaptureOrder: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        orderId: 'string',
      }),
    )
    .output(CaptureOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdInStoreRefundLineItem: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        orderId: 'string',
        'lineItemId?': type('string').describe(
          'The ID of the line item to return. Either lineItemId or productId is required.',
        ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'priceAmount?': PriceSchema.describe(
          'The amount to be refunded. This may be pre-tax or post-tax depending on the location of the order. Required.',
        ),
        'productId?': type('string').describe(
          'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
        ),
        'quantity?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
          'The quantity to return and refund.',
        ),
        'reason?': type('string').describe(
          'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
        ),
        'reasonText?': type('string').describe('The explanation of the reason.'),
        'taxAmount?': PriceSchema.describe('The amount of tax to be refunded. Required.'),
      }),
    )
    .output(OrdersInStoreRefundLineItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdRefunditem: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        orderId: 'string',
        'items?': type(OrdersCustomBatchRequestEntryRefundItemItemSchema)
          .array()
          .describe(
            'The items that are refunded. Either Item or Shipping must be provided in the request.',
          ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'reason?': type('string').describe(
          'The reason for the refund. Acceptable values are: - "`shippingCostAdjustment`" - "`priceAdjustment`" - "`taxAdjustment`" - "`feeAdjustment`" - "`courtesyAdjustment`" - "`adjustment`" - "`customerCancelled`" - "`noInventory`" - "`productNotAsDescribed`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" - "`lateShipmentCredit`" - "`deliveredLateByCarrier`" - "`productArrivedDamaged`" ',
        ),
        'reasonText?': type('string').describe('The explanation of the reason.'),
        'shipping?': OrdersCustomBatchRequestEntryRefundItemShippingSchema.describe(
          'The refund on shipping. Optional, but either Item or Shipping must be provided in the request.',
        ),
      }),
    )
    .output(OrdersRefundItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdRefundorder: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        orderId: 'string',
        'amount?': MonetaryAmountSchema.describe(
          'The amount that is refunded. If this is not the first refund for the order, this should be the newly refunded amount.',
        ),
        'fullRefund?': type('boolean').describe(
          "If true, the full order will be refunded, including shipping. If this is true, amount shouldn't be provided and will be ignored.",
        ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'reason?': type('string').describe(
          'The reason for the refund. Acceptable values are: - "`courtesyAdjustment`" - "`other`" ',
        ),
        'reasonText?': type('string').describe('The explanation of the reason.'),
      }),
    )
    .output(OrdersRefundOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdRejectReturnLineItem: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        orderId: 'string',
        'lineItemId?': type('string').describe(
          'The ID of the line item to return. Either lineItemId or productId is required.',
        ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'productId?': type('string').describe(
          'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
        ),
        'quantity?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
          'The quantity to return and refund.',
        ),
        'reason?': type('string').describe(
          'The reason for the return. Acceptable values are: - "`damagedOrUsed`" - "`missingComponent`" - "`notEligible`" - "`other`" - "`outOfReturnWindow`" ',
        ),
        'reasonText?': type('string').describe('The explanation of the reason.'),
      }),
    )
    .output(OrdersRejectReturnLineItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdReturnRefundLineItem: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        orderId: 'string',
        'lineItemId?': type('string').describe(
          'The ID of the line item to return. Either lineItemId or productId is required.',
        ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'priceAmount?': PriceSchema.describe(
          'The amount to be refunded. This may be pre-tax or post-tax depending on the location of the order. If omitted, refundless return is assumed.',
        ),
        'productId?': type('string').describe(
          'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
        ),
        'quantity?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
          'The quantity to return and refund. Quantity is required.',
        ),
        'reason?': type('string').describe(
          'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
        ),
        'reasonText?': type('string').describe('The explanation of the reason.'),
        'taxAmount?': PriceSchema.describe(
          'The amount of tax to be refunded. Optional, but if filled, then priceAmount must be set. Calculated automatically if not provided.',
        ),
      }),
    )
    .output(OrdersReturnRefundLineItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdSetLineItemMetadata: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        orderId: 'string',
        'annotations?': type(OrderMerchantProvidedAnnotationSchema).array(),
        'lineItemId?': type('string').describe(
          'The ID of the line item to set metadata. Either lineItemId or productId is required.',
        ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'productId?': type('string').describe(
          'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
        ),
      }),
    )
    .output(OrdersSetLineItemMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdShipLineItems: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        orderId: 'string',
        'lineItems?': type(OrderShipmentLineItemShipmentSchema)
          .array()
          .describe('Line items to ship.'),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'shipmentGroupId?': type('string').describe(
          'ID of the shipment group. Required for orders that use the orderinvoices service.',
        ),
        'shipmentInfos?': type(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema)
          .array()
          .describe(
            'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
          ),
      }),
    )
    .output(OrdersShipLineItemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdTestreturn: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        orderId: 'string',
        'items?': type(OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema)
          .array()
          .describe('Returned items.'),
      }),
    )
    .output(OrdersCreateTestReturnResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdUpdateLineItemShippingDetails: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        orderId: 'string',
        'deliverByDate?': type('string').describe(
          "Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can't be a date in the past.",
        ),
        'lineItemId?': type('string').describe(
          'The ID of the line item to set metadata. Either lineItemId or productId is required.',
        ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'productId?': type('string').describe(
          'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
        ),
        'shipByDate?': type('string').describe(
          "Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can't be a date in the past.",
        ),
      }),
    )
    .output(OrdersUpdateLineItemShippingDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdUpdateMerchantOrderId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        orderId: 'string',
        'merchantOrderId?': type('string').describe(
          'The merchant order id to be assigned to the order. Must be unique per merchant.',
        ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
      }),
    )
    .output(OrdersUpdateMerchantOrderIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdUpdateShipment: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        orderId: 'string',
        'carrier?': type('string').describe(
          'The carrier handling the shipment. Not updated if missing. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
        ),
        'deliveryDate?': type('string').describe(
          'Date on which the shipment has been delivered, in ISO 8601 format. Optional and can be provided only if `status` is `delivered`.',
        ),
        'lastPickupDate?': type('string').describe(
          'Date after which the pickup will expire, in ISO 8601 format. Required only when order is buy-online-pickup-in-store(BOPIS) and `status` is `ready for pickup`.',
        ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'readyPickupDate?': type('string').describe(
          'Date on which the shipment has been ready for pickup, in ISO 8601 format. Optional and can be provided only if `status` is `ready for pickup`.',
        ),
        'scheduledDeliveryDetails?':
          OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema.describe(
            'Delivery details of the shipment if scheduling is needed.',
          ),
        'shipmentId?': type('string').describe('The ID of the shipment.'),
        'status?': type('string').describe(
          'New status for the shipment. Not updated if missing. Acceptable values are: - "`delivered`" - "`undeliverable`" - "`readyForPickup`" ',
        ),
        'trackingId?': type('string').describe(
          'The tracking ID for the shipment. Not updated if missing.',
        ),
        'undeliveredDate?': type('string').describe(
          'Date on which the shipment has been undeliverable, in ISO 8601 format. Optional and can be provided only if `status` is `undeliverable`.',
        ),
      }),
    )
    .output(OrdersUpdateShipmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrdersbymerchantidMerchantOrderId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        merchantOrderId: 'string',
      }),
    )
    .output(OrdersGetByMerchantOrderIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdertrackingsignals: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'customerShippingFee?': PriceAmountSchema.describe(
          'The shipping fee of the order; this value should be set to zero in the case of free shipping.',
        ),
        'deliveryPostalCode?': type('string').describe(
          'Required. The delivery postal code, as a continuous string without spaces or dashes, e.g. "95016". This field will be anonymized in returned OrderTrackingSignal creation response.',
        ),
        'deliveryRegionCode?': type('string').describe(
          'Required. The [CLDR territory code] (http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) for the shipping destination.',
        ),
        'lineItems?': type(OrderTrackingSignalLineItemDetailsSchema)
          .array()
          .describe('Information about line items in the order.'),
        'orderCreatedTime?': DateTimeSchema.describe(
          'Required. The time when the order was created on the merchant side. Include the year and timezone string, if available.',
        ),
        'orderId?': type('string').describe(
          'Required. The ID of the order on the merchant side. This field will be hashed in returned OrderTrackingSignal creation response.',
        ),
        'orderTrackingSignalId?': type('string').describe(
          'Output only. The ID that uniquely identifies this order tracking signal.',
        ),
        'shipmentLineItemMapping?': type(OrderTrackingSignalShipmentLineItemMappingSchema)
          .array()
          .describe('The mapping of the line items to the shipment information.'),
        'shippingInfo?': type(OrderTrackingSignalShippingInfoSchema)
          .array()
          .describe('The shipping information for the order.'),
      }),
    )
    .output(OrderTrackingSignalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdPosTargetMerchantIdInventory: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        targetMerchantId: 'string',
        'contentLanguage?': type('string').describe(
          'Required. The two-letter ISO 639-1 language code for the item.',
        ),
        'gtin?': type('string').describe('Global Trade Item Number.'),
        'itemId?': type('string').describe('Required. A unique identifier for the item.'),
        'price?': PriceSchema.describe('Required. The current price of the item.'),
        'quantity?': type('string').describe('Required. The available quantity of the item.'),
        'storeCode?': type('string').describe(
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
        ),
        'targetCountry?': type('string').describe(
          'Required. The CLDR territory code for the item.',
        ),
        'timestamp?': type('string').describe(
          'Required. The inventory timestamp, in ISO 8601 format.',
        ),
      }),
    )
    .output(PosInventoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdPosTargetMerchantIdSale: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        targetMerchantId: 'string',
        'contentLanguage?': type('string').describe(
          'Required. The two-letter ISO 639-1 language code for the item.',
        ),
        'gtin?': type('string').describe('Global Trade Item Number.'),
        'itemId?': type('string').describe('Required. A unique identifier for the item.'),
        'price?': PriceSchema.describe('Required. The price of the item.'),
        'quantity?': type('string').describe(
          'Required. The relative change of the available quantity. Negative for items returned.',
        ),
        'saleId?': type('string').describe('A unique ID to group items from the same sale event.'),
        'storeCode?': type('string').describe(
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
        ),
        'targetCountry?': type('string').describe(
          'Required. The CLDR territory code for the item.',
        ),
        'timestamp?': type('string').describe(
          'Required. The inventory timestamp, in ISO 8601 format.',
        ),
      }),
    )
    .output(PosSaleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdPosTargetMerchantIdStore: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        targetMerchantId: 'string',
      }),
    )
    .output(PosListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdPosTargetMerchantIdStore: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        targetMerchantId: 'string',
        'gcidCategory?': type('string[]').describe('The business type of the store.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#posStore`"',
        ),
        'phoneNumber?': type('string').describe('The store phone number.'),
        'placeId?': type('string').describe('The Google Place Id of the store location.'),
        'storeAddress?': type('string').describe('Required. The street address of the store.'),
        'storeCode?': type('string').describe(
          'Required. A store identifier that is unique for the given merchant.',
        ),
        'storeName?': type('string').describe('The merchant or store name.'),
        'websiteUrl?': type('string').describe('The website url for the store or merchant.'),
      }),
    )
    .output(PosStoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdPosTargetMerchantIdStoreStoreCode: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        targetMerchantId: 'string',
        storeCode: 'string',
      }),
    )
    .output(PosStoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdPosTargetMerchantIdStoreStoreCode: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        targetMerchantId: 'string',
        storeCode: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdProductdeliverytime: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'areaDeliveryTimes?': type(ProductDeliveryTimeAreaDeliveryTimeSchema)
          .array()
          .describe(
            'Required. A set of associations between `DeliveryArea` and `DeliveryTime` entries. The total number of `areaDeliveryTimes` can be at most 100.',
          ),
        'productId?': ProductIdSchema.describe('Required. The `id` of the product.'),
      }),
    )
    .output(ProductDeliveryTimeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProductdeliverytimeProductId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        productId: 'string',
      }),
    )
    .output(ProductDeliveryTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdProductdeliverytimeProductId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        productId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProducts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ProductsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdProducts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'feedId?': 'string',
        'additionalImageLinks?': type('string[]').describe(
          'Additional URLs of images of the item.',
        ),
        'additionalSizeType?': type('string').describe(
          'Additional cut of the item. Used together with size_type to represent combined size types for apparel items.',
        ),
        'adsGrouping?': type('string').describe(
          'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
        ),
        'adsLabels?': type('string[]').describe('Similar to ads_grouping, but only works on CPC.'),
        'adsRedirect?': type('string').describe(
          'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
        ),
        'adult?': type('boolean').describe(
          'Should be set to true if the item is targeted towards adults.',
        ),
        'ageGroup?': type('string').describe('Target age group of the item.'),
        'availability?': type('string').describe('Availability status of the item.'),
        'availabilityDate?': type('string').describe(
          'The day a pre-ordered product becomes available for delivery, in ISO 8601 format.',
        ),
        'brand?': type('string').describe('Brand of the item.'),
        'canonicalLink?': type('string').describe(
          "URL for the canonical version of your item's landing page.",
        ),
        'channel?': type('string').describe(
          'Required. The item\'s channel (online or local). Acceptable values are: - "`local`" - "`online`" ',
        ),
        'color?': type('string').describe('Color of the item.'),
        'condition?': type('string').describe('Condition or state of the item.'),
        'contentLanguage?': type('string').describe(
          'Required. The two-letter ISO 639-1 language code for the item.',
        ),
        'costOfGoodsSold?': PriceSchema.describe(
          'Cost of goods sold. Used for gross profit reporting.',
        ),
        'customAttributes?': type(CustomAttributeSchema)
          .array()
          .describe(
            'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (for example, `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
          ),
        'customLabel0?': type('string').describe(
          'Custom label 0 for custom grouping of items in a Shopping campaign.',
        ),
        'customLabel1?': type('string').describe(
          'Custom label 1 for custom grouping of items in a Shopping campaign.',
        ),
        'customLabel2?': type('string').describe(
          'Custom label 2 for custom grouping of items in a Shopping campaign.',
        ),
        'customLabel3?': type('string').describe(
          'Custom label 3 for custom grouping of items in a Shopping campaign.',
        ),
        'customLabel4?': type('string').describe(
          'Custom label 4 for custom grouping of items in a Shopping campaign.',
        ),
        'description?': type('string').describe('Description of the item.'),
        'displayAdsId?': type('string').describe(
          'An identifier for an item for dynamic remarketing campaigns.',
        ),
        'displayAdsLink?': type('string').describe(
          "URL directly to your item's landing page for dynamic remarketing campaigns.",
        ),
        'displayAdsSimilarIds?': type('string[]').describe('Advertiser-specified recommendations.'),
        'displayAdsTitle?': type('string').describe(
          'Title of an item for dynamic remarketing campaigns.',
        ),
        'displayAdsValue?': type('number').describe(
          'Offer margin for dynamic remarketing campaigns.',
        ),
        'energyEfficiencyClass?': type('string').describe(
          'The energy efficiency class as defined in EU directive 2010/30/EU.',
        ),
        'excludedDestinations?': type('string[]').describe(
          'The list of destinations to exclude for this target (corresponds to cleared check boxes in Merchant Center). Products that are excluded from all destinations for more than 7 days are automatically deleted.',
        ),
        'expirationDate?': type('string').describe(
          'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
        ),
        'externalSellerId?': type('string').describe(
          "Required for multi-seller accounts. Use this attribute if you're a marketplace uploading products for various sellers to your multi-seller account.",
        ),
        'feedLabel?': type('string').describe(
          'Feed label for the item. Either `targetCountry` or `feedLabel` is required. Must be less than or equal to 20 uppercase letters (A-Z), numbers (0-9), and dashes (-).',
        ),
        'gender?': type('string').describe('Target gender of the item.'),
        'googleProductCategory?': type('string').describe(
          "Google's category of the item (see [Google product taxonomy](https://support.google.com/merchants/answer/1705911)). When querying products, this field will contain the user provided value. There is currently no way to get back the auto assigned google product categories through the API.",
        ),
        'gtin?': type('string').describe('Global Trade Item Number (GTIN) of the item.'),
        'id?': type('string').describe(
          'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product has one of the 2 forms channel:contentLanguage: targetCountry: offerId or channel:contentLanguage:feedLabel: offerId.',
        ),
        'identifierExists?': type('boolean').describe(
          'False when the item does not have unique product identifiers appropriate to its category, such as GTIN, MPN, and brand. Required according to the Unique Product Identifier Rules for all target countries except for Canada.',
        ),
        'imageLink?': type('string').describe('URL of an image of the item.'),
        'includedDestinations?': type('string[]').describe(
          'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`.',
        ),
        'installment?': InstallmentSchema.describe(
          'Number and amount of installments to pay for an item.',
        ),
        'isBundle?': type('boolean').describe(
          'Whether the item is a merchant-defined bundle. A bundle is a custom grouping of different products sold by a merchant for a single price.',
        ),
        'itemGroupId?': type('string').describe(
          'Shared identifier for all variants of the same product.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#product`"',
        ),
        'lifestyleImageLinks?': type('string[]').describe(
          'Additional URLs of lifestyle images of the item. Used to explicitly identify images that showcase your item in a real-world context. See the Help Center article for more information.',
        ),
        'link?': type('string').describe(
          "URL directly linking to your item's page on your website.",
        ),
        'linkTemplate?': type('string').describe(
          'URL template for merchant hosted local storefront.',
        ),
        'loyaltyPoints?': LoyaltyPointsSchema.describe(
          'Loyalty points that users receive after purchasing the item. Japan only.',
        ),
        'material?': type('string').describe('The material of which the item is made.'),
        'maxEnergyEfficiencyClass?': type('string').describe(
          'The energy efficiency class as defined in EU directive 2010/30/EU.',
        ),
        'maxHandlingTime?': type('string').describe(
          'Maximal product handling time (in business days).',
        ),
        'minEnergyEfficiencyClass?': type('string').describe(
          'The energy efficiency class as defined in EU directive 2010/30/EU.',
        ),
        'minHandlingTime?': type('string').describe(
          'Minimal product handling time (in business days).',
        ),
        'mobileLink?': type('string').describe(
          "URL for the mobile-optimized version of your item's landing page.",
        ),
        'mobileLinkTemplate?': type('string').describe(
          'URL template for merchant hosted local storefront optimized for mobile devices.',
        ),
        'mpn?': type('string').describe('Manufacturer Part Number (MPN) of the item.'),
        'multipack?': type('string').describe(
          'The number of identical products in a merchant-defined multipack.',
        ),
        'offerId?': type('string').describe(
          'Required. A unique identifier for the item. Leading and trailing whitespaces are stripped and multiple whitespaces are replaced by a single whitespace upon submission. Only valid unicode characters are accepted. See the products feed specification for details. *Note:* Content API methods that operate on products take the REST ID of the product, *not* this identifier.',
        ),
        'pattern?': type('string').describe("The item's pattern (for example, polka dots)."),
        'pause?': type('string').describe(
          'Publication of this item should be temporarily paused. Acceptable values are: - "`ads`" ',
        ),
        'pickupMethod?': type('string').describe(
          'The pick up option for the item. Acceptable values are: - "`buy`" - "`reserve`" - "`ship to store`" - "`not supported`" ',
        ),
        'pickupSla?': type('string').describe(
          'Item store pickup timeline. Acceptable values are: - "`same day`" - "`next day`" - "`2-day`" - "`3-day`" - "`4-day`" - "`5-day`" - "`6-day`" - "`7-day`" - "`multi-week`" ',
        ),
        'price?': PriceSchema.describe('Price of the item.'),
        'productDetails?': type(ProductProductDetailSchema)
          .array()
          .describe('Technical specification or additional product details.'),
        'productHeight?': ProductDimensionSchema.describe(
          'The height of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
        ),
        'productHighlights?': type('string[]').describe(
          'Bullet points describing the most relevant highlights of a product.',
        ),
        'productLength?': ProductDimensionSchema.describe(
          'The length of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
        ),
        'productTypes?': type('string[]').describe(
          'Categories of the item (formatted as in product data specification).',
        ),
        'productWeight?': ProductWeightSchema.describe(
          'The weight of the product in the units provided. The value must be between 0 (exclusive) and 2000 (inclusive).',
        ),
        'productWidth?': ProductDimensionSchema.describe(
          'The width of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
        ),
        'promotionIds?': type('string[]').describe('The unique ID of a promotion.'),
        'salePrice?': PriceSchema.describe('Advertised sale price of the item.'),
        'salePriceEffectiveDate?': type('string').describe(
          'Date range during which the item is on sale (see product data specification ).',
        ),
        'sellOnGoogleQuantity?': type('string').describe(
          'The quantity of the product that is available for selling on Google. Supported only for online products.',
        ),
        'shipping?': type(ProductShippingSchema).array().describe('Shipping rules.'),
        'shippingHeight?': ProductShippingDimensionSchema.describe(
          'Height of the item for shipping.',
        ),
        'shippingLabel?': type('string').describe(
          'The shipping label of the product, used to group product in account-level shipping rules.',
        ),
        'shippingLength?': ProductShippingDimensionSchema.describe(
          'Length of the item for shipping.',
        ),
        'shippingWeight?': ProductShippingWeightSchema.describe('Weight of the item for shipping.'),
        'shippingWidth?': ProductShippingDimensionSchema.describe(
          'Width of the item for shipping.',
        ),
        'shoppingAdsExcludedCountries?': type('string[]').describe(
          'List of country codes (ISO 3166-1 alpha-2) to exclude the offer from Shopping Ads destination. Countries from this list are removed from countries configured in MC feed settings.',
        ),
        'sizeSystem?': type('string').describe(
          'System in which the size is specified. Recommended for apparel items.',
        ),
        'sizeType?': type('string').describe('The cut of the item. Recommended for apparel items.'),
        'sizes?': type('string[]').describe(
          'Size of the item. Only one value is allowed. For variants with different sizes, insert a separate product for each size with the same `itemGroupId` value (see size definition).',
        ),
        'source?': type('string').describe(
          'The source of the offer, that is, how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
        ),
        'subscriptionCost?': ProductSubscriptionCostSchema.describe(
          'Number of periods (months or years) and amount of payment per period for an item with an associated subscription contract.',
        ),
        'targetCountry?': type('string').describe(
          "Required. The CLDR territory code for the item's country of sale.",
        ),
        'taxCategory?': type('string').describe(
          'The tax category of the product, used to configure detailed tax nexus in account-level tax settings.',
        ),
        'taxes?': type(ProductTaxSchema).array().describe('Tax information.'),
        'title?': type('string').describe('Title of the item.'),
        'transitTimeLabel?': type('string').describe(
          'The transit time label of the product, used to group product in account-level transit time tables.',
        ),
        'unitPricingBaseMeasure?': ProductUnitPricingBaseMeasureSchema.describe(
          'The preference of the denominator of the unit price.',
        ),
        'unitPricingMeasure?': ProductUnitPricingMeasureSchema.describe(
          'The measure and dimension of an item.',
        ),
      }),
    )
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProductsProductId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        productId: 'string',
      }),
    )
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdProductsProductId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        productId: 'string',
        'feedId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdProductsProductId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        productId: 'string',
        'updateMask?': 'string',
        'additionalImageLinks?': type('string[]').describe(
          'Additional URLs of images of the item.',
        ),
        'additionalSizeType?': type('string').describe(
          'Additional cut of the item. Used together with size_type to represent combined size types for apparel items.',
        ),
        'adsGrouping?': type('string').describe(
          'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
        ),
        'adsLabels?': type('string[]').describe('Similar to ads_grouping, but only works on CPC.'),
        'adsRedirect?': type('string').describe(
          'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
        ),
        'adult?': type('boolean').describe(
          'Should be set to true if the item is targeted towards adults.',
        ),
        'ageGroup?': type('string').describe('Target age group of the item.'),
        'availability?': type('string').describe('Availability status of the item.'),
        'availabilityDate?': type('string').describe(
          'The day a pre-ordered product becomes available for delivery, in ISO 8601 format.',
        ),
        'brand?': type('string').describe('Brand of the item.'),
        'canonicalLink?': type('string').describe(
          "URL for the canonical version of your item's landing page.",
        ),
        'channel?': type('string').describe(
          'Required. The item\'s channel (online or local). Acceptable values are: - "`local`" - "`online`" ',
        ),
        'color?': type('string').describe('Color of the item.'),
        'condition?': type('string').describe('Condition or state of the item.'),
        'contentLanguage?': type('string').describe(
          'Required. The two-letter ISO 639-1 language code for the item.',
        ),
        'costOfGoodsSold?': PriceSchema.describe(
          'Cost of goods sold. Used for gross profit reporting.',
        ),
        'customAttributes?': type(CustomAttributeSchema)
          .array()
          .describe(
            'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (for example, `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
          ),
        'customLabel0?': type('string').describe(
          'Custom label 0 for custom grouping of items in a Shopping campaign.',
        ),
        'customLabel1?': type('string').describe(
          'Custom label 1 for custom grouping of items in a Shopping campaign.',
        ),
        'customLabel2?': type('string').describe(
          'Custom label 2 for custom grouping of items in a Shopping campaign.',
        ),
        'customLabel3?': type('string').describe(
          'Custom label 3 for custom grouping of items in a Shopping campaign.',
        ),
        'customLabel4?': type('string').describe(
          'Custom label 4 for custom grouping of items in a Shopping campaign.',
        ),
        'description?': type('string').describe('Description of the item.'),
        'displayAdsId?': type('string').describe(
          'An identifier for an item for dynamic remarketing campaigns.',
        ),
        'displayAdsLink?': type('string').describe(
          "URL directly to your item's landing page for dynamic remarketing campaigns.",
        ),
        'displayAdsSimilarIds?': type('string[]').describe('Advertiser-specified recommendations.'),
        'displayAdsTitle?': type('string').describe(
          'Title of an item for dynamic remarketing campaigns.',
        ),
        'displayAdsValue?': type('number').describe(
          'Offer margin for dynamic remarketing campaigns.',
        ),
        'energyEfficiencyClass?': type('string').describe(
          'The energy efficiency class as defined in EU directive 2010/30/EU.',
        ),
        'excludedDestinations?': type('string[]').describe(
          'The list of destinations to exclude for this target (corresponds to cleared check boxes in Merchant Center). Products that are excluded from all destinations for more than 7 days are automatically deleted.',
        ),
        'expirationDate?': type('string').describe(
          'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
        ),
        'externalSellerId?': type('string').describe(
          "Required for multi-seller accounts. Use this attribute if you're a marketplace uploading products for various sellers to your multi-seller account.",
        ),
        'feedLabel?': type('string').describe(
          'Feed label for the item. Either `targetCountry` or `feedLabel` is required. Must be less than or equal to 20 uppercase letters (A-Z), numbers (0-9), and dashes (-).',
        ),
        'gender?': type('string').describe('Target gender of the item.'),
        'googleProductCategory?': type('string').describe(
          "Google's category of the item (see [Google product taxonomy](https://support.google.com/merchants/answer/1705911)). When querying products, this field will contain the user provided value. There is currently no way to get back the auto assigned google product categories through the API.",
        ),
        'gtin?': type('string').describe('Global Trade Item Number (GTIN) of the item.'),
        'id?': type('string').describe(
          'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product has one of the 2 forms channel:contentLanguage: targetCountry: offerId or channel:contentLanguage:feedLabel: offerId.',
        ),
        'identifierExists?': type('boolean').describe(
          'False when the item does not have unique product identifiers appropriate to its category, such as GTIN, MPN, and brand. Required according to the Unique Product Identifier Rules for all target countries except for Canada.',
        ),
        'imageLink?': type('string').describe('URL of an image of the item.'),
        'includedDestinations?': type('string[]').describe(
          'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`.',
        ),
        'installment?': InstallmentSchema.describe(
          'Number and amount of installments to pay for an item.',
        ),
        'isBundle?': type('boolean').describe(
          'Whether the item is a merchant-defined bundle. A bundle is a custom grouping of different products sold by a merchant for a single price.',
        ),
        'itemGroupId?': type('string').describe(
          'Shared identifier for all variants of the same product.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#product`"',
        ),
        'lifestyleImageLinks?': type('string[]').describe(
          'Additional URLs of lifestyle images of the item. Used to explicitly identify images that showcase your item in a real-world context. See the Help Center article for more information.',
        ),
        'link?': type('string').describe(
          "URL directly linking to your item's page on your website.",
        ),
        'linkTemplate?': type('string').describe(
          'URL template for merchant hosted local storefront.',
        ),
        'loyaltyPoints?': LoyaltyPointsSchema.describe(
          'Loyalty points that users receive after purchasing the item. Japan only.',
        ),
        'material?': type('string').describe('The material of which the item is made.'),
        'maxEnergyEfficiencyClass?': type('string').describe(
          'The energy efficiency class as defined in EU directive 2010/30/EU.',
        ),
        'maxHandlingTime?': type('string').describe(
          'Maximal product handling time (in business days).',
        ),
        'minEnergyEfficiencyClass?': type('string').describe(
          'The energy efficiency class as defined in EU directive 2010/30/EU.',
        ),
        'minHandlingTime?': type('string').describe(
          'Minimal product handling time (in business days).',
        ),
        'mobileLink?': type('string').describe(
          "URL for the mobile-optimized version of your item's landing page.",
        ),
        'mobileLinkTemplate?': type('string').describe(
          'URL template for merchant hosted local storefront optimized for mobile devices.',
        ),
        'mpn?': type('string').describe('Manufacturer Part Number (MPN) of the item.'),
        'multipack?': type('string').describe(
          'The number of identical products in a merchant-defined multipack.',
        ),
        'offerId?': type('string').describe(
          'Required. A unique identifier for the item. Leading and trailing whitespaces are stripped and multiple whitespaces are replaced by a single whitespace upon submission. Only valid unicode characters are accepted. See the products feed specification for details. *Note:* Content API methods that operate on products take the REST ID of the product, *not* this identifier.',
        ),
        'pattern?': type('string').describe("The item's pattern (for example, polka dots)."),
        'pause?': type('string').describe(
          'Publication of this item should be temporarily paused. Acceptable values are: - "`ads`" ',
        ),
        'pickupMethod?': type('string').describe(
          'The pick up option for the item. Acceptable values are: - "`buy`" - "`reserve`" - "`ship to store`" - "`not supported`" ',
        ),
        'pickupSla?': type('string').describe(
          'Item store pickup timeline. Acceptable values are: - "`same day`" - "`next day`" - "`2-day`" - "`3-day`" - "`4-day`" - "`5-day`" - "`6-day`" - "`7-day`" - "`multi-week`" ',
        ),
        'price?': PriceSchema.describe('Price of the item.'),
        'productDetails?': type(ProductProductDetailSchema)
          .array()
          .describe('Technical specification or additional product details.'),
        'productHeight?': ProductDimensionSchema.describe(
          'The height of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
        ),
        'productHighlights?': type('string[]').describe(
          'Bullet points describing the most relevant highlights of a product.',
        ),
        'productLength?': ProductDimensionSchema.describe(
          'The length of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
        ),
        'productTypes?': type('string[]').describe(
          'Categories of the item (formatted as in product data specification).',
        ),
        'productWeight?': ProductWeightSchema.describe(
          'The weight of the product in the units provided. The value must be between 0 (exclusive) and 2000 (inclusive).',
        ),
        'productWidth?': ProductDimensionSchema.describe(
          'The width of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
        ),
        'promotionIds?': type('string[]').describe('The unique ID of a promotion.'),
        'salePrice?': PriceSchema.describe('Advertised sale price of the item.'),
        'salePriceEffectiveDate?': type('string').describe(
          'Date range during which the item is on sale (see product data specification ).',
        ),
        'sellOnGoogleQuantity?': type('string').describe(
          'The quantity of the product that is available for selling on Google. Supported only for online products.',
        ),
        'shipping?': type(ProductShippingSchema).array().describe('Shipping rules.'),
        'shippingHeight?': ProductShippingDimensionSchema.describe(
          'Height of the item for shipping.',
        ),
        'shippingLabel?': type('string').describe(
          'The shipping label of the product, used to group product in account-level shipping rules.',
        ),
        'shippingLength?': ProductShippingDimensionSchema.describe(
          'Length of the item for shipping.',
        ),
        'shippingWeight?': ProductShippingWeightSchema.describe('Weight of the item for shipping.'),
        'shippingWidth?': ProductShippingDimensionSchema.describe(
          'Width of the item for shipping.',
        ),
        'shoppingAdsExcludedCountries?': type('string[]').describe(
          'List of country codes (ISO 3166-1 alpha-2) to exclude the offer from Shopping Ads destination. Countries from this list are removed from countries configured in MC feed settings.',
        ),
        'sizeSystem?': type('string').describe(
          'System in which the size is specified. Recommended for apparel items.',
        ),
        'sizeType?': type('string').describe('The cut of the item. Recommended for apparel items.'),
        'sizes?': type('string[]').describe(
          'Size of the item. Only one value is allowed. For variants with different sizes, insert a separate product for each size with the same `itemGroupId` value (see size definition).',
        ),
        'source?': type('string').describe(
          'The source of the offer, that is, how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
        ),
        'subscriptionCost?': ProductSubscriptionCostSchema.describe(
          'Number of periods (months or years) and amount of payment per period for an item with an associated subscription contract.',
        ),
        'targetCountry?': type('string').describe(
          "Required. The CLDR territory code for the item's country of sale.",
        ),
        'taxCategory?': type('string').describe(
          'The tax category of the product, used to configure detailed tax nexus in account-level tax settings.',
        ),
        'taxes?': type(ProductTaxSchema).array().describe('Tax information.'),
        'title?': type('string').describe('Title of the item.'),
        'transitTimeLabel?': type('string').describe(
          'The transit time label of the product, used to group product in account-level transit time tables.',
        ),
        'unitPricingBaseMeasure?': ProductUnitPricingBaseMeasureSchema.describe(
          'The preference of the denominator of the unit price.',
        ),
        'unitPricingMeasure?': ProductUnitPricingMeasureSchema.describe(
          'The measure and dimension of an item.',
        ),
      }),
    )
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdProductsProductIdLocalinventory: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        productId: 'string',
        'availability?': type('string').describe(
          'Availability of the product. For accepted attribute values, see the local product inventory feed specification.',
        ),
        'customAttributes?': type(CustomAttributeSchema)
          .array()
          .describe(
            'A list of custom (merchant-provided) attributes. Can also be used to submit any attribute of the feed specification in its generic form, for example, `{ "name": "size type", "value": "regular" }`.',
          ),
        'instoreProductLocation?': type('string').describe('In-store product location.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#localInventory`"',
        ),
        'pickupMethod?': type('string').describe(
          'Supported pickup method for this offer. Unless the value is "not supported", this field must be submitted together with `pickupSla`. For accepted attribute values, see the local product inventory feed specification.',
        ),
        'pickupSla?': type('string').describe(
          'Expected date that an order will be ready for pickup relative to the order date. Must be submitted together with `pickupMethod`. For accepted attribute values, see the local product inventory feed specification.',
        ),
        'price?': PriceSchema.describe('Price of the product.'),
        'quantity?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
          'Quantity of the product. Must be nonnegative.',
        ),
        'salePrice?': PriceSchema.describe(
          'Sale price of the product. Mandatory if `sale_price_effective_date` is defined.',
        ),
        'salePriceEffectiveDate?': type('string').describe(
          "A date range represented by a pair of ISO 8601 dates separated by a space, comma, or slash. Both dates may be specified as 'null' if undecided.",
        ),
        'storeCode?': type('string').describe(
          'Required. Store code of this local inventory resource.',
        ),
      }),
    )
    .output(LocalInventorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdProductsProductIdRegionalinventory: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        productId: 'string',
        'availability?': type('string').describe('The availability of the product.'),
        'customAttributes?': type(CustomAttributeSchema)
          .array()
          .describe(
            'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form.',
          ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#regionalInventory`".',
        ),
        'price?': PriceSchema.describe('The price of the product.'),
        'regionId?': type('string').describe('The ID uniquely identifying each region.'),
        'salePrice?': PriceSchema.describe(
          'The sale price of the product. Mandatory if `sale_price_effective_date` is defined.',
        ),
        'salePriceEffectiveDate?': type('string').describe(
          "A date range represented by a pair of ISO 8601 dates separated by a space, comma, or slash. Both dates might be specified as 'null' if undecided.",
        ),
      }),
    )
    .output(RegionalInventorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProductstatuses: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'destinations?': 'string[]',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ProductstatusesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProductstatusesProductId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        productId: 'string',
        'destinations?': 'string[]',
      }),
    )
    .output(ProductStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProductstatusesProductIdRepricingreports: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        productId: 'string',
        'endDate?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'ruleId?': 'string',
        'startDate?': 'string',
      }),
    )
    .output(ListRepricingProductReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdPromotions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'brand?': type('string[]').describe('Product filter by brand for the promotion.'),
        'brandExclusion?': type('string[]').describe(
          'Product filter by brand exclusion for the promotion.',
        ),
        'contentLanguage?': type('string').describe(
          'Required. The content language used as part of the unique identifier. `en` content language is available for all target countries. `fr` content language is available for `CA` and `FR` target countries. `de` content language is available for `DE` target country. `nl` content language is available for `NL` target country. `it` content language is available for `IT` target country. `pt` content language is available for `BR` target country. `ja` content language is available for `JP` target country. `ko` content language is available for `KR` target country.',
        ),
        'couponValueType?': type(
          "'COUPON_VALUE_TYPE_UNSPECIFIED' | 'MONEY_OFF' | 'PERCENT_OFF' | 'BUY_M_GET_N_MONEY_OFF' | 'BUY_M_GET_N_PERCENT_OFF' | 'BUY_M_GET_MONEY_OFF' | 'BUY_M_GET_PERCENT_OFF' | 'FREE_GIFT' | 'FREE_GIFT_WITH_VALUE' | 'FREE_GIFT_WITH_ITEM_ID' | 'FREE_SHIPPING_STANDARD' | 'FREE_SHIPPING_OVERNIGHT' | 'FREE_SHIPPING_TWO_DAY'",
        ).describe('Required. Coupon value type for the promotion.'),
        'freeGiftDescription?': type('string').describe('Free gift description for the promotion.'),
        'freeGiftItemId?': type('string').describe('Free gift item ID for the promotion.'),
        'freeGiftValue?': PriceAmountSchema.describe('Free gift value for the promotion.'),
        'genericRedemptionCode?': type('string').describe(
          'Generic redemption code for the promotion. To be used with the `offerType` field.',
        ),
        'getThisQuantityDiscounted?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The number of items discounted in the promotion.'),
        'id?': type('string').describe(
          'Required. Output only. The REST promotion ID to uniquely identify the promotion. Content API methods that operate on promotions take this as their `promotionId` parameter. The REST ID for a promotion is of the form channel:contentLanguage:targetCountry:promotionId The `channel` field has a value of `"online"`, `"in_store"`, or `"online_in_store"`.',
        ),
        'itemGroupId?': type('string[]').describe(
          'Product filter by item group ID for the promotion.',
        ),
        'itemGroupIdExclusion?': type('string[]').describe(
          'Product filter by item group ID exclusion for the promotion.',
        ),
        'itemId?': type('string[]').describe('Product filter by item ID for the promotion.'),
        'itemIdExclusion?': type('string[]').describe(
          'Product filter by item ID exclusion for the promotion.',
        ),
        'limitQuantity?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Maximum purchase quantity for the promotion.'),
        'limitValue?': PriceAmountSchema.describe('Maximum purchase value for the promotion.'),
        'longTitle?': type('string').describe('Required. Long title for the promotion.'),
        'minimumPurchaseAmount?': PriceAmountSchema.describe(
          'Minimum purchase amount for the promotion.',
        ),
        'minimumPurchaseQuantity?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Minimum purchase quantity for the promotion.'),
        'moneyBudget?': PriceAmountSchema.describe('Cost cap for the promotion.'),
        'moneyOffAmount?': PriceAmountSchema.describe(
          'The money off amount offered in the promotion.',
        ),
        'offerType?': type("'OFFER_TYPE_UNSPECIFIED' | 'NO_CODE' | 'GENERIC_CODE'").describe(
          'Required. Type of the promotion.',
        ),
        'orderLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Order limit for the promotion.'),
        'percentOff?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The percentage discount offered in the promotion.'),
        'productApplicability?': type(
          "'PRODUCT_APPLICABILITY_UNSPECIFIED' | 'ALL_PRODUCTS' | 'SPECIFIC_PRODUCTS'",
        ).describe(
          'Required. Applicability of the promotion to either all products or only specific products.',
        ),
        'productType?': type('string[]').describe(
          'Product filter by product type for the promotion.',
        ),
        'productTypeExclusion?': type('string[]').describe(
          'Product filter by product type exclusion for the promotion.',
        ),
        'promotionDestinationIds?': type('string[]').describe('Destination ID for the promotion.'),
        'promotionDisplayDates?': type('string').describe(
          'String representation of the promotion display dates. Deprecated. Use `promotion_display_time_period` instead.',
        ),
        'promotionDisplayTimePeriod?': TimePeriodSchema.describe(
          "`TimePeriod` representation of the promotion's display dates.",
        ),
        'promotionEffectiveDates?': type('string').describe(
          'String representation of the promotion effective dates. Deprecated. Use `promotion_effective_time_period` instead.',
        ),
        'promotionEffectiveTimePeriod?': TimePeriodSchema.describe(
          "Required. `TimePeriod` representation of the promotion's effective dates.",
        ),
        'promotionId?': type('string').describe(
          'Required. The user provided promotion ID to uniquely identify the promotion.',
        ),
        'promotionStatus?': PromotionPromotionStatusSchema.describe(
          'Output only. The current status of the promotion.',
        ),
        'promotionUrl?': type('string').describe(
          "URL to the page on the merchant's site where the promotion shows. Local Inventory ads promotions throw an error if no promo url is included. URL is used to confirm that the promotion is valid and can be redeemed.",
        ),
        'redemptionChannel?': type("'REDEMPTION_CHANNEL_UNSPECIFIED' | 'IN_STORE' | 'ONLINE'")
          .array()
          .describe(
            'Required. Redemption channel for the promotion. At least one channel is required.',
          ),
        'shippingServiceNames?': type('string[]').describe(
          'Shipping service names for the promotion.',
        ),
        'storeApplicability?': type(
          "'STORE_APPLICABILITY_UNSPECIFIED' | 'ALL_STORES' | 'SPECIFIC_STORES'",
        ).describe(
          'Whether the promotion applies to all stores, or only specified stores. Local Inventory ads promotions throw an error if no store applicability is included. An INVALID_ARGUMENT error is thrown if store_applicability is set to ALL_STORES and store_code or score_code_exclusion is set to a value.',
        ),
        'storeCode?': type('string[]').describe('Store codes to include for the promotion.'),
        'storeCodeExclusion?': type('string[]').describe(
          'Store codes to exclude for the promotion.',
        ),
        'targetCountry?': type('string').describe(
          'Required. The target country used as part of the unique identifier. Can be `AU`, `CA`, `DE`, `FR`, `GB`, `IN`, `US`, `BR`, `ES`, `NL`, `JP`, `IT` or `KR`.',
        ),
      }),
    )
    .output(PromotionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdPromotionsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        id: 'string',
      }),
    )
    .output(PromotionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdPubsubnotificationsettings: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
      }),
    )
    .output(PubsubNotificationSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdPubsubnotificationsettings: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'cloudTopicName?': type('string').describe(
          'Cloud pub/sub topic to which notifications are sent (read-only).',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#pubsubNotificationSettings`"',
        ),
        'registeredEvents?': type('string[]').describe(
          'List of event types. Acceptable values are: - "`orderPendingShipment`" ',
        ),
      }),
    )
    .output(PubsubNotificationSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdQuotas: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListMethodQuotasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRecommendationsGenerate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'allowedTag?': 'string[]',
        'languageCode?': 'string',
      }),
    )
    .output(GenerateRecommendationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdRecommendationsReportInteraction: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'interactionType?': type("'INTERACTION_TYPE_UNSPECIFIED' | 'INTERACTION_CLICK'").describe(
          'Required. Type of the interaction that is reported, for example INTERACTION_CLICK.',
        ),
        'responseToken?': type('string').describe(
          'Required. Token of the response when recommendation was returned.',
        ),
        'subtype?': type('string').describe(
          'Optional. Subtype of the recommendations this interaction happened on. This field must be set only to the value that is returned by {@link `RecommendationsService.GenerateRecommendations`} call.',
        ),
        'type?': type('string').describe(
          'Required. Type of the recommendations on which this interaction happened. This field must be set only to the value that is returned by {@link `GenerateRecommendationsResponse`} call.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRegions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListRegionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdRegions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'regionId?': 'string',
        'displayName?': type('string').describe('The display name of the region.'),
        'geotargetArea?': RegionGeoTargetAreaSchema.describe(
          'A list of geotargets that defines the region area.',
        ),
        'postalCodeArea?': RegionPostalCodeAreaSchema.describe(
          'A list of postal codes that defines the region area.',
        ),
        'regionalInventoryEligible?': type('boolean').describe(
          'Output only. Indicates if the region is eligible to use in the Regional Inventory configuration.',
        ),
        'shippingEligible?': type('boolean').describe(
          'Output only. Indicates if the region is eligible to use in the Shipping Services configuration.',
        ),
      }),
    )
    .output(RegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRegionsRegionId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        regionId: 'string',
      }),
    )
    .output(RegionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdRegionsRegionId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        regionId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdRegionsRegionId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        regionId: 'string',
        'updateMask?': 'string',
        'displayName?': type('string').describe('The display name of the region.'),
        'geotargetArea?': RegionGeoTargetAreaSchema.describe(
          'A list of geotargets that defines the region area.',
        ),
        'postalCodeArea?': RegionPostalCodeAreaSchema.describe(
          'A list of postal codes that defines the region area.',
        ),
        'regionalInventoryEligible?': type('boolean').describe(
          'Output only. Indicates if the region is eligible to use in the Regional Inventory configuration.',
        ),
        'shippingEligible?': type('boolean').describe(
          'Output only. Indicates if the region is eligible to use in the Shipping Services configuration.',
        ),
      }),
    )
    .output(RegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdReportsSearch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Number of ReportRows to retrieve in a single page. Defaults to the maximum of 1000. Values above 1000 are coerced to 1000.',
        ),
        'pageToken?': type('string').describe(
          'Token of the page to retrieve. If not specified, the first page of results is returned. In order to request the next page of results, the value obtained from `next_page_token` in the previous response should be used.',
        ),
        'query?': type('string').describe(
          'Required. Query that defines performance metrics to retrieve and dimensions according to which the metrics are to be segmented. For details on how to construct your query, see the [Query Language guide](https://developers.google.com/shopping-content/guides/reports/query-language/overview).',
        ),
      }),
    )
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRepricingrules: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'countryCode?': 'string',
        'languageCode?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListRepricingRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdRepricingrules: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'ruleId?': 'string',
        'cogsBasedRule?': RepricingRuleCostOfGoodsSaleRuleSchema.describe(
          'The rule definition for TYPE_COGS_BASED. Required when the rule type is TYPE_COGS_BASED.',
        ),
        'countryCode?': type('string').describe(
          'Required. Immutable. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) (e.g. "US").',
        ),
        'effectiveTimePeriod?': RepricingRuleEffectiveTimeSchema.describe(
          'Required. Time period when the rule should take effect.',
        ),
        'eligibleOfferMatcher?': RepricingRuleEligibleOfferMatcherSchema.describe(
          'Required. Match criteria for the eligible offers.',
        ),
        'languageCode?': type('string').describe(
          'Required. Immutable. The two-letter ISO 639-1 language code associated with the repricing rule.',
        ),
        'paused?': type('boolean').describe(
          'Represents whether a rule is paused. A paused rule will behave like a non-paused rule within CRUD operations, with the major difference that a paused rule will not be evaluated and will have no effect on offers.',
        ),
        'restriction?': RepricingRuleRestrictionSchema.describe(
          'Required. Restriction of the rule appliance.',
        ),
        'statsBasedRule?': RepricingRuleStatsBasedRuleSchema.describe(
          'The rule definition for TYPE_STATS_BASED. Required when the rule type is TYPE_STATS_BASED.',
        ),
        'title?': type('string').describe('The title for the rule.'),
        'type?': type(
          "'REPRICING_RULE_TYPE_UNSPECIFIED' | 'TYPE_STATS_BASED' | 'TYPE_COGS_BASED' | 'TYPE_SALES_VOLUME_BASED' | 'TYPE_COMPETITIVE_PRICE'",
        ).describe('Required. Immutable. The type of the rule.'),
      }),
    )
    .output(RepricingRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRepricingrulesRuleId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        ruleId: 'string',
      }),
    )
    .output(RepricingRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdRepricingrulesRuleId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        ruleId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdRepricingrulesRuleId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        ruleId: 'string',
        'cogsBasedRule?': RepricingRuleCostOfGoodsSaleRuleSchema.describe(
          'The rule definition for TYPE_COGS_BASED. Required when the rule type is TYPE_COGS_BASED.',
        ),
        'countryCode?': type('string').describe(
          'Required. Immutable. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) (e.g. "US").',
        ),
        'effectiveTimePeriod?': RepricingRuleEffectiveTimeSchema.describe(
          'Required. Time period when the rule should take effect.',
        ),
        'eligibleOfferMatcher?': RepricingRuleEligibleOfferMatcherSchema.describe(
          'Required. Match criteria for the eligible offers.',
        ),
        'languageCode?': type('string').describe(
          'Required. Immutable. The two-letter ISO 639-1 language code associated with the repricing rule.',
        ),
        'paused?': type('boolean').describe(
          'Represents whether a rule is paused. A paused rule will behave like a non-paused rule within CRUD operations, with the major difference that a paused rule will not be evaluated and will have no effect on offers.',
        ),
        'restriction?': RepricingRuleRestrictionSchema.describe(
          'Required. Restriction of the rule appliance.',
        ),
        'statsBasedRule?': RepricingRuleStatsBasedRuleSchema.describe(
          'The rule definition for TYPE_STATS_BASED. Required when the rule type is TYPE_STATS_BASED.',
        ),
        'title?': type('string').describe('The title for the rule.'),
        'type?': type(
          "'REPRICING_RULE_TYPE_UNSPECIFIED' | 'TYPE_STATS_BASED' | 'TYPE_COGS_BASED' | 'TYPE_SALES_VOLUME_BASED' | 'TYPE_COMPETITIVE_PRICE'",
        ).describe('Required. Immutable. The type of the rule.'),
      }),
    )
    .output(RepricingRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRepricingrulesRuleIdRepricingreports: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        ruleId: 'string',
        'endDate?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'startDate?': 'string',
      }),
    )
    .output(ListRepricingRuleReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnaddress: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'country?': 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ReturnaddressListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdReturnaddress: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'address?': ReturnAddressAddressSchema.describe('Required. The address.'),
        'country?': type('string').describe(
          'Required. The country of sale where the return address is applicable.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#returnAddress`"',
        ),
        'label?': type('string').describe(
          'Required. The user-defined label of the return address. For the default address, use the label "default".',
        ),
        'phoneNumber?': type('string').describe(
          "Required. The merchant's contact phone number regarding the return.",
        ),
        'returnAddressId?': type('string').describe('Return address ID generated by Google.'),
      }),
    )
    .output(ReturnAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnaddressReturnAddressId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        returnAddressId: 'string',
      }),
    )
    .output(ReturnAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdReturnaddressReturnAddressId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        returnAddressId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnpolicy: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
      }),
    )
    .output(ReturnpolicyListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdReturnpolicy: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'country?': type('string').describe(
          'Required. The country of sale where the return policy is applicable.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#returnPolicy`"',
        ),
        'label?': type('string').describe(
          'Required. The user-defined label of the return policy. For the default policy, use the label "default".',
        ),
        'name?': type('string').describe(
          'Required. The name of the policy as shown in Merchant Center.',
        ),
        'nonFreeReturnReasons?': type('string[]').describe(
          'Return reasons that will incur return fees.',
        ),
        'policy?': ReturnPolicyPolicySchema.describe('Required. The policy.'),
        'returnPolicyId?': type('string').describe('Return policy ID generated by Google.'),
        'returnShippingFee?': PriceSchema.describe(
          'The return shipping fee that will apply to non free return reasons.',
        ),
        'seasonalOverrides?': type(ReturnPolicySeasonalOverrideSchema)
          .array()
          .describe('An optional list of seasonal overrides.'),
      }),
    )
    .output(ReturnPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnpolicyReturnPolicyId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        returnPolicyId: 'string',
      }),
    )
    .output(ReturnPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdReturnpolicyReturnPolicyId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        returnPolicyId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnpolicyonline: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
      }),
    )
    .output(ListReturnPolicyOnlineResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdReturnpolicyonline: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'countries?': type('string[]').describe(
          'The countries of sale where the return policy is applicable. The values must be a valid 2 letter ISO 3166 code, e.g. "US".',
        ),
        'itemConditions?': type("'ITEM_CONDITION_UNSPECIFIED' | 'NEW' | 'USED'")
          .array()
          .describe(
            'The item conditions that are accepted for returns. This is required to not be empty unless the type of return policy is noReturns.',
          ),
        'label?': type('string').describe(
          "The unique user-defined label of the return policy. The same label cannot be used in different return policies for the same country. Policies with the label 'default' will apply to all products, unless a product specifies a return_policy_label attribute.",
        ),
        'name?': type('string').describe('The name of the policy as shown in Merchant Center.'),
        'policy?': ReturnPolicyOnlinePolicySchema.describe('The return policy.'),
        'restockingFee?': ReturnPolicyOnlineRestockingFeeSchema.describe(
          'The restocking fee that applies to all return reason categories. This would be treated as a free restocking fee if the value is not set.',
        ),
        'returnMethods?': type(
          "'RETURN_METHOD_UNSPECIFIED' | 'BY_MAIL' | 'IN_STORE' | 'AT_A_KIOSK'",
        )
          .array()
          .describe(
            'The return methods of how customers can return an item. This value is required to not be empty unless the type of return policy is noReturns.',
          ),
        'returnPolicyId?': type('string').describe(
          'Output only. Return policy ID generated by Google.',
        ),
        'returnPolicyUri?': type('string').describe(
          'The return policy uri. This can used by Google to do a sanity check for the policy.',
        ),
        'returnReasonCategoryInfo?': type(ReturnPolicyOnlineReturnReasonCategoryInfoSchema)
          .array()
          .describe(
            'The return reason category information. This required to not be empty unless the type of return policy is noReturns.',
          ),
      }),
    )
    .output(ReturnPolicyOnlineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnpolicyonlineReturnPolicyId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        returnPolicyId: 'string',
      }),
    )
    .output(ReturnPolicyOnlineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdReturnpolicyonlineReturnPolicyId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        returnPolicyId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdReturnpolicyonlineReturnPolicyId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        returnPolicyId: 'string',
        'countries?': type('string[]').describe(
          'The countries of sale where the return policy is applicable. The values must be a valid 2 letter ISO 3166 code, e.g. "US".',
        ),
        'itemConditions?': type("'ITEM_CONDITION_UNSPECIFIED' | 'NEW' | 'USED'")
          .array()
          .describe(
            'The item conditions that are accepted for returns. This is required to not be empty unless the type of return policy is noReturns.',
          ),
        'label?': type('string').describe(
          "The unique user-defined label of the return policy. The same label cannot be used in different return policies for the same country. Policies with the label 'default' will apply to all products, unless a product specifies a return_policy_label attribute.",
        ),
        'name?': type('string').describe('The name of the policy as shown in Merchant Center.'),
        'policy?': ReturnPolicyOnlinePolicySchema.describe('The return policy.'),
        'restockingFee?': ReturnPolicyOnlineRestockingFeeSchema.describe(
          'The restocking fee that applies to all return reason categories. This would be treated as a free restocking fee if the value is not set.',
        ),
        'returnMethods?': type(
          "'RETURN_METHOD_UNSPECIFIED' | 'BY_MAIL' | 'IN_STORE' | 'AT_A_KIOSK'",
        )
          .array()
          .describe(
            'The return methods of how customers can return an item. This value is required to not be empty unless the type of return policy is noReturns.',
          ),
        'returnPolicyUri?': type('string').describe(
          'The return policy uri. This can used by Google to do a sanity check for the policy.',
        ),
        'returnReasonCategoryInfo?': type(ReturnPolicyOnlineReturnReasonCategoryInfoSchema)
          .array()
          .describe(
            'The return reason category information. This required to not be empty unless the type of return policy is noReturns.',
          ),
      }),
    )
    .output(ReturnPolicyOnlineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSettlementreports: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
        'transferEndDate?': 'string',
        'transferStartDate?': 'string',
      }),
    )
    .output(SettlementreportsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSettlementreportsSettlementId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        settlementId: 'string',
      }),
    )
    .output(SettlementReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSettlementreportsSettlementIdTransactions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        settlementId: 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
        'transactionIds?': 'string[]',
      }),
    )
    .output(SettlementtransactionsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdShippingsettings: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ShippingsettingsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdShippingsettingsAccountId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        accountId: 'string',
      }),
    )
    .output(ShippingSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdShippingsettingsAccountId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        accountId: 'string',
        'postalCodeGroups?': type(PostalCodeGroupSchema)
          .array()
          .describe(
            'A list of postal code groups that can be referred to in `services`. Optional.',
          ),
        'services?': type(ServiceSchema)
          .array()
          .describe("The target account's list of services. Optional."),
        'warehouses?': type(WarehouseSchema)
          .array()
          .describe('Optional. A list of warehouses which can be referred to in `services`.'),
      }),
    )
    .output(ShippingSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdShoppingadsprogram: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
      }),
    )
    .output(ShoppingAdsProgramStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdShoppingadsprogramRequestreview: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'regionCode?': type('string').describe(
          'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSupportedCarriers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
      }),
    )
    .output(ShippingsettingsGetSupportedCarriersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSupportedHolidays: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
      }),
    )
    .output(ShippingsettingsGetSupportedHolidaysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSupportedPickupServices: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
      }),
    )
    .output(ShippingsettingsGetSupportedPickupServicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdTestorders: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        'country?': type('string').describe(
          'The CLDR territory code of the country of the test order to create. Affects the currency and addresses of orders created through `template_name`, or the addresses of orders created through `test_order`. Acceptable values are: - "`US`" - "`FR`" Defaults to "`US`".',
        ),
        'templateName?': type('string').describe(
          'The test order template to use. Specify as an alternative to `testOrder` as a shortcut for retrieving a template and then creating an order using that template. Acceptable values are: - "`template1`" - "`template1a`" - "`template1b`" - "`template2`" - "`template3`" ',
        ),
        'testOrder?': TestOrderSchema.describe('The test order to create.'),
      }),
    )
    .output(OrdersCreateTestOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdTestordersOrderIdAdvance: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        orderId: 'string',
      }),
    )
    .output(OrdersAdvanceTestOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdTestordersOrderIdCancelByCustomer: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        orderId: 'string',
        'reason?': type('string').describe(
          'The reason for the cancellation. Acceptable values are: - "`changedMind`" - "`orderedWrongItem`" - "`other`" ',
        ),
      }),
    )
    .output(OrdersCancelTestOrderByCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdTestordertemplatesTemplateName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        merchantId: 'string',
        templateName:
          "'TEMPLATE1' | 'TEMPLATE2' | 'TEMPLATE1A' | 'TEMPLATE1B' | 'TEMPLATE3' | 'TEMPLATE4'",
        'country?': 'string',
      }),
    )
    .output(OrdersGetTestOrderTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
