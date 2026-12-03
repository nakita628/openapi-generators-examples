import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AccountAdsLinkSchema = type({
  'adsId?': type('string').describe('Customer ID of the Ads account.'),
  'status?': type('string').describe(
    'Status of the link between this Merchant Center account and the Ads account. Upon retrieval, it represents the actual status of the link and can be either `active` if it was approved in Google Ads or `pending` if it\'s pending approval. Upon insertion, it represents the *intended* status of the link. Re-uploading a link with status `active` when it\'s still pending or with status `pending` when it\'s already active will have no effect: the status will remain unchanged. Re-uploading a link with deprecated status `inactive` is equivalent to not submitting the link at all and will delete the link if it was active or cancel the link request if it was pending. Acceptable values are: - "`active`" - "`pending`" ',
  ),
})

export type AccountAdsLink = typeof AccountAdsLinkSchema.infer

export const AccountImageImprovementsSettingsSchema = type({
  'allowAutomaticImageImprovements?': type('boolean').describe(
    'Enables automatic image improvements.',
  ),
}).describe('Settings for the Automatic Image Improvements.')

export type AccountImageImprovementsSettings = typeof AccountImageImprovementsSettingsSchema.infer

export const AccountImageImprovementsSchema = type({
  'accountImageImprovementsSettings?': AccountImageImprovementsSettingsSchema.describe(
    'Determines how the images should be automatically updated. If this field is not present, then the settings will be deleted. If there are no settings for subaccount, they are inherited from aggregator.',
  ),
  'effectiveAllowAutomaticImageImprovements?': type('boolean').describe(
    'Output only. The effective value of allow_automatic_image_improvements. If account_image_improvements_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
  ),
}).describe(
  "This improvement will attempt to automatically correct submitted images if they don't meet the [image requirements](https://support.google.com/merchants/answer/6324350), for example, removing overlays. If successful, the image will be replaced and approved. This improvement is only applied to images of disapproved offers. For more information see: [Automatic image improvements](https://support.google.com/merchants/answer/9242973)",
)

export type AccountImageImprovements = typeof AccountImageImprovementsSchema.infer

export const AccountItemUpdatesSettingsSchema = type({
  'allowAvailabilityUpdates?': type('boolean').describe(
    "If availability updates are enabled, any previous availability values get overwritten if Google finds an out-of-stock annotation on the offer's page. If additionally `allow_availability_updates` field is set to true, values get overwritten if Google finds an in-stock annotation on the offer’s page.",
  ),
  'allowConditionUpdates?': type('boolean').describe(
    'If condition updates are enabled, Google always updates item condition with the condition detected from the details of your product.',
  ),
  'allowPriceUpdates?': type('boolean').describe(
    'If price updates are enabled, Google always updates the active price with the crawled information.',
  ),
  'allowStrictAvailabilityUpdates?': type('boolean').describe(
    "If allow_availability_updates is enabled, items are automatically updated in all your Shopping target countries. By default, availability updates will only be applied to items that are 'out of stock' on your website but 'in stock' on Shopping. Set this to true to also update items that are 'in stock' on your website, but 'out of stock' on Google Shopping. In order for this field to have an effect, you must also allow availability updates.",
  ),
}).describe('Settings for the Automatic Item Updates.')

export type AccountItemUpdatesSettings = typeof AccountItemUpdatesSettingsSchema.infer

export const AccountItemUpdatesSchema = type({
  'accountItemUpdatesSettings?': AccountItemUpdatesSettingsSchema.describe(
    'Determines which attributes of the items should be automatically updated. If this field is not present, then the settings will be deleted. If there are no settings for subaccount, they are inherited from aggregator.',
  ),
  'effectiveAllowAvailabilityUpdates?': type('boolean').describe(
    'Output only. The effective value of allow_availability_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
  ),
  'effectiveAllowConditionUpdates?': type('boolean').describe(
    'Output only. The effective value of allow_condition_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
  ),
  'effectiveAllowPriceUpdates?': type('boolean').describe(
    'Output only. The effective value of allow_price_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
  ),
  'effectiveAllowStrictAvailabilityUpdates?': type('boolean').describe(
    'Output only. The effective value of allow_strict_availability_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
  ),
}).describe(
  "Turning on [item updates](https://support.google.com/merchants/answer/3246284) allows Google to automatically update items for you. When item updates are on, Google uses the structured data markup on the website and advanced data extractors to update the price and availability of the items. When the item updates are off, items with mismatched data aren't shown.",
)

export type AccountItemUpdates = typeof AccountItemUpdatesSchema.infer

export const AccountShippingImprovementsSchema = type({
  'allowShippingImprovements?': type('boolean').describe(
    'Enables automatic shipping improvements.',
  ),
}).describe(
  'Not available for MCAs [accounts](https://support.google.com/merchants/answer/188487). By turning on [automatic shipping improvements](https://support.google.com/merchants/answer/10027038), you are allowing Google to improve the accuracy of your delivery times shown to shoppers using Google. More accurate delivery times, especially when faster, typically lead to better conversion rates. Google will improve your estimated delivery times based on various factors: * Delivery address of an order * Current handling time and shipping time settings * Estimated weekdays or business days * Parcel tracking data',
)

export type AccountShippingImprovements = typeof AccountShippingImprovementsSchema.infer

export const AccountAutomaticImprovementsSchema = type({
  'imageImprovements?': AccountImageImprovementsSchema.describe(
    "This improvement will attempt to automatically correct submitted images if they don't meet the [image requirements](https://support.google.com/merchants/answer/6324350), for example, removing overlays. If successful, the image will be replaced and approved. This improvement is only applied to images of disapproved offers. For more information see: [Automatic image improvements](https://support.google.com/merchants/answer/9242973) This field is only updated (cleared) if provided.",
  ),
  'itemUpdates?': AccountItemUpdatesSchema.describe(
    "Turning on [item updates](https://support.google.com/merchants/answer/3246284) allows Google to automatically update items for you. When item updates are on, Google uses the structured data markup on the website and advanced data extractors to update the price and availability of the items. When the item updates are off, items with mismatched data aren't shown. This field is only updated (cleared) if provided.",
  ),
  'shippingImprovements?': AccountShippingImprovementsSchema.describe(
    'Not available for MCAs [accounts](https://support.google.com/merchants/answer/188487). By turning on [automatic shipping improvements](https://support.google.com/merchants/answer/10027038), you are allowing Google to improve the accuracy of your delivery times shown to shoppers using Google. More accurate delivery times, especially when faster, typically lead to better conversion rates. Google will improve your estimated delivery times based on various factors: - Delivery address of an order - Current handling time and shipping time settings - Estimated weekdays or business days - Parcel tracking data This field is only updated (cleared) if provided.',
  ),
}).describe(
  'The automatic improvements of the account can be used to automatically update items, improve images and shipping.',
)

export type AccountAutomaticImprovements = typeof AccountAutomaticImprovementsSchema.infer

export const AccountAddressSchema = type({
  'country?': type('string').describe(
    'CLDR country code (for example, "US"). All MCA sub-accounts inherit the country of their parent MCA by default, however the country can be updated for individual sub-accounts.',
  ),
  'locality?': type('string').describe(
    'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
  ),
  'postalCode?': type('string').describe('Postal code or ZIP (for example, "94043").'),
  'region?': type('string').describe(
    'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
  ),
  'streetAddress?': type('string').describe(
    'Street-level part of the address. Use `\\n` to add a second line.',
  ),
})

export type AccountAddress = typeof AccountAddressSchema.infer

export const AccountCustomerServiceSchema = type({
  'email?': type('string').describe('Customer service email.'),
  'phoneNumber?': type('string').describe('Customer service phone number.'),
  'url?': type('string').describe('Customer service URL.'),
})

export type AccountCustomerService = typeof AccountCustomerServiceSchema.infer

export const AccountBusinessInformationSchema = type({
  'address?': AccountAddressSchema.describe(
    'The address of the business. Use `\\n` to add a second address line.',
  ),
  'customerService?': AccountCustomerServiceSchema.describe(
    'The customer service information of the business.',
  ),
  'koreanBusinessRegistrationNumber?': type('string').describe(
    'The 10-digit [Korean business registration number](https://support.google.com/merchants/answer/9037766) separated with dashes in the format: XXX-XX-XXXXX. This field will only be updated if explicitly set.',
  ),
  'phoneNumber?': type('string').describe(
    'The phone number of the business in [E.164](https://en.wikipedia.org/wiki/E.164) format. This can only be updated if a verified phone number is not already set. To replace a verified phone number use the `Accounts.requestphoneverification` and `Accounts.verifyphonenumber`.',
  ),
  'phoneVerificationStatus?': type('string').describe(
    'Verification status of the phone number of the business. This status is read only and can be updated only by successful phone verification. Acceptable values are: - "`verified`" - "`unverified`" ',
  ),
})

export type AccountBusinessInformation = typeof AccountBusinessInformationSchema.infer

export const AccountConversionSettingsSchema = type({
  'freeListingsAutoTaggingEnabled?': type('boolean').describe(
    'When enabled, free listing URLs have a parameter to enable conversion tracking for products owned by the current merchant account. See [auto-tagging](https://support.google.com/merchants/answer/11127659).',
  ),
}).describe('Settings for conversion tracking.')

export type AccountConversionSettings = typeof AccountConversionSettingsSchema.infer

export const AccountGoogleMyBusinessLinkSchema = type({
  'gmbAccountId?': type('string').describe(
    'The ID of the Business Profile. If this is provided, then `gmbEmail` is ignored. The value of this field should match the `accountId` used by the Business Profile API.',
  ),
  'gmbEmail?': type('string').describe(
    'The Business Profile email address of a specific account within a Business Profile. A sample account within a Business Profile could be a business account with set of locations, managed under the Business Profile.',
  ),
  'status?': type('string').describe(
    'Status of the link between this Merchant Center account and the Business Profile. Acceptable values are: - "`active`" - "`pending`" ',
  ),
})

export type AccountGoogleMyBusinessLink = typeof AccountGoogleMyBusinessLinkSchema.infer

export const AccountUserSchema = type({
  'admin?': type('boolean').describe('Whether user is an admin.'),
  'emailAddress?': type('string').describe("User's email address."),
  'orderManager?': type('boolean').describe('Whether user is an order manager.'),
  'paymentsAnalyst?': type('boolean').describe('Whether user can access payment statements.'),
  'paymentsManager?': type('boolean').describe('Whether user can manage payment settings.'),
  'reportingManager?': type('boolean').describe('Whether user is a reporting manager.'),
})

export type AccountUser = typeof AccountUserSchema.infer

export const AccountYouTubeChannelLinkSchema = type({
  'channelId?': type('string').describe('Channel ID.'),
  'status?': type('string').describe(
    "Status of the link between this Merchant Center account and the YouTube channel. Upon retrieval, it represents the actual status of the link and can be either `active` if it was approved in YT Creator Studio or `pending` if it's pending approval. Upon insertion, it represents the *intended* status of the link. Re-uploading a link with status `active` when it's still pending or with status `pending` when it's already active will have no effect: the status will remain unchanged. Re-uploading a link with deprecated status `inactive` is equivalent to not submitting the link at all and will delete the link if it was active or cancel the link request if it was pending.",
  ),
})

export type AccountYouTubeChannelLink = typeof AccountYouTubeChannelLinkSchema.infer

export const AccountSchema = type({
  'accountManagement?': type('string').describe(
    'Output only. How the account is managed. Acceptable values are: - "`manual`" - "`automatic`" ',
  ),
  'adsLinks?': type(AccountAdsLinkSchema)
    .array()
    .describe(
      'Linked Ads accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the Ads interface or through the Google Ads API. To delete an active link, or to cancel a link request, remove it from the list.',
    ),
  'adultContent?': type('boolean').describe('Indicates whether the merchant sells adult content.'),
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
}).describe(
  "Account data. After the creation of a new account it may take a few minutes before it's fully operational. The methods delete, insert, and update require the admin role.",
)

export type Account = typeof AccountSchema.infer

export const AccountCredentialsSchema = type({
  'accessToken?': type('string').describe('An OAuth access token.'),
  'expiresIn?': type('string').describe(
    'The amount of time, in seconds, after which the access token is no longer valid.',
  ),
  'purpose?': type(
    "'ACCOUNT_CREDENTIALS_PURPOSE_UNSPECIFIED' | 'SHOPIFY_ORDER_MANAGEMENT' | 'SHOPIFY_INTEGRATION'",
  ).describe('Indicates to Google how Google should use these OAuth tokens.'),
}).describe("Credentials allowing Google to call a partner's API on behalf of a merchant.")

export type AccountCredentials = typeof AccountCredentialsSchema.infer

export const AccountIdentifierSchema = type({
  'aggregatorId?': type('string').describe(
    'The aggregator ID, set for aggregators and subaccounts (in that case, it represents the aggregator of the subaccount).',
  ),
  'merchantId?': type('string').describe(
    'The merchant account ID, set for individual accounts and subaccounts.',
  ),
})

export type AccountIdentifier = typeof AccountIdentifierSchema.infer

export const AccountLabelSchema = type({
  'accountId?': type('string').describe('Immutable. The ID of account this label belongs to.'),
  'description?': type('string').describe('The description of this label.'),
  'labelId?': type('string').describe('Output only. The ID of the label.'),
  'labelType?': type("'LABEL_TYPE_UNSPECIFIED' | 'MANUAL' | 'AUTOMATIC'").describe(
    'Output only. The type of this label.',
  ),
  'name?': type('string').describe('The display name of this label.'),
}).describe('Label assigned by CSS domain or CSS group to one of its sub-accounts.')

export type AccountLabel = typeof AccountLabelSchema.infer

export const AccountReturnCarrierSchema = type({
  'carrierAccountId?': type('string').describe(
    'Output only. Immutable. The Google-provided unique carrier ID, used to update the resource.',
  ),
  'carrierAccountName?': type('string').describe('Name of the carrier account.'),
  'carrierAccountNumber?': type('string').describe('Number of the carrier account.'),
  'carrierCode?': type("'CARRIER_CODE_UNSPECIFIED' | 'FEDEX' | 'UPS'").describe(
    'The carrier code enum. Accepts the values FEDEX or UPS.',
  ),
}).describe(
  ' The return carrier information. This service is designed for merchants enrolled in the Buy on Google program. ',
)

export type AccountReturnCarrier = typeof AccountReturnCarrierSchema.infer

export const AccountStatusAccountLevelIssueSchema = type({
  'country?': type('string').describe('Country for which this issue is reported.'),
  'destination?': type('string').describe(
    'The destination the issue applies to. If this field is empty then the issue applies to all available destinations.',
  ),
  'detail?': type('string').describe('Additional details about the issue.'),
  'documentation?': type('string').describe('The URL of a web page to help resolving this issue.'),
  'id?': type('string').describe('Issue identifier.'),
  'severity?': type('string').describe(
    'Severity of the issue. Acceptable values are: - "`critical`" - "`error`" - "`suggestion`" ',
  ),
  'title?': type('string').describe('Short description of the issue.'),
})

export type AccountStatusAccountLevelIssue = typeof AccountStatusAccountLevelIssueSchema.infer

export const AccountStatusItemLevelIssueSchema = type({
  'attributeName?': type('string').describe(
    "The attribute's name, if the issue is caused by a single attribute.",
  ),
  'code?': type('string').describe('The error code of the issue.'),
  'description?': type('string').describe('A short issue description in English.'),
  'detail?': type('string').describe('A detailed issue description in English.'),
  'documentation?': type('string').describe(
    'The URL of a web page to help with resolving this issue.',
  ),
  'numItems?': type('string').describe('Number of items with this issue.'),
  'resolution?': type('string').describe('Whether the issue can be resolved by the merchant.'),
  'servability?': type('string').describe('How this issue affects serving of the offer.'),
})

export type AccountStatusItemLevelIssue = typeof AccountStatusItemLevelIssueSchema.infer

export const AccountStatusStatisticsSchema = type({
  'active?': type('string').describe('Number of active offers.'),
  'disapproved?': type('string').describe('Number of disapproved offers.'),
  'expiring?': type('string').describe('Number of expiring offers.'),
  'pending?': type('string').describe('Number of pending offers.'),
})

export type AccountStatusStatistics = typeof AccountStatusStatisticsSchema.infer

export const AccountStatusProductsSchema = type({
  'channel?': type('string').describe(
    'The channel the data applies to. Acceptable values are: - "`local`" - "`online`" ',
  ),
  'country?': type('string').describe('The country the data applies to.'),
  'destination?': type('string').describe('The destination the data applies to.'),
  'itemLevelIssues?': type(AccountStatusItemLevelIssueSchema)
    .array()
    .describe('List of item-level issues.'),
  'statistics?': AccountStatusStatisticsSchema.describe('Aggregated product statistics.'),
})

export type AccountStatusProducts = typeof AccountStatusProductsSchema.infer

export const AccountStatusSchema = type({
  'accountId?': type('string').describe('The ID of the account for which the status is reported.'),
  'accountLevelIssues?': type(AccountStatusAccountLevelIssueSchema)
    .array()
    .describe('A list of account level issues.'),
  'accountManagement?': type('string').describe(
    'How the account is managed. Acceptable values are: - "`manual`" - "`automatic`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#accountStatus`"',
  ),
  'products?': type(AccountStatusProductsSchema)
    .array()
    .describe(
      'List of product-related data by channel, destination, and country. Data in this field may be delayed by up to 30 minutes.',
    ),
  'websiteClaimed?': type('boolean').describe("Whether the account's website is claimed or not."),
}).describe(
  'The status of an account, that is, information about its products, which is computed offline and not returned immediately at insertion time.',
)

export type AccountStatus = typeof AccountStatusSchema.infer

export const AccountTaxTaxRuleSchema = type({
  'country?': type('string').describe('Country code in which tax is applicable.'),
  'locationId?': type('string').describe(
    'Required. State (or province) is which the tax is applicable, described by its location ID (also called criteria ID).',
  ),
  'ratePercent?': type('string').describe(
    'Explicit tax rate in percent, represented as a floating point number without the percentage character. Must not be negative.',
  ),
  'shippingTaxed?': type('boolean').describe('If true, shipping charges are also taxed.'),
  'useGlobalRate?': type('boolean').describe(
    'Whether the tax rate is taken from a global tax table or specified explicitly.',
  ),
}).describe('Tax calculation rule to apply in a state or province (US only).')

export type AccountTaxTaxRule = typeof AccountTaxTaxRuleSchema.infer

export const AccountTaxSchema = type({
  'accountId?': type('string').describe(
    'Required. The ID of the account to which these account tax settings belong.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#accountTax`".',
  ),
  'rules?': type(AccountTaxTaxRuleSchema)
    .array()
    .describe(
      'Tax rules. Updating the tax rules will enable "US" taxes (not reversible). Defining no rules is equivalent to not charging tax at all.',
    ),
}).describe('The tax settings of a merchant account. All methods require the admin role.')

export type AccountTax = typeof AccountTaxSchema.infer

export const AccountsAuthInfoResponseSchema = type({
  'accountIdentifiers?': type(AccountIdentifierSchema)
    .array()
    .describe(
      'The account identifiers corresponding to the authenticated user. - For an individual account: only the merchant ID is defined - For an aggregator: only the aggregator ID is defined - For a subaccount of an MCA: both the merchant ID and the aggregator ID are defined. ',
    ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#accountsAuthInfoResponse`".',
  ),
})

export type AccountsAuthInfoResponse = typeof AccountsAuthInfoResponseSchema.infer

export const AccountsClaimWebsiteResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#accountsClaimWebsiteResponse`".',
  ),
})

export type AccountsClaimWebsiteResponse = typeof AccountsClaimWebsiteResponseSchema.infer

export const AccountsCustomBatchRequestEntryLinkRequestSchema = type({
  'action?': type('string').describe(
    'Action to perform for this link. The `"request"` action is only available to select merchants. Acceptable values are: - "`approve`" - "`remove`" - "`request`" ',
  ),
  'linkType?': type('string').describe(
    'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" - "`paymentServiceProvider`" ',
  ),
  'linkedAccountId?': type('string').describe('The ID of the linked account.'),
  'services?': type('string[]').describe(
    'Provided services. Acceptable values are: - "`shoppingAdsProductManagement`" - "`shoppingActionsProductManagement`" - "`shoppingActionsOrderManagement`" - "`paymentProcessing`" ',
  ),
})

export type AccountsCustomBatchRequestEntryLinkRequest =
  typeof AccountsCustomBatchRequestEntryLinkRequestSchema.infer

export const AccountsCustomBatchRequestEntrySchema = type({
  'account?': AccountSchema.describe(
    'The account to create or update. Only defined if the method is `insert` or `update`.',
  ),
  'accountId?': type('string').describe(
    'The ID of the targeted account. Only defined if the method is not `insert`.',
  ),
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'An entry ID, unique within the batch request.',
  ),
  'force?': type('boolean').describe(
    'Whether the account should be deleted if the account has offers. Only applicable if the method is `delete`.',
  ),
  'labelIds?': type('string[]').describe("Label IDs for the 'updatelabels' request."),
  'linkRequest?': AccountsCustomBatchRequestEntryLinkRequestSchema.describe(
    'Details about the `link` request.',
  ),
  'merchantId?': type('string').describe('The ID of the managing account.'),
  'method?': type('string').describe(
    'The method of the batch entry. Acceptable values are: - "`claimWebsite`" - "`delete`" - "`get`" - "`insert`" - "`link`" - "`update`" ',
  ),
  'overwrite?': type('boolean').describe(
    'Only applicable if the method is `claimwebsite`. Indicates whether or not to take the claim from another account in case there is a conflict.',
  ),
  'view?': type('string').describe(
    "Controls which fields are visible. Only applicable if the method is 'get'.",
  ),
}).describe('A batch entry encoding a single non-batch accounts request.')

export type AccountsCustomBatchRequestEntry = typeof AccountsCustomBatchRequestEntrySchema.infer

export const AccountsCustomBatchRequestSchema = type({
  'entries?': type(AccountsCustomBatchRequestEntrySchema)
    .array()
    .describe('The request entries to be processed in the batch.'),
})

export type AccountsCustomBatchRequest = typeof AccountsCustomBatchRequestSchema.infer

export const ErrorSchema = type({
  'domain?': type('string').describe('The domain of the error.'),
  'message?': type('string').describe('A description of the error.'),
  'reason?': type('string').describe('The error code.'),
}).describe('An error returned by the API.')

export type Error = typeof ErrorSchema.infer

export const ErrorsSchema = type({
  'code?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The HTTP status of the first error in `errors`.',
  ),
  'errors?': type(ErrorSchema).array().describe('A list of errors.'),
  'message?': type('string').describe('The message of the first error in `errors`.'),
}).describe('A list of errors returned by a failed batch entry.')

export type Errors = typeof ErrorsSchema.infer

export const AccountsCustomBatchResponseEntrySchema = type({
  'account?': AccountSchema.describe(
    'The retrieved, created, or updated account. Not defined if the method was `delete`, `claimwebsite` or `link`.',
  ),
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The ID of the request entry this entry responds to.',
  ),
  'errors?': ErrorsSchema.describe(
    'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#accountsCustomBatchResponseEntry`"',
  ),
}).describe('A batch entry encoding a single non-batch accounts response.')

export type AccountsCustomBatchResponseEntry = typeof AccountsCustomBatchResponseEntrySchema.infer

export const AccountsCustomBatchResponseSchema = type({
  'entries?': type(AccountsCustomBatchResponseEntrySchema)
    .array()
    .describe('The result of the execution of the batch requests.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#accountsCustomBatchResponse`".',
  ),
})

export type AccountsCustomBatchResponse = typeof AccountsCustomBatchResponseSchema.infer

export const ECommercePlatformLinkInfoSchema = type({
  'externalAccountId?': type('string').describe(
    'The id used by the third party service provider to identify the merchant.',
  ),
}).describe('Additional information required for E_COMMERCE_PLATFORM link type.')

export type ECommercePlatformLinkInfo = typeof ECommercePlatformLinkInfoSchema.infer

export const PaymentServiceProviderLinkInfoSchema = type({
  'externalAccountBusinessCountry?': type('string').describe(
    'The business country of the merchant account as identified by the third party service provider.',
  ),
  'externalAccountId?': type('string').describe(
    'The id used by the third party service provider to identify the merchant.',
  ),
}).describe('Additional information required for PAYMENT_SERVICE_PROVIDER link type.')

export type PaymentServiceProviderLinkInfo = typeof PaymentServiceProviderLinkInfoSchema.infer

export const AccountsLinkRequestSchema = type({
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
})

export type AccountsLinkRequest = typeof AccountsLinkRequestSchema.infer

export const AccountsLinkResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#accountsLinkResponse`".',
  ),
})

export type AccountsLinkResponse = typeof AccountsLinkResponseSchema.infer

export const LinkServiceSchema = type({
  'service?': type('string').describe(
    'Service provided to or by the linked account. Acceptable values are: - "`shoppingActionsOrderManagement`" - "`shoppingActionsProductManagement`" - "`shoppingAdsProductManagement`" - "`paymentProcessing`" ',
  ),
  'status?': type('string').describe(
    'Status of the link Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
  ),
})

export type LinkService = typeof LinkServiceSchema.infer

export const LinkedAccountSchema = type({
  'linkedAccountId?': type('string').describe('The ID of the linked account.'),
  'services?': type(LinkServiceSchema).array().describe('List of provided services.'),
})

export type LinkedAccount = typeof LinkedAccountSchema.infer

export const AccountsListLinksResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#accountsListLinksResponse`".',
  ),
  'links?': type(LinkedAccountSchema).array().describe('The list of available links.'),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of links.',
  ),
})

export type AccountsListLinksResponse = typeof AccountsListLinksResponseSchema.infer

export const AccountsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#accountsListResponse`".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of accounts.',
  ),
  'resources?': type(AccountSchema).array(),
})

export type AccountsListResponse = typeof AccountsListResponseSchema.infer

export const AccountsUpdateLabelsRequestSchema = type({
  'labelIds?': type('string[]').describe(
    'The IDs of labels that should be assigned to the account.',
  ),
})

export type AccountsUpdateLabelsRequest = typeof AccountsUpdateLabelsRequestSchema.infer

export const AccountsUpdateLabelsResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#accountsUpdateLabelsResponse`".',
  ),
})

export type AccountsUpdateLabelsResponse = typeof AccountsUpdateLabelsResponseSchema.infer

export const AccountstatusesCustomBatchRequestEntrySchema = type({
  'accountId?': type('string').describe('The ID of the (sub-)account whose status to get.'),
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'An entry ID, unique within the batch request.',
  ),
  'destinations?': type('string[]').describe(
    'If set, only issues for the specified destinations are returned, otherwise only issues for the Shopping destination.',
  ),
  'merchantId?': type('string').describe('The ID of the managing account.'),
  'method?': type('string').describe(
    'The method of the batch entry. Acceptable values are: - "`get`" ',
  ),
}).describe('A batch entry encoding a single non-batch accountstatuses request.')

export type AccountstatusesCustomBatchRequestEntry =
  typeof AccountstatusesCustomBatchRequestEntrySchema.infer

export const AccountstatusesCustomBatchRequestSchema = type({
  'entries?': type(AccountstatusesCustomBatchRequestEntrySchema)
    .array()
    .describe('The request entries to be processed in the batch.'),
})

export type AccountstatusesCustomBatchRequest = typeof AccountstatusesCustomBatchRequestSchema.infer

export const AccountstatusesCustomBatchResponseEntrySchema = type({
  'accountStatus?': AccountStatusSchema.describe(
    'The requested account status. Defined if and only if the request was successful.',
  ),
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The ID of the request entry this entry responds to.',
  ),
  'errors?': ErrorsSchema.describe(
    'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
  ),
}).describe('A batch entry encoding a single non-batch accountstatuses response.')

export type AccountstatusesCustomBatchResponseEntry =
  typeof AccountstatusesCustomBatchResponseEntrySchema.infer

export const AccountstatusesCustomBatchResponseSchema = type({
  'entries?': type(AccountstatusesCustomBatchResponseEntrySchema)
    .array()
    .describe('The result of the execution of the batch requests.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#accountstatusesCustomBatchResponse`".',
  ),
})

export type AccountstatusesCustomBatchResponse =
  typeof AccountstatusesCustomBatchResponseSchema.infer

export const AccountstatusesListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#accountstatusesListResponse`".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of account statuses.',
  ),
  'resources?': type(AccountStatusSchema).array(),
})

export type AccountstatusesListResponse = typeof AccountstatusesListResponseSchema.infer

export const AccounttaxCustomBatchRequestEntrySchema = type({
  'accountId?': type('string').describe(
    'The ID of the account for which to get/update account tax settings.',
  ),
  'accountTax?': AccountTaxSchema.describe(
    'The account tax settings to update. Only defined if the method is `update`.',
  ),
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'An entry ID, unique within the batch request.',
  ),
  'merchantId?': type('string').describe('The ID of the managing account.'),
  'method?': type('string').describe(
    'The method of the batch entry. Acceptable values are: - "`get`" - "`update`" ',
  ),
}).describe('A batch entry encoding a single non-batch accounttax request.')

export type AccounttaxCustomBatchRequestEntry = typeof AccounttaxCustomBatchRequestEntrySchema.infer

export const AccounttaxCustomBatchRequestSchema = type({
  'entries?': type(AccounttaxCustomBatchRequestEntrySchema)
    .array()
    .describe('The request entries to be processed in the batch.'),
})

export type AccounttaxCustomBatchRequest = typeof AccounttaxCustomBatchRequestSchema.infer

export const AccounttaxCustomBatchResponseEntrySchema = type({
  'accountTax?': AccountTaxSchema.describe('The retrieved or updated account tax settings.'),
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The ID of the request entry this entry responds to.',
  ),
  'errors?': ErrorsSchema.describe(
    'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#accounttaxCustomBatchResponseEntry`"',
  ),
}).describe('A batch entry encoding a single non-batch accounttax response.')

export type AccounttaxCustomBatchResponseEntry =
  typeof AccounttaxCustomBatchResponseEntrySchema.infer

export const AccounttaxCustomBatchResponseSchema = type({
  'entries?': type(AccounttaxCustomBatchResponseEntrySchema)
    .array()
    .describe('The result of the execution of the batch requests.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#accounttaxCustomBatchResponse`".',
  ),
})

export type AccounttaxCustomBatchResponse = typeof AccounttaxCustomBatchResponseSchema.infer

export const AccounttaxListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#accounttaxListResponse`".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of account tax settings.',
  ),
  'resources?': type(AccountTaxSchema).array(),
})

export type AccounttaxListResponse = typeof AccounttaxListResponseSchema.infer

export const ActivateBuyOnGoogleProgramRequestSchema = type({}).describe(
  'Request message for the ActivateProgram method.',
)

export type ActivateBuyOnGoogleProgramRequest = typeof ActivateBuyOnGoogleProgramRequestSchema.infer

export const AddressSchema = type({
  'administrativeArea?': type('string').describe(
    'Required. Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
  ),
  'city?': type('string').describe(
    'Required. City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
  ),
  'country?': type('string').describe(
    'Required. [CLDR country code](https://github.com/unicode-org/cldr/blob/latest/common/main/en.xml) (for example, "US").',
  ),
  'postalCode?': type('string').describe('Required. Postal code or ZIP (for example, "94043").'),
  'streetAddress?': type('string').describe(
    'Street-level part of the address. Use `\\n` to add a second line.',
  ),
})

export type Address = typeof AddressSchema.infer

export const PriceSchema = type({
  'currency?': type('string').describe('The currency of the price.'),
  'value?': type('string').describe('The price represented as a number.'),
})

export type Price = typeof PriceSchema.infer

export const AmountSchema = type({
  'priceAmount?': PriceSchema.describe(
    '[required] The pre-tax or post-tax price depending on the location of the order.',
  ),
  'taxAmount?': PriceSchema.describe('[required] Tax value.'),
})

export type Amount = typeof AmountSchema.infer

export const AttributionSettingsConversionTypeSchema = type({
  'includeInReporting?': type('boolean').describe(
    'Output only. Option indicating if the type should be included in Merchant Center reporting.',
  ),
  'name?': type('string').describe(
    "Output only. Conversion event name, as it'll be reported by the client.",
  ),
}).describe('Message representing a types of conversion events')

export type AttributionSettingsConversionType = typeof AttributionSettingsConversionTypeSchema.infer

export const AttributionSettingsSchema = type({
  'attributionLookbackWindowInDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Required. Lookback windows (in days) used for attribution in this source. Supported values are 7, 30, 60, 90.',
  ),
  'attributionModel?': type(
    "'ATTRIBUTION_MODEL_UNSPECIFIED' | 'CROSS_CHANNEL_LAST_CLICK' | 'ADS_PREFERRED_LAST_CLICK' | 'CROSS_CHANNEL_DATA_DRIVEN' | 'CROSS_CHANNEL_FIRST_CLICK' | 'CROSS_CHANNEL_LINEAR' | 'CROSS_CHANNEL_POSITION_BASED' | 'CROSS_CHANNEL_TIME_DECAY'",
  ).describe('Required. Attribution model.'),
  'conversionType?': type(AttributionSettingsConversionTypeSchema)
    .array()
    .describe(
      'Immutable. Unordered list. List of different conversion types a conversion event can be classified as. A standard "purchase" type will be automatically created if this list is empty at creation time.',
    ),
}).describe(
  'Represents attribution settings for conversion sources receiving pre-attribution data.',
)

export type AttributionSettings = typeof AttributionSettingsSchema.infer

export const DateSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
  ),
}).describe(
  'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
)

export type Date = typeof DateSchema.infer

export const BestSellersSchema = type({
  'categoryId?': type('string').describe(
    "Google product category ID to calculate the ranking for, represented in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436). If a `WHERE` condition on `best_sellers.category_id` is not specified in the query, rankings for all top-level categories are returned.",
  ),
  'countryCode?': type('string').describe(
    'Country where the ranking is calculated. A `WHERE` condition on `best_sellers.country_code` is required in the query.',
  ),
  'previousRank?': type('string').describe('Popularity rank in the previous week or month.'),
  'previousRelativeDemand?': type(
    "'RELATIVE_DEMAND_UNSPECIFIED' | 'VERY_LOW' | 'LOW' | 'MEDIUM' | 'HIGH' | 'VERY_HIGH'",
  ).describe(
    'Estimated demand in relation to the item with the highest popularity rank in the same category and country in the previous week or month.',
  ),
  'rank?': type('string').describe(
    'Popularity on Shopping ads and free listings, in the selected category and country, based on the estimated number of units sold.',
  ),
  'relativeDemand?': type(
    "'RELATIVE_DEMAND_UNSPECIFIED' | 'VERY_LOW' | 'LOW' | 'MEDIUM' | 'HIGH' | 'VERY_HIGH'",
  ).describe(
    'Estimated demand in relation to the item with the highest popularity rank in the same category and country.',
  ),
  'relativeDemandChange?': type(
    "'RELATIVE_DEMAND_CHANGE_TYPE_UNSPECIFIED' | 'SINKER' | 'FLAT' | 'RISER'",
  ).describe('Change in the estimated demand. Whether it rose, sank or remained flat.'),
  'reportDate?': DateSchema.describe(
    'Report date. The value of this field can only be one of the following: * The first day of the week (Monday) for weekly reports. * The first day of the month for monthly reports. If a `WHERE` condition on `best_sellers.report_date` is not specified in the query, the latest available weekly or monthly report is returned.',
  ),
  'reportGranularity?': type("'REPORT_GRANULARITY_UNSPECIFIED' | 'WEEKLY' | 'MONTHLY'").describe(
    'Granularity of the report. The ranking can be done over a week or a month timeframe. A `WHERE` condition on `best_sellers.report_granularity` is required in the query.',
  ),
}).describe(
  'Fields related to the [Best sellers reports](https://support.google.com/merchants/answer/9488679).',
)

export type BestSellers = typeof BestSellersSchema.infer

export const BrandSchema = type({
  'name?': type('string').describe('Name of the brand.'),
}).describe(
  "Brand fields. Values are only set for fields requested explicitly in the request's search query.",
)

export type Brand = typeof BrandSchema.infer

export const BusinessDayConfigSchema = type({
  'businessDays?': type('string[]').describe(
    'Regular business days, such as \'"monday"\'. May not be empty.',
  ),
})

export type BusinessDayConfig = typeof BusinessDayConfigSchema.infer

export const BuyOnGoogleProgramStatusSchema = type({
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
}).describe('Response message for the GetProgramStatus method.')

export type BuyOnGoogleProgramStatus = typeof BuyOnGoogleProgramStatusSchema.infer

export const CaptureOrderRequestSchema = type({}).describe(
  'Request message for the CaptureOrder method.',
)

export type CaptureOrderRequest = typeof CaptureOrderRequestSchema.infer

export const CaptureOrderResponseSchema = type({
  'executionStatus?': type("'EXECUTION_STATUS_UNSPECIFIED' | 'EXECUTED' | 'DUPLICATE'").describe(
    'The status of the execution. Only defined if the request was successful. Acceptable values are: * "duplicate" * "executed"',
  ),
}).describe('Response message for the CaptureOrder method.')

export type CaptureOrderResponse = typeof CaptureOrderResponseSchema.infer

export const CarrierRateSchema = type({
  'carrierName?': type('string').describe(
    'Carrier service, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved through the `getSupportedCarriers` method. Required.',
  ),
  'carrierService?': type('string').describe(
    'Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved through the `getSupportedCarriers` method. Required.',
  ),
  'flatAdjustment?': PriceSchema.describe(
    'Additive shipping rate modifier. Can be negative. For example `{ "value": "1", "currency" : "USD" }` adds $1 to the rate, `{ "value": "-3", "currency" : "USD" }` removes $3 from the rate. Optional.',
  ),
  'name?': type('string').describe(
    'Name of the carrier rate. Must be unique per rate group. Required.',
  ),
  'originPostalCode?': type('string').describe('Shipping origin for this carrier rate. Required.'),
  'percentageAdjustment?': type('string').describe(
    'Multiplicative shipping rate modifier as a number in decimal notation. Can be negative. For example `"5.4"` increases the rate by 5.4%, `"-3"` decreases the rate by 3%. Optional.',
  ),
})

export type CarrierRate = typeof CarrierRateSchema.infer

export const CarriersCarrierSchema = type({
  'country?': type('string').describe(
    'The CLDR country code of the carrier (for example, "US"). Always present.',
  ),
  'eddServices?': type('string[]').describe(
    'A list of services supported for EDD (Estimated Delivery Date) calculation. This is the list of valid values for WarehouseBasedDeliveryTime.carrierService.',
  ),
  'name?': type('string').describe(
    'The name of the carrier (for example, `"UPS"`). Always present.',
  ),
  'services?': type('string[]').describe(
    'A list of supported services (for example, `"ground"`) for that carrier. Contains at least one service. This is the list of valid values for CarrierRate.carrierService.',
  ),
})

export type CarriersCarrier = typeof CarriersCarrierSchema.infer

export const CollectionFeaturedProductSchema = type({
  'offerId?': type('string').describe('The unique identifier for the product item.'),
  'x?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Required. X-coordinate of the product callout on the Shoppable Image.'),
  'y?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Required. Y-coordinate of the product callout on the Shoppable Image.'),
}).describe(
  'The message for FeaturedProduct. [FeaturedProduct](https://support.google.com/merchants/answer/9703736)',
)

export type CollectionFeaturedProduct = typeof CollectionFeaturedProductSchema.infer

export const CollectionSchema = type({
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
}).describe('The collection message.')

export type Collection = typeof CollectionSchema.infer

export const CollectionStatusItemLevelIssueSchema = type({
  'applicableCountries?': type('string[]').describe(
    'Country codes (ISO 3166-1 alpha-2) where issue applies to the offer.',
  ),
  'attributeName?': type('string').describe(
    "The attribute's name, if the issue is caused by a single attribute.",
  ),
  'code?': type('string').describe('The error code of the issue.'),
  'description?': type('string').describe('A short issue description in English.'),
  'destination?': type('string').describe('The destination the issue applies to.'),
  'detail?': type('string').describe('A detailed issue description in English.'),
  'documentation?': type('string').describe(
    'The URL of a web page to help with resolving this issue.',
  ),
  'resolution?': type('string').describe('Whether the issue can be resolved by the merchant.'),
  'servability?': type('string').describe('How this issue affects the serving of the collection.'),
}).describe('Issue associated with the collection.')

export type CollectionStatusItemLevelIssue = typeof CollectionStatusItemLevelIssueSchema.infer

export const CollectionStatusDestinationStatusSchema = type({
  'approvedCountries?': type('string[]').describe(
    'Country codes (ISO 3166-1 alpha-2) where the collection is approved.',
  ),
  'destination?': type('string').describe('The name of the destination'),
  'disapprovedCountries?': type('string[]').describe(
    'Country codes (ISO 3166-1 alpha-2) where the collection is disapproved.',
  ),
  'pendingCountries?': type('string[]').describe(
    'Country codes (ISO 3166-1 alpha-2) where the collection is pending approval.',
  ),
  'status?': type('string').describe(
    'The status for the specified destination in the collections target country.',
  ),
}).describe('Destination status message.')

export type CollectionStatusDestinationStatus = typeof CollectionStatusDestinationStatusSchema.infer

export const CollectionStatusSchema = type({
  'collectionLevelIssuses?': type(CollectionStatusItemLevelIssueSchema)
    .array()
    .describe('A list of all issues associated with the collection.'),
  'creationDate?': type('string').describe(
    'Date on which the collection has been created in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
  ),
  'destinationStatuses?': type(CollectionStatusDestinationStatusSchema)
    .array()
    .describe('The intended destinations for the collection.'),
  'id?': type('string').describe(
    'Required. The ID of the collection for which status is reported.',
  ),
  'lastUpdateDate?': type('string').describe(
    'Date on which the collection has been last updated in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
  ),
}).describe('The collectionstatus message.')

export type CollectionStatus = typeof CollectionStatusSchema.infer

export const GoogleAnalyticsLinkSchema = type({
  'attributionSettings?': AttributionSettingsSchema.describe(
    'Output only. Attribution settings for the linked Google Analytics property.',
  ),
  'propertyId?': type('string').describe(
    'Required. Immutable. ID of the Google Analytics property the merchant is linked to.',
  ),
  'propertyName?': type('string').describe(
    'Output only. Name of the Google Analytics property the merchant is linked to.',
  ),
}).describe(
  '"Google Analytics Link" sources can be used to get conversion data from an existing Google Analytics property into the linked Merchant Center account.',
)

export type GoogleAnalyticsLink = typeof GoogleAnalyticsLinkSchema.infer

export const MerchantCenterDestinationSchema = type({
  'attributionSettings?': AttributionSettingsSchema.describe(
    'Required. Attribution settings being used for the Merchant Center Destination.',
  ),
  'currencyCode?': type('string').describe(
    'Required. Three-letter currency code (ISO 4217). The currency code defines in which currency the conversions sent to this destination will be reported in Merchant Center.',
  ),
  'destinationId?': type('string').describe('Output only. Merchant Center Destination ID.'),
  'displayName?': type('string').describe(
    'Required. Merchant-specified display name for the destination. This is the name that identifies the conversion source within the Merchant Center UI. Limited to 64 characters.',
  ),
}).describe(
  '"Merchant Center Destination" sources can be used to send conversion events from a website using a Google tag directly to a Merchant Center account where the source is created.',
)

export type MerchantCenterDestination = typeof MerchantCenterDestinationSchema.infer

export const ConversionSourceSchema = type({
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
}).describe(
  'Represents a conversion source owned by a Merchant account. A merchant account can have up to 200 conversion sources.',
)

export type ConversionSource = typeof ConversionSourceSchema.infer

export const CssSchema = type({
  'cssDomainId?': type('string').describe('Output only. Immutable. The CSS domain ID.'),
  'cssGroupId?': type('string').describe(
    'Output only. Immutable. The ID of the CSS group this CSS domain is affiliated with. Only populated for CSS group users.',
  ),
  'displayName?': type('string').describe(
    "Output only. Immutable. The CSS domain's display name, used when space is constrained.",
  ),
  'fullName?': type('string').describe("Output only. Immutable. The CSS domain's full name."),
  'homepageUri?': type('string').describe("Output only. Immutable. The CSS domain's homepage."),
  'labelIds?': type('string[]').describe(
    'A list of label IDs that are assigned to this CSS domain by its CSS group. Only populated for CSS group users.',
  ),
}).describe('Information about CSS domain.')

export type Css = typeof CssSchema.infer

export const CustomAttributeSchema = scope({
  CustomAttributeSchema: {
    'groupValues?': [
      'CustomAttributeSchema[]',
      '@',
      'Subattributes within this attribute group. Exactly one of value or groupValues must be provided.',
    ],
    'name?': [
      'string',
      '@',
      'The name of the attribute. Underscores will be replaced by spaces upon insertion.',
    ],
    'value?': ['string', '@', 'The value of the attribute.'],
  },
}).export().CustomAttributeSchema

export type CustomAttribute = typeof CustomAttributeSchema.infer

export const CustomerReturnReasonSchema = type({
  'description?': type('string').describe('Description of the reason.'),
  'reasonCode?': type('string').describe(
    'Code of the return reason. Acceptable values are: - "`betterPriceFound`" - "`changedMind`" - "`damagedOrDefectiveItem`" - "`didNotMatchDescription`" - "`doesNotFit`" - "`expiredItem`" - "`incorrectItemReceived`" - "`noLongerNeeded`" - "`notSpecified`" - "`orderedWrongItem`" - "`other`" - "`qualityNotExpected`" - "`receivedTooLate`" - "`undeliverable`" ',
  ),
})

export type CustomerReturnReason = typeof CustomerReturnReasonSchema.infer

export const CutoffTimeSchema = type({
  'hour?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Hour of the cutoff time until which an order has to be placed to be processed in the same day. Required.',
  ),
  'minute?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Minute of the cutoff time until which an order has to be placed to be processed in the same day. Required.',
  ),
  'timezone?': type('string').describe(
    'Timezone identifier for the cutoff time (for example, "Europe/Zurich"). List of identifiers. Required.',
  ),
})

export type CutoffTime = typeof CutoffTimeSchema.infer

export const DatafeedFetchScheduleSchema = type({
  'dayOfMonth?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The day of the month the feed file should be fetched (1-31).',
  ),
  'fetchUrl?': type('string').describe(
    'The URL where the feed file can be fetched. Google Merchant Center will support automatic scheduled uploads using the HTTP, HTTPS, FTP, or SFTP protocols, so the value will need to be a valid link using one of those four protocols.',
  ),
  'hour?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The hour of the day the feed file should be fetched (0-23).',
  ),
  'minuteOfHour?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The minute of the hour the feed file should be fetched (0-59). Read-only.',
  ),
  'password?': type('string').describe('An optional password for fetch_url.'),
  'paused?': type('boolean').describe('Whether the scheduled fetch is paused or not.'),
  'timeZone?': type('string').describe(
    'Time zone used for schedule. UTC by default. For example, "America/Los_Angeles".',
  ),
  'username?': type('string').describe('An optional user name for fetch_url.'),
  'weekday?': type('string').describe(
    'The day of the week the feed file should be fetched. Acceptable values are: - "`monday`" - "`tuesday`" - "`wednesday`" - "`thursday`" - "`friday`" - "`saturday`" - "`sunday`" ',
  ),
}).describe(
  'The required fields vary based on the frequency of fetching. For a monthly fetch schedule, day_of_month and hour are required. For a weekly fetch schedule, weekday and hour are required. For a daily fetch schedule, only hour is required.',
)

export type DatafeedFetchSchedule = typeof DatafeedFetchScheduleSchema.infer

export const DatafeedFormatSchema = type({
  'columnDelimiter?': type('string').describe(
    'Delimiter for the separation of values in a delimiter-separated values feed. If not specified, the delimiter will be auto-detected. Ignored for non-DSV data feeds. Acceptable values are: - "`pipe`" - "`tab`" - "`tilde`" ',
  ),
  'fileEncoding?': type('string').describe(
    'Character encoding scheme of the data feed. If not specified, the encoding will be auto-detected. Acceptable values are: - "`latin-1`" - "`utf-16be`" - "`utf-16le`" - "`utf-8`" - "`windows-1252`" ',
  ),
  'quotingMode?': type('string').describe(
    'Specifies how double quotes are interpreted. If not specified, the mode will be auto-detected. Ignored for non-DSV data feeds. Acceptable values are: - "`normal character`" - "`value quoting`" ',
  ),
})

export type DatafeedFormat = typeof DatafeedFormatSchema.infer

export const DatafeedTargetSchema = type({
  'country?': type('string').describe(
    'Deprecated. Use `feedLabel` instead. The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
  ),
  'excludedDestinations?': type('string[]').describe(
    'The list of destinations to exclude for this target (corresponds to cleared check boxes in Merchant Center). Products that are excluded from all destinations for more than 7 days are automatically deleted.',
  ),
  'feedLabel?': type('string').describe(
    'Feed label for the DatafeedTarget. Either `country` or `feedLabel` is required. If both `feedLabel` and `country` is specified, the values must match. Must be less than or equal to 20 uppercase letters (A-Z), numbers (0-9), and dashes (-).',
  ),
  'includedDestinations?': type('string[]').describe(
    'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`.',
  ),
  'language?': type('string').describe(
    'The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targets[].country`.',
  ),
  'targetCountries?': type('string[]').describe(
    'The countries where the items may be displayed. Represented as a CLDR territory code. Will be ignored for "product inventory" feeds.',
  ),
})

export type DatafeedTarget = typeof DatafeedTargetSchema.infer

export const DatafeedSchema = type({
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
  'name?': type('string').describe('Required for insert. A descriptive name of the data feed.'),
  'targets?': type(DatafeedTargetSchema)
    .array()
    .describe('The targets this feed should apply to (country, language, destinations).'),
}).describe('Datafeed configuration data.')

export type Datafeed = typeof DatafeedSchema.infer

export const DatafeedStatusExampleSchema = type({
  'itemId?': type('string').describe('The ID of the example item.'),
  'lineNumber?': type('string').describe(
    'Line number in the data feed where the example is found.',
  ),
  'value?': type('string').describe('The problematic value.'),
}).describe('An example occurrence for a particular error.')

export type DatafeedStatusExample = typeof DatafeedStatusExampleSchema.infer

export const DatafeedStatusErrorSchema = type({
  'code?': type('string').describe(
    'The code of the error, for example, "validation/invalid_value".',
  ),
  'count?': type('string').describe('The number of occurrences of the error in the feed.'),
  'examples?': type(DatafeedStatusExampleSchema)
    .array()
    .describe('A list of example occurrences of the error, grouped by product.'),
  'message?': type('string').describe('The error message, for example, "Invalid price".'),
}).describe('An error occurring in the feed, like "invalid price".')

export type DatafeedStatusError = typeof DatafeedStatusErrorSchema.infer

export const DatafeedStatusSchema = type({
  'country?': type('string').describe(
    'The country for which the status is reported, represented as a CLDR territory code.',
  ),
  'datafeedId?': type('string').describe('The ID of the feed for which the status is reported.'),
  'errors?': type(DatafeedStatusErrorSchema)
    .array()
    .describe('The list of errors occurring in the feed.'),
  'feedLabel?': type('string').describe('The feed label status is reported for.'),
  'itemsTotal?': type('string').describe('The number of items in the feed that were processed.'),
  'itemsValid?': type('string').describe('The number of items in the feed that were valid.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedStatus`"',
  ),
  'language?': type('string').describe(
    'The two-letter ISO 639-1 language for which the status is reported.',
  ),
  'lastUploadDate?': type('string').describe('The last date at which the feed was uploaded.'),
  'processingStatus?': type('string').describe(
    'The processing status of the feed. Acceptable values are: - "`"`failure`": The feed could not be processed or all items had errors.`" - "`in progress`": The feed is being processed. - "`none`": The feed has not yet been processed. For example, a feed that has never been uploaded will have this processing status. - "`success`": The feed was processed successfully, though some items might have had errors. ',
  ),
  'warnings?': type(DatafeedStatusErrorSchema)
    .array()
    .describe('The list of errors occurring in the feed.'),
}).describe(
  'The status of a datafeed, that is, the result of the last retrieval of the datafeed computed asynchronously when the feed processing is finished.',
)

export type DatafeedStatus = typeof DatafeedStatusSchema.infer

export const DatafeedsCustomBatchRequestEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'An entry ID, unique within the batch request.',
  ),
  'datafeed?': DatafeedSchema.describe('The data feed to insert.'),
  'datafeedId?': type('string').describe('The ID of the data feed to get, delete or fetch.'),
  'merchantId?': type('string').describe('The ID of the managing account.'),
  'method?': type('string').describe(
    'The method of the batch entry. Acceptable values are: - "`delete`" - "`fetchNow`" - "`get`" - "`insert`" - "`update`" ',
  ),
}).describe('A batch entry encoding a single non-batch datafeeds request.')

export type DatafeedsCustomBatchRequestEntry = typeof DatafeedsCustomBatchRequestEntrySchema.infer

export const DatafeedsCustomBatchRequestSchema = type({
  'entries?': type(DatafeedsCustomBatchRequestEntrySchema)
    .array()
    .describe('The request entries to be processed in the batch.'),
})

export type DatafeedsCustomBatchRequest = typeof DatafeedsCustomBatchRequestSchema.infer

export const DatafeedsCustomBatchResponseEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The ID of the request entry this entry responds to.',
  ),
  'datafeed?': DatafeedSchema.describe(
    'The requested data feed. Defined if and only if the request was successful.',
  ),
  'errors?': ErrorsSchema.describe(
    'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
  ),
}).describe('A batch entry encoding a single non-batch datafeeds response.')

export type DatafeedsCustomBatchResponseEntry = typeof DatafeedsCustomBatchResponseEntrySchema.infer

export const DatafeedsCustomBatchResponseSchema = type({
  'entries?': type(DatafeedsCustomBatchResponseEntrySchema)
    .array()
    .describe('The result of the execution of the batch requests.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedsCustomBatchResponse`".',
  ),
})

export type DatafeedsCustomBatchResponse = typeof DatafeedsCustomBatchResponseSchema.infer

export const DatafeedsFetchNowResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedsFetchNowResponse`".',
  ),
})

export type DatafeedsFetchNowResponse = typeof DatafeedsFetchNowResponseSchema.infer

export const DatafeedsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedsListResponse`".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of datafeeds.',
  ),
  'resources?': type(DatafeedSchema).array(),
})

export type DatafeedsListResponse = typeof DatafeedsListResponseSchema.infer

export const DatafeedstatusesCustomBatchRequestEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'An entry ID, unique within the batch request.',
  ),
  'country?': type('string').describe(
    'Deprecated. Use `feedLabel` instead. The country to get the datafeed status for. If this parameter is provided, then `language` must also be provided. Note that for multi-target datafeeds this parameter is required.',
  ),
  'datafeedId?': type('string').describe('The ID of the data feed to get.'),
  'feedLabel?': type('string').describe(
    'The feed label to get the datafeed status for. If this parameter is provided, then `language` must also be provided. Note that for multi-target datafeeds this parameter is required.',
  ),
  'language?': type('string').describe(
    'The language to get the datafeed status for. If this parameter is provided then `country` must also be provided. Note that for multi-target datafeeds this parameter is required.',
  ),
  'merchantId?': type('string').describe('The ID of the managing account.'),
  'method?': type('string').describe(
    'The method of the batch entry. Acceptable values are: - "`get`" ',
  ),
}).describe('A batch entry encoding a single non-batch datafeedstatuses request.')

export type DatafeedstatusesCustomBatchRequestEntry =
  typeof DatafeedstatusesCustomBatchRequestEntrySchema.infer

export const DatafeedstatusesCustomBatchRequestSchema = type({
  'entries?': type(DatafeedstatusesCustomBatchRequestEntrySchema)
    .array()
    .describe('The request entries to be processed in the batch.'),
})

export type DatafeedstatusesCustomBatchRequest =
  typeof DatafeedstatusesCustomBatchRequestSchema.infer

export const DatafeedstatusesCustomBatchResponseEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The ID of the request entry this entry responds to.',
  ),
  'datafeedStatus?': DatafeedStatusSchema.describe(
    'The requested data feed status. Defined if and only if the request was successful.',
  ),
  'errors?': ErrorsSchema.describe(
    'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
  ),
}).describe('A batch entry encoding a single non-batch datafeedstatuses response.')

export type DatafeedstatusesCustomBatchResponseEntry =
  typeof DatafeedstatusesCustomBatchResponseEntrySchema.infer

export const DatafeedstatusesCustomBatchResponseSchema = type({
  'entries?': type(DatafeedstatusesCustomBatchResponseEntrySchema)
    .array()
    .describe('The result of the execution of the batch requests.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedstatusesCustomBatchResponse`".',
  ),
})

export type DatafeedstatusesCustomBatchResponse =
  typeof DatafeedstatusesCustomBatchResponseSchema.infer

export const DatafeedstatusesListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedstatusesListResponse`".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of datafeed statuses.',
  ),
  'resources?': type(DatafeedStatusSchema).array(),
})

export type DatafeedstatusesListResponse = typeof DatafeedstatusesListResponseSchema.infer

export const TimeZoneSchema = type({
  'id?': type('string').describe('IANA Time Zone Database time zone, e.g. "America/New_York".'),
  'version?': type('string').describe(
    'Optional. IANA Time Zone Database version number, e.g. "2019a".',
  ),
}).describe(
  'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
)

export type TimeZone = typeof TimeZoneSchema.infer

export const DateTimeSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
  ),
  'hours?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
  ),
  'minutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.',
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
  ),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
  ),
  'seconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
  ),
  'timeZone?': TimeZoneSchema.describe('Time zone.'),
  'utcOffset?': type('string').describe(
    'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
  ),
}).describe(
  "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
)

export type DateTime = typeof DateTimeSchema.infer

export const DeliveryAreaPostalCodeRangeSchema = type({
  'firstPostalCode?': type('string').describe(
    'Required. A postal code or a pattern of the form prefix* denoting the inclusive lower bound of the range defining the area. Examples values: `"94108"`, `"9410*"`, `"9*"`.',
  ),
  'lastPostalCode?': type('string').describe(
    'A postal code or a pattern of the form prefix* denoting the inclusive upper bound of the range defining the area (for example [070* - 078*] results in the range [07000 - 07899]). It must have the same length as `firstPostalCode`: if `firstPostalCode` is a postal code then `lastPostalCode` must be a postal code too; if firstPostalCode is a pattern then `lastPostalCode` must be a pattern with the same prefix length. Ignored if not set, then the area is defined as being all the postal codes matching `firstPostalCode`.',
  ),
}).describe(
  'A range of postal codes that defines the delivery area. Only set `firstPostalCode` when specifying a single postal code.',
)

export type DeliveryAreaPostalCodeRange = typeof DeliveryAreaPostalCodeRangeSchema.infer

export const DeliveryAreaSchema = type({
  'countryCode?': type('string').describe(
    'Required. The country that the product can be delivered to. Submit a [unicode CLDR region](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) such as `US` or `CH`.',
  ),
  'postalCodeRange?': DeliveryAreaPostalCodeRangeSchema.describe(
    'A postal code, postal code range or postal code prefix that defines this area. Limited to US and AUS.',
  ),
  'regionCode?': type('string').describe(
    'A state, territory, or prefecture. This is supported for the United States, Australia, and Japan. Provide a subdivision code from the ISO 3166-2 code tables ([US](https://en.wikipedia.org/wiki/ISO_3166-2:US), [AU](https://en.wikipedia.org/wiki/ISO_3166-2:AU), or [JP](https://en.wikipedia.org/wiki/ISO_3166-2:JP)) without country prefix (for example, `"NY"`, `"NSW"`, `"03"`).',
  ),
}).describe(
  'A delivery area for the product. Only one of `countryCode` or `postalCodeRange` must be set.',
)

export type DeliveryArea = typeof DeliveryAreaSchema.infer

export const HolidayCutoffSchema = type({
  'deadlineDate?': type('string').describe(
    'Date of the order deadline, in ISO 8601 format. For example, "2016-11-29" for 29th November 2016. Required.',
  ),
  'deadlineHour?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Hour of the day on the deadline date until which the order has to be placed to qualify for the delivery guarantee. Possible values are: 0 (midnight), 1, ..., 12 (noon), 13, ..., 23. Required.',
  ),
  'deadlineTimezone?': type('string').describe(
    'Timezone identifier for the deadline hour (for example, "Europe/Zurich"). List of identifiers. Required.',
  ),
  'holidayId?': type('string').describe('Unique identifier for the holiday. Required.'),
  'visibleFromDate?': type('string').describe(
    'Date on which the deadline will become visible to consumers in ISO 8601 format. For example, "2016-10-31" for 31st October 2016. Required.',
  ),
})

export type HolidayCutoff = typeof HolidayCutoffSchema.infer

export const TransitTableTransitTimeRowTransitTimeValueSchema = type({
  'maxTransitTimeInDays?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Must be greater than or equal to `minTransitTimeInDays`.',
  ),
  'minTransitTimeInDays?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Transit time range (min-max) in business days. 0 means same day delivery, 1 means next day delivery.',
  ),
})

export type TransitTableTransitTimeRowTransitTimeValue =
  typeof TransitTableTransitTimeRowTransitTimeValueSchema.infer

export const TransitTableTransitTimeRowSchema = type({
  'values?': type(TransitTableTransitTimeRowTransitTimeValueSchema).array(),
})

export type TransitTableTransitTimeRow = typeof TransitTableTransitTimeRowSchema.infer

export const TransitTableSchema = type({
  'postalCodeGroupNames?': type('string[]').describe(
    'A list of postal group names. The last value can be `"all other locations"`. Example: `["zone 1", "zone 2", "all other locations"]`. The referred postal code groups must match the delivery country of the service.',
  ),
  'rows?': type(TransitTableTransitTimeRowSchema).array(),
  'transitTimeLabels?': type('string[]').describe(
    'A list of transit time labels. The last value can be `"all other labels"`. Example: `["food", "electronics", "all other labels"]`.',
  ),
})

export type TransitTable = typeof TransitTableSchema.infer

export const WarehouseBasedDeliveryTimeSchema = type({
  'carrier?': type('string').describe(
    'Required. Carrier, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved through the `listSupportedCarriers` method.',
  ),
  'carrierService?': type('string').describe(
    'Required. Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved through the `listSupportedCarriers` method. The name of the service must be in the eddSupportedServices list.',
  ),
  'originAdministrativeArea?': type('string').describe("Shipping origin's state."),
  'originCity?': type('string').describe("Shipping origin's city."),
  'originCountry?': type('string').describe(
    "Shipping origin's country represented as a [CLDR territory code](https://github.com/unicode-org/cldr/blob/latest/common/main/en.xml).",
  ),
  'originPostalCode?': type('string').describe('Shipping origin.'),
  'originStreetAddress?': type('string').describe("Shipping origin's street address."),
  'warehouseName?': type('string').describe(
    'The name of the warehouse. Warehouse name need to be matched with name. If warehouseName is set, the below fields will be ignored. The warehouse info will be read from warehouse.',
  ),
})

export type WarehouseBasedDeliveryTime = typeof WarehouseBasedDeliveryTimeSchema.infer

export const DeliveryTimeSchema = type({
  'cutoffTime?': CutoffTimeSchema.describe(
    'Business days cutoff time definition. If not configured the cutoff time will be defaulted to 8AM PST.',
  ),
  'handlingBusinessDayConfig?': BusinessDayConfigSchema.describe(
    'The business days during which orders can be handled. If not provided, Monday to Friday business days will be assumed.',
  ),
  'holidayCutoffs?': type(HolidayCutoffSchema)
    .array()
    .describe(
      'Holiday cutoff definitions. If configured, they specify order cutoff times for holiday-specific shipping.',
    ),
  'maxHandlingTimeInDays?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Maximum number of business days spent before an order is shipped. 0 means same day shipped, 1 means next day shipped. Must be greater than or equal to `minHandlingTimeInDays`.',
  ),
  'maxTransitTimeInDays?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Maximum number of business days that are spent in transit. 0 means same day delivery, 1 means next day delivery. Must be greater than or equal to `minTransitTimeInDays`.',
  ),
  'minHandlingTimeInDays?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Minimum number of business days spent before an order is shipped. 0 means same day shipped, 1 means next day shipped.',
  ),
  'minTransitTimeInDays?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Minimum number of business days that are spent in transit. 0 means same day delivery, 1 means next day delivery. Either `{min,max}TransitTimeInDays` or `transitTimeTable` must be set, but not both.',
  ),
  'transitBusinessDayConfig?': BusinessDayConfigSchema.describe(
    'The business days during which orders can be in-transit. If not provided, Monday to Friday business days will be assumed.',
  ),
  'transitTimeTable?': TransitTableSchema.describe(
    'Transit time table, number of business days spent in transit based on row and column dimensions. Either `{min,max}TransitTimeInDays` or `transitTimeTable` can be set, but not both.',
  ),
  'warehouseBasedDeliveryTimes?': type(WarehouseBasedDeliveryTimeSchema)
    .array()
    .describe(
      'Indicates that the delivery time should be calculated per warehouse (shipping origin location) based on the settings of the selected carrier. When set, no other transit time related field in DeliveryTime should be set.',
    ),
})

export type DeliveryTime = typeof DeliveryTimeSchema.infer

export const FreeListingsProgramStatusReviewIneligibilityReasonDetailsSchema = type({
  'cooldownTime?': type('string').describe(
    'This timestamp represents end of cooldown period for review ineligbility reason `IN_COOLDOWN_PERIOD`.',
  ),
}).describe('Additional details for review ineligibility reasons.')

export type FreeListingsProgramStatusReviewIneligibilityReasonDetails =
  typeof FreeListingsProgramStatusReviewIneligibilityReasonDetailsSchema.infer

export const FreeListingsProgramStatusRegionStatusSchema = type({
  'disapprovalDate?': type('string').describe(
    'Date by which eligibilityStatus will go from `WARNING` to `DISAPPROVED`. Only visible when your eligibilityStatus is WARNING. In [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DD`.',
  ),
  'eligibilityStatus?': type(
    "'STATE_UNSPECIFIED' | 'APPROVED' | 'DISAPPROVED' | 'WARNING' | 'UNDER_REVIEW' | 'PENDING_REVIEW' | 'ONBOARDING'",
  ).describe('Eligibility status of the standard free listing program.'),
  'onboardingIssues?': type('string[]').describe(
    'Issues that must be fixed to be eligible for review.',
  ),
  'regionCodes?': type('string[]').describe(
    'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) codes for all the regions with the same `eligibilityStatus` and `reviewEligibility`.',
  ),
  'reviewEligibilityStatus?': type(
    "'REVIEW_ELIGIBILITY_UNSPECIFIED' | 'ELIGIBLE' | 'INELIGIBLE'",
  ).describe(
    'If a program is eligible for review in a specific region. Only visible if `eligibilityStatus` is `DISAPPROVED`.',
  ),
  'reviewIneligibilityReason?': type(
    "'REVIEW_INELIGIBILITY_REASON_UNSPECIFIED' | 'ONBOARDING_ISSUES' | 'NOT_ENOUGH_OFFERS' | 'IN_COOLDOWN_PERIOD' | 'ALREADY_UNDER_REVIEW' | 'NO_REVIEW_REQUIRED' | 'WILL_BE_REVIEWED_AUTOMATICALLY' | 'IS_RETIRED' | 'ALREADY_REVIEWED'",
  ).describe('Review ineligibility reason if account is not eligible for review.'),
  'reviewIneligibilityReasonDescription?': type('string').describe(
    'Reason a program in a specific region isn’t eligible for review. Only visible if `reviewEligibilityStatus` is `INELIGIBLE`.',
  ),
  'reviewIneligibilityReasonDetails?':
    FreeListingsProgramStatusReviewIneligibilityReasonDetailsSchema.describe(
      'Additional information for ineligibility. If `reviewIneligibilityReason` is `IN_COOLDOWN_PERIOD`, a timestamp for the end of the cooldown period is provided.',
    ),
  'reviewIssues?': type('string[]').describe(
    'Issues evaluated in the review process. Fix all issues before requesting a review.',
  ),
}).describe('Status of program and region.')

export type FreeListingsProgramStatusRegionStatus =
  typeof FreeListingsProgramStatusRegionStatusSchema.infer

export const FreeListingsProgramStatusSchema = type({
  'globalState?': type(
    "'PROGRAM_STATE_UNSPECIFIED' | 'NOT_ENABLED' | 'NO_OFFERS_UPLOADED' | 'ENABLED'",
  ).describe('State of the program. `ENABLED` if there are offers for at least one region.'),
  'regionStatuses?': type(FreeListingsProgramStatusRegionStatusSchema)
    .array()
    .describe(
      'Status of the program in each region. Regions with the same status and review eligibility are grouped together in `regionCodes`.',
    ),
}).describe('Response message for GetFreeListingsProgramStatus.')

export type FreeListingsProgramStatus = typeof FreeListingsProgramStatusSchema.infer

export const RecommendationCallToActionSchema = type({
  'intent?': type('string').describe(
    'Output only. Intent of the action. This value describes the intent (for example, `OPEN_CREATE_EMAIL_CAMPAIGN_FLOW`) and can vary from recommendation to recommendation. This value can change over time for the same recommendation. Currently available intent values: - OPEN_CREATE_EMAIL_CAMPAIGN_FLOW: Opens a user journey where they can create a marketing email campaign. (No default URL) - OPEN_CREATE_COLLECTION_TAB: Opens a user journey where they can [create a collection](https://support.google.com/merchants/answer/9703228) for their Merchant account. (No default URL)',
  ),
  'localizedText?': type('string').describe('Output only. Localized text of the CTA. Optional.'),
  'uri?': type('string').describe(
    'Optional. URL of the CTA. This field will only be set for some recommendations where there is a suggested landing URL. Otherwise it will be set to an empty string. We recommend developers to use their own custom landing page according to the description of the intent field above when this uri field is empty.',
  ),
}).describe('Call to action (CTA) that explains how a merchant can implement this recommendation')

export type RecommendationCallToAction = typeof RecommendationCallToActionSchema.infer

export const RecommendationDescriptionSchema = type({
  'text?': type('string').describe('Output only. Text of the description.'),
  'type?': type("'DESCRIPTION_TYPE_UNSPECIFIED' | 'SHORT' | 'LONG'").describe(
    'Output only. Type of the description.',
  ),
}).describe('Google-provided description for the recommendation.')

export type RecommendationDescription = typeof RecommendationDescriptionSchema.infer

export const RecommendationCreativeSchema = type({
  'type?': type("'CREATIVE_TYPE_UNSPECIFIED' | 'VIDEO' | 'PHOTO'").describe(
    'Type of the creative.',
  ),
  'uri?': type('string').describe('URL of the creative.'),
}).describe(
  'Creative is a multimedia attachment to recommendation that can be used on the frontend.',
)

export type RecommendationCreative = typeof RecommendationCreativeSchema.infer

export const RecommendationSchema = type({
  'additionalCallToAction?': type(RecommendationCallToActionSchema)
    .array()
    .describe('Output only. CTAs of this recommendation. Repeated.'),
  'additionalDescriptions?': type(RecommendationDescriptionSchema)
    .array()
    .describe(
      'Output only. List of additional localized descriptions for a recommendation. Localication uses the `languageCode` field in `GenerateRecommendations` requests. Not all description types are guaranteed to be present and we recommend to rely on default description.',
    ),
  'creative?': type(RecommendationCreativeSchema)
    .array()
    .describe('Output only. Any creatives attached to the recommendation. Repeated.'),
  'defaultCallToAction?': RecommendationCallToActionSchema.describe(
    'Optional. Default CTA of the recommendation.',
  ),
  'defaultDescription?': type('string').describe(
    'Optional. Localized recommendation description. The localization the {@link `GenerateRecommendationsRequest.language_code`} field in {@link `GenerateRecommendationsRequest`} requests.',
  ),
  'numericalImpact?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Optional. A numerical score of the impact from the recommendation's description. For example, a recommendation might suggest an upward trend in sales for a certain product. Higher number means larger impact.",
  ),
  'paid?': type('boolean').describe(
    'Optional. Indicates whether a user needs to pay when they complete the user journey suggested by the recommendation.',
  ),
  'recommendationName?': type('string').describe(
    'Optional. Localized recommendation name. The localization uses the {@link `GenerateRecommendationsRequest.language_code`} field in {@link `GenerateRecommendationsRequest`} requests.',
  ),
  'subType?': type('string').describe(
    'Optional. Subtype of the recommendations. Only applicable when multiple recommendations can be generated per type, and is used as an identifier of recommendation under the same recommendation type.',
  ),
  'title?': type('string').describe(
    'Optional. Localized Recommendation Title. Localization uses the {@link `GenerateRecommendationsRequest.language_code`} field in {@link `GenerateRecommendationsRequest`} requests.',
  ),
  'type?': type('string').describe(
    'Output only. Type of the recommendation. List of currently available recommendation types: - OPPORTUNITY_CREATE_NEW_COLLECTION - OPPORTUNITY_CREATE_EMAIL_CAMPAIGN',
  ),
}).describe(
  "Recommendations are suggested ways to improve your merchant account's performance. For example, to engage with a feature, or start using a new Google product.",
)

export type Recommendation = typeof RecommendationSchema.infer

export const GenerateRecommendationsResponseSchema = type({
  'recommendations?': type(RecommendationSchema)
    .array()
    .describe('Recommendations generated for a request.'),
  'responseToken?': type('string').describe(
    "Output only. Response token is a string created for each `GenerateRecommendationsResponse`. This token doesn't expire, and is globally unique. This token must be used when reporting interactions for recommendations.",
  ),
}).describe('Response containing generated recommendations.')

export type GenerateRecommendationsResponse = typeof GenerateRecommendationsResponseSchema.infer

export const GmbAccountsGmbAccountSchema = type({
  'email?': type('string').describe('The email which identifies the Business Profile.'),
  'listingCount?': type('string').describe('Number of listings under this account.'),
  'name?': type('string').describe('The name of the Business Profile.'),
  'type?': type('string').describe('The type of the Business Profile (User or Business).'),
})

export type GmbAccountsGmbAccount = typeof GmbAccountsGmbAccountSchema.infer

export const GmbAccountsSchema = type({
  'accountId?': type('string').describe('The ID of the Merchant Center account.'),
  'gmbAccounts?': type(GmbAccountsGmbAccountSchema)
    .array()
    .describe('A list of Business Profiles which are available to the merchant.'),
})

export type GmbAccounts = typeof GmbAccountsSchema.infer

export const LocationIdSetSchema = type({
  'locationIds?': type('string[]').describe(
    'A non-empty list of location IDs. They must all be of the same location type (for example, state).',
  ),
})

export type LocationIdSet = typeof LocationIdSetSchema.infer

export const WeightSchema = type({
  'unit?': type('string').describe(
    'Required. The weight unit. Acceptable values are: - "`kg`" - "`lb`" ',
  ),
  'value?': type('string').describe(
    'Required. The weight represented as a number. The weight can have a maximum precision of four decimal places.',
  ),
})

export type Weight = typeof WeightSchema.infer

export const HeadersSchema = type({
  'locations?': type(LocationIdSetSchema)
    .array()
    .describe(
      'A list of location ID sets. Must be non-empty. Can only be set if all other fields are not set.',
    ),
  'numberOfItems?': type('string[]').describe(
    'A list of inclusive number of items upper bounds. The last value can be `"infinity"`. For example `["10", "50", "infinity"]` represents the headers "<= 10 items", "<= 50 items", and "> 50 items". Must be non-empty. Can only be set if all other fields are not set.',
  ),
  'postalCodeGroupNames?': type('string[]').describe(
    'A list of postal group names. The last value can be `"all other locations"`. Example: `["zone 1", "zone 2", "all other locations"]`. The referred postal code groups must match the delivery country of the service. Must be non-empty. Can only be set if all other fields are not set.',
  ),
  'prices?': type(PriceSchema)
    .array()
    .describe(
      'A list of inclusive order price upper bounds. The last price\'s value can be `"infinity"`. For example `[{"value": "10", "currency": "USD"}, {"value": "500", "currency": "USD"}, {"value": "infinity", "currency": "USD"}]` represents the headers "<= $10", "<= $500", and "> $500". All prices within a service must have the same currency. Must be non-empty. Can only be set if all other fields are not set.',
    ),
  'weights?': type(WeightSchema)
    .array()
    .describe(
      'A list of inclusive order weight upper bounds. The last weight\'s value can be `"infinity"`. For example `[{"value": "10", "unit": "kg"}, {"value": "50", "unit": "kg"}, {"value": "infinity", "unit": "kg"}]` represents the headers "<= 10kg", "<= 50kg", and "> 50kg". All weights within a service must have the same unit. Must be non-empty. Can only be set if all other fields are not set.',
    ),
}).describe(
  'A non-empty list of row or column headers for a table. Exactly one of `prices`, `weights`, `numItems`, `postalCodeGroupNames`, or `location` must be set.',
)

export type Headers = typeof HeadersSchema.infer

export const HolidaysHolidaySchema = type({
  'countryCode?': type('string').describe(
    'The CLDR territory code of the country in which the holiday is available. For example, "US", "DE", "GB". A holiday cutoff can only be configured in a shipping settings service with matching delivery country. Always present.',
  ),
  'date?': type('string').describe(
    'Date of the holiday, in ISO 8601 format. For example, "2016-12-25" for Christmas 2016. Always present.',
  ),
  'deliveryGuaranteeDate?': type('string').describe(
    'Date on which the order has to arrive at the customer\'s, in ISO 8601 format. For example, "2016-12-24" for 24th December 2016. Always present.',
  ),
  'deliveryGuaranteeHour?': type('string').describe(
    "Hour of the day in the delivery location's timezone on the guaranteed delivery date by which the order has to arrive at the customer's. Possible values are: 0 (midnight), 1, ..., 12 (noon), 13, ..., 23. Always present.",
  ),
  'id?': type('string').describe(
    'Unique identifier for the holiday to be used when configuring holiday cutoffs. Always present.',
  ),
  'type?': type('string').describe(
    'The holiday type. Always present. Acceptable values are: - "`Christmas`" - "`Easter`" - "`Father\'s Day`" - "`Halloween`" - "`Independence Day (USA)`" - "`Mother\'s Day`" - "`Thanksgiving`" - "`Valentine\'s Day`" ',
  ),
})

export type HolidaysHoliday = typeof HolidaysHolidaySchema.infer

export const InapplicabilityDetailsSchema = type({
  'inapplicableCount?': type('string').describe('Count of this inapplicable reason code.'),
  'inapplicableReason?': type(
    "'INAPPLICABLE_REASON_UNSPECIFIED' | 'CANNOT_BEAT_BUYBOX_WINNER' | 'ALREADY_WINNING_BUYBOX' | 'TRIUMPHED_OVER_BY_SAME_TYPE_RULE' | 'TRIUMPHED_OVER_BY_OTHER_RULE_ON_OFFER' | 'RESTRICTIONS_NOT_MET' | 'UNCATEGORIZED' | 'INVALID_AUTO_PRICE_MIN' | 'INVALID_FLOOR_CONFIG'",
  ).describe('Reason code this rule was not applicable.'),
}).describe('Map of inapplicability details.')

export type InapplicabilityDetails = typeof InapplicabilityDetailsSchema.infer

export const InstallmentSchema = type({
  'amount?': PriceSchema.describe('The amount the buyer has to pay per month.'),
  'months?': type('string').describe('The number of installments the buyer has to pay.'),
})

export type Installment = typeof InstallmentSchema.infer

export const InvoiceSummaryAdditionalChargeSummarySchema = type({
  'totalAmount?': AmountSchema.describe('[required] Total additional charge for this type.'),
  'type?': type('string').describe(
    '[required] Type of the additional charge. Acceptable values are: - "`shipping`" ',
  ),
})

export type InvoiceSummaryAdditionalChargeSummary =
  typeof InvoiceSummaryAdditionalChargeSummarySchema.infer

export const InvoiceSummarySchema = type({
  'additionalChargeSummaries?': type(InvoiceSummaryAdditionalChargeSummarySchema)
    .array()
    .describe('Summary of the total amounts of the additional charges.'),
  'productTotal?': AmountSchema.describe('[required] Total price for the product.'),
})

export type InvoiceSummary = typeof InvoiceSummarySchema.infer

export const LabelIdsSchema = type({
  'labelIds?': type('string[]').describe('The list of label IDs.'),
}).describe('The IDs of labels that should be assigned to the CSS domain.')

export type LabelIds = typeof LabelIdsSchema.infer

export const LiaAboutPageSettingsSchema = type({
  'status?': type('string').describe(
    'The status of the verification process for the About page. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
  ),
  'url?': type('string').describe('The URL for the About page.'),
})

export type LiaAboutPageSettings = typeof LiaAboutPageSettingsSchema.infer

export const LiaInventorySettingsSchema = type({
  'inventoryVerificationContactEmail?': type('string').describe(
    'The email of the contact for the inventory verification process.',
  ),
  'inventoryVerificationContactName?': type('string').describe(
    'The name of the contact for the inventory verification process.',
  ),
  'inventoryVerificationContactStatus?': type('string').describe(
    'The status of the verification contact. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
  ),
  'status?': type('string').describe(
    'The status of the inventory verification process. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
  ),
})

export type LiaInventorySettings = typeof LiaInventorySettingsSchema.infer

export const LiaOnDisplayToOrderSettingsSchema = type({
  'shippingCostPolicyUrl?': type('string').describe('Shipping cost and policy URL.'),
  'status?': type('string').describe(
    'The status of the ?On display to order? feature. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
  ),
})

export type LiaOnDisplayToOrderSettings = typeof LiaOnDisplayToOrderSettingsSchema.infer

export const LiaPosDataProviderSchema = type({
  'posDataProviderId?': type('string').describe('The ID of the POS data provider.'),
  'posExternalAccountId?': type('string').describe(
    'The account ID by which this merchant is known to the POS data provider.',
  ),
})

export type LiaPosDataProvider = typeof LiaPosDataProviderSchema.infer

export const LiaCountrySettingsSchema = type({
  'about?': LiaAboutPageSettingsSchema.describe('The settings for the About page.'),
  'country?': type('string').describe('Required. CLDR country code (for example, "US").'),
  'hostedLocalStorefrontActive?': type('boolean').describe(
    'The status of the "Merchant hosted local storefront" feature.',
  ),
  'inventory?': LiaInventorySettingsSchema.describe('LIA inventory verification settings.'),
  'onDisplayToOrder?': LiaOnDisplayToOrderSettingsSchema.describe(
    'LIA "On Display To Order" settings.',
  ),
  'posDataProvider?': LiaPosDataProviderSchema.describe(
    'The POS data provider linked with this country.',
  ),
  'storePickupActive?': type('boolean').describe('The status of the "Store pickup" feature.'),
})

export type LiaCountrySettings = typeof LiaCountrySettingsSchema.infer

export const LiaSettingsSchema = type({
  'accountId?': type('string').describe(
    'The ID of the account to which these LIA settings belong. Ignored upon update, always present in get request responses.',
  ),
  'countrySettings?': type(LiaCountrySettingsSchema)
    .array()
    .describe('The LIA settings for each country.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#liaSettings`"',
  ),
}).describe(
  'Local Inventory ads (LIA) settings. All methods except listposdataproviders require the admin role.',
)

export type LiaSettings = typeof LiaSettingsSchema.infer

export const LiasettingsCustomBatchRequestEntrySchema = type({
  'accountId?': type('string').describe(
    'The ID of the account for which to get/update account LIA settings.',
  ),
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'An entry ID, unique within the batch request.',
  ),
  'contactEmail?': type('string').describe(
    'Inventory validation contact email. Required only for SetInventoryValidationContact.',
  ),
  'contactName?': type('string').describe(
    'Inventory validation contact name. Required only for SetInventoryValidationContact.',
  ),
  'country?': type('string').describe(
    'The country code. Required only for RequestInventoryVerification.',
  ),
  'gmbEmail?': type('string').describe('The Business Profile. Required only for RequestGmbAccess.'),
  'liaSettings?': LiaSettingsSchema.describe(
    'The account Lia settings to update. Only defined if the method is `update`.',
  ),
  'merchantId?': type('string').describe('The ID of the managing account.'),
  'method?': type('string').describe(
    'The method of the batch entry. Acceptable values are: - "`get`" - "`getAccessibleGmbAccounts`" - "`requestGmbAccess`" - "`requestInventoryVerification`" - "`setInventoryVerificationContact`" - "`update`" ',
  ),
  'posDataProviderId?': type('string').describe(
    'The ID of POS data provider. Required only for SetPosProvider.',
  ),
  'posExternalAccountId?': type('string').describe(
    'The account ID by which this merchant is known to the POS provider.',
  ),
})

export type LiasettingsCustomBatchRequestEntry =
  typeof LiasettingsCustomBatchRequestEntrySchema.infer

export const LiasettingsCustomBatchRequestSchema = type({
  'entries?': type(LiasettingsCustomBatchRequestEntrySchema)
    .array()
    .describe('The request entries to be processed in the batch.'),
})

export type LiasettingsCustomBatchRequest = typeof LiasettingsCustomBatchRequestSchema.infer

export const PosDataProvidersPosDataProviderSchema = type({
  'displayName?': type('string').describe('The display name of Pos data Provider.'),
  'fullName?': type('string').describe('The full name of this POS data Provider.'),
  'providerId?': type('string').describe('The ID of the account.'),
})

export type PosDataProvidersPosDataProvider = typeof PosDataProvidersPosDataProviderSchema.infer

export const PosDataProvidersSchema = type({
  'country?': type('string').describe('Country code.'),
  'posDataProviders?': type(PosDataProvidersPosDataProviderSchema)
    .array()
    .describe('A list of POS data providers.'),
})

export type PosDataProviders = typeof PosDataProvidersSchema.infer

export const LiasettingsCustomBatchResponseEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The ID of the request entry to which this entry responds.',
  ),
  'errors?': ErrorsSchema.describe('A list of errors defined if, and only if, the request failed.'),
  'gmbAccounts?': GmbAccountsSchema.describe('The list of accessible Business Profiles.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsCustomBatchResponseEntry`"',
  ),
  'liaSettings?': LiaSettingsSchema.describe('The retrieved or updated Lia settings.'),
  'posDataProviders?': type(PosDataProvidersSchema)
    .array()
    .describe('The list of POS data providers.'),
})

export type LiasettingsCustomBatchResponseEntry =
  typeof LiasettingsCustomBatchResponseEntrySchema.infer

export const LiasettingsCustomBatchResponseSchema = type({
  'entries?': type(LiasettingsCustomBatchResponseEntrySchema)
    .array()
    .describe('The result of the execution of the batch requests.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsCustomBatchResponse`".',
  ),
})

export type LiasettingsCustomBatchResponse = typeof LiasettingsCustomBatchResponseSchema.infer

export const LiasettingsGetAccessibleGmbAccountsResponseSchema = type({
  'accountId?': type('string').describe('The ID of the Merchant Center account.'),
  'gmbAccounts?': type(GmbAccountsGmbAccountSchema)
    .array()
    .describe('A list of Business Profiles which are available to the merchant.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsGetAccessibleGmbAccountsResponse`".',
  ),
})

export type LiasettingsGetAccessibleGmbAccountsResponse =
  typeof LiasettingsGetAccessibleGmbAccountsResponseSchema.infer

export const LiasettingsListPosDataProvidersResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsListPosDataProvidersResponse`".',
  ),
  'posDataProviders?': type(PosDataProvidersSchema)
    .array()
    .describe('The list of POS data providers for each eligible country'),
})

export type LiasettingsListPosDataProvidersResponse =
  typeof LiasettingsListPosDataProvidersResponseSchema.infer

export const LiasettingsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsListResponse`".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of LIA settings.',
  ),
  'resources?': type(LiaSettingsSchema).array(),
})

export type LiasettingsListResponse = typeof LiasettingsListResponseSchema.infer

export const LiasettingsRequestGmbAccessResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsRequestGmbAccessResponse`".',
  ),
})

export type LiasettingsRequestGmbAccessResponse =
  typeof LiasettingsRequestGmbAccessResponseSchema.infer

export const LiasettingsRequestInventoryVerificationResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsRequestInventoryVerificationResponse`".',
  ),
})

export type LiasettingsRequestInventoryVerificationResponse =
  typeof LiasettingsRequestInventoryVerificationResponseSchema.infer

export const LiasettingsSetInventoryVerificationContactResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsSetInventoryVerificationContactResponse`".',
  ),
})

export type LiasettingsSetInventoryVerificationContactResponse =
  typeof LiasettingsSetInventoryVerificationContactResponseSchema.infer

export const LiasettingsSetPosDataProviderResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsSetPosDataProviderResponse`".',
  ),
})

export type LiasettingsSetPosDataProviderResponse =
  typeof LiasettingsSetPosDataProviderResponseSchema.infer

export const ListAccountLabelsResponseSchema = type({
  'accountLabels?': type(AccountLabelSchema)
    .array()
    .describe('The labels from the specified account.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response message for the `ListAccountLabels` method.')

export type ListAccountLabelsResponse = typeof ListAccountLabelsResponseSchema.infer

export const ListAccountReturnCarrierResponseSchema = type({
  'accountReturnCarriers?': type(AccountReturnCarrierSchema)
    .array()
    .describe('List of all available account return carriers for the merchant.'),
}).describe('Response for listing account return carriers.')

export type ListAccountReturnCarrierResponse = typeof ListAccountReturnCarrierResponseSchema.infer

export const ListCollectionStatusesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'resources?': type(CollectionStatusSchema).array().describe('The collectionstatuses listed.'),
}).describe('Response message for the ListCollectionStatuses method.')

export type ListCollectionStatusesResponse = typeof ListCollectionStatusesResponseSchema.infer

export const ListCollectionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'resources?': type(CollectionSchema).array().describe('The collections listed.'),
}).describe('Response message for the ListCollections method.')

export type ListCollectionsResponse = typeof ListCollectionsResponseSchema.infer

export const ListConversionSourcesResponseSchema = type({
  'conversionSources?': type(ConversionSourceSchema)
    .array()
    .describe('List of conversion sources.'),
  'nextPageToken?': type('string').describe('Token to be used to fetch the next results page.'),
}).describe('Response message for the ListConversionSources method.')

export type ListConversionSourcesResponse = typeof ListConversionSourcesResponseSchema.infer

export const ListCssesResponseSchema = type({
  'csses?': type(CssSchema)
    .array()
    .describe('The CSS domains affiliated with the specified CSS group.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('The response message for the `ListCsses` method')

export type ListCssesResponse = typeof ListCssesResponseSchema.infer

export const MethodQuotaSchema = type({
  'method?': type('string').describe(
    'The method name, for example `products.list`. Method name does not contain version because quota can be shared between different API versions of the same method.',
  ),
  'quotaLimit?': type('string').describe(
    'The current quota limit per day, meaning the maximum number of calls for the method.',
  ),
  'quotaUsage?': type('string').describe(
    'The current quota usage, meaning the number of calls already made to the method.',
  ),
}).describe(
  'The quota information per method in the Content API. Includes only methods with current usage greater than zero for your account.',
)

export type MethodQuota = typeof MethodQuotaSchema.infer

export const ListMethodQuotasResponseSchema = type({
  'methodQuotas?': type(MethodQuotaSchema)
    .array()
    .describe('The current quota usage and limits per each method.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response message for the ListMethodQuotas method.')

export type ListMethodQuotasResponse = typeof ListMethodQuotasResponseSchema.infer

export const RegionGeoTargetAreaSchema = type({
  'geotargetCriteriaIds?': type('string[]').describe(
    'Required. A non-empty list of [location IDs](https://developers.google.com/adwords/api/docs/appendix/geotargeting). They must all be of the same location type (e.g., state).',
  ),
}).describe('A list of geotargets that defines the region area.')

export type RegionGeoTargetArea = typeof RegionGeoTargetAreaSchema.infer

export const RegionPostalCodeAreaPostalCodeRangeSchema = type({
  'begin?': type('string').describe(
    'Required. A postal code or a pattern of the form prefix* denoting the inclusive lower bound of the range defining the area. Examples values: "94108", "9410*", "9*".',
  ),
  'end?': type('string').describe(
    'Optional. A postal code or a pattern of the form prefix* denoting the inclusive upper bound of the range defining the area. It must have the same length as postalCodeRangeBegin: if postalCodeRangeBegin is a postal code then postalCodeRangeEnd must be a postal code too; if postalCodeRangeBegin is a pattern then postalCodeRangeEnd must be a pattern with the same prefix length. Optional: if not set, then the area is defined as being all the postal codes matching postalCodeRangeBegin.',
  ),
}).describe('A range of postal codes that defines the region area.')

export type RegionPostalCodeAreaPostalCodeRange =
  typeof RegionPostalCodeAreaPostalCodeRangeSchema.infer

export const RegionPostalCodeAreaSchema = type({
  'postalCodes?': type(RegionPostalCodeAreaPostalCodeRangeSchema)
    .array()
    .describe('Required. A range of postal codes.'),
  'regionCode?': type('string').describe(
    'Required. CLDR territory code or the country the postal code group applies to.',
  ),
}).describe(
  "A list of postal codes that defines the region area. Note: All regions defined using postal codes are accessible via the account's `ShippingSettings.postalCodeGroups` resource.",
)

export type RegionPostalCodeArea = typeof RegionPostalCodeAreaSchema.infer

export const RegionSchema = type({
  'displayName?': type('string').describe('The display name of the region.'),
  'geotargetArea?': RegionGeoTargetAreaSchema.describe(
    'A list of geotargets that defines the region area.',
  ),
  'merchantId?': type('string').describe('Output only. Immutable. Merchant that owns the region.'),
  'postalCodeArea?': RegionPostalCodeAreaSchema.describe(
    'A list of postal codes that defines the region area.',
  ),
  'regionId?': type('string').describe(
    'Output only. Immutable. The ID uniquely identifying each region.',
  ),
  'regionalInventoryEligible?': type('boolean').describe(
    'Output only. Indicates if the region is eligible to use in the Regional Inventory configuration.',
  ),
  'shippingEligible?': type('boolean').describe(
    'Output only. Indicates if the region is eligible to use in the Shipping Services configuration.',
  ),
}).describe(
  'Represents a geographic region that you can use as a target with both the `RegionalInventory` and `ShippingSettings` services. You can define regions as collections of either postal codes or, in some countries, using predefined geotargets.',
)

export type Region = typeof RegionSchema.infer

export const ListRegionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'regions?': type(RegionSchema).array().describe('The regions from the specified merchant.'),
}).describe('Response message for the `ListRegions` method.')

export type ListRegionsResponse = typeof ListRegionsResponseSchema.infer

export const RepricingProductReportBuyboxWinningProductStatsSchema = type({
  'buyboxWinsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of times this product won the buybox with these rules during this time period.',
  ),
}).describe('Stats specific to buybox winning rules for product report.')

export type RepricingProductReportBuyboxWinningProductStats =
  typeof RepricingProductReportBuyboxWinningProductStatsSchema.infer

export const PriceAmountSchema = type({
  'currency?': type('string').describe('The currency of the price.'),
  'value?': type('string').describe('The price represented as a number.'),
}).describe('The price represented as a number and currency.')

export type PriceAmount = typeof PriceAmountSchema.infer

export const RepricingProductReportSchema = type({
  'applicationCount?': type('string').describe(
    'Total count of Repricer applications. This value captures how many times the rule of this type was applied to this product during this reporting period.',
  ),
  'buyboxWinningProductStats?': RepricingProductReportBuyboxWinningProductStatsSchema.describe(
    'Stats specific to buybox winning rules for product report (deprecated).',
  ),
  'date?': DateSchema.describe(
    "Date of the stats in this report. The report starts and ends according to the merchant's timezone.",
  ),
  'highWatermark?': PriceAmountSchema.describe(
    'Maximum displayed price after repriced during this reporting period.',
  ),
  'inapplicabilityDetails?': type(InapplicabilityDetailsSchema)
    .array()
    .describe(
      'List of all reasons the rule did not apply to the product during the specified reporting period.',
    ),
  'lowWatermark?': PriceAmountSchema.describe(
    'Minimum displayed price after repriced during this reporting period.',
  ),
  'orderItemCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total unit count of impacted products ordered while the rule was active on the date of the report. This count includes all orders that were started while the rule was active, even if the rule was no longer active when the order was completed.',
  ),
  'ruleIds?': type('string[]').describe('Ids of the Repricing rule for this report.'),
  'totalGmv?': PriceAmountSchema.describe(
    'Total GMV generated by impacted products while the rule was active on the date of the report. This value includes all orders that were started while the rule was active, even if the rule was no longer active when the order was completed.',
  ),
  'type?': type(
    "'REPRICING_RULE_TYPE_UNSPECIFIED' | 'TYPE_STATS_BASED' | 'TYPE_COGS_BASED' | 'TYPE_SALES_VOLUME_BASED' | 'TYPE_COMPETITIVE_PRICE'",
  ).describe('Type of the rule.'),
}).describe(
  'Resource that represents a daily Repricing product report. Each report contains stats for a single type of Repricing rule for a single product on a given day. If there are multiple rules of the same type for the product on that day, the report lists all the rules by rule ids, combines the stats, and paginates the results by date. To retrieve the stats of a particular rule, provide the rule_id in the request.',
)

export type RepricingProductReport = typeof RepricingProductReportSchema.infer

export const ListRepricingProductReportsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token for retrieving the next page. Its absence means there is no subsequent page.',
  ),
  'repricingProductReports?': type(RepricingProductReportSchema)
    .array()
    .describe('Periodic reports for the given Repricing product.'),
}).describe('Response message for the ListRepricingProductReports method.')

export type ListRepricingProductReportsResponse =
  typeof ListRepricingProductReportsResponseSchema.infer

export const RepricingRuleReportBuyboxWinningRuleStatsSchema = type({
  'buyboxWonProductCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Number of unique products that won the buybox with this rule during this period of time.',
  ),
}).describe('Stats specific to buybox winning rules for rule report.')

export type RepricingRuleReportBuyboxWinningRuleStats =
  typeof RepricingRuleReportBuyboxWinningRuleStatsSchema.infer

export const RepricingRuleReportSchema = type({
  'buyboxWinningRuleStats?': RepricingRuleReportBuyboxWinningRuleStatsSchema.describe(
    'Stats specific to buybox winning rules for rule report (deprecated).',
  ),
  'date?': DateSchema.describe(
    "Date of the stats in this report. The report starts and ends according to the merchant's timezone.",
  ),
  'impactedProducts?': type('string[]').describe(
    'List of product ids that are impacted by this rule during this reporting period. Out of stock products and products not searched for by customers are examples of non-impacted products.',
  ),
  'inapplicabilityDetails?': type(InapplicabilityDetailsSchema)
    .array()
    .describe(
      'List of all reasons the rule did not apply to the inapplicable products during the specified reporting period.',
    ),
  'inapplicableProducts?': type('string[]').describe(
    'List of product ids that are inapplicable to this rule during this reporting period. To get the inapplicable reason for a specific product, see RepricingProductReport.',
  ),
  'orderItemCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total unit count of impacted products ordered while the rule was active on the date of the report. This count includes all orders that were started while the rule was active, even if the rule was no longer active when the order was completed.',
  ),
  'ruleId?': type('string').describe('Id of the Repricing rule for this report.'),
  'totalGmv?': PriceAmountSchema.describe(
    'Total GMV generated by impacted products while the rule was active on the date of the report. This value includes all orders that were started while the rule was active, even if the rule was no longer active when the order was completed.',
  ),
  'type?': type(
    "'REPRICING_RULE_TYPE_UNSPECIFIED' | 'TYPE_STATS_BASED' | 'TYPE_COGS_BASED' | 'TYPE_SALES_VOLUME_BASED' | 'TYPE_COMPETITIVE_PRICE'",
  ).describe('Type of the rule.'),
}).describe('Resource that represents a daily Repricing rule report. Next ID: 11')

export type RepricingRuleReport = typeof RepricingRuleReportSchema.infer

export const ListRepricingRuleReportsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token for retrieving the next page. Its absence means there is no subsequent page.',
  ),
  'repricingRuleReports?': type(RepricingRuleReportSchema)
    .array()
    .describe('Daily reports for the given Repricing rule.'),
}).describe('Response message for the ListRepricingRuleReports method.')

export type ListRepricingRuleReportsResponse = typeof ListRepricingRuleReportsResponseSchema.infer

export const RepricingRuleCostOfGoodsSaleRuleSchema = type({
  'percentageDelta?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The percent change against the COGS. Ex: 20 would mean to set the adjusted price 1.2X of the COGS data.',
  ),
  'priceDelta?': type('string').describe(
    'The price delta against the COGS. E.g. 2 means $2 more of the COGS.',
  ),
}).describe('A repricing rule that changes the sale price based on cost of goods sale.')

export type RepricingRuleCostOfGoodsSaleRule = typeof RepricingRuleCostOfGoodsSaleRuleSchema.infer

export const RepricingRuleEffectiveTimeFixedTimePeriodSchema = type({
  'endTime?': type('string').describe(
    'The end time (exclusive) of the period. It can only be hour granularity.',
  ),
  'startTime?': type('string').describe(
    'The start time (inclusive) of the period. It can only be hour granularity.',
  ),
}).describe('Definition of a fixed time period.')

export type RepricingRuleEffectiveTimeFixedTimePeriod =
  typeof RepricingRuleEffectiveTimeFixedTimePeriodSchema.infer

export const RepricingRuleEffectiveTimeSchema = type({
  'fixedTimePeriods?': type(RepricingRuleEffectiveTimeFixedTimePeriodSchema)
    .array()
    .describe(
      'A list of fixed time periods combined with OR. The maximum number of entries is limited to 5.',
    ),
})

export type RepricingRuleEffectiveTime = typeof RepricingRuleEffectiveTimeSchema.infer

export const RepricingRuleEligibleOfferMatcherStringMatcherSchema = type({
  'strAttributes?': type('string[]').describe(
    'String attributes, as long as such attribute of an offer is one of the string attribute values, the offer is considered as passing the matcher. The string matcher checks an offer for inclusivity in the string attributes, not equality. Only literal string matching is supported, no regex.',
  ),
}).describe('Matcher by string attributes.')

export type RepricingRuleEligibleOfferMatcherStringMatcher =
  typeof RepricingRuleEligibleOfferMatcherStringMatcherSchema.infer

export const RepricingRuleEligibleOfferMatcherSchema = type({
  'brandMatcher?':
    RepricingRuleEligibleOfferMatcherStringMatcherSchema.describe('Filter by the brand.'),
  'itemGroupIdMatcher?': RepricingRuleEligibleOfferMatcherStringMatcherSchema.describe(
    'Filter by the item group id.',
  ),
  'matcherOption?': type(
    "'MATCHER_OPTION_UNSPECIFIED' | 'MATCHER_OPTION_CUSTOM_FILTER' | 'MATCHER_OPTION_USE_FEED_ATTRIBUTE' | 'MATCHER_OPTION_ALL_PRODUCTS'",
  ).describe(
    'Determines whether to use the custom matchers or the product feed attribute "repricing_rule_id" to specify offer-rule mapping.',
  ),
  'offerIdMatcher?':
    RepricingRuleEligibleOfferMatcherStringMatcherSchema.describe('Filter by the offer id.'),
  'skipWhenOnPromotion?': type('boolean').describe(
    "When true, the rule won't be applied to offers with active promotions.",
  ),
}).describe(
  'Matcher that specifies eligible offers. When the USE_FEED_ATTRIBUTE option is selected, only the repricing_rule_id attribute on the product feed is used to specify offer-rule mapping. When the CUSTOM_FILTER option is selected, only the *_matcher fields are used to filter the offers for offer-rule mapping. If the CUSTOM_FILTER option is selected, an offer needs to satisfy each custom filter matcher to be eligible for a rule. Size limit: the sum of the number of entries in all the matchers should not exceed 20. For example, there can be 15 product ids and 5 brands, but not 10 product ids and 11 brands.',
)

export type RepricingRuleEligibleOfferMatcher = typeof RepricingRuleEligibleOfferMatcherSchema.infer

export const RepricingRuleRestrictionBoundarySchema = type({
  'percentageDelta?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The percentage delta relative to the offer selling price. This field is signed. It must be negative in floor. When it is used in floor, it should be > -100. For example, if an offer is selling at $10 and this field is -30 in floor, the repricing rule only applies if the calculated new price is >= $7.',
  ),
  'priceDelta?': type('string').describe(
    'The price micros relative to the offer selling price. This field is signed. It must be negative in floor. For example, if an offer is selling at $10 and this field is -$2 in floor, the repricing rule only applies if the calculated new price is >= $8.',
  ),
}).describe('Definition of a boundary.')

export type RepricingRuleRestrictionBoundary = typeof RepricingRuleRestrictionBoundarySchema.infer

export const RepricingRuleRestrictionSchema = type({
  'floor?': RepricingRuleRestrictionBoundarySchema.describe(
    'The inclusive floor lower bound. The repricing rule only applies when new price >= floor.',
  ),
  'useAutoPricingMinPrice?': type('boolean').describe(
    'If true, use the AUTO_PRICING_MIN_PRICE offer attribute as the lower bound of the rule. If use_auto_pricing_min_price is true, then only offers with `AUTO_PRICING_MIN_PRICE` existing on the offer will get Repricer treatment, even if a floor value is set on the rule. Also, if use_auto_pricing_min_price is true, the floor restriction will be ignored.',
  ),
}).describe(
  'Definition of a rule restriction. At least one of the following needs to be true: (1) use_auto_pricing_min_price is true (2) floor.price_delta exists (3) floor.percentage_delta exists If floor.price_delta and floor.percentage_delta are both set on a rule, the highest value will be chosen by the Repricer. In other words, for a product with a price of $50, if the `floor.percentage_delta` is "-10" and the floor.price_delta is "-12", the offer price will only be lowered $5 (10% lower than the original offer price).',
)

export type RepricingRuleRestriction = typeof RepricingRuleRestrictionSchema.infer

export const RepricingRuleStatsBasedRuleSchema = type({
  'percentageDelta?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The percent change against the price target. Valid from 0 to 100 inclusively.',
  ),
  'priceDelta?': type('string').describe(
    'The price delta against the above price target. A positive value means the price should be adjusted to be above statistical measure, and a negative value means below. Currency code must not be included.',
  ),
}).describe('Definition of stats based rule.')

export type RepricingRuleStatsBasedRule = typeof RepricingRuleStatsBasedRuleSchema.infer

export const RepricingRuleSchema = type({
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
  'merchantId?': type('string').describe(
    'Output only. Immutable. Merchant that owns the repricing rule.',
  ),
  'paused?': type('boolean').describe(
    'Represents whether a rule is paused. A paused rule will behave like a non-paused rule within CRUD operations, with the major difference that a paused rule will not be evaluated and will have no effect on offers.',
  ),
  'restriction?': RepricingRuleRestrictionSchema.describe(
    'Required. Restriction of the rule appliance.',
  ),
  'ruleId?': type('string').describe(
    'Output only. Immutable. The ID to uniquely identify each repricing rule.',
  ),
  'statsBasedRule?': RepricingRuleStatsBasedRuleSchema.describe(
    'The rule definition for TYPE_STATS_BASED. Required when the rule type is TYPE_STATS_BASED.',
  ),
  'title?': type('string').describe('The title for the rule.'),
  'type?': type(
    "'REPRICING_RULE_TYPE_UNSPECIFIED' | 'TYPE_STATS_BASED' | 'TYPE_COGS_BASED' | 'TYPE_SALES_VOLUME_BASED' | 'TYPE_COMPETITIVE_PRICE'",
  ).describe('Required. Immutable. The type of the rule.'),
}).describe(
  'Represents a repricing rule. A repricing rule is used by shopping serving to adjust transactable offer prices if conditions are met.',
)

export type RepricingRule = typeof RepricingRuleSchema.infer

export const ListRepricingRulesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'repricingRules?': type(RepricingRuleSchema)
    .array()
    .describe('The rules from the specified merchant.'),
}).describe('Response message for the `ListRepricingRules` method.')

export type ListRepricingRulesResponse = typeof ListRepricingRulesResponseSchema.infer

export const ReturnPolicyOnlinePolicySchema = type({
  'days?': type('string').describe(
    'The number of days items can be returned after delivery, where one day is defined to be 24 hours after the delivery timestamp. Required for `numberOfDaysAfterDelivery` returns.',
  ),
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'NUMBER_OF_DAYS_AFTER_DELIVERY' | 'NO_RETURNS' | 'LIFETIME_RETURNS'",
  ).describe('Policy type.'),
}).describe('The available policies.')

export type ReturnPolicyOnlinePolicy = typeof ReturnPolicyOnlinePolicySchema.infer

export const ReturnPolicyOnlineRestockingFeeSchema = type({
  'fixedFee?': PriceAmountSchema.describe('Fixed restocking fee.'),
  'microPercent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Percent of total price in micros. 15,000,000 means 15% of the total price would be charged.',
  ),
}).describe('The restocking fee. This can either be a fixed fee or a micro percent.')

export type ReturnPolicyOnlineRestockingFee = typeof ReturnPolicyOnlineRestockingFeeSchema.infer

export const ReturnPolicyOnlineReturnShippingFeeSchema = type({
  'fixedFee?': PriceAmountSchema.describe(
    'Fixed return shipping fee amount. This value is only applicable when type is FIXED. We will treat the return shipping fee as free if type is FIXED and this value is not set.',
  ),
  'type?': type("'TYPE_UNSPECIFIED' | 'FIXED' | 'CUSTOMER_PAYING_ACTUAL_FEE'").describe(
    'Type of return shipping fee.',
  ),
}).describe(
  'The return shipping fee. This can either be a fixed fee or a boolean to indicate that the customer pays the actual shipping cost.',
)

export type ReturnPolicyOnlineReturnShippingFee =
  typeof ReturnPolicyOnlineReturnShippingFeeSchema.infer

export const ReturnPolicyOnlineReturnReasonCategoryInfoSchema = type({
  'returnLabelSource?': type(
    "'RETURN_LABEL_SOURCE_UNSPECIFIED' | 'DOWNLOAD_AND_PRINT' | 'IN_THE_BOX' | 'CUSTOMER_RESPONSIBILITY'",
  ).describe('The corresponding return label source.'),
  'returnReasonCategory?': type(
    "'RETURN_REASON_CATEGORY_UNSPECIFIED' | 'BUYER_REMORSE' | 'ITEM_DEFECT'",
  ).describe('The return reason category.'),
  'returnShippingFee?': ReturnPolicyOnlineReturnShippingFeeSchema.describe(
    "The corresponding return shipping fee. This is only applicable when returnLabelSource is not the customer's responsibility.",
  ),
}).describe('The return reason category info wrapper.')

export type ReturnPolicyOnlineReturnReasonCategoryInfo =
  typeof ReturnPolicyOnlineReturnReasonCategoryInfoSchema.infer

export const ReturnPolicyOnlineSchema = type({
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
  'returnMethods?': type("'RETURN_METHOD_UNSPECIFIED' | 'BY_MAIL' | 'IN_STORE' | 'AT_A_KIOSK'")
    .array()
    .describe(
      'The return methods of how customers can return an item. This value is required to not be empty unless the type of return policy is noReturns.',
    ),
  'returnPolicyId?': type('string').describe('Output only. Return policy ID generated by Google.'),
  'returnPolicyUri?': type('string').describe(
    'The return policy uri. This can used by Google to do a sanity check for the policy.',
  ),
  'returnReasonCategoryInfo?': type(ReturnPolicyOnlineReturnReasonCategoryInfoSchema)
    .array()
    .describe(
      'The return reason category information. This required to not be empty unless the type of return policy is noReturns.',
    ),
}).describe(
  'Return policy online object. This is currently used to represent return policies for ads and free listings programs.',
)

export type ReturnPolicyOnline = typeof ReturnPolicyOnlineSchema.infer

export const ListReturnPolicyOnlineResponseSchema = type({
  'returnPolicies?': type(ReturnPolicyOnlineSchema)
    .array()
    .describe('The retrieved return policies.'),
}).describe('Response message for the `ListReturnPolicyOnline` method.')

export type ListReturnPolicyOnlineResponse = typeof ListReturnPolicyOnlineResponseSchema.infer

export const LocalInventorySchema = type({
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
  'storeCode?': type('string').describe('Required. Store code of this local inventory resource.'),
}).describe(
  'Local inventory resource. For accepted attribute values, see the local product inventory feed specification.',
)

export type LocalInventory = typeof LocalInventorySchema.infer

export const LocalinventoryCustomBatchRequestEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'An entry ID, unique within the batch request.',
  ),
  'localInventory?': LocalInventorySchema.describe('Local inventory of the product.'),
  'merchantId?': type('string').describe('The ID of the managing account.'),
  'method?': type('string').describe(
    'Method of the batch request entry. Acceptable values are: - "`insert`" ',
  ),
  'productId?': type('string').describe(
    'The ID of the product for which to update local inventory.',
  ),
}).describe('Batch entry encoding a single local inventory update request.')

export type LocalinventoryCustomBatchRequestEntry =
  typeof LocalinventoryCustomBatchRequestEntrySchema.infer

export const LocalinventoryCustomBatchRequestSchema = type({
  'entries?': type(LocalinventoryCustomBatchRequestEntrySchema)
    .array()
    .describe('The request entries to be processed in the batch.'),
})

export type LocalinventoryCustomBatchRequest = typeof LocalinventoryCustomBatchRequestSchema.infer

export const LocalinventoryCustomBatchResponseEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The ID of the request entry this entry responds to.',
  ),
  'errors?': ErrorsSchema.describe(
    'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#localinventoryCustomBatchResponseEntry`"',
  ),
}).describe('Batch entry encoding a single local inventory update response.')

export type LocalinventoryCustomBatchResponseEntry =
  typeof LocalinventoryCustomBatchResponseEntrySchema.infer

export const LocalinventoryCustomBatchResponseSchema = type({
  'entries?': type(LocalinventoryCustomBatchResponseEntrySchema)
    .array()
    .describe('The result of the execution of the batch requests.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#localinventoryCustomBatchResponse`".',
  ),
})

export type LocalinventoryCustomBatchResponse = typeof LocalinventoryCustomBatchResponseSchema.infer

export const LoyaltyPointsSchema = type({
  'name?': type('string').describe(
    'Name of loyalty points program. It is recommended to limit the name to 12 full-width characters or 24 Roman characters.',
  ),
  'pointsValue?': type('string').describe("The retailer's loyalty points in absolute value."),
  'ratio?': type('number').describe(
    'The ratio of a point when converted to currency. Google assumes currency based on Merchant Center settings. If ratio is left out, it defaults to 1.0.',
  ),
})

export type LoyaltyPoints = typeof LoyaltyPointsSchema.infer

export const MerchantRejectionReasonSchema = type({
  'description?': type('string').describe('Description of the reason.'),
  'reasonCode?': type('string').describe('Code of the rejection reason.'),
})

export type MerchantRejectionReason = typeof MerchantRejectionReasonSchema.infer

export const RefundReasonSchema = type({
  'description?': type('string').describe('Description of the reason.'),
  'reasonCode?': type('string').describe(
    'Code of the refund reason. Acceptable values are: - "`adjustment`" - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`customerSupportRequested`" - "`deliveredLateByCarrier`" - "`deliveredTooLate`" - "`expiredItem`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`feeAdjustment`" - "`invalidCoupon`" - "`lateShipmentCredit`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceAdjustment`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`promoReallocation`" - "`qualityNotAsExpected`" - "`returnRefundAbuse`" - "`shippingCostAdjustment`" - "`shippingPriceError`" - "`taxAdjustment`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
  ),
})

export type RefundReason = typeof RefundReasonSchema.infer

export const OrderLineItemProductFeeSchema = type({
  'amount?': PriceSchema.describe('Amount of the fee.'),
  'name?': type('string').describe('Name of the fee.'),
})

export type OrderLineItemProductFee = typeof OrderLineItemProductFeeSchema.infer

export const OrderLineItemProductVariantAttributeSchema = type({
  'dimension?': type('string').describe('The dimension of the variant.'),
  'value?': type('string').describe('The value for the dimension.'),
})

export type OrderLineItemProductVariantAttribute =
  typeof OrderLineItemProductVariantAttributeSchema.infer

export const OrderLineItemProductSchema = type({
  'brand?': type('string').describe('Brand of the item.'),
  'condition?': type('string').describe(
    'Condition or state of the item. Acceptable values are: - "`new`" - "`refurbished`" - "`used`" ',
  ),
  'contentLanguage?': type('string').describe(
    'The two-letter ISO 639-1 language code for the item.',
  ),
  'fees?': type(OrderLineItemProductFeeSchema)
    .array()
    .describe('Associated fees at order creation time.'),
  'gtin?': type('string').describe('Global Trade Item Number (GTIN) of the item.'),
  'id?': type('string').describe('The REST ID of the product.'),
  'imageLink?': type('string').describe('URL of an image of the item.'),
  'itemGroupId?': type('string').describe(
    'Shared identifier for all variants of the same product.',
  ),
  'mpn?': type('string').describe('Manufacturer Part Number (MPN) of the item.'),
  'offerId?': type('string').describe('An identifier of the item.'),
  'price?': PriceSchema.describe('Price of the item.'),
  'shownImage?': type('string').describe(
    'URL to the cached image shown to the user when order was placed.',
  ),
  'targetCountry?': type('string').describe(
    'The CLDR territory code of the target country of the product.',
  ),
  'title?': type('string').describe('The title of the product.'),
  'variantAttributes?': type(OrderLineItemProductVariantAttributeSchema)
    .array()
    .describe(
      'Variant attributes for the item. These are dimensions of the product, such as color, gender, material, pattern, and size. You can find a comprehensive list of variant attributes here.',
    ),
})

export type OrderLineItemProduct = typeof OrderLineItemProductSchema.infer

export const MonetaryAmountSchema = type({
  'priceAmount?': PriceSchema.describe(
    'The pre-tax or post-tax price depends on the location of the order. - For countries (for example, "US". where price attribute excludes tax, this field corresponds to the pre-tax value. - For coutries (for example, "France") where price attribute includes tax, this field corresponds to the post-tax value .',
  ),
  'taxAmount?': PriceSchema.describe(
    'Tax value, present only for countries where price attribute excludes tax (for example, "US". No tax is referenced as 0 value with the corresponding `currency`.',
  ),
})

export type MonetaryAmount = typeof MonetaryAmountSchema.infer

export const MerchantOrderReturnItemSchema = type({
  'customerReturnReason?': CustomerReturnReasonSchema.describe(
    'The reason that the customer chooses to return an item.',
  ),
  'itemId?': type('string').describe(
    'Product level item ID. If the returned items are of the same product, they will have the same ID.',
  ),
  'merchantRejectionReason?': MerchantRejectionReasonSchema.describe(
    'The reason that the merchant chose to reject an item return.',
  ),
  'merchantReturnReason?': RefundReasonSchema.describe(
    'The reason that merchant chooses to accept a return item.',
  ),
  'product?': OrderLineItemProductSchema.describe(
    'Product data from the time of the order placement.',
  ),
  'refundableAmount?': MonetaryAmountSchema.describe(
    'Maximum amount that can be refunded for this return item.',
  ),
  'returnItemId?': type('string').describe(
    'Unit level ID for the return item. Different units of the same product will have different IDs.',
  ),
  'returnShipmentIds?': type('string[]').describe(
    'IDs of the return shipments that this return item belongs to.',
  ),
  'shipmentGroupId?': type('string').describe(
    'ID of the original shipment group. Provided for shipments with invoice support.',
  ),
  'shipmentUnitId?': type('string').describe(
    'ID of the shipment unit assigned by the merchant. Provided for shipments with invoice support.',
  ),
  'state?': type('string').describe(
    'State of the item. Acceptable values are: - "`canceled`" - "`new`" - "`received`" - "`refunded`" - "`rejected`" ',
  ),
})

export type MerchantOrderReturnItem = typeof MerchantOrderReturnItemSchema.infer

export const ReturnPricingInfoSchema = type({
  'chargeReturnShippingFee?': type('boolean').describe(
    "Default option for whether merchant should charge the customer for return shipping costs, based on customer selected return reason and merchant's return policy for the items being returned.",
  ),
  'maxReturnShippingFee?': MonetaryAmountSchema.describe(
    "Maximum return shipping costs that may be charged to the customer depending on merchant's assessment of the return reason and the merchant's return policy for the items being returned.",
  ),
  'refundableItemsTotalAmount?': MonetaryAmountSchema.describe(
    'Total amount that can be refunded for the items in this return. It represents the total amount received by the merchant for the items, after applying merchant coupons.',
  ),
  'refundableShippingAmount?': MonetaryAmountSchema.describe(
    'Maximum amount that can be refunded for the original shipping fee.',
  ),
  'totalRefundedAmount?': MonetaryAmountSchema.describe(
    'Total amount already refunded by the merchant. It includes all types of refunds (items, shipping, etc.) Not provided if no refund has been applied yet.',
  ),
})

export type ReturnPricingInfo = typeof ReturnPricingInfoSchema.infer

export const ShipmentTrackingInfoSchema = type({
  'carrier?': type('string').describe(
    'The shipping carrier that handles the package. Acceptable values are: - "`boxtal`" - "`bpost`" - "`chronopost`" - "`colisPrive`" - "`colissimo`" - "`cxt`" - "`deliv`" - "`dhl`" - "`dpd`" - "`dynamex`" - "`eCourier`" - "`easypost`" - "`efw`" - "`fedex`" - "`fedexSmartpost`" - "`geodis`" - "`gls`" - "`googleCourier`" - "`gsx`" - "`jdLogistics`" - "`laPoste`" - "`lasership`" - "`manual`" - "`mpx`" - "`onTrac`" - "`other`" - "`tnt`" - "`uds`" - "`ups`" - "`usps`" ',
  ),
  'trackingNumber?': type('string').describe('The tracking number for the package.'),
})

export type ShipmentTrackingInfo = typeof ShipmentTrackingInfoSchema.infer

export const ReturnShipmentSchema = type({
  'creationDate?': type('string').describe(
    'The date of creation of the shipment, in ISO 8601 format.',
  ),
  'deliveryDate?': type('string').describe(
    'The date of delivery of the shipment, in ISO 8601 format.',
  ),
  'returnMethodType?': type('string').describe(
    'Type of the return method. Acceptable values are: - "`byMail`" - "`contactCustomerSupport`" - "`returnless`" - "`inStore`" ',
  ),
  'shipmentId?': type('string').describe('Shipment ID generated by Google.'),
  'shipmentTrackingInfos?': type(ShipmentTrackingInfoSchema)
    .array()
    .describe(
      'Tracking information of the shipment. One return shipment might be handled by several shipping carriers sequentially.',
    ),
  'shippingDate?': type('string').describe(
    'The date of shipping of the shipment, in ISO 8601 format.',
  ),
  'state?': type('string').describe(
    'State of the shipment. Acceptable values are: - "`completed`" - "`new`" - "`shipped`" - "`undeliverable`" - "`pending`" ',
  ),
})

export type ReturnShipment = typeof ReturnShipmentSchema.infer

export const MerchantOrderReturnSchema = type({
  'creationDate?': type('string').describe(
    'The date of creation of the return, in ISO 8601 format.',
  ),
  'merchantOrderId?': type('string').describe('Merchant defined order ID.'),
  'orderId?': type('string').describe('Google order ID.'),
  'orderReturnId?': type('string').describe('Order return ID generated by Google.'),
  'returnItems?': type(MerchantOrderReturnItemSchema).array().describe('Items of the return.'),
  'returnPricingInfo?': ReturnPricingInfoSchema.describe('Information about shipping costs.'),
  'returnShipments?': type(ReturnShipmentSchema).array().describe('Shipments of the return.'),
}).describe(
  'Order return. Production access (all methods) requires the order manager role. Sandbox access does not.',
)

export type MerchantOrderReturn = typeof MerchantOrderReturnSchema.infer

export const MetricsSchema = type({
  'aos?': type('number').describe(
    'Average order size - the average number of items in an order. **This metric cannot be segmented by product dimensions and customer_country_code.**',
  ),
  'aovMicros?': type('number').describe(
    "Average order value in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) - the average value (total price of items) of all placed orders. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by product dimensions and customer_country_code.**",
  ),
  'clicks?': type('string').describe('Number of clicks.'),
  'conversionRate?': type('number').describe(
    'Number of conversions divided by the number of clicks, reported on the impression date. The metric is currently available only for the FREE_PRODUCT_LISTING program.',
  ),
  'conversionValueMicros?': type('string').describe(
    "Value of conversions in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) attributed to the product, reported on the conversion date. The metric is currently available only for the FREE_PRODUCT_LISTING program. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response.",
  ),
  'conversions?': type('number').describe(
    'Number of conversions attributed to the product, reported on the conversion date. Depending on the attribution model, a conversion might be distributed across multiple clicks, where each click gets its own credit assigned. This metric is a sum of all such credits. The metric is currently available only for the FREE_PRODUCT_LISTING program.',
  ),
  'ctr?': type('number').describe(
    "Click-through rate - the number of clicks merchant's products receive (clicks) divided by the number of times the products are shown (impressions).",
  ),
  'daysToShip?': type('number').describe(
    'Average number of days between an order being placed and the order being fully shipped, reported on the last shipment date. **This metric cannot be segmented by product dimensions and customer_country_code.**',
  ),
  'impressions?': type('string').describe("Number of times merchant's products are shown."),
  'itemDaysToShip?': type('number').describe(
    'Average number of days between an item being ordered and the item being **This metric cannot be segmented by customer_country_code.**',
  ),
  'itemFillRate?': type('number').describe(
    'Percentage of shipped items in relation to all finalized items (shipped or rejected by the merchant; unshipped items are not taken into account), reported on the order date. Item fill rate is lowered by merchant rejections. **This metric cannot be segmented by customer_country_code.**',
  ),
  'orderedItemSalesMicros?': type('string').describe(
    "Total price of ordered items in micros (1 millionth of a standard unit, 1 USD = 1000000 micros). Excludes shipping, taxes (US only), and customer cancellations that happened within 30 minutes of placing the order. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
  ),
  'orderedItems?': type('string').describe(
    'Number of ordered items. Excludes customer cancellations that happened within 30 minutes of placing the order. **This metric cannot be segmented by customer_country_code.**',
  ),
  'orders?': type('string').describe(
    'Number of placed orders. Excludes customer cancellations that happened within 30 minutes of placing the order. **This metric cannot be segmented by product dimensions and customer_country_code.**',
  ),
  'rejectedItems?': type('string').describe(
    'Number of ordered items canceled by the merchant, reported on the order date. **This metric cannot be segmented by customer_country_code.**',
  ),
  'returnRate?': type('number').describe(
    "Total price of returned items divided by the total price of shipped items, reported on the order date. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
  ),
  'returnedItems?': type('string').describe(
    'Number of ordered items sent back for return, reported on the date when the merchant accepted the return. **This metric cannot be segmented by customer_country_code.**',
  ),
  'returnsMicros?': type('string').describe(
    "Total price of ordered items sent back for return in micros (1 millionth of a standard unit, 1 USD = 1000000 micros), reported on the date when the merchant accepted the return. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
  ),
  'shippedItemSalesMicros?': type('string').describe(
    "Total price of shipped items in micros (1 millionth of a standard unit, 1 USD = 1000000 micros), reported on the order date. Excludes shipping and taxes (US only). The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
  ),
  'shippedItems?': type('string').describe(
    'Number of shipped items, reported on the shipment date. **This metric cannot be segmented by customer_country_code.**',
  ),
  'shippedOrders?': type('string').describe(
    'Number of fully shipped orders, reported on the last shipment date. **This metric cannot be segmented by product dimensions and customer_country_code.**',
  ),
  'unshippedItems?': type('number').describe(
    'Number of ordered items not shipped up until the end of the queried day. If a multi-day period is specified in the search query, the returned value is the average number of unshipped items over the days in the queried period. **This metric cannot be segmented by customer_country_code.**',
  ),
  'unshippedOrders?': type('number').describe(
    'Number of orders not shipped or partially shipped up until the end of the queried day. If a multi-day period is specified in the search query, the returned value is the average number of unshipped orders over the days in the queried period. **This metric cannot be segmented by product dimensions and customer_country_code.**',
  ),
}).describe(
  "Performance metrics. Values are only set for metrics requested explicitly in the request's search query.",
)

export type Metrics = typeof MetricsSchema.infer

export const MinimumOrderValueTableStoreCodeSetWithMovSchema = type({
  'storeCodes?': type('string[]').describe(
    'A list of unique store codes or empty for the catch all.',
  ),
  'value?': PriceSchema.describe('The minimum order value for the given stores.'),
}).describe(
  "A list of store code sets sharing the same minimum order value. At least two sets are required and the last one must be empty, which signifies 'MOV for all other stores'. Each store code can only appear once across all the sets. All prices within a service must have the same currency.",
)

export type MinimumOrderValueTableStoreCodeSetWithMov =
  typeof MinimumOrderValueTableStoreCodeSetWithMovSchema.infer

export const MinimumOrderValueTableSchema = type({
  'storeCodeSetWithMovs?': type(MinimumOrderValueTableStoreCodeSetWithMovSchema).array(),
})

export type MinimumOrderValueTable = typeof MinimumOrderValueTableSchema.infer

export const OnboardBuyOnGoogleProgramRequestSchema = type({
  'customerServiceEmail?': type('string').describe('The customer service email.'),
}).describe('Request message for the OnboardProgram method.')

export type OnboardBuyOnGoogleProgramRequest = typeof OnboardBuyOnGoogleProgramRequestSchema.infer

export const OrderOrderAnnotationSchema = type({
  'key?': type('string').describe(
    'Key for additional google provided (as key-value pairs) annotation.',
  ),
  'value?': type('string').describe(
    'Value for additional google provided (as key-value pairs) annotation.',
  ),
})

export type OrderOrderAnnotation = typeof OrderOrderAnnotationSchema.infer

export const OrderAddressSchema = type({
  'country?': type('string').describe('CLDR country code (for example, "US").'),
  'fullAddress?': type('string[]').describe(
    'Strings representing the lines of the printed label for mailing the order, for example: John Smith 1600 Amphitheatre Parkway Mountain View, CA, 94043 United States ',
  ),
  'isPostOfficeBox?': type('boolean').describe('Whether the address is a post office box.'),
  'locality?': type('string').describe(
    'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
  ),
  'postalCode?': type('string').describe('Postal Code or ZIP (for example, "94043").'),
  'recipientName?': type('string').describe('Name of the recipient.'),
  'region?': type('string').describe(
    'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
  ),
  'streetAddress?': type('string[]').describe(
    'Street-level part of the address. Use `\\n` to add a second line.',
  ),
})

export type OrderAddress = typeof OrderAddressSchema.infer

export const OrderCustomerLoyaltyInfoSchema = type({
  'loyaltyNumber?': type('string').describe('The loyalty card/membership number.'),
  'name?': type('string').describe(
    'Name of card/membership holder, this field will be populated when',
  ),
})

export type OrderCustomerLoyaltyInfo = typeof OrderCustomerLoyaltyInfoSchema.infer

export const OrderCustomerMarketingRightsInfoSchema = type({
  'explicitMarketingPreference?': type('string').describe(
    'Last known customer selection regarding marketing preferences. In certain cases this selection might not be known, so this field would be empty. If a customer selected `granted` in their most recent order, they can be subscribed to marketing emails. Customers who have chosen `denied` must not be subscribed, or must be unsubscribed if already opted-in. Acceptable values are: - "`denied`" - "`granted`" ',
  ),
  'lastUpdatedTimestamp?': type('string').describe(
    "Timestamp when last time marketing preference was updated. Could be empty, if user wasn't offered a selection yet.",
  ),
  'marketingEmailAddress?': type('string').describe(
    "Email address that can be used for marketing purposes. The field may be empty even if `explicitMarketingPreference` is 'granted'. This happens when retrieving an old order from the customer who deleted their account.",
  ),
})

export type OrderCustomerMarketingRightsInfo = typeof OrderCustomerMarketingRightsInfoSchema.infer

export const OrderCustomerSchema = type({
  'fullName?': type('string').describe('Full name of the customer.'),
  'invoiceReceivingEmail?': type('string').describe(
    'Email address for the merchant to send value-added tax or invoice documentation of the order. Only the last document sent is made available to the customer. For more information, see About automated VAT invoicing for Buy on Google.',
  ),
  'loyaltyInfo?': OrderCustomerLoyaltyInfoSchema.describe('Loyalty program information.'),
  'marketingRightsInfo?': OrderCustomerMarketingRightsInfoSchema.describe(
    "Customer's marketing preferences. Contains the marketing opt-in information that is current at the time that the merchant call. User preference selections can change from one order to the next so preferences must be checked with every order.",
  ),
})

export type OrderCustomer = typeof OrderCustomerSchema.infer

export const OrderDeliveryDetailsSchema = type({
  'address?': OrderAddressSchema.describe('The delivery address'),
  'phoneNumber?': type('string').describe('The phone number of the person receiving the delivery.'),
})

export type OrderDeliveryDetails = typeof OrderDeliveryDetailsSchema.infer

export const OrderLineItemAdjustmentSchema = type({
  'priceAdjustment?': PriceSchema.describe('Adjustment for total price of the line item.'),
  'taxAdjustment?': PriceSchema.describe('Adjustment for total tax of the line item.'),
  'type?': type('string').describe(
    'Type of this adjustment. Acceptable values are: - "`promotion`" ',
  ),
})

export type OrderLineItemAdjustment = typeof OrderLineItemAdjustmentSchema.infer

export const OrderMerchantProvidedAnnotationSchema = type({
  'key?': type('string').describe(
    'Key for additional merchant provided (as key-value pairs) annotation about the line item.',
  ),
  'value?': type('string').describe(
    'Value for additional merchant provided (as key-value pairs) annotation about the line item.',
  ),
})

export type OrderMerchantProvidedAnnotation = typeof OrderMerchantProvidedAnnotationSchema.infer

export const OrderCancellationSchema = type({
  'actor?': type('string').describe(
    'The actor that created the cancellation. Acceptable values are: - "`customer`" - "`googleBot`" - "`googleCustomerService`" - "`googlePayments`" - "`googleSabre`" - "`merchant`" ',
  ),
  'creationDate?': type('string').describe(
    'Date on which the cancellation has been created, in ISO 8601 format.',
  ),
  'quantity?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The quantity that was canceled.',
  ),
  'reason?': type('string').describe(
    'The reason for the cancellation. Orders that are canceled with a noInventory reason will lead to the removal of the product from Buy on Google until you make an update to that product. This won\'t affect your Shopping ads. Acceptable values are: - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`customerCanceled`" - "`customerInitiatedCancel`" - "`customerSupportRequested`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceError`" - "`returnRefundAbuse`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
  ),
  'reasonText?': type('string').describe('The explanation of the reason.'),
})

export type OrderCancellation = typeof OrderCancellationSchema.infer

export const OrderLineItemReturnInfoSchema = type({
  'daysToReturn?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. How many days later the item can be returned.',
  ),
  'isReturnable?': type('boolean').describe('Required. Whether the item is returnable.'),
  'policyUrl?': type('string').describe('Required. URL of the item return policy.'),
})

export type OrderLineItemReturnInfo = typeof OrderLineItemReturnInfoSchema.infer

export const OrderReturnSchema = type({
  'actor?': type('string').describe(
    'The actor that created the refund. Acceptable values are: - "`customer`" - "`googleBot`" - "`googleCustomerService`" - "`googlePayments`" - "`googleSabre`" - "`merchant`" ',
  ),
  'creationDate?': type('string').describe(
    'Date on which the item has been created, in ISO 8601 format.',
  ),
  'quantity?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Quantity that is returned.',
  ),
  'reason?': type('string').describe(
    'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
  ),
  'reasonText?': type('string').describe('The explanation of the reason.'),
})

export type OrderReturn = typeof OrderReturnSchema.infer

export const OrderLineItemShippingDetailsMethodSchema = type({
  'carrier?': type('string').describe(
    'The carrier for the shipping. Optional. See `shipments[].carrier` for a list of acceptable values.',
  ),
  'maxDaysInTransit?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Required. Maximum transit time.',
  ),
  'methodName?': type('string').describe('Required. The name of the shipping method.'),
  'minDaysInTransit?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Required. Minimum transit time.',
  ),
})

export type OrderLineItemShippingDetailsMethod =
  typeof OrderLineItemShippingDetailsMethodSchema.infer

export const OrderLineItemShippingDetailsSchema = type({
  'deliverByDate?': type('string').describe('Required. The delivery by date, in ISO 8601 format.'),
  'method?': OrderLineItemShippingDetailsMethodSchema.describe(
    'Required. Details of the shipping method.',
  ),
  'pickupPromiseInMinutes?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The promised time in minutes in which the order will be ready for pickup. This only applies to buy-online-pickup-in-store same-day order.',
  ),
  'shipByDate?': type('string').describe('Required. The ship by date, in ISO 8601 format.'),
  'type?': type('string').describe(
    'Type of shipment. Indicates whether `deliveryDetails` or `pickupDetails` is applicable for this shipment. Acceptable values are: - "`delivery`" - "`pickup`" ',
  ),
})

export type OrderLineItemShippingDetails = typeof OrderLineItemShippingDetailsSchema.infer

export const OrderLineItemSchema = type({
  'adjustments?': type(OrderLineItemAdjustmentSchema)
    .array()
    .describe('Price and tax adjustments applied on the line item.'),
  'annotations?': type(OrderMerchantProvidedAnnotationSchema)
    .array()
    .describe('Annotations that are attached to the line item.'),
  'cancellations?': type(OrderCancellationSchema)
    .array()
    .describe('Cancellations of the line item.'),
  'id?': type('string').describe('The ID of the line item.'),
  'price?': PriceSchema.describe(
    'Total price for the line item. For example, if two items for $10 are purchased, the total price will be $20.',
  ),
  'product?': OrderLineItemProductSchema.describe(
    'Product data as seen by customer from the time of the order placement. Note that certain attributes values (for example, title or gtin) might be reformatted and no longer match values submitted through product feed.',
  ),
  'quantityCanceled?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Number of items canceled.',
  ),
  'quantityDelivered?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Number of items delivered.',
  ),
  'quantityOrdered?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Number of items ordered.',
  ),
  'quantityPending?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Number of items pending.',
  ),
  'quantityReadyForPickup?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Number of items ready for pickup.',
  ),
  'quantityReturned?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Number of items returned.',
  ),
  'quantityShipped?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Number of items shipped.',
  ),
  'quantityUndeliverable?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Number of items undeliverable.',
  ),
  'returnInfo?': OrderLineItemReturnInfoSchema.describe(
    'Details of the return policy for the line item.',
  ),
  'returns?': type(OrderReturnSchema).array().describe('Returns of the line item.'),
  'shippingDetails?': OrderLineItemShippingDetailsSchema.describe(
    'Details of the requested shipping for the line item.',
  ),
  'tax?': PriceSchema.describe(
    'Total tax amount for the line item. For example, if two items are purchased, and each have a cost tax of $2, the total tax amount will be $4.',
  ),
})

export type OrderLineItem = typeof OrderLineItemSchema.infer

export const OrderPickupDetailsCollectorSchema = type({
  'name?': type('string').describe('Name of the person picking up the shipment.'),
  'phoneNumber?': type('string').describe('Phone number of the person picking up the shipment.'),
})

export type OrderPickupDetailsCollector = typeof OrderPickupDetailsCollectorSchema.infer

export const OrderPickupDetailsSchema = type({
  'address?': OrderAddressSchema.describe(
    'Address of the pickup location where the shipment should be sent. Note that `recipientName` in the address is the name of the business at the pickup location.',
  ),
  'collectors?': type(OrderPickupDetailsCollectorSchema)
    .array()
    .describe('Collectors authorized to pick up shipment from the pickup location.'),
  'locationId?': type('string').describe('ID of the pickup location.'),
  'pickupType?': type('string').describe(
    'The pickup type of this order. Acceptable values are: - "`merchantStore`" - "`merchantStoreCurbside`" - "`merchantStoreLocker`" - "`thirdPartyPickupPoint`" - "`thirdPartyLocker`" ',
  ),
})

export type OrderPickupDetails = typeof OrderPickupDetailsSchema.infer

export const OrderPromotionItemSchema = type({
  'lineItemId?': type('string').describe(
    'The line item ID of a product. Do not provide for `orders.createtestorder`.',
  ),
  'offerId?': type('string').describe(
    'Required. Offer ID of a product. Only for `orders.createtestorder`.',
  ),
  'productId?': type('string').describe('`orders.createtestorder`.'),
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The quantity of the associated product. Do not provide for `orders.createtestorder`.',
  ),
})

export type OrderPromotionItem = typeof OrderPromotionItemSchema.infer

export const OrderPromotionSchema = type({
  'applicableItems?': type(OrderPromotionItemSchema)
    .array()
    .describe(
      'Items that this promotion may be applied to. If empty, there are no restrictions on applicable items and quantity. This field will also be empty for shipping promotions because shipping is not tied to any specific item.',
    ),
  'appliedItems?': type(OrderPromotionItemSchema)
    .array()
    .describe(
      'Items that this promotion have been applied to. Do not provide for `orders.createtestorder`. This field will be empty for shipping promotions because shipping is not tied to any specific item.',
    ),
  'endTime?': type('string').describe(
    'Promotion end time in ISO 8601 format. Date, time, and offset required, for example, "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z".',
  ),
  'funder?': type('string').describe(
    'Required. The party funding the promotion. Only `merchant` is supported for `orders.createtestorder`. Acceptable values are: - "`google`" - "`merchant`" ',
  ),
  'merchantPromotionId?': type('string').describe(
    "Required. This field is used to identify promotions within merchants' own systems.",
  ),
  'priceValue?': PriceSchema.describe(
    'Estimated discount applied to price. Amount is pre-tax or post-tax depending on location of order.',
  ),
  'shortTitle?': type('string').describe(
    'A short title of the promotion to be shown on the checkout page. Do not provide for `orders.createtestorder`.',
  ),
  'startTime?': type('string').describe(
    'Promotion start time in ISO 8601 format. Date, time, and offset required, for example, "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z".',
  ),
  'subtype?': type('string').describe(
    'Required. The category of the promotion. Only `moneyOff` is supported for `orders.createtestorder`. Acceptable values are: - "`buyMGetMoneyOff`" - "`buyMGetNMoneyOff`" - "`buyMGetNPercentOff`" - "`buyMGetPercentOff`" - "`freeGift`" - "`freeGiftWithItemId`" - "`freeGiftWithValue`" - "`freeShippingOvernight`" - "`freeShippingStandard`" - "`freeShippingTwoDay`" - "`moneyOff`" - "`percentOff`" - "`rewardPoints`" - "`salePrice`" ',
  ),
  'taxValue?': PriceSchema.describe(
    'Estimated discount applied to tax (if allowed by law). Do not provide for `orders.createtestorder`.',
  ),
  'title?': type('string').describe('Required. The title of the promotion.'),
  'type?': type('string').describe(
    'Required. The scope of the promotion. Only `product` is supported for `orders.createtestorder`. Acceptable values are: - "`product`" - "`shipping`" ',
  ),
})

export type OrderPromotion = typeof OrderPromotionSchema.infer

export const OrderRefundSchema = type({
  'actor?': type('string').describe(
    'The actor that created the refund. Acceptable values are: - "`customer`" - "`googleBot`" - "`googleCustomerService`" - "`googlePayments`" - "`googleSabre`" - "`merchant`" ',
  ),
  'amount?': PriceSchema.describe('The amount that is refunded.'),
  'creationDate?': type('string').describe(
    'Date on which the item has been created, in ISO 8601 format.',
  ),
  'reason?': type('string').describe(
    'The reason for the refund. Acceptable values are: - "`adjustment`" - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`customerSupportRequested`" - "`deliveredLateByCarrier`" - "`deliveredTooLate`" - "`expiredItem`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`feeAdjustment`" - "`invalidCoupon`" - "`lateShipmentCredit`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceAdjustment`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`promoReallocation`" - "`qualityNotAsExpected`" - "`returnRefundAbuse`" - "`shippingCostAdjustment`" - "`shippingPriceError`" - "`taxAdjustment`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
  ),
  'reasonText?': type('string').describe('The explanation of the reason.'),
})

export type OrderRefund = typeof OrderRefundSchema.infer

export const OrderShipmentLineItemShipmentSchema = type({
  'lineItemId?': type('string').describe(
    'The ID of the line item that is shipped. This value is assigned by Google when an order is created. Either lineItemId or productId is required.',
  ),
  'productId?': type('string').describe(
    'The ID of the product to ship. This is the REST ID used in the products service. Either lineItemId or productId is required.',
  ),
  'quantity?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The quantity that is shipped.',
  ),
})

export type OrderShipmentLineItemShipment = typeof OrderShipmentLineItemShipmentSchema.infer

export const OrderShipmentScheduledDeliveryDetailsSchema = type({
  'carrierPhoneNumber?': type('string').describe(
    'The phone number of the carrier fulfilling the delivery. The phone number is formatted as the international notation in ITU-T Recommendation E.123 (for example, "+41 44 668 1800").',
  ),
  'scheduledDate?': type('string').describe(
    'The date a shipment is scheduled for delivery, in ISO 8601 format.',
  ),
})

export type OrderShipmentScheduledDeliveryDetails =
  typeof OrderShipmentScheduledDeliveryDetailsSchema.infer

export const OrderShipmentSchema = type({
  'carrier?': type('string').describe(
    'The carrier handling the shipment. For supported carriers, Google includes the carrier name and tracking URL in emails to customers. For select supported carriers, Google also automatically updates the shipment status based on the provided shipment ID. *Note:* You can also use unsupported carriers, but emails to customers won\'t include the carrier name or tracking URL, and there will be no automatic order status updates. Supported carriers for "US" are: - "`ups`" (United Parcel Service) *automatic status updates* - "`usps`" (United States Postal Service) *automatic status updates* - "`fedex`" (FedEx) *automatic status updates * - "`dhl`" (DHL eCommerce) *automatic status updates* (US only) - "`ontrac`" (OnTrac) *automatic status updates * - "`dhl express`" (DHL Express) - "`deliv`" (Deliv) - "`dynamex`" (TForce) - "`lasership`" (LaserShip) - "`mpx`" (Military Parcel Xpress) - "`uds`" (United Delivery Service) - "`efw`" (Estes Forwarding Worldwide) - "`jd logistics`" (JD Logistics) - "`yunexpress`" (YunExpress) - "`china post`" (China Post) - "`china ems`" (China Post Express Mail Service) - "`singapore post`" (Singapore Post) - "`pos malaysia`" (Pos Malaysia) - "`postnl`" (PostNL) - "`ptt`" (PTT Turkish Post) - "`eub`" (ePacket) - "`chukou1`" (Chukou1 Logistics) - "`bestex`" (Best Express) - "`canada post`" (Canada Post) - "`purolator`" (Purolator) - "`canpar`" (Canpar) - "`india post`" (India Post) - "`blue dart`" (Blue Dart) - "`delhivery`" (Delhivery) - "`dtdc`" (DTDC) - "`tpc india`" (TPC India) - "`lso`" (Lone Star Overnight) - "`tww`" (Team Worldwide) - "`deliver-it`" (Deliver-IT) - "`cdl last mile`" (CDL Last Mile) Supported carriers for FR are: - "`la poste`" (La Poste) *automatic status updates * - "`colissimo`" (Colissimo by La Poste) *automatic status updates* - "`ups`" (United Parcel Service) *automatic status updates * - "`chronopost`" (Chronopost by La Poste) - "`gls`" (General Logistics Systems France) - "`dpd`" (DPD Group by GeoPost) - "`bpost`" (Belgian Post Group) - "`colis prive`" (Colis Privé) - "`boxtal`" (Boxtal) - "`geodis`" (GEODIS) - "`tnt`" (TNT) - "`db schenker`" (DB Schenker) - "`aramex`" (Aramex) ',
  ),
  'creationDate?': type('string').describe(
    'Date on which the shipment has been created, in ISO 8601 format.',
  ),
  'deliveryDate?': type('string').describe(
    'Date on which the shipment has been delivered, in ISO 8601 format. Present only if `status` is `delivered`',
  ),
  'id?': type('string').describe('The ID of the shipment.'),
  'lineItems?': type(OrderShipmentLineItemShipmentSchema)
    .array()
    .describe('The line items that are shipped.'),
  'scheduledDeliveryDetails?': OrderShipmentScheduledDeliveryDetailsSchema.describe(
    'Delivery details of the shipment if scheduling is needed.',
  ),
  'shipmentGroupId?': type('string').describe(
    'The shipment group ID of the shipment. This is set in shiplineitems request.',
  ),
  'status?': type('string').describe(
    'The status of the shipment. Acceptable values are: - "`delivered`" - "`readyForPickup`" - "`shipped`" - "`undeliverable`" ',
  ),
  'trackingId?': type('string').describe('The tracking ID for the shipment.'),
})

export type OrderShipment = typeof OrderShipmentSchema.infer

export const OrderSchema = type({
  'acknowledged?': type('boolean').describe('Whether the order was acknowledged.'),
  'annotations?': type(OrderOrderAnnotationSchema)
    .array()
    .describe('List of key-value pairs that are attached to a given order.'),
  'billingAddress?': OrderAddressSchema.describe('The billing address.'),
  'customer?': OrderCustomerSchema.describe('The details of the customer who placed the order.'),
  'deliveryDetails?': OrderDeliveryDetailsSchema.describe(
    'Delivery details for shipments of type `delivery`.',
  ),
  'id?': type('string').describe('The REST ID of the order. Globally unique.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#order`"',
  ),
  'lineItems?': type(OrderLineItemSchema).array().describe('Line items that are ordered.'),
  'merchantId?': 'string',
  'merchantOrderId?': type('string').describe('Merchant-provided ID of the order.'),
  'netPriceAmount?': PriceSchema.describe(
    'The net amount for the order (price part). For example, if an order was originally for $100 and a refund was issued for $20, the net amount will be $80.',
  ),
  'netTaxAmount?': PriceSchema.describe(
    'The net amount for the order (tax part). Note that in certain cases due to taxable base adjustment `netTaxAmount` might not match to a sum of tax field across all lineItems and refunds.',
  ),
  'paymentStatus?': type('string').describe(
    'The status of the payment. Acceptable values are: - "`paymentCaptured`" - "`paymentRejected`" - "`paymentSecured`" - "`pendingAuthorization`" ',
  ),
  'pickupDetails?': OrderPickupDetailsSchema.describe(
    'Pickup details for shipments of type `pickup`.',
  ),
  'placedDate?': type('string').describe('The date when the order was placed, in ISO 8601 format.'),
  'promotions?': type(OrderPromotionSchema)
    .array()
    .describe(
      'Promotions associated with the order. To determine which promotions apply to which products, check the `Promotions[].appliedItems[].lineItemId` field against the `LineItems[].id` field for each promotion. If a promotion is applied to more than 1 offerId, divide the discount value by the number of affected offers to determine how much discount to apply to each offerId. Examples: 1. To calculate price paid by the customer for a single line item including the discount: For each promotion, subtract the `LineItems[].adjustments[].priceAdjustment.value` amount from the `LineItems[].Price.value`. 2. To calculate price paid by the customer for a single line item including the discount in case of multiple quantity: For each promotion, divide the `LineItems[].adjustments[].priceAdjustment.value` by the quantity of products then subtract the resulting value from the `LineItems[].Product.Price.value` for each quantity item. Only 1 promotion can be applied to an offerId in a given order. To refund an item which had a promotion applied to it, make sure to refund the amount after first subtracting the promotion discount from the item price. More details about the program are here.',
    ),
  'refunds?': type(OrderRefundSchema).array().describe('Refunds for the order.'),
  'shipments?': type(OrderShipmentSchema).array().describe('Shipments of the order.'),
  'shippingCost?': PriceSchema.describe('The total cost of shipping for all items.'),
  'shippingCostTax?': PriceSchema.describe('The tax for the total shipping cost.'),
  'status?': type('string').describe(
    'The status of the order. Acceptable values are: - "`canceled`" - "`delivered`" - "`inProgress`" - "`partiallyDelivered`" - "`partiallyReturned`" - "`partiallyShipped`" - "`pendingShipment`" - "`returned`" - "`shipped`" ',
  ),
  'taxCollector?': type('string').describe(
    'The party responsible for collecting and remitting taxes. Acceptable values are: - "`marketplaceFacilitator`" - "`merchant`" ',
  ),
}).describe(
  'Order. Production access (all methods) requires the order manager role. Sandbox access does not.',
)

export type Order = typeof OrderSchema.infer

export const OrderReportDisbursementSchema = type({
  'disbursementAmount?': PriceSchema.describe('The disbursement amount.'),
  'disbursementCreationDate?': type('string').describe(
    'The disbursement date, in ISO 8601 format.',
  ),
  'disbursementDate?': type('string').describe(
    'The date the disbursement was initiated, in ISO 8601 format.',
  ),
  'disbursementId?': type('string').describe('The ID of the disbursement.'),
  'merchantId?': type('string').describe('The ID of the managing account.'),
}).describe('Order disbursement. All methods require the payment analyst role.')

export type OrderReportDisbursement = typeof OrderReportDisbursementSchema.infer

export const ProductAmountSchema = type({
  'priceAmount?': PriceSchema.describe(
    'The pre-tax or post-tax price depending on the location of the order.',
  ),
  'remittedTaxAmount?': PriceSchema.describe('Remitted tax value.'),
  'taxAmount?': PriceSchema.describe('Tax value.'),
})

export type ProductAmount = typeof ProductAmountSchema.infer

export const OrderReportTransactionSchema = type({
  'disbursementAmount?': PriceSchema.describe('The disbursement amount.'),
  'disbursementCreationDate?': type('string').describe(
    'The date the disbursement was created, in ISO 8601 format.',
  ),
  'disbursementDate?': type('string').describe(
    'The date the disbursement was initiated, in ISO 8601 format.',
  ),
  'disbursementId?': type('string').describe('The ID of the disbursement.'),
  'merchantId?': type('string').describe('The ID of the managing account.'),
  'merchantOrderId?': type('string').describe('Merchant-provided ID of the order.'),
  'orderId?': type('string').describe('The ID of the order.'),
  'productAmount?': ProductAmountSchema.describe('Total amount for the items.'),
  'transactionDate?': type('string').describe('The date of the transaction, in ISO 8601 format.'),
})

export type OrderReportTransaction = typeof OrderReportTransactionSchema.infer

export const OrderTrackingSignalLineItemDetailsSchema = type({
  'brand?': type('string').describe('Brand of the product.'),
  'gtin?': type('string').describe('The Global Trade Item Number.'),
  'lineItemId?': type('string').describe('Required. The ID for this line item.'),
  'mpn?': type('string').describe('The manufacturer part number.'),
  'productDescription?': type('string').describe(
    'Plain text description of this product (deprecated: Please use product_title instead).',
  ),
  'productId?': type('string').describe(
    'Required. The Content API REST ID of the product, in the form channel:contentLanguage:targetCountry:offerId.',
  ),
  'productTitle?': type('string').describe('Plain text title of this product.'),
  'quantity?': type('string').describe('The quantity of the line item in the order.'),
  'sku?': type('string').describe('Merchant SKU for this item (deprecated).'),
  'upc?': type('string').describe(
    'Universal product code for this item (deprecated: Please use GTIN instead).',
  ),
}).describe('The line items of the order.')

export type OrderTrackingSignalLineItemDetails =
  typeof OrderTrackingSignalLineItemDetailsSchema.infer

export const OrderTrackingSignalShipmentLineItemMappingSchema = type({
  'lineItemId?': type('string').describe('Required. The line item ID.'),
  'quantity?': type('string').describe('The line item quantity in the shipment.'),
  'shipmentId?': type('string').describe(
    'Required. The shipment ID. This field will be hashed in returned OrderTrackingSignal creation response.',
  ),
}).describe(
  'Represents how many items are in the shipment for the given shipment_id and line_item_id.',
)

export type OrderTrackingSignalShipmentLineItemMapping =
  typeof OrderTrackingSignalShipmentLineItemMappingSchema.infer

export const OrderTrackingSignalShippingInfoSchema = type({
  'actualDeliveryTime?': DateTimeSchema.describe(
    'The time when the shipment was actually delivered. Include the year and timezone string, if available. This field is required, if one of the following fields is absent: tracking_id or carrier_name.',
  ),
  'carrierName?': type('string').describe(
    'The name of the shipping carrier for the delivery. This field is required if one of the following fields is absent: earliest_delivery_promise_time, latest_delivery_promise_time, and actual_delivery_time.',
  ),
  'carrierServiceName?': type('string').describe(
    'The service type for fulfillment, e.g., GROUND, FIRST_CLASS, etc.',
  ),
  'earliestDeliveryPromiseTime?': DateTimeSchema.describe(
    'The earliest delivery promised time. Include the year and timezone string, if available. This field is required, if one of the following fields is absent: tracking_id or carrier_name.',
  ),
  'latestDeliveryPromiseTime?': DateTimeSchema.describe(
    'The latest delivery promised time. Include the year and timezone string, if available. This field is required, if one of the following fields is absent: tracking_id or carrier_name.',
  ),
  'originPostalCode?': type('string').describe(
    'The origin postal code, as a continuous string without spaces or dashes, e.g. "95016". This field will be anonymized in returned OrderTrackingSignal creation response.',
  ),
  'originRegionCode?': type('string').describe(
    'The [CLDR territory code] (http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) for the shipping origin.',
  ),
  'shipmentId?': type('string').describe(
    'Required. The shipment ID. This field will be hashed in returned OrderTrackingSignal creation response.',
  ),
  'shippedTime?': DateTimeSchema.describe(
    'The time when the shipment was shipped. Include the year and timezone string, if available.',
  ),
  'shippingStatus?': type("'SHIPPING_STATE_UNSPECIFIED' | 'SHIPPED' | 'DELIVERED'").describe(
    'The status of the shipment.',
  ),
  'trackingId?': type('string').describe(
    'The tracking ID of the shipment. This field is required if one of the following fields is absent: earliest_delivery_promise_time, latest_delivery_promise_time, and actual_delivery_time.',
  ),
}).describe('The shipping information for the order.')

export type OrderTrackingSignalShippingInfo = typeof OrderTrackingSignalShippingInfoSchema.infer

export const OrderTrackingSignalSchema = type({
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
  'merchantId?': type('string').describe(
    "The Google merchant ID of this order tracking signal. This value is optional. If left unset, the caller's merchant ID is used. You must request access in order to provide data on behalf of another merchant. For more information, see [Submitting Order Tracking Signals](/shopping-content/guides/order-tracking-signals).",
  ),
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
}).describe('Represents a merchant trade from which signals are extracted, e.g. shipping.')

export type OrderTrackingSignal = typeof OrderTrackingSignalSchema.infer

export const UnitInvoiceAdditionalChargeSchema = type({
  'additionalChargeAmount?': AmountSchema.describe(
    '[required] Amount of the additional charge per unit. *Note:* Invoicing works on a per unit bases. The `additionalChargeAmount` is the amount charged per unit, and will be multiplied by the number of entries in `shipmentUnitID`.',
  ),
  'type?': type('string').describe(
    '[required] Type of the additional charge. Acceptable values are: - "`shipping`" ',
  ),
})

export type UnitInvoiceAdditionalCharge = typeof UnitInvoiceAdditionalChargeSchema.infer

export const UnitInvoiceTaxLineSchema = type({
  'taxAmount?': PriceSchema.describe('[required] Tax amount for the tax type.'),
  'taxName?': type('string').describe(
    'Optional name of the tax type. This should only be provided if `taxType` is `otherFeeTax`.',
  ),
  'taxType?': type('string').describe(
    '[required] Type of the tax. Acceptable values are: - "`otherFee`" - "`otherFeeTax`" - "`sales`" ',
  ),
})

export type UnitInvoiceTaxLine = typeof UnitInvoiceTaxLineSchema.infer

export const UnitInvoiceSchema = type({
  'additionalCharges?': type(UnitInvoiceAdditionalChargeSchema)
    .array()
    .describe('Additional charges for a unit, for example, shipping costs.'),
  'unitPrice?': PriceSchema.describe(
    '[required] Pre-tax or post-tax price of one unit depending on the locality of the order. *Note:* Invoicing works on a per unit basis. The `unitPrice` is the price of a single unit, and will be multiplied by the number of entries in `shipmentUnitId`.',
  ),
  'unitPriceTaxes?': type(UnitInvoiceTaxLineSchema)
    .array()
    .describe('Tax amounts to apply to the unit price.'),
})

export type UnitInvoice = typeof UnitInvoiceSchema.infer

export const ShipmentInvoiceLineItemInvoiceSchema = type({
  'lineItemId?': type('string').describe(
    'ID of the line item. Either lineItemId or productId must be set.',
  ),
  'productId?': type('string').describe(
    'ID of the product. This is the REST ID used in the products service. Either lineItemId or productId must be set.',
  ),
  'shipmentUnitIds?': type('string[]').describe(
    '[required] The shipment unit ID is assigned by the merchant and defines individual quantities within a line item. The same ID can be assigned to units that are the same while units that differ must be assigned a different ID (for example: free or promotional units).',
  ),
  'unitInvoice?': UnitInvoiceSchema.describe('[required] Invoice details for a single unit.'),
})

export type ShipmentInvoiceLineItemInvoice = typeof ShipmentInvoiceLineItemInvoiceSchema.infer

export const OrderinvoicesCreateChargeInvoiceRequestSchema = type({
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
})

export type OrderinvoicesCreateChargeInvoiceRequest =
  typeof OrderinvoicesCreateChargeInvoiceRequestSchema.infer

export const OrderinvoicesCreateChargeInvoiceResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#orderinvoicesCreateChargeInvoiceResponse`".',
  ),
})

export type OrderinvoicesCreateChargeInvoiceResponse =
  typeof OrderinvoicesCreateChargeInvoiceResponseSchema.infer

export const OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema = type({
  'description?': type('string').describe('Optional description of the refund reason.'),
  'reason?': type('string').describe(
    '[required] Reason for the refund. Acceptable values are: - "`adjustment`" - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`customerSupportRequested`" - "`deliveredLateByCarrier`" - "`deliveredTooLate`" - "`expiredItem`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`feeAdjustment`" - "`invalidCoupon`" - "`lateShipmentCredit`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceAdjustment`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`promoReallocation`" - "`qualityNotAsExpected`" - "`returnRefundAbuse`" - "`shippingCostAdjustment`" - "`shippingPriceError`" - "`taxAdjustment`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
  ),
})

export type OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOption =
  typeof OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema.infer

export const OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema = type({
  'description?': type('string').describe('Optional description of the return reason.'),
  'reason?': type('string').describe(
    '[required] Reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
  ),
})

export type OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOption =
  typeof OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema.infer

export const ShipmentInvoiceSchema = type({
  'invoiceSummary?': InvoiceSummarySchema.describe('[required] Invoice summary.'),
  'lineItemInvoices?': type(ShipmentInvoiceLineItemInvoiceSchema)
    .array()
    .describe('[required] Invoice details per line item.'),
  'shipmentGroupId?': type('string').describe(
    '[required] ID of the shipment group. It is assigned by the merchant in the `shipLineItems` method and is used to group multiple line items that have the same kind of shipping charges.',
  ),
})

export type ShipmentInvoice = typeof ShipmentInvoiceSchema.infer

export const OrderinvoicesCreateRefundInvoiceRequestSchema = type({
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
})

export type OrderinvoicesCreateRefundInvoiceRequest =
  typeof OrderinvoicesCreateRefundInvoiceRequestSchema.infer

export const OrderinvoicesCreateRefundInvoiceResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#orderinvoicesCreateRefundInvoiceResponse`".',
  ),
})

export type OrderinvoicesCreateRefundInvoiceResponse =
  typeof OrderinvoicesCreateRefundInvoiceResponseSchema.infer

export const OrderreportsListDisbursementsResponseSchema = type({
  'disbursements?': type(OrderReportDisbursementSchema)
    .array()
    .describe('The list of disbursements.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#orderreportsListDisbursementsResponse`".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of disbursements.',
  ),
})

export type OrderreportsListDisbursementsResponse =
  typeof OrderreportsListDisbursementsResponseSchema.infer

export const OrderreportsListTransactionsResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#orderreportsListTransactionsResponse`".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of transactions.',
  ),
  'transactions?': type(OrderReportTransactionSchema).array().describe('The list of transactions.'),
})

export type OrderreportsListTransactionsResponse =
  typeof OrderreportsListTransactionsResponseSchema.infer

export const OrderreturnsAcknowledgeRequestSchema = type({
  'operationId?': type('string').describe(
    '[required] The ID of the operation, unique across all operations for a given order return.',
  ),
})

export type OrderreturnsAcknowledgeRequest = typeof OrderreturnsAcknowledgeRequestSchema.infer

export const OrderreturnsAcknowledgeResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsAcknowledgeResponse`".',
  ),
})

export type OrderreturnsAcknowledgeResponse = typeof OrderreturnsAcknowledgeResponseSchema.infer

export const OrderreturnsLineItemSchema = type({
  'lineItemId?': type('string').describe(
    'The ID of the line item. This value is assigned by Google when an order is created. Either lineItemId or productId is required.',
  ),
  'productId?': type('string').describe(
    'The ID of the product to cancel. This is the REST ID used in the products service. Either lineItemId or productId is required.',
  ),
  'quantity?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The quantity of this line item.',
  ),
})

export type OrderreturnsLineItem = typeof OrderreturnsLineItemSchema.infer

export const OrderreturnsCreateOrderReturnRequestSchema = type({
  'lineItems?': type(OrderreturnsLineItemSchema)
    .array()
    .describe('The list of line items to return.'),
  'operationId?': type('string').describe(
    'The ID of the operation. Unique across all operations for a given order.',
  ),
  'orderId?': type('string').describe('The ID of the order.'),
  'returnMethodType?': type('string').describe('The way of the package being returned.'),
})

export type OrderreturnsCreateOrderReturnRequest =
  typeof OrderreturnsCreateOrderReturnRequestSchema.infer

export const OrderreturnsCreateOrderReturnResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsCreateOrderReturnResponse`".',
  ),
  'orderReturn?': MerchantOrderReturnSchema.describe('Created order return.'),
})

export type OrderreturnsCreateOrderReturnResponse =
  typeof OrderreturnsCreateOrderReturnResponseSchema.infer

export const OrderreturnsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsListResponse`".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of returns.',
  ),
  'resources?': type(MerchantOrderReturnSchema).array(),
})

export type OrderreturnsListResponse = typeof OrderreturnsListResponseSchema.infer

export const OrderreturnsPartialRefundSchema = type({
  'priceAmount?': PriceSchema.describe(
    'The pre-tax or post-tax amount to be refunded, depending on the location of the order.',
  ),
  'taxAmount?': PriceSchema.describe(
    'Tax amount to be refunded. Note: This has different meaning depending on the location of the order.',
  ),
})

export type OrderreturnsPartialRefund = typeof OrderreturnsPartialRefundSchema.infer

export const OrderreturnsRefundOperationSchema = type({
  'fullRefund?': type('boolean').describe(
    'If true, the item will be fully refunded. Allowed only when payment_type is FOP. Merchant can choose this refund option to indicate the full remaining amount of corresponding object to be refunded to the customer through FOP.',
  ),
  'partialRefund?': OrderreturnsPartialRefundSchema.describe(
    'If this is set, the item will be partially refunded. Merchant can choose this refund option to specify the customized amount that to be refunded to the customer.',
  ),
  'paymentType?': type('string').describe(
    'The payment way of issuing refund. Default value is ORIGINAL_FOP if not set.',
  ),
  'reasonText?': type('string').describe('The explanation of the reason.'),
  'returnRefundReason?': type('string').describe('Code of the refund reason.'),
})

export type OrderreturnsRefundOperation = typeof OrderreturnsRefundOperationSchema.infer

export const OrderreturnsRejectOperationSchema = type({
  'reason?': type('string').describe('The reason for the return.'),
  'reasonText?': type('string').describe('The explanation of the reason.'),
})

export type OrderreturnsRejectOperation = typeof OrderreturnsRejectOperationSchema.infer

export const OrderreturnsReturnItemSchema = type({
  'refund?': OrderreturnsRefundOperationSchema.describe('Refunds the item.'),
  'reject?': OrderreturnsRejectOperationSchema.describe('Rejects the item.'),
  'returnItemId?': type('string').describe(
    'Unit level ID for the return item. Different units of the same product will have different IDs.',
  ),
})

export type OrderreturnsReturnItem = typeof OrderreturnsReturnItemSchema.infer

export const OrderreturnsProcessRequestSchema = type({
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
})

export type OrderreturnsProcessRequest = typeof OrderreturnsProcessRequestSchema.infer

export const OrderreturnsProcessResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsProcessResponse`".',
  ),
})

export type OrderreturnsProcessResponse = typeof OrderreturnsProcessResponseSchema.infer

export const OrdersAcknowledgeRequestSchema = type({
  'operationId?': type('string').describe(
    'The ID of the operation. Unique across all operations for a given order.',
  ),
})

export type OrdersAcknowledgeRequest = typeof OrdersAcknowledgeRequestSchema.infer

export const OrdersAcknowledgeResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#ordersAcknowledgeResponse`".',
  ),
})

export type OrdersAcknowledgeResponse = typeof OrdersAcknowledgeResponseSchema.infer

export const OrdersAdvanceTestOrderResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#ordersAdvanceTestOrderResponse`".',
  ),
})

export type OrdersAdvanceTestOrderResponse = typeof OrdersAdvanceTestOrderResponseSchema.infer

export const OrdersCancelLineItemRequestSchema = type({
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
})

export type OrdersCancelLineItemRequest = typeof OrdersCancelLineItemRequestSchema.infer

export const OrdersCancelLineItemResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCancelLineItemResponse`".',
  ),
})

export type OrdersCancelLineItemResponse = typeof OrdersCancelLineItemResponseSchema.infer

export const OrdersCancelRequestSchema = type({
  'operationId?': type('string').describe(
    'The ID of the operation. Unique across all operations for a given order.',
  ),
  'reason?': type('string').describe(
    'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
  ),
  'reasonText?': type('string').describe('The explanation of the reason.'),
})

export type OrdersCancelRequest = typeof OrdersCancelRequestSchema.infer

export const OrdersCancelResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCancelResponse`".',
  ),
})

export type OrdersCancelResponse = typeof OrdersCancelResponseSchema.infer

export const OrdersCancelTestOrderByCustomerRequestSchema = type({
  'reason?': type('string').describe(
    'The reason for the cancellation. Acceptable values are: - "`changedMind`" - "`orderedWrongItem`" - "`other`" ',
  ),
})

export type OrdersCancelTestOrderByCustomerRequest =
  typeof OrdersCancelTestOrderByCustomerRequestSchema.infer

export const OrdersCancelTestOrderByCustomerResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCancelTestOrderByCustomerResponse`".',
  ),
})

export type OrdersCancelTestOrderByCustomerResponse =
  typeof OrdersCancelTestOrderByCustomerResponseSchema.infer

export const TestOrderAddressSchema = type({
  'country?': type('string').describe('CLDR country code (for example, "US").'),
  'fullAddress?': type('string[]').describe(
    'Strings representing the lines of the printed label for mailing the order, for example: John Smith 1600 Amphitheatre Parkway Mountain View, CA, 94043 United States ',
  ),
  'isPostOfficeBox?': type('boolean').describe('Whether the address is a post office box.'),
  'locality?': type('string').describe(
    'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
  ),
  'postalCode?': type('string').describe('Postal Code or ZIP (for example, "94043").'),
  'recipientName?': type('string').describe('Name of the recipient.'),
  'region?': type('string').describe(
    'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
  ),
  'streetAddress?': type('string[]').describe(
    'Street-level part of the address. Use `\\n` to add a second line.',
  ),
})

export type TestOrderAddress = typeof TestOrderAddressSchema.infer

export const TestOrderDeliveryDetailsSchema = type({
  'address?': TestOrderAddressSchema.describe('The delivery address'),
  'isScheduledDelivery?': type('boolean').describe(
    'Whether the order is scheduled delivery order.',
  ),
  'phoneNumber?': type('string').describe('The phone number of the person receiving the delivery.'),
})

export type TestOrderDeliveryDetails = typeof TestOrderDeliveryDetailsSchema.infer

export const TestOrderLineItemProductSchema = type({
  'brand?': type('string').describe('Required. Brand of the item.'),
  'condition?': type('string').describe(
    'Required. Condition or state of the item. Acceptable values are: - "`new`" ',
  ),
  'contentLanguage?': type('string').describe(
    'Required. The two-letter ISO 639-1 language code for the item. Acceptable values are: - "`en`" - "`fr`" ',
  ),
  'fees?': type(OrderLineItemProductFeeSchema).array().describe('Fees for the item. Optional.'),
  'gtin?': type('string').describe('Global Trade Item Number (GTIN) of the item. Optional.'),
  'imageLink?': type('string').describe('Required. URL of an image of the item.'),
  'itemGroupId?': type('string').describe(
    'Shared identifier for all variants of the same product. Optional.',
  ),
  'mpn?': type('string').describe('Manufacturer Part Number (MPN) of the item. Optional.'),
  'offerId?': type('string').describe('Required. An identifier of the item.'),
  'price?': PriceSchema.describe(
    'Required. The price for the product. Tax is automatically calculated for orders where marketplace facilitator tax laws are applicable. Otherwise, tax settings from Merchant Center are applied.',
  ),
  'targetCountry?': type('string').describe(
    'Required. The CLDR territory code of the target country of the product.',
  ),
  'title?': type('string').describe('Required. The title of the product.'),
  'variantAttributes?': type(OrderLineItemProductVariantAttributeSchema)
    .array()
    .describe('Variant attributes for the item. Optional.'),
})

export type TestOrderLineItemProduct = typeof TestOrderLineItemProductSchema.infer

export const TestOrderLineItemSchema = type({
  'product?': TestOrderLineItemProductSchema.describe(
    'Required. Product data from the time of the order placement.',
  ),
  'quantityOrdered?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Required. Number of items ordered.',
  ),
  'returnInfo?': OrderLineItemReturnInfoSchema.describe(
    'Required. Details of the return policy for the line item.',
  ),
  'shippingDetails?': OrderLineItemShippingDetailsSchema.describe(
    'Required. Details of the requested shipping for the line item.',
  ),
})

export type TestOrderLineItem = typeof TestOrderLineItemSchema.infer

export const TestOrderPickupDetailsPickupPersonSchema = type({
  'name?': type('string').describe('Required. Full name of the pickup person.'),
  'phoneNumber?': type('string').describe(
    'Required. The phone number of the person picking up the items.',
  ),
})

export type TestOrderPickupDetailsPickupPerson =
  typeof TestOrderPickupDetailsPickupPersonSchema.infer

export const TestOrderPickupDetailsSchema = type({
  'locationCode?': type('string').describe(
    'Required. Code of the location defined by provider or merchant.',
  ),
  'pickupLocationAddress?': TestOrderAddressSchema.describe('Required. Pickup location address.'),
  'pickupLocationType?': type('string').describe(
    'Pickup location type. Acceptable values are: - "`locker`" - "`store`" - "`curbside`" ',
  ),
  'pickupPersons?': type(TestOrderPickupDetailsPickupPersonSchema)
    .array()
    .describe('Required. all pickup persons set by users.'),
})

export type TestOrderPickupDetails = typeof TestOrderPickupDetailsSchema.infer

export const TestOrderSchema = type({
  'deliveryDetails?': TestOrderDeliveryDetailsSchema.describe(
    'Overrides the predefined delivery details if provided.',
  ),
  'enableOrderinvoices?': type('boolean').describe(
    'Whether the orderinvoices service should support this order.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#testOrder`"',
  ),
  'lineItems?': type(TestOrderLineItemSchema)
    .array()
    .describe('Required. Line items that are ordered. At least one line item must be provided.'),
  'notificationMode?': type('string').describe('Restricted. Do not use.'),
  'pickupDetails?': TestOrderPickupDetailsSchema.describe(
    'Overrides the predefined pickup details if provided.',
  ),
  'predefinedBillingAddress?': type('string').describe(
    'Required. The billing address. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
  ),
  'predefinedDeliveryAddress?': type('string').describe(
    'Required. Identifier of one of the predefined delivery addresses for the delivery. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
  ),
  'predefinedEmail?': type('string').describe(
    'Required. Email address of the customer. Acceptable values are: - "`pog.dwight.schrute@gmail.com`" - "`pog.jim.halpert@gmail.com`" - "`penpog.pam.beesly@gmail.comding`" ',
  ),
  'predefinedPickupDetails?': type('string').describe(
    'Identifier of one of the predefined pickup details. Required for orders containing line items with shipping type `pickup`. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
  ),
  'promotions?': type(OrderPromotionSchema)
    .array()
    .describe('Promotions associated with the order.'),
  'shippingCost?': PriceSchema.describe(
    'Required. The price of shipping for all items. Shipping tax is automatically calculated for orders where marketplace facilitator tax laws are applicable. Otherwise, tax settings from Merchant Center are applied. Note that shipping is not taxed in certain states.',
  ),
  'shippingOption?': type('string').describe(
    'Required. The requested shipping option. Acceptable values are: - "`economy`" - "`expedited`" - "`oneDay`" - "`sameDay`" - "`standard`" - "`twoDay`" ',
  ),
})

export type TestOrder = typeof TestOrderSchema.infer

export const OrdersCreateTestOrderRequestSchema = type({
  'country?': type('string').describe(
    'The CLDR territory code of the country of the test order to create. Affects the currency and addresses of orders created through `template_name`, or the addresses of orders created through `test_order`. Acceptable values are: - "`US`" - "`FR`" Defaults to "`US`".',
  ),
  'templateName?': type('string').describe(
    'The test order template to use. Specify as an alternative to `testOrder` as a shortcut for retrieving a template and then creating an order using that template. Acceptable values are: - "`template1`" - "`template1a`" - "`template1b`" - "`template2`" - "`template3`" ',
  ),
  'testOrder?': TestOrderSchema.describe('The test order to create.'),
})

export type OrdersCreateTestOrderRequest = typeof OrdersCreateTestOrderRequestSchema.infer

export const OrdersCreateTestOrderResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCreateTestOrderResponse`".',
  ),
  'orderId?': type('string').describe('The ID of the newly created test order.'),
})

export type OrdersCreateTestOrderResponse = typeof OrdersCreateTestOrderResponseSchema.infer

export const OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema = type({
  'lineItemId?': type('string').describe('The ID of the line item to return.'),
  'quantity?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Quantity that is returned.',
  ),
})

export type OrdersCustomBatchRequestEntryCreateTestReturnReturnItem =
  typeof OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema.infer

export const OrdersCreateTestReturnRequestSchema = type({
  'items?': type(OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema)
    .array()
    .describe('Returned items.'),
})

export type OrdersCreateTestReturnRequest = typeof OrdersCreateTestReturnRequestSchema.infer

export const OrdersCreateTestReturnResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCreateTestReturnResponse`".',
  ),
  'returnId?': type('string').describe('The ID of the newly created test order return.'),
})

export type OrdersCreateTestReturnResponse = typeof OrdersCreateTestReturnResponseSchema.infer

export const OrdersCustomBatchRequestEntryRefundItemItemSchema = type({
  'amount?': MonetaryAmountSchema.describe(
    'The total amount that is refunded. (for example, refunding $5 each for 2 products should be done by setting quantity to 2 and amount to 10$) In case of multiple refunds, this should be the amount you currently want to refund to the customer.',
  ),
  'fullRefund?': type('boolean').describe(
    "If true, the full item will be refunded. If this is true, amount shouldn't be provided and will be ignored.",
  ),
  'lineItemId?': type('string').describe(
    'The ID of the line item. Either lineItemId or productId is required.',
  ),
  'productId?': type('string').describe(
    'The ID of the product. This is the REST ID used in the products service. Either lineItemId or productId is required.',
  ),
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of products that are refunded.',
  ),
})

export type OrdersCustomBatchRequestEntryRefundItemItem =
  typeof OrdersCustomBatchRequestEntryRefundItemItemSchema.infer

export const OrdersCustomBatchRequestEntryRefundItemShippingSchema = type({
  'amount?': PriceSchema.describe(
    'The amount that is refunded. If this is not the first refund for the shipment, this should be the newly refunded amount.',
  ),
  'fullRefund?': type('boolean').describe(
    "If set to true, all shipping costs for the order will be refunded. If this is true, amount shouldn't be provided and will be ignored. If set to false, submit the amount of the partial shipping refund, excluding the shipping tax. The shipping tax is calculated and handled on Google's side.",
  ),
})

export type OrdersCustomBatchRequestEntryRefundItemShipping =
  typeof OrdersCustomBatchRequestEntryRefundItemShippingSchema.infer

export const OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema = type({
  'carrier?': type('string').describe(
    'The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
  ),
  'shipmentId?': type('string').describe(
    'Required. The ID of the shipment. This is assigned by the merchant and is unique to each shipment.',
  ),
  'trackingId?': type('string').describe('The tracking ID for the shipment.'),
})

export type OrdersCustomBatchRequestEntryShipLineItemsShipmentInfo =
  typeof OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema.infer

export const OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema = type({
  'carrierPhoneNumber?': type('string').describe(
    'The phone number of the carrier fulfilling the delivery. The phone number should be formatted as the international notation in',
  ),
  'scheduledDate?': type('string').describe(
    'The date a shipment is scheduled for delivery, in ISO 8601 format.',
  ),
}).describe('ScheduledDeliveryDetails used to update the scheduled delivery order.')

export type OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetails =
  typeof OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema.infer

export const OrdersGetByMerchantOrderIdResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#ordersGetByMerchantOrderIdResponse`".',
  ),
  'order?': OrderSchema.describe('The requested order.'),
})

export type OrdersGetByMerchantOrderIdResponse =
  typeof OrdersGetByMerchantOrderIdResponseSchema.infer

export const OrdersGetTestOrderTemplateResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#ordersGetTestOrderTemplateResponse`".',
  ),
  'template?': TestOrderSchema.describe('The requested test order template.'),
})

export type OrdersGetTestOrderTemplateResponse =
  typeof OrdersGetTestOrderTemplateResponseSchema.infer

export const OrdersInStoreRefundLineItemRequestSchema = type({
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
})

export type OrdersInStoreRefundLineItemRequest =
  typeof OrdersInStoreRefundLineItemRequestSchema.infer

export const OrdersInStoreRefundLineItemResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#ordersInStoreRefundLineItemResponse`".',
  ),
})

export type OrdersInStoreRefundLineItemResponse =
  typeof OrdersInStoreRefundLineItemResponseSchema.infer

export const OrdersListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#ordersListResponse`".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of orders.',
  ),
  'resources?': type(OrderSchema).array(),
})

export type OrdersListResponse = typeof OrdersListResponseSchema.infer

export const OrdersRefundItemRequestSchema = type({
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
})

export type OrdersRefundItemRequest = typeof OrdersRefundItemRequestSchema.infer

export const OrdersRefundItemResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#ordersRefundItemResponse`".',
  ),
})

export type OrdersRefundItemResponse = typeof OrdersRefundItemResponseSchema.infer

export const OrdersRefundOrderRequestSchema = type({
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
})

export type OrdersRefundOrderRequest = typeof OrdersRefundOrderRequestSchema.infer

export const OrdersRefundOrderResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#ordersRefundOrderResponse`".',
  ),
})

export type OrdersRefundOrderResponse = typeof OrdersRefundOrderResponseSchema.infer

export const OrdersRejectReturnLineItemRequestSchema = type({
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
})

export type OrdersRejectReturnLineItemRequest = typeof OrdersRejectReturnLineItemRequestSchema.infer

export const OrdersRejectReturnLineItemResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#ordersRejectReturnLineItemResponse`".',
  ),
})

export type OrdersRejectReturnLineItemResponse =
  typeof OrdersRejectReturnLineItemResponseSchema.infer

export const OrdersReturnRefundLineItemRequestSchema = type({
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
})

export type OrdersReturnRefundLineItemRequest = typeof OrdersReturnRefundLineItemRequestSchema.infer

export const OrdersReturnRefundLineItemResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#ordersReturnRefundLineItemResponse`".',
  ),
})

export type OrdersReturnRefundLineItemResponse =
  typeof OrdersReturnRefundLineItemResponseSchema.infer

export const OrdersSetLineItemMetadataRequestSchema = type({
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
})

export type OrdersSetLineItemMetadataRequest = typeof OrdersSetLineItemMetadataRequestSchema.infer

export const OrdersSetLineItemMetadataResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#ordersSetLineItemMetadataResponse`".',
  ),
})

export type OrdersSetLineItemMetadataResponse = typeof OrdersSetLineItemMetadataResponseSchema.infer

export const OrdersShipLineItemsRequestSchema = type({
  'lineItems?': type(OrderShipmentLineItemShipmentSchema).array().describe('Line items to ship.'),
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
})

export type OrdersShipLineItemsRequest = typeof OrdersShipLineItemsRequestSchema.infer

export const OrdersShipLineItemsResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#ordersShipLineItemsResponse`".',
  ),
})

export type OrdersShipLineItemsResponse = typeof OrdersShipLineItemsResponseSchema.infer

export const OrdersUpdateLineItemShippingDetailsRequestSchema = type({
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
})

export type OrdersUpdateLineItemShippingDetailsRequest =
  typeof OrdersUpdateLineItemShippingDetailsRequestSchema.infer

export const OrdersUpdateLineItemShippingDetailsResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#ordersUpdateLineItemShippingDetailsResponse`".',
  ),
})

export type OrdersUpdateLineItemShippingDetailsResponse =
  typeof OrdersUpdateLineItemShippingDetailsResponseSchema.infer

export const OrdersUpdateMerchantOrderIdRequestSchema = type({
  'merchantOrderId?': type('string').describe(
    'The merchant order id to be assigned to the order. Must be unique per merchant.',
  ),
  'operationId?': type('string').describe(
    'The ID of the operation. Unique across all operations for a given order.',
  ),
})

export type OrdersUpdateMerchantOrderIdRequest =
  typeof OrdersUpdateMerchantOrderIdRequestSchema.infer

export const OrdersUpdateMerchantOrderIdResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#ordersUpdateMerchantOrderIdResponse`".',
  ),
})

export type OrdersUpdateMerchantOrderIdResponse =
  typeof OrdersUpdateMerchantOrderIdResponseSchema.infer

export const OrdersUpdateShipmentRequestSchema = type({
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
})

export type OrdersUpdateShipmentRequest = typeof OrdersUpdateShipmentRequestSchema.infer

export const OrdersUpdateShipmentResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#ordersUpdateShipmentResponse`".',
  ),
})

export type OrdersUpdateShipmentResponse = typeof OrdersUpdateShipmentResponseSchema.infer

export const PauseBuyOnGoogleProgramRequestSchema = type({}).describe(
  'Request message for the PauseProgram method.',
)

export type PauseBuyOnGoogleProgramRequest = typeof PauseBuyOnGoogleProgramRequestSchema.infer

export const PickupCarrierServiceSchema = type({
  'carrierName?': type('string').describe(
    'The name of the pickup carrier (for example, `"UPS"`). Required.',
  ),
  'serviceName?': type('string').describe(
    'The name of the pickup service (for example, `"Access point"`). Required.',
  ),
})

export type PickupCarrierService = typeof PickupCarrierServiceSchema.infer

export const PickupServicesPickupServiceSchema = type({
  'carrierName?': type('string').describe(
    'The name of the carrier (for example, `"UPS"`). Always present.',
  ),
  'country?': type('string').describe(
    'The CLDR country code of the carrier (for example, "US"). Always present.',
  ),
  'serviceName?': type('string').describe(
    'The name of the pickup service (for example, `"Access point"`). Always present.',
  ),
})

export type PickupServicesPickupService = typeof PickupServicesPickupServiceSchema.infer

export const PosInventorySchema = type({
  'contentLanguage?': type('string').describe(
    'Required. The two-letter ISO 639-1 language code for the item.',
  ),
  'gtin?': type('string').describe('Global Trade Item Number.'),
  'itemId?': type('string').describe('Required. A unique identifier for the item.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#posInventory`"',
  ),
  'price?': PriceSchema.describe('Required. The current price of the item.'),
  'quantity?': type('string').describe('Required. The available quantity of the item.'),
  'storeCode?': type('string').describe(
    "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
  ),
  'targetCountry?': type('string').describe('Required. The CLDR territory code for the item.'),
  'timestamp?': type('string').describe('Required. The inventory timestamp, in ISO 8601 format.'),
}).describe('The absolute quantity of an item available at the given store.')

export type PosInventory = typeof PosInventorySchema.infer

export const PosSaleSchema = type({
  'contentLanguage?': type('string').describe(
    'Required. The two-letter ISO 639-1 language code for the item.',
  ),
  'gtin?': type('string').describe('Global Trade Item Number.'),
  'itemId?': type('string').describe('Required. A unique identifier for the item.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#posSale`"',
  ),
  'price?': PriceSchema.describe('Required. The price of the item.'),
  'quantity?': type('string').describe(
    'Required. The relative change of the available quantity. Negative for items returned.',
  ),
  'saleId?': type('string').describe('A unique ID to group items from the same sale event.'),
  'storeCode?': type('string').describe(
    "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
  ),
  'targetCountry?': type('string').describe('Required. The CLDR territory code for the item.'),
  'timestamp?': type('string').describe('Required. The inventory timestamp, in ISO 8601 format.'),
}).describe('The change of the available quantity of an item at the given store.')

export type PosSale = typeof PosSaleSchema.infer

export const PosStoreSchema = type({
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
}).describe('Store resource.')

export type PosStore = typeof PosStoreSchema.infer

export const PosCustomBatchRequestEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'An entry ID, unique within the batch request.',
  ),
  'inventory?': PosInventorySchema.describe(
    'The inventory to submit. This should be set only if the method is `inventory`.',
  ),
  'merchantId?': type('string').describe('The ID of the POS data provider.'),
  'method?': type('string').describe(
    'The method of the batch entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" - "`inventory`" - "`sale`" ',
  ),
  'sale?': PosSaleSchema.describe(
    'The sale information to submit. This should be set only if the method is `sale`.',
  ),
  'store?': PosStoreSchema.describe(
    'The store information to submit. This should be set only if the method is `insert`.',
  ),
  'storeCode?': type('string').describe(
    'The store code. This should be set only if the method is `delete` or `get`.',
  ),
  'targetMerchantId?': type('string').describe(
    'The ID of the account for which to get/submit data.',
  ),
})

export type PosCustomBatchRequestEntry = typeof PosCustomBatchRequestEntrySchema.infer

export const PosCustomBatchRequestSchema = type({
  'entries?': type(PosCustomBatchRequestEntrySchema)
    .array()
    .describe('The request entries to be processed in the batch.'),
})

export type PosCustomBatchRequest = typeof PosCustomBatchRequestSchema.infer

export const PosCustomBatchResponseEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The ID of the request entry to which this entry responds.',
  ),
  'errors?': ErrorsSchema.describe('A list of errors defined if, and only if, the request failed.'),
  'inventory?': PosInventorySchema.describe('The updated inventory information.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#posCustomBatchResponseEntry`"',
  ),
  'sale?': PosSaleSchema.describe('The updated sale information.'),
  'store?': PosStoreSchema.describe('The retrieved or updated store information.'),
})

export type PosCustomBatchResponseEntry = typeof PosCustomBatchResponseEntrySchema.infer

export const PosCustomBatchResponseSchema = type({
  'entries?': type(PosCustomBatchResponseEntrySchema)
    .array()
    .describe('The result of the execution of the batch requests.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#posCustomBatchResponse`".',
  ),
})

export type PosCustomBatchResponse = typeof PosCustomBatchResponseSchema.infer

export const PosInventoryRequestSchema = type({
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
  'targetCountry?': type('string').describe('Required. The CLDR territory code for the item.'),
  'timestamp?': type('string').describe('Required. The inventory timestamp, in ISO 8601 format.'),
})

export type PosInventoryRequest = typeof PosInventoryRequestSchema.infer

export const PosInventoryResponseSchema = type({
  'contentLanguage?': type('string').describe(
    'Required. The two-letter ISO 639-1 language code for the item.',
  ),
  'gtin?': type('string').describe('Global Trade Item Number.'),
  'itemId?': type('string').describe('Required. A unique identifier for the item.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#posInventoryResponse`".',
  ),
  'price?': PriceSchema.describe('Required. The current price of the item.'),
  'quantity?': type('string').describe('Required. The available quantity of the item.'),
  'storeCode?': type('string').describe(
    "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
  ),
  'targetCountry?': type('string').describe('Required. The CLDR territory code for the item.'),
  'timestamp?': type('string').describe('Required. The inventory timestamp, in ISO 8601 format.'),
})

export type PosInventoryResponse = typeof PosInventoryResponseSchema.infer

export const PosListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#posListResponse`".',
  ),
  'resources?': type(PosStoreSchema).array(),
})

export type PosListResponse = typeof PosListResponseSchema.infer

export const PosSaleRequestSchema = type({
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
  'targetCountry?': type('string').describe('Required. The CLDR territory code for the item.'),
  'timestamp?': type('string').describe('Required. The inventory timestamp, in ISO 8601 format.'),
})

export type PosSaleRequest = typeof PosSaleRequestSchema.infer

export const PosSaleResponseSchema = type({
  'contentLanguage?': type('string').describe(
    'Required. The two-letter ISO 639-1 language code for the item.',
  ),
  'gtin?': type('string').describe('Global Trade Item Number.'),
  'itemId?': type('string').describe('Required. A unique identifier for the item.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#posSaleResponse`".',
  ),
  'price?': PriceSchema.describe('Required. The price of the item.'),
  'quantity?': type('string').describe(
    'Required. The relative change of the available quantity. Negative for items returned.',
  ),
  'saleId?': type('string').describe('A unique ID to group items from the same sale event.'),
  'storeCode?': type('string').describe(
    "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
  ),
  'targetCountry?': type('string').describe('Required. The CLDR territory code for the item.'),
  'timestamp?': type('string').describe('Required. The inventory timestamp, in ISO 8601 format.'),
})

export type PosSaleResponse = typeof PosSaleResponseSchema.infer

export const PostalCodeRangeSchema = type({
  'postalCodeRangeBegin?': type('string').describe(
    'A postal code or a pattern of the form `prefix*` denoting the inclusive lower bound of the range defining the area. Examples values: `"94108"`, `"9410*"`, `"9*"`. Required.',
  ),
  'postalCodeRangeEnd?': type('string').describe(
    'A postal code or a pattern of the form `prefix*` denoting the inclusive upper bound of the range defining the area. It must have the same length as `postalCodeRangeBegin`: if `postalCodeRangeBegin` is a postal code then `postalCodeRangeEnd` must be a postal code too; if `postalCodeRangeBegin` is a pattern then `postalCodeRangeEnd` must be a pattern with the same prefix length. Optional: if not set, then the area is defined as being all the postal codes matching `postalCodeRangeBegin`.',
  ),
})

export type PostalCodeRange = typeof PostalCodeRangeSchema.infer

export const PostalCodeGroupSchema = type({
  'country?': type('string').describe(
    'The CLDR territory code of the country the postal code group applies to. Required.',
  ),
  'name?': type('string').describe(
    'The name of the postal code group, referred to in headers. Required.',
  ),
  'postalCodeRanges?': type(PostalCodeRangeSchema)
    .array()
    .describe('A range of postal codes. Required.'),
})

export type PostalCodeGroup = typeof PostalCodeGroupSchema.infer

export const PriceCompetitivenessSchema = type({
  'benchmarkPriceCurrencyCode?': type('string').describe(
    'The price benchmark currency (ISO 4217 code).',
  ),
  'benchmarkPriceMicros?': type('string').describe(
    "The latest available price benchmark in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) for the product's catalog in the benchmark country.",
  ),
  'countryCode?': type('string').describe('The country of the price benchmark (ISO 3166 code).'),
}).describe(
  'Price competitiveness fields requested by the merchant in the query. Field values are only set if the merchant queries `PriceCompetitivenessProductView`. https://support.google.com/merchants/answer/9626903',
)

export type PriceCompetitiveness = typeof PriceCompetitivenessSchema.infer

export const PriceInsightsSchema = type({
  'predictedClicksChangeFraction?': type('number').describe(
    'The predicted change in clicks as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in clicks.',
  ),
  'predictedConversionsChangeFraction?': type('number').describe(
    'The predicted change in conversions as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in conversions).',
  ),
  'predictedGrossProfitChangeFraction?': type('number').describe(
    'The predicted change in gross profit as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in gross profit.',
  ),
  'predictedImpressionsChangeFraction?': type('number').describe(
    'The predicted change in impressions as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in impressions.',
  ),
  'predictedMonthlyGrossProfitChangeCurrencyCode?': type('string').describe(
    'The predicted monthly gross profit change currency (ISO 4217 code).',
  ),
  'predictedMonthlyGrossProfitChangeMicros?': type('string').describe(
    'The predicted change in gross profit in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) after introducing the suggested price for a month compared to current active price.',
  ),
  'suggestedPriceCurrencyCode?': type('string').describe(
    'The suggested price currency (ISO 4217 code).',
  ),
  'suggestedPriceMicros?': type('string').describe(
    'The latest suggested price in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) for the product.',
  ),
}).describe(
  'Price insights fields requested by the merchant in the query. Field values are only set if the merchant queries `PriceInsightsProductView`. https://support.google.com/merchants/answer/11916926',
)

export type PriceInsights = typeof PriceInsightsSchema.infer

export const ProductProductDetailSchema = type({
  'attributeName?': type('string').describe('The name of the product detail.'),
  'attributeValue?': type('string').describe('The value of the product detail.'),
  'sectionName?': type('string').describe(
    'The section header used to group a set of product details.',
  ),
})

export type ProductProductDetail = typeof ProductProductDetailSchema.infer

export const ProductDimensionSchema = type({
  'unit?': type('string').describe(
    'Required. The length units. Acceptable values are: - "`in`" - "`cm`" ',
  ),
  'value?': type('number').describe(
    'Required. The length value represented as a number. The value can have a maximum precision of four decimal places.',
  ),
})

export type ProductDimension = typeof ProductDimensionSchema.infer

export const ProductWeightSchema = type({
  'unit?': type('string').describe(
    'Required. The weight unit. Acceptable values are: - "`g`" - "`kg`" - "`oz`" - "`lb`" ',
  ),
  'value?': type('number').describe(
    'Required. The weight represented as a number. The weight can have a maximum precision of four decimal places.',
  ),
})

export type ProductWeight = typeof ProductWeightSchema.infer

export const ProductShippingSchema = type({
  'country?': type('string').describe(
    'The CLDR territory code of the country to which an item will ship.',
  ),
  'locationGroupName?': type('string').describe(
    'The location where the shipping is applicable, represented by a location group name.',
  ),
  'locationId?': type('string').describe(
    'The numeric ID of a location that the shipping rate applies to as defined in the Google Ads API.',
  ),
  'maxHandlingTime?': type('string').describe(
    "Maximum handling time (inclusive) between when the order is received and shipped in business days. 0 means that the order is shipped on the same day as it's received if it happens before the cut-off time. Both maxHandlingTime and maxTransitTime are required if providing shipping speeds.",
  ),
  'maxTransitTime?': type('string').describe(
    "Maximum transit time (inclusive) between when the order has shipped and when it's delivered in business days. 0 means that the order is delivered on the same day as it ships. Both maxHandlingTime and maxTransitTime are required if providing shipping speeds.",
  ),
  'minHandlingTime?': type('string').describe(
    "Minimum handling time (inclusive) between when the order is received and shipped in business days. 0 means that the order is shipped on the same day as it's received if it happens before the cut-off time. minHandlingTime can only be present together with maxHandlingTime; but it's not required if maxHandlingTime is present.",
  ),
  'minTransitTime?': type('string').describe(
    "Minimum transit time (inclusive) between when the order has shipped and when it's delivered in business days. 0 means that the order is delivered on the same day as it ships. minTransitTime can only be present together with maxTransitTime; but it's not required if maxTransitTime is present.",
  ),
  'postalCode?': type('string').describe(
    'The postal code range that the shipping rate applies to, represented by a postal code, a postal code prefix followed by a * wildcard, a range between two postal codes or two postal code prefixes of equal length.',
  ),
  'price?': PriceSchema.describe('Fixed shipping price, represented as a number.'),
  'region?': type('string').describe('The geographic region to which a shipping rate applies.'),
  'service?': type('string').describe(
    'A free-form description of the service class or delivery speed.',
  ),
})

export type ProductShipping = typeof ProductShippingSchema.infer

export const ProductShippingDimensionSchema = type({
  'unit?': type('string').describe('The unit of value.'),
  'value?': type('number').describe(
    'The dimension of the product used to calculate the shipping cost of the item.',
  ),
})

export type ProductShippingDimension = typeof ProductShippingDimensionSchema.infer

export const ProductShippingWeightSchema = type({
  'unit?': type('string').describe('The unit of value.'),
  'value?': type('number').describe(
    'The weight of the product used to calculate the shipping cost of the item.',
  ),
})

export type ProductShippingWeight = typeof ProductShippingWeightSchema.infer

export const ProductSubscriptionCostSchema = type({
  'amount?': PriceSchema.describe('The amount the buyer has to pay per subscription period.'),
  'period?': type('string').describe('The type of subscription period.'),
  'periodLength?': type('string').describe(
    'The number of subscription periods the buyer has to pay.',
  ),
})

export type ProductSubscriptionCost = typeof ProductSubscriptionCostSchema.infer

export const ProductTaxSchema = type({
  'country?': type('string').describe(
    'The country within which the item is taxed, specified as a CLDR territory code.',
  ),
  'locationId?': type('string').describe(
    'The numeric ID of a location that the tax rate applies to as defined in the Google Ads API.',
  ),
  'postalCode?': type('string').describe(
    'The postal code range that the tax rate applies to, represented by a ZIP code, a ZIP code prefix using * wildcard, a range between two ZIP codes or two ZIP code prefixes of equal length. Examples: 94114, 94*, 94002-95460, 94*-95*.',
  ),
  'rate?': type('number').describe('The percentage of tax rate that applies to the item price.'),
  'region?': type('string').describe('The geographic region to which the tax rate applies.'),
  'taxShip?': type('boolean').describe('Should be set to true if tax is charged on shipping.'),
})

export type ProductTax = typeof ProductTaxSchema.infer

export const ProductUnitPricingBaseMeasureSchema = type({
  'unit?': type('string').describe('The unit of the denominator.'),
  'value?': type('string').describe('The denominator of the unit price.'),
})

export type ProductUnitPricingBaseMeasure = typeof ProductUnitPricingBaseMeasureSchema.infer

export const ProductUnitPricingMeasureSchema = type({
  'unit?': type('string').describe('The unit of the measure.'),
  'value?': type('number').describe('The measure of an item.'),
})

export type ProductUnitPricingMeasure = typeof ProductUnitPricingMeasureSchema.infer

export const ProductSchema = type({
  'additionalImageLinks?': type('string[]').describe('Additional URLs of images of the item.'),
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
  'costOfGoodsSold?': PriceSchema.describe('Cost of goods sold. Used for gross profit reporting.'),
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
  'displayAdsValue?': type('number').describe('Offer margin for dynamic remarketing campaigns.'),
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
  'link?': type('string').describe("URL directly linking to your item's page on your website."),
  'linkTemplate?': type('string').describe('URL template for merchant hosted local storefront.'),
  'loyaltyPoints?': LoyaltyPointsSchema.describe(
    'Loyalty points that users receive after purchasing the item. Japan only.',
  ),
  'material?': type('string').describe('The material of which the item is made.'),
  'maxEnergyEfficiencyClass?': type('string').describe(
    'The energy efficiency class as defined in EU directive 2010/30/EU.',
  ),
  'maxHandlingTime?': type('string').describe('Maximal product handling time (in business days).'),
  'minEnergyEfficiencyClass?': type('string').describe(
    'The energy efficiency class as defined in EU directive 2010/30/EU.',
  ),
  'minHandlingTime?': type('string').describe('Minimal product handling time (in business days).'),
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
  'shippingHeight?': ProductShippingDimensionSchema.describe('Height of the item for shipping.'),
  'shippingLabel?': type('string').describe(
    'The shipping label of the product, used to group product in account-level shipping rules.',
  ),
  'shippingLength?': ProductShippingDimensionSchema.describe('Length of the item for shipping.'),
  'shippingWeight?': ProductShippingWeightSchema.describe('Weight of the item for shipping.'),
  'shippingWidth?': ProductShippingDimensionSchema.describe('Width of the item for shipping.'),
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
}).describe(
  ' Required product attributes are primarily defined by the product data specification. See the Product Data Specification Help Center article for information. Product data. After inserting, updating, or deleting a product, it may take several minutes before changes take effect.',
)

export type Product = typeof ProductSchema.infer

export const ProductClusterSchema = type({
  'brand?': type('string').describe('Brand of the product cluster.'),
  'brandInventoryStatus?': type(
    "'INVENTORY_STATUS_UNSPECIFIED' | 'IN_STOCK' | 'OUT_OF_STOCK' | 'NOT_IN_INVENTORY'",
  ).describe(
    "Tells if there is at least one product of the brand currently `IN_STOCK` in your product feed across multiple countries, all products are `OUT_OF_STOCK` in your product feed, or `NOT_IN_INVENTORY`. The field doesn't take the Best Sellers report country filter into account.",
  ),
  'categoryL1?': type('string').describe(
    "Product category (1st level) of the product cluster, represented in Google's product taxonomy.",
  ),
  'categoryL2?': type('string').describe(
    "Product category (2nd level) of the product cluster, represented in Google's product taxonomy.",
  ),
  'categoryL3?': type('string').describe(
    "Product category (3rd level) of the product cluster, represented in Google's product taxonomy.",
  ),
  'categoryL4?': type('string').describe(
    "Product category (4th level) of the product cluster, represented in Google's product taxonomy.",
  ),
  'categoryL5?': type('string').describe(
    "Product category (5th level) of the product cluster, represented in Google's product taxonomy.",
  ),
  'inventoryStatus?': type(
    "'INVENTORY_STATUS_UNSPECIFIED' | 'IN_STOCK' | 'OUT_OF_STOCK' | 'NOT_IN_INVENTORY'",
  ).describe(
    "Tells whether the product cluster is `IN_STOCK` in your product feed across multiple countries, `OUT_OF_STOCK` in your product feed, or `NOT_IN_INVENTORY` at all. The field doesn't take the Best Sellers report country filter into account.",
  ),
  'title?': type('string').describe('Title of the product cluster.'),
  'variantGtins?': type('string[]').describe('GTINs of example variants of the product cluster.'),
}).describe(
  "Product cluster fields. A product cluster is a grouping for different offers that represent the same product. Values are only set for fields requested explicitly in the request's search query.",
)

export type ProductCluster = typeof ProductClusterSchema.infer

export const ProductDeliveryTimeAreaDeliveryTimeDeliveryTimeSchema = type({
  'maxHandlingTimeDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Required. The maximum number of business days (inclusive) between when an order is placed and when the product ships. If a product ships in the same day, set this value to 0.',
  ),
  'maxTransitTimeDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Required. The maximum number of business days (inclusive) between when the product ships and when the product is delivered.',
  ),
  'minHandlingTimeDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Required. The minimum number of business days (inclusive) between when an order is placed and when the product ships. If a product ships in the same day, set this value to 0.',
  ),
  'minTransitTimeDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Required. The minimum number of business days (inclusive) between when the product ships and when the product is delivered.',
  ),
}).describe('A delivery time for this product.')

export type ProductDeliveryTimeAreaDeliveryTimeDeliveryTime =
  typeof ProductDeliveryTimeAreaDeliveryTimeDeliveryTimeSchema.infer

export const ProductDeliveryTimeAreaDeliveryTimeSchema = type({
  'deliveryArea?': DeliveryAreaSchema.describe(
    'Required. The delivery area associated with `deliveryTime` for this product.',
  ),
  'deliveryTime?': ProductDeliveryTimeAreaDeliveryTimeDeliveryTimeSchema.describe(
    'Required. The delivery time associated with `deliveryArea` for this product.',
  ),
}).describe('A pairing of `DeliveryArea` associated with a `DeliveryTime` for this product.')

export type ProductDeliveryTimeAreaDeliveryTime =
  typeof ProductDeliveryTimeAreaDeliveryTimeSchema.infer

export const ProductIdSchema = type({
  'productId?': type('string').describe(
    'The Content API ID of the product, in the form `channel:contentLanguage:targetCountry:offerId`.',
  ),
}).describe('The Content API ID of the product.')

export type ProductId = typeof ProductIdSchema.infer

export const ProductDeliveryTimeSchema = type({
  'areaDeliveryTimes?': type(ProductDeliveryTimeAreaDeliveryTimeSchema)
    .array()
    .describe(
      'Required. A set of associations between `DeliveryArea` and `DeliveryTime` entries. The total number of `areaDeliveryTimes` can be at most 100.',
    ),
  'productId?': ProductIdSchema.describe('Required. The `id` of the product.'),
}).describe(
  'The estimated days to deliver a product after an order is placed. Only authorized shipping signals partners working with a merchant can use this resource. Merchants should use the [`products`](https://developers.google.com/shopping-content/reference/rest/v2.1/products#productshipping) resource instead.',
)

export type ProductDeliveryTime = typeof ProductDeliveryTimeSchema.infer

export const ProductStatusDestinationStatusSchema = type({
  'approvedCountries?': type('string[]').describe(
    'List of country codes (ISO 3166-1 alpha-2) where the offer is approved.',
  ),
  'destination?': type('string').describe('The name of the destination'),
  'disapprovedCountries?': type('string[]').describe(
    'List of country codes (ISO 3166-1 alpha-2) where the offer is disapproved.',
  ),
  'pendingCountries?': type('string[]').describe(
    'List of country codes (ISO 3166-1 alpha-2) where the offer is pending approval.',
  ),
  'status?': type('string').describe(
    'Destination approval status in `targetCountry` of the offer.',
  ),
})

export type ProductStatusDestinationStatus = typeof ProductStatusDestinationStatusSchema.infer

export const ProductStatusItemLevelIssueSchema = type({
  'applicableCountries?': type('string[]').describe(
    'List of country codes (ISO 3166-1 alpha-2) where issue applies to the offer.',
  ),
  'attributeName?': type('string').describe(
    "The attribute's name, if the issue is caused by a single attribute.",
  ),
  'code?': type('string').describe('The error code of the issue.'),
  'description?': type('string').describe('A short issue description in English.'),
  'destination?': type('string').describe('The destination the issue applies to.'),
  'detail?': type('string').describe('A detailed issue description in English.'),
  'documentation?': type('string').describe(
    'The URL of a web page to help with resolving this issue.',
  ),
  'resolution?': type('string').describe('Whether the issue can be resolved by the merchant.'),
  'servability?': type('string').describe('How this issue affects serving of the offer.'),
})

export type ProductStatusItemLevelIssue = typeof ProductStatusItemLevelIssueSchema.infer

export const ProductStatusSchema = type({
  'creationDate?': type('string').describe(
    'Date on which the item has been created, in ISO 8601 format.',
  ),
  'destinationStatuses?': type(ProductStatusDestinationStatusSchema)
    .array()
    .describe('The intended destinations for the product.'),
  'googleExpirationDate?': type('string').describe(
    'Date on which the item expires in Google Shopping, in ISO 8601 format.',
  ),
  'itemLevelIssues?': type(ProductStatusItemLevelIssueSchema)
    .array()
    .describe('A list of all issues associated with the product.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#productStatus`"',
  ),
  'lastUpdateDate?': type('string').describe(
    'Date on which the item has been last updated, in ISO 8601 format.',
  ),
  'link?': type('string').describe('The link to the product.'),
  'productId?': type('string').describe('The ID of the product for which status is reported.'),
  'title?': type('string').describe('The title of the product.'),
}).describe(
  'The status of a product, that is, information about a product computed asynchronously.',
)

export type ProductStatus = typeof ProductStatusSchema.infer

export const ProductViewItemIssueItemIssueTypeSchema = type({
  'canonicalAttribute?': type('string').describe(
    'Canonical attribute name for attribute-specific issues.',
  ),
}).describe('Type of the item issue.')

export type ProductViewItemIssueItemIssueType = typeof ProductViewItemIssueItemIssueTypeSchema.infer

export const ProductViewItemIssueIssueSeverityPerDestinationSchema = type({
  'demotedCountries?': type('string[]').describe('List of demoted countries in the destination.'),
  'destination?': type('string').describe('Issue destination.'),
  'disapprovedCountries?': type('string[]').describe(
    'List of disapproved countries in the destination.',
  ),
}).describe('Issue severity for all affected regions in a destination.')

export type ProductViewItemIssueIssueSeverityPerDestination =
  typeof ProductViewItemIssueIssueSeverityPerDestinationSchema.infer

export const ProductViewItemIssueItemIssueSeveritySchema = type({
  'aggregatedSeverity?': type(
    "'AGGREGATED_ISSUE_SEVERITY_UNSPECIFIED' | 'DISAPPROVED' | 'DEMOTED' | 'PENDING'",
  ).describe('Severity of an issue aggregated for destination.'),
  'severityPerDestination?': type(ProductViewItemIssueIssueSeverityPerDestinationSchema)
    .array()
    .describe('Item issue severity for every destination.'),
}).describe('Severity of an issue per destination in a region, and aggregated severity.')

export type ProductViewItemIssueItemIssueSeverity =
  typeof ProductViewItemIssueItemIssueSeveritySchema.infer

export const ProductViewItemIssueSchema = type({
  'issueType?': ProductViewItemIssueItemIssueTypeSchema.describe('Item issue type.'),
  'resolution?': type("'UNKNOWN' | 'MERCHANT_ACTION' | 'PENDING_PROCESSING'").describe(
    'Item issue resolution.',
  ),
  'severity?': ProductViewItemIssueItemIssueSeveritySchema.describe('Item issue severity.'),
}).describe('Item issue associated with the product.')

export type ProductViewItemIssue = typeof ProductViewItemIssueSchema.infer

export const ProductViewSchema = type({
  'aggregatedDestinationStatus?': type(
    "'AGGREGATED_STATUS_UNSPECIFIED' | 'NOT_ELIGIBLE_OR_DISAPPROVED' | 'PENDING' | 'ELIGIBLE_LIMITED' | 'ELIGIBLE'",
  ).describe('Aggregated destination status.'),
  'availability?': type('string').describe('Availability of the product.'),
  'brand?': type('string').describe('Brand of the product.'),
  'categoryL1?': type('string').describe(
    "First level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
  ),
  'categoryL2?': type('string').describe(
    "Second level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
  ),
  'categoryL3?': type('string').describe(
    "Third level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
  ),
  'categoryL4?': type('string').describe(
    "Fourth level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
  ),
  'categoryL5?': type('string').describe(
    "Fifth level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
  ),
  'channel?': type("'CHANNEL_UNSPECIFIED' | 'LOCAL' | 'ONLINE'").describe(
    'Channel of the product (online versus local).',
  ),
  'condition?': type('string').describe('Condition of the product.'),
  'creationTime?': type('string').describe(
    'The time the merchant created the product in timestamp seconds.',
  ),
  'currencyCode?': type('string').describe(
    'Product price currency code (for example, ISO 4217). Absent if product price is not available.',
  ),
  'expirationDate?': DateSchema.describe(
    'Expiration date for the product. Specified on insertion.',
  ),
  'gtin?': type('string[]').describe('GTIN of the product.'),
  'id?': type('string').describe(
    'The REST ID of the product, in the form of channel:contentLanguage:targetCountry:offerId. Content API methods that operate on products take this as their productId parameter. Should always be included in the SELECT clause.',
  ),
  'itemGroupId?': type('string').describe(
    'Item group ID provided by the merchant for grouping variants together.',
  ),
  'itemIssues?': type(ProductViewItemIssueSchema)
    .array()
    .describe('List of item issues for the product.'),
  'languageCode?': type('string').describe('Language code of the product in BCP 47 format.'),
  'offerId?': type('string').describe('Merchant-provided id of the product.'),
  'priceMicros?': type('string').describe(
    'Product price specified as micros (1 millionth of a standard unit, 1 USD = 1000000 micros) in the product currency. Absent in case the information about the price of the product is not available.',
  ),
  'productTypeL1?': type('string').describe(
    "First level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
  ),
  'productTypeL2?': type('string').describe(
    "Second level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
  ),
  'productTypeL3?': type('string').describe(
    "Third level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
  ),
  'productTypeL4?': type('string').describe(
    "Fourth level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
  ),
  'productTypeL5?': type('string').describe(
    "Fifth level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
  ),
  'shippingLabel?': type('string').describe('The normalized shipping label specified in the feed'),
  'title?': type('string').describe('Title of the product.'),
}).describe(
  "Product fields. Values are only set for fields requested explicitly in the request's search query.",
)

export type ProductView = typeof ProductViewSchema.infer

export const ProductsCustomBatchRequestEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'An entry ID, unique within the batch request.',
  ),
  'feedId?': type('string').describe(
    'The Content API Supplemental Feed ID. If present then product insertion or deletion applies to a supplemental feed instead of primary Content API feed.',
  ),
  'merchantId?': type('string').describe('The ID of the managing account.'),
  'method?': type('string').describe(
    'The method of the batch entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" - "`update`" ',
  ),
  'product?': ProductSchema.describe(
    "The product to insert or update. Only required if the method is `insert` or `update`. If the `update` method is used with `updateMask` only to delete a field, then this isn't required. For example, setting `salePrice` on the `updateMask` and not providing a `product` will result in an existing sale price on the product specified by `productId` being deleted.",
  ),
  'productId?': type('string').describe(
    'The ID of the product to get or mutate. Only defined if the method is `get`, `delete`, or `update`.',
  ),
  'updateMask?': type('string').describe(
    'The comma-separated list of product attributes to be updated. Example: `"title,salePrice"`. Attributes specified in the update mask without a value specified in the body will be deleted from the product. *You must specify the update mask to delete attributes.* Only top-level product attributes can be updated. If not defined, product attributes with set values will be updated and other attributes will stay unchanged. Only defined if the method is `update`.',
  ),
}).describe('A batch entry encoding a single non-batch products request.')

export type ProductsCustomBatchRequestEntry = typeof ProductsCustomBatchRequestEntrySchema.infer

export const ProductsCustomBatchRequestSchema = type({
  'entries?': type(ProductsCustomBatchRequestEntrySchema)
    .array()
    .describe('The request entries to be processed in the batch.'),
})

export type ProductsCustomBatchRequest = typeof ProductsCustomBatchRequestSchema.infer

export const ProductsCustomBatchResponseEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The ID of the request entry this entry responds to.',
  ),
  'errors?': ErrorsSchema.describe(
    'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#productsCustomBatchResponseEntry`"',
  ),
  'product?': ProductSchema.describe(
    'The inserted product. Only defined if the method is `insert` and if the request was successful.',
  ),
}).describe('A batch entry encoding a single non-batch products response.')

export type ProductsCustomBatchResponseEntry = typeof ProductsCustomBatchResponseEntrySchema.infer

export const ProductsCustomBatchResponseSchema = type({
  'entries?': type(ProductsCustomBatchResponseEntrySchema)
    .array()
    .describe('The result of the execution of the batch requests.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#productsCustomBatchResponse`".',
  ),
})

export type ProductsCustomBatchResponse = typeof ProductsCustomBatchResponseSchema.infer

export const ProductsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#productsListResponse`".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of products.',
  ),
  'resources?': type(ProductSchema).array(),
})

export type ProductsListResponse = typeof ProductsListResponseSchema.infer

export const ProductstatusesCustomBatchRequestEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'An entry ID, unique within the batch request.',
  ),
  'destinations?': type('string[]').describe(
    'If set, only issues for the specified destinations are returned, otherwise only issues for the Shopping destination.',
  ),
  'includeAttributes?': type('boolean').describe(
    'Deprecated: Setting this field has no effect and attributes are never included.',
  ),
  'merchantId?': type('string').describe('The ID of the managing account.'),
  'method?': type('string').describe(
    'The method of the batch entry. Acceptable values are: - "`get`" ',
  ),
  'productId?': type('string').describe('The ID of the product whose status to get.'),
}).describe('A batch entry encoding a single non-batch productstatuses request.')

export type ProductstatusesCustomBatchRequestEntry =
  typeof ProductstatusesCustomBatchRequestEntrySchema.infer

export const ProductstatusesCustomBatchRequestSchema = type({
  'entries?': type(ProductstatusesCustomBatchRequestEntrySchema)
    .array()
    .describe('The request entries to be processed in the batch.'),
})

export type ProductstatusesCustomBatchRequest = typeof ProductstatusesCustomBatchRequestSchema.infer

export const ProductstatusesCustomBatchResponseEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The ID of the request entry this entry responds to.',
  ),
  'errors?': ErrorsSchema.describe(
    'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#productstatusesCustomBatchResponseEntry`"',
  ),
  'productStatus?': ProductStatusSchema.describe(
    'The requested product status. Only defined if the request was successful.',
  ),
}).describe('A batch entry encoding a single non-batch productstatuses response.')

export type ProductstatusesCustomBatchResponseEntry =
  typeof ProductstatusesCustomBatchResponseEntrySchema.infer

export const ProductstatusesCustomBatchResponseSchema = type({
  'entries?': type(ProductstatusesCustomBatchResponseEntrySchema)
    .array()
    .describe('The result of the execution of the batch requests.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#productstatusesCustomBatchResponse`".',
  ),
})

export type ProductstatusesCustomBatchResponse =
  typeof ProductstatusesCustomBatchResponseSchema.infer

export const ProductstatusesListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#productstatusesListResponse`".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of products statuses.',
  ),
  'resources?': type(ProductStatusSchema).array(),
})

export type ProductstatusesListResponse = typeof ProductstatusesListResponseSchema.infer

export const TimePeriodSchema = type({
  'endTime?': type('string').describe('The ending timestamp.'),
  'startTime?': type('string').describe('The starting timestamp.'),
}).describe('A message that represents a time period.')

export type TimePeriod = typeof TimePeriodSchema.infer

export const PromotionPromotionStatusDestinationStatusSchema = type({
  'destination?': type('string').describe('The name of the destination.'),
  'status?': type(
    "'STATE_UNSPECIFIED' | 'IN_REVIEW' | 'REJECTED' | 'LIVE' | 'STOPPED' | 'EXPIRED' | 'PENDING'",
  ).describe('The status for the specified destination.'),
}).describe('The destination status of the promotion.')

export type PromotionPromotionStatusDestinationStatus =
  typeof PromotionPromotionStatusDestinationStatusSchema.infer

export const PromotionPromotionStatusPromotionIssueSchema = type({
  'code?': type('string').describe('Code of the issue.'),
  'detail?': type('string').describe('Explanation of the issue.'),
}).describe('The issue associated with the promotion.')

export type PromotionPromotionStatusPromotionIssue =
  typeof PromotionPromotionStatusPromotionIssueSchema.infer

export const PromotionPromotionStatusSchema = type({
  'creationDate?': type('string').describe(
    'Date on which the promotion has been created in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
  ),
  'destinationStatuses?': type(PromotionPromotionStatusDestinationStatusSchema)
    .array()
    .describe('The intended destinations for the promotion.'),
  'lastUpdateDate?': type('string').describe(
    'Date on which the promotion status has been last updated in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
  ),
  'promotionIssue?': type(PromotionPromotionStatusPromotionIssueSchema)
    .array()
    .describe('A list of issues associated with the promotion.'),
}).describe('The status of the promotion.')

export type PromotionPromotionStatus = typeof PromotionPromotionStatusSchema.infer

export const PromotionSchema = type({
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
  'itemGroupId?': type('string[]').describe('Product filter by item group ID for the promotion.'),
  'itemGroupIdExclusion?': type('string[]').describe(
    'Product filter by item group ID exclusion for the promotion.',
  ),
  'itemId?': type('string[]').describe('Product filter by item ID for the promotion.'),
  'itemIdExclusion?': type('string[]').describe(
    'Product filter by item ID exclusion for the promotion.',
  ),
  'limitQuantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum purchase quantity for the promotion.',
  ),
  'limitValue?': PriceAmountSchema.describe('Maximum purchase value for the promotion.'),
  'longTitle?': type('string').describe('Required. Long title for the promotion.'),
  'minimumPurchaseAmount?': PriceAmountSchema.describe(
    'Minimum purchase amount for the promotion.',
  ),
  'minimumPurchaseQuantity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Minimum purchase quantity for the promotion.'),
  'moneyBudget?': PriceAmountSchema.describe('Cost cap for the promotion.'),
  'moneyOffAmount?': PriceAmountSchema.describe('The money off amount offered in the promotion.'),
  'offerType?': type("'OFFER_TYPE_UNSPECIFIED' | 'NO_CODE' | 'GENERIC_CODE'").describe(
    'Required. Type of the promotion.',
  ),
  'orderLimit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Order limit for the promotion.',
  ),
  'percentOff?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The percentage discount offered in the promotion.',
  ),
  'productApplicability?': type(
    "'PRODUCT_APPLICABILITY_UNSPECIFIED' | 'ALL_PRODUCTS' | 'SPECIFIC_PRODUCTS'",
  ).describe(
    'Required. Applicability of the promotion to either all products or only specific products.',
  ),
  'productType?': type('string[]').describe('Product filter by product type for the promotion.'),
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
    .describe('Required. Redemption channel for the promotion. At least one channel is required.'),
  'shippingServiceNames?': type('string[]').describe('Shipping service names for the promotion.'),
  'storeApplicability?': type(
    "'STORE_APPLICABILITY_UNSPECIFIED' | 'ALL_STORES' | 'SPECIFIC_STORES'",
  ).describe(
    'Whether the promotion applies to all stores, or only specified stores. Local Inventory ads promotions throw an error if no store applicability is included. An INVALID_ARGUMENT error is thrown if store_applicability is set to ALL_STORES and store_code or score_code_exclusion is set to a value.',
  ),
  'storeCode?': type('string[]').describe('Store codes to include for the promotion.'),
  'storeCodeExclusion?': type('string[]').describe('Store codes to exclude for the promotion.'),
  'targetCountry?': type('string').describe(
    'Required. The target country used as part of the unique identifier. Can be `AU`, `CA`, `DE`, `FR`, `GB`, `IN`, `US`, `BR`, `ES`, `NL`, `JP`, `IT` or `KR`.',
  ),
}).describe(
  'Represents a promotion. See the following articles for more details. * [Promotions feed specification](https://support.google.com/merchants/answer/2906014) * [Local promotions feed specification](https://support.google.com/merchants/answer/10146130) * [Promotions on Buy on Google product data specification](https://support.google.com/merchants/answer/9173673)',
)

export type Promotion = typeof PromotionSchema.infer

export const PubsubNotificationSettingsSchema = type({
  'cloudTopicName?': type('string').describe(
    'Cloud pub/sub topic to which notifications are sent (read-only).',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#pubsubNotificationSettings`"',
  ),
  'registeredEvents?': type('string[]').describe(
    'List of event types. Acceptable values are: - "`orderPendingShipment`" ',
  ),
}).describe(
  'Settings for Pub/Sub notifications, all methods require that the caller is a direct user of the merchant center account.',
)

export type PubsubNotificationSettings = typeof PubsubNotificationSettingsSchema.infer

export const ValueSchema = type({
  'carrierRateName?': type('string').describe(
    'The name of a carrier rate referring to a carrier rate defined in the same rate group. Can only be set if all other fields are not set.',
  ),
  'flatRate?': PriceSchema.describe(
    'A flat rate. Can only be set if all other fields are not set.',
  ),
  'noShipping?': type('boolean').describe(
    "If true, then the product can't ship. Must be true when set, can only be set if all other fields are not set.",
  ),
  'pricePercentage?': type('string').describe(
    'A percentage of the price represented as a number in decimal notation (for example, `"5.4"`). Can only be set if all other fields are not set.',
  ),
  'subtableName?': type('string').describe(
    'The name of a subtable. Can only be set in table cells (not for single values), and only if all other fields are not set.',
  ),
}).describe(
  "The single value of a rate group or the value of a rate group table's cell. Exactly one of `noShipping`, `flatRate`, `pricePercentage`, `carrierRateName`, `subtableName` must be set.",
)

export type Value = typeof ValueSchema.infer

export const RowSchema = type({
  'cells?': type(ValueSchema)
    .array()
    .describe(
      'The list of cells that constitute the row. Must have the same length as `columnHeaders` for two-dimensional tables, a length of 1 for one-dimensional tables. Required.',
    ),
})

export type Row = typeof RowSchema.infer

export const TableSchema = type({
  'columnHeaders?': HeadersSchema.describe(
    "Headers of the table's columns. Optional: if not set then the table has only one dimension.",
  ),
  'name?': type('string').describe(
    'Name of the table. Required for subtables, ignored for the main table.',
  ),
  'rowHeaders?': HeadersSchema.describe("Headers of the table's rows. Required."),
  'rows?': type(RowSchema)
    .array()
    .describe(
      'The list of rows that constitute the table. Must have the same length as `rowHeaders`. Required.',
    ),
})

export type Table = typeof TableSchema.infer

export const RateGroupSchema = type({
  'applicableShippingLabels?': type('string[]').describe(
    'A list of shipping labels defining the products to which this rate group applies to. This is a disjunction: only one of the labels has to match for the rate group to apply. May only be empty for the last rate group of a service. Required.',
  ),
  'carrierRates?': type(CarrierRateSchema)
    .array()
    .describe('A list of carrier rates that can be referred to by `mainTable` or `singleValue`.'),
  'mainTable?': TableSchema.describe(
    'A table defining the rate group, when `singleValue` is not expressive enough. Can only be set if `singleValue` is not set.',
  ),
  'name?': type('string').describe(
    'Name of the rate group. Optional. If set has to be unique within shipping service.',
  ),
  'singleValue?': ValueSchema.describe(
    'The value of the rate group (for example, flat rate $10). Can only be set if `mainTable` and `subtables` are not set.',
  ),
  'subtables?': type(TableSchema)
    .array()
    .describe(
      'A list of subtables referred to by `mainTable`. Can only be set if `mainTable` is set.',
    ),
})

export type RateGroup = typeof RateGroupSchema.infer

export const RegionalInventorySchema = type({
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
}).describe(
  'Regional inventory resource. contains the regional name and all attributes which are overridden for the specified region.',
)

export type RegionalInventory = typeof RegionalInventorySchema.infer

export const RegionalinventoryCustomBatchRequestEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'An entry ID, unique within the batch request.',
  ),
  'merchantId?': type('string').describe('The ID of the managing account.'),
  'method?': type('string').describe(
    'Method of the batch request entry. Acceptable values are: - "`insert`" ',
  ),
  'productId?': type('string').describe(
    'The ID of the product for which to update price and availability.',
  ),
  'regionalInventory?': RegionalInventorySchema.describe('Price and availability of the product.'),
}).describe('A batch entry encoding a single non-batch regional inventory request.')

export type RegionalinventoryCustomBatchRequestEntry =
  typeof RegionalinventoryCustomBatchRequestEntrySchema.infer

export const RegionalinventoryCustomBatchRequestSchema = type({
  'entries?': type(RegionalinventoryCustomBatchRequestEntrySchema)
    .array()
    .describe('The request entries to be processed in the batch.'),
})

export type RegionalinventoryCustomBatchRequest =
  typeof RegionalinventoryCustomBatchRequestSchema.infer

export const RegionalinventoryCustomBatchResponseEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The ID of the request entry this entry responds to.',
  ),
  'errors?': ErrorsSchema.describe(
    'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#regionalinventoryCustomBatchResponseEntry`".',
  ),
  'regionalInventory?': RegionalInventorySchema.describe('Price and availability of the product.'),
}).describe('A batch entry encoding a single non-batch regional inventory response.')

export type RegionalinventoryCustomBatchResponseEntry =
  typeof RegionalinventoryCustomBatchResponseEntrySchema.infer

export const RegionalinventoryCustomBatchResponseSchema = type({
  'entries?': type(RegionalinventoryCustomBatchResponseEntrySchema)
    .array()
    .describe('The result of the execution of the batch requests.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#regionalinventoryCustomBatchResponse`".',
  ),
})

export type RegionalinventoryCustomBatchResponse =
  typeof RegionalinventoryCustomBatchResponseSchema.infer

export const ReportInteractionRequestSchema = type({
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
}).describe('Request to report interactions on a recommendation.')

export type ReportInteractionRequest = typeof ReportInteractionRequestSchema.infer

export const SegmentsSchema = type({
  'brand?': type('string').describe('Brand of the product.'),
  'categoryL1?': type('string').describe(
    "[Product category (1st level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
  ),
  'categoryL2?': type('string').describe(
    "[Product category (2nd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
  ),
  'categoryL3?': type('string').describe(
    "[Product category (3rd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
  ),
  'categoryL4?': type('string').describe(
    "[Product category (4th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
  ),
  'categoryL5?': type('string').describe(
    "[Product category (5th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
  ),
  'currencyCode?': type('string').describe(
    'Currency in which price metrics are represented, for example, if you select `ordered_item_sales_micros`, the returned value will be represented by this currency.',
  ),
  'customLabel0?': type('string').describe('Custom label 0 for custom grouping of products.'),
  'customLabel1?': type('string').describe('Custom label 1 for custom grouping of products.'),
  'customLabel2?': type('string').describe('Custom label 2 for custom grouping of products.'),
  'customLabel3?': type('string').describe('Custom label 3 for custom grouping of products.'),
  'customLabel4?': type('string').describe('Custom label 4 for custom grouping of products.'),
  'customerCountryCode?': type('string').describe(
    "Code of the country where the customer is located at the time of the event. Represented in the ISO 3166 format. If the customer country cannot be determined, a special 'ZZ' code is returned.",
  ),
  'date?': DateSchema.describe('Date in the merchant timezone to which metrics apply.'),
  'offerId?': type('string').describe('Merchant-provided id of the product.'),
  'productTypeL1?': type('string').describe(
    "[Product type (1st level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
  ),
  'productTypeL2?': type('string').describe(
    "[Product type (2nd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
  ),
  'productTypeL3?': type('string').describe(
    "[Product type (3rd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
  ),
  'productTypeL4?': type('string').describe(
    "[Product type (4th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
  ),
  'productTypeL5?': type('string').describe(
    "[Product type (5th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
  ),
  'program?': type(
    "'PROGRAM_UNSPECIFIED' | 'SHOPPING_ADS' | 'FREE_PRODUCT_LISTING' | 'FREE_LOCAL_PRODUCT_LISTING' | 'BUY_ON_GOOGLE_LISTING'",
  ).describe('Program to which metrics apply, for example, Free Product Listing.'),
  'title?': type('string').describe('Title of the product.'),
  'week?': DateSchema.describe(
    'First day of the week (Monday) of the metrics date in the merchant timezone.',
  ),
}).describe(
  "Dimensions according to which metrics are segmented in the response. Values of product dimensions, such as `offer_id`, reflect the state of a product at the time of the corresponding event, for example, impression or order. Segment fields cannot be selected in queries without also selecting at least one metric field. Values are only set for dimensions requested explicitly in the request's search query.",
)

export type Segments = typeof SegmentsSchema.infer

export const ReportRowSchema = type({
  'bestSellers?': BestSellersSchema.describe(
    'Best sellers fields requested by the merchant in the query. Field values are only set if the merchant queries `BestSellersProductClusterView` or `BestSellersBrandView`.',
  ),
  'brand?': BrandSchema.describe(
    'Brand fields requested by the merchant in the query. Field values are only set if the merchant queries `BestSellersBrandView`.',
  ),
  'metrics?': MetricsSchema.describe(
    'Metrics requested by the merchant in the query. Metric values are only set for metrics requested explicitly in the query.',
  ),
  'priceCompetitiveness?': PriceCompetitivenessSchema.describe(
    'Price competitiveness fields requested by the merchant in the query. Field values are only set if the merchant queries `PriceCompetitivenessProductView`.',
  ),
  'priceInsights?': PriceInsightsSchema.describe(
    'Price insights fields requested by the merchant in the query. Field values are only set if the merchant queries `PriceInsightsProductView`.',
  ),
  'productCluster?': ProductClusterSchema.describe(
    'Product cluster fields requested by the merchant in the query. Field values are only set if the merchant queries `BestSellersProductClusterView`.',
  ),
  'productView?': ProductViewSchema.describe(
    'Product fields requested by the merchant in the query. Field values are only set if the merchant queries `ProductView`.',
  ),
  'segments?': SegmentsSchema.describe(
    'Segmentation dimensions requested by the merchant in the query. Dimension values are only set for dimensions requested explicitly in the query.',
  ),
}).describe('Result row returned from the search query.')

export type ReportRow = typeof ReportRowSchema.infer

export const RequestPhoneVerificationRequestSchema = type({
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
}).describe('Request message for the RequestPhoneVerification method.')

export type RequestPhoneVerificationRequest = typeof RequestPhoneVerificationRequestSchema.infer

export const RequestPhoneVerificationResponseSchema = type({
  'verificationId?': type('string').describe(
    'The verification ID to use in subsequent calls to `verifyphonenumber`.',
  ),
}).describe('Response message for the RequestPhoneVerification method.')

export type RequestPhoneVerificationResponse = typeof RequestPhoneVerificationResponseSchema.infer

export const RequestReviewBuyOnGoogleProgramRequestSchema = type({}).describe(
  'Request message for the RequestReviewProgram method.',
)

export type RequestReviewBuyOnGoogleProgramRequest =
  typeof RequestReviewBuyOnGoogleProgramRequestSchema.infer

export const RequestReviewFreeListingsRequestSchema = type({
  'regionCode?': type('string').describe(
    'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
  ),
}).describe('Request message for the RequestReviewFreeListings Program method.')

export type RequestReviewFreeListingsRequest = typeof RequestReviewFreeListingsRequestSchema.infer

export const RequestReviewShoppingAdsRequestSchema = type({
  'regionCode?': type('string').describe(
    'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
  ),
}).describe('Request message for the RequestReviewShoppingAds program method.')

export type RequestReviewShoppingAdsRequest = typeof RequestReviewShoppingAdsRequestSchema.infer

export const ReturnAddressAddressSchema = type({
  'country?': type('string').describe('CLDR country code (for example, "US").'),
  'locality?': type('string').describe(
    'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
  ),
  'postalCode?': type('string').describe('Postal code or ZIP (for example, "94043").'),
  'recipientName?': type('string').describe('Name of the recipient to address returns to.'),
  'region?': type('string').describe(
    'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
  ),
  'streetAddress?': type('string[]').describe(
    'Street-level part of the address. May be up to two lines, each line specified as an array element.',
  ),
})

export type ReturnAddressAddress = typeof ReturnAddressAddressSchema.infer

export const ReturnAddressSchema = type({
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
}).describe('Return address resource.')

export type ReturnAddress = typeof ReturnAddressSchema.infer

export const ReturnPolicyPolicySchema = type({
  'lastReturnDate?': type('string').describe(
    'Required. Last day for returning the items. In ISO 8601 format. When specifying the return window like this, set the policy type to "lastReturnDate". Use this for seasonal overrides only.',
  ),
  'numberOfDays?': type('string').describe(
    'The number of days items can be returned after delivery, where one day is defined to be 24 hours after the delivery timestamp. When specifying the return window like this, set the policy type to "numberOfDaysAfterDelivery". Acceptable values are 30, 45, 60, 90, 100, 180, 270 and 365 for the default policy. Additional policies further allow 14, 15, 21 and 28 days, but note that for most items a minimum of 30 days is required for returns. Exceptions may be made for electronics. A policy of less than 30 days can only be applied to those items.',
  ),
  'type?': type('string').describe(
    'Policy type. Use "lastReturnDate" for seasonal overrides only. Note that for most items a minimum of 30 days is required for returns. Exceptions may be made for electronics or non-returnable items such as food, perishables, and living things. A policy of less than 30 days can only be applied to those items. Acceptable values are: - "`lastReturnDate`" - "`lifetimeReturns`" - "`noReturns`" - "`numberOfDaysAfterDelivery`" ',
  ),
})

export type ReturnPolicyPolicy = typeof ReturnPolicyPolicySchema.infer

export const ReturnPolicySeasonalOverrideSchema = type({
  'endDate?': type('string').describe(
    'Required. Last day on which the override applies. In ISO 8601 format.',
  ),
  'name?': type('string').describe(
    'Required. The name of the seasonal override as shown in Merchant Center.',
  ),
  'policy?': ReturnPolicyPolicySchema.describe(
    'Required. The policy which is in effect during that time.',
  ),
  'startDate?': type('string').describe(
    'Required. First day on which the override applies. In ISO 8601 format.',
  ),
})

export type ReturnPolicySeasonalOverride = typeof ReturnPolicySeasonalOverrideSchema.infer

export const ReturnPolicySchema = type({
  'country?': type('string').describe(
    'Required. The country of sale where the return policy is applicable.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#returnPolicy`"',
  ),
  'label?': type('string').describe(
    'Required. The user-defined label of the return policy. For the default policy, use the label "default".',
  ),
  'name?': type('string').describe('Required. The name of the policy as shown in Merchant Center.'),
  'nonFreeReturnReasons?': type('string[]').describe('Return reasons that will incur return fees.'),
  'policy?': ReturnPolicyPolicySchema.describe('Required. The policy.'),
  'returnPolicyId?': type('string').describe('Return policy ID generated by Google.'),
  'returnShippingFee?': PriceSchema.describe(
    'The return shipping fee that will apply to non free return reasons.',
  ),
  'seasonalOverrides?': type(ReturnPolicySeasonalOverrideSchema)
    .array()
    .describe('An optional list of seasonal overrides.'),
}).describe('Return policy resource.')

export type ReturnPolicy = typeof ReturnPolicySchema.infer

export const ReturnShippingLabelSchema = type({
  'carrier?': type('string').describe('Name of the carrier.'),
  'labelUri?': type('string').describe('The URL for the return shipping label in PDF format'),
  'trackingId?': type('string').describe('The tracking id of this return label.'),
}).describe('Return shipping label for a Buy on Google merchant-managed return.')

export type ReturnShippingLabel = typeof ReturnShippingLabelSchema.infer

export const ReturnaddressCustomBatchRequestEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'An entry ID, unique within the batch request.',
  ),
  'merchantId?': type('string').describe('The Merchant Center account ID.'),
  'method?': type('string').describe(
    'Method of the batch request entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" ',
  ),
  'returnAddress?': ReturnAddressSchema.describe(
    'The return address to submit. This should be set only if the method is `insert`.',
  ),
  'returnAddressId?': type('string').describe(
    'The return address ID. This should be set only if the method is `delete` or `get`.',
  ),
})

export type ReturnaddressCustomBatchRequestEntry =
  typeof ReturnaddressCustomBatchRequestEntrySchema.infer

export const ReturnaddressCustomBatchRequestSchema = type({
  'entries?': type(ReturnaddressCustomBatchRequestEntrySchema)
    .array()
    .describe('The request entries to be processed in the batch.'),
})

export type ReturnaddressCustomBatchRequest = typeof ReturnaddressCustomBatchRequestSchema.infer

export const ReturnaddressCustomBatchResponseEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The ID of the request entry to which this entry responds.',
  ),
  'errors?': ErrorsSchema.describe('A list of errors defined if, and only if, the request failed.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#returnaddressCustomBatchResponseEntry`"',
  ),
  'returnAddress?': ReturnAddressSchema.describe('The retrieved return address.'),
})

export type ReturnaddressCustomBatchResponseEntry =
  typeof ReturnaddressCustomBatchResponseEntrySchema.infer

export const ReturnaddressCustomBatchResponseSchema = type({
  'entries?': type(ReturnaddressCustomBatchResponseEntrySchema)
    .array()
    .describe('The result of the execution of the batch requests.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#returnaddressCustomBatchResponse`".',
  ),
})

export type ReturnaddressCustomBatchResponse = typeof ReturnaddressCustomBatchResponseSchema.infer

export const ReturnaddressListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#returnaddressListResponse`".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of addresses.',
  ),
  'resources?': type(ReturnAddressSchema).array(),
})

export type ReturnaddressListResponse = typeof ReturnaddressListResponseSchema.infer

export const ReturnpolicyCustomBatchRequestEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'An entry ID, unique within the batch request.',
  ),
  'merchantId?': type('string').describe('The Merchant Center account ID.'),
  'method?': type('string').describe(
    'Method of the batch request entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" ',
  ),
  'returnPolicy?': ReturnPolicySchema.describe(
    'The return policy to submit. This should be set only if the method is `insert`.',
  ),
  'returnPolicyId?': type('string').describe(
    'The return policy ID. This should be set only if the method is `delete` or `get`.',
  ),
})

export type ReturnpolicyCustomBatchRequestEntry =
  typeof ReturnpolicyCustomBatchRequestEntrySchema.infer

export const ReturnpolicyCustomBatchRequestSchema = type({
  'entries?': type(ReturnpolicyCustomBatchRequestEntrySchema)
    .array()
    .describe('The request entries to be processed in the batch.'),
})

export type ReturnpolicyCustomBatchRequest = typeof ReturnpolicyCustomBatchRequestSchema.infer

export const ReturnpolicyCustomBatchResponseEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The ID of the request entry to which this entry responds.',
  ),
  'errors?': ErrorsSchema.describe('A list of errors defined if, and only if, the request failed.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#returnpolicyCustomBatchResponseEntry`"',
  ),
  'returnPolicy?': ReturnPolicySchema.describe('The retrieved return policy.'),
})

export type ReturnpolicyCustomBatchResponseEntry =
  typeof ReturnpolicyCustomBatchResponseEntrySchema.infer

export const ReturnpolicyCustomBatchResponseSchema = type({
  'entries?': type(ReturnpolicyCustomBatchResponseEntrySchema)
    .array()
    .describe('The result of the execution of the batch requests.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#returnpolicyCustomBatchResponse`".',
  ),
})

export type ReturnpolicyCustomBatchResponse = typeof ReturnpolicyCustomBatchResponseSchema.infer

export const ReturnpolicyListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#returnpolicyListResponse`".',
  ),
  'resources?': type(ReturnPolicySchema).array(),
})

export type ReturnpolicyListResponse = typeof ReturnpolicyListResponseSchema.infer

export const SearchRequestSchema = type({
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of ReportRows to retrieve in a single page. Defaults to the maximum of 1000. Values above 1000 are coerced to 1000.',
  ),
  'pageToken?': type('string').describe(
    'Token of the page to retrieve. If not specified, the first page of results is returned. In order to request the next page of results, the value obtained from `next_page_token` in the previous response should be used.',
  ),
  'query?': type('string').describe(
    'Required. Query that defines performance metrics to retrieve and dimensions according to which the metrics are to be segmented. For details on how to construct your query, see the [Query Language guide](https://developers.google.com/shopping-content/guides/reports/query-language/overview).',
  ),
}).describe('Request message for the ReportService.Search method.')

export type SearchRequest = typeof SearchRequestSchema.infer

export const SearchResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token which can be sent as `page_token` to retrieve the next page. If omitted, there are no subsequent pages.',
  ),
  'results?': type(ReportRowSchema).array().describe('Rows that matched the search query.'),
}).describe('Response message for the ReportService.Search method.')

export type SearchResponse = typeof SearchResponseSchema.infer

export const ServiceSchema = type({
  'active?': type('boolean').describe(
    'A boolean exposing the active status of the shipping service. Required.',
  ),
  'currency?': type('string').describe(
    'The CLDR code of the currency to which this service applies. Must match that of the prices in rate groups.',
  ),
  'deliveryCountry?': type('string').describe(
    'The CLDR territory code of the country to which the service applies. Required.',
  ),
  'deliveryTime?': DeliveryTimeSchema.describe(
    'Time spent in various aspects from order to the delivery of the product. Required.',
  ),
  'eligibility?': type('string').describe(
    'Eligibility for this service. Acceptable values are: - "`All scenarios`" - "`All scenarios except Shopping Actions`" - "`Shopping Actions`" ',
  ),
  'minimumOrderValue?': PriceSchema.describe(
    'Minimum order value for this service. If set, indicates that customers will have to spend at least this amount. All prices within a service must have the same currency. Cannot be set together with minimum_order_value_table.',
  ),
  'minimumOrderValueTable?': MinimumOrderValueTableSchema.describe(
    'Table of per store minimum order values for the pickup fulfillment type. Cannot be set together with minimum_order_value.',
  ),
  'name?': type('string').describe(
    'Free-form name of the service. Must be unique within target account. Required.',
  ),
  'pickupService?': PickupCarrierServiceSchema.describe(
    'The carrier-service pair delivering items to collection points. The list of supported pickup services can be retrieved through the `getSupportedPickupServices` method. Required if and only if the service delivery type is `pickup`.',
  ),
  'rateGroups?': type(RateGroupSchema)
    .array()
    .describe(
      'Shipping rate group definitions. Only the last one is allowed to have an empty `applicableShippingLabels`, which means "everything else". The other `applicableShippingLabels` must not overlap.',
    ),
  'shipmentType?': type('string').describe(
    'Type of locations this service ships orders to. Acceptable values are: - "`delivery`" - "`pickup`" ',
  ),
})

export type Service = typeof ServiceSchema.infer

export const SettlementReportSchema = type({
  'endDate?': type('string').describe(
    'The end date on which all transactions are included in the report, in ISO 8601 format.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#settlementReport`"',
  ),
  'previousBalance?': PriceSchema.describe(
    'The residual amount from the previous invoice. This is set only if the previous invoices are not paid because of negative balance.',
  ),
  'settlementId?': type('string').describe('The ID of the settlement report.'),
  'startDate?': type('string').describe(
    'The start date on which all transactions are included in the report, in ISO 8601 format.',
  ),
  'transferAmount?': PriceSchema.describe('The money due to the merchant.'),
  'transferDate?': type('string').describe(
    'Date on which transfer for this payment was initiated by Google, in ISO 8601 format.',
  ),
  'transferIds?': type('string[]').describe(
    'The list of bank identifiers used for the transfer. For example, Trace ID for Federal Automated Clearing House (ACH). This may also be known as the Wire ID.',
  ),
}).describe(
  ' Settlement reports detail order-level and item-level credits and debits between you and Google.',
)

export type SettlementReport = typeof SettlementReportSchema.infer

export const SettlementTransactionAmountCommissionSchema = type({
  'category?': type('string').describe(
    'The category of the commission. Acceptable values are: - "`animalsAndPetSupplies`" - "`dogCatFoodAndCatLitter`" - "`apparelAndAccessories`" - "`shoesHandbagsAndSunglasses`" - "`costumesAndAccessories`" - "`jewelry`" - "`watches`" - "`hobbiesArtsAndCrafts`" - "`homeAndGarden`" - "`entertainmentCollectibles`" - "`collectibleCoins`" - "`sportsCollectibles`" - "`sportingGoods`" - "`toysAndGames`" - "`musicalInstruments`" - "`giftCards`" - "`babyAndToddler`" - "`babyFoodWipesAndDiapers`" - "`businessAndIndustrial`" - "`camerasOpticsAndPhotography`" - "`consumerElectronics`" - "`electronicsAccessories`" - "`personalComputers`" - "`videoGameConsoles`" - "`foodAndGrocery`" - "`beverages`" - "`tobaccoProducts`" - "`furniture`" - "`hardware`" - "`buildingMaterials`" - "`tools`" - "`healthAndPersonalCare`" - "`beauty`" - "`householdSupplies`" - "`kitchenAndDining`" - "`majorAppliances`" - "`luggageAndBags`" - "`media`" - "`officeSupplies`" - "`softwareAndVideoGames`" - "`vehiclePartsAndAccessories`" - "`vehicleTiresAndWheels`" - "`vehicles`" - "`everythingElse`" ',
  ),
  'rate?': type('string').describe('Rate of the commission in percentage.'),
})

export type SettlementTransactionAmountCommission =
  typeof SettlementTransactionAmountCommissionSchema.infer

export const SettlementTransactionAmountSchema = type({
  'commission?': SettlementTransactionAmountCommissionSchema,
  'description?': type('string').describe(
    'The description of the event. Acceptable values are: - "`taxWithhold`" - "`principal`" - "`principalAdjustment`" - "`shippingFee`" - "`merchantRemittedSalesTax`" - "`googleRemittedSalesTax`" - "`merchantCoupon`" - "`merchantCouponTax`" - "`merchantRemittedDisposalTax`" - "`googleRemittedDisposalTax`" - "`merchantRemittedRedemptionFee`" - "`googleRemittedRedemptionFee`" - "`eeeEcoFee`" - "`furnitureEcoFee`" - "`copyPrivateFee`" - "`eeeEcoFeeCommission`" - "`furnitureEcoFeeCommission`" - "`copyPrivateFeeCommission`" - "`principalRefund`" - "`principalRefundTax`" - "`itemCommission`" - "`adjustmentCommission`" - "`shippingFeeCommission`" - "`commissionRefund`" - "`damaged`" - "`damagedOrDefectiveItem`" - "`expiredItem`" - "`faultyItem`" - "`incorrectItemReceived`" - "`itemMissing`" - "`qualityNotExpected`" - "`receivedTooLate`" - "`storePackageMissing`" - "`transitPackageMissing`" - "`unsuccessfulDeliveryUndeliverable`" - "`wrongChargeInStore`" - "`wrongItem`" - "`returns`" - "`undeliverable`" - "`issueRelatedRefundAndReplacementAmountDescription`" - "`refundFromMerchant`" - "`returnLabelShippingFee`" - "`lumpSumCorrection`" - "`pspFee`" - "`principalRefundDoesNotFit`" - "`principalRefundOrderedWrongItem`" - "`principalRefundQualityNotExpected`" - "`principalRefundBetterPriceFound`" - "`principalRefundNoLongerNeeded`" - "`principalRefundChangedMind`" - "`principalRefundReceivedTooLate`" - "`principalRefundIncorrectItemReceived`" - "`principalRefundDamagedOrDefectiveItem`" - "`principalRefundDidNotMatchDescription`" - "`principalRefundExpiredItem`" ',
  ),
  'transactionAmount?': PriceSchema.describe('The amount that contributes to the line item price.'),
  'type?': type('string').describe(
    'The type of the amount. Acceptable values are: - "`itemPrice`" - "`orderPrice`" - "`refund`" - "`earlyRefund`" - "`courtesyRefund`" - "`returnRefund`" - "`returnLabelShippingFeeAmount`" - "`lumpSumCorrectionAmount`" ',
  ),
})

export type SettlementTransactionAmount = typeof SettlementTransactionAmountSchema.infer

export const SettlementTransactionIdentifiersSchema = type({
  'adjustmentId?': type('string').describe("The identifier of the adjustments, if it's available."),
  'merchantOrderId?': type('string').describe('The merchant provided order ID.'),
  'orderItemId?': type('string').describe('The identifier of the item.'),
  'settlementEntryId?': type('string').describe(
    'The unique ID of the settlement transaction entry.',
  ),
  'shipmentIds?': type('string[]').describe('The shipment ids for the item.'),
  'transactionId?': type('string').describe('The Google transaction ID.'),
})

export type SettlementTransactionIdentifiers = typeof SettlementTransactionIdentifiersSchema.infer

export const SettlementTransactionTransactionSchema = type({
  'postDate?': type('string').describe('The time on which the event occurred in ISO 8601 format.'),
  'type?': type('string').describe(
    'The type of the transaction that occurred. Acceptable values are: - "`order`" - "`reversal`" - "`orderRefund`" - "`reversalRefund`" - "`issueRelatedRefundAndReplacement`" - "`returnLabelShippingFeeTransaction`" - "`reversalIssueRelatedRefundAndReplacement`" - "`reversalReturnLabelShippingFeeTransaction`" - "`lumpSumCorrectionTransaction`" ',
  ),
})

export type SettlementTransactionTransaction = typeof SettlementTransactionTransactionSchema.infer

export const SettlementTransactionSchema = type({
  'amount?': SettlementTransactionAmountSchema.describe('The amount for the transaction.'),
  'identifiers?': SettlementTransactionIdentifiersSchema.describe(
    'Identifiers of the transaction.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#settlementTransaction`"',
  ),
  'transaction?': SettlementTransactionTransactionSchema.describe('Details of the transaction.'),
}).describe('Settlement transactions give a detailed breakdown of the settlement report.')

export type SettlementTransaction = typeof SettlementTransactionSchema.infer

export const SettlementreportsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#settlementreportsListResponse`".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of returns.',
  ),
  'resources?': type(SettlementReportSchema).array(),
})

export type SettlementreportsListResponse = typeof SettlementreportsListResponseSchema.infer

export const SettlementtransactionsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#settlementtransactionsListResponse`".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of returns.',
  ),
  'resources?': type(SettlementTransactionSchema).array(),
})

export type SettlementtransactionsListResponse =
  typeof SettlementtransactionsListResponseSchema.infer

export const WarehouseCutoffTimeSchema = type({
  'hour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. Hour (24-hour clock) of the cutoff time until which an order has to be placed to be processed in the same day by the warehouse. Hour is based on the timezone of warehouse.',
  ),
  'minute?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. Minute of the cutoff time until which an order has to be placed to be processed in the same day by the warehouse. Minute is based on the timezone of warehouse.',
  ),
})

export type WarehouseCutoffTime = typeof WarehouseCutoffTimeSchema.infer

export const WarehouseSchema = type({
  'businessDayConfig?': BusinessDayConfigSchema.describe(
    'Business days of the warehouse. If not set, will be Monday to Friday by default.',
  ),
  'cutoffTime?': WarehouseCutoffTimeSchema.describe(
    'Required. The latest time of day that an order can be accepted and begin processing. Later orders will be processed in the next day. The time is based on the warehouse postal code.',
  ),
  'handlingDays?': type('string').describe(
    'Required. The number of days it takes for this warehouse to pack up and ship an item. This is on the warehouse level, but can be overridden on the offer level based on the attributes of an item.',
  ),
  'name?': type('string').describe(
    'Required. The name of the warehouse. Must be unique within account.',
  ),
  'shippingAddress?': AddressSchema.describe('Required. Shipping address of the warehouse.'),
}).describe('A fulfillment warehouse, which stores and handles inventory.')

export type Warehouse = typeof WarehouseSchema.infer

export const ShippingSettingsSchema = type({
  'accountId?': type('string').describe(
    'The ID of the account to which these account shipping settings belong. Ignored upon update, always present in get request responses.',
  ),
  'postalCodeGroups?': type(PostalCodeGroupSchema)
    .array()
    .describe('A list of postal code groups that can be referred to in `services`. Optional.'),
  'services?': type(ServiceSchema)
    .array()
    .describe("The target account's list of services. Optional."),
  'warehouses?': type(WarehouseSchema)
    .array()
    .describe('Optional. A list of warehouses which can be referred to in `services`.'),
}).describe(
  "The merchant account's shipping settings. All methods except getsupportedcarriers and getsupportedholidays require the admin role.",
)

export type ShippingSettings = typeof ShippingSettingsSchema.infer

export const ShippingsettingsCustomBatchRequestEntrySchema = type({
  'accountId?': type('string').describe(
    'The ID of the account for which to get/update account shipping settings.',
  ),
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'An entry ID, unique within the batch request.',
  ),
  'merchantId?': type('string').describe('The ID of the managing account.'),
  'method?': type('string').describe(
    'The method of the batch entry. Acceptable values are: - "`get`" - "`update`" ',
  ),
  'shippingSettings?': ShippingSettingsSchema.describe(
    'The account shipping settings to update. Only defined if the method is `update`.',
  ),
}).describe('A batch entry encoding a single non-batch shippingsettings request.')

export type ShippingsettingsCustomBatchRequestEntry =
  typeof ShippingsettingsCustomBatchRequestEntrySchema.infer

export const ShippingsettingsCustomBatchRequestSchema = type({
  'entries?': type(ShippingsettingsCustomBatchRequestEntrySchema)
    .array()
    .describe('The request entries to be processed in the batch.'),
})

export type ShippingsettingsCustomBatchRequest =
  typeof ShippingsettingsCustomBatchRequestSchema.infer

export const ShippingsettingsCustomBatchResponseEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The ID of the request entry to which this entry responds.',
  ),
  'errors?': ErrorsSchema.describe(
    'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsCustomBatchResponseEntry`"',
  ),
  'shippingSettings?': ShippingSettingsSchema.describe(
    'The retrieved or updated account shipping settings.',
  ),
}).describe('A batch entry encoding a single non-batch shipping settings response.')

export type ShippingsettingsCustomBatchResponseEntry =
  typeof ShippingsettingsCustomBatchResponseEntrySchema.infer

export const ShippingsettingsCustomBatchResponseSchema = type({
  'entries?': type(ShippingsettingsCustomBatchResponseEntrySchema)
    .array()
    .describe('The result of the execution of the batch requests.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsCustomBatchResponse`".',
  ),
})

export type ShippingsettingsCustomBatchResponse =
  typeof ShippingsettingsCustomBatchResponseSchema.infer

export const ShippingsettingsGetSupportedCarriersResponseSchema = type({
  'carriers?': type(CarriersCarrierSchema)
    .array()
    .describe('A list of supported carriers. May be empty.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsGetSupportedCarriersResponse`".',
  ),
})

export type ShippingsettingsGetSupportedCarriersResponse =
  typeof ShippingsettingsGetSupportedCarriersResponseSchema.infer

export const ShippingsettingsGetSupportedHolidaysResponseSchema = type({
  'holidays?': type(HolidaysHolidaySchema)
    .array()
    .describe('A list of holidays applicable for delivery guarantees. May be empty.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsGetSupportedHolidaysResponse`".',
  ),
})

export type ShippingsettingsGetSupportedHolidaysResponse =
  typeof ShippingsettingsGetSupportedHolidaysResponseSchema.infer

export const ShippingsettingsGetSupportedPickupServicesResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsGetSupportedPickupServicesResponse`".',
  ),
  'pickupServices?': type(PickupServicesPickupServiceSchema)
    .array()
    .describe('A list of supported pickup services. May be empty.'),
})

export type ShippingsettingsGetSupportedPickupServicesResponse =
  typeof ShippingsettingsGetSupportedPickupServicesResponseSchema.infer

export const ShippingsettingsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsListResponse`".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of shipping settings.',
  ),
  'resources?': type(ShippingSettingsSchema).array(),
})

export type ShippingsettingsListResponse = typeof ShippingsettingsListResponseSchema.infer

export const ShoppingAdsProgramStatusReviewIneligibilityReasonDetailsSchema = type({
  'cooldownTime?': type('string').describe(
    'This timestamp represents end of cooldown period for review ineligbility reason `IN_COOLDOWN_PERIOD`.',
  ),
}).describe('Additional details for review ineligibility reasons.')

export type ShoppingAdsProgramStatusReviewIneligibilityReasonDetails =
  typeof ShoppingAdsProgramStatusReviewIneligibilityReasonDetailsSchema.infer

export const ShoppingAdsProgramStatusRegionStatusSchema = type({
  'disapprovalDate?': type('string').describe(
    'Date by which eligibilityStatus will go from `WARNING` to `DISAPPROVED`. Only visible when your eligibilityStatus is WARNING. In [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DD`.',
  ),
  'eligibilityStatus?': type(
    "'STATE_UNSPECIFIED' | 'APPROVED' | 'DISAPPROVED' | 'WARNING' | 'UNDER_REVIEW' | 'PENDING_REVIEW' | 'ONBOARDING'",
  ).describe('Eligibility status of the Shopping Ads program.'),
  'onboardingIssues?': type('string[]').describe(
    'Issues that must be fixed to be eligible for review.',
  ),
  'regionCodes?': type('string[]').describe(
    'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) codes for all the regions with the same `eligibilityStatus` and `reviewEligibility`.',
  ),
  'reviewEligibilityStatus?': type(
    "'REVIEW_ELIGIBILITY_UNSPECIFIED' | 'ELIGIBLE' | 'INELIGIBLE'",
  ).describe(
    'If a program is eligible for review in a specific region. Only visible if `eligibilityStatus` is `DISAPPROVED`.',
  ),
  'reviewIneligibilityReason?': type(
    "'REVIEW_INELIGIBILITY_REASON_UNSPECIFIED' | 'ONBOARDING_ISSUES' | 'NOT_ENOUGH_OFFERS' | 'IN_COOLDOWN_PERIOD' | 'ALREADY_UNDER_REVIEW' | 'NO_REVIEW_REQUIRED' | 'WILL_BE_REVIEWED_AUTOMATICALLY' | 'IS_RETIRED' | 'ALREADY_REVIEWED'",
  ).describe('Review ineligibility reason if account is not eligible for review.'),
  'reviewIneligibilityReasonDescription?': type('string').describe(
    'Reason a program in a specific region isn’t eligible for review. Only visible if `reviewEligibilityStatus` is `INELIGIBLE`.',
  ),
  'reviewIneligibilityReasonDetails?':
    ShoppingAdsProgramStatusReviewIneligibilityReasonDetailsSchema.describe(
      'Additional information for ineligibility. If `reviewIneligibilityReason` is `IN_COOLDOWN_PERIOD`, a timestamp for the end of the cooldown period is provided.',
    ),
  'reviewIssues?': type('string[]').describe(
    'Issues evaluated in the review process. Fix all issues before requesting a review.',
  ),
}).describe('Status of program and region.')

export type ShoppingAdsProgramStatusRegionStatus =
  typeof ShoppingAdsProgramStatusRegionStatusSchema.infer

export const ShoppingAdsProgramStatusSchema = type({
  'globalState?': type(
    "'PROGRAM_STATE_UNSPECIFIED' | 'NOT_ENABLED' | 'NO_OFFERS_UPLOADED' | 'ENABLED'",
  ).describe('State of the program. `ENABLED` if there are offers for at least one region.'),
  'regionStatuses?': type(ShoppingAdsProgramStatusRegionStatusSchema)
    .array()
    .describe(
      'Status of the program in each region. Regions with the same status and review eligibility are grouped together in `regionCodes`.',
    ),
}).describe('Response message for GetShoppingAdsProgramStatus.')

export type ShoppingAdsProgramStatus = typeof ShoppingAdsProgramStatusSchema.infer

export const UndeleteConversionSourceRequestSchema = type({}).describe(
  'Request message for the UndeleteConversionSource method.',
)

export type UndeleteConversionSourceRequest = typeof UndeleteConversionSourceRequestSchema.infer

export const VerifyPhoneNumberRequestSchema = type({
  'phoneVerificationMethod?': type(
    "'PHONE_VERIFICATION_METHOD_UNSPECIFIED' | 'SMS' | 'PHONE_CALL'",
  ).describe('Verification method used to receive verification code.'),
  'verificationCode?': type('string').describe(
    'The verification code that was sent to the phone number for validation.',
  ),
  'verificationId?': type('string').describe(
    'The verification ID returned by `requestphoneverification`.',
  ),
}).describe('Request message for the VerifyPhoneNumber method.')

export type VerifyPhoneNumberRequest = typeof VerifyPhoneNumberRequestSchema.infer

export const VerifyPhoneNumberResponseSchema = type({
  'verifiedPhoneNumber?': type('string').describe(
    'Verified phone number if verification is successful. This phone number can only be replaced by another verified phone number.',
  ),
}).describe('Response message for the VerifyPhoneNumber method.')

export type VerifyPhoneNumberResponse = typeof VerifyPhoneNumberResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/content':
          'Manage your product listings and accounts for Google Shopping',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/content':
          'Manage your product listings and accounts for Google Shopping',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getAccountsAuthinfoHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountsAuthInfoResponseSchema['~standard'] },
})

export const postAccountsBatchHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccountsCustomBatchRequestSchema['~standard'] },
  response: { '~standard': AccountsCustomBatchResponseSchema['~standard'] },
})

export const postAccountsAccountIdCredentialsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccountCredentialsSchema['~standard'] },
  response: { '~standard': AccountCredentialsSchema['~standard'] },
})

export const getAccountsAccountIdLabelsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAccountLabelsResponseSchema['~standard'] },
})

export const postAccountsAccountIdLabelsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccountLabelSchema['~standard'] },
  response: { '~standard': AccountLabelSchema['~standard'] },
})

export const deleteAccountsAccountIdLabelsLabelIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', labelId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const patchAccountsAccountIdLabelsLabelIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', labelId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccountLabelSchema['~standard'] },
  response: { '~standard': AccountLabelSchema['~standard'] },
})

export const getAccountsAccountIdReturncarrierHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAccountReturnCarrierResponseSchema['~standard'] },
})

export const postAccountsAccountIdReturncarrierHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccountReturnCarrierSchema['~standard'] },
  response: { '~standard': AccountReturnCarrierSchema['~standard'] },
})

export const deleteAccountsAccountIdReturncarrierCarrierAccountIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', carrierAccountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const patchAccountsAccountIdReturncarrierCarrierAccountIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', carrierAccountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccountReturnCarrierSchema['~standard'] },
  response: { '~standard': AccountReturnCarrierSchema['~standard'] },
})

export const postAccountstatusesBatchHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccountstatusesCustomBatchRequestSchema['~standard'] },
  response: { '~standard': AccountstatusesCustomBatchResponseSchema['~standard'] },
})

export const postAccounttaxBatchHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccounttaxCustomBatchRequestSchema['~standard'] },
  response: { '~standard': AccounttaxCustomBatchResponseSchema['~standard'] },
})

export const postDatafeedsBatchHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DatafeedsCustomBatchRequestSchema['~standard'] },
  response: { '~standard': DatafeedsCustomBatchResponseSchema['~standard'] },
})

export const postDatafeedstatusesBatchHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DatafeedstatusesCustomBatchRequestSchema['~standard'] },
  response: { '~standard': DatafeedstatusesCustomBatchResponseSchema['~standard'] },
})

export const postLiasettingsBatchHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': LiasettingsCustomBatchRequestSchema['~standard'] },
  response: { '~standard': LiasettingsCustomBatchResponseSchema['~standard'] },
})

export const getLiasettingsPosdataprovidersHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': LiasettingsListPosDataProvidersResponseSchema['~standard'] },
})

export const postLocalinventoryBatchHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': LocalinventoryCustomBatchRequestSchema['~standard'] },
  response: { '~standard': LocalinventoryCustomBatchResponseSchema['~standard'] },
})

export const postPosBatchHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': PosCustomBatchRequestSchema['~standard'] },
  response: { '~standard': PosCustomBatchResponseSchema['~standard'] },
})

export const postProductsBatchHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ProductsCustomBatchRequestSchema['~standard'] },
  response: { '~standard': ProductsCustomBatchResponseSchema['~standard'] },
})

export const postProductstatusesBatchHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ProductstatusesCustomBatchRequestSchema['~standard'] },
  response: { '~standard': ProductstatusesCustomBatchResponseSchema['~standard'] },
})

export const postRegionalinventoryBatchHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RegionalinventoryCustomBatchRequestSchema['~standard'] },
  response: { '~standard': RegionalinventoryCustomBatchResponseSchema['~standard'] },
})

export const postReturnaddressBatchHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReturnaddressCustomBatchRequestSchema['~standard'] },
  response: { '~standard': ReturnaddressCustomBatchResponseSchema['~standard'] },
})

export const postReturnpolicyBatchHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReturnpolicyCustomBatchRequestSchema['~standard'] },
  response: { '~standard': ReturnpolicyCustomBatchResponseSchema['~standard'] },
})

export const postShippingsettingsBatchHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ShippingsettingsCustomBatchRequestSchema['~standard'] },
  response: { '~standard': ShippingsettingsCustomBatchResponseSchema['~standard'] },
})

export const getCssGroupIdCssesHandler = defineHandler({
  param: { '~standard': type({ cssGroupId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCssesResponseSchema['~standard'] },
})

export const getCssGroupIdCssesCssDomainIdHandler = defineHandler({
  param: { '~standard': type({ cssGroupId: 'string', cssDomainId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': CssSchema['~standard'] },
})

export const postCssGroupIdCssesCssDomainIdUpdatelabelsHandler = defineHandler({
  param: { '~standard': type({ cssGroupId: 'string', cssDomainId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': LabelIdsSchema['~standard'] },
  response: { '~standard': CssSchema['~standard'] },
})

export const getMerchantIdAccountsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'label?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': 'string',
      'pageToken?': 'string',
      'view?': "'MERCHANT' | 'CSS'",
    })['~standard'],
  },
  response: { '~standard': AccountsListResponseSchema['~standard'] },
})

export const postMerchantIdAccountsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccountSchema['~standard'] },
  response: { '~standard': AccountSchema['~standard'] },
})

export const getMerchantIdAccountsAccountIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'view?': "'MERCHANT' | 'CSS'",
    })['~standard'],
  },
  response: { '~standard': AccountSchema['~standard'] },
})

export const putMerchantIdAccountsAccountIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccountSchema['~standard'] },
  response: { '~standard': AccountSchema['~standard'] },
})

export const deleteMerchantIdAccountsAccountIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postMerchantIdAccountsAccountIdClaimwebsiteHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'overwrite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': AccountsClaimWebsiteResponseSchema['~standard'] },
})

export const postMerchantIdAccountsAccountIdLinkHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccountsLinkRequestSchema['~standard'] },
  response: { '~standard': AccountsLinkResponseSchema['~standard'] },
})

export const getMerchantIdAccountsAccountIdListlinksHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountsListLinksResponseSchema['~standard'] },
})

export const postMerchantIdAccountsAccountIdRequestphoneverificationHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RequestPhoneVerificationRequestSchema['~standard'] },
  response: { '~standard': RequestPhoneVerificationResponseSchema['~standard'] },
})

export const postMerchantIdAccountsAccountIdUpdatelabelsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccountsUpdateLabelsRequestSchema['~standard'] },
  response: { '~standard': AccountsUpdateLabelsResponseSchema['~standard'] },
})

export const postMerchantIdAccountsAccountIdVerifyphonenumberHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': VerifyPhoneNumberRequestSchema['~standard'] },
  response: { '~standard': VerifyPhoneNumberResponseSchema['~standard'] },
})

export const getMerchantIdAccountstatusesHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'destinations?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': 'string',
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountstatusesListResponseSchema['~standard'] },
})

export const getMerchantIdAccountstatusesAccountIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'destinations?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': AccountStatusSchema['~standard'] },
})

export const getMerchantIdAccounttaxHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccounttaxListResponseSchema['~standard'] },
})

export const getMerchantIdAccounttaxAccountIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountTaxSchema['~standard'] },
})

export const putMerchantIdAccounttaxAccountIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccountTaxSchema['~standard'] },
  response: { '~standard': AccountTaxSchema['~standard'] },
})

export const getMerchantIdBuyongoogleprogramsRegionCodeHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', regionCode: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': BuyOnGoogleProgramStatusSchema['~standard'] },
})

export const patchMerchantIdBuyongoogleprogramsRegionCodeHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', regionCode: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': BuyOnGoogleProgramStatusSchema['~standard'] },
  response: { '~standard': BuyOnGoogleProgramStatusSchema['~standard'] },
})

export const postMerchantIdBuyongoogleprogramsRegionCodeActivateHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', regionCode: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ActivateBuyOnGoogleProgramRequestSchema['~standard'] },
})

export const postMerchantIdBuyongoogleprogramsRegionCodeOnboardHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', regionCode: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OnboardBuyOnGoogleProgramRequestSchema['~standard'] },
})

export const postMerchantIdBuyongoogleprogramsRegionCodePauseHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', regionCode: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': PauseBuyOnGoogleProgramRequestSchema['~standard'] },
})

export const postMerchantIdBuyongoogleprogramsRegionCodeRequestreviewHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', regionCode: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RequestReviewBuyOnGoogleProgramRequestSchema['~standard'] },
})

export const getMerchantIdCollectionsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCollectionsResponseSchema['~standard'] },
})

export const postMerchantIdCollectionsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CollectionSchema['~standard'] },
  response: { '~standard': CollectionSchema['~standard'] },
})

export const getMerchantIdCollectionsCollectionIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', collectionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': CollectionSchema['~standard'] },
})

export const deleteMerchantIdCollectionsCollectionIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', collectionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const getMerchantIdCollectionstatusesHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCollectionStatusesResponseSchema['~standard'] },
})

export const getMerchantIdCollectionstatusesCollectionIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', collectionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': CollectionStatusSchema['~standard'] },
})

export const getMerchantIdConversionsourcesHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListConversionSourcesResponseSchema['~standard'] },
})

export const postMerchantIdConversionsourcesHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ConversionSourceSchema['~standard'] },
  response: { '~standard': ConversionSourceSchema['~standard'] },
})

export const getMerchantIdConversionsourcesConversionSourceIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', conversionSourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ConversionSourceSchema['~standard'] },
})

export const deleteMerchantIdConversionsourcesConversionSourceIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', conversionSourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const patchMerchantIdConversionsourcesConversionSourceIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', conversionSourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': ConversionSourceSchema['~standard'] },
  response: { '~standard': ConversionSourceSchema['~standard'] },
})

export const postMerchantIdConversionsourcesConversionSourceIdUndeleteHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', conversionSourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UndeleteConversionSourceRequestSchema['~standard'] },
})

export const getMerchantIdDatafeedsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': DatafeedsListResponseSchema['~standard'] },
})

export const postMerchantIdDatafeedsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DatafeedSchema['~standard'] },
  response: { '~standard': DatafeedSchema['~standard'] },
})

export const getMerchantIdDatafeedsDatafeedIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', datafeedId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': DatafeedSchema['~standard'] },
})

export const putMerchantIdDatafeedsDatafeedIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', datafeedId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DatafeedSchema['~standard'] },
  response: { '~standard': DatafeedSchema['~standard'] },
})

export const deleteMerchantIdDatafeedsDatafeedIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', datafeedId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const postMerchantIdDatafeedsDatafeedIdFetchNowHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', datafeedId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': DatafeedsFetchNowResponseSchema['~standard'] },
})

export const getMerchantIdDatafeedstatusesHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': DatafeedstatusesListResponseSchema['~standard'] },
})

export const getMerchantIdDatafeedstatusesDatafeedIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', datafeedId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'country?': 'string',
      'feedLabel?': 'string',
      'language?': 'string',
    })['~standard'],
  },
  response: { '~standard': DatafeedStatusSchema['~standard'] },
})

export const getMerchantIdFreelistingsprogramHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': FreeListingsProgramStatusSchema['~standard'] },
})

export const postMerchantIdFreelistingsprogramRequestreviewHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RequestReviewFreeListingsRequestSchema['~standard'] },
})

export const getMerchantIdLiasettingsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': LiasettingsListResponseSchema['~standard'] },
})

export const getMerchantIdLiasettingsAccountIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': LiaSettingsSchema['~standard'] },
})

export const putMerchantIdLiasettingsAccountIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': LiaSettingsSchema['~standard'] },
  response: { '~standard': LiaSettingsSchema['~standard'] },
})

export const getMerchantIdLiasettingsAccountIdAccessiblegmbaccountsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': LiasettingsGetAccessibleGmbAccountsResponseSchema['~standard'] },
})

export const postMerchantIdLiasettingsAccountIdRequestgmbaccessHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      gmbEmail: 'string',
    })['~standard'],
  },
  response: { '~standard': LiasettingsRequestGmbAccessResponseSchema['~standard'] },
})

export const postMerchantIdLiasettingsAccountIdRequestinventoryverificationCountryHandler =
  defineHandler({
    param: {
      '~standard': type({ merchantId: 'string', accountId: 'string', country: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    response: { '~standard': LiasettingsRequestInventoryVerificationResponseSchema['~standard'] },
  })

export const postMerchantIdLiasettingsAccountIdSetinventoryverificationcontactHandler =
  defineHandler({
    param: { '~standard': type({ merchantId: 'string', accountId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        country: 'string',
        language: 'string',
        contactName: 'string',
        contactEmail: 'string',
      })['~standard'],
    },
    response: {
      '~standard': LiasettingsSetInventoryVerificationContactResponseSchema['~standard'],
    },
  })

export const postMerchantIdLiasettingsAccountIdSetposdataproviderHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      country: 'string',
      'posDataProviderId?': 'string',
      'posExternalAccountId?': 'string',
    })['~standard'],
  },
  response: { '~standard': LiasettingsSetPosDataProviderResponseSchema['~standard'] },
})

export const postMerchantIdOrderinvoicesOrderIdCreateChargeInvoiceHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OrderinvoicesCreateChargeInvoiceRequestSchema['~standard'] },
  response: { '~standard': OrderinvoicesCreateChargeInvoiceResponseSchema['~standard'] },
})

export const postMerchantIdOrderinvoicesOrderIdCreateRefundInvoiceHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OrderinvoicesCreateRefundInvoiceRequestSchema['~standard'] },
  response: { '~standard': OrderinvoicesCreateRefundInvoiceResponseSchema['~standard'] },
})

export const getMerchantIdOrderreportsDisbursementsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'disbursementEndDate?': 'string',
      'disbursementStartDate?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': OrderreportsListDisbursementsResponseSchema['~standard'] },
})

export const getMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsHandler =
  defineHandler({
    param: { '~standard': type({ merchantId: 'string', disbursementId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'transactionEndDate?': 'string',
        'transactionStartDate?': 'string',
      })['~standard'],
    },
    response: { '~standard': OrderreportsListTransactionsResponseSchema['~standard'] },
  })

export const getMerchantIdOrderreturnsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'acknowledged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createdEndDate?': 'string',
      'createdStartDate?': 'string',
      'googleOrderIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orderBy?': "'RETURN_CREATION_TIME_DESC' | 'RETURN_CREATION_TIME_ASC'",
      'pageToken?': 'string',
      'shipmentStates?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'NEW' | 'SHIPPED' | 'COMPLETED' | 'UNDELIVERABLE' | 'PENDING'").array(),
      ),
      'shipmentStatus?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'NEW' | 'IN_PROGRESS' | 'PROCESSED'").array(),
      ),
      'shipmentTrackingNumbers?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'shipmentTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'BY_MAIL' | 'RETURNLESS' | 'CONTACT_CUSTOMER_SUPPORT'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': OrderreturnsListResponseSchema['~standard'] },
})

export const postMerchantIdOrderreturnsCreateOrderReturnHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OrderreturnsCreateOrderReturnRequestSchema['~standard'] },
  response: { '~standard': OrderreturnsCreateOrderReturnResponseSchema['~standard'] },
})

export const getMerchantIdOrderreturnsReturnIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', returnId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': MerchantOrderReturnSchema['~standard'] },
})

export const postMerchantIdOrderreturnsReturnIdAcknowledgeHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', returnId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OrderreturnsAcknowledgeRequestSchema['~standard'] },
  response: { '~standard': OrderreturnsAcknowledgeResponseSchema['~standard'] },
})

export const postMerchantIdOrderreturnsReturnIdLabelsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', returnId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReturnShippingLabelSchema['~standard'] },
  response: { '~standard': ReturnShippingLabelSchema['~standard'] },
})

export const postMerchantIdOrderreturnsReturnIdProcessHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', returnId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OrderreturnsProcessRequestSchema['~standard'] },
  response: { '~standard': OrderreturnsProcessResponseSchema['~standard'] },
})

export const getMerchantIdOrdersHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'acknowledged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orderBy?': 'string',
      'pageToken?': 'string',
      'placedDateEnd?': 'string',
      'placedDateStart?': 'string',
      'statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'ACTIVE' | 'COMPLETED' | 'CANCELED' | 'IN_PROGRESS' | 'PENDING_SHIPMENT' | 'PARTIALLY_SHIPPED' | 'SHIPPED' | 'PARTIALLY_DELIVERED' | 'DELIVERED' | 'PARTIALLY_RETURNED' | 'RETURNED'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': OrdersListResponseSchema['~standard'] },
})

export const getMerchantIdOrdersOrderIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OrderSchema['~standard'] },
})

export const postMerchantIdOrdersOrderIdAcknowledgeHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OrdersAcknowledgeRequestSchema['~standard'] },
  response: { '~standard': OrdersAcknowledgeResponseSchema['~standard'] },
})

export const postMerchantIdOrdersOrderIdCancelHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OrdersCancelRequestSchema['~standard'] },
  response: { '~standard': OrdersCancelResponseSchema['~standard'] },
})

export const postMerchantIdOrdersOrderIdCancelLineItemHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OrdersCancelLineItemRequestSchema['~standard'] },
  response: { '~standard': OrdersCancelLineItemResponseSchema['~standard'] },
})

export const postMerchantIdOrdersOrderIdCaptureOrderHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CaptureOrderRequestSchema['~standard'] },
  response: { '~standard': CaptureOrderResponseSchema['~standard'] },
})

export const postMerchantIdOrdersOrderIdInStoreRefundLineItemHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OrdersInStoreRefundLineItemRequestSchema['~standard'] },
  response: { '~standard': OrdersInStoreRefundLineItemResponseSchema['~standard'] },
})

export const postMerchantIdOrdersOrderIdRefunditemHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OrdersRefundItemRequestSchema['~standard'] },
  response: { '~standard': OrdersRefundItemResponseSchema['~standard'] },
})

export const postMerchantIdOrdersOrderIdRefundorderHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OrdersRefundOrderRequestSchema['~standard'] },
  response: { '~standard': OrdersRefundOrderResponseSchema['~standard'] },
})

export const postMerchantIdOrdersOrderIdRejectReturnLineItemHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OrdersRejectReturnLineItemRequestSchema['~standard'] },
  response: { '~standard': OrdersRejectReturnLineItemResponseSchema['~standard'] },
})

export const postMerchantIdOrdersOrderIdReturnRefundLineItemHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OrdersReturnRefundLineItemRequestSchema['~standard'] },
  response: { '~standard': OrdersReturnRefundLineItemResponseSchema['~standard'] },
})

export const postMerchantIdOrdersOrderIdSetLineItemMetadataHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OrdersSetLineItemMetadataRequestSchema['~standard'] },
  response: { '~standard': OrdersSetLineItemMetadataResponseSchema['~standard'] },
})

export const postMerchantIdOrdersOrderIdShipLineItemsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OrdersShipLineItemsRequestSchema['~standard'] },
  response: { '~standard': OrdersShipLineItemsResponseSchema['~standard'] },
})

export const postMerchantIdOrdersOrderIdTestreturnHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OrdersCreateTestReturnRequestSchema['~standard'] },
  response: { '~standard': OrdersCreateTestReturnResponseSchema['~standard'] },
})

export const postMerchantIdOrdersOrderIdUpdateLineItemShippingDetailsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OrdersUpdateLineItemShippingDetailsRequestSchema['~standard'] },
  response: { '~standard': OrdersUpdateLineItemShippingDetailsResponseSchema['~standard'] },
})

export const postMerchantIdOrdersOrderIdUpdateMerchantOrderIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OrdersUpdateMerchantOrderIdRequestSchema['~standard'] },
  response: { '~standard': OrdersUpdateMerchantOrderIdResponseSchema['~standard'] },
})

export const postMerchantIdOrdersOrderIdUpdateShipmentHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OrdersUpdateShipmentRequestSchema['~standard'] },
  response: { '~standard': OrdersUpdateShipmentResponseSchema['~standard'] },
})

export const getMerchantIdOrdersbymerchantidMerchantOrderIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', merchantOrderId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OrdersGetByMerchantOrderIdResponseSchema['~standard'] },
})

export const postMerchantIdOrdertrackingsignalsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OrderTrackingSignalSchema['~standard'] },
  response: { '~standard': OrderTrackingSignalSchema['~standard'] },
})

export const postMerchantIdPosTargetMerchantIdInventoryHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', targetMerchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': PosInventoryRequestSchema['~standard'] },
  response: { '~standard': PosInventoryResponseSchema['~standard'] },
})

export const postMerchantIdPosTargetMerchantIdSaleHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', targetMerchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': PosSaleRequestSchema['~standard'] },
  response: { '~standard': PosSaleResponseSchema['~standard'] },
})

export const getMerchantIdPosTargetMerchantIdStoreHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', targetMerchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': PosListResponseSchema['~standard'] },
})

export const postMerchantIdPosTargetMerchantIdStoreHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', targetMerchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': PosStoreSchema['~standard'] },
  response: { '~standard': PosStoreSchema['~standard'] },
})

export const getMerchantIdPosTargetMerchantIdStoreStoreCodeHandler = defineHandler({
  param: {
    '~standard': type({ merchantId: 'string', targetMerchantId: 'string', storeCode: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': PosStoreSchema['~standard'] },
})

export const deleteMerchantIdPosTargetMerchantIdStoreStoreCodeHandler = defineHandler({
  param: {
    '~standard': type({ merchantId: 'string', targetMerchantId: 'string', storeCode: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const postMerchantIdProductdeliverytimeHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ProductDeliveryTimeSchema['~standard'] },
  response: { '~standard': ProductDeliveryTimeSchema['~standard'] },
})

export const getMerchantIdProductdeliverytimeProductIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', productId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProductDeliveryTimeSchema['~standard'] },
})

export const deleteMerchantIdProductdeliverytimeProductIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', productId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const getMerchantIdProductsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProductsListResponseSchema['~standard'] },
})

export const postMerchantIdProductsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'feedId?': 'string',
    })['~standard'],
  },
  json: { '~standard': ProductSchema['~standard'] },
  response: { '~standard': ProductSchema['~standard'] },
})

export const getMerchantIdProductsProductIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', productId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProductSchema['~standard'] },
})

export const deleteMerchantIdProductsProductIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', productId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'feedId?': 'string',
    })['~standard'],
  },
})

export const patchMerchantIdProductsProductIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', productId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': ProductSchema['~standard'] },
  response: { '~standard': ProductSchema['~standard'] },
})

export const postMerchantIdProductsProductIdLocalinventoryHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', productId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': LocalInventorySchema['~standard'] },
  response: { '~standard': LocalInventorySchema['~standard'] },
})

export const postMerchantIdProductsProductIdRegionalinventoryHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', productId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RegionalInventorySchema['~standard'] },
  response: { '~standard': RegionalInventorySchema['~standard'] },
})

export const getMerchantIdProductstatusesHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'destinations?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProductstatusesListResponseSchema['~standard'] },
})

export const getMerchantIdProductstatusesProductIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', productId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'destinations?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': ProductStatusSchema['~standard'] },
})

export const getMerchantIdProductstatusesProductIdRepricingreportsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', productId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'endDate?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'ruleId?': 'string',
      'startDate?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListRepricingProductReportsResponseSchema['~standard'] },
})

export const postMerchantIdPromotionsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': PromotionSchema['~standard'] },
  response: { '~standard': PromotionSchema['~standard'] },
})

export const getMerchantIdPromotionsIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': PromotionSchema['~standard'] },
})

export const getMerchantIdPubsubnotificationsettingsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': PubsubNotificationSettingsSchema['~standard'] },
})

export const putMerchantIdPubsubnotificationsettingsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': PubsubNotificationSettingsSchema['~standard'] },
  response: { '~standard': PubsubNotificationSettingsSchema['~standard'] },
})

export const getMerchantIdQuotasHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListMethodQuotasResponseSchema['~standard'] },
})

export const getMerchantIdRecommendationsGenerateHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'allowedTag?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'languageCode?': 'string',
    })['~standard'],
  },
  response: { '~standard': GenerateRecommendationsResponseSchema['~standard'] },
})

export const postMerchantIdRecommendationsReportInteractionHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReportInteractionRequestSchema['~standard'] },
})

export const getMerchantIdRegionsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListRegionsResponseSchema['~standard'] },
})

export const postMerchantIdRegionsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'regionId?': 'string',
    })['~standard'],
  },
  json: { '~standard': RegionSchema['~standard'] },
  response: { '~standard': RegionSchema['~standard'] },
})

export const getMerchantIdRegionsRegionIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', regionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': RegionSchema['~standard'] },
})

export const deleteMerchantIdRegionsRegionIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', regionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const patchMerchantIdRegionsRegionIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', regionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': RegionSchema['~standard'] },
  response: { '~standard': RegionSchema['~standard'] },
})

export const postMerchantIdReportsSearchHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SearchRequestSchema['~standard'] },
  response: { '~standard': SearchResponseSchema['~standard'] },
})

export const getMerchantIdRepricingrulesHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'countryCode?': 'string',
      'languageCode?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListRepricingRulesResponseSchema['~standard'] },
})

export const postMerchantIdRepricingrulesHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'ruleId?': 'string',
    })['~standard'],
  },
  json: { '~standard': RepricingRuleSchema['~standard'] },
  response: { '~standard': RepricingRuleSchema['~standard'] },
})

export const getMerchantIdRepricingrulesRuleIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', ruleId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': RepricingRuleSchema['~standard'] },
})

export const deleteMerchantIdRepricingrulesRuleIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', ruleId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const patchMerchantIdRepricingrulesRuleIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', ruleId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RepricingRuleSchema['~standard'] },
  response: { '~standard': RepricingRuleSchema['~standard'] },
})

export const getMerchantIdRepricingrulesRuleIdRepricingreportsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', ruleId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'endDate?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'startDate?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListRepricingRuleReportsResponseSchema['~standard'] },
})

export const getMerchantIdReturnaddressHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'country?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ReturnaddressListResponseSchema['~standard'] },
})

export const postMerchantIdReturnaddressHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReturnAddressSchema['~standard'] },
  response: { '~standard': ReturnAddressSchema['~standard'] },
})

export const getMerchantIdReturnaddressReturnAddressIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', returnAddressId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ReturnAddressSchema['~standard'] },
})

export const deleteMerchantIdReturnaddressReturnAddressIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', returnAddressId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const getMerchantIdReturnpolicyHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ReturnpolicyListResponseSchema['~standard'] },
})

export const postMerchantIdReturnpolicyHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReturnPolicySchema['~standard'] },
  response: { '~standard': ReturnPolicySchema['~standard'] },
})

export const getMerchantIdReturnpolicyReturnPolicyIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', returnPolicyId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ReturnPolicySchema['~standard'] },
})

export const deleteMerchantIdReturnpolicyReturnPolicyIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', returnPolicyId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const getMerchantIdReturnpolicyonlineHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListReturnPolicyOnlineResponseSchema['~standard'] },
})

export const postMerchantIdReturnpolicyonlineHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReturnPolicyOnlineSchema['~standard'] },
  response: { '~standard': ReturnPolicyOnlineSchema['~standard'] },
})

export const getMerchantIdReturnpolicyonlineReturnPolicyIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', returnPolicyId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ReturnPolicyOnlineSchema['~standard'] },
})

export const deleteMerchantIdReturnpolicyonlineReturnPolicyIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', returnPolicyId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const patchMerchantIdReturnpolicyonlineReturnPolicyIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', returnPolicyId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReturnPolicyOnlineSchema['~standard'] },
  response: { '~standard': ReturnPolicyOnlineSchema['~standard'] },
})

export const getMerchantIdSettlementreportsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'transferEndDate?': 'string',
      'transferStartDate?': 'string',
    })['~standard'],
  },
  response: { '~standard': SettlementreportsListResponseSchema['~standard'] },
})

export const getMerchantIdSettlementreportsSettlementIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', settlementId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': SettlementReportSchema['~standard'] },
})

export const getMerchantIdSettlementreportsSettlementIdTransactionsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', settlementId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'transactionIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': SettlementtransactionsListResponseSchema['~standard'] },
})

export const getMerchantIdShippingsettingsHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ShippingsettingsListResponseSchema['~standard'] },
})

export const getMerchantIdShippingsettingsAccountIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ShippingSettingsSchema['~standard'] },
})

export const putMerchantIdShippingsettingsAccountIdHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ShippingSettingsSchema['~standard'] },
  response: { '~standard': ShippingSettingsSchema['~standard'] },
})

export const getMerchantIdShoppingadsprogramHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ShoppingAdsProgramStatusSchema['~standard'] },
})

export const postMerchantIdShoppingadsprogramRequestreviewHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RequestReviewShoppingAdsRequestSchema['~standard'] },
})

export const getMerchantIdSupportedCarriersHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ShippingsettingsGetSupportedCarriersResponseSchema['~standard'] },
})

export const getMerchantIdSupportedHolidaysHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ShippingsettingsGetSupportedHolidaysResponseSchema['~standard'] },
})

export const getMerchantIdSupportedPickupServicesHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ShippingsettingsGetSupportedPickupServicesResponseSchema['~standard'] },
})

export const postMerchantIdTestordersHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OrdersCreateTestOrderRequestSchema['~standard'] },
  response: { '~standard': OrdersCreateTestOrderResponseSchema['~standard'] },
})

export const postMerchantIdTestordersOrderIdAdvanceHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OrdersAdvanceTestOrderResponseSchema['~standard'] },
})

export const postMerchantIdTestordersOrderIdCancelByCustomerHandler = defineHandler({
  param: { '~standard': type({ merchantId: 'string', orderId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OrdersCancelTestOrderByCustomerRequestSchema['~standard'] },
  response: { '~standard': OrdersCancelTestOrderByCustomerResponseSchema['~standard'] },
})

export const getMerchantIdTestordertemplatesTemplateNameHandler = defineHandler({
  param: {
    '~standard': type({
      merchantId: 'string',
      templateName:
        "'TEMPLATE1' | 'TEMPLATE2' | 'TEMPLATE1A' | 'TEMPLATE1B' | 'TEMPLATE3' | 'TEMPLATE4'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'country?': 'string',
    })['~standard'],
  },
  response: { '~standard': OrdersGetTestOrderTemplateResponseSchema['~standard'] },
})
