import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountAdwordsLinkSchema,
  AccountBusinessInformationSchema,
  AccountGoogleMyBusinessLinkSchema,
  AccountSchema,
  AccountStatusSchema,
  AccountTaxSchema,
  AccountTaxTaxRuleSchema,
  AccountUserSchema,
  AccountYouTubeChannelLinkSchema,
  AccountsClaimWebsiteResponseSchema,
  AccountsLinkResponseSchema,
  AccountsListResponseSchema,
  AccountstatusesListResponseSchema,
  AccounttaxListResponseSchema,
  CustomAttributeSchema,
  CustomGroupSchema,
  DatafeedFetchScheduleSchema,
  DatafeedFormatSchema,
  DatafeedSchema,
  DatafeedStatusSchema,
  DatafeedTargetSchema,
  DatafeedsFetchNowResponseSchema,
  DatafeedsListResponseSchema,
  DatafeedstatusesListResponseSchema,
  ErrorSchema,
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
  LoyaltyPointsSchema,
  MerchantOrderReturnSchema,
  OrderMerchantProvidedAnnotationSchema,
  OrderSchema,
  OrderShipmentLineItemShipmentSchema,
  OrderinvoicesCreateChargeInvoiceResponseSchema,
  OrderinvoicesCreateRefundInvoiceResponseSchema,
  OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema,
  OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema,
  OrderreportsListDisbursementsResponseSchema,
  OrderreportsListTransactionsResponseSchema,
  OrderreturnsListResponseSchema,
  OrdersAcknowledgeResponseSchema,
  OrdersAdvanceTestOrderResponseSchema,
  OrdersCancelLineItemResponseSchema,
  OrdersCancelResponseSchema,
  OrdersCancelTestOrderByCustomerResponseSchema,
  OrdersCreateTestOrderResponseSchema,
  OrdersCreateTestReturnResponseSchema,
  OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema,
  OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema,
  OrdersGetByMerchantOrderIdResponseSchema,
  OrdersGetTestOrderTemplateResponseSchema,
  OrdersInStoreRefundLineItemResponseSchema,
  OrdersListResponseSchema,
  OrdersRefundResponseSchema,
  OrdersRejectReturnLineItemResponseSchema,
  OrdersReturnLineItemResponseSchema,
  OrdersReturnRefundLineItemResponseSchema,
  OrdersSetLineItemMetadataResponseSchema,
  OrdersShipLineItemsResponseSchema,
  OrdersUpdateLineItemShippingDetailsResponseSchema,
  OrdersUpdateMerchantOrderIdResponseSchema,
  OrdersUpdateShipmentResponseSchema,
  PosInventoryResponseSchema,
  PosListResponseSchema,
  PosSaleResponseSchema,
  PosStoreSchema,
  PostalCodeGroupSchema,
  PriceSchema,
  ProductAspectSchema,
  ProductDestinationSchema,
  ProductSchema,
  ProductShippingDimensionSchema,
  ProductShippingSchema,
  ProductShippingWeightSchema,
  ProductStatusSchema,
  ProductTaxSchema,
  ProductUnitPricingBaseMeasureSchema,
  ProductUnitPricingMeasureSchema,
  ProductsListResponseSchema,
  ProductstatusesListResponseSchema,
  ServiceSchema,
  ShipmentInvoiceLineItemInvoiceSchema,
  ShipmentInvoiceSchema,
  ShippingSettingsSchema,
  ShippingsettingsGetSupportedCarriersResponseSchema,
  ShippingsettingsGetSupportedHolidaysResponseSchema,
  ShippingsettingsGetSupportedPickupServicesResponseSchema,
  ShippingsettingsListResponseSchema,
  TestOrderSchema,
  WarehouseSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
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
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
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
        'dryRun?': 'boolean',
        'adultContent?': type('boolean').describe(
          'Indicates whether the merchant sells adult content.',
        ),
        'adwordsLinks?': type(AccountAdwordsLinkSchema)
          .array()
          .describe(
            'List of linked AdWords accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the AdWords interface or through the AdWords API. To delete an active link, or to cancel a link request, remove it from the list.',
          ),
        'businessInformation?': AccountBusinessInformationSchema.describe(
          'The business information of the account.',
        ),
        'googleMyBusinessLink?': AccountGoogleMyBusinessLinkSchema.describe(
          'The GMB account which is linked or in the process of being linked with the Merchant Center account.',
        ),
        'id?': type('string').describe('Required for update. Merchant Center account ID.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#account`"',
        ),
        'name?': type('string').describe('Required. Display name for the account.'),
        'reviewsUrl?': type('string').describe(
          '[DEPRECATED] This field is never returned and will be ignored if provided.',
        ),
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
            'List of linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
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
        'dryRun?': 'boolean',
        'adultContent?': type('boolean').describe(
          'Indicates whether the merchant sells adult content.',
        ),
        'adwordsLinks?': type(AccountAdwordsLinkSchema)
          .array()
          .describe(
            'List of linked AdWords accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the AdWords interface or through the AdWords API. To delete an active link, or to cancel a link request, remove it from the list.',
          ),
        'businessInformation?': AccountBusinessInformationSchema.describe(
          'The business information of the account.',
        ),
        'googleMyBusinessLink?': AccountGoogleMyBusinessLinkSchema.describe(
          'The GMB account which is linked or in the process of being linked with the Merchant Center account.',
        ),
        'id?': type('string').describe('Required for update. Merchant Center account ID.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#account`"',
        ),
        'name?': type('string').describe('Required. Display name for the account.'),
        'reviewsUrl?': type('string').describe(
          '[DEPRECATED] This field is never returned and will be ignored if provided.',
        ),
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
            'List of linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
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
        'dryRun?': 'boolean',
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
        'linkType?': type('string').describe(
          'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" ',
        ),
        'linkedAccountId?': type('string').describe('The ID of the linked account.'),
      }),
    )
    .output(AccountsLinkResponseSchema)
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
        'dryRun?': 'boolean',
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "content#accountTax".',
        ),
        'rules?': type(AccountTaxTaxRuleSchema)
          .array()
          .describe(
            'Tax rules. Updating the tax rules will enable US taxes (not reversible). Defining no rules is equivalent to not charging tax at all.',
          ),
      }),
    )
    .output(AccountTaxSchema)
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
        'dryRun?': 'boolean',
        'attributeLanguage?': type('string').describe(
          'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
        ),
        'contentLanguage?': type('string').describe(
          '[DEPRECATED] Please use targets[].language instead. The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targetCountry`.',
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
        'intendedDestinations?': type('string[]').describe(
          '[DEPRECATED] Please use targets[].includedDestinations instead. The list of intended destinations (corresponds to checked check boxes in Merchant Center).',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#datafeed`"',
        ),
        'name?': type('string').describe(
          'Required for insert. A descriptive name of the data feed.',
        ),
        'targetCountry?': type('string').describe(
          '[DEPRECATED] Please use targets[].country instead. The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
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
        'dryRun?': 'boolean',
        'attributeLanguage?': type('string').describe(
          'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
        ),
        'contentLanguage?': type('string').describe(
          '[DEPRECATED] Please use targets[].language instead. The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targetCountry`.',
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
        'intendedDestinations?': type('string[]').describe(
          '[DEPRECATED] Please use targets[].includedDestinations instead. The list of intended destinations (corresponds to checked check boxes in Merchant Center).',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#datafeed`"',
        ),
        'name?': type('string').describe(
          'Required for insert. A descriptive name of the data feed.',
        ),
        'targetCountry?': type('string').describe(
          '[DEPRECATED] Please use targets[].country instead. The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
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
        'dryRun?': 'boolean',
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
        'dryRun?': 'boolean',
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
        'language?': 'string',
      }),
    )
    .output(DatafeedStatusSchema)
    .query(() => {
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
        'dryRun?': 'boolean',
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
        'createdEndDate?': 'string',
        'createdStartDate?': 'string',
        'maxResults?': 'number.integer',
        'orderBy?': "'RETURN_CREATION_TIME_DESC' | 'RETURN_CREATION_TIME_ASC'",
        'pageToken?': 'string',
      }),
    )
    .output(OrderreturnsListResponseSchema)
    .query(() => {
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
          'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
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
        'amount?': PriceSchema.describe(
          'Deprecated. Please use amountPretax and amountTax instead.',
        ),
        'amountPretax?': PriceSchema.describe(
          'Amount to refund for the cancelation. Optional. If not set, Google will calculate the default based on the price and tax of the items involved. The amount must not be larger than the net amount left on the order.',
        ),
        'amountTax?': PriceSchema.describe(
          'Tax amount that corresponds to cancellation amount in amountPretax. Optional, but if filled, then amountPretax must be set. Calculated automatically if not provided.',
        ),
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
          'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
        ),
        'reasonText?': type('string').describe('The explanation of the reason.'),
      }),
    )
    .output(OrdersCancelLineItemResponseSchema)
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
        'amountPretax?': PriceSchema.describe('The amount that is refunded. Required.'),
        'amountTax?': PriceSchema.describe(
          'Tax amount that correspond to refund amount in amountPretax. Required.',
        ),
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
          'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
        ),
        'reasonText?': type('string').describe('The explanation of the reason.'),
      }),
    )
    .output(OrdersInStoreRefundLineItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdRefund: t.procedure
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
        'amount?': PriceSchema.describe(
          'Deprecated. Please use amountPretax and amountTax instead.',
        ),
        'amountPretax?': PriceSchema.describe(
          'The amount that is refunded. Either amount or amountPretax should be filled.',
        ),
        'amountTax?': PriceSchema.describe(
          'Tax amount that corresponds to refund amount in amountPretax. Optional, but if filled, amountPretax must be set. Calculated automatically if not provided.',
        ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'reason?': type('string').describe(
          'The reason for the refund. Acceptable values are: - "`adjustment`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`deliveredLateByCarrier`" - "`feeAdjustment`" - "`lateShipmentCredit`" - "`noInventory`" - "`other`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`shippingCostAdjustment`" - "`taxAdjustment`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" ',
        ),
        'reasonText?': type('string').describe('The explanation of the reason.'),
      }),
    )
    .output(OrdersRefundResponseSchema)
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
  postMerchantIdOrdersOrderIdReturnLineItem: t.procedure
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
          'The quantity to return.',
        ),
        'reason?': type('string').describe(
          'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
        ),
        'reasonText?': type('string').describe('The explanation of the reason.'),
      }),
    )
    .output(OrdersReturnLineItemResponseSchema)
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
        'amountPretax?': PriceSchema.describe(
          'The amount that is refunded. If omitted, refundless return is assumed (same as calling returnLineItem method).',
        ),
        'amountTax?': PriceSchema.describe(
          'Tax amount that corresponds to refund amount in amountPretax. Optional, but if filled, then amountPretax must be set. Calculated automatically if not provided.',
        ),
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
          'The quantity to return and refund. Quantity is required.',
        ),
        'reason?': type('string').describe(
          'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
        ),
        'reasonText?': type('string').describe('The explanation of the reason.'),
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
        'carrier?': type('string').describe(
          'Deprecated. Please use shipmentInfo instead. The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
        ),
        'lineItems?': type(OrderShipmentLineItemShipmentSchema)
          .array()
          .describe('Line items to ship.'),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'shipmentGroupId?': type('string').describe(
          'ID of the shipment group. Required for orders that use the orderinvoices service.',
        ),
        'shipmentId?': type('string').describe(
          'Deprecated. Please use shipmentInfo instead. The ID of the shipment.',
        ),
        'shipmentInfos?': type(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema)
          .array()
          .describe(
            'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
          ),
        'trackingId?': type('string').describe(
          'Deprecated. Please use shipmentInfo instead. The tracking ID for the shipment.',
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
          'Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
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
          'Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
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
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'shipmentId?': type('string').describe('The ID of the shipment.'),
        'status?': type('string').describe(
          'New status for the shipment. Not updated if missing. Acceptable values are: - "`delivered`" - "`undeliverable`" - "`readyForPickup`" ',
        ),
        'trackingId?': type('string').describe(
          'The tracking ID for the shipment. Not updated if missing.',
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
        'dryRun?': 'boolean',
        'contentLanguage?': type('string').describe(
          'Required. The two-letter ISO 639-1 language code for the item.',
        ),
        'gtin?': type('string').describe('Global Trade Item Number.'),
        'itemId?': type('string').describe('Required. A unique identifier for the item.'),
        'price?': PriceSchema.describe('Required. The current price of the item.'),
        'quantity?': type('string').describe('Required. The available quantity of the item.'),
        'storeCode?': type('string').describe(
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
        'dryRun?': 'boolean',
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
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
        'dryRun?': 'boolean',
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
        'dryRun?': 'boolean',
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
        'includeInvalidInsertedItems?': 'boolean',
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
        'dryRun?': 'boolean',
        'additionalImageLinks?': type('string[]').describe(
          'Additional URLs of images of the item.',
        ),
        'additionalProductTypes?': type('string[]').describe(
          'Additional categories of the item (formatted as in products data specification).',
        ),
        'adult?': type('boolean').describe(
          'Should be set to true if the item is targeted towards adults.',
        ),
        'adwordsGrouping?': type('string').describe(
          'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
        ),
        'adwordsLabels?': type('string[]').describe(
          'Similar to adwords_grouping, but only works on CPC.',
        ),
        'adwordsRedirect?': type('string').describe(
          'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
        ),
        'ageGroup?': type('string').describe(
          'Target age group of the item. Acceptable values are: - "`adult`" - "`infant`" - "`kids`" - "`newborn`" - "`toddler`" - "`youngAdult`" ',
        ),
        'aspects?': type(ProductAspectSchema).array().describe('Deprecated. Do not use.'),
        'availability?': type('string').describe(
          'Availability status of the item. Acceptable values are: - "`in stock`" - "`out of stock`" - "`preorder`" ',
        ),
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
        'condition?': type('string').describe(
          'Condition or state of the item. Acceptable values are: - "`new`" - "`refurbished`" - "`used`" ',
        ),
        'contentLanguage?': type('string').describe(
          'Required. The two-letter ISO 639-1 language code for the item.',
        ),
        'costOfGoodsSold?': PriceSchema.describe(
          'Cost of goods sold. Used for gross profit reporting.',
        ),
        'customAttributes?': type(CustomAttributeSchema)
          .array()
          .describe(
            'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (e.g., `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
          ),
        'customGroups?': type(CustomGroupSchema)
          .array()
          .describe('A list of custom (merchant-provided) custom attribute groups.'),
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
        'destinations?': type(ProductDestinationSchema)
          .array()
          .describe('Specifies the intended destinations for the product.'),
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
          'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
        ),
        'expirationDate?': type('string').describe(
          'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
        ),
        'gender?': type('string').describe(
          'Target gender of the item. Acceptable values are: - "`female`" - "`male`" - "`unisex`" ',
        ),
        'googleProductCategory?': type('string').describe(
          "Google's category of the item (see [Google product taxonomy](https://support.google.com/merchants/answer/1705911)). When querying products, this field will contain the user provided value. There is currently no way to get back the auto assigned google product categories through the API.",
        ),
        'gtin?': type('string').describe('Global Trade Item Number (GTIN) of the item.'),
        'id?': type('string').describe(
          'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product is of the form channel:contentLanguage: targetCountry: offerId.',
        ),
        'identifierExists?': type('boolean').describe(
          'False when the item does not have unique product identifiers appropriate to its category, such as GTIN, MPN, and brand. Required according to the Unique Product Identifier Rules for all target countries except for Canada.',
        ),
        'imageLink?': type('string').describe('URL of an image of the item.'),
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
        'link?': type('string').describe(
          "URL directly linking to your item's page on your website.",
        ),
        'loyaltyPoints?': LoyaltyPointsSchema.describe(
          'Loyalty points that users receive after purchasing the item. Japan only.',
        ),
        'material?': type('string').describe('The material of which the item is made.'),
        'maxEnergyEfficiencyClass?': type('string').describe(
          'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
        ),
        'maxHandlingTime?': type('string').describe(
          'Maximal product handling time (in business days).',
        ),
        'minEnergyEfficiencyClass?': type('string').describe(
          'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
        ),
        'minHandlingTime?': type('string').describe(
          'Minimal product handling time (in business days).',
        ),
        'mobileLink?': type('string').describe(
          "URL for the mobile-optimized version of your item's landing page.",
        ),
        'mpn?': type('string').describe('Manufacturer Part Number (MPN) of the item.'),
        'multipack?': type('string').describe(
          'The number of identical products in a merchant-defined multipack.',
        ),
        'offerId?': type('string').describe(
          'Required. A unique identifier for the item. Leading and trailing whitespaces are stripped and multiple whitespaces are replaced by a single whitespace upon submission. Only valid unicode characters are accepted. See the products feed specification for details. *Note:* Content API methods that operate on products take the REST ID of the product, *not* this identifier.',
        ),
        'onlineOnly?': type('boolean').describe('Deprecated.'),
        'pattern?': type('string').describe("The item's pattern (e.g. polka dots)."),
        'price?': PriceSchema.describe('Price of the item.'),
        'productType?': type('string').describe(
          'Your category of the item (formatted as in products data specification).',
        ),
        'promotionIds?': type('string[]').describe('The unique ID of a promotion.'),
        'salePrice?': PriceSchema.describe('Advertised sale price of the item.'),
        'salePriceEffectiveDate?': type('string').describe(
          'Date range during which the item is on sale (see products data specification ).',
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
        'sizeSystem?': type('string').describe(
          'System in which the size is specified. Recommended for apparel items. Acceptable values are: - "`AU`" - "`BR`" - "`CN`" - "`DE`" - "`EU`" - "`FR`" - "`IT`" - "`JP`" - "`MEX`" - "`UK`" - "`US`" ',
        ),
        'sizeType?': type('string').describe(
          'The cut of the item. Recommended for apparel items. Acceptable values are: - "`big and tall`" - "`maternity`" - "`oversize`" - "`petite`" - "`plus`" - "`regular`" ',
        ),
        'sizes?': type('string[]').describe(
          'Size of the item. Only one value is allowed. For variants with different sizes, insert a separate product for each size with the same `itemGroupId` value (see size definition).',
        ),
        'source?': type('string').describe(
          'The source of the offer, i.e., how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
        ),
        'targetCountry?': type('string').describe(
          'Required. The CLDR territory code for the item.',
        ),
        'taxes?': type(ProductTaxSchema).array().describe('Tax information.'),
        'title?': type('string').describe('Title of the item.'),
        'unitPricingBaseMeasure?': ProductUnitPricingBaseMeasureSchema.describe(
          'The preference of the denominator of the unit price.',
        ),
        'unitPricingMeasure?': ProductUnitPricingMeasureSchema.describe(
          'The measure and dimension of an item.',
        ),
        'validatedDestinations?': type('string[]').describe(
          'Deprecated. The read-only list of intended destinations which passed validation.',
        ),
        'warnings?': type(ErrorSchema).array().describe('Read-only warnings.'),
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
        'dryRun?': 'boolean',
      }),
    )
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
        'includeAttributes?': 'boolean',
        'includeInvalidInsertedItems?': 'boolean',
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
        'includeAttributes?': 'boolean',
      }),
    )
    .output(ProductStatusSchema)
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
        'dryRun?': 'boolean',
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
          'The CLDR territory code of the country of the test order to create. Affects the currency and addresses of orders created via `template_name`, or the addresses of orders created via `test_order`. Acceptable values are: - "`US`" - "`FR`" Defaults to `US`.',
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
        templateName: "'TEMPLATE1' | 'TEMPLATE2' | 'TEMPLATE1A' | 'TEMPLATE1B' | 'TEMPLATE3'",
        'country?': 'string',
      }),
    )
    .output(OrdersGetTestOrderTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
