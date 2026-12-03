import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccountAdsLinkSchema = v.partial(
  v.object({
    adsId: v.pipe(v.string(), v.description('Customer ID of the Ads account.')),
    status: v.pipe(
      v.string(),
      v.description(
        'Status of the link between this Merchant Center account and the Ads account. Upon retrieval, it represents the actual status of the link and can be either `active` if it was approved in Google Ads or `pending` if it\'s pending approval. Upon insertion, it represents the *intended* status of the link. Re-uploading a link with status `active` when it\'s still pending or with status `pending` when it\'s already active will have no effect: the status will remain unchanged. Re-uploading a link with deprecated status `inactive` is equivalent to not submitting the link at all and will delete the link if it was active or cancel the link request if it was pending. Acceptable values are: - "`active`" - "`pending`" ',
      ),
    ),
  }),
)

export type AccountAdsLink = v.InferOutput<typeof AccountAdsLinkSchema>

export const AccountImageImprovementsSettingsSchema = v.pipe(
  v.partial(
    v.object({
      allowAutomaticImageImprovements: v.pipe(
        v.boolean(),
        v.description('Enables automatic image improvements.'),
      ),
    }),
  ),
  v.description('Settings for the Automatic Image Improvements.'),
)

export type AccountImageImprovementsSettings = v.InferOutput<
  typeof AccountImageImprovementsSettingsSchema
>

export const AccountImageImprovementsSchema = v.pipe(
  v.partial(
    v.object({
      accountImageImprovementsSettings: v.pipe(
        AccountImageImprovementsSettingsSchema,
        v.description(
          'Determines how the images should be automatically updated. If this field is not present, then the settings will be deleted. If there are no settings for subaccount, they are inherited from aggregator.',
        ),
      ),
      effectiveAllowAutomaticImageImprovements: v.pipe(
        v.boolean(),
        v.description(
          'Output only. The effective value of allow_automatic_image_improvements. If account_image_improvements_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "This improvement will attempt to automatically correct submitted images if they don't meet the [image requirements](https://support.google.com/merchants/answer/6324350), for example, removing overlays. If successful, the image will be replaced and approved. This improvement is only applied to images of disapproved offers. For more information see: [Automatic image improvements](https://support.google.com/merchants/answer/9242973)",
  ),
)

export type AccountImageImprovements = v.InferOutput<typeof AccountImageImprovementsSchema>

export const AccountItemUpdatesSettingsSchema = v.pipe(
  v.partial(
    v.object({
      allowAvailabilityUpdates: v.pipe(
        v.boolean(),
        v.description(
          "If availability updates are enabled, any previous availability values get overwritten if Google finds an out-of-stock annotation on the offer's page. If additionally `allow_availability_updates` field is set to true, values get overwritten if Google finds an in-stock annotation on the offer’s page.",
        ),
      ),
      allowConditionUpdates: v.pipe(
        v.boolean(),
        v.description(
          'If condition updates are enabled, Google always updates item condition with the condition detected from the details of your product.',
        ),
      ),
      allowPriceUpdates: v.pipe(
        v.boolean(),
        v.description(
          'If price updates are enabled, Google always updates the active price with the crawled information.',
        ),
      ),
      allowStrictAvailabilityUpdates: v.pipe(
        v.boolean(),
        v.description(
          "If allow_availability_updates is enabled, items are automatically updated in all your Shopping target countries. By default, availability updates will only be applied to items that are 'out of stock' on your website but 'in stock' on Shopping. Set this to true to also update items that are 'in stock' on your website, but 'out of stock' on Google Shopping. In order for this field to have an effect, you must also allow availability updates.",
        ),
      ),
    }),
  ),
  v.description('Settings for the Automatic Item Updates.'),
)

export type AccountItemUpdatesSettings = v.InferOutput<typeof AccountItemUpdatesSettingsSchema>

export const AccountItemUpdatesSchema = v.pipe(
  v.partial(
    v.object({
      accountItemUpdatesSettings: v.pipe(
        AccountItemUpdatesSettingsSchema,
        v.description(
          'Determines which attributes of the items should be automatically updated. If this field is not present, then the settings will be deleted. If there are no settings for subaccount, they are inherited from aggregator.',
        ),
      ),
      effectiveAllowAvailabilityUpdates: v.pipe(
        v.boolean(),
        v.description(
          'Output only. The effective value of allow_availability_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
        ),
        v.metadata({ readOnly: true }),
      ),
      effectiveAllowConditionUpdates: v.pipe(
        v.boolean(),
        v.description(
          'Output only. The effective value of allow_condition_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
        ),
        v.metadata({ readOnly: true }),
      ),
      effectiveAllowPriceUpdates: v.pipe(
        v.boolean(),
        v.description(
          'Output only. The effective value of allow_price_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
        ),
        v.metadata({ readOnly: true }),
      ),
      effectiveAllowStrictAvailabilityUpdates: v.pipe(
        v.boolean(),
        v.description(
          'Output only. The effective value of allow_strict_availability_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "Turning on [item updates](https://support.google.com/merchants/answer/3246284) allows Google to automatically update items for you. When item updates are on, Google uses the structured data markup on the website and advanced data extractors to update the price and availability of the items. When the item updates are off, items with mismatched data aren't shown.",
  ),
)

export type AccountItemUpdates = v.InferOutput<typeof AccountItemUpdatesSchema>

export const AccountShippingImprovementsSchema = v.pipe(
  v.partial(
    v.object({
      allowShippingImprovements: v.pipe(
        v.boolean(),
        v.description('Enables automatic shipping improvements.'),
      ),
    }),
  ),
  v.description(
    'Not available for MCAs [accounts](https://support.google.com/merchants/answer/188487). By turning on [automatic shipping improvements](https://support.google.com/merchants/answer/10027038), you are allowing Google to improve the accuracy of your delivery times shown to shoppers using Google. More accurate delivery times, especially when faster, typically lead to better conversion rates. Google will improve your estimated delivery times based on various factors: * Delivery address of an order * Current handling time and shipping time settings * Estimated weekdays or business days * Parcel tracking data',
  ),
)

export type AccountShippingImprovements = v.InferOutput<typeof AccountShippingImprovementsSchema>

export const AccountAutomaticImprovementsSchema = v.pipe(
  v.partial(
    v.object({
      imageImprovements: v.pipe(
        AccountImageImprovementsSchema,
        v.description(
          "This improvement will attempt to automatically correct submitted images if they don't meet the [image requirements](https://support.google.com/merchants/answer/6324350), for example, removing overlays. If successful, the image will be replaced and approved. This improvement is only applied to images of disapproved offers. For more information see: [Automatic image improvements](https://support.google.com/merchants/answer/9242973) This field is only updated (cleared) if provided.",
        ),
      ),
      itemUpdates: v.pipe(
        AccountItemUpdatesSchema,
        v.description(
          "Turning on [item updates](https://support.google.com/merchants/answer/3246284) allows Google to automatically update items for you. When item updates are on, Google uses the structured data markup on the website and advanced data extractors to update the price and availability of the items. When the item updates are off, items with mismatched data aren't shown. This field is only updated (cleared) if provided.",
        ),
      ),
      shippingImprovements: v.pipe(
        AccountShippingImprovementsSchema,
        v.description(
          'Not available for MCAs [accounts](https://support.google.com/merchants/answer/188487). By turning on [automatic shipping improvements](https://support.google.com/merchants/answer/10027038), you are allowing Google to improve the accuracy of your delivery times shown to shoppers using Google. More accurate delivery times, especially when faster, typically lead to better conversion rates. Google will improve your estimated delivery times based on various factors: - Delivery address of an order - Current handling time and shipping time settings - Estimated weekdays or business days - Parcel tracking data This field is only updated (cleared) if provided.',
        ),
      ),
    }),
  ),
  v.description(
    'The automatic improvements of the account can be used to automatically update items, improve images and shipping.',
  ),
)

export type AccountAutomaticImprovements = v.InferOutput<typeof AccountAutomaticImprovementsSchema>

export const AccountAddressSchema = v.partial(
  v.object({
    country: v.pipe(
      v.string(),
      v.description(
        'CLDR country code (for example, "US"). All MCA sub-accounts inherit the country of their parent MCA by default, however the country can be updated for individual sub-accounts.',
      ),
    ),
    locality: v.pipe(
      v.string(),
      v.description(
        'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
      ),
    ),
    postalCode: v.pipe(v.string(), v.description('Postal code or ZIP (for example, "94043").')),
    region: v.pipe(
      v.string(),
      v.description(
        'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
      ),
    ),
    streetAddress: v.pipe(
      v.string(),
      v.description('Street-level part of the address. Use `\\n` to add a second line.'),
    ),
  }),
)

export type AccountAddress = v.InferOutput<typeof AccountAddressSchema>

export const AccountCustomerServiceSchema = v.partial(
  v.object({
    email: v.pipe(v.string(), v.description('Customer service email.')),
    phoneNumber: v.pipe(v.string(), v.description('Customer service phone number.')),
    url: v.pipe(v.string(), v.description('Customer service URL.')),
  }),
)

export type AccountCustomerService = v.InferOutput<typeof AccountCustomerServiceSchema>

export const AccountBusinessInformationSchema = v.partial(
  v.object({
    address: v.pipe(
      AccountAddressSchema,
      v.description('The address of the business. Use `\\n` to add a second address line.'),
    ),
    customerService: v.pipe(
      AccountCustomerServiceSchema,
      v.description('The customer service information of the business.'),
    ),
    koreanBusinessRegistrationNumber: v.pipe(
      v.string(),
      v.description(
        'The 10-digit [Korean business registration number](https://support.google.com/merchants/answer/9037766) separated with dashes in the format: XXX-XX-XXXXX. This field will only be updated if explicitly set.',
      ),
    ),
    phoneNumber: v.pipe(
      v.string(),
      v.description(
        'The phone number of the business in [E.164](https://en.wikipedia.org/wiki/E.164) format. This can only be updated if a verified phone number is not already set. To replace a verified phone number use the `Accounts.requestphoneverification` and `Accounts.verifyphonenumber`.',
      ),
    ),
    phoneVerificationStatus: v.pipe(
      v.string(),
      v.description(
        'Verification status of the phone number of the business. This status is read only and can be updated only by successful phone verification. Acceptable values are: - "`verified`" - "`unverified`" ',
      ),
    ),
  }),
)

export type AccountBusinessInformation = v.InferOutput<typeof AccountBusinessInformationSchema>

export const AccountConversionSettingsSchema = v.pipe(
  v.partial(
    v.object({
      freeListingsAutoTaggingEnabled: v.pipe(
        v.boolean(),
        v.description(
          'When enabled, free listing URLs have a parameter to enable conversion tracking for products owned by the current merchant account. See [auto-tagging](https://support.google.com/merchants/answer/11127659).',
        ),
      ),
    }),
  ),
  v.description('Settings for conversion tracking.'),
)

export type AccountConversionSettings = v.InferOutput<typeof AccountConversionSettingsSchema>

export const AccountGoogleMyBusinessLinkSchema = v.partial(
  v.object({
    gmbAccountId: v.pipe(
      v.string(),
      v.description(
        'The ID of the Business Profile. If this is provided, then `gmbEmail` is ignored. The value of this field should match the `accountId` used by the Business Profile API.',
      ),
    ),
    gmbEmail: v.pipe(
      v.string(),
      v.description(
        'The Business Profile email address of a specific account within a Business Profile. A sample account within a Business Profile could be a business account with set of locations, managed under the Business Profile.',
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'Status of the link between this Merchant Center account and the Business Profile. Acceptable values are: - "`active`" - "`pending`" ',
      ),
    ),
  }),
)

export type AccountGoogleMyBusinessLink = v.InferOutput<typeof AccountGoogleMyBusinessLinkSchema>

export const AccountUserSchema = v.partial(
  v.object({
    admin: v.pipe(v.boolean(), v.description('Whether user is an admin.')),
    emailAddress: v.pipe(v.string(), v.description("User's email address.")),
    orderManager: v.pipe(v.boolean(), v.description('Whether user is an order manager.')),
    paymentsAnalyst: v.pipe(
      v.boolean(),
      v.description('Whether user can access payment statements.'),
    ),
    paymentsManager: v.pipe(
      v.boolean(),
      v.description('Whether user can manage payment settings.'),
    ),
    reportingManager: v.pipe(v.boolean(), v.description('Whether user is a reporting manager.')),
  }),
)

export type AccountUser = v.InferOutput<typeof AccountUserSchema>

export const AccountYouTubeChannelLinkSchema = v.partial(
  v.object({
    channelId: v.pipe(v.string(), v.description('Channel ID.')),
    status: v.pipe(
      v.string(),
      v.description(
        "Status of the link between this Merchant Center account and the YouTube channel. Upon retrieval, it represents the actual status of the link and can be either `active` if it was approved in YT Creator Studio or `pending` if it's pending approval. Upon insertion, it represents the *intended* status of the link. Re-uploading a link with status `active` when it's still pending or with status `pending` when it's already active will have no effect: the status will remain unchanged. Re-uploading a link with deprecated status `inactive` is equivalent to not submitting the link at all and will delete the link if it was active or cancel the link request if it was pending.",
      ),
    ),
  }),
)

export type AccountYouTubeChannelLink = v.InferOutput<typeof AccountYouTubeChannelLinkSchema>

export const AccountSchema = v.pipe(
  v.partial(
    v.object({
      accountManagement: v.pipe(
        v.string(),
        v.description(
          'Output only. How the account is managed. Acceptable values are: - "`manual`" - "`automatic`" ',
        ),
        v.metadata({ readOnly: true }),
      ),
      adsLinks: v.pipe(
        v.array(AccountAdsLinkSchema),
        v.description(
          'Linked Ads accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the Ads interface or through the Google Ads API. To delete an active link, or to cancel a link request, remove it from the list.',
        ),
      ),
      adultContent: v.pipe(
        v.boolean(),
        v.description('Indicates whether the merchant sells adult content.'),
      ),
      automaticImprovements: v.pipe(
        AccountAutomaticImprovementsSchema,
        v.description(
          'The automatic improvements of the account can be used to automatically update items, improve images and shipping. Each section inside AutomaticImprovements is updated separately.',
        ),
      ),
      automaticLabelIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Automatically created label IDs that are assigned to the account by CSS Center.',
        ),
      ),
      businessInformation: v.pipe(
        AccountBusinessInformationSchema,
        v.description('The business information of the account.'),
      ),
      conversionSettings: v.pipe(
        AccountConversionSettingsSchema,
        v.description('Settings for conversion tracking.'),
      ),
      cssId: v.pipe(v.string(), v.description('ID of CSS the account belongs to.')),
      googleMyBusinessLink: v.pipe(
        AccountGoogleMyBusinessLinkSchema,
        v.description(
          'The Business Profile which is linked or in the process of being linked with the Merchant Center account.',
        ),
      ),
      id: v.pipe(v.string(), v.description('Required. 64-bit Merchant Center account ID.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#account`".',
        ),
      ),
      labelIds: v.pipe(
        v.array(v.string()),
        v.description('Manually created label IDs that are assigned to the account by CSS.'),
      ),
      name: v.pipe(v.string(), v.description('Required. Display name for the account.')),
      sellerId: v.pipe(
        v.string(),
        v.description('Client-specific, locally-unique, internal ID for the child account.'),
      ),
      users: v.pipe(
        v.array(AccountUserSchema),
        v.description(
          'Users with access to the account. Every account (except for subaccounts) must have at least one admin user.',
        ),
      ),
      websiteUrl: v.pipe(v.string(), v.description("The merchant's website.")),
      youtubeChannelLinks: v.pipe(
        v.array(AccountYouTubeChannelLinkSchema),
        v.description(
          'Linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
        ),
      ),
    }),
  ),
  v.description(
    "Account data. After the creation of a new account it may take a few minutes before it's fully operational. The methods delete, insert, and update require the admin role.",
  ),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      accessToken: v.pipe(v.string(), v.description('An OAuth access token.')),
      expiresIn: v.pipe(
        v.string(),
        v.description(
          'The amount of time, in seconds, after which the access token is no longer valid.',
        ),
      ),
      purpose: v.pipe(
        v.picklist([
          'ACCOUNT_CREDENTIALS_PURPOSE_UNSPECIFIED',
          'SHOPIFY_ORDER_MANAGEMENT',
          'SHOPIFY_INTEGRATION',
        ]),
        v.description('Indicates to Google how Google should use these OAuth tokens.'),
      ),
    }),
  ),
  v.description("Credentials allowing Google to call a partner's API on behalf of a merchant."),
)

export type AccountCredentials = v.InferOutput<typeof AccountCredentialsSchema>

export const AccountIdentifierSchema = v.partial(
  v.object({
    aggregatorId: v.pipe(
      v.string(),
      v.description(
        'The aggregator ID, set for aggregators and subaccounts (in that case, it represents the aggregator of the subaccount).',
      ),
    ),
    merchantId: v.pipe(
      v.string(),
      v.description('The merchant account ID, set for individual accounts and subaccounts.'),
    ),
  }),
)

export type AccountIdentifier = v.InferOutput<typeof AccountIdentifierSchema>

export const AccountLabelSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description('Immutable. The ID of account this label belongs to.'),
      ),
      description: v.pipe(v.string(), v.description('The description of this label.')),
      labelId: v.pipe(
        v.string(),
        v.description('Output only. The ID of the label.'),
        v.metadata({ readOnly: true }),
      ),
      labelType: v.pipe(
        v.picklist(['LABEL_TYPE_UNSPECIFIED', 'MANUAL', 'AUTOMATIC']),
        v.description('Output only. The type of this label.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('The display name of this label.')),
    }),
  ),
  v.description('Label assigned by CSS domain or CSS group to one of its sub-accounts.'),
)

export type AccountLabel = v.InferOutput<typeof AccountLabelSchema>

export const AccountReturnCarrierSchema = v.pipe(
  v.partial(
    v.object({
      carrierAccountId: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. The Google-provided unique carrier ID, used to update the resource.',
        ),
        v.metadata({ readOnly: true }),
      ),
      carrierAccountName: v.pipe(v.string(), v.description('Name of the carrier account.')),
      carrierAccountNumber: v.pipe(v.string(), v.description('Number of the carrier account.')),
      carrierCode: v.pipe(
        v.picklist(['CARRIER_CODE_UNSPECIFIED', 'FEDEX', 'UPS']),
        v.description('The carrier code enum. Accepts the values FEDEX or UPS.'),
      ),
    }),
  ),
  v.description(
    ' The return carrier information. This service is designed for merchants enrolled in the Buy on Google program. ',
  ),
)

export type AccountReturnCarrier = v.InferOutput<typeof AccountReturnCarrierSchema>

export const AccountStatusAccountLevelIssueSchema = v.partial(
  v.object({
    country: v.pipe(v.string(), v.description('Country for which this issue is reported.')),
    destination: v.pipe(
      v.string(),
      v.description(
        'The destination the issue applies to. If this field is empty then the issue applies to all available destinations.',
      ),
    ),
    detail: v.pipe(v.string(), v.description('Additional details about the issue.')),
    documentation: v.pipe(
      v.string(),
      v.description('The URL of a web page to help resolving this issue.'),
    ),
    id: v.pipe(v.string(), v.description('Issue identifier.')),
    severity: v.pipe(
      v.string(),
      v.description(
        'Severity of the issue. Acceptable values are: - "`critical`" - "`error`" - "`suggestion`" ',
      ),
    ),
    title: v.pipe(v.string(), v.description('Short description of the issue.')),
  }),
)

export type AccountStatusAccountLevelIssue = v.InferOutput<
  typeof AccountStatusAccountLevelIssueSchema
>

export const AccountStatusItemLevelIssueSchema = v.partial(
  v.object({
    attributeName: v.pipe(
      v.string(),
      v.description("The attribute's name, if the issue is caused by a single attribute."),
    ),
    code: v.pipe(v.string(), v.description('The error code of the issue.')),
    description: v.pipe(v.string(), v.description('A short issue description in English.')),
    detail: v.pipe(v.string(), v.description('A detailed issue description in English.')),
    documentation: v.pipe(
      v.string(),
      v.description('The URL of a web page to help with resolving this issue.'),
    ),
    numItems: v.pipe(v.string(), v.description('Number of items with this issue.')),
    resolution: v.pipe(
      v.string(),
      v.description('Whether the issue can be resolved by the merchant.'),
    ),
    servability: v.pipe(v.string(), v.description('How this issue affects serving of the offer.')),
  }),
)

export type AccountStatusItemLevelIssue = v.InferOutput<typeof AccountStatusItemLevelIssueSchema>

export const AccountStatusStatisticsSchema = v.partial(
  v.object({
    active: v.pipe(v.string(), v.description('Number of active offers.')),
    disapproved: v.pipe(v.string(), v.description('Number of disapproved offers.')),
    expiring: v.pipe(v.string(), v.description('Number of expiring offers.')),
    pending: v.pipe(v.string(), v.description('Number of pending offers.')),
  }),
)

export type AccountStatusStatistics = v.InferOutput<typeof AccountStatusStatisticsSchema>

export const AccountStatusProductsSchema = v.partial(
  v.object({
    channel: v.pipe(
      v.string(),
      v.description(
        'The channel the data applies to. Acceptable values are: - "`local`" - "`online`" ',
      ),
    ),
    country: v.pipe(v.string(), v.description('The country the data applies to.')),
    destination: v.pipe(v.string(), v.description('The destination the data applies to.')),
    itemLevelIssues: v.pipe(
      v.array(AccountStatusItemLevelIssueSchema),
      v.description('List of item-level issues.'),
    ),
    statistics: v.pipe(
      AccountStatusStatisticsSchema,
      v.description('Aggregated product statistics.'),
    ),
  }),
)

export type AccountStatusProducts = v.InferOutput<typeof AccountStatusProductsSchema>

export const AccountStatusSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description('The ID of the account for which the status is reported.'),
      ),
      accountLevelIssues: v.pipe(
        v.array(AccountStatusAccountLevelIssueSchema),
        v.description('A list of account level issues.'),
      ),
      accountManagement: v.pipe(
        v.string(),
        v.description(
          'How the account is managed. Acceptable values are: - "`manual`" - "`automatic`" ',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountStatus`"',
        ),
      ),
      products: v.pipe(
        v.array(AccountStatusProductsSchema),
        v.description(
          'List of product-related data by channel, destination, and country. Data in this field may be delayed by up to 30 minutes.',
        ),
      ),
      websiteClaimed: v.pipe(
        v.boolean(),
        v.description("Whether the account's website is claimed or not."),
      ),
    }),
  ),
  v.description(
    'The status of an account, that is, information about its products, which is computed offline and not returned immediately at insertion time.',
  ),
)

export type AccountStatus = v.InferOutput<typeof AccountStatusSchema>

export const AccountTaxTaxRuleSchema = v.pipe(
  v.partial(
    v.object({
      country: v.pipe(v.string(), v.description('Country code in which tax is applicable.')),
      locationId: v.pipe(
        v.string(),
        v.description(
          'Required. State (or province) is which the tax is applicable, described by its location ID (also called criteria ID).',
        ),
      ),
      ratePercent: v.pipe(
        v.string(),
        v.description(
          'Explicit tax rate in percent, represented as a floating point number without the percentage character. Must not be negative.',
        ),
      ),
      shippingTaxed: v.pipe(
        v.boolean(),
        v.description('If true, shipping charges are also taxed.'),
      ),
      useGlobalRate: v.pipe(
        v.boolean(),
        v.description(
          'Whether the tax rate is taken from a global tax table or specified explicitly.',
        ),
      ),
    }),
  ),
  v.description('Tax calculation rule to apply in a state or province (US only).'),
)

export type AccountTaxTaxRule = v.InferOutput<typeof AccountTaxTaxRuleSchema>

export const AccountTaxSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'Required. The ID of the account to which these account tax settings belong.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountTax`".',
        ),
      ),
      rules: v.pipe(
        v.array(AccountTaxTaxRuleSchema),
        v.description(
          'Tax rules. Updating the tax rules will enable "US" taxes (not reversible). Defining no rules is equivalent to not charging tax at all.',
        ),
      ),
    }),
  ),
  v.description('The tax settings of a merchant account. All methods require the admin role.'),
)

export type AccountTax = v.InferOutput<typeof AccountTaxSchema>

export const AccountsAuthInfoResponseSchema = v.partial(
  v.object({
    accountIdentifiers: v.pipe(
      v.array(AccountIdentifierSchema),
      v.description(
        'The account identifiers corresponding to the authenticated user. - For an individual account: only the merchant ID is defined - For an aggregator: only the aggregator ID is defined - For a subaccount of an MCA: both the merchant ID and the aggregator ID are defined. ',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsAuthInfoResponse`".',
      ),
    ),
  }),
)

export type AccountsAuthInfoResponse = v.InferOutput<typeof AccountsAuthInfoResponseSchema>

export const AccountsClaimWebsiteResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsClaimWebsiteResponse`".',
      ),
    ),
  }),
)

export type AccountsClaimWebsiteResponse = v.InferOutput<typeof AccountsClaimWebsiteResponseSchema>

export const AccountsCustomBatchRequestEntryLinkRequestSchema = v.partial(
  v.object({
    action: v.pipe(
      v.string(),
      v.description(
        'Action to perform for this link. The `"request"` action is only available to select merchants. Acceptable values are: - "`approve`" - "`remove`" - "`request`" ',
      ),
    ),
    linkType: v.pipe(
      v.string(),
      v.description(
        'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" - "`paymentServiceProvider`" ',
      ),
    ),
    linkedAccountId: v.pipe(v.string(), v.description('The ID of the linked account.')),
    services: v.pipe(
      v.array(v.string()),
      v.description(
        'Provided services. Acceptable values are: - "`shoppingAdsProductManagement`" - "`shoppingActionsProductManagement`" - "`shoppingActionsOrderManagement`" - "`paymentProcessing`" ',
      ),
    ),
  }),
)

export type AccountsCustomBatchRequestEntryLinkRequest = v.InferOutput<
  typeof AccountsCustomBatchRequestEntryLinkRequestSchema
>

export const AccountsCustomBatchRequestEntrySchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(
        AccountSchema,
        v.description(
          'The account to create or update. Only defined if the method is `insert` or `update`.',
        ),
      ),
      accountId: v.pipe(
        v.string(),
        v.description(
          'The ID of the targeted account. Only defined if the method is not `insert`.',
        ),
      ),
      batchId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('An entry ID, unique within the batch request.'),
      ),
      force: v.pipe(
        v.boolean(),
        v.description(
          'Whether the account should be deleted if the account has offers. Only applicable if the method is `delete`.',
        ),
      ),
      labelIds: v.pipe(
        v.array(v.string()),
        v.description("Label IDs for the 'updatelabels' request."),
      ),
      linkRequest: v.pipe(
        AccountsCustomBatchRequestEntryLinkRequestSchema,
        v.description('Details about the `link` request.'),
      ),
      merchantId: v.pipe(v.string(), v.description('The ID of the managing account.')),
      method: v.pipe(
        v.string(),
        v.description(
          'The method of the batch entry. Acceptable values are: - "`claimWebsite`" - "`delete`" - "`get`" - "`insert`" - "`link`" - "`update`" ',
        ),
      ),
      overwrite: v.pipe(
        v.boolean(),
        v.description(
          'Only applicable if the method is `claimwebsite`. Indicates whether or not to take the claim from another account in case there is a conflict.',
        ),
      ),
      view: v.pipe(
        v.string(),
        v.description("Controls which fields are visible. Only applicable if the method is 'get'."),
      ),
    }),
  ),
  v.description('A batch entry encoding a single non-batch accounts request.'),
)

export type AccountsCustomBatchRequestEntry = v.InferOutput<
  typeof AccountsCustomBatchRequestEntrySchema
>

export const AccountsCustomBatchRequestSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(AccountsCustomBatchRequestEntrySchema),
      v.description('The request entries to be processed in the batch.'),
    ),
  }),
)

export type AccountsCustomBatchRequest = v.InferOutput<typeof AccountsCustomBatchRequestSchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      domain: v.pipe(v.string(), v.description('The domain of the error.')),
      message: v.pipe(v.string(), v.description('A description of the error.')),
      reason: v.pipe(v.string(), v.description('The error code.')),
    }),
  ),
  v.description('An error returned by the API.'),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorsSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The HTTP status of the first error in `errors`.'),
      ),
      errors: v.pipe(v.array(ErrorSchema), v.description('A list of errors.')),
      message: v.pipe(v.string(), v.description('The message of the first error in `errors`.')),
    }),
  ),
  v.description('A list of errors returned by a failed batch entry.'),
)

export type Errors = v.InferOutput<typeof ErrorsSchema>

export const AccountsCustomBatchResponseEntrySchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(
        AccountSchema,
        v.description(
          'The retrieved, created, or updated account. Not defined if the method was `delete`, `claimwebsite` or `link`.',
        ),
      ),
      batchId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The ID of the request entry this entry responds to.'),
      ),
      errors: v.pipe(
        ErrorsSchema,
        v.description(
          'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountsCustomBatchResponseEntry`"',
        ),
      ),
    }),
  ),
  v.description('A batch entry encoding a single non-batch accounts response.'),
)

export type AccountsCustomBatchResponseEntry = v.InferOutput<
  typeof AccountsCustomBatchResponseEntrySchema
>

export const AccountsCustomBatchResponseSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(AccountsCustomBatchResponseEntrySchema),
      v.description('The result of the execution of the batch requests.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsCustomBatchResponse`".',
      ),
    ),
  }),
)

export type AccountsCustomBatchResponse = v.InferOutput<typeof AccountsCustomBatchResponseSchema>

export const ECommercePlatformLinkInfoSchema = v.pipe(
  v.partial(
    v.object({
      externalAccountId: v.pipe(
        v.string(),
        v.description('The id used by the third party service provider to identify the merchant.'),
      ),
    }),
  ),
  v.description('Additional information required for E_COMMERCE_PLATFORM link type.'),
)

export type ECommercePlatformLinkInfo = v.InferOutput<typeof ECommercePlatformLinkInfoSchema>

export const PaymentServiceProviderLinkInfoSchema = v.pipe(
  v.partial(
    v.object({
      externalAccountBusinessCountry: v.pipe(
        v.string(),
        v.description(
          'The business country of the merchant account as identified by the third party service provider.',
        ),
      ),
      externalAccountId: v.pipe(
        v.string(),
        v.description('The id used by the third party service provider to identify the merchant.'),
      ),
    }),
  ),
  v.description('Additional information required for PAYMENT_SERVICE_PROVIDER link type.'),
)

export type PaymentServiceProviderLinkInfo = v.InferOutput<
  typeof PaymentServiceProviderLinkInfoSchema
>

export const AccountsLinkRequestSchema = v.partial(
  v.object({
    action: v.pipe(
      v.string(),
      v.description(
        'Action to perform for this link. The `"request"` action is only available to select merchants. Acceptable values are: - "`approve`" - "`remove`" - "`request`" ',
      ),
    ),
    eCommercePlatformLinkInfo: v.pipe(
      ECommercePlatformLinkInfoSchema,
      v.description('Additional information required for `eCommercePlatform` link type.'),
    ),
    linkType: v.pipe(
      v.string(),
      v.description(
        'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" - "`paymentServiceProvider`" ',
      ),
    ),
    linkedAccountId: v.pipe(v.string(), v.description('The ID of the linked account.')),
    paymentServiceProviderLinkInfo: v.pipe(
      PaymentServiceProviderLinkInfoSchema,
      v.description('Additional information required for `paymentServiceProvider` link type.'),
    ),
    services: v.pipe(
      v.array(v.string()),
      v.description(
        ' Acceptable values are: - "`shoppingAdsProductManagement`" - "`shoppingActionsProductManagement`" - "`shoppingActionsOrderManagement`" - "`paymentProcessing`" ',
      ),
    ),
  }),
)

export type AccountsLinkRequest = v.InferOutput<typeof AccountsLinkRequestSchema>

export const AccountsLinkResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsLinkResponse`".',
      ),
    ),
  }),
)

export type AccountsLinkResponse = v.InferOutput<typeof AccountsLinkResponseSchema>

export const LinkServiceSchema = v.partial(
  v.object({
    service: v.pipe(
      v.string(),
      v.description(
        'Service provided to or by the linked account. Acceptable values are: - "`shoppingActionsOrderManagement`" - "`shoppingActionsProductManagement`" - "`shoppingAdsProductManagement`" - "`paymentProcessing`" ',
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'Status of the link Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
      ),
    ),
  }),
)

export type LinkService = v.InferOutput<typeof LinkServiceSchema>

export const LinkedAccountSchema = v.partial(
  v.object({
    linkedAccountId: v.pipe(v.string(), v.description('The ID of the linked account.')),
    services: v.pipe(v.array(LinkServiceSchema), v.description('List of provided services.')),
  }),
)

export type LinkedAccount = v.InferOutput<typeof LinkedAccountSchema>

export const AccountsListLinksResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsListLinksResponse`".',
      ),
    ),
    links: v.pipe(v.array(LinkedAccountSchema), v.description('The list of available links.')),
    nextPageToken: v.pipe(
      v.string(),
      v.description('The token for the retrieval of the next page of links.'),
    ),
  }),
)

export type AccountsListLinksResponse = v.InferOutput<typeof AccountsListLinksResponseSchema>

export const AccountsListResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsListResponse`".',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description('The token for the retrieval of the next page of accounts.'),
    ),
    resources: v.array(AccountSchema),
  }),
)

export type AccountsListResponse = v.InferOutput<typeof AccountsListResponseSchema>

export const AccountsUpdateLabelsRequestSchema = v.partial(
  v.object({
    labelIds: v.pipe(
      v.array(v.string()),
      v.description('The IDs of labels that should be assigned to the account.'),
    ),
  }),
)

export type AccountsUpdateLabelsRequest = v.InferOutput<typeof AccountsUpdateLabelsRequestSchema>

export const AccountsUpdateLabelsResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsUpdateLabelsResponse`".',
      ),
    ),
  }),
)

export type AccountsUpdateLabelsResponse = v.InferOutput<typeof AccountsUpdateLabelsResponseSchema>

export const AccountstatusesCustomBatchRequestEntrySchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description('The ID of the (sub-)account whose status to get.'),
      ),
      batchId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('An entry ID, unique within the batch request.'),
      ),
      destinations: v.pipe(
        v.array(v.string()),
        v.description(
          'If set, only issues for the specified destinations are returned, otherwise only issues for the Shopping destination.',
        ),
      ),
      merchantId: v.pipe(v.string(), v.description('The ID of the managing account.')),
      method: v.pipe(
        v.string(),
        v.description('The method of the batch entry. Acceptable values are: - "`get`" '),
      ),
    }),
  ),
  v.description('A batch entry encoding a single non-batch accountstatuses request.'),
)

export type AccountstatusesCustomBatchRequestEntry = v.InferOutput<
  typeof AccountstatusesCustomBatchRequestEntrySchema
>

export const AccountstatusesCustomBatchRequestSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(AccountstatusesCustomBatchRequestEntrySchema),
      v.description('The request entries to be processed in the batch.'),
    ),
  }),
)

export type AccountstatusesCustomBatchRequest = v.InferOutput<
  typeof AccountstatusesCustomBatchRequestSchema
>

export const AccountstatusesCustomBatchResponseEntrySchema = v.pipe(
  v.partial(
    v.object({
      accountStatus: v.pipe(
        AccountStatusSchema,
        v.description(
          'The requested account status. Defined if and only if the request was successful.',
        ),
      ),
      batchId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The ID of the request entry this entry responds to.'),
      ),
      errors: v.pipe(
        ErrorsSchema,
        v.description(
          'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
        ),
      ),
    }),
  ),
  v.description('A batch entry encoding a single non-batch accountstatuses response.'),
)

export type AccountstatusesCustomBatchResponseEntry = v.InferOutput<
  typeof AccountstatusesCustomBatchResponseEntrySchema
>

export const AccountstatusesCustomBatchResponseSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(AccountstatusesCustomBatchResponseEntrySchema),
      v.description('The result of the execution of the batch requests.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountstatusesCustomBatchResponse`".',
      ),
    ),
  }),
)

export type AccountstatusesCustomBatchResponse = v.InferOutput<
  typeof AccountstatusesCustomBatchResponseSchema
>

export const AccountstatusesListResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountstatusesListResponse`".',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description('The token for the retrieval of the next page of account statuses.'),
    ),
    resources: v.array(AccountStatusSchema),
  }),
)

export type AccountstatusesListResponse = v.InferOutput<typeof AccountstatusesListResponseSchema>

export const AccounttaxCustomBatchRequestEntrySchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description('The ID of the account for which to get/update account tax settings.'),
      ),
      accountTax: v.pipe(
        AccountTaxSchema,
        v.description(
          'The account tax settings to update. Only defined if the method is `update`.',
        ),
      ),
      batchId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('An entry ID, unique within the batch request.'),
      ),
      merchantId: v.pipe(v.string(), v.description('The ID of the managing account.')),
      method: v.pipe(
        v.string(),
        v.description(
          'The method of the batch entry. Acceptable values are: - "`get`" - "`update`" ',
        ),
      ),
    }),
  ),
  v.description('A batch entry encoding a single non-batch accounttax request.'),
)

export type AccounttaxCustomBatchRequestEntry = v.InferOutput<
  typeof AccounttaxCustomBatchRequestEntrySchema
>

export const AccounttaxCustomBatchRequestSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(AccounttaxCustomBatchRequestEntrySchema),
      v.description('The request entries to be processed in the batch.'),
    ),
  }),
)

export type AccounttaxCustomBatchRequest = v.InferOutput<typeof AccounttaxCustomBatchRequestSchema>

export const AccounttaxCustomBatchResponseEntrySchema = v.pipe(
  v.partial(
    v.object({
      accountTax: v.pipe(
        AccountTaxSchema,
        v.description('The retrieved or updated account tax settings.'),
      ),
      batchId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The ID of the request entry this entry responds to.'),
      ),
      errors: v.pipe(
        ErrorsSchema,
        v.description(
          'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#accounttaxCustomBatchResponseEntry`"',
        ),
      ),
    }),
  ),
  v.description('A batch entry encoding a single non-batch accounttax response.'),
)

export type AccounttaxCustomBatchResponseEntry = v.InferOutput<
  typeof AccounttaxCustomBatchResponseEntrySchema
>

export const AccounttaxCustomBatchResponseSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(AccounttaxCustomBatchResponseEntrySchema),
      v.description('The result of the execution of the batch requests.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#accounttaxCustomBatchResponse`".',
      ),
    ),
  }),
)

export type AccounttaxCustomBatchResponse = v.InferOutput<
  typeof AccounttaxCustomBatchResponseSchema
>

export const AccounttaxListResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#accounttaxListResponse`".',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description('The token for the retrieval of the next page of account tax settings.'),
    ),
    resources: v.array(AccountTaxSchema),
  }),
)

export type AccounttaxListResponse = v.InferOutput<typeof AccounttaxListResponseSchema>

export const ActivateBuyOnGoogleProgramRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for the ActivateProgram method.'),
)

export type ActivateBuyOnGoogleProgramRequest = v.InferOutput<
  typeof ActivateBuyOnGoogleProgramRequestSchema
>

export const AddressSchema = v.partial(
  v.object({
    administrativeArea: v.pipe(
      v.string(),
      v.description(
        'Required. Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
      ),
    ),
    city: v.pipe(
      v.string(),
      v.description(
        'Required. City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
      ),
    ),
    country: v.pipe(
      v.string(),
      v.description(
        'Required. [CLDR country code](https://github.com/unicode-org/cldr/blob/latest/common/main/en.xml) (for example, "US").',
      ),
    ),
    postalCode: v.pipe(
      v.string(),
      v.description('Required. Postal code or ZIP (for example, "94043").'),
    ),
    streetAddress: v.pipe(
      v.string(),
      v.description('Street-level part of the address. Use `\\n` to add a second line.'),
    ),
  }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const PriceSchema = v.partial(
  v.object({
    currency: v.pipe(v.string(), v.description('The currency of the price.')),
    value: v.pipe(v.string(), v.description('The price represented as a number.')),
  }),
)

export type Price = v.InferOutput<typeof PriceSchema>

export const AmountSchema = v.partial(
  v.object({
    priceAmount: v.pipe(
      PriceSchema,
      v.description(
        '[required] The pre-tax or post-tax price depending on the location of the order.',
      ),
    ),
    taxAmount: v.pipe(PriceSchema, v.description('[required] Tax value.')),
  }),
)

export type Amount = v.InferOutput<typeof AmountSchema>

export const AttributionSettingsConversionTypeSchema = v.pipe(
  v.partial(
    v.object({
      includeInReporting: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Option indicating if the type should be included in Merchant Center reporting.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description("Output only. Conversion event name, as it'll be reported by the client."),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Message representing a types of conversion events'),
)

export type AttributionSettingsConversionType = v.InferOutput<
  typeof AttributionSettingsConversionTypeSchema
>

export const AttributionSettingsSchema = v.pipe(
  v.partial(
    v.object({
      attributionLookbackWindowInDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. Lookback windows (in days) used for attribution in this source. Supported values are 7, 30, 60, 90.',
        ),
      ),
      attributionModel: v.pipe(
        v.picklist([
          'ATTRIBUTION_MODEL_UNSPECIFIED',
          'CROSS_CHANNEL_LAST_CLICK',
          'ADS_PREFERRED_LAST_CLICK',
          'CROSS_CHANNEL_DATA_DRIVEN',
          'CROSS_CHANNEL_FIRST_CLICK',
          'CROSS_CHANNEL_LINEAR',
          'CROSS_CHANNEL_POSITION_BASED',
          'CROSS_CHANNEL_TIME_DECAY',
        ]),
        v.description('Required. Attribution model.'),
      ),
      conversionType: v.pipe(
        v.array(AttributionSettingsConversionTypeSchema),
        v.description(
          'Immutable. Unordered list. List of different conversion types a conversion event can be classified as. A standard "purchase" type will be automatically created if this list is empty at creation time.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents attribution settings for conversion sources receiving pre-attribution data.',
  ),
)

export type AttributionSettings = v.InferOutput<typeof AttributionSettingsSchema>

export const DateSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const BestSellersSchema = v.pipe(
  v.partial(
    v.object({
      categoryId: v.pipe(
        v.string(),
        v.description(
          "Google product category ID to calculate the ranking for, represented in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436). If a `WHERE` condition on `best_sellers.category_id` is not specified in the query, rankings for all top-level categories are returned.",
        ),
      ),
      countryCode: v.pipe(
        v.string(),
        v.description(
          'Country where the ranking is calculated. A `WHERE` condition on `best_sellers.country_code` is required in the query.',
        ),
      ),
      previousRank: v.pipe(
        v.string(),
        v.description('Popularity rank in the previous week or month.'),
      ),
      previousRelativeDemand: v.pipe(
        v.picklist([
          'RELATIVE_DEMAND_UNSPECIFIED',
          'VERY_LOW',
          'LOW',
          'MEDIUM',
          'HIGH',
          'VERY_HIGH',
        ]),
        v.description(
          'Estimated demand in relation to the item with the highest popularity rank in the same category and country in the previous week or month.',
        ),
      ),
      rank: v.pipe(
        v.string(),
        v.description(
          'Popularity on Shopping ads and free listings, in the selected category and country, based on the estimated number of units sold.',
        ),
      ),
      relativeDemand: v.pipe(
        v.picklist([
          'RELATIVE_DEMAND_UNSPECIFIED',
          'VERY_LOW',
          'LOW',
          'MEDIUM',
          'HIGH',
          'VERY_HIGH',
        ]),
        v.description(
          'Estimated demand in relation to the item with the highest popularity rank in the same category and country.',
        ),
      ),
      relativeDemandChange: v.pipe(
        v.picklist(['RELATIVE_DEMAND_CHANGE_TYPE_UNSPECIFIED', 'SINKER', 'FLAT', 'RISER']),
        v.description('Change in the estimated demand. Whether it rose, sank or remained flat.'),
      ),
      reportDate: v.pipe(
        DateSchema,
        v.description(
          'Report date. The value of this field can only be one of the following: * The first day of the week (Monday) for weekly reports. * The first day of the month for monthly reports. If a `WHERE` condition on `best_sellers.report_date` is not specified in the query, the latest available weekly or monthly report is returned.',
        ),
      ),
      reportGranularity: v.pipe(
        v.picklist(['REPORT_GRANULARITY_UNSPECIFIED', 'WEEKLY', 'MONTHLY']),
        v.description(
          'Granularity of the report. The ranking can be done over a week or a month timeframe. A `WHERE` condition on `best_sellers.report_granularity` is required in the query.',
        ),
      ),
    }),
  ),
  v.description(
    'Fields related to the [Best sellers reports](https://support.google.com/merchants/answer/9488679).',
  ),
)

export type BestSellers = v.InferOutput<typeof BestSellersSchema>

export const BrandSchema = v.pipe(
  v.partial(v.object({ name: v.pipe(v.string(), v.description('Name of the brand.')) })),
  v.description(
    "Brand fields. Values are only set for fields requested explicitly in the request's search query.",
  ),
)

export type Brand = v.InferOutput<typeof BrandSchema>

export const BusinessDayConfigSchema = v.partial(
  v.object({
    businessDays: v.pipe(
      v.array(v.string()),
      v.description('Regular business days, such as \'"monday"\'. May not be empty.'),
    ),
  }),
)

export type BusinessDayConfig = v.InferOutput<typeof BusinessDayConfigSchema>

export const BuyOnGoogleProgramStatusSchema = v.pipe(
  v.partial(
    v.object({
      businessModel: v.pipe(
        v.array(
          v.picklist([
            'BUSINESS_MODEL_UNSPECIFIED',
            'MANUFACTURER',
            'IMPORTER',
            'RESELLER',
            'OTHER',
          ]),
        ),
        v.description('The business models in which merchant participates.'),
      ),
      customerServicePendingEmail: v.pipe(
        v.string(),
        v.description(
          'The customer service pending email. After verification this field becomes empty.',
        ),
      ),
      customerServicePendingPhoneNumber: v.pipe(
        v.string(),
        v.description(
          'The pending phone number specified for BuyOnGoogle program. It might be different than account level phone number. In order to update this field the customer_service_pending_phone_region_code must also be set. After verification this field becomes empty.',
        ),
      ),
      customerServicePendingPhoneRegionCode: v.pipe(
        v.string(),
        v.description(
          'Two letter country code for the pending phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes. In order to update this field the customer_service_pending_phone_number must also be set. After verification this field becomes empty.',
        ),
      ),
      customerServiceVerifiedEmail: v.pipe(
        v.string(),
        v.description('Output only. The customer service verified email.'),
        v.metadata({ readOnly: true }),
      ),
      customerServiceVerifiedPhoneNumber: v.pipe(
        v.string(),
        v.description(
          'Output only. The verified phone number specified for BuyOnGoogle program. It might be different than account level phone number.',
        ),
        v.metadata({ readOnly: true }),
      ),
      customerServiceVerifiedPhoneRegionCode: v.pipe(
        v.string(),
        v.description(
          'Output only. Two letter country code for the verified phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes.',
        ),
        v.metadata({ readOnly: true }),
      ),
      onlineSalesChannel: v.pipe(
        v.picklist([
          'ONLINE_SALES_CHANNEL_UNSPECIFIED',
          'GOOGLE_EXCLUSIVE',
          'GOOGLE_AND_OTHER_WEBSITES',
        ]),
        v.description('The channels through which the merchant is selling.'),
      ),
      participationStage: v.pipe(
        v.picklist([
          'PROGRAM_PARTICIPATION_STAGE_UNSPECIFIED',
          'NOT_ELIGIBLE',
          'ELIGIBLE',
          'ONBOARDING',
          'ELIGIBLE_FOR_REVIEW',
          'PENDING_REVIEW',
          'REVIEW_DISAPPROVED',
          'ACTIVE',
          'PAUSED',
        ]),
        v.description('Output only. The current participation stage for the program.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Response message for the GetProgramStatus method.'),
)

export type BuyOnGoogleProgramStatus = v.InferOutput<typeof BuyOnGoogleProgramStatusSchema>

export const CaptureOrderRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for the CaptureOrder method.'),
)

export type CaptureOrderRequest = v.InferOutput<typeof CaptureOrderRequestSchema>

export const CaptureOrderResponseSchema = v.pipe(
  v.partial(
    v.object({
      executionStatus: v.pipe(
        v.picklist(['EXECUTION_STATUS_UNSPECIFIED', 'EXECUTED', 'DUPLICATE']),
        v.description(
          'The status of the execution. Only defined if the request was successful. Acceptable values are: * "duplicate" * "executed"',
        ),
      ),
    }),
  ),
  v.description('Response message for the CaptureOrder method.'),
)

export type CaptureOrderResponse = v.InferOutput<typeof CaptureOrderResponseSchema>

export const CarrierRateSchema = v.partial(
  v.object({
    carrierName: v.pipe(
      v.string(),
      v.description(
        'Carrier service, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved through the `getSupportedCarriers` method. Required.',
      ),
    ),
    carrierService: v.pipe(
      v.string(),
      v.description(
        'Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved through the `getSupportedCarriers` method. Required.',
      ),
    ),
    flatAdjustment: v.pipe(
      PriceSchema,
      v.description(
        'Additive shipping rate modifier. Can be negative. For example `{ "value": "1", "currency" : "USD" }` adds $1 to the rate, `{ "value": "-3", "currency" : "USD" }` removes $3 from the rate. Optional.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the carrier rate. Must be unique per rate group. Required.'),
    ),
    originPostalCode: v.pipe(
      v.string(),
      v.description('Shipping origin for this carrier rate. Required.'),
    ),
    percentageAdjustment: v.pipe(
      v.string(),
      v.description(
        'Multiplicative shipping rate modifier as a number in decimal notation. Can be negative. For example `"5.4"` increases the rate by 5.4%, `"-3"` decreases the rate by 3%. Optional.',
      ),
    ),
  }),
)

export type CarrierRate = v.InferOutput<typeof CarrierRateSchema>

export const CarriersCarrierSchema = v.partial(
  v.object({
    country: v.pipe(
      v.string(),
      v.description('The CLDR country code of the carrier (for example, "US"). Always present.'),
    ),
    eddServices: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of services supported for EDD (Estimated Delivery Date) calculation. This is the list of valid values for WarehouseBasedDeliveryTime.carrierService.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the carrier (for example, `"UPS"`). Always present.'),
    ),
    services: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of supported services (for example, `"ground"`) for that carrier. Contains at least one service. This is the list of valid values for CarrierRate.carrierService.',
      ),
    ),
  }),
)

export type CarriersCarrier = v.InferOutput<typeof CarriersCarrierSchema>

export const CollectionFeaturedProductSchema = v.pipe(
  v.partial(
    v.object({
      offerId: v.pipe(v.string(), v.description('The unique identifier for the product item.')),
      x: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Required. X-coordinate of the product callout on the Shoppable Image.'),
      ),
      y: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Required. Y-coordinate of the product callout on the Shoppable Image.'),
      ),
    }),
  ),
  v.description(
    'The message for FeaturedProduct. [FeaturedProduct](https://support.google.com/merchants/answer/9703736)',
  ),
)

export type CollectionFeaturedProduct = v.InferOutput<typeof CollectionFeaturedProductSchema>

export const CollectionSchema = v.pipe(
  v.partial(
    v.object({
      customLabel0: v.pipe(
        v.string(),
        v.description(
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns. [Custom label](https://support.google.com/merchants/answer/9674217)',
        ),
      ),
      customLabel1: v.pipe(
        v.string(),
        v.description(
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
        ),
      ),
      customLabel2: v.pipe(
        v.string(),
        v.description(
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
        ),
      ),
      customLabel3: v.pipe(
        v.string(),
        v.description(
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
        ),
      ),
      customLabel4: v.pipe(
        v.string(),
        v.description(
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
        ),
      ),
      featuredProduct: v.pipe(
        v.array(CollectionFeaturedProductSchema),
        v.description(
          'This identifies one or more products associated with the collection. Used as a lookup to the corresponding product ID in your product feeds. Provide a maximum of 100 featuredProduct (for collections). Provide up to 10 featuredProduct (for Shoppable Images only) with ID and X and Y coordinates. [featured_product attribute](https://support.google.com/merchants/answer/9703736)',
        ),
      ),
      headline: v.pipe(
        v.array(v.string()),
        v.description(
          "Your collection's name. [headline attribute](https://support.google.com/merchants/answer/9673580)",
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Required. The REST ID of the collection. Content API methods that operate on collections take this as their collectionId parameter. The REST ID for a collection is of the form collectionId. [id attribute](https://support.google.com/merchants/answer/9649290)',
        ),
      ),
      imageLink: v.pipe(
        v.array(v.string()),
        v.description(
          'The URL of a collection’s image. [image_link attribute](https://support.google.com/merchants/answer/9703236)',
        ),
      ),
      language: v.pipe(
        v.string(),
        v.description(
          'The language of a collection and the language of any featured products linked to the collection. [language attribute](https://support.google.com/merchants/answer/9673781)',
        ),
      ),
      link: v.pipe(
        v.string(),
        v.description(
          "A collection’s landing page. URL directly linking to your collection's page on your website. [link attribute](https://support.google.com/merchants/answer/9673983)",
        ),
      ),
      mobileLink: v.pipe(
        v.string(),
        v.description(
          'A collection’s mobile-optimized landing page when you have a different URL for mobile and desktop traffic. [mobile_link attribute](https://support.google.com/merchants/answer/9646123)',
        ),
      ),
      productCountry: v.pipe(
        v.string(),
        v.description(
          '[product_country attribute](https://support.google.com/merchants/answer/9674155)',
        ),
      ),
    }),
  ),
  v.description('The collection message.'),
)

export type Collection = v.InferOutput<typeof CollectionSchema>

export const CollectionStatusItemLevelIssueSchema = v.pipe(
  v.partial(
    v.object({
      applicableCountries: v.pipe(
        v.array(v.string()),
        v.description('Country codes (ISO 3166-1 alpha-2) where issue applies to the offer.'),
      ),
      attributeName: v.pipe(
        v.string(),
        v.description("The attribute's name, if the issue is caused by a single attribute."),
      ),
      code: v.pipe(v.string(), v.description('The error code of the issue.')),
      description: v.pipe(v.string(), v.description('A short issue description in English.')),
      destination: v.pipe(v.string(), v.description('The destination the issue applies to.')),
      detail: v.pipe(v.string(), v.description('A detailed issue description in English.')),
      documentation: v.pipe(
        v.string(),
        v.description('The URL of a web page to help with resolving this issue.'),
      ),
      resolution: v.pipe(
        v.string(),
        v.description('Whether the issue can be resolved by the merchant.'),
      ),
      servability: v.pipe(
        v.string(),
        v.description('How this issue affects the serving of the collection.'),
      ),
    }),
  ),
  v.description('Issue associated with the collection.'),
)

export type CollectionStatusItemLevelIssue = v.InferOutput<
  typeof CollectionStatusItemLevelIssueSchema
>

export const CollectionStatusDestinationStatusSchema = v.pipe(
  v.partial(
    v.object({
      approvedCountries: v.pipe(
        v.array(v.string()),
        v.description('Country codes (ISO 3166-1 alpha-2) where the collection is approved.'),
      ),
      destination: v.pipe(v.string(), v.description('The name of the destination')),
      disapprovedCountries: v.pipe(
        v.array(v.string()),
        v.description('Country codes (ISO 3166-1 alpha-2) where the collection is disapproved.'),
      ),
      pendingCountries: v.pipe(
        v.array(v.string()),
        v.description(
          'Country codes (ISO 3166-1 alpha-2) where the collection is pending approval.',
        ),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status for the specified destination in the collections target country.',
        ),
      ),
    }),
  ),
  v.description('Destination status message.'),
)

export type CollectionStatusDestinationStatus = v.InferOutput<
  typeof CollectionStatusDestinationStatusSchema
>

export const CollectionStatusSchema = v.pipe(
  v.partial(
    v.object({
      collectionLevelIssuses: v.pipe(
        v.array(CollectionStatusItemLevelIssueSchema),
        v.description('A list of all issues associated with the collection.'),
      ),
      creationDate: v.pipe(
        v.string(),
        v.description(
          'Date on which the collection has been created in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
        ),
      ),
      destinationStatuses: v.pipe(
        v.array(CollectionStatusDestinationStatusSchema),
        v.description('The intended destinations for the collection.'),
      ),
      id: v.pipe(
        v.string(),
        v.description('Required. The ID of the collection for which status is reported.'),
      ),
      lastUpdateDate: v.pipe(
        v.string(),
        v.description(
          'Date on which the collection has been last updated in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
        ),
      ),
    }),
  ),
  v.description('The collectionstatus message.'),
)

export type CollectionStatus = v.InferOutput<typeof CollectionStatusSchema>

export const GoogleAnalyticsLinkSchema = v.pipe(
  v.partial(
    v.object({
      attributionSettings: v.pipe(
        AttributionSettingsSchema,
        v.description(
          'Output only. Attribution settings for the linked Google Analytics property.',
        ),
        v.metadata({ readOnly: true }),
      ),
      propertyId: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. ID of the Google Analytics property the merchant is linked to.',
        ),
      ),
      propertyName: v.pipe(
        v.string(),
        v.description(
          'Output only. Name of the Google Analytics property the merchant is linked to.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    '"Google Analytics Link" sources can be used to get conversion data from an existing Google Analytics property into the linked Merchant Center account.',
  ),
)

export type GoogleAnalyticsLink = v.InferOutput<typeof GoogleAnalyticsLinkSchema>

export const MerchantCenterDestinationSchema = v.pipe(
  v.partial(
    v.object({
      attributionSettings: v.pipe(
        AttributionSettingsSchema,
        v.description(
          'Required. Attribution settings being used for the Merchant Center Destination.',
        ),
      ),
      currencyCode: v.pipe(
        v.string(),
        v.description(
          'Required. Three-letter currency code (ISO 4217). The currency code defines in which currency the conversions sent to this destination will be reported in Merchant Center.',
        ),
      ),
      destinationId: v.pipe(
        v.string(),
        v.description('Output only. Merchant Center Destination ID.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. Merchant-specified display name for the destination. This is the name that identifies the conversion source within the Merchant Center UI. Limited to 64 characters.',
        ),
      ),
    }),
  ),
  v.description(
    '"Merchant Center Destination" sources can be used to send conversion events from a website using a Google tag directly to a Merchant Center account where the source is created.',
  ),
)

export type MerchantCenterDestination = v.InferOutput<typeof MerchantCenterDestinationSchema>

export const ConversionSourceSchema = v.pipe(
  v.partial(
    v.object({
      conversionSourceId: v.pipe(
        v.string(),
        v.description(
          'Output only. Generated by the Content API upon creation of a new `ConversionSource`. Format: [a-z]{4}:.+ The four characters before the colon represent the type of conversio source. Content after the colon represents the ID of the conversion source within that type. The ID of two different conversion sources might be the same across different types. The following type prefixes are supported: - galk: For GoogleAnalyticsLink sources. - mcdn: For MerchantCenterDestination sources.',
        ),
        v.metadata({ readOnly: true }),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time when an archived conversion source becomes permanently deleted and is no longer available to undelete.',
        ),
        v.metadata({ readOnly: true }),
      ),
      googleAnalyticsLink: v.pipe(
        GoogleAnalyticsLinkSchema,
        v.description('Immutable. Conversion Source of type "Link to Google Analytics Property".'),
      ),
      merchantCenterDestination: v.pipe(
        MerchantCenterDestinationSchema,
        v.description('Conversion Source of type "Merchant Center Tag Destination".'),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'ARCHIVED', 'PENDING']),
        v.description(
          "Output only. Current state of this conversion source. Can't be edited through the API.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a conversion source owned by a Merchant account. A merchant account can have up to 200 conversion sources.',
  ),
)

export type ConversionSource = v.InferOutput<typeof ConversionSourceSchema>

export const CssSchema = v.pipe(
  v.partial(
    v.object({
      cssDomainId: v.pipe(
        v.string(),
        v.description('Output only. Immutable. The CSS domain ID.'),
        v.metadata({ readOnly: true }),
      ),
      cssGroupId: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. The ID of the CSS group this CSS domain is affiliated with. Only populated for CSS group users.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          "Output only. Immutable. The CSS domain's display name, used when space is constrained.",
        ),
        v.metadata({ readOnly: true }),
      ),
      fullName: v.pipe(
        v.string(),
        v.description("Output only. Immutable. The CSS domain's full name."),
        v.metadata({ readOnly: true }),
      ),
      homepageUri: v.pipe(
        v.string(),
        v.description("Output only. Immutable. The CSS domain's homepage."),
        v.metadata({ readOnly: true }),
      ),
      labelIds: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of label IDs that are assigned to this CSS domain by its CSS group. Only populated for CSS group users.',
        ),
      ),
    }),
  ),
  v.description('Information about CSS domain.'),
)

export type Css = v.InferOutput<typeof CssSchema>

type CustomAttributeType = {
  groupValues?: CustomAttributeType[] | undefined
  name?: string | undefined
  value?: string | undefined
}

export const CustomAttributeSchema: v.GenericSchema<CustomAttributeType> = v.partial(
  v.object({
    groupValues: v.pipe(
      v.array(v.lazy(() => CustomAttributeSchema)),
      v.description(
        'Subattributes within this attribute group. Exactly one of value or groupValues must be provided.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the attribute. Underscores will be replaced by spaces upon insertion.',
      ),
    ),
    value: v.pipe(v.string(), v.description('The value of the attribute.')),
  }),
)

export type CustomAttribute = v.InferOutput<typeof CustomAttributeSchema>

export const CustomerReturnReasonSchema = v.partial(
  v.object({
    description: v.pipe(v.string(), v.description('Description of the reason.')),
    reasonCode: v.pipe(
      v.string(),
      v.description(
        'Code of the return reason. Acceptable values are: - "`betterPriceFound`" - "`changedMind`" - "`damagedOrDefectiveItem`" - "`didNotMatchDescription`" - "`doesNotFit`" - "`expiredItem`" - "`incorrectItemReceived`" - "`noLongerNeeded`" - "`notSpecified`" - "`orderedWrongItem`" - "`other`" - "`qualityNotExpected`" - "`receivedTooLate`" - "`undeliverable`" ',
      ),
    ),
  }),
)

export type CustomerReturnReason = v.InferOutput<typeof CustomerReturnReasonSchema>

export const CutoffTimeSchema = v.partial(
  v.object({
    hour: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description(
        'Hour of the cutoff time until which an order has to be placed to be processed in the same day. Required.',
      ),
    ),
    minute: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description(
        'Minute of the cutoff time until which an order has to be placed to be processed in the same day. Required.',
      ),
    ),
    timezone: v.pipe(
      v.string(),
      v.description(
        'Timezone identifier for the cutoff time (for example, "Europe/Zurich"). List of identifiers. Required.',
      ),
    ),
  }),
)

export type CutoffTime = v.InferOutput<typeof CutoffTimeSchema>

export const DatafeedFetchScheduleSchema = v.pipe(
  v.partial(
    v.object({
      dayOfMonth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The day of the month the feed file should be fetched (1-31).'),
      ),
      fetchUrl: v.pipe(
        v.string(),
        v.description(
          'The URL where the feed file can be fetched. Google Merchant Center will support automatic scheduled uploads using the HTTP, HTTPS, FTP, or SFTP protocols, so the value will need to be a valid link using one of those four protocols.',
        ),
      ),
      hour: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The hour of the day the feed file should be fetched (0-23).'),
      ),
      minuteOfHour: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The minute of the hour the feed file should be fetched (0-59). Read-only.'),
      ),
      password: v.pipe(v.string(), v.description('An optional password for fetch_url.')),
      paused: v.pipe(v.boolean(), v.description('Whether the scheduled fetch is paused or not.')),
      timeZone: v.pipe(
        v.string(),
        v.description(
          'Time zone used for schedule. UTC by default. For example, "America/Los_Angeles".',
        ),
      ),
      username: v.pipe(v.string(), v.description('An optional user name for fetch_url.')),
      weekday: v.pipe(
        v.string(),
        v.description(
          'The day of the week the feed file should be fetched. Acceptable values are: - "`monday`" - "`tuesday`" - "`wednesday`" - "`thursday`" - "`friday`" - "`saturday`" - "`sunday`" ',
        ),
      ),
    }),
  ),
  v.description(
    'The required fields vary based on the frequency of fetching. For a monthly fetch schedule, day_of_month and hour are required. For a weekly fetch schedule, weekday and hour are required. For a daily fetch schedule, only hour is required.',
  ),
)

export type DatafeedFetchSchedule = v.InferOutput<typeof DatafeedFetchScheduleSchema>

export const DatafeedFormatSchema = v.partial(
  v.object({
    columnDelimiter: v.pipe(
      v.string(),
      v.description(
        'Delimiter for the separation of values in a delimiter-separated values feed. If not specified, the delimiter will be auto-detected. Ignored for non-DSV data feeds. Acceptable values are: - "`pipe`" - "`tab`" - "`tilde`" ',
      ),
    ),
    fileEncoding: v.pipe(
      v.string(),
      v.description(
        'Character encoding scheme of the data feed. If not specified, the encoding will be auto-detected. Acceptable values are: - "`latin-1`" - "`utf-16be`" - "`utf-16le`" - "`utf-8`" - "`windows-1252`" ',
      ),
    ),
    quotingMode: v.pipe(
      v.string(),
      v.description(
        'Specifies how double quotes are interpreted. If not specified, the mode will be auto-detected. Ignored for non-DSV data feeds. Acceptable values are: - "`normal character`" - "`value quoting`" ',
      ),
    ),
  }),
)

export type DatafeedFormat = v.InferOutput<typeof DatafeedFormatSchema>

export const DatafeedTargetSchema = v.partial(
  v.object({
    country: v.pipe(
      v.string(),
      v.description(
        'Deprecated. Use `feedLabel` instead. The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
      ),
    ),
    excludedDestinations: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of destinations to exclude for this target (corresponds to cleared check boxes in Merchant Center). Products that are excluded from all destinations for more than 7 days are automatically deleted.',
      ),
    ),
    feedLabel: v.pipe(
      v.string(),
      v.description(
        'Feed label for the DatafeedTarget. Either `country` or `feedLabel` is required. If both `feedLabel` and `country` is specified, the values must match. Must be less than or equal to 20 uppercase letters (A-Z), numbers (0-9), and dashes (-).',
      ),
    ),
    includedDestinations: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`.',
      ),
    ),
    language: v.pipe(
      v.string(),
      v.description(
        'The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targets[].country`.',
      ),
    ),
    targetCountries: v.pipe(
      v.array(v.string()),
      v.description(
        'The countries where the items may be displayed. Represented as a CLDR territory code. Will be ignored for "product inventory" feeds.',
      ),
    ),
  }),
)

export type DatafeedTarget = v.InferOutput<typeof DatafeedTargetSchema>

export const DatafeedSchema = v.pipe(
  v.partial(
    v.object({
      attributeLanguage: v.pipe(
        v.string(),
        v.description(
          'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
        ),
      ),
      contentType: v.pipe(
        v.string(),
        v.description(
          'Required. The type of data feed. For product inventory feeds, only feeds for local stores, not online stores, are supported. Acceptable values are: - "`local products`" - "`product inventory`" - "`products`" ',
        ),
      ),
      fetchSchedule: v.pipe(
        DatafeedFetchScheduleSchema,
        v.description('Fetch schedule for the feed file.'),
      ),
      fileName: v.pipe(
        v.string(),
        v.description(
          'Required. The filename of the feed. All feeds must have a unique file name.',
        ),
      ),
      format: v.pipe(DatafeedFormatSchema, v.description('Format of the feed file.')),
      id: v.pipe(v.string(), v.description('Required for update. The ID of the data feed.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#datafeed`"',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Required for insert. A descriptive name of the data feed.'),
      ),
      targets: v.pipe(
        v.array(DatafeedTargetSchema),
        v.description('The targets this feed should apply to (country, language, destinations).'),
      ),
    }),
  ),
  v.description('Datafeed configuration data.'),
)

export type Datafeed = v.InferOutput<typeof DatafeedSchema>

export const DatafeedStatusExampleSchema = v.pipe(
  v.partial(
    v.object({
      itemId: v.pipe(v.string(), v.description('The ID of the example item.')),
      lineNumber: v.pipe(
        v.string(),
        v.description('Line number in the data feed where the example is found.'),
      ),
      value: v.pipe(v.string(), v.description('The problematic value.')),
    }),
  ),
  v.description('An example occurrence for a particular error.'),
)

export type DatafeedStatusExample = v.InferOutput<typeof DatafeedStatusExampleSchema>

export const DatafeedStatusErrorSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.string(),
        v.description('The code of the error, for example, "validation/invalid_value".'),
      ),
      count: v.pipe(
        v.string(),
        v.description('The number of occurrences of the error in the feed.'),
      ),
      examples: v.pipe(
        v.array(DatafeedStatusExampleSchema),
        v.description('A list of example occurrences of the error, grouped by product.'),
      ),
      message: v.pipe(
        v.string(),
        v.description('The error message, for example, "Invalid price".'),
      ),
    }),
  ),
  v.description('An error occurring in the feed, like "invalid price".'),
)

export type DatafeedStatusError = v.InferOutput<typeof DatafeedStatusErrorSchema>

export const DatafeedStatusSchema = v.pipe(
  v.partial(
    v.object({
      country: v.pipe(
        v.string(),
        v.description(
          'The country for which the status is reported, represented as a CLDR territory code.',
        ),
      ),
      datafeedId: v.pipe(
        v.string(),
        v.description('The ID of the feed for which the status is reported.'),
      ),
      errors: v.pipe(
        v.array(DatafeedStatusErrorSchema),
        v.description('The list of errors occurring in the feed.'),
      ),
      feedLabel: v.pipe(v.string(), v.description('The feed label status is reported for.')),
      itemsTotal: v.pipe(
        v.string(),
        v.description('The number of items in the feed that were processed.'),
      ),
      itemsValid: v.pipe(
        v.string(),
        v.description('The number of items in the feed that were valid.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedStatus`"',
        ),
      ),
      language: v.pipe(
        v.string(),
        v.description('The two-letter ISO 639-1 language for which the status is reported.'),
      ),
      lastUploadDate: v.pipe(
        v.string(),
        v.description('The last date at which the feed was uploaded.'),
      ),
      processingStatus: v.pipe(
        v.string(),
        v.description(
          'The processing status of the feed. Acceptable values are: - "`"`failure`": The feed could not be processed or all items had errors.`" - "`in progress`": The feed is being processed. - "`none`": The feed has not yet been processed. For example, a feed that has never been uploaded will have this processing status. - "`success`": The feed was processed successfully, though some items might have had errors. ',
        ),
      ),
      warnings: v.pipe(
        v.array(DatafeedStatusErrorSchema),
        v.description('The list of errors occurring in the feed.'),
      ),
    }),
  ),
  v.description(
    'The status of a datafeed, that is, the result of the last retrieval of the datafeed computed asynchronously when the feed processing is finished.',
  ),
)

export type DatafeedStatus = v.InferOutput<typeof DatafeedStatusSchema>

export const DatafeedsCustomBatchRequestEntrySchema = v.pipe(
  v.partial(
    v.object({
      batchId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('An entry ID, unique within the batch request.'),
      ),
      datafeed: v.pipe(DatafeedSchema, v.description('The data feed to insert.')),
      datafeedId: v.pipe(
        v.string(),
        v.description('The ID of the data feed to get, delete or fetch.'),
      ),
      merchantId: v.pipe(v.string(), v.description('The ID of the managing account.')),
      method: v.pipe(
        v.string(),
        v.description(
          'The method of the batch entry. Acceptable values are: - "`delete`" - "`fetchNow`" - "`get`" - "`insert`" - "`update`" ',
        ),
      ),
    }),
  ),
  v.description('A batch entry encoding a single non-batch datafeeds request.'),
)

export type DatafeedsCustomBatchRequestEntry = v.InferOutput<
  typeof DatafeedsCustomBatchRequestEntrySchema
>

export const DatafeedsCustomBatchRequestSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(DatafeedsCustomBatchRequestEntrySchema),
      v.description('The request entries to be processed in the batch.'),
    ),
  }),
)

export type DatafeedsCustomBatchRequest = v.InferOutput<typeof DatafeedsCustomBatchRequestSchema>

export const DatafeedsCustomBatchResponseEntrySchema = v.pipe(
  v.partial(
    v.object({
      batchId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The ID of the request entry this entry responds to.'),
      ),
      datafeed: v.pipe(
        DatafeedSchema,
        v.description(
          'The requested data feed. Defined if and only if the request was successful.',
        ),
      ),
      errors: v.pipe(
        ErrorsSchema,
        v.description(
          'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
        ),
      ),
    }),
  ),
  v.description('A batch entry encoding a single non-batch datafeeds response.'),
)

export type DatafeedsCustomBatchResponseEntry = v.InferOutput<
  typeof DatafeedsCustomBatchResponseEntrySchema
>

export const DatafeedsCustomBatchResponseSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(DatafeedsCustomBatchResponseEntrySchema),
      v.description('The result of the execution of the batch requests.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedsCustomBatchResponse`".',
      ),
    ),
  }),
)

export type DatafeedsCustomBatchResponse = v.InferOutput<typeof DatafeedsCustomBatchResponseSchema>

export const DatafeedsFetchNowResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedsFetchNowResponse`".',
      ),
    ),
  }),
)

export type DatafeedsFetchNowResponse = v.InferOutput<typeof DatafeedsFetchNowResponseSchema>

export const DatafeedsListResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedsListResponse`".',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description('The token for the retrieval of the next page of datafeeds.'),
    ),
    resources: v.array(DatafeedSchema),
  }),
)

export type DatafeedsListResponse = v.InferOutput<typeof DatafeedsListResponseSchema>

export const DatafeedstatusesCustomBatchRequestEntrySchema = v.pipe(
  v.partial(
    v.object({
      batchId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('An entry ID, unique within the batch request.'),
      ),
      country: v.pipe(
        v.string(),
        v.description(
          'Deprecated. Use `feedLabel` instead. The country to get the datafeed status for. If this parameter is provided, then `language` must also be provided. Note that for multi-target datafeeds this parameter is required.',
        ),
      ),
      datafeedId: v.pipe(v.string(), v.description('The ID of the data feed to get.')),
      feedLabel: v.pipe(
        v.string(),
        v.description(
          'The feed label to get the datafeed status for. If this parameter is provided, then `language` must also be provided. Note that for multi-target datafeeds this parameter is required.',
        ),
      ),
      language: v.pipe(
        v.string(),
        v.description(
          'The language to get the datafeed status for. If this parameter is provided then `country` must also be provided. Note that for multi-target datafeeds this parameter is required.',
        ),
      ),
      merchantId: v.pipe(v.string(), v.description('The ID of the managing account.')),
      method: v.pipe(
        v.string(),
        v.description('The method of the batch entry. Acceptable values are: - "`get`" '),
      ),
    }),
  ),
  v.description('A batch entry encoding a single non-batch datafeedstatuses request.'),
)

export type DatafeedstatusesCustomBatchRequestEntry = v.InferOutput<
  typeof DatafeedstatusesCustomBatchRequestEntrySchema
>

export const DatafeedstatusesCustomBatchRequestSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(DatafeedstatusesCustomBatchRequestEntrySchema),
      v.description('The request entries to be processed in the batch.'),
    ),
  }),
)

export type DatafeedstatusesCustomBatchRequest = v.InferOutput<
  typeof DatafeedstatusesCustomBatchRequestSchema
>

export const DatafeedstatusesCustomBatchResponseEntrySchema = v.pipe(
  v.partial(
    v.object({
      batchId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The ID of the request entry this entry responds to.'),
      ),
      datafeedStatus: v.pipe(
        DatafeedStatusSchema,
        v.description(
          'The requested data feed status. Defined if and only if the request was successful.',
        ),
      ),
      errors: v.pipe(
        ErrorsSchema,
        v.description(
          'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
        ),
      ),
    }),
  ),
  v.description('A batch entry encoding a single non-batch datafeedstatuses response.'),
)

export type DatafeedstatusesCustomBatchResponseEntry = v.InferOutput<
  typeof DatafeedstatusesCustomBatchResponseEntrySchema
>

export const DatafeedstatusesCustomBatchResponseSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(DatafeedstatusesCustomBatchResponseEntrySchema),
      v.description('The result of the execution of the batch requests.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedstatusesCustomBatchResponse`".',
      ),
    ),
  }),
)

export type DatafeedstatusesCustomBatchResponse = v.InferOutput<
  typeof DatafeedstatusesCustomBatchResponseSchema
>

export const DatafeedstatusesListResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedstatusesListResponse`".',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description('The token for the retrieval of the next page of datafeed statuses.'),
    ),
    resources: v.array(DatafeedStatusSchema),
  }),
)

export type DatafeedstatusesListResponse = v.InferOutput<typeof DatafeedstatusesListResponseSchema>

export const TimeZoneSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('IANA Time Zone Database time zone, e.g. "America/New_York".'),
      ),
      version: v.pipe(
        v.string(),
        v.description('Optional. IANA Time Zone Database version number, e.g. "2019a".'),
      ),
    }),
  ),
  v.description(
    'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  ),
)

export type TimeZone = v.InferOutput<typeof TimeZoneSchema>

export const DateTimeSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
        ),
      ),
      hours: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
        ),
      ),
      minutes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.'),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
        ),
      ),
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
        ),
      ),
      seconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
        ),
      ),
      timeZone: v.pipe(TimeZoneSchema, v.description('Time zone.')),
      utcOffset: v.pipe(
        v.string(),
        v.description(
          'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
        ),
      ),
    }),
  ),
  v.description(
    "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
  ),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const DeliveryAreaPostalCodeRangeSchema = v.pipe(
  v.partial(
    v.object({
      firstPostalCode: v.pipe(
        v.string(),
        v.description(
          'Required. A postal code or a pattern of the form prefix* denoting the inclusive lower bound of the range defining the area. Examples values: `"94108"`, `"9410*"`, `"9*"`.',
        ),
      ),
      lastPostalCode: v.pipe(
        v.string(),
        v.description(
          'A postal code or a pattern of the form prefix* denoting the inclusive upper bound of the range defining the area (for example [070* - 078*] results in the range [07000 - 07899]). It must have the same length as `firstPostalCode`: if `firstPostalCode` is a postal code then `lastPostalCode` must be a postal code too; if firstPostalCode is a pattern then `lastPostalCode` must be a pattern with the same prefix length. Ignored if not set, then the area is defined as being all the postal codes matching `firstPostalCode`.',
        ),
      ),
    }),
  ),
  v.description(
    'A range of postal codes that defines the delivery area. Only set `firstPostalCode` when specifying a single postal code.',
  ),
)

export type DeliveryAreaPostalCodeRange = v.InferOutput<typeof DeliveryAreaPostalCodeRangeSchema>

export const DeliveryAreaSchema = v.pipe(
  v.partial(
    v.object({
      countryCode: v.pipe(
        v.string(),
        v.description(
          'Required. The country that the product can be delivered to. Submit a [unicode CLDR region](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) such as `US` or `CH`.',
        ),
      ),
      postalCodeRange: v.pipe(
        DeliveryAreaPostalCodeRangeSchema,
        v.description(
          'A postal code, postal code range or postal code prefix that defines this area. Limited to US and AUS.',
        ),
      ),
      regionCode: v.pipe(
        v.string(),
        v.description(
          'A state, territory, or prefecture. This is supported for the United States, Australia, and Japan. Provide a subdivision code from the ISO 3166-2 code tables ([US](https://en.wikipedia.org/wiki/ISO_3166-2:US), [AU](https://en.wikipedia.org/wiki/ISO_3166-2:AU), or [JP](https://en.wikipedia.org/wiki/ISO_3166-2:JP)) without country prefix (for example, `"NY"`, `"NSW"`, `"03"`).',
        ),
      ),
    }),
  ),
  v.description(
    'A delivery area for the product. Only one of `countryCode` or `postalCodeRange` must be set.',
  ),
)

export type DeliveryArea = v.InferOutput<typeof DeliveryAreaSchema>

export const HolidayCutoffSchema = v.partial(
  v.object({
    deadlineDate: v.pipe(
      v.string(),
      v.description(
        'Date of the order deadline, in ISO 8601 format. For example, "2016-11-29" for 29th November 2016. Required.',
      ),
    ),
    deadlineHour: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description(
        'Hour of the day on the deadline date until which the order has to be placed to qualify for the delivery guarantee. Possible values are: 0 (midnight), 1, ..., 12 (noon), 13, ..., 23. Required.',
      ),
    ),
    deadlineTimezone: v.pipe(
      v.string(),
      v.description(
        'Timezone identifier for the deadline hour (for example, "Europe/Zurich"). List of identifiers. Required.',
      ),
    ),
    holidayId: v.pipe(v.string(), v.description('Unique identifier for the holiday. Required.')),
    visibleFromDate: v.pipe(
      v.string(),
      v.description(
        'Date on which the deadline will become visible to consumers in ISO 8601 format. For example, "2016-10-31" for 31st October 2016. Required.',
      ),
    ),
  }),
)

export type HolidayCutoff = v.InferOutput<typeof HolidayCutoffSchema>

export const TransitTableTransitTimeRowTransitTimeValueSchema = v.partial(
  v.object({
    maxTransitTimeInDays: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Must be greater than or equal to `minTransitTimeInDays`.'),
    ),
    minTransitTimeInDays: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description(
        'Transit time range (min-max) in business days. 0 means same day delivery, 1 means next day delivery.',
      ),
    ),
  }),
)

export type TransitTableTransitTimeRowTransitTimeValue = v.InferOutput<
  typeof TransitTableTransitTimeRowTransitTimeValueSchema
>

export const TransitTableTransitTimeRowSchema = v.partial(
  v.object({ values: v.array(TransitTableTransitTimeRowTransitTimeValueSchema) }),
)

export type TransitTableTransitTimeRow = v.InferOutput<typeof TransitTableTransitTimeRowSchema>

export const TransitTableSchema = v.partial(
  v.object({
    postalCodeGroupNames: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of postal group names. The last value can be `"all other locations"`. Example: `["zone 1", "zone 2", "all other locations"]`. The referred postal code groups must match the delivery country of the service.',
      ),
    ),
    rows: v.array(TransitTableTransitTimeRowSchema),
    transitTimeLabels: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of transit time labels. The last value can be `"all other labels"`. Example: `["food", "electronics", "all other labels"]`.',
      ),
    ),
  }),
)

export type TransitTable = v.InferOutput<typeof TransitTableSchema>

export const WarehouseBasedDeliveryTimeSchema = v.partial(
  v.object({
    carrier: v.pipe(
      v.string(),
      v.description(
        'Required. Carrier, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved through the `listSupportedCarriers` method.',
      ),
    ),
    carrierService: v.pipe(
      v.string(),
      v.description(
        'Required. Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved through the `listSupportedCarriers` method. The name of the service must be in the eddSupportedServices list.',
      ),
    ),
    originAdministrativeArea: v.pipe(v.string(), v.description("Shipping origin's state.")),
    originCity: v.pipe(v.string(), v.description("Shipping origin's city.")),
    originCountry: v.pipe(
      v.string(),
      v.description(
        "Shipping origin's country represented as a [CLDR territory code](https://github.com/unicode-org/cldr/blob/latest/common/main/en.xml).",
      ),
    ),
    originPostalCode: v.pipe(v.string(), v.description('Shipping origin.')),
    originStreetAddress: v.pipe(v.string(), v.description("Shipping origin's street address.")),
    warehouseName: v.pipe(
      v.string(),
      v.description(
        'The name of the warehouse. Warehouse name need to be matched with name. If warehouseName is set, the below fields will be ignored. The warehouse info will be read from warehouse.',
      ),
    ),
  }),
)

export type WarehouseBasedDeliveryTime = v.InferOutput<typeof WarehouseBasedDeliveryTimeSchema>

export const DeliveryTimeSchema = v.partial(
  v.object({
    cutoffTime: v.pipe(
      CutoffTimeSchema,
      v.description(
        'Business days cutoff time definition. If not configured the cutoff time will be defaulted to 8AM PST.',
      ),
    ),
    handlingBusinessDayConfig: v.pipe(
      BusinessDayConfigSchema,
      v.description(
        'The business days during which orders can be handled. If not provided, Monday to Friday business days will be assumed.',
      ),
    ),
    holidayCutoffs: v.pipe(
      v.array(HolidayCutoffSchema),
      v.description(
        'Holiday cutoff definitions. If configured, they specify order cutoff times for holiday-specific shipping.',
      ),
    ),
    maxHandlingTimeInDays: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description(
        'Maximum number of business days spent before an order is shipped. 0 means same day shipped, 1 means next day shipped. Must be greater than or equal to `minHandlingTimeInDays`.',
      ),
    ),
    maxTransitTimeInDays: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description(
        'Maximum number of business days that are spent in transit. 0 means same day delivery, 1 means next day delivery. Must be greater than or equal to `minTransitTimeInDays`.',
      ),
    ),
    minHandlingTimeInDays: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description(
        'Minimum number of business days spent before an order is shipped. 0 means same day shipped, 1 means next day shipped.',
      ),
    ),
    minTransitTimeInDays: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description(
        'Minimum number of business days that are spent in transit. 0 means same day delivery, 1 means next day delivery. Either `{min,max}TransitTimeInDays` or `transitTimeTable` must be set, but not both.',
      ),
    ),
    transitBusinessDayConfig: v.pipe(
      BusinessDayConfigSchema,
      v.description(
        'The business days during which orders can be in-transit. If not provided, Monday to Friday business days will be assumed.',
      ),
    ),
    transitTimeTable: v.pipe(
      TransitTableSchema,
      v.description(
        'Transit time table, number of business days spent in transit based on row and column dimensions. Either `{min,max}TransitTimeInDays` or `transitTimeTable` can be set, but not both.',
      ),
    ),
    warehouseBasedDeliveryTimes: v.pipe(
      v.array(WarehouseBasedDeliveryTimeSchema),
      v.description(
        'Indicates that the delivery time should be calculated per warehouse (shipping origin location) based on the settings of the selected carrier. When set, no other transit time related field in DeliveryTime should be set.',
      ),
    ),
  }),
)

export type DeliveryTime = v.InferOutput<typeof DeliveryTimeSchema>

export const FreeListingsProgramStatusReviewIneligibilityReasonDetailsSchema = v.pipe(
  v.partial(
    v.object({
      cooldownTime: v.pipe(
        v.string(),
        v.description(
          'This timestamp represents end of cooldown period for review ineligbility reason `IN_COOLDOWN_PERIOD`.',
        ),
      ),
    }),
  ),
  v.description('Additional details for review ineligibility reasons.'),
)

export type FreeListingsProgramStatusReviewIneligibilityReasonDetails = v.InferOutput<
  typeof FreeListingsProgramStatusReviewIneligibilityReasonDetailsSchema
>

export const FreeListingsProgramStatusRegionStatusSchema = v.pipe(
  v.partial(
    v.object({
      disapprovalDate: v.pipe(
        v.string(),
        v.description(
          'Date by which eligibilityStatus will go from `WARNING` to `DISAPPROVED`. Only visible when your eligibilityStatus is WARNING. In [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DD`.',
        ),
      ),
      eligibilityStatus: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'APPROVED',
          'DISAPPROVED',
          'WARNING',
          'UNDER_REVIEW',
          'PENDING_REVIEW',
          'ONBOARDING',
        ]),
        v.description('Eligibility status of the standard free listing program.'),
      ),
      onboardingIssues: v.pipe(
        v.array(v.string()),
        v.description('Issues that must be fixed to be eligible for review.'),
      ),
      regionCodes: v.pipe(
        v.array(v.string()),
        v.description(
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) codes for all the regions with the same `eligibilityStatus` and `reviewEligibility`.',
        ),
      ),
      reviewEligibilityStatus: v.pipe(
        v.picklist(['REVIEW_ELIGIBILITY_UNSPECIFIED', 'ELIGIBLE', 'INELIGIBLE']),
        v.description(
          'If a program is eligible for review in a specific region. Only visible if `eligibilityStatus` is `DISAPPROVED`.',
        ),
      ),
      reviewIneligibilityReason: v.pipe(
        v.picklist([
          'REVIEW_INELIGIBILITY_REASON_UNSPECIFIED',
          'ONBOARDING_ISSUES',
          'NOT_ENOUGH_OFFERS',
          'IN_COOLDOWN_PERIOD',
          'ALREADY_UNDER_REVIEW',
          'NO_REVIEW_REQUIRED',
          'WILL_BE_REVIEWED_AUTOMATICALLY',
          'IS_RETIRED',
          'ALREADY_REVIEWED',
        ]),
        v.description('Review ineligibility reason if account is not eligible for review.'),
      ),
      reviewIneligibilityReasonDescription: v.pipe(
        v.string(),
        v.description(
          'Reason a program in a specific region isn’t eligible for review. Only visible if `reviewEligibilityStatus` is `INELIGIBLE`.',
        ),
      ),
      reviewIneligibilityReasonDetails: v.pipe(
        FreeListingsProgramStatusReviewIneligibilityReasonDetailsSchema,
        v.description(
          'Additional information for ineligibility. If `reviewIneligibilityReason` is `IN_COOLDOWN_PERIOD`, a timestamp for the end of the cooldown period is provided.',
        ),
      ),
      reviewIssues: v.pipe(
        v.array(v.string()),
        v.description(
          'Issues evaluated in the review process. Fix all issues before requesting a review.',
        ),
      ),
    }),
  ),
  v.description('Status of program and region.'),
)

export type FreeListingsProgramStatusRegionStatus = v.InferOutput<
  typeof FreeListingsProgramStatusRegionStatusSchema
>

export const FreeListingsProgramStatusSchema = v.pipe(
  v.partial(
    v.object({
      globalState: v.pipe(
        v.picklist(['PROGRAM_STATE_UNSPECIFIED', 'NOT_ENABLED', 'NO_OFFERS_UPLOADED', 'ENABLED']),
        v.description(
          'State of the program. `ENABLED` if there are offers for at least one region.',
        ),
      ),
      regionStatuses: v.pipe(
        v.array(FreeListingsProgramStatusRegionStatusSchema),
        v.description(
          'Status of the program in each region. Regions with the same status and review eligibility are grouped together in `regionCodes`.',
        ),
      ),
    }),
  ),
  v.description('Response message for GetFreeListingsProgramStatus.'),
)

export type FreeListingsProgramStatus = v.InferOutput<typeof FreeListingsProgramStatusSchema>

export const RecommendationCallToActionSchema = v.pipe(
  v.partial(
    v.object({
      intent: v.pipe(
        v.string(),
        v.description(
          'Output only. Intent of the action. This value describes the intent (for example, `OPEN_CREATE_EMAIL_CAMPAIGN_FLOW`) and can vary from recommendation to recommendation. This value can change over time for the same recommendation. Currently available intent values: - OPEN_CREATE_EMAIL_CAMPAIGN_FLOW: Opens a user journey where they can create a marketing email campaign. (No default URL) - OPEN_CREATE_COLLECTION_TAB: Opens a user journey where they can [create a collection](https://support.google.com/merchants/answer/9703228) for their Merchant account. (No default URL)',
        ),
        v.metadata({ readOnly: true }),
      ),
      localizedText: v.pipe(
        v.string(),
        v.description('Output only. Localized text of the CTA. Optional.'),
        v.metadata({ readOnly: true }),
      ),
      uri: v.pipe(
        v.string(),
        v.description(
          'Optional. URL of the CTA. This field will only be set for some recommendations where there is a suggested landing URL. Otherwise it will be set to an empty string. We recommend developers to use their own custom landing page according to the description of the intent field above when this uri field is empty.',
        ),
      ),
    }),
  ),
  v.description(
    'Call to action (CTA) that explains how a merchant can implement this recommendation',
  ),
)

export type RecommendationCallToAction = v.InferOutput<typeof RecommendationCallToActionSchema>

export const RecommendationDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      text: v.pipe(
        v.string(),
        v.description('Output only. Text of the description.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['DESCRIPTION_TYPE_UNSPECIFIED', 'SHORT', 'LONG']),
        v.description('Output only. Type of the description.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Google-provided description for the recommendation.'),
)

export type RecommendationDescription = v.InferOutput<typeof RecommendationDescriptionSchema>

export const RecommendationCreativeSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['CREATIVE_TYPE_UNSPECIFIED', 'VIDEO', 'PHOTO']),
        v.description('Type of the creative.'),
      ),
      uri: v.pipe(v.string(), v.description('URL of the creative.')),
    }),
  ),
  v.description(
    'Creative is a multimedia attachment to recommendation that can be used on the frontend.',
  ),
)

export type RecommendationCreative = v.InferOutput<typeof RecommendationCreativeSchema>

export const RecommendationSchema = v.pipe(
  v.partial(
    v.object({
      additionalCallToAction: v.pipe(
        v.array(RecommendationCallToActionSchema),
        v.description('Output only. CTAs of this recommendation. Repeated.'),
        v.metadata({ readOnly: true }),
      ),
      additionalDescriptions: v.pipe(
        v.array(RecommendationDescriptionSchema),
        v.description(
          'Output only. List of additional localized descriptions for a recommendation. Localication uses the `languageCode` field in `GenerateRecommendations` requests. Not all description types are guaranteed to be present and we recommend to rely on default description.',
        ),
        v.metadata({ readOnly: true }),
      ),
      creative: v.pipe(
        v.array(RecommendationCreativeSchema),
        v.description('Output only. Any creatives attached to the recommendation. Repeated.'),
        v.metadata({ readOnly: true }),
      ),
      defaultCallToAction: v.pipe(
        RecommendationCallToActionSchema,
        v.description('Optional. Default CTA of the recommendation.'),
      ),
      defaultDescription: v.pipe(
        v.string(),
        v.description(
          'Optional. Localized recommendation description. The localization the {@link `GenerateRecommendationsRequest.language_code`} field in {@link `GenerateRecommendationsRequest`} requests.',
        ),
      ),
      numericalImpact: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Optional. A numerical score of the impact from the recommendation's description. For example, a recommendation might suggest an upward trend in sales for a certain product. Higher number means larger impact.",
        ),
      ),
      paid: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Indicates whether a user needs to pay when they complete the user journey suggested by the recommendation.',
        ),
      ),
      recommendationName: v.pipe(
        v.string(),
        v.description(
          'Optional. Localized recommendation name. The localization uses the {@link `GenerateRecommendationsRequest.language_code`} field in {@link `GenerateRecommendationsRequest`} requests.',
        ),
      ),
      subType: v.pipe(
        v.string(),
        v.description(
          'Optional. Subtype of the recommendations. Only applicable when multiple recommendations can be generated per type, and is used as an identifier of recommendation under the same recommendation type.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'Optional. Localized Recommendation Title. Localization uses the {@link `GenerateRecommendationsRequest.language_code`} field in {@link `GenerateRecommendationsRequest`} requests.',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Output only. Type of the recommendation. List of currently available recommendation types: - OPPORTUNITY_CREATE_NEW_COLLECTION - OPPORTUNITY_CREATE_EMAIL_CAMPAIGN',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "Recommendations are suggested ways to improve your merchant account's performance. For example, to engage with a feature, or start using a new Google product.",
  ),
)

export type Recommendation = v.InferOutput<typeof RecommendationSchema>

export const GenerateRecommendationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      recommendations: v.pipe(
        v.array(RecommendationSchema),
        v.description('Recommendations generated for a request.'),
      ),
      responseToken: v.pipe(
        v.string(),
        v.description(
          "Output only. Response token is a string created for each `GenerateRecommendationsResponse`. This token doesn't expire, and is globally unique. This token must be used when reporting interactions for recommendations.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Response containing generated recommendations.'),
)

export type GenerateRecommendationsResponse = v.InferOutput<
  typeof GenerateRecommendationsResponseSchema
>

export const GmbAccountsGmbAccountSchema = v.partial(
  v.object({
    email: v.pipe(v.string(), v.description('The email which identifies the Business Profile.')),
    listingCount: v.pipe(v.string(), v.description('Number of listings under this account.')),
    name: v.pipe(v.string(), v.description('The name of the Business Profile.')),
    type: v.pipe(v.string(), v.description('The type of the Business Profile (User or Business).')),
  }),
)

export type GmbAccountsGmbAccount = v.InferOutput<typeof GmbAccountsGmbAccountSchema>

export const GmbAccountsSchema = v.partial(
  v.object({
    accountId: v.pipe(v.string(), v.description('The ID of the Merchant Center account.')),
    gmbAccounts: v.pipe(
      v.array(GmbAccountsGmbAccountSchema),
      v.description('A list of Business Profiles which are available to the merchant.'),
    ),
  }),
)

export type GmbAccounts = v.InferOutput<typeof GmbAccountsSchema>

export const LocationIdSetSchema = v.partial(
  v.object({
    locationIds: v.pipe(
      v.array(v.string()),
      v.description(
        'A non-empty list of location IDs. They must all be of the same location type (for example, state).',
      ),
    ),
  }),
)

export type LocationIdSet = v.InferOutput<typeof LocationIdSetSchema>

export const WeightSchema = v.partial(
  v.object({
    unit: v.pipe(
      v.string(),
      v.description('Required. The weight unit. Acceptable values are: - "`kg`" - "`lb`" '),
    ),
    value: v.pipe(
      v.string(),
      v.description(
        'Required. The weight represented as a number. The weight can have a maximum precision of four decimal places.',
      ),
    ),
  }),
)

export type Weight = v.InferOutput<typeof WeightSchema>

export const HeadersSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(
        v.array(LocationIdSetSchema),
        v.description(
          'A list of location ID sets. Must be non-empty. Can only be set if all other fields are not set.',
        ),
      ),
      numberOfItems: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of inclusive number of items upper bounds. The last value can be `"infinity"`. For example `["10", "50", "infinity"]` represents the headers "<= 10 items", "<= 50 items", and "> 50 items". Must be non-empty. Can only be set if all other fields are not set.',
        ),
      ),
      postalCodeGroupNames: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of postal group names. The last value can be `"all other locations"`. Example: `["zone 1", "zone 2", "all other locations"]`. The referred postal code groups must match the delivery country of the service. Must be non-empty. Can only be set if all other fields are not set.',
        ),
      ),
      prices: v.pipe(
        v.array(PriceSchema),
        v.description(
          'A list of inclusive order price upper bounds. The last price\'s value can be `"infinity"`. For example `[{"value": "10", "currency": "USD"}, {"value": "500", "currency": "USD"}, {"value": "infinity", "currency": "USD"}]` represents the headers "<= $10", "<= $500", and "> $500". All prices within a service must have the same currency. Must be non-empty. Can only be set if all other fields are not set.',
        ),
      ),
      weights: v.pipe(
        v.array(WeightSchema),
        v.description(
          'A list of inclusive order weight upper bounds. The last weight\'s value can be `"infinity"`. For example `[{"value": "10", "unit": "kg"}, {"value": "50", "unit": "kg"}, {"value": "infinity", "unit": "kg"}]` represents the headers "<= 10kg", "<= 50kg", and "> 50kg". All weights within a service must have the same unit. Must be non-empty. Can only be set if all other fields are not set.',
        ),
      ),
    }),
  ),
  v.description(
    'A non-empty list of row or column headers for a table. Exactly one of `prices`, `weights`, `numItems`, `postalCodeGroupNames`, or `location` must be set.',
  ),
)

export type Headers = v.InferOutput<typeof HeadersSchema>

export const HolidaysHolidaySchema = v.partial(
  v.object({
    countryCode: v.pipe(
      v.string(),
      v.description(
        'The CLDR territory code of the country in which the holiday is available. For example, "US", "DE", "GB". A holiday cutoff can only be configured in a shipping settings service with matching delivery country. Always present.',
      ),
    ),
    date: v.pipe(
      v.string(),
      v.description(
        'Date of the holiday, in ISO 8601 format. For example, "2016-12-25" for Christmas 2016. Always present.',
      ),
    ),
    deliveryGuaranteeDate: v.pipe(
      v.string(),
      v.description(
        'Date on which the order has to arrive at the customer\'s, in ISO 8601 format. For example, "2016-12-24" for 24th December 2016. Always present.',
      ),
    ),
    deliveryGuaranteeHour: v.pipe(
      v.string(),
      v.description(
        "Hour of the day in the delivery location's timezone on the guaranteed delivery date by which the order has to arrive at the customer's. Possible values are: 0 (midnight), 1, ..., 12 (noon), 13, ..., 23. Always present.",
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the holiday to be used when configuring holiday cutoffs. Always present.',
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The holiday type. Always present. Acceptable values are: - "`Christmas`" - "`Easter`" - "`Father\'s Day`" - "`Halloween`" - "`Independence Day (USA)`" - "`Mother\'s Day`" - "`Thanksgiving`" - "`Valentine\'s Day`" ',
      ),
    ),
  }),
)

export type HolidaysHoliday = v.InferOutput<typeof HolidaysHolidaySchema>

export const InapplicabilityDetailsSchema = v.pipe(
  v.partial(
    v.object({
      inapplicableCount: v.pipe(
        v.string(),
        v.description('Count of this inapplicable reason code.'),
      ),
      inapplicableReason: v.pipe(
        v.picklist([
          'INAPPLICABLE_REASON_UNSPECIFIED',
          'CANNOT_BEAT_BUYBOX_WINNER',
          'ALREADY_WINNING_BUYBOX',
          'TRIUMPHED_OVER_BY_SAME_TYPE_RULE',
          'TRIUMPHED_OVER_BY_OTHER_RULE_ON_OFFER',
          'RESTRICTIONS_NOT_MET',
          'UNCATEGORIZED',
          'INVALID_AUTO_PRICE_MIN',
          'INVALID_FLOOR_CONFIG',
        ]),
        v.description('Reason code this rule was not applicable.'),
      ),
    }),
  ),
  v.description('Map of inapplicability details.'),
)

export type InapplicabilityDetails = v.InferOutput<typeof InapplicabilityDetailsSchema>

export const InstallmentSchema = v.partial(
  v.object({
    amount: v.pipe(PriceSchema, v.description('The amount the buyer has to pay per month.')),
    months: v.pipe(v.string(), v.description('The number of installments the buyer has to pay.')),
  }),
)

export type Installment = v.InferOutput<typeof InstallmentSchema>

export const InvoiceSummaryAdditionalChargeSummarySchema = v.partial(
  v.object({
    totalAmount: v.pipe(
      AmountSchema,
      v.description('[required] Total additional charge for this type.'),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        '[required] Type of the additional charge. Acceptable values are: - "`shipping`" ',
      ),
    ),
  }),
)

export type InvoiceSummaryAdditionalChargeSummary = v.InferOutput<
  typeof InvoiceSummaryAdditionalChargeSummarySchema
>

export const InvoiceSummarySchema = v.partial(
  v.object({
    additionalChargeSummaries: v.pipe(
      v.array(InvoiceSummaryAdditionalChargeSummarySchema),
      v.description('Summary of the total amounts of the additional charges.'),
    ),
    productTotal: v.pipe(AmountSchema, v.description('[required] Total price for the product.')),
  }),
)

export type InvoiceSummary = v.InferOutput<typeof InvoiceSummarySchema>

export const LabelIdsSchema = v.pipe(
  v.partial(
    v.object({ labelIds: v.pipe(v.array(v.string()), v.description('The list of label IDs.')) }),
  ),
  v.description('The IDs of labels that should be assigned to the CSS domain.'),
)

export type LabelIds = v.InferOutput<typeof LabelIdsSchema>

export const LiaAboutPageSettingsSchema = v.partial(
  v.object({
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the verification process for the About page. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
      ),
    ),
    url: v.pipe(v.string(), v.description('The URL for the About page.')),
  }),
)

export type LiaAboutPageSettings = v.InferOutput<typeof LiaAboutPageSettingsSchema>

export const LiaInventorySettingsSchema = v.partial(
  v.object({
    inventoryVerificationContactEmail: v.pipe(
      v.string(),
      v.description('The email of the contact for the inventory verification process.'),
    ),
    inventoryVerificationContactName: v.pipe(
      v.string(),
      v.description('The name of the contact for the inventory verification process.'),
    ),
    inventoryVerificationContactStatus: v.pipe(
      v.string(),
      v.description(
        'The status of the verification contact. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the inventory verification process. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
      ),
    ),
  }),
)

export type LiaInventorySettings = v.InferOutput<typeof LiaInventorySettingsSchema>

export const LiaOnDisplayToOrderSettingsSchema = v.partial(
  v.object({
    shippingCostPolicyUrl: v.pipe(v.string(), v.description('Shipping cost and policy URL.')),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the ?On display to order? feature. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
      ),
    ),
  }),
)

export type LiaOnDisplayToOrderSettings = v.InferOutput<typeof LiaOnDisplayToOrderSettingsSchema>

export const LiaPosDataProviderSchema = v.partial(
  v.object({
    posDataProviderId: v.pipe(v.string(), v.description('The ID of the POS data provider.')),
    posExternalAccountId: v.pipe(
      v.string(),
      v.description('The account ID by which this merchant is known to the POS data provider.'),
    ),
  }),
)

export type LiaPosDataProvider = v.InferOutput<typeof LiaPosDataProviderSchema>

export const LiaCountrySettingsSchema = v.partial(
  v.object({
    about: v.pipe(LiaAboutPageSettingsSchema, v.description('The settings for the About page.')),
    country: v.pipe(v.string(), v.description('Required. CLDR country code (for example, "US").')),
    hostedLocalStorefrontActive: v.pipe(
      v.boolean(),
      v.description('The status of the "Merchant hosted local storefront" feature.'),
    ),
    inventory: v.pipe(
      LiaInventorySettingsSchema,
      v.description('LIA inventory verification settings.'),
    ),
    onDisplayToOrder: v.pipe(
      LiaOnDisplayToOrderSettingsSchema,
      v.description('LIA "On Display To Order" settings.'),
    ),
    posDataProvider: v.pipe(
      LiaPosDataProviderSchema,
      v.description('The POS data provider linked with this country.'),
    ),
    storePickupActive: v.pipe(
      v.boolean(),
      v.description('The status of the "Store pickup" feature.'),
    ),
  }),
)

export type LiaCountrySettings = v.InferOutput<typeof LiaCountrySettingsSchema>

export const LiaSettingsSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'The ID of the account to which these LIA settings belong. Ignored upon update, always present in get request responses.',
        ),
      ),
      countrySettings: v.pipe(
        v.array(LiaCountrySettingsSchema),
        v.description('The LIA settings for each country.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#liaSettings`"',
        ),
      ),
    }),
  ),
  v.description(
    'Local Inventory ads (LIA) settings. All methods except listposdataproviders require the admin role.',
  ),
)

export type LiaSettings = v.InferOutput<typeof LiaSettingsSchema>

export const LiasettingsCustomBatchRequestEntrySchema = v.partial(
  v.object({
    accountId: v.pipe(
      v.string(),
      v.description('The ID of the account for which to get/update account LIA settings.'),
    ),
    batchId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('An entry ID, unique within the batch request.'),
    ),
    contactEmail: v.pipe(
      v.string(),
      v.description(
        'Inventory validation contact email. Required only for SetInventoryValidationContact.',
      ),
    ),
    contactName: v.pipe(
      v.string(),
      v.description(
        'Inventory validation contact name. Required only for SetInventoryValidationContact.',
      ),
    ),
    country: v.pipe(
      v.string(),
      v.description('The country code. Required only for RequestInventoryVerification.'),
    ),
    gmbEmail: v.pipe(
      v.string(),
      v.description('The Business Profile. Required only for RequestGmbAccess.'),
    ),
    liaSettings: v.pipe(
      LiaSettingsSchema,
      v.description('The account Lia settings to update. Only defined if the method is `update`.'),
    ),
    merchantId: v.pipe(v.string(), v.description('The ID of the managing account.')),
    method: v.pipe(
      v.string(),
      v.description(
        'The method of the batch entry. Acceptable values are: - "`get`" - "`getAccessibleGmbAccounts`" - "`requestGmbAccess`" - "`requestInventoryVerification`" - "`setInventoryVerificationContact`" - "`update`" ',
      ),
    ),
    posDataProviderId: v.pipe(
      v.string(),
      v.description('The ID of POS data provider. Required only for SetPosProvider.'),
    ),
    posExternalAccountId: v.pipe(
      v.string(),
      v.description('The account ID by which this merchant is known to the POS provider.'),
    ),
  }),
)

export type LiasettingsCustomBatchRequestEntry = v.InferOutput<
  typeof LiasettingsCustomBatchRequestEntrySchema
>

export const LiasettingsCustomBatchRequestSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(LiasettingsCustomBatchRequestEntrySchema),
      v.description('The request entries to be processed in the batch.'),
    ),
  }),
)

export type LiasettingsCustomBatchRequest = v.InferOutput<
  typeof LiasettingsCustomBatchRequestSchema
>

export const PosDataProvidersPosDataProviderSchema = v.partial(
  v.object({
    displayName: v.pipe(v.string(), v.description('The display name of Pos data Provider.')),
    fullName: v.pipe(v.string(), v.description('The full name of this POS data Provider.')),
    providerId: v.pipe(v.string(), v.description('The ID of the account.')),
  }),
)

export type PosDataProvidersPosDataProvider = v.InferOutput<
  typeof PosDataProvidersPosDataProviderSchema
>

export const PosDataProvidersSchema = v.partial(
  v.object({
    country: v.pipe(v.string(), v.description('Country code.')),
    posDataProviders: v.pipe(
      v.array(PosDataProvidersPosDataProviderSchema),
      v.description('A list of POS data providers.'),
    ),
  }),
)

export type PosDataProviders = v.InferOutput<typeof PosDataProvidersSchema>

export const LiasettingsCustomBatchResponseEntrySchema = v.partial(
  v.object({
    batchId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('The ID of the request entry to which this entry responds.'),
    ),
    errors: v.pipe(
      ErrorsSchema,
      v.description('A list of errors defined if, and only if, the request failed.'),
    ),
    gmbAccounts: v.pipe(
      GmbAccountsSchema,
      v.description('The list of accessible Business Profiles.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsCustomBatchResponseEntry`"',
      ),
    ),
    liaSettings: v.pipe(LiaSettingsSchema, v.description('The retrieved or updated Lia settings.')),
    posDataProviders: v.pipe(
      v.array(PosDataProvidersSchema),
      v.description('The list of POS data providers.'),
    ),
  }),
)

export type LiasettingsCustomBatchResponseEntry = v.InferOutput<
  typeof LiasettingsCustomBatchResponseEntrySchema
>

export const LiasettingsCustomBatchResponseSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(LiasettingsCustomBatchResponseEntrySchema),
      v.description('The result of the execution of the batch requests.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsCustomBatchResponse`".',
      ),
    ),
  }),
)

export type LiasettingsCustomBatchResponse = v.InferOutput<
  typeof LiasettingsCustomBatchResponseSchema
>

export const LiasettingsGetAccessibleGmbAccountsResponseSchema = v.partial(
  v.object({
    accountId: v.pipe(v.string(), v.description('The ID of the Merchant Center account.')),
    gmbAccounts: v.pipe(
      v.array(GmbAccountsGmbAccountSchema),
      v.description('A list of Business Profiles which are available to the merchant.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsGetAccessibleGmbAccountsResponse`".',
      ),
    ),
  }),
)

export type LiasettingsGetAccessibleGmbAccountsResponse = v.InferOutput<
  typeof LiasettingsGetAccessibleGmbAccountsResponseSchema
>

export const LiasettingsListPosDataProvidersResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsListPosDataProvidersResponse`".',
      ),
    ),
    posDataProviders: v.pipe(
      v.array(PosDataProvidersSchema),
      v.description('The list of POS data providers for each eligible country'),
    ),
  }),
)

export type LiasettingsListPosDataProvidersResponse = v.InferOutput<
  typeof LiasettingsListPosDataProvidersResponseSchema
>

export const LiasettingsListResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsListResponse`".',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description('The token for the retrieval of the next page of LIA settings.'),
    ),
    resources: v.array(LiaSettingsSchema),
  }),
)

export type LiasettingsListResponse = v.InferOutput<typeof LiasettingsListResponseSchema>

export const LiasettingsRequestGmbAccessResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsRequestGmbAccessResponse`".',
      ),
    ),
  }),
)

export type LiasettingsRequestGmbAccessResponse = v.InferOutput<
  typeof LiasettingsRequestGmbAccessResponseSchema
>

export const LiasettingsRequestInventoryVerificationResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsRequestInventoryVerificationResponse`".',
      ),
    ),
  }),
)

export type LiasettingsRequestInventoryVerificationResponse = v.InferOutput<
  typeof LiasettingsRequestInventoryVerificationResponseSchema
>

export const LiasettingsSetInventoryVerificationContactResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsSetInventoryVerificationContactResponse`".',
      ),
    ),
  }),
)

export type LiasettingsSetInventoryVerificationContactResponse = v.InferOutput<
  typeof LiasettingsSetInventoryVerificationContactResponseSchema
>

export const LiasettingsSetPosDataProviderResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsSetPosDataProviderResponse`".',
      ),
    ),
  }),
)

export type LiasettingsSetPosDataProviderResponse = v.InferOutput<
  typeof LiasettingsSetPosDataProviderResponseSchema
>

export const ListAccountLabelsResponseSchema = v.pipe(
  v.partial(
    v.object({
      accountLabels: v.pipe(
        v.array(AccountLabelSchema),
        v.description('The labels from the specified account.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response message for the `ListAccountLabels` method.'),
)

export type ListAccountLabelsResponse = v.InferOutput<typeof ListAccountLabelsResponseSchema>

export const ListAccountReturnCarrierResponseSchema = v.pipe(
  v.partial(
    v.object({
      accountReturnCarriers: v.pipe(
        v.array(AccountReturnCarrierSchema),
        v.description('List of all available account return carriers for the merchant.'),
      ),
    }),
  ),
  v.description('Response for listing account return carriers.'),
)

export type ListAccountReturnCarrierResponse = v.InferOutput<
  typeof ListAccountReturnCarrierResponseSchema
>

export const ListCollectionStatusesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      resources: v.pipe(
        v.array(CollectionStatusSchema),
        v.description('The collectionstatuses listed.'),
      ),
    }),
  ),
  v.description('Response message for the ListCollectionStatuses method.'),
)

export type ListCollectionStatusesResponse = v.InferOutput<
  typeof ListCollectionStatusesResponseSchema
>

export const ListCollectionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      resources: v.pipe(v.array(CollectionSchema), v.description('The collections listed.')),
    }),
  ),
  v.description('Response message for the ListCollections method.'),
)

export type ListCollectionsResponse = v.InferOutput<typeof ListCollectionsResponseSchema>

export const ListConversionSourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      conversionSources: v.pipe(
        v.array(ConversionSourceSchema),
        v.description('List of conversion sources.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Token to be used to fetch the next results page.'),
      ),
    }),
  ),
  v.description('Response message for the ListConversionSources method.'),
)

export type ListConversionSourcesResponse = v.InferOutput<
  typeof ListConversionSourcesResponseSchema
>

export const ListCssesResponseSchema = v.pipe(
  v.partial(
    v.object({
      csses: v.pipe(
        v.array(CssSchema),
        v.description('The CSS domains affiliated with the specified CSS group.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('The response message for the `ListCsses` method'),
)

export type ListCssesResponse = v.InferOutput<typeof ListCssesResponseSchema>

export const MethodQuotaSchema = v.pipe(
  v.partial(
    v.object({
      method: v.pipe(
        v.string(),
        v.description(
          'The method name, for example `products.list`. Method name does not contain version because quota can be shared between different API versions of the same method.',
        ),
      ),
      quotaLimit: v.pipe(
        v.string(),
        v.description(
          'The current quota limit per day, meaning the maximum number of calls for the method.',
        ),
      ),
      quotaUsage: v.pipe(
        v.string(),
        v.description(
          'The current quota usage, meaning the number of calls already made to the method.',
        ),
      ),
    }),
  ),
  v.description(
    'The quota information per method in the Content API. Includes only methods with current usage greater than zero for your account.',
  ),
)

export type MethodQuota = v.InferOutput<typeof MethodQuotaSchema>

export const ListMethodQuotasResponseSchema = v.pipe(
  v.partial(
    v.object({
      methodQuotas: v.pipe(
        v.array(MethodQuotaSchema),
        v.description('The current quota usage and limits per each method.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response message for the ListMethodQuotas method.'),
)

export type ListMethodQuotasResponse = v.InferOutput<typeof ListMethodQuotasResponseSchema>

export const RegionGeoTargetAreaSchema = v.pipe(
  v.partial(
    v.object({
      geotargetCriteriaIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. A non-empty list of [location IDs](https://developers.google.com/adwords/api/docs/appendix/geotargeting). They must all be of the same location type (e.g., state).',
        ),
      ),
    }),
  ),
  v.description('A list of geotargets that defines the region area.'),
)

export type RegionGeoTargetArea = v.InferOutput<typeof RegionGeoTargetAreaSchema>

export const RegionPostalCodeAreaPostalCodeRangeSchema = v.pipe(
  v.partial(
    v.object({
      begin: v.pipe(
        v.string(),
        v.description(
          'Required. A postal code or a pattern of the form prefix* denoting the inclusive lower bound of the range defining the area. Examples values: "94108", "9410*", "9*".',
        ),
      ),
      end: v.pipe(
        v.string(),
        v.description(
          'Optional. A postal code or a pattern of the form prefix* denoting the inclusive upper bound of the range defining the area. It must have the same length as postalCodeRangeBegin: if postalCodeRangeBegin is a postal code then postalCodeRangeEnd must be a postal code too; if postalCodeRangeBegin is a pattern then postalCodeRangeEnd must be a pattern with the same prefix length. Optional: if not set, then the area is defined as being all the postal codes matching postalCodeRangeBegin.',
        ),
      ),
    }),
  ),
  v.description('A range of postal codes that defines the region area.'),
)

export type RegionPostalCodeAreaPostalCodeRange = v.InferOutput<
  typeof RegionPostalCodeAreaPostalCodeRangeSchema
>

export const RegionPostalCodeAreaSchema = v.pipe(
  v.partial(
    v.object({
      postalCodes: v.pipe(
        v.array(RegionPostalCodeAreaPostalCodeRangeSchema),
        v.description('Required. A range of postal codes.'),
      ),
      regionCode: v.pipe(
        v.string(),
        v.description(
          'Required. CLDR territory code or the country the postal code group applies to.',
        ),
      ),
    }),
  ),
  v.description(
    "A list of postal codes that defines the region area. Note: All regions defined using postal codes are accessible via the account's `ShippingSettings.postalCodeGroups` resource.",
  ),
)

export type RegionPostalCodeArea = v.InferOutput<typeof RegionPostalCodeAreaSchema>

export const RegionSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description('The display name of the region.')),
      geotargetArea: v.pipe(
        RegionGeoTargetAreaSchema,
        v.description('A list of geotargets that defines the region area.'),
      ),
      merchantId: v.pipe(
        v.string(),
        v.description('Output only. Immutable. Merchant that owns the region.'),
        v.metadata({ readOnly: true }),
      ),
      postalCodeArea: v.pipe(
        RegionPostalCodeAreaSchema,
        v.description('A list of postal codes that defines the region area.'),
      ),
      regionId: v.pipe(
        v.string(),
        v.description('Output only. Immutable. The ID uniquely identifying each region.'),
        v.metadata({ readOnly: true }),
      ),
      regionalInventoryEligible: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates if the region is eligible to use in the Regional Inventory configuration.',
        ),
        v.metadata({ readOnly: true }),
      ),
      shippingEligible: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates if the region is eligible to use in the Shipping Services configuration.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a geographic region that you can use as a target with both the `RegionalInventory` and `ShippingSettings` services. You can define regions as collections of either postal codes or, in some countries, using predefined geotargets.',
  ),
)

export type Region = v.InferOutput<typeof RegionSchema>

export const ListRegionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      regions: v.pipe(
        v.array(RegionSchema),
        v.description('The regions from the specified merchant.'),
      ),
    }),
  ),
  v.description('Response message for the `ListRegions` method.'),
)

export type ListRegionsResponse = v.InferOutput<typeof ListRegionsResponseSchema>

export const RepricingProductReportBuyboxWinningProductStatsSchema = v.pipe(
  v.partial(
    v.object({
      buyboxWinsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of times this product won the buybox with these rules during this time period.',
        ),
      ),
    }),
  ),
  v.description('Stats specific to buybox winning rules for product report.'),
)

export type RepricingProductReportBuyboxWinningProductStats = v.InferOutput<
  typeof RepricingProductReportBuyboxWinningProductStatsSchema
>

export const PriceAmountSchema = v.pipe(
  v.partial(
    v.object({
      currency: v.pipe(v.string(), v.description('The currency of the price.')),
      value: v.pipe(v.string(), v.description('The price represented as a number.')),
    }),
  ),
  v.description('The price represented as a number and currency.'),
)

export type PriceAmount = v.InferOutput<typeof PriceAmountSchema>

export const RepricingProductReportSchema = v.pipe(
  v.partial(
    v.object({
      applicationCount: v.pipe(
        v.string(),
        v.description(
          'Total count of Repricer applications. This value captures how many times the rule of this type was applied to this product during this reporting period.',
        ),
      ),
      buyboxWinningProductStats: v.pipe(
        RepricingProductReportBuyboxWinningProductStatsSchema,
        v.description('Stats specific to buybox winning rules for product report (deprecated).'),
      ),
      date: v.pipe(
        DateSchema,
        v.description(
          "Date of the stats in this report. The report starts and ends according to the merchant's timezone.",
        ),
      ),
      highWatermark: v.pipe(
        PriceAmountSchema,
        v.description('Maximum displayed price after repriced during this reporting period.'),
      ),
      inapplicabilityDetails: v.pipe(
        v.array(InapplicabilityDetailsSchema),
        v.description(
          'List of all reasons the rule did not apply to the product during the specified reporting period.',
        ),
      ),
      lowWatermark: v.pipe(
        PriceAmountSchema,
        v.description('Minimum displayed price after repriced during this reporting period.'),
      ),
      orderItemCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Total unit count of impacted products ordered while the rule was active on the date of the report. This count includes all orders that were started while the rule was active, even if the rule was no longer active when the order was completed.',
        ),
      ),
      ruleIds: v.pipe(
        v.array(v.string()),
        v.description('Ids of the Repricing rule for this report.'),
      ),
      totalGmv: v.pipe(
        PriceAmountSchema,
        v.description(
          'Total GMV generated by impacted products while the rule was active on the date of the report. This value includes all orders that were started while the rule was active, even if the rule was no longer active when the order was completed.',
        ),
      ),
      type: v.pipe(
        v.picklist([
          'REPRICING_RULE_TYPE_UNSPECIFIED',
          'TYPE_STATS_BASED',
          'TYPE_COGS_BASED',
          'TYPE_SALES_VOLUME_BASED',
          'TYPE_COMPETITIVE_PRICE',
        ]),
        v.description('Type of the rule.'),
      ),
    }),
  ),
  v.description(
    'Resource that represents a daily Repricing product report. Each report contains stats for a single type of Repricing rule for a single product on a given day. If there are multiple rules of the same type for the product on that day, the report lists all the rules by rule ids, combines the stats, and paginates the results by date. To retrieve the stats of a particular rule, provide the rule_id in the request.',
  ),
)

export type RepricingProductReport = v.InferOutput<typeof RepricingProductReportSchema>

export const ListRepricingProductReportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token for retrieving the next page. Its absence means there is no subsequent page.',
        ),
      ),
      repricingProductReports: v.pipe(
        v.array(RepricingProductReportSchema),
        v.description('Periodic reports for the given Repricing product.'),
      ),
    }),
  ),
  v.description('Response message for the ListRepricingProductReports method.'),
)

export type ListRepricingProductReportsResponse = v.InferOutput<
  typeof ListRepricingProductReportsResponseSchema
>

export const RepricingRuleReportBuyboxWinningRuleStatsSchema = v.pipe(
  v.partial(
    v.object({
      buyboxWonProductCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of unique products that won the buybox with this rule during this period of time.',
        ),
      ),
    }),
  ),
  v.description('Stats specific to buybox winning rules for rule report.'),
)

export type RepricingRuleReportBuyboxWinningRuleStats = v.InferOutput<
  typeof RepricingRuleReportBuyboxWinningRuleStatsSchema
>

export const RepricingRuleReportSchema = v.pipe(
  v.partial(
    v.object({
      buyboxWinningRuleStats: v.pipe(
        RepricingRuleReportBuyboxWinningRuleStatsSchema,
        v.description('Stats specific to buybox winning rules for rule report (deprecated).'),
      ),
      date: v.pipe(
        DateSchema,
        v.description(
          "Date of the stats in this report. The report starts and ends according to the merchant's timezone.",
        ),
      ),
      impactedProducts: v.pipe(
        v.array(v.string()),
        v.description(
          'List of product ids that are impacted by this rule during this reporting period. Out of stock products and products not searched for by customers are examples of non-impacted products.',
        ),
      ),
      inapplicabilityDetails: v.pipe(
        v.array(InapplicabilityDetailsSchema),
        v.description(
          'List of all reasons the rule did not apply to the inapplicable products during the specified reporting period.',
        ),
      ),
      inapplicableProducts: v.pipe(
        v.array(v.string()),
        v.description(
          'List of product ids that are inapplicable to this rule during this reporting period. To get the inapplicable reason for a specific product, see RepricingProductReport.',
        ),
      ),
      orderItemCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Total unit count of impacted products ordered while the rule was active on the date of the report. This count includes all orders that were started while the rule was active, even if the rule was no longer active when the order was completed.',
        ),
      ),
      ruleId: v.pipe(v.string(), v.description('Id of the Repricing rule for this report.')),
      totalGmv: v.pipe(
        PriceAmountSchema,
        v.description(
          'Total GMV generated by impacted products while the rule was active on the date of the report. This value includes all orders that were started while the rule was active, even if the rule was no longer active when the order was completed.',
        ),
      ),
      type: v.pipe(
        v.picklist([
          'REPRICING_RULE_TYPE_UNSPECIFIED',
          'TYPE_STATS_BASED',
          'TYPE_COGS_BASED',
          'TYPE_SALES_VOLUME_BASED',
          'TYPE_COMPETITIVE_PRICE',
        ]),
        v.description('Type of the rule.'),
      ),
    }),
  ),
  v.description('Resource that represents a daily Repricing rule report. Next ID: 11'),
)

export type RepricingRuleReport = v.InferOutput<typeof RepricingRuleReportSchema>

export const ListRepricingRuleReportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token for retrieving the next page. Its absence means there is no subsequent page.',
        ),
      ),
      repricingRuleReports: v.pipe(
        v.array(RepricingRuleReportSchema),
        v.description('Daily reports for the given Repricing rule.'),
      ),
    }),
  ),
  v.description('Response message for the ListRepricingRuleReports method.'),
)

export type ListRepricingRuleReportsResponse = v.InferOutput<
  typeof ListRepricingRuleReportsResponseSchema
>

export const RepricingRuleCostOfGoodsSaleRuleSchema = v.pipe(
  v.partial(
    v.object({
      percentageDelta: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The percent change against the COGS. Ex: 20 would mean to set the adjusted price 1.2X of the COGS data.',
        ),
      ),
      priceDelta: v.pipe(
        v.string(),
        v.description('The price delta against the COGS. E.g. 2 means $2 more of the COGS.'),
      ),
    }),
  ),
  v.description('A repricing rule that changes the sale price based on cost of goods sale.'),
)

export type RepricingRuleCostOfGoodsSaleRule = v.InferOutput<
  typeof RepricingRuleCostOfGoodsSaleRuleSchema
>

export const RepricingRuleEffectiveTimeFixedTimePeriodSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description('The end time (exclusive) of the period. It can only be hour granularity.'),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('The start time (inclusive) of the period. It can only be hour granularity.'),
      ),
    }),
  ),
  v.description('Definition of a fixed time period.'),
)

export type RepricingRuleEffectiveTimeFixedTimePeriod = v.InferOutput<
  typeof RepricingRuleEffectiveTimeFixedTimePeriodSchema
>

export const RepricingRuleEffectiveTimeSchema = v.partial(
  v.object({
    fixedTimePeriods: v.pipe(
      v.array(RepricingRuleEffectiveTimeFixedTimePeriodSchema),
      v.description(
        'A list of fixed time periods combined with OR. The maximum number of entries is limited to 5.',
      ),
    ),
  }),
)

export type RepricingRuleEffectiveTime = v.InferOutput<typeof RepricingRuleEffectiveTimeSchema>

export const RepricingRuleEligibleOfferMatcherStringMatcherSchema = v.pipe(
  v.partial(
    v.object({
      strAttributes: v.pipe(
        v.array(v.string()),
        v.description(
          'String attributes, as long as such attribute of an offer is one of the string attribute values, the offer is considered as passing the matcher. The string matcher checks an offer for inclusivity in the string attributes, not equality. Only literal string matching is supported, no regex.',
        ),
      ),
    }),
  ),
  v.description('Matcher by string attributes.'),
)

export type RepricingRuleEligibleOfferMatcherStringMatcher = v.InferOutput<
  typeof RepricingRuleEligibleOfferMatcherStringMatcherSchema
>

export const RepricingRuleEligibleOfferMatcherSchema = v.pipe(
  v.partial(
    v.object({
      brandMatcher: v.pipe(
        RepricingRuleEligibleOfferMatcherStringMatcherSchema,
        v.description('Filter by the brand.'),
      ),
      itemGroupIdMatcher: v.pipe(
        RepricingRuleEligibleOfferMatcherStringMatcherSchema,
        v.description('Filter by the item group id.'),
      ),
      matcherOption: v.pipe(
        v.picklist([
          'MATCHER_OPTION_UNSPECIFIED',
          'MATCHER_OPTION_CUSTOM_FILTER',
          'MATCHER_OPTION_USE_FEED_ATTRIBUTE',
          'MATCHER_OPTION_ALL_PRODUCTS',
        ]),
        v.description(
          'Determines whether to use the custom matchers or the product feed attribute "repricing_rule_id" to specify offer-rule mapping.',
        ),
      ),
      offerIdMatcher: v.pipe(
        RepricingRuleEligibleOfferMatcherStringMatcherSchema,
        v.description('Filter by the offer id.'),
      ),
      skipWhenOnPromotion: v.pipe(
        v.boolean(),
        v.description("When true, the rule won't be applied to offers with active promotions."),
      ),
    }),
  ),
  v.description(
    'Matcher that specifies eligible offers. When the USE_FEED_ATTRIBUTE option is selected, only the repricing_rule_id attribute on the product feed is used to specify offer-rule mapping. When the CUSTOM_FILTER option is selected, only the *_matcher fields are used to filter the offers for offer-rule mapping. If the CUSTOM_FILTER option is selected, an offer needs to satisfy each custom filter matcher to be eligible for a rule. Size limit: the sum of the number of entries in all the matchers should not exceed 20. For example, there can be 15 product ids and 5 brands, but not 10 product ids and 11 brands.',
  ),
)

export type RepricingRuleEligibleOfferMatcher = v.InferOutput<
  typeof RepricingRuleEligibleOfferMatcherSchema
>

export const RepricingRuleRestrictionBoundarySchema = v.pipe(
  v.partial(
    v.object({
      percentageDelta: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The percentage delta relative to the offer selling price. This field is signed. It must be negative in floor. When it is used in floor, it should be > -100. For example, if an offer is selling at $10 and this field is -30 in floor, the repricing rule only applies if the calculated new price is >= $7.',
        ),
      ),
      priceDelta: v.pipe(
        v.string(),
        v.description(
          'The price micros relative to the offer selling price. This field is signed. It must be negative in floor. For example, if an offer is selling at $10 and this field is -$2 in floor, the repricing rule only applies if the calculated new price is >= $8.',
        ),
      ),
    }),
  ),
  v.description('Definition of a boundary.'),
)

export type RepricingRuleRestrictionBoundary = v.InferOutput<
  typeof RepricingRuleRestrictionBoundarySchema
>

export const RepricingRuleRestrictionSchema = v.pipe(
  v.partial(
    v.object({
      floor: v.pipe(
        RepricingRuleRestrictionBoundarySchema,
        v.description(
          'The inclusive floor lower bound. The repricing rule only applies when new price >= floor.',
        ),
      ),
      useAutoPricingMinPrice: v.pipe(
        v.boolean(),
        v.description(
          'If true, use the AUTO_PRICING_MIN_PRICE offer attribute as the lower bound of the rule. If use_auto_pricing_min_price is true, then only offers with `AUTO_PRICING_MIN_PRICE` existing on the offer will get Repricer treatment, even if a floor value is set on the rule. Also, if use_auto_pricing_min_price is true, the floor restriction will be ignored.',
        ),
      ),
    }),
  ),
  v.description(
    'Definition of a rule restriction. At least one of the following needs to be true: (1) use_auto_pricing_min_price is true (2) floor.price_delta exists (3) floor.percentage_delta exists If floor.price_delta and floor.percentage_delta are both set on a rule, the highest value will be chosen by the Repricer. In other words, for a product with a price of $50, if the `floor.percentage_delta` is "-10" and the floor.price_delta is "-12", the offer price will only be lowered $5 (10% lower than the original offer price).',
  ),
)

export type RepricingRuleRestriction = v.InferOutput<typeof RepricingRuleRestrictionSchema>

export const RepricingRuleStatsBasedRuleSchema = v.pipe(
  v.partial(
    v.object({
      percentageDelta: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The percent change against the price target. Valid from 0 to 100 inclusively.',
        ),
      ),
      priceDelta: v.pipe(
        v.string(),
        v.description(
          'The price delta against the above price target. A positive value means the price should be adjusted to be above statistical measure, and a negative value means below. Currency code must not be included.',
        ),
      ),
    }),
  ),
  v.description('Definition of stats based rule.'),
)

export type RepricingRuleStatsBasedRule = v.InferOutput<typeof RepricingRuleStatsBasedRuleSchema>

export const RepricingRuleSchema = v.pipe(
  v.partial(
    v.object({
      cogsBasedRule: v.pipe(
        RepricingRuleCostOfGoodsSaleRuleSchema,
        v.description(
          'The rule definition for TYPE_COGS_BASED. Required when the rule type is TYPE_COGS_BASED.',
        ),
      ),
      countryCode: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) (e.g. "US").',
        ),
      ),
      effectiveTimePeriod: v.pipe(
        RepricingRuleEffectiveTimeSchema,
        v.description('Required. Time period when the rule should take effect.'),
      ),
      eligibleOfferMatcher: v.pipe(
        RepricingRuleEligibleOfferMatcherSchema,
        v.description('Required. Match criteria for the eligible offers.'),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. The two-letter ISO 639-1 language code associated with the repricing rule.',
        ),
      ),
      merchantId: v.pipe(
        v.string(),
        v.description('Output only. Immutable. Merchant that owns the repricing rule.'),
        v.metadata({ readOnly: true }),
      ),
      paused: v.pipe(
        v.boolean(),
        v.description(
          'Represents whether a rule is paused. A paused rule will behave like a non-paused rule within CRUD operations, with the major difference that a paused rule will not be evaluated and will have no effect on offers.',
        ),
      ),
      restriction: v.pipe(
        RepricingRuleRestrictionSchema,
        v.description('Required. Restriction of the rule appliance.'),
      ),
      ruleId: v.pipe(
        v.string(),
        v.description('Output only. Immutable. The ID to uniquely identify each repricing rule.'),
        v.metadata({ readOnly: true }),
      ),
      statsBasedRule: v.pipe(
        RepricingRuleStatsBasedRuleSchema,
        v.description(
          'The rule definition for TYPE_STATS_BASED. Required when the rule type is TYPE_STATS_BASED.',
        ),
      ),
      title: v.pipe(v.string(), v.description('The title for the rule.')),
      type: v.pipe(
        v.picklist([
          'REPRICING_RULE_TYPE_UNSPECIFIED',
          'TYPE_STATS_BASED',
          'TYPE_COGS_BASED',
          'TYPE_SALES_VOLUME_BASED',
          'TYPE_COMPETITIVE_PRICE',
        ]),
        v.description('Required. Immutable. The type of the rule.'),
      ),
    }),
  ),
  v.description(
    'Represents a repricing rule. A repricing rule is used by shopping serving to adjust transactable offer prices if conditions are met.',
  ),
)

export type RepricingRule = v.InferOutput<typeof RepricingRuleSchema>

export const ListRepricingRulesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      repricingRules: v.pipe(
        v.array(RepricingRuleSchema),
        v.description('The rules from the specified merchant.'),
      ),
    }),
  ),
  v.description('Response message for the `ListRepricingRules` method.'),
)

export type ListRepricingRulesResponse = v.InferOutput<typeof ListRepricingRulesResponseSchema>

export const ReturnPolicyOnlinePolicySchema = v.pipe(
  v.partial(
    v.object({
      days: v.pipe(
        v.string(),
        v.description(
          'The number of days items can be returned after delivery, where one day is defined to be 24 hours after the delivery timestamp. Required for `numberOfDaysAfterDelivery` returns.',
        ),
      ),
      type: v.pipe(
        v.picklist([
          'TYPE_UNSPECIFIED',
          'NUMBER_OF_DAYS_AFTER_DELIVERY',
          'NO_RETURNS',
          'LIFETIME_RETURNS',
        ]),
        v.description('Policy type.'),
      ),
    }),
  ),
  v.description('The available policies.'),
)

export type ReturnPolicyOnlinePolicy = v.InferOutput<typeof ReturnPolicyOnlinePolicySchema>

export const ReturnPolicyOnlineRestockingFeeSchema = v.pipe(
  v.partial(
    v.object({
      fixedFee: v.pipe(PriceAmountSchema, v.description('Fixed restocking fee.')),
      microPercent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Percent of total price in micros. 15,000,000 means 15% of the total price would be charged.',
        ),
      ),
    }),
  ),
  v.description('The restocking fee. This can either be a fixed fee or a micro percent.'),
)

export type ReturnPolicyOnlineRestockingFee = v.InferOutput<
  typeof ReturnPolicyOnlineRestockingFeeSchema
>

export const ReturnPolicyOnlineReturnShippingFeeSchema = v.pipe(
  v.partial(
    v.object({
      fixedFee: v.pipe(
        PriceAmountSchema,
        v.description(
          'Fixed return shipping fee amount. This value is only applicable when type is FIXED. We will treat the return shipping fee as free if type is FIXED and this value is not set.',
        ),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'FIXED', 'CUSTOMER_PAYING_ACTUAL_FEE']),
        v.description('Type of return shipping fee.'),
      ),
    }),
  ),
  v.description(
    'The return shipping fee. This can either be a fixed fee or a boolean to indicate that the customer pays the actual shipping cost.',
  ),
)

export type ReturnPolicyOnlineReturnShippingFee = v.InferOutput<
  typeof ReturnPolicyOnlineReturnShippingFeeSchema
>

export const ReturnPolicyOnlineReturnReasonCategoryInfoSchema = v.pipe(
  v.partial(
    v.object({
      returnLabelSource: v.pipe(
        v.picklist([
          'RETURN_LABEL_SOURCE_UNSPECIFIED',
          'DOWNLOAD_AND_PRINT',
          'IN_THE_BOX',
          'CUSTOMER_RESPONSIBILITY',
        ]),
        v.description('The corresponding return label source.'),
      ),
      returnReasonCategory: v.pipe(
        v.picklist(['RETURN_REASON_CATEGORY_UNSPECIFIED', 'BUYER_REMORSE', 'ITEM_DEFECT']),
        v.description('The return reason category.'),
      ),
      returnShippingFee: v.pipe(
        ReturnPolicyOnlineReturnShippingFeeSchema,
        v.description(
          "The corresponding return shipping fee. This is only applicable when returnLabelSource is not the customer's responsibility.",
        ),
      ),
    }),
  ),
  v.description('The return reason category info wrapper.'),
)

export type ReturnPolicyOnlineReturnReasonCategoryInfo = v.InferOutput<
  typeof ReturnPolicyOnlineReturnReasonCategoryInfoSchema
>

export const ReturnPolicyOnlineSchema = v.pipe(
  v.partial(
    v.object({
      countries: v.pipe(
        v.array(v.string()),
        v.description(
          'The countries of sale where the return policy is applicable. The values must be a valid 2 letter ISO 3166 code, e.g. "US".',
        ),
      ),
      itemConditions: v.pipe(
        v.array(v.picklist(['ITEM_CONDITION_UNSPECIFIED', 'NEW', 'USED'])),
        v.description(
          'The item conditions that are accepted for returns. This is required to not be empty unless the type of return policy is noReturns.',
        ),
      ),
      label: v.pipe(
        v.string(),
        v.description(
          "The unique user-defined label of the return policy. The same label cannot be used in different return policies for the same country. Policies with the label 'default' will apply to all products, unless a product specifies a return_policy_label attribute.",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the policy as shown in Merchant Center.'),
      ),
      policy: v.pipe(ReturnPolicyOnlinePolicySchema, v.description('The return policy.')),
      restockingFee: v.pipe(
        ReturnPolicyOnlineRestockingFeeSchema,
        v.description(
          'The restocking fee that applies to all return reason categories. This would be treated as a free restocking fee if the value is not set.',
        ),
      ),
      returnMethods: v.pipe(
        v.array(v.picklist(['RETURN_METHOD_UNSPECIFIED', 'BY_MAIL', 'IN_STORE', 'AT_A_KIOSK'])),
        v.description(
          'The return methods of how customers can return an item. This value is required to not be empty unless the type of return policy is noReturns.',
        ),
      ),
      returnPolicyId: v.pipe(
        v.string(),
        v.description('Output only. Return policy ID generated by Google.'),
        v.metadata({ readOnly: true }),
      ),
      returnPolicyUri: v.pipe(
        v.string(),
        v.description(
          'The return policy uri. This can used by Google to do a sanity check for the policy.',
        ),
      ),
      returnReasonCategoryInfo: v.pipe(
        v.array(ReturnPolicyOnlineReturnReasonCategoryInfoSchema),
        v.description(
          'The return reason category information. This required to not be empty unless the type of return policy is noReturns.',
        ),
      ),
    }),
  ),
  v.description(
    'Return policy online object. This is currently used to represent return policies for ads and free listings programs.',
  ),
)

export type ReturnPolicyOnline = v.InferOutput<typeof ReturnPolicyOnlineSchema>

export const ListReturnPolicyOnlineResponseSchema = v.pipe(
  v.partial(
    v.object({
      returnPolicies: v.pipe(
        v.array(ReturnPolicyOnlineSchema),
        v.description('The retrieved return policies.'),
      ),
    }),
  ),
  v.description('Response message for the `ListReturnPolicyOnline` method.'),
)

export type ListReturnPolicyOnlineResponse = v.InferOutput<
  typeof ListReturnPolicyOnlineResponseSchema
>

export const LocalInventorySchema = v.pipe(
  v.partial(
    v.object({
      availability: v.pipe(
        v.string(),
        v.description(
          'Availability of the product. For accepted attribute values, see the local product inventory feed specification.',
        ),
      ),
      customAttributes: v.pipe(
        v.array(CustomAttributeSchema),
        v.description(
          'A list of custom (merchant-provided) attributes. Can also be used to submit any attribute of the feed specification in its generic form, for example, `{ "name": "size type", "value": "regular" }`.',
        ),
      ),
      instoreProductLocation: v.pipe(v.string(), v.description('In-store product location.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#localInventory`"',
        ),
      ),
      pickupMethod: v.pipe(
        v.string(),
        v.description(
          'Supported pickup method for this offer. Unless the value is "not supported", this field must be submitted together with `pickupSla`. For accepted attribute values, see the local product inventory feed specification.',
        ),
      ),
      pickupSla: v.pipe(
        v.string(),
        v.description(
          'Expected date that an order will be ready for pickup relative to the order date. Must be submitted together with `pickupMethod`. For accepted attribute values, see the local product inventory feed specification.',
        ),
      ),
      price: v.pipe(PriceSchema, v.description('Price of the product.')),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('Quantity of the product. Must be nonnegative.'),
      ),
      salePrice: v.pipe(
        PriceSchema,
        v.description(
          'Sale price of the product. Mandatory if `sale_price_effective_date` is defined.',
        ),
      ),
      salePriceEffectiveDate: v.pipe(
        v.string(),
        v.description(
          "A date range represented by a pair of ISO 8601 dates separated by a space, comma, or slash. Both dates may be specified as 'null' if undecided.",
        ),
      ),
      storeCode: v.pipe(
        v.string(),
        v.description('Required. Store code of this local inventory resource.'),
      ),
    }),
  ),
  v.description(
    'Local inventory resource. For accepted attribute values, see the local product inventory feed specification.',
  ),
)

export type LocalInventory = v.InferOutput<typeof LocalInventorySchema>

export const LocalinventoryCustomBatchRequestEntrySchema = v.pipe(
  v.partial(
    v.object({
      batchId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('An entry ID, unique within the batch request.'),
      ),
      localInventory: v.pipe(
        LocalInventorySchema,
        v.description('Local inventory of the product.'),
      ),
      merchantId: v.pipe(v.string(), v.description('The ID of the managing account.')),
      method: v.pipe(
        v.string(),
        v.description('Method of the batch request entry. Acceptable values are: - "`insert`" '),
      ),
      productId: v.pipe(
        v.string(),
        v.description('The ID of the product for which to update local inventory.'),
      ),
    }),
  ),
  v.description('Batch entry encoding a single local inventory update request.'),
)

export type LocalinventoryCustomBatchRequestEntry = v.InferOutput<
  typeof LocalinventoryCustomBatchRequestEntrySchema
>

export const LocalinventoryCustomBatchRequestSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(LocalinventoryCustomBatchRequestEntrySchema),
      v.description('The request entries to be processed in the batch.'),
    ),
  }),
)

export type LocalinventoryCustomBatchRequest = v.InferOutput<
  typeof LocalinventoryCustomBatchRequestSchema
>

export const LocalinventoryCustomBatchResponseEntrySchema = v.pipe(
  v.partial(
    v.object({
      batchId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The ID of the request entry this entry responds to.'),
      ),
      errors: v.pipe(
        ErrorsSchema,
        v.description(
          'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#localinventoryCustomBatchResponseEntry`"',
        ),
      ),
    }),
  ),
  v.description('Batch entry encoding a single local inventory update response.'),
)

export type LocalinventoryCustomBatchResponseEntry = v.InferOutput<
  typeof LocalinventoryCustomBatchResponseEntrySchema
>

export const LocalinventoryCustomBatchResponseSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(LocalinventoryCustomBatchResponseEntrySchema),
      v.description('The result of the execution of the batch requests.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#localinventoryCustomBatchResponse`".',
      ),
    ),
  }),
)

export type LocalinventoryCustomBatchResponse = v.InferOutput<
  typeof LocalinventoryCustomBatchResponseSchema
>

export const LoyaltyPointsSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'Name of loyalty points program. It is recommended to limit the name to 12 full-width characters or 24 Roman characters.',
      ),
    ),
    pointsValue: v.pipe(
      v.string(),
      v.description("The retailer's loyalty points in absolute value."),
    ),
    ratio: v.pipe(
      v.number(),
      v.description(
        'The ratio of a point when converted to currency. Google assumes currency based on Merchant Center settings. If ratio is left out, it defaults to 1.0.',
      ),
    ),
  }),
)

export type LoyaltyPoints = v.InferOutput<typeof LoyaltyPointsSchema>

export const MerchantRejectionReasonSchema = v.partial(
  v.object({
    description: v.pipe(v.string(), v.description('Description of the reason.')),
    reasonCode: v.pipe(v.string(), v.description('Code of the rejection reason.')),
  }),
)

export type MerchantRejectionReason = v.InferOutput<typeof MerchantRejectionReasonSchema>

export const RefundReasonSchema = v.partial(
  v.object({
    description: v.pipe(v.string(), v.description('Description of the reason.')),
    reasonCode: v.pipe(
      v.string(),
      v.description(
        'Code of the refund reason. Acceptable values are: - "`adjustment`" - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`customerSupportRequested`" - "`deliveredLateByCarrier`" - "`deliveredTooLate`" - "`expiredItem`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`feeAdjustment`" - "`invalidCoupon`" - "`lateShipmentCredit`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceAdjustment`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`promoReallocation`" - "`qualityNotAsExpected`" - "`returnRefundAbuse`" - "`shippingCostAdjustment`" - "`shippingPriceError`" - "`taxAdjustment`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
      ),
    ),
  }),
)

export type RefundReason = v.InferOutput<typeof RefundReasonSchema>

export const OrderLineItemProductFeeSchema = v.partial(
  v.object({
    amount: v.pipe(PriceSchema, v.description('Amount of the fee.')),
    name: v.pipe(v.string(), v.description('Name of the fee.')),
  }),
)

export type OrderLineItemProductFee = v.InferOutput<typeof OrderLineItemProductFeeSchema>

export const OrderLineItemProductVariantAttributeSchema = v.partial(
  v.object({
    dimension: v.pipe(v.string(), v.description('The dimension of the variant.')),
    value: v.pipe(v.string(), v.description('The value for the dimension.')),
  }),
)

export type OrderLineItemProductVariantAttribute = v.InferOutput<
  typeof OrderLineItemProductVariantAttributeSchema
>

export const OrderLineItemProductSchema = v.partial(
  v.object({
    brand: v.pipe(v.string(), v.description('Brand of the item.')),
    condition: v.pipe(
      v.string(),
      v.description(
        'Condition or state of the item. Acceptable values are: - "`new`" - "`refurbished`" - "`used`" ',
      ),
    ),
    contentLanguage: v.pipe(
      v.string(),
      v.description('The two-letter ISO 639-1 language code for the item.'),
    ),
    fees: v.pipe(
      v.array(OrderLineItemProductFeeSchema),
      v.description('Associated fees at order creation time.'),
    ),
    gtin: v.pipe(v.string(), v.description('Global Trade Item Number (GTIN) of the item.')),
    id: v.pipe(v.string(), v.description('The REST ID of the product.')),
    imageLink: v.pipe(v.string(), v.description('URL of an image of the item.')),
    itemGroupId: v.pipe(
      v.string(),
      v.description('Shared identifier for all variants of the same product.'),
    ),
    mpn: v.pipe(v.string(), v.description('Manufacturer Part Number (MPN) of the item.')),
    offerId: v.pipe(v.string(), v.description('An identifier of the item.')),
    price: v.pipe(PriceSchema, v.description('Price of the item.')),
    shownImage: v.pipe(
      v.string(),
      v.description('URL to the cached image shown to the user when order was placed.'),
    ),
    targetCountry: v.pipe(
      v.string(),
      v.description('The CLDR territory code of the target country of the product.'),
    ),
    title: v.pipe(v.string(), v.description('The title of the product.')),
    variantAttributes: v.pipe(
      v.array(OrderLineItemProductVariantAttributeSchema),
      v.description(
        'Variant attributes for the item. These are dimensions of the product, such as color, gender, material, pattern, and size. You can find a comprehensive list of variant attributes here.',
      ),
    ),
  }),
)

export type OrderLineItemProduct = v.InferOutput<typeof OrderLineItemProductSchema>

export const MonetaryAmountSchema = v.partial(
  v.object({
    priceAmount: v.pipe(
      PriceSchema,
      v.description(
        'The pre-tax or post-tax price depends on the location of the order. - For countries (for example, "US". where price attribute excludes tax, this field corresponds to the pre-tax value. - For coutries (for example, "France") where price attribute includes tax, this field corresponds to the post-tax value .',
      ),
    ),
    taxAmount: v.pipe(
      PriceSchema,
      v.description(
        'Tax value, present only for countries where price attribute excludes tax (for example, "US". No tax is referenced as 0 value with the corresponding `currency`.',
      ),
    ),
  }),
)

export type MonetaryAmount = v.InferOutput<typeof MonetaryAmountSchema>

export const MerchantOrderReturnItemSchema = v.partial(
  v.object({
    customerReturnReason: v.pipe(
      CustomerReturnReasonSchema,
      v.description('The reason that the customer chooses to return an item.'),
    ),
    itemId: v.pipe(
      v.string(),
      v.description(
        'Product level item ID. If the returned items are of the same product, they will have the same ID.',
      ),
    ),
    merchantRejectionReason: v.pipe(
      MerchantRejectionReasonSchema,
      v.description('The reason that the merchant chose to reject an item return.'),
    ),
    merchantReturnReason: v.pipe(
      RefundReasonSchema,
      v.description('The reason that merchant chooses to accept a return item.'),
    ),
    product: v.pipe(
      OrderLineItemProductSchema,
      v.description('Product data from the time of the order placement.'),
    ),
    refundableAmount: v.pipe(
      MonetaryAmountSchema,
      v.description('Maximum amount that can be refunded for this return item.'),
    ),
    returnItemId: v.pipe(
      v.string(),
      v.description(
        'Unit level ID for the return item. Different units of the same product will have different IDs.',
      ),
    ),
    returnShipmentIds: v.pipe(
      v.array(v.string()),
      v.description('IDs of the return shipments that this return item belongs to.'),
    ),
    shipmentGroupId: v.pipe(
      v.string(),
      v.description(
        'ID of the original shipment group. Provided for shipments with invoice support.',
      ),
    ),
    shipmentUnitId: v.pipe(
      v.string(),
      v.description(
        'ID of the shipment unit assigned by the merchant. Provided for shipments with invoice support.',
      ),
    ),
    state: v.pipe(
      v.string(),
      v.description(
        'State of the item. Acceptable values are: - "`canceled`" - "`new`" - "`received`" - "`refunded`" - "`rejected`" ',
      ),
    ),
  }),
)

export type MerchantOrderReturnItem = v.InferOutput<typeof MerchantOrderReturnItemSchema>

export const ReturnPricingInfoSchema = v.partial(
  v.object({
    chargeReturnShippingFee: v.pipe(
      v.boolean(),
      v.description(
        "Default option for whether merchant should charge the customer for return shipping costs, based on customer selected return reason and merchant's return policy for the items being returned.",
      ),
    ),
    maxReturnShippingFee: v.pipe(
      MonetaryAmountSchema,
      v.description(
        "Maximum return shipping costs that may be charged to the customer depending on merchant's assessment of the return reason and the merchant's return policy for the items being returned.",
      ),
    ),
    refundableItemsTotalAmount: v.pipe(
      MonetaryAmountSchema,
      v.description(
        'Total amount that can be refunded for the items in this return. It represents the total amount received by the merchant for the items, after applying merchant coupons.',
      ),
    ),
    refundableShippingAmount: v.pipe(
      MonetaryAmountSchema,
      v.description('Maximum amount that can be refunded for the original shipping fee.'),
    ),
    totalRefundedAmount: v.pipe(
      MonetaryAmountSchema,
      v.description(
        'Total amount already refunded by the merchant. It includes all types of refunds (items, shipping, etc.) Not provided if no refund has been applied yet.',
      ),
    ),
  }),
)

export type ReturnPricingInfo = v.InferOutput<typeof ReturnPricingInfoSchema>

export const ShipmentTrackingInfoSchema = v.partial(
  v.object({
    carrier: v.pipe(
      v.string(),
      v.description(
        'The shipping carrier that handles the package. Acceptable values are: - "`boxtal`" - "`bpost`" - "`chronopost`" - "`colisPrive`" - "`colissimo`" - "`cxt`" - "`deliv`" - "`dhl`" - "`dpd`" - "`dynamex`" - "`eCourier`" - "`easypost`" - "`efw`" - "`fedex`" - "`fedexSmartpost`" - "`geodis`" - "`gls`" - "`googleCourier`" - "`gsx`" - "`jdLogistics`" - "`laPoste`" - "`lasership`" - "`manual`" - "`mpx`" - "`onTrac`" - "`other`" - "`tnt`" - "`uds`" - "`ups`" - "`usps`" ',
      ),
    ),
    trackingNumber: v.pipe(v.string(), v.description('The tracking number for the package.')),
  }),
)

export type ShipmentTrackingInfo = v.InferOutput<typeof ShipmentTrackingInfoSchema>

export const ReturnShipmentSchema = v.partial(
  v.object({
    creationDate: v.pipe(
      v.string(),
      v.description('The date of creation of the shipment, in ISO 8601 format.'),
    ),
    deliveryDate: v.pipe(
      v.string(),
      v.description('The date of delivery of the shipment, in ISO 8601 format.'),
    ),
    returnMethodType: v.pipe(
      v.string(),
      v.description(
        'Type of the return method. Acceptable values are: - "`byMail`" - "`contactCustomerSupport`" - "`returnless`" - "`inStore`" ',
      ),
    ),
    shipmentId: v.pipe(v.string(), v.description('Shipment ID generated by Google.')),
    shipmentTrackingInfos: v.pipe(
      v.array(ShipmentTrackingInfoSchema),
      v.description(
        'Tracking information of the shipment. One return shipment might be handled by several shipping carriers sequentially.',
      ),
    ),
    shippingDate: v.pipe(
      v.string(),
      v.description('The date of shipping of the shipment, in ISO 8601 format.'),
    ),
    state: v.pipe(
      v.string(),
      v.description(
        'State of the shipment. Acceptable values are: - "`completed`" - "`new`" - "`shipped`" - "`undeliverable`" - "`pending`" ',
      ),
    ),
  }),
)

export type ReturnShipment = v.InferOutput<typeof ReturnShipmentSchema>

export const MerchantOrderReturnSchema = v.pipe(
  v.partial(
    v.object({
      creationDate: v.pipe(
        v.string(),
        v.description('The date of creation of the return, in ISO 8601 format.'),
      ),
      merchantOrderId: v.pipe(v.string(), v.description('Merchant defined order ID.')),
      orderId: v.pipe(v.string(), v.description('Google order ID.')),
      orderReturnId: v.pipe(v.string(), v.description('Order return ID generated by Google.')),
      returnItems: v.pipe(
        v.array(MerchantOrderReturnItemSchema),
        v.description('Items of the return.'),
      ),
      returnPricingInfo: v.pipe(
        ReturnPricingInfoSchema,
        v.description('Information about shipping costs.'),
      ),
      returnShipments: v.pipe(
        v.array(ReturnShipmentSchema),
        v.description('Shipments of the return.'),
      ),
    }),
  ),
  v.description(
    'Order return. Production access (all methods) requires the order manager role. Sandbox access does not.',
  ),
)

export type MerchantOrderReturn = v.InferOutput<typeof MerchantOrderReturnSchema>

export const MetricsSchema = v.pipe(
  v.partial(
    v.object({
      aos: v.pipe(
        v.number(),
        v.description(
          'Average order size - the average number of items in an order. **This metric cannot be segmented by product dimensions and customer_country_code.**',
        ),
      ),
      aovMicros: v.pipe(
        v.number(),
        v.description(
          "Average order value in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) - the average value (total price of items) of all placed orders. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by product dimensions and customer_country_code.**",
        ),
      ),
      clicks: v.pipe(v.string(), v.description('Number of clicks.')),
      conversionRate: v.pipe(
        v.number(),
        v.description(
          'Number of conversions divided by the number of clicks, reported on the impression date. The metric is currently available only for the FREE_PRODUCT_LISTING program.',
        ),
      ),
      conversionValueMicros: v.pipe(
        v.string(),
        v.description(
          "Value of conversions in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) attributed to the product, reported on the conversion date. The metric is currently available only for the FREE_PRODUCT_LISTING program. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response.",
        ),
      ),
      conversions: v.pipe(
        v.number(),
        v.description(
          'Number of conversions attributed to the product, reported on the conversion date. Depending on the attribution model, a conversion might be distributed across multiple clicks, where each click gets its own credit assigned. This metric is a sum of all such credits. The metric is currently available only for the FREE_PRODUCT_LISTING program.',
        ),
      ),
      ctr: v.pipe(
        v.number(),
        v.description(
          "Click-through rate - the number of clicks merchant's products receive (clicks) divided by the number of times the products are shown (impressions).",
        ),
      ),
      daysToShip: v.pipe(
        v.number(),
        v.description(
          'Average number of days between an order being placed and the order being fully shipped, reported on the last shipment date. **This metric cannot be segmented by product dimensions and customer_country_code.**',
        ),
      ),
      impressions: v.pipe(
        v.string(),
        v.description("Number of times merchant's products are shown."),
      ),
      itemDaysToShip: v.pipe(
        v.number(),
        v.description(
          'Average number of days between an item being ordered and the item being **This metric cannot be segmented by customer_country_code.**',
        ),
      ),
      itemFillRate: v.pipe(
        v.number(),
        v.description(
          'Percentage of shipped items in relation to all finalized items (shipped or rejected by the merchant; unshipped items are not taken into account), reported on the order date. Item fill rate is lowered by merchant rejections. **This metric cannot be segmented by customer_country_code.**',
        ),
      ),
      orderedItemSalesMicros: v.pipe(
        v.string(),
        v.description(
          "Total price of ordered items in micros (1 millionth of a standard unit, 1 USD = 1000000 micros). Excludes shipping, taxes (US only), and customer cancellations that happened within 30 minutes of placing the order. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
        ),
      ),
      orderedItems: v.pipe(
        v.string(),
        v.description(
          'Number of ordered items. Excludes customer cancellations that happened within 30 minutes of placing the order. **This metric cannot be segmented by customer_country_code.**',
        ),
      ),
      orders: v.pipe(
        v.string(),
        v.description(
          'Number of placed orders. Excludes customer cancellations that happened within 30 minutes of placing the order. **This metric cannot be segmented by product dimensions and customer_country_code.**',
        ),
      ),
      rejectedItems: v.pipe(
        v.string(),
        v.description(
          'Number of ordered items canceled by the merchant, reported on the order date. **This metric cannot be segmented by customer_country_code.**',
        ),
      ),
      returnRate: v.pipe(
        v.number(),
        v.description(
          "Total price of returned items divided by the total price of shipped items, reported on the order date. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
        ),
      ),
      returnedItems: v.pipe(
        v.string(),
        v.description(
          'Number of ordered items sent back for return, reported on the date when the merchant accepted the return. **This metric cannot be segmented by customer_country_code.**',
        ),
      ),
      returnsMicros: v.pipe(
        v.string(),
        v.description(
          "Total price of ordered items sent back for return in micros (1 millionth of a standard unit, 1 USD = 1000000 micros), reported on the date when the merchant accepted the return. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
        ),
      ),
      shippedItemSalesMicros: v.pipe(
        v.string(),
        v.description(
          "Total price of shipped items in micros (1 millionth of a standard unit, 1 USD = 1000000 micros), reported on the order date. Excludes shipping and taxes (US only). The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
        ),
      ),
      shippedItems: v.pipe(
        v.string(),
        v.description(
          'Number of shipped items, reported on the shipment date. **This metric cannot be segmented by customer_country_code.**',
        ),
      ),
      shippedOrders: v.pipe(
        v.string(),
        v.description(
          'Number of fully shipped orders, reported on the last shipment date. **This metric cannot be segmented by product dimensions and customer_country_code.**',
        ),
      ),
      unshippedItems: v.pipe(
        v.number(),
        v.description(
          'Number of ordered items not shipped up until the end of the queried day. If a multi-day period is specified in the search query, the returned value is the average number of unshipped items over the days in the queried period. **This metric cannot be segmented by customer_country_code.**',
        ),
      ),
      unshippedOrders: v.pipe(
        v.number(),
        v.description(
          'Number of orders not shipped or partially shipped up until the end of the queried day. If a multi-day period is specified in the search query, the returned value is the average number of unshipped orders over the days in the queried period. **This metric cannot be segmented by product dimensions and customer_country_code.**',
        ),
      ),
    }),
  ),
  v.description(
    "Performance metrics. Values are only set for metrics requested explicitly in the request's search query.",
  ),
)

export type Metrics = v.InferOutput<typeof MetricsSchema>

export const MinimumOrderValueTableStoreCodeSetWithMovSchema = v.pipe(
  v.partial(
    v.object({
      storeCodes: v.pipe(
        v.array(v.string()),
        v.description('A list of unique store codes or empty for the catch all.'),
      ),
      value: v.pipe(PriceSchema, v.description('The minimum order value for the given stores.')),
    }),
  ),
  v.description(
    "A list of store code sets sharing the same minimum order value. At least two sets are required and the last one must be empty, which signifies 'MOV for all other stores'. Each store code can only appear once across all the sets. All prices within a service must have the same currency.",
  ),
)

export type MinimumOrderValueTableStoreCodeSetWithMov = v.InferOutput<
  typeof MinimumOrderValueTableStoreCodeSetWithMovSchema
>

export const MinimumOrderValueTableSchema = v.partial(
  v.object({ storeCodeSetWithMovs: v.array(MinimumOrderValueTableStoreCodeSetWithMovSchema) }),
)

export type MinimumOrderValueTable = v.InferOutput<typeof MinimumOrderValueTableSchema>

export const OnboardBuyOnGoogleProgramRequestSchema = v.pipe(
  v.partial(
    v.object({
      customerServiceEmail: v.pipe(v.string(), v.description('The customer service email.')),
    }),
  ),
  v.description('Request message for the OnboardProgram method.'),
)

export type OnboardBuyOnGoogleProgramRequest = v.InferOutput<
  typeof OnboardBuyOnGoogleProgramRequestSchema
>

export const OrderOrderAnnotationSchema = v.partial(
  v.object({
    key: v.pipe(
      v.string(),
      v.description('Key for additional google provided (as key-value pairs) annotation.'),
    ),
    value: v.pipe(
      v.string(),
      v.description('Value for additional google provided (as key-value pairs) annotation.'),
    ),
  }),
)

export type OrderOrderAnnotation = v.InferOutput<typeof OrderOrderAnnotationSchema>

export const OrderAddressSchema = v.partial(
  v.object({
    country: v.pipe(v.string(), v.description('CLDR country code (for example, "US").')),
    fullAddress: v.pipe(
      v.array(v.string()),
      v.description(
        'Strings representing the lines of the printed label for mailing the order, for example: John Smith 1600 Amphitheatre Parkway Mountain View, CA, 94043 United States ',
      ),
    ),
    isPostOfficeBox: v.pipe(
      v.boolean(),
      v.description('Whether the address is a post office box.'),
    ),
    locality: v.pipe(
      v.string(),
      v.description(
        'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
      ),
    ),
    postalCode: v.pipe(v.string(), v.description('Postal Code or ZIP (for example, "94043").')),
    recipientName: v.pipe(v.string(), v.description('Name of the recipient.')),
    region: v.pipe(
      v.string(),
      v.description(
        'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
      ),
    ),
    streetAddress: v.pipe(
      v.array(v.string()),
      v.description('Street-level part of the address. Use `\\n` to add a second line.'),
    ),
  }),
)

export type OrderAddress = v.InferOutput<typeof OrderAddressSchema>

export const OrderCustomerLoyaltyInfoSchema = v.partial(
  v.object({
    loyaltyNumber: v.pipe(v.string(), v.description('The loyalty card/membership number.')),
    name: v.pipe(
      v.string(),
      v.description('Name of card/membership holder, this field will be populated when'),
    ),
  }),
)

export type OrderCustomerLoyaltyInfo = v.InferOutput<typeof OrderCustomerLoyaltyInfoSchema>

export const OrderCustomerMarketingRightsInfoSchema = v.partial(
  v.object({
    explicitMarketingPreference: v.pipe(
      v.string(),
      v.description(
        'Last known customer selection regarding marketing preferences. In certain cases this selection might not be known, so this field would be empty. If a customer selected `granted` in their most recent order, they can be subscribed to marketing emails. Customers who have chosen `denied` must not be subscribed, or must be unsubscribed if already opted-in. Acceptable values are: - "`denied`" - "`granted`" ',
      ),
    ),
    lastUpdatedTimestamp: v.pipe(
      v.string(),
      v.description(
        "Timestamp when last time marketing preference was updated. Could be empty, if user wasn't offered a selection yet.",
      ),
    ),
    marketingEmailAddress: v.pipe(
      v.string(),
      v.description(
        "Email address that can be used for marketing purposes. The field may be empty even if `explicitMarketingPreference` is 'granted'. This happens when retrieving an old order from the customer who deleted their account.",
      ),
    ),
  }),
)

export type OrderCustomerMarketingRightsInfo = v.InferOutput<
  typeof OrderCustomerMarketingRightsInfoSchema
>

export const OrderCustomerSchema = v.partial(
  v.object({
    fullName: v.pipe(v.string(), v.description('Full name of the customer.')),
    invoiceReceivingEmail: v.pipe(
      v.string(),
      v.description(
        'Email address for the merchant to send value-added tax or invoice documentation of the order. Only the last document sent is made available to the customer. For more information, see About automated VAT invoicing for Buy on Google.',
      ),
    ),
    loyaltyInfo: v.pipe(
      OrderCustomerLoyaltyInfoSchema,
      v.description('Loyalty program information.'),
    ),
    marketingRightsInfo: v.pipe(
      OrderCustomerMarketingRightsInfoSchema,
      v.description(
        "Customer's marketing preferences. Contains the marketing opt-in information that is current at the time that the merchant call. User preference selections can change from one order to the next so preferences must be checked with every order.",
      ),
    ),
  }),
)

export type OrderCustomer = v.InferOutput<typeof OrderCustomerSchema>

export const OrderDeliveryDetailsSchema = v.partial(
  v.object({
    address: v.pipe(OrderAddressSchema, v.description('The delivery address')),
    phoneNumber: v.pipe(
      v.string(),
      v.description('The phone number of the person receiving the delivery.'),
    ),
  }),
)

export type OrderDeliveryDetails = v.InferOutput<typeof OrderDeliveryDetailsSchema>

export const OrderLineItemAdjustmentSchema = v.partial(
  v.object({
    priceAdjustment: v.pipe(
      PriceSchema,
      v.description('Adjustment for total price of the line item.'),
    ),
    taxAdjustment: v.pipe(PriceSchema, v.description('Adjustment for total tax of the line item.')),
    type: v.pipe(
      v.string(),
      v.description('Type of this adjustment. Acceptable values are: - "`promotion`" '),
    ),
  }),
)

export type OrderLineItemAdjustment = v.InferOutput<typeof OrderLineItemAdjustmentSchema>

export const OrderMerchantProvidedAnnotationSchema = v.partial(
  v.object({
    key: v.pipe(
      v.string(),
      v.description(
        'Key for additional merchant provided (as key-value pairs) annotation about the line item.',
      ),
    ),
    value: v.pipe(
      v.string(),
      v.description(
        'Value for additional merchant provided (as key-value pairs) annotation about the line item.',
      ),
    ),
  }),
)

export type OrderMerchantProvidedAnnotation = v.InferOutput<
  typeof OrderMerchantProvidedAnnotationSchema
>

export const OrderCancellationSchema = v.partial(
  v.object({
    actor: v.pipe(
      v.string(),
      v.description(
        'The actor that created the cancellation. Acceptable values are: - "`customer`" - "`googleBot`" - "`googleCustomerService`" - "`googlePayments`" - "`googleSabre`" - "`merchant`" ',
      ),
    ),
    creationDate: v.pipe(
      v.string(),
      v.description('Date on which the cancellation has been created, in ISO 8601 format.'),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('The quantity that was canceled.'),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for the cancellation. Orders that are canceled with a noInventory reason will lead to the removal of the product from Buy on Google until you make an update to that product. This won\'t affect your Shopping ads. Acceptable values are: - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`customerCanceled`" - "`customerInitiatedCancel`" - "`customerSupportRequested`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceError`" - "`returnRefundAbuse`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
      ),
    ),
    reasonText: v.pipe(v.string(), v.description('The explanation of the reason.')),
  }),
)

export type OrderCancellation = v.InferOutput<typeof OrderCancellationSchema>

export const OrderLineItemReturnInfoSchema = v.partial(
  v.object({
    daysToReturn: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Required. How many days later the item can be returned.'),
    ),
    isReturnable: v.pipe(v.boolean(), v.description('Required. Whether the item is returnable.')),
    policyUrl: v.pipe(v.string(), v.description('Required. URL of the item return policy.')),
  }),
)

export type OrderLineItemReturnInfo = v.InferOutput<typeof OrderLineItemReturnInfoSchema>

export const OrderReturnSchema = v.partial(
  v.object({
    actor: v.pipe(
      v.string(),
      v.description(
        'The actor that created the refund. Acceptable values are: - "`customer`" - "`googleBot`" - "`googleCustomerService`" - "`googlePayments`" - "`googleSabre`" - "`merchant`" ',
      ),
    ),
    creationDate: v.pipe(
      v.string(),
      v.description('Date on which the item has been created, in ISO 8601 format.'),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Quantity that is returned.'),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
      ),
    ),
    reasonText: v.pipe(v.string(), v.description('The explanation of the reason.')),
  }),
)

export type OrderReturn = v.InferOutput<typeof OrderReturnSchema>

export const OrderLineItemShippingDetailsMethodSchema = v.partial(
  v.object({
    carrier: v.pipe(
      v.string(),
      v.description(
        'The carrier for the shipping. Optional. See `shipments[].carrier` for a list of acceptable values.',
      ),
    ),
    maxDaysInTransit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Required. Maximum transit time.'),
    ),
    methodName: v.pipe(v.string(), v.description('Required. The name of the shipping method.')),
    minDaysInTransit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Required. Minimum transit time.'),
    ),
  }),
)

export type OrderLineItemShippingDetailsMethod = v.InferOutput<
  typeof OrderLineItemShippingDetailsMethodSchema
>

export const OrderLineItemShippingDetailsSchema = v.partial(
  v.object({
    deliverByDate: v.pipe(
      v.string(),
      v.description('Required. The delivery by date, in ISO 8601 format.'),
    ),
    method: v.pipe(
      OrderLineItemShippingDetailsMethodSchema,
      v.description('Required. Details of the shipping method.'),
    ),
    pickupPromiseInMinutes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description(
        'The promised time in minutes in which the order will be ready for pickup. This only applies to buy-online-pickup-in-store same-day order.',
      ),
    ),
    shipByDate: v.pipe(
      v.string(),
      v.description('Required. The ship by date, in ISO 8601 format.'),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'Type of shipment. Indicates whether `deliveryDetails` or `pickupDetails` is applicable for this shipment. Acceptable values are: - "`delivery`" - "`pickup`" ',
      ),
    ),
  }),
)

export type OrderLineItemShippingDetails = v.InferOutput<typeof OrderLineItemShippingDetailsSchema>

export const OrderLineItemSchema = v.partial(
  v.object({
    adjustments: v.pipe(
      v.array(OrderLineItemAdjustmentSchema),
      v.description('Price and tax adjustments applied on the line item.'),
    ),
    annotations: v.pipe(
      v.array(OrderMerchantProvidedAnnotationSchema),
      v.description('Annotations that are attached to the line item.'),
    ),
    cancellations: v.pipe(
      v.array(OrderCancellationSchema),
      v.description('Cancellations of the line item.'),
    ),
    id: v.pipe(v.string(), v.description('The ID of the line item.')),
    price: v.pipe(
      PriceSchema,
      v.description(
        'Total price for the line item. For example, if two items for $10 are purchased, the total price will be $20.',
      ),
    ),
    product: v.pipe(
      OrderLineItemProductSchema,
      v.description(
        'Product data as seen by customer from the time of the order placement. Note that certain attributes values (for example, title or gtin) might be reformatted and no longer match values submitted through product feed.',
      ),
    ),
    quantityCanceled: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Number of items canceled.'),
    ),
    quantityDelivered: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Number of items delivered.'),
    ),
    quantityOrdered: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Number of items ordered.'),
    ),
    quantityPending: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Number of items pending.'),
    ),
    quantityReadyForPickup: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Number of items ready for pickup.'),
    ),
    quantityReturned: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Number of items returned.'),
    ),
    quantityShipped: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Number of items shipped.'),
    ),
    quantityUndeliverable: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Number of items undeliverable.'),
    ),
    returnInfo: v.pipe(
      OrderLineItemReturnInfoSchema,
      v.description('Details of the return policy for the line item.'),
    ),
    returns: v.pipe(v.array(OrderReturnSchema), v.description('Returns of the line item.')),
    shippingDetails: v.pipe(
      OrderLineItemShippingDetailsSchema,
      v.description('Details of the requested shipping for the line item.'),
    ),
    tax: v.pipe(
      PriceSchema,
      v.description(
        'Total tax amount for the line item. For example, if two items are purchased, and each have a cost tax of $2, the total tax amount will be $4.',
      ),
    ),
  }),
)

export type OrderLineItem = v.InferOutput<typeof OrderLineItemSchema>

export const OrderPickupDetailsCollectorSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the person picking up the shipment.')),
    phoneNumber: v.pipe(
      v.string(),
      v.description('Phone number of the person picking up the shipment.'),
    ),
  }),
)

export type OrderPickupDetailsCollector = v.InferOutput<typeof OrderPickupDetailsCollectorSchema>

export const OrderPickupDetailsSchema = v.partial(
  v.object({
    address: v.pipe(
      OrderAddressSchema,
      v.description(
        'Address of the pickup location where the shipment should be sent. Note that `recipientName` in the address is the name of the business at the pickup location.',
      ),
    ),
    collectors: v.pipe(
      v.array(OrderPickupDetailsCollectorSchema),
      v.description('Collectors authorized to pick up shipment from the pickup location.'),
    ),
    locationId: v.pipe(v.string(), v.description('ID of the pickup location.')),
    pickupType: v.pipe(
      v.string(),
      v.description(
        'The pickup type of this order. Acceptable values are: - "`merchantStore`" - "`merchantStoreCurbside`" - "`merchantStoreLocker`" - "`thirdPartyPickupPoint`" - "`thirdPartyLocker`" ',
      ),
    ),
  }),
)

export type OrderPickupDetails = v.InferOutput<typeof OrderPickupDetailsSchema>

export const OrderPromotionItemSchema = v.partial(
  v.object({
    lineItemId: v.pipe(
      v.string(),
      v.description('The line item ID of a product. Do not provide for `orders.createtestorder`.'),
    ),
    offerId: v.pipe(
      v.string(),
      v.description('Required. Offer ID of a product. Only for `orders.createtestorder`.'),
    ),
    productId: v.pipe(v.string(), v.description('`orders.createtestorder`.')),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The quantity of the associated product. Do not provide for `orders.createtestorder`.',
      ),
    ),
  }),
)

export type OrderPromotionItem = v.InferOutput<typeof OrderPromotionItemSchema>

export const OrderPromotionSchema = v.partial(
  v.object({
    applicableItems: v.pipe(
      v.array(OrderPromotionItemSchema),
      v.description(
        'Items that this promotion may be applied to. If empty, there are no restrictions on applicable items and quantity. This field will also be empty for shipping promotions because shipping is not tied to any specific item.',
      ),
    ),
    appliedItems: v.pipe(
      v.array(OrderPromotionItemSchema),
      v.description(
        'Items that this promotion have been applied to. Do not provide for `orders.createtestorder`. This field will be empty for shipping promotions because shipping is not tied to any specific item.',
      ),
    ),
    endTime: v.pipe(
      v.string(),
      v.description(
        'Promotion end time in ISO 8601 format. Date, time, and offset required, for example, "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z".',
      ),
    ),
    funder: v.pipe(
      v.string(),
      v.description(
        'Required. The party funding the promotion. Only `merchant` is supported for `orders.createtestorder`. Acceptable values are: - "`google`" - "`merchant`" ',
      ),
    ),
    merchantPromotionId: v.pipe(
      v.string(),
      v.description(
        "Required. This field is used to identify promotions within merchants' own systems.",
      ),
    ),
    priceValue: v.pipe(
      PriceSchema,
      v.description(
        'Estimated discount applied to price. Amount is pre-tax or post-tax depending on location of order.',
      ),
    ),
    shortTitle: v.pipe(
      v.string(),
      v.description(
        'A short title of the promotion to be shown on the checkout page. Do not provide for `orders.createtestorder`.',
      ),
    ),
    startTime: v.pipe(
      v.string(),
      v.description(
        'Promotion start time in ISO 8601 format. Date, time, and offset required, for example, "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z".',
      ),
    ),
    subtype: v.pipe(
      v.string(),
      v.description(
        'Required. The category of the promotion. Only `moneyOff` is supported for `orders.createtestorder`. Acceptable values are: - "`buyMGetMoneyOff`" - "`buyMGetNMoneyOff`" - "`buyMGetNPercentOff`" - "`buyMGetPercentOff`" - "`freeGift`" - "`freeGiftWithItemId`" - "`freeGiftWithValue`" - "`freeShippingOvernight`" - "`freeShippingStandard`" - "`freeShippingTwoDay`" - "`moneyOff`" - "`percentOff`" - "`rewardPoints`" - "`salePrice`" ',
      ),
    ),
    taxValue: v.pipe(
      PriceSchema,
      v.description(
        'Estimated discount applied to tax (if allowed by law). Do not provide for `orders.createtestorder`.',
      ),
    ),
    title: v.pipe(v.string(), v.description('Required. The title of the promotion.')),
    type: v.pipe(
      v.string(),
      v.description(
        'Required. The scope of the promotion. Only `product` is supported for `orders.createtestorder`. Acceptable values are: - "`product`" - "`shipping`" ',
      ),
    ),
  }),
)

export type OrderPromotion = v.InferOutput<typeof OrderPromotionSchema>

export const OrderRefundSchema = v.partial(
  v.object({
    actor: v.pipe(
      v.string(),
      v.description(
        'The actor that created the refund. Acceptable values are: - "`customer`" - "`googleBot`" - "`googleCustomerService`" - "`googlePayments`" - "`googleSabre`" - "`merchant`" ',
      ),
    ),
    amount: v.pipe(PriceSchema, v.description('The amount that is refunded.')),
    creationDate: v.pipe(
      v.string(),
      v.description('Date on which the item has been created, in ISO 8601 format.'),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for the refund. Acceptable values are: - "`adjustment`" - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`customerSupportRequested`" - "`deliveredLateByCarrier`" - "`deliveredTooLate`" - "`expiredItem`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`feeAdjustment`" - "`invalidCoupon`" - "`lateShipmentCredit`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceAdjustment`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`promoReallocation`" - "`qualityNotAsExpected`" - "`returnRefundAbuse`" - "`shippingCostAdjustment`" - "`shippingPriceError`" - "`taxAdjustment`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
      ),
    ),
    reasonText: v.pipe(v.string(), v.description('The explanation of the reason.')),
  }),
)

export type OrderRefund = v.InferOutput<typeof OrderRefundSchema>

export const OrderShipmentLineItemShipmentSchema = v.partial(
  v.object({
    lineItemId: v.pipe(
      v.string(),
      v.description(
        'The ID of the line item that is shipped. This value is assigned by Google when an order is created. Either lineItemId or productId is required.',
      ),
    ),
    productId: v.pipe(
      v.string(),
      v.description(
        'The ID of the product to ship. This is the REST ID used in the products service. Either lineItemId or productId is required.',
      ),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('The quantity that is shipped.'),
    ),
  }),
)

export type OrderShipmentLineItemShipment = v.InferOutput<
  typeof OrderShipmentLineItemShipmentSchema
>

export const OrderShipmentScheduledDeliveryDetailsSchema = v.partial(
  v.object({
    carrierPhoneNumber: v.pipe(
      v.string(),
      v.description(
        'The phone number of the carrier fulfilling the delivery. The phone number is formatted as the international notation in ITU-T Recommendation E.123 (for example, "+41 44 668 1800").',
      ),
    ),
    scheduledDate: v.pipe(
      v.string(),
      v.description('The date a shipment is scheduled for delivery, in ISO 8601 format.'),
    ),
  }),
)

export type OrderShipmentScheduledDeliveryDetails = v.InferOutput<
  typeof OrderShipmentScheduledDeliveryDetailsSchema
>

export const OrderShipmentSchema = v.partial(
  v.object({
    carrier: v.pipe(
      v.string(),
      v.description(
        'The carrier handling the shipment. For supported carriers, Google includes the carrier name and tracking URL in emails to customers. For select supported carriers, Google also automatically updates the shipment status based on the provided shipment ID. *Note:* You can also use unsupported carriers, but emails to customers won\'t include the carrier name or tracking URL, and there will be no automatic order status updates. Supported carriers for "US" are: - "`ups`" (United Parcel Service) *automatic status updates* - "`usps`" (United States Postal Service) *automatic status updates* - "`fedex`" (FedEx) *automatic status updates * - "`dhl`" (DHL eCommerce) *automatic status updates* (US only) - "`ontrac`" (OnTrac) *automatic status updates * - "`dhl express`" (DHL Express) - "`deliv`" (Deliv) - "`dynamex`" (TForce) - "`lasership`" (LaserShip) - "`mpx`" (Military Parcel Xpress) - "`uds`" (United Delivery Service) - "`efw`" (Estes Forwarding Worldwide) - "`jd logistics`" (JD Logistics) - "`yunexpress`" (YunExpress) - "`china post`" (China Post) - "`china ems`" (China Post Express Mail Service) - "`singapore post`" (Singapore Post) - "`pos malaysia`" (Pos Malaysia) - "`postnl`" (PostNL) - "`ptt`" (PTT Turkish Post) - "`eub`" (ePacket) - "`chukou1`" (Chukou1 Logistics) - "`bestex`" (Best Express) - "`canada post`" (Canada Post) - "`purolator`" (Purolator) - "`canpar`" (Canpar) - "`india post`" (India Post) - "`blue dart`" (Blue Dart) - "`delhivery`" (Delhivery) - "`dtdc`" (DTDC) - "`tpc india`" (TPC India) - "`lso`" (Lone Star Overnight) - "`tww`" (Team Worldwide) - "`deliver-it`" (Deliver-IT) - "`cdl last mile`" (CDL Last Mile) Supported carriers for FR are: - "`la poste`" (La Poste) *automatic status updates * - "`colissimo`" (Colissimo by La Poste) *automatic status updates* - "`ups`" (United Parcel Service) *automatic status updates * - "`chronopost`" (Chronopost by La Poste) - "`gls`" (General Logistics Systems France) - "`dpd`" (DPD Group by GeoPost) - "`bpost`" (Belgian Post Group) - "`colis prive`" (Colis Privé) - "`boxtal`" (Boxtal) - "`geodis`" (GEODIS) - "`tnt`" (TNT) - "`db schenker`" (DB Schenker) - "`aramex`" (Aramex) ',
      ),
    ),
    creationDate: v.pipe(
      v.string(),
      v.description('Date on which the shipment has been created, in ISO 8601 format.'),
    ),
    deliveryDate: v.pipe(
      v.string(),
      v.description(
        'Date on which the shipment has been delivered, in ISO 8601 format. Present only if `status` is `delivered`',
      ),
    ),
    id: v.pipe(v.string(), v.description('The ID of the shipment.')),
    lineItems: v.pipe(
      v.array(OrderShipmentLineItemShipmentSchema),
      v.description('The line items that are shipped.'),
    ),
    scheduledDeliveryDetails: v.pipe(
      OrderShipmentScheduledDeliveryDetailsSchema,
      v.description('Delivery details of the shipment if scheduling is needed.'),
    ),
    shipmentGroupId: v.pipe(
      v.string(),
      v.description('The shipment group ID of the shipment. This is set in shiplineitems request.'),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the shipment. Acceptable values are: - "`delivered`" - "`readyForPickup`" - "`shipped`" - "`undeliverable`" ',
      ),
    ),
    trackingId: v.pipe(v.string(), v.description('The tracking ID for the shipment.')),
  }),
)

export type OrderShipment = v.InferOutput<typeof OrderShipmentSchema>

export const OrderSchema = v.pipe(
  v.partial(
    v.object({
      acknowledged: v.pipe(v.boolean(), v.description('Whether the order was acknowledged.')),
      annotations: v.pipe(
        v.array(OrderOrderAnnotationSchema),
        v.description('List of key-value pairs that are attached to a given order.'),
      ),
      billingAddress: v.pipe(OrderAddressSchema, v.description('The billing address.')),
      customer: v.pipe(
        OrderCustomerSchema,
        v.description('The details of the customer who placed the order.'),
      ),
      deliveryDetails: v.pipe(
        OrderDeliveryDetailsSchema,
        v.description('Delivery details for shipments of type `delivery`.'),
      ),
      id: v.pipe(v.string(), v.description('The REST ID of the order. Globally unique.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#order`"',
        ),
      ),
      lineItems: v.pipe(
        v.array(OrderLineItemSchema),
        v.description('Line items that are ordered.'),
      ),
      merchantId: v.string(),
      merchantOrderId: v.pipe(v.string(), v.description('Merchant-provided ID of the order.')),
      netPriceAmount: v.pipe(
        PriceSchema,
        v.description(
          'The net amount for the order (price part). For example, if an order was originally for $100 and a refund was issued for $20, the net amount will be $80.',
        ),
      ),
      netTaxAmount: v.pipe(
        PriceSchema,
        v.description(
          'The net amount for the order (tax part). Note that in certain cases due to taxable base adjustment `netTaxAmount` might not match to a sum of tax field across all lineItems and refunds.',
        ),
      ),
      paymentStatus: v.pipe(
        v.string(),
        v.description(
          'The status of the payment. Acceptable values are: - "`paymentCaptured`" - "`paymentRejected`" - "`paymentSecured`" - "`pendingAuthorization`" ',
        ),
      ),
      pickupDetails: v.pipe(
        OrderPickupDetailsSchema,
        v.description('Pickup details for shipments of type `pickup`.'),
      ),
      placedDate: v.pipe(
        v.string(),
        v.description('The date when the order was placed, in ISO 8601 format.'),
      ),
      promotions: v.pipe(
        v.array(OrderPromotionSchema),
        v.description(
          'Promotions associated with the order. To determine which promotions apply to which products, check the `Promotions[].appliedItems[].lineItemId` field against the `LineItems[].id` field for each promotion. If a promotion is applied to more than 1 offerId, divide the discount value by the number of affected offers to determine how much discount to apply to each offerId. Examples: 1. To calculate price paid by the customer for a single line item including the discount: For each promotion, subtract the `LineItems[].adjustments[].priceAdjustment.value` amount from the `LineItems[].Price.value`. 2. To calculate price paid by the customer for a single line item including the discount in case of multiple quantity: For each promotion, divide the `LineItems[].adjustments[].priceAdjustment.value` by the quantity of products then subtract the resulting value from the `LineItems[].Product.Price.value` for each quantity item. Only 1 promotion can be applied to an offerId in a given order. To refund an item which had a promotion applied to it, make sure to refund the amount after first subtracting the promotion discount from the item price. More details about the program are here.',
        ),
      ),
      refunds: v.pipe(v.array(OrderRefundSchema), v.description('Refunds for the order.')),
      shipments: v.pipe(v.array(OrderShipmentSchema), v.description('Shipments of the order.')),
      shippingCost: v.pipe(PriceSchema, v.description('The total cost of shipping for all items.')),
      shippingCostTax: v.pipe(PriceSchema, v.description('The tax for the total shipping cost.')),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the order. Acceptable values are: - "`canceled`" - "`delivered`" - "`inProgress`" - "`partiallyDelivered`" - "`partiallyReturned`" - "`partiallyShipped`" - "`pendingShipment`" - "`returned`" - "`shipped`" ',
        ),
      ),
      taxCollector: v.pipe(
        v.string(),
        v.description(
          'The party responsible for collecting and remitting taxes. Acceptable values are: - "`marketplaceFacilitator`" - "`merchant`" ',
        ),
      ),
    }),
  ),
  v.description(
    'Order. Production access (all methods) requires the order manager role. Sandbox access does not.',
  ),
)

export type Order = v.InferOutput<typeof OrderSchema>

export const OrderReportDisbursementSchema = v.pipe(
  v.partial(
    v.object({
      disbursementAmount: v.pipe(PriceSchema, v.description('The disbursement amount.')),
      disbursementCreationDate: v.pipe(
        v.string(),
        v.description('The disbursement date, in ISO 8601 format.'),
      ),
      disbursementDate: v.pipe(
        v.string(),
        v.description('The date the disbursement was initiated, in ISO 8601 format.'),
      ),
      disbursementId: v.pipe(v.string(), v.description('The ID of the disbursement.')),
      merchantId: v.pipe(v.string(), v.description('The ID of the managing account.')),
    }),
  ),
  v.description('Order disbursement. All methods require the payment analyst role.'),
)

export type OrderReportDisbursement = v.InferOutput<typeof OrderReportDisbursementSchema>

export const ProductAmountSchema = v.partial(
  v.object({
    priceAmount: v.pipe(
      PriceSchema,
      v.description('The pre-tax or post-tax price depending on the location of the order.'),
    ),
    remittedTaxAmount: v.pipe(PriceSchema, v.description('Remitted tax value.')),
    taxAmount: v.pipe(PriceSchema, v.description('Tax value.')),
  }),
)

export type ProductAmount = v.InferOutput<typeof ProductAmountSchema>

export const OrderReportTransactionSchema = v.partial(
  v.object({
    disbursementAmount: v.pipe(PriceSchema, v.description('The disbursement amount.')),
    disbursementCreationDate: v.pipe(
      v.string(),
      v.description('The date the disbursement was created, in ISO 8601 format.'),
    ),
    disbursementDate: v.pipe(
      v.string(),
      v.description('The date the disbursement was initiated, in ISO 8601 format.'),
    ),
    disbursementId: v.pipe(v.string(), v.description('The ID of the disbursement.')),
    merchantId: v.pipe(v.string(), v.description('The ID of the managing account.')),
    merchantOrderId: v.pipe(v.string(), v.description('Merchant-provided ID of the order.')),
    orderId: v.pipe(v.string(), v.description('The ID of the order.')),
    productAmount: v.pipe(ProductAmountSchema, v.description('Total amount for the items.')),
    transactionDate: v.pipe(
      v.string(),
      v.description('The date of the transaction, in ISO 8601 format.'),
    ),
  }),
)

export type OrderReportTransaction = v.InferOutput<typeof OrderReportTransactionSchema>

export const OrderTrackingSignalLineItemDetailsSchema = v.pipe(
  v.partial(
    v.object({
      brand: v.pipe(v.string(), v.description('Brand of the product.')),
      gtin: v.pipe(v.string(), v.description('The Global Trade Item Number.')),
      lineItemId: v.pipe(v.string(), v.description('Required. The ID for this line item.')),
      mpn: v.pipe(v.string(), v.description('The manufacturer part number.')),
      productDescription: v.pipe(
        v.string(),
        v.description(
          'Plain text description of this product (deprecated: Please use product_title instead).',
        ),
      ),
      productId: v.pipe(
        v.string(),
        v.description(
          'Required. The Content API REST ID of the product, in the form channel:contentLanguage:targetCountry:offerId.',
        ),
      ),
      productTitle: v.pipe(v.string(), v.description('Plain text title of this product.')),
      quantity: v.pipe(v.string(), v.description('The quantity of the line item in the order.')),
      sku: v.pipe(v.string(), v.description('Merchant SKU for this item (deprecated).')),
      upc: v.pipe(
        v.string(),
        v.description(
          'Universal product code for this item (deprecated: Please use GTIN instead).',
        ),
      ),
    }),
  ),
  v.description('The line items of the order.'),
)

export type OrderTrackingSignalLineItemDetails = v.InferOutput<
  typeof OrderTrackingSignalLineItemDetailsSchema
>

export const OrderTrackingSignalShipmentLineItemMappingSchema = v.pipe(
  v.partial(
    v.object({
      lineItemId: v.pipe(v.string(), v.description('Required. The line item ID.')),
      quantity: v.pipe(v.string(), v.description('The line item quantity in the shipment.')),
      shipmentId: v.pipe(
        v.string(),
        v.description(
          'Required. The shipment ID. This field will be hashed in returned OrderTrackingSignal creation response.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents how many items are in the shipment for the given shipment_id and line_item_id.',
  ),
)

export type OrderTrackingSignalShipmentLineItemMapping = v.InferOutput<
  typeof OrderTrackingSignalShipmentLineItemMappingSchema
>

export const OrderTrackingSignalShippingInfoSchema = v.pipe(
  v.partial(
    v.object({
      actualDeliveryTime: v.pipe(
        DateTimeSchema,
        v.description(
          'The time when the shipment was actually delivered. Include the year and timezone string, if available. This field is required, if one of the following fields is absent: tracking_id or carrier_name.',
        ),
      ),
      carrierName: v.pipe(
        v.string(),
        v.description(
          'The name of the shipping carrier for the delivery. This field is required if one of the following fields is absent: earliest_delivery_promise_time, latest_delivery_promise_time, and actual_delivery_time.',
        ),
      ),
      carrierServiceName: v.pipe(
        v.string(),
        v.description('The service type for fulfillment, e.g., GROUND, FIRST_CLASS, etc.'),
      ),
      earliestDeliveryPromiseTime: v.pipe(
        DateTimeSchema,
        v.description(
          'The earliest delivery promised time. Include the year and timezone string, if available. This field is required, if one of the following fields is absent: tracking_id or carrier_name.',
        ),
      ),
      latestDeliveryPromiseTime: v.pipe(
        DateTimeSchema,
        v.description(
          'The latest delivery promised time. Include the year and timezone string, if available. This field is required, if one of the following fields is absent: tracking_id or carrier_name.',
        ),
      ),
      originPostalCode: v.pipe(
        v.string(),
        v.description(
          'The origin postal code, as a continuous string without spaces or dashes, e.g. "95016". This field will be anonymized in returned OrderTrackingSignal creation response.',
        ),
      ),
      originRegionCode: v.pipe(
        v.string(),
        v.description(
          'The [CLDR territory code] (http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) for the shipping origin.',
        ),
      ),
      shipmentId: v.pipe(
        v.string(),
        v.description(
          'Required. The shipment ID. This field will be hashed in returned OrderTrackingSignal creation response.',
        ),
      ),
      shippedTime: v.pipe(
        DateTimeSchema,
        v.description(
          'The time when the shipment was shipped. Include the year and timezone string, if available.',
        ),
      ),
      shippingStatus: v.pipe(
        v.picklist(['SHIPPING_STATE_UNSPECIFIED', 'SHIPPED', 'DELIVERED']),
        v.description('The status of the shipment.'),
      ),
      trackingId: v.pipe(
        v.string(),
        v.description(
          'The tracking ID of the shipment. This field is required if one of the following fields is absent: earliest_delivery_promise_time, latest_delivery_promise_time, and actual_delivery_time.',
        ),
      ),
    }),
  ),
  v.description('The shipping information for the order.'),
)

export type OrderTrackingSignalShippingInfo = v.InferOutput<
  typeof OrderTrackingSignalShippingInfoSchema
>

export const OrderTrackingSignalSchema = v.pipe(
  v.partial(
    v.object({
      customerShippingFee: v.pipe(
        PriceAmountSchema,
        v.description(
          'The shipping fee of the order; this value should be set to zero in the case of free shipping.',
        ),
      ),
      deliveryPostalCode: v.pipe(
        v.string(),
        v.description(
          'Required. The delivery postal code, as a continuous string without spaces or dashes, e.g. "95016". This field will be anonymized in returned OrderTrackingSignal creation response.',
        ),
      ),
      deliveryRegionCode: v.pipe(
        v.string(),
        v.description(
          'Required. The [CLDR territory code] (http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) for the shipping destination.',
        ),
      ),
      lineItems: v.pipe(
        v.array(OrderTrackingSignalLineItemDetailsSchema),
        v.description('Information about line items in the order.'),
      ),
      merchantId: v.pipe(
        v.string(),
        v.description(
          "The Google merchant ID of this order tracking signal. This value is optional. If left unset, the caller's merchant ID is used. You must request access in order to provide data on behalf of another merchant. For more information, see [Submitting Order Tracking Signals](/shopping-content/guides/order-tracking-signals).",
        ),
      ),
      orderCreatedTime: v.pipe(
        DateTimeSchema,
        v.description(
          'Required. The time when the order was created on the merchant side. Include the year and timezone string, if available.',
        ),
      ),
      orderId: v.pipe(
        v.string(),
        v.description(
          'Required. The ID of the order on the merchant side. This field will be hashed in returned OrderTrackingSignal creation response.',
        ),
      ),
      orderTrackingSignalId: v.pipe(
        v.string(),
        v.description('Output only. The ID that uniquely identifies this order tracking signal.'),
        v.metadata({ readOnly: true }),
      ),
      shipmentLineItemMapping: v.pipe(
        v.array(OrderTrackingSignalShipmentLineItemMappingSchema),
        v.description('The mapping of the line items to the shipment information.'),
      ),
      shippingInfo: v.pipe(
        v.array(OrderTrackingSignalShippingInfoSchema),
        v.description('The shipping information for the order.'),
      ),
    }),
  ),
  v.description('Represents a merchant trade from which signals are extracted, e.g. shipping.'),
)

export type OrderTrackingSignal = v.InferOutput<typeof OrderTrackingSignalSchema>

export const UnitInvoiceAdditionalChargeSchema = v.partial(
  v.object({
    additionalChargeAmount: v.pipe(
      AmountSchema,
      v.description(
        '[required] Amount of the additional charge per unit. *Note:* Invoicing works on a per unit bases. The `additionalChargeAmount` is the amount charged per unit, and will be multiplied by the number of entries in `shipmentUnitID`.',
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        '[required] Type of the additional charge. Acceptable values are: - "`shipping`" ',
      ),
    ),
  }),
)

export type UnitInvoiceAdditionalCharge = v.InferOutput<typeof UnitInvoiceAdditionalChargeSchema>

export const UnitInvoiceTaxLineSchema = v.partial(
  v.object({
    taxAmount: v.pipe(PriceSchema, v.description('[required] Tax amount for the tax type.')),
    taxName: v.pipe(
      v.string(),
      v.description(
        'Optional name of the tax type. This should only be provided if `taxType` is `otherFeeTax`.',
      ),
    ),
    taxType: v.pipe(
      v.string(),
      v.description(
        '[required] Type of the tax. Acceptable values are: - "`otherFee`" - "`otherFeeTax`" - "`sales`" ',
      ),
    ),
  }),
)

export type UnitInvoiceTaxLine = v.InferOutput<typeof UnitInvoiceTaxLineSchema>

export const UnitInvoiceSchema = v.partial(
  v.object({
    additionalCharges: v.pipe(
      v.array(UnitInvoiceAdditionalChargeSchema),
      v.description('Additional charges for a unit, for example, shipping costs.'),
    ),
    unitPrice: v.pipe(
      PriceSchema,
      v.description(
        '[required] Pre-tax or post-tax price of one unit depending on the locality of the order. *Note:* Invoicing works on a per unit basis. The `unitPrice` is the price of a single unit, and will be multiplied by the number of entries in `shipmentUnitId`.',
      ),
    ),
    unitPriceTaxes: v.pipe(
      v.array(UnitInvoiceTaxLineSchema),
      v.description('Tax amounts to apply to the unit price.'),
    ),
  }),
)

export type UnitInvoice = v.InferOutput<typeof UnitInvoiceSchema>

export const ShipmentInvoiceLineItemInvoiceSchema = v.partial(
  v.object({
    lineItemId: v.pipe(
      v.string(),
      v.description('ID of the line item. Either lineItemId or productId must be set.'),
    ),
    productId: v.pipe(
      v.string(),
      v.description(
        'ID of the product. This is the REST ID used in the products service. Either lineItemId or productId must be set.',
      ),
    ),
    shipmentUnitIds: v.pipe(
      v.array(v.string()),
      v.description(
        '[required] The shipment unit ID is assigned by the merchant and defines individual quantities within a line item. The same ID can be assigned to units that are the same while units that differ must be assigned a different ID (for example: free or promotional units).',
      ),
    ),
    unitInvoice: v.pipe(
      UnitInvoiceSchema,
      v.description('[required] Invoice details for a single unit.'),
    ),
  }),
)

export type ShipmentInvoiceLineItemInvoice = v.InferOutput<
  typeof ShipmentInvoiceLineItemInvoiceSchema
>

export const OrderinvoicesCreateChargeInvoiceRequestSchema = v.partial(
  v.object({
    invoiceId: v.pipe(v.string(), v.description('[required] The ID of the invoice.')),
    invoiceSummary: v.pipe(InvoiceSummarySchema, v.description('[required] Invoice summary.')),
    lineItemInvoices: v.pipe(
      v.array(ShipmentInvoiceLineItemInvoiceSchema),
      v.description('[required] Invoice details per line item.'),
    ),
    operationId: v.pipe(
      v.string(),
      v.description(
        '[required] The ID of the operation, unique across all operations for a given order.',
      ),
    ),
    shipmentGroupId: v.pipe(
      v.string(),
      v.description(
        '[required] ID of the shipment group. It is assigned by the merchant in the `shipLineItems` method and is used to group multiple line items that have the same kind of shipping charges.',
      ),
    ),
  }),
)

export type OrderinvoicesCreateChargeInvoiceRequest = v.InferOutput<
  typeof OrderinvoicesCreateChargeInvoiceRequestSchema
>

export const OrderinvoicesCreateChargeInvoiceResponseSchema = v.partial(
  v.object({
    executionStatus: v.pipe(
      v.string(),
      v.description(
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderinvoicesCreateChargeInvoiceResponse`".',
      ),
    ),
  }),
)

export type OrderinvoicesCreateChargeInvoiceResponse = v.InferOutput<
  typeof OrderinvoicesCreateChargeInvoiceResponseSchema
>

export const OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema = v.partial(
  v.object({
    description: v.pipe(v.string(), v.description('Optional description of the refund reason.')),
    reason: v.pipe(
      v.string(),
      v.description(
        '[required] Reason for the refund. Acceptable values are: - "`adjustment`" - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`customerSupportRequested`" - "`deliveredLateByCarrier`" - "`deliveredTooLate`" - "`expiredItem`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`feeAdjustment`" - "`invalidCoupon`" - "`lateShipmentCredit`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceAdjustment`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`promoReallocation`" - "`qualityNotAsExpected`" - "`returnRefundAbuse`" - "`shippingCostAdjustment`" - "`shippingPriceError`" - "`taxAdjustment`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
      ),
    ),
  }),
)

export type OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOption = v.InferOutput<
  typeof OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema
>

export const OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema = v.partial(
  v.object({
    description: v.pipe(v.string(), v.description('Optional description of the return reason.')),
    reason: v.pipe(
      v.string(),
      v.description(
        '[required] Reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
      ),
    ),
  }),
)

export type OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOption = v.InferOutput<
  typeof OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema
>

export const ShipmentInvoiceSchema = v.partial(
  v.object({
    invoiceSummary: v.pipe(InvoiceSummarySchema, v.description('[required] Invoice summary.')),
    lineItemInvoices: v.pipe(
      v.array(ShipmentInvoiceLineItemInvoiceSchema),
      v.description('[required] Invoice details per line item.'),
    ),
    shipmentGroupId: v.pipe(
      v.string(),
      v.description(
        '[required] ID of the shipment group. It is assigned by the merchant in the `shipLineItems` method and is used to group multiple line items that have the same kind of shipping charges.',
      ),
    ),
  }),
)

export type ShipmentInvoice = v.InferOutput<typeof ShipmentInvoiceSchema>

export const OrderinvoicesCreateRefundInvoiceRequestSchema = v.partial(
  v.object({
    invoiceId: v.pipe(v.string(), v.description('[required] The ID of the invoice.')),
    operationId: v.pipe(
      v.string(),
      v.description(
        '[required] The ID of the operation, unique across all operations for a given order.',
      ),
    ),
    refundOnlyOption: v.pipe(
      OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema,
      v.description(
        'Option to create a refund-only invoice. Exactly one of `refundOnlyOption` or `returnOption` must be provided.',
      ),
    ),
    returnOption: v.pipe(
      OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema,
      v.description(
        'Option to create an invoice for a refund and mark all items within the invoice as returned. Exactly one of `refundOnlyOption` or `returnOption` must be provided.',
      ),
    ),
    shipmentInvoices: v.pipe(
      v.array(ShipmentInvoiceSchema),
      v.description('Invoice details for different shipment groups.'),
    ),
  }),
)

export type OrderinvoicesCreateRefundInvoiceRequest = v.InferOutput<
  typeof OrderinvoicesCreateRefundInvoiceRequestSchema
>

export const OrderinvoicesCreateRefundInvoiceResponseSchema = v.partial(
  v.object({
    executionStatus: v.pipe(
      v.string(),
      v.description(
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderinvoicesCreateRefundInvoiceResponse`".',
      ),
    ),
  }),
)

export type OrderinvoicesCreateRefundInvoiceResponse = v.InferOutput<
  typeof OrderinvoicesCreateRefundInvoiceResponseSchema
>

export const OrderreportsListDisbursementsResponseSchema = v.partial(
  v.object({
    disbursements: v.pipe(
      v.array(OrderReportDisbursementSchema),
      v.description('The list of disbursements.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreportsListDisbursementsResponse`".',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description('The token for the retrieval of the next page of disbursements.'),
    ),
  }),
)

export type OrderreportsListDisbursementsResponse = v.InferOutput<
  typeof OrderreportsListDisbursementsResponseSchema
>

export const OrderreportsListTransactionsResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreportsListTransactionsResponse`".',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description('The token for the retrieval of the next page of transactions.'),
    ),
    transactions: v.pipe(
      v.array(OrderReportTransactionSchema),
      v.description('The list of transactions.'),
    ),
  }),
)

export type OrderreportsListTransactionsResponse = v.InferOutput<
  typeof OrderreportsListTransactionsResponseSchema
>

export const OrderreturnsAcknowledgeRequestSchema = v.partial(
  v.object({
    operationId: v.pipe(
      v.string(),
      v.description(
        '[required] The ID of the operation, unique across all operations for a given order return.',
      ),
    ),
  }),
)

export type OrderreturnsAcknowledgeRequest = v.InferOutput<
  typeof OrderreturnsAcknowledgeRequestSchema
>

export const OrderreturnsAcknowledgeResponseSchema = v.partial(
  v.object({
    executionStatus: v.pipe(
      v.string(),
      v.description(
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsAcknowledgeResponse`".',
      ),
    ),
  }),
)

export type OrderreturnsAcknowledgeResponse = v.InferOutput<
  typeof OrderreturnsAcknowledgeResponseSchema
>

export const OrderreturnsLineItemSchema = v.partial(
  v.object({
    lineItemId: v.pipe(
      v.string(),
      v.description(
        'The ID of the line item. This value is assigned by Google when an order is created. Either lineItemId or productId is required.',
      ),
    ),
    productId: v.pipe(
      v.string(),
      v.description(
        'The ID of the product to cancel. This is the REST ID used in the products service. Either lineItemId or productId is required.',
      ),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('The quantity of this line item.'),
    ),
  }),
)

export type OrderreturnsLineItem = v.InferOutput<typeof OrderreturnsLineItemSchema>

export const OrderreturnsCreateOrderReturnRequestSchema = v.partial(
  v.object({
    lineItems: v.pipe(
      v.array(OrderreturnsLineItemSchema),
      v.description('The list of line items to return.'),
    ),
    operationId: v.pipe(
      v.string(),
      v.description('The ID of the operation. Unique across all operations for a given order.'),
    ),
    orderId: v.pipe(v.string(), v.description('The ID of the order.')),
    returnMethodType: v.pipe(v.string(), v.description('The way of the package being returned.')),
  }),
)

export type OrderreturnsCreateOrderReturnRequest = v.InferOutput<
  typeof OrderreturnsCreateOrderReturnRequestSchema
>

export const OrderreturnsCreateOrderReturnResponseSchema = v.partial(
  v.object({
    executionStatus: v.pipe(
      v.string(),
      v.description(
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsCreateOrderReturnResponse`".',
      ),
    ),
    orderReturn: v.pipe(MerchantOrderReturnSchema, v.description('Created order return.')),
  }),
)

export type OrderreturnsCreateOrderReturnResponse = v.InferOutput<
  typeof OrderreturnsCreateOrderReturnResponseSchema
>

export const OrderreturnsListResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsListResponse`".',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description('The token for the retrieval of the next page of returns.'),
    ),
    resources: v.array(MerchantOrderReturnSchema),
  }),
)

export type OrderreturnsListResponse = v.InferOutput<typeof OrderreturnsListResponseSchema>

export const OrderreturnsPartialRefundSchema = v.partial(
  v.object({
    priceAmount: v.pipe(
      PriceSchema,
      v.description(
        'The pre-tax or post-tax amount to be refunded, depending on the location of the order.',
      ),
    ),
    taxAmount: v.pipe(
      PriceSchema,
      v.description(
        'Tax amount to be refunded. Note: This has different meaning depending on the location of the order.',
      ),
    ),
  }),
)

export type OrderreturnsPartialRefund = v.InferOutput<typeof OrderreturnsPartialRefundSchema>

export const OrderreturnsRefundOperationSchema = v.partial(
  v.object({
    fullRefund: v.pipe(
      v.boolean(),
      v.description(
        'If true, the item will be fully refunded. Allowed only when payment_type is FOP. Merchant can choose this refund option to indicate the full remaining amount of corresponding object to be refunded to the customer through FOP.',
      ),
    ),
    partialRefund: v.pipe(
      OrderreturnsPartialRefundSchema,
      v.description(
        'If this is set, the item will be partially refunded. Merchant can choose this refund option to specify the customized amount that to be refunded to the customer.',
      ),
    ),
    paymentType: v.pipe(
      v.string(),
      v.description('The payment way of issuing refund. Default value is ORIGINAL_FOP if not set.'),
    ),
    reasonText: v.pipe(v.string(), v.description('The explanation of the reason.')),
    returnRefundReason: v.pipe(v.string(), v.description('Code of the refund reason.')),
  }),
)

export type OrderreturnsRefundOperation = v.InferOutput<typeof OrderreturnsRefundOperationSchema>

export const OrderreturnsRejectOperationSchema = v.partial(
  v.object({
    reason: v.pipe(v.string(), v.description('The reason for the return.')),
    reasonText: v.pipe(v.string(), v.description('The explanation of the reason.')),
  }),
)

export type OrderreturnsRejectOperation = v.InferOutput<typeof OrderreturnsRejectOperationSchema>

export const OrderreturnsReturnItemSchema = v.partial(
  v.object({
    refund: v.pipe(OrderreturnsRefundOperationSchema, v.description('Refunds the item.')),
    reject: v.pipe(OrderreturnsRejectOperationSchema, v.description('Rejects the item.')),
    returnItemId: v.pipe(
      v.string(),
      v.description(
        'Unit level ID for the return item. Different units of the same product will have different IDs.',
      ),
    ),
  }),
)

export type OrderreturnsReturnItem = v.InferOutput<typeof OrderreturnsReturnItemSchema>

export const OrderreturnsProcessRequestSchema = v.partial(
  v.object({
    fullChargeReturnShippingCost: v.pipe(
      v.boolean(),
      v.description('Option to charge the customer return shipping cost.'),
    ),
    operationId: v.pipe(
      v.string(),
      v.description(
        '[required] The ID of the operation, unique across all operations for a given order return.',
      ),
    ),
    refundShippingFee: v.pipe(
      OrderreturnsRefundOperationSchema,
      v.description('Refunds for original shipping fee.'),
    ),
    returnItems: v.pipe(
      v.array(OrderreturnsReturnItemSchema),
      v.description('The list of items to return.'),
    ),
  }),
)

export type OrderreturnsProcessRequest = v.InferOutput<typeof OrderreturnsProcessRequestSchema>

export const OrderreturnsProcessResponseSchema = v.partial(
  v.object({
    executionStatus: v.pipe(
      v.string(),
      v.description(
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsProcessResponse`".',
      ),
    ),
  }),
)

export type OrderreturnsProcessResponse = v.InferOutput<typeof OrderreturnsProcessResponseSchema>

export const OrdersAcknowledgeRequestSchema = v.partial(
  v.object({
    operationId: v.pipe(
      v.string(),
      v.description('The ID of the operation. Unique across all operations for a given order.'),
    ),
  }),
)

export type OrdersAcknowledgeRequest = v.InferOutput<typeof OrdersAcknowledgeRequestSchema>

export const OrdersAcknowledgeResponseSchema = v.partial(
  v.object({
    executionStatus: v.pipe(
      v.string(),
      v.description(
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersAcknowledgeResponse`".',
      ),
    ),
  }),
)

export type OrdersAcknowledgeResponse = v.InferOutput<typeof OrdersAcknowledgeResponseSchema>

export const OrdersAdvanceTestOrderResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersAdvanceTestOrderResponse`".',
      ),
    ),
  }),
)

export type OrdersAdvanceTestOrderResponse = v.InferOutput<
  typeof OrdersAdvanceTestOrderResponseSchema
>

export const OrdersCancelLineItemRequestSchema = v.partial(
  v.object({
    lineItemId: v.pipe(
      v.string(),
      v.description(
        'The ID of the line item to cancel. Either lineItemId or productId is required.',
      ),
    ),
    operationId: v.pipe(
      v.string(),
      v.description('The ID of the operation. Unique across all operations for a given order.'),
    ),
    productId: v.pipe(
      v.string(),
      v.description(
        'The ID of the product to cancel. This is the REST ID used in the products service. Either lineItemId or productId is required.',
      ),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('The quantity to cancel.'),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
      ),
    ),
    reasonText: v.pipe(v.string(), v.description('The explanation of the reason.')),
  }),
)

export type OrdersCancelLineItemRequest = v.InferOutput<typeof OrdersCancelLineItemRequestSchema>

export const OrdersCancelLineItemResponseSchema = v.partial(
  v.object({
    executionStatus: v.pipe(
      v.string(),
      v.description(
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCancelLineItemResponse`".',
      ),
    ),
  }),
)

export type OrdersCancelLineItemResponse = v.InferOutput<typeof OrdersCancelLineItemResponseSchema>

export const OrdersCancelRequestSchema = v.partial(
  v.object({
    operationId: v.pipe(
      v.string(),
      v.description('The ID of the operation. Unique across all operations for a given order.'),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
      ),
    ),
    reasonText: v.pipe(v.string(), v.description('The explanation of the reason.')),
  }),
)

export type OrdersCancelRequest = v.InferOutput<typeof OrdersCancelRequestSchema>

export const OrdersCancelResponseSchema = v.partial(
  v.object({
    executionStatus: v.pipe(
      v.string(),
      v.description(
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCancelResponse`".',
      ),
    ),
  }),
)

export type OrdersCancelResponse = v.InferOutput<typeof OrdersCancelResponseSchema>

export const OrdersCancelTestOrderByCustomerRequestSchema = v.partial(
  v.object({
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for the cancellation. Acceptable values are: - "`changedMind`" - "`orderedWrongItem`" - "`other`" ',
      ),
    ),
  }),
)

export type OrdersCancelTestOrderByCustomerRequest = v.InferOutput<
  typeof OrdersCancelTestOrderByCustomerRequestSchema
>

export const OrdersCancelTestOrderByCustomerResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCancelTestOrderByCustomerResponse`".',
      ),
    ),
  }),
)

export type OrdersCancelTestOrderByCustomerResponse = v.InferOutput<
  typeof OrdersCancelTestOrderByCustomerResponseSchema
>

export const TestOrderAddressSchema = v.partial(
  v.object({
    country: v.pipe(v.string(), v.description('CLDR country code (for example, "US").')),
    fullAddress: v.pipe(
      v.array(v.string()),
      v.description(
        'Strings representing the lines of the printed label for mailing the order, for example: John Smith 1600 Amphitheatre Parkway Mountain View, CA, 94043 United States ',
      ),
    ),
    isPostOfficeBox: v.pipe(
      v.boolean(),
      v.description('Whether the address is a post office box.'),
    ),
    locality: v.pipe(
      v.string(),
      v.description(
        'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
      ),
    ),
    postalCode: v.pipe(v.string(), v.description('Postal Code or ZIP (for example, "94043").')),
    recipientName: v.pipe(v.string(), v.description('Name of the recipient.')),
    region: v.pipe(
      v.string(),
      v.description(
        'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
      ),
    ),
    streetAddress: v.pipe(
      v.array(v.string()),
      v.description('Street-level part of the address. Use `\\n` to add a second line.'),
    ),
  }),
)

export type TestOrderAddress = v.InferOutput<typeof TestOrderAddressSchema>

export const TestOrderDeliveryDetailsSchema = v.partial(
  v.object({
    address: v.pipe(TestOrderAddressSchema, v.description('The delivery address')),
    isScheduledDelivery: v.pipe(
      v.boolean(),
      v.description('Whether the order is scheduled delivery order.'),
    ),
    phoneNumber: v.pipe(
      v.string(),
      v.description('The phone number of the person receiving the delivery.'),
    ),
  }),
)

export type TestOrderDeliveryDetails = v.InferOutput<typeof TestOrderDeliveryDetailsSchema>

export const TestOrderLineItemProductSchema = v.partial(
  v.object({
    brand: v.pipe(v.string(), v.description('Required. Brand of the item.')),
    condition: v.pipe(
      v.string(),
      v.description('Required. Condition or state of the item. Acceptable values are: - "`new`" '),
    ),
    contentLanguage: v.pipe(
      v.string(),
      v.description(
        'Required. The two-letter ISO 639-1 language code for the item. Acceptable values are: - "`en`" - "`fr`" ',
      ),
    ),
    fees: v.pipe(
      v.array(OrderLineItemProductFeeSchema),
      v.description('Fees for the item. Optional.'),
    ),
    gtin: v.pipe(
      v.string(),
      v.description('Global Trade Item Number (GTIN) of the item. Optional.'),
    ),
    imageLink: v.pipe(v.string(), v.description('Required. URL of an image of the item.')),
    itemGroupId: v.pipe(
      v.string(),
      v.description('Shared identifier for all variants of the same product. Optional.'),
    ),
    mpn: v.pipe(v.string(), v.description('Manufacturer Part Number (MPN) of the item. Optional.')),
    offerId: v.pipe(v.string(), v.description('Required. An identifier of the item.')),
    price: v.pipe(
      PriceSchema,
      v.description(
        'Required. The price for the product. Tax is automatically calculated for orders where marketplace facilitator tax laws are applicable. Otherwise, tax settings from Merchant Center are applied.',
      ),
    ),
    targetCountry: v.pipe(
      v.string(),
      v.description('Required. The CLDR territory code of the target country of the product.'),
    ),
    title: v.pipe(v.string(), v.description('Required. The title of the product.')),
    variantAttributes: v.pipe(
      v.array(OrderLineItemProductVariantAttributeSchema),
      v.description('Variant attributes for the item. Optional.'),
    ),
  }),
)

export type TestOrderLineItemProduct = v.InferOutput<typeof TestOrderLineItemProductSchema>

export const TestOrderLineItemSchema = v.partial(
  v.object({
    product: v.pipe(
      TestOrderLineItemProductSchema,
      v.description('Required. Product data from the time of the order placement.'),
    ),
    quantityOrdered: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Required. Number of items ordered.'),
    ),
    returnInfo: v.pipe(
      OrderLineItemReturnInfoSchema,
      v.description('Required. Details of the return policy for the line item.'),
    ),
    shippingDetails: v.pipe(
      OrderLineItemShippingDetailsSchema,
      v.description('Required. Details of the requested shipping for the line item.'),
    ),
  }),
)

export type TestOrderLineItem = v.InferOutput<typeof TestOrderLineItemSchema>

export const TestOrderPickupDetailsPickupPersonSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('Required. Full name of the pickup person.')),
    phoneNumber: v.pipe(
      v.string(),
      v.description('Required. The phone number of the person picking up the items.'),
    ),
  }),
)

export type TestOrderPickupDetailsPickupPerson = v.InferOutput<
  typeof TestOrderPickupDetailsPickupPersonSchema
>

export const TestOrderPickupDetailsSchema = v.partial(
  v.object({
    locationCode: v.pipe(
      v.string(),
      v.description('Required. Code of the location defined by provider or merchant.'),
    ),
    pickupLocationAddress: v.pipe(
      TestOrderAddressSchema,
      v.description('Required. Pickup location address.'),
    ),
    pickupLocationType: v.pipe(
      v.string(),
      v.description(
        'Pickup location type. Acceptable values are: - "`locker`" - "`store`" - "`curbside`" ',
      ),
    ),
    pickupPersons: v.pipe(
      v.array(TestOrderPickupDetailsPickupPersonSchema),
      v.description('Required. all pickup persons set by users.'),
    ),
  }),
)

export type TestOrderPickupDetails = v.InferOutput<typeof TestOrderPickupDetailsSchema>

export const TestOrderSchema = v.partial(
  v.object({
    deliveryDetails: v.pipe(
      TestOrderDeliveryDetailsSchema,
      v.description('Overrides the predefined delivery details if provided.'),
    ),
    enableOrderinvoices: v.pipe(
      v.boolean(),
      v.description('Whether the orderinvoices service should support this order.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#testOrder`"',
      ),
    ),
    lineItems: v.pipe(
      v.array(TestOrderLineItemSchema),
      v.description(
        'Required. Line items that are ordered. At least one line item must be provided.',
      ),
    ),
    notificationMode: v.pipe(v.string(), v.description('Restricted. Do not use.')),
    pickupDetails: v.pipe(
      TestOrderPickupDetailsSchema,
      v.description('Overrides the predefined pickup details if provided.'),
    ),
    predefinedBillingAddress: v.pipe(
      v.string(),
      v.description(
        'Required. The billing address. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
      ),
    ),
    predefinedDeliveryAddress: v.pipe(
      v.string(),
      v.description(
        'Required. Identifier of one of the predefined delivery addresses for the delivery. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
      ),
    ),
    predefinedEmail: v.pipe(
      v.string(),
      v.description(
        'Required. Email address of the customer. Acceptable values are: - "`pog.dwight.schrute@gmail.com`" - "`pog.jim.halpert@gmail.com`" - "`penpog.pam.beesly@gmail.comding`" ',
      ),
    ),
    predefinedPickupDetails: v.pipe(
      v.string(),
      v.description(
        'Identifier of one of the predefined pickup details. Required for orders containing line items with shipping type `pickup`. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
      ),
    ),
    promotions: v.pipe(
      v.array(OrderPromotionSchema),
      v.description('Promotions associated with the order.'),
    ),
    shippingCost: v.pipe(
      PriceSchema,
      v.description(
        'Required. The price of shipping for all items. Shipping tax is automatically calculated for orders where marketplace facilitator tax laws are applicable. Otherwise, tax settings from Merchant Center are applied. Note that shipping is not taxed in certain states.',
      ),
    ),
    shippingOption: v.pipe(
      v.string(),
      v.description(
        'Required. The requested shipping option. Acceptable values are: - "`economy`" - "`expedited`" - "`oneDay`" - "`sameDay`" - "`standard`" - "`twoDay`" ',
      ),
    ),
  }),
)

export type TestOrder = v.InferOutput<typeof TestOrderSchema>

export const OrdersCreateTestOrderRequestSchema = v.partial(
  v.object({
    country: v.pipe(
      v.string(),
      v.description(
        'The CLDR territory code of the country of the test order to create. Affects the currency and addresses of orders created through `template_name`, or the addresses of orders created through `test_order`. Acceptable values are: - "`US`" - "`FR`" Defaults to "`US`".',
      ),
    ),
    templateName: v.pipe(
      v.string(),
      v.description(
        'The test order template to use. Specify as an alternative to `testOrder` as a shortcut for retrieving a template and then creating an order using that template. Acceptable values are: - "`template1`" - "`template1a`" - "`template1b`" - "`template2`" - "`template3`" ',
      ),
    ),
    testOrder: v.pipe(TestOrderSchema, v.description('The test order to create.')),
  }),
)

export type OrdersCreateTestOrderRequest = v.InferOutput<typeof OrdersCreateTestOrderRequestSchema>

export const OrdersCreateTestOrderResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCreateTestOrderResponse`".',
      ),
    ),
    orderId: v.pipe(v.string(), v.description('The ID of the newly created test order.')),
  }),
)

export type OrdersCreateTestOrderResponse = v.InferOutput<
  typeof OrdersCreateTestOrderResponseSchema
>

export const OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema = v.partial(
  v.object({
    lineItemId: v.pipe(v.string(), v.description('The ID of the line item to return.')),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Quantity that is returned.'),
    ),
  }),
)

export type OrdersCustomBatchRequestEntryCreateTestReturnReturnItem = v.InferOutput<
  typeof OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema
>

export const OrdersCreateTestReturnRequestSchema = v.partial(
  v.object({
    items: v.pipe(
      v.array(OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema),
      v.description('Returned items.'),
    ),
  }),
)

export type OrdersCreateTestReturnRequest = v.InferOutput<
  typeof OrdersCreateTestReturnRequestSchema
>

export const OrdersCreateTestReturnResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCreateTestReturnResponse`".',
      ),
    ),
    returnId: v.pipe(v.string(), v.description('The ID of the newly created test order return.')),
  }),
)

export type OrdersCreateTestReturnResponse = v.InferOutput<
  typeof OrdersCreateTestReturnResponseSchema
>

export const OrdersCustomBatchRequestEntryRefundItemItemSchema = v.partial(
  v.object({
    amount: v.pipe(
      MonetaryAmountSchema,
      v.description(
        'The total amount that is refunded. (for example, refunding $5 each for 2 products should be done by setting quantity to 2 and amount to 10$) In case of multiple refunds, this should be the amount you currently want to refund to the customer.',
      ),
    ),
    fullRefund: v.pipe(
      v.boolean(),
      v.description(
        "If true, the full item will be refunded. If this is true, amount shouldn't be provided and will be ignored.",
      ),
    ),
    lineItemId: v.pipe(
      v.string(),
      v.description('The ID of the line item. Either lineItemId or productId is required.'),
    ),
    productId: v.pipe(
      v.string(),
      v.description(
        'The ID of the product. This is the REST ID used in the products service. Either lineItemId or productId is required.',
      ),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of products that are refunded.'),
    ),
  }),
)

export type OrdersCustomBatchRequestEntryRefundItemItem = v.InferOutput<
  typeof OrdersCustomBatchRequestEntryRefundItemItemSchema
>

export const OrdersCustomBatchRequestEntryRefundItemShippingSchema = v.partial(
  v.object({
    amount: v.pipe(
      PriceSchema,
      v.description(
        'The amount that is refunded. If this is not the first refund for the shipment, this should be the newly refunded amount.',
      ),
    ),
    fullRefund: v.pipe(
      v.boolean(),
      v.description(
        "If set to true, all shipping costs for the order will be refunded. If this is true, amount shouldn't be provided and will be ignored. If set to false, submit the amount of the partial shipping refund, excluding the shipping tax. The shipping tax is calculated and handled on Google's side.",
      ),
    ),
  }),
)

export type OrdersCustomBatchRequestEntryRefundItemShipping = v.InferOutput<
  typeof OrdersCustomBatchRequestEntryRefundItemShippingSchema
>

export const OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema = v.partial(
  v.object({
    carrier: v.pipe(
      v.string(),
      v.description(
        'The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
      ),
    ),
    shipmentId: v.pipe(
      v.string(),
      v.description(
        'Required. The ID of the shipment. This is assigned by the merchant and is unique to each shipment.',
      ),
    ),
    trackingId: v.pipe(v.string(), v.description('The tracking ID for the shipment.')),
  }),
)

export type OrdersCustomBatchRequestEntryShipLineItemsShipmentInfo = v.InferOutput<
  typeof OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema
>

export const OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema = v.pipe(
  v.partial(
    v.object({
      carrierPhoneNumber: v.pipe(
        v.string(),
        v.description(
          'The phone number of the carrier fulfilling the delivery. The phone number should be formatted as the international notation in',
        ),
      ),
      scheduledDate: v.pipe(
        v.string(),
        v.description('The date a shipment is scheduled for delivery, in ISO 8601 format.'),
      ),
    }),
  ),
  v.description('ScheduledDeliveryDetails used to update the scheduled delivery order.'),
)

export type OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetails = v.InferOutput<
  typeof OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema
>

export const OrdersGetByMerchantOrderIdResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersGetByMerchantOrderIdResponse`".',
      ),
    ),
    order: v.pipe(OrderSchema, v.description('The requested order.')),
  }),
)

export type OrdersGetByMerchantOrderIdResponse = v.InferOutput<
  typeof OrdersGetByMerchantOrderIdResponseSchema
>

export const OrdersGetTestOrderTemplateResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersGetTestOrderTemplateResponse`".',
      ),
    ),
    template: v.pipe(TestOrderSchema, v.description('The requested test order template.')),
  }),
)

export type OrdersGetTestOrderTemplateResponse = v.InferOutput<
  typeof OrdersGetTestOrderTemplateResponseSchema
>

export const OrdersInStoreRefundLineItemRequestSchema = v.partial(
  v.object({
    lineItemId: v.pipe(
      v.string(),
      v.description(
        'The ID of the line item to return. Either lineItemId or productId is required.',
      ),
    ),
    operationId: v.pipe(
      v.string(),
      v.description('The ID of the operation. Unique across all operations for a given order.'),
    ),
    priceAmount: v.pipe(
      PriceSchema,
      v.description(
        'The amount to be refunded. This may be pre-tax or post-tax depending on the location of the order. Required.',
      ),
    ),
    productId: v.pipe(
      v.string(),
      v.description(
        'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
      ),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('The quantity to return and refund.'),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
      ),
    ),
    reasonText: v.pipe(v.string(), v.description('The explanation of the reason.')),
    taxAmount: v.pipe(PriceSchema, v.description('The amount of tax to be refunded. Required.')),
  }),
)

export type OrdersInStoreRefundLineItemRequest = v.InferOutput<
  typeof OrdersInStoreRefundLineItemRequestSchema
>

export const OrdersInStoreRefundLineItemResponseSchema = v.partial(
  v.object({
    executionStatus: v.pipe(
      v.string(),
      v.description(
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersInStoreRefundLineItemResponse`".',
      ),
    ),
  }),
)

export type OrdersInStoreRefundLineItemResponse = v.InferOutput<
  typeof OrdersInStoreRefundLineItemResponseSchema
>

export const OrdersListResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersListResponse`".',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description('The token for the retrieval of the next page of orders.'),
    ),
    resources: v.array(OrderSchema),
  }),
)

export type OrdersListResponse = v.InferOutput<typeof OrdersListResponseSchema>

export const OrdersRefundItemRequestSchema = v.partial(
  v.object({
    items: v.pipe(
      v.array(OrdersCustomBatchRequestEntryRefundItemItemSchema),
      v.description(
        'The items that are refunded. Either Item or Shipping must be provided in the request.',
      ),
    ),
    operationId: v.pipe(
      v.string(),
      v.description('The ID of the operation. Unique across all operations for a given order.'),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for the refund. Acceptable values are: - "`shippingCostAdjustment`" - "`priceAdjustment`" - "`taxAdjustment`" - "`feeAdjustment`" - "`courtesyAdjustment`" - "`adjustment`" - "`customerCancelled`" - "`noInventory`" - "`productNotAsDescribed`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" - "`lateShipmentCredit`" - "`deliveredLateByCarrier`" - "`productArrivedDamaged`" ',
      ),
    ),
    reasonText: v.pipe(v.string(), v.description('The explanation of the reason.')),
    shipping: v.pipe(
      OrdersCustomBatchRequestEntryRefundItemShippingSchema,
      v.description(
        'The refund on shipping. Optional, but either Item or Shipping must be provided in the request.',
      ),
    ),
  }),
)

export type OrdersRefundItemRequest = v.InferOutput<typeof OrdersRefundItemRequestSchema>

export const OrdersRefundItemResponseSchema = v.partial(
  v.object({
    executionStatus: v.pipe(
      v.string(),
      v.description(
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersRefundItemResponse`".',
      ),
    ),
  }),
)

export type OrdersRefundItemResponse = v.InferOutput<typeof OrdersRefundItemResponseSchema>

export const OrdersRefundOrderRequestSchema = v.partial(
  v.object({
    amount: v.pipe(
      MonetaryAmountSchema,
      v.description(
        'The amount that is refunded. If this is not the first refund for the order, this should be the newly refunded amount.',
      ),
    ),
    fullRefund: v.pipe(
      v.boolean(),
      v.description(
        "If true, the full order will be refunded, including shipping. If this is true, amount shouldn't be provided and will be ignored.",
      ),
    ),
    operationId: v.pipe(
      v.string(),
      v.description('The ID of the operation. Unique across all operations for a given order.'),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for the refund. Acceptable values are: - "`courtesyAdjustment`" - "`other`" ',
      ),
    ),
    reasonText: v.pipe(v.string(), v.description('The explanation of the reason.')),
  }),
)

export type OrdersRefundOrderRequest = v.InferOutput<typeof OrdersRefundOrderRequestSchema>

export const OrdersRefundOrderResponseSchema = v.partial(
  v.object({
    executionStatus: v.pipe(
      v.string(),
      v.description(
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersRefundOrderResponse`".',
      ),
    ),
  }),
)

export type OrdersRefundOrderResponse = v.InferOutput<typeof OrdersRefundOrderResponseSchema>

export const OrdersRejectReturnLineItemRequestSchema = v.partial(
  v.object({
    lineItemId: v.pipe(
      v.string(),
      v.description(
        'The ID of the line item to return. Either lineItemId or productId is required.',
      ),
    ),
    operationId: v.pipe(
      v.string(),
      v.description('The ID of the operation. Unique across all operations for a given order.'),
    ),
    productId: v.pipe(
      v.string(),
      v.description(
        'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
      ),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('The quantity to return and refund.'),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for the return. Acceptable values are: - "`damagedOrUsed`" - "`missingComponent`" - "`notEligible`" - "`other`" - "`outOfReturnWindow`" ',
      ),
    ),
    reasonText: v.pipe(v.string(), v.description('The explanation of the reason.')),
  }),
)

export type OrdersRejectReturnLineItemRequest = v.InferOutput<
  typeof OrdersRejectReturnLineItemRequestSchema
>

export const OrdersRejectReturnLineItemResponseSchema = v.partial(
  v.object({
    executionStatus: v.pipe(
      v.string(),
      v.description(
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersRejectReturnLineItemResponse`".',
      ),
    ),
  }),
)

export type OrdersRejectReturnLineItemResponse = v.InferOutput<
  typeof OrdersRejectReturnLineItemResponseSchema
>

export const OrdersReturnRefundLineItemRequestSchema = v.partial(
  v.object({
    lineItemId: v.pipe(
      v.string(),
      v.description(
        'The ID of the line item to return. Either lineItemId or productId is required.',
      ),
    ),
    operationId: v.pipe(
      v.string(),
      v.description('The ID of the operation. Unique across all operations for a given order.'),
    ),
    priceAmount: v.pipe(
      PriceSchema,
      v.description(
        'The amount to be refunded. This may be pre-tax or post-tax depending on the location of the order. If omitted, refundless return is assumed.',
      ),
    ),
    productId: v.pipe(
      v.string(),
      v.description(
        'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
      ),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('The quantity to return and refund. Quantity is required.'),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
      ),
    ),
    reasonText: v.pipe(v.string(), v.description('The explanation of the reason.')),
    taxAmount: v.pipe(
      PriceSchema,
      v.description(
        'The amount of tax to be refunded. Optional, but if filled, then priceAmount must be set. Calculated automatically if not provided.',
      ),
    ),
  }),
)

export type OrdersReturnRefundLineItemRequest = v.InferOutput<
  typeof OrdersReturnRefundLineItemRequestSchema
>

export const OrdersReturnRefundLineItemResponseSchema = v.partial(
  v.object({
    executionStatus: v.pipe(
      v.string(),
      v.description(
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersReturnRefundLineItemResponse`".',
      ),
    ),
  }),
)

export type OrdersReturnRefundLineItemResponse = v.InferOutput<
  typeof OrdersReturnRefundLineItemResponseSchema
>

export const OrdersSetLineItemMetadataRequestSchema = v.partial(
  v.object({
    annotations: v.array(OrderMerchantProvidedAnnotationSchema),
    lineItemId: v.pipe(
      v.string(),
      v.description(
        'The ID of the line item to set metadata. Either lineItemId or productId is required.',
      ),
    ),
    operationId: v.pipe(
      v.string(),
      v.description('The ID of the operation. Unique across all operations for a given order.'),
    ),
    productId: v.pipe(
      v.string(),
      v.description(
        'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
      ),
    ),
  }),
)

export type OrdersSetLineItemMetadataRequest = v.InferOutput<
  typeof OrdersSetLineItemMetadataRequestSchema
>

export const OrdersSetLineItemMetadataResponseSchema = v.partial(
  v.object({
    executionStatus: v.pipe(
      v.string(),
      v.description(
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersSetLineItemMetadataResponse`".',
      ),
    ),
  }),
)

export type OrdersSetLineItemMetadataResponse = v.InferOutput<
  typeof OrdersSetLineItemMetadataResponseSchema
>

export const OrdersShipLineItemsRequestSchema = v.partial(
  v.object({
    lineItems: v.pipe(
      v.array(OrderShipmentLineItemShipmentSchema),
      v.description('Line items to ship.'),
    ),
    operationId: v.pipe(
      v.string(),
      v.description('The ID of the operation. Unique across all operations for a given order.'),
    ),
    shipmentGroupId: v.pipe(
      v.string(),
      v.description(
        'ID of the shipment group. Required for orders that use the orderinvoices service.',
      ),
    ),
    shipmentInfos: v.pipe(
      v.array(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema),
      v.description(
        'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
      ),
    ),
  }),
)

export type OrdersShipLineItemsRequest = v.InferOutput<typeof OrdersShipLineItemsRequestSchema>

export const OrdersShipLineItemsResponseSchema = v.partial(
  v.object({
    executionStatus: v.pipe(
      v.string(),
      v.description(
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersShipLineItemsResponse`".',
      ),
    ),
  }),
)

export type OrdersShipLineItemsResponse = v.InferOutput<typeof OrdersShipLineItemsResponseSchema>

export const OrdersUpdateLineItemShippingDetailsRequestSchema = v.partial(
  v.object({
    deliverByDate: v.pipe(
      v.string(),
      v.description(
        "Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can't be a date in the past.",
      ),
    ),
    lineItemId: v.pipe(
      v.string(),
      v.description(
        'The ID of the line item to set metadata. Either lineItemId or productId is required.',
      ),
    ),
    operationId: v.pipe(
      v.string(),
      v.description('The ID of the operation. Unique across all operations for a given order.'),
    ),
    productId: v.pipe(
      v.string(),
      v.description(
        'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
      ),
    ),
    shipByDate: v.pipe(
      v.string(),
      v.description(
        "Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can't be a date in the past.",
      ),
    ),
  }),
)

export type OrdersUpdateLineItemShippingDetailsRequest = v.InferOutput<
  typeof OrdersUpdateLineItemShippingDetailsRequestSchema
>

export const OrdersUpdateLineItemShippingDetailsResponseSchema = v.partial(
  v.object({
    executionStatus: v.pipe(
      v.string(),
      v.description(
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersUpdateLineItemShippingDetailsResponse`".',
      ),
    ),
  }),
)

export type OrdersUpdateLineItemShippingDetailsResponse = v.InferOutput<
  typeof OrdersUpdateLineItemShippingDetailsResponseSchema
>

export const OrdersUpdateMerchantOrderIdRequestSchema = v.partial(
  v.object({
    merchantOrderId: v.pipe(
      v.string(),
      v.description(
        'The merchant order id to be assigned to the order. Must be unique per merchant.',
      ),
    ),
    operationId: v.pipe(
      v.string(),
      v.description('The ID of the operation. Unique across all operations for a given order.'),
    ),
  }),
)

export type OrdersUpdateMerchantOrderIdRequest = v.InferOutput<
  typeof OrdersUpdateMerchantOrderIdRequestSchema
>

export const OrdersUpdateMerchantOrderIdResponseSchema = v.partial(
  v.object({
    executionStatus: v.pipe(
      v.string(),
      v.description(
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersUpdateMerchantOrderIdResponse`".',
      ),
    ),
  }),
)

export type OrdersUpdateMerchantOrderIdResponse = v.InferOutput<
  typeof OrdersUpdateMerchantOrderIdResponseSchema
>

export const OrdersUpdateShipmentRequestSchema = v.partial(
  v.object({
    carrier: v.pipe(
      v.string(),
      v.description(
        'The carrier handling the shipment. Not updated if missing. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
      ),
    ),
    deliveryDate: v.pipe(
      v.string(),
      v.description(
        'Date on which the shipment has been delivered, in ISO 8601 format. Optional and can be provided only if `status` is `delivered`.',
      ),
    ),
    lastPickupDate: v.pipe(
      v.string(),
      v.description(
        'Date after which the pickup will expire, in ISO 8601 format. Required only when order is buy-online-pickup-in-store(BOPIS) and `status` is `ready for pickup`.',
      ),
    ),
    operationId: v.pipe(
      v.string(),
      v.description('The ID of the operation. Unique across all operations for a given order.'),
    ),
    readyPickupDate: v.pipe(
      v.string(),
      v.description(
        'Date on which the shipment has been ready for pickup, in ISO 8601 format. Optional and can be provided only if `status` is `ready for pickup`.',
      ),
    ),
    scheduledDeliveryDetails: v.pipe(
      OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema,
      v.description('Delivery details of the shipment if scheduling is needed.'),
    ),
    shipmentId: v.pipe(v.string(), v.description('The ID of the shipment.')),
    status: v.pipe(
      v.string(),
      v.description(
        'New status for the shipment. Not updated if missing. Acceptable values are: - "`delivered`" - "`undeliverable`" - "`readyForPickup`" ',
      ),
    ),
    trackingId: v.pipe(
      v.string(),
      v.description('The tracking ID for the shipment. Not updated if missing.'),
    ),
    undeliveredDate: v.pipe(
      v.string(),
      v.description(
        'Date on which the shipment has been undeliverable, in ISO 8601 format. Optional and can be provided only if `status` is `undeliverable`.',
      ),
    ),
  }),
)

export type OrdersUpdateShipmentRequest = v.InferOutput<typeof OrdersUpdateShipmentRequestSchema>

export const OrdersUpdateShipmentResponseSchema = v.partial(
  v.object({
    executionStatus: v.pipe(
      v.string(),
      v.description(
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersUpdateShipmentResponse`".',
      ),
    ),
  }),
)

export type OrdersUpdateShipmentResponse = v.InferOutput<typeof OrdersUpdateShipmentResponseSchema>

export const PauseBuyOnGoogleProgramRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for the PauseProgram method.'),
)

export type PauseBuyOnGoogleProgramRequest = v.InferOutput<
  typeof PauseBuyOnGoogleProgramRequestSchema
>

export const PickupCarrierServiceSchema = v.partial(
  v.object({
    carrierName: v.pipe(
      v.string(),
      v.description('The name of the pickup carrier (for example, `"UPS"`). Required.'),
    ),
    serviceName: v.pipe(
      v.string(),
      v.description('The name of the pickup service (for example, `"Access point"`). Required.'),
    ),
  }),
)

export type PickupCarrierService = v.InferOutput<typeof PickupCarrierServiceSchema>

export const PickupServicesPickupServiceSchema = v.partial(
  v.object({
    carrierName: v.pipe(
      v.string(),
      v.description('The name of the carrier (for example, `"UPS"`). Always present.'),
    ),
    country: v.pipe(
      v.string(),
      v.description('The CLDR country code of the carrier (for example, "US"). Always present.'),
    ),
    serviceName: v.pipe(
      v.string(),
      v.description(
        'The name of the pickup service (for example, `"Access point"`). Always present.',
      ),
    ),
  }),
)

export type PickupServicesPickupService = v.InferOutput<typeof PickupServicesPickupServiceSchema>

export const PosInventorySchema = v.pipe(
  v.partial(
    v.object({
      contentLanguage: v.pipe(
        v.string(),
        v.description('Required. The two-letter ISO 639-1 language code for the item.'),
      ),
      gtin: v.pipe(v.string(), v.description('Global Trade Item Number.')),
      itemId: v.pipe(v.string(), v.description('Required. A unique identifier for the item.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#posInventory`"',
        ),
      ),
      price: v.pipe(PriceSchema, v.description('Required. The current price of the item.')),
      quantity: v.pipe(v.string(), v.description('Required. The available quantity of the item.')),
      storeCode: v.pipe(
        v.string(),
        v.description(
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
        ),
      ),
      targetCountry: v.pipe(
        v.string(),
        v.description('Required. The CLDR territory code for the item.'),
      ),
      timestamp: v.pipe(
        v.string(),
        v.description('Required. The inventory timestamp, in ISO 8601 format.'),
      ),
    }),
  ),
  v.description('The absolute quantity of an item available at the given store.'),
)

export type PosInventory = v.InferOutput<typeof PosInventorySchema>

export const PosSaleSchema = v.pipe(
  v.partial(
    v.object({
      contentLanguage: v.pipe(
        v.string(),
        v.description('Required. The two-letter ISO 639-1 language code for the item.'),
      ),
      gtin: v.pipe(v.string(), v.description('Global Trade Item Number.')),
      itemId: v.pipe(v.string(), v.description('Required. A unique identifier for the item.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#posSale`"',
        ),
      ),
      price: v.pipe(PriceSchema, v.description('Required. The price of the item.')),
      quantity: v.pipe(
        v.string(),
        v.description(
          'Required. The relative change of the available quantity. Negative for items returned.',
        ),
      ),
      saleId: v.pipe(
        v.string(),
        v.description('A unique ID to group items from the same sale event.'),
      ),
      storeCode: v.pipe(
        v.string(),
        v.description(
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
        ),
      ),
      targetCountry: v.pipe(
        v.string(),
        v.description('Required. The CLDR territory code for the item.'),
      ),
      timestamp: v.pipe(
        v.string(),
        v.description('Required. The inventory timestamp, in ISO 8601 format.'),
      ),
    }),
  ),
  v.description('The change of the available quantity of an item at the given store.'),
)

export type PosSale = v.InferOutput<typeof PosSaleSchema>

export const PosStoreSchema = v.pipe(
  v.partial(
    v.object({
      gcidCategory: v.pipe(v.array(v.string()), v.description('The business type of the store.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#posStore`"',
        ),
      ),
      phoneNumber: v.pipe(v.string(), v.description('The store phone number.')),
      placeId: v.pipe(v.string(), v.description('The Google Place Id of the store location.')),
      storeAddress: v.pipe(v.string(), v.description('Required. The street address of the store.')),
      storeCode: v.pipe(
        v.string(),
        v.description('Required. A store identifier that is unique for the given merchant.'),
      ),
      storeName: v.pipe(v.string(), v.description('The merchant or store name.')),
      websiteUrl: v.pipe(v.string(), v.description('The website url for the store or merchant.')),
    }),
  ),
  v.description('Store resource.'),
)

export type PosStore = v.InferOutput<typeof PosStoreSchema>

export const PosCustomBatchRequestEntrySchema = v.partial(
  v.object({
    batchId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('An entry ID, unique within the batch request.'),
    ),
    inventory: v.pipe(
      PosInventorySchema,
      v.description(
        'The inventory to submit. This should be set only if the method is `inventory`.',
      ),
    ),
    merchantId: v.pipe(v.string(), v.description('The ID of the POS data provider.')),
    method: v.pipe(
      v.string(),
      v.description(
        'The method of the batch entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" - "`inventory`" - "`sale`" ',
      ),
    ),
    sale: v.pipe(
      PosSaleSchema,
      v.description(
        'The sale information to submit. This should be set only if the method is `sale`.',
      ),
    ),
    store: v.pipe(
      PosStoreSchema,
      v.description(
        'The store information to submit. This should be set only if the method is `insert`.',
      ),
    ),
    storeCode: v.pipe(
      v.string(),
      v.description('The store code. This should be set only if the method is `delete` or `get`.'),
    ),
    targetMerchantId: v.pipe(
      v.string(),
      v.description('The ID of the account for which to get/submit data.'),
    ),
  }),
)

export type PosCustomBatchRequestEntry = v.InferOutput<typeof PosCustomBatchRequestEntrySchema>

export const PosCustomBatchRequestSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(PosCustomBatchRequestEntrySchema),
      v.description('The request entries to be processed in the batch.'),
    ),
  }),
)

export type PosCustomBatchRequest = v.InferOutput<typeof PosCustomBatchRequestSchema>

export const PosCustomBatchResponseEntrySchema = v.partial(
  v.object({
    batchId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('The ID of the request entry to which this entry responds.'),
    ),
    errors: v.pipe(
      ErrorsSchema,
      v.description('A list of errors defined if, and only if, the request failed.'),
    ),
    inventory: v.pipe(PosInventorySchema, v.description('The updated inventory information.')),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#posCustomBatchResponseEntry`"',
      ),
    ),
    sale: v.pipe(PosSaleSchema, v.description('The updated sale information.')),
    store: v.pipe(PosStoreSchema, v.description('The retrieved or updated store information.')),
  }),
)

export type PosCustomBatchResponseEntry = v.InferOutput<typeof PosCustomBatchResponseEntrySchema>

export const PosCustomBatchResponseSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(PosCustomBatchResponseEntrySchema),
      v.description('The result of the execution of the batch requests.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#posCustomBatchResponse`".',
      ),
    ),
  }),
)

export type PosCustomBatchResponse = v.InferOutput<typeof PosCustomBatchResponseSchema>

export const PosInventoryRequestSchema = v.partial(
  v.object({
    contentLanguage: v.pipe(
      v.string(),
      v.description('Required. The two-letter ISO 639-1 language code for the item.'),
    ),
    gtin: v.pipe(v.string(), v.description('Global Trade Item Number.')),
    itemId: v.pipe(v.string(), v.description('Required. A unique identifier for the item.')),
    price: v.pipe(PriceSchema, v.description('Required. The current price of the item.')),
    quantity: v.pipe(v.string(), v.description('Required. The available quantity of the item.')),
    storeCode: v.pipe(
      v.string(),
      v.description(
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
      ),
    ),
    targetCountry: v.pipe(
      v.string(),
      v.description('Required. The CLDR territory code for the item.'),
    ),
    timestamp: v.pipe(
      v.string(),
      v.description('Required. The inventory timestamp, in ISO 8601 format.'),
    ),
  }),
)

export type PosInventoryRequest = v.InferOutput<typeof PosInventoryRequestSchema>

export const PosInventoryResponseSchema = v.partial(
  v.object({
    contentLanguage: v.pipe(
      v.string(),
      v.description('Required. The two-letter ISO 639-1 language code for the item.'),
    ),
    gtin: v.pipe(v.string(), v.description('Global Trade Item Number.')),
    itemId: v.pipe(v.string(), v.description('Required. A unique identifier for the item.')),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#posInventoryResponse`".',
      ),
    ),
    price: v.pipe(PriceSchema, v.description('Required. The current price of the item.')),
    quantity: v.pipe(v.string(), v.description('Required. The available quantity of the item.')),
    storeCode: v.pipe(
      v.string(),
      v.description(
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
      ),
    ),
    targetCountry: v.pipe(
      v.string(),
      v.description('Required. The CLDR territory code for the item.'),
    ),
    timestamp: v.pipe(
      v.string(),
      v.description('Required. The inventory timestamp, in ISO 8601 format.'),
    ),
  }),
)

export type PosInventoryResponse = v.InferOutput<typeof PosInventoryResponseSchema>

export const PosListResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#posListResponse`".',
      ),
    ),
    resources: v.array(PosStoreSchema),
  }),
)

export type PosListResponse = v.InferOutput<typeof PosListResponseSchema>

export const PosSaleRequestSchema = v.partial(
  v.object({
    contentLanguage: v.pipe(
      v.string(),
      v.description('Required. The two-letter ISO 639-1 language code for the item.'),
    ),
    gtin: v.pipe(v.string(), v.description('Global Trade Item Number.')),
    itemId: v.pipe(v.string(), v.description('Required. A unique identifier for the item.')),
    price: v.pipe(PriceSchema, v.description('Required. The price of the item.')),
    quantity: v.pipe(
      v.string(),
      v.description(
        'Required. The relative change of the available quantity. Negative for items returned.',
      ),
    ),
    saleId: v.pipe(
      v.string(),
      v.description('A unique ID to group items from the same sale event.'),
    ),
    storeCode: v.pipe(
      v.string(),
      v.description(
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
      ),
    ),
    targetCountry: v.pipe(
      v.string(),
      v.description('Required. The CLDR territory code for the item.'),
    ),
    timestamp: v.pipe(
      v.string(),
      v.description('Required. The inventory timestamp, in ISO 8601 format.'),
    ),
  }),
)

export type PosSaleRequest = v.InferOutput<typeof PosSaleRequestSchema>

export const PosSaleResponseSchema = v.partial(
  v.object({
    contentLanguage: v.pipe(
      v.string(),
      v.description('Required. The two-letter ISO 639-1 language code for the item.'),
    ),
    gtin: v.pipe(v.string(), v.description('Global Trade Item Number.')),
    itemId: v.pipe(v.string(), v.description('Required. A unique identifier for the item.')),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#posSaleResponse`".',
      ),
    ),
    price: v.pipe(PriceSchema, v.description('Required. The price of the item.')),
    quantity: v.pipe(
      v.string(),
      v.description(
        'Required. The relative change of the available quantity. Negative for items returned.',
      ),
    ),
    saleId: v.pipe(
      v.string(),
      v.description('A unique ID to group items from the same sale event.'),
    ),
    storeCode: v.pipe(
      v.string(),
      v.description(
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
      ),
    ),
    targetCountry: v.pipe(
      v.string(),
      v.description('Required. The CLDR territory code for the item.'),
    ),
    timestamp: v.pipe(
      v.string(),
      v.description('Required. The inventory timestamp, in ISO 8601 format.'),
    ),
  }),
)

export type PosSaleResponse = v.InferOutput<typeof PosSaleResponseSchema>

export const PostalCodeRangeSchema = v.partial(
  v.object({
    postalCodeRangeBegin: v.pipe(
      v.string(),
      v.description(
        'A postal code or a pattern of the form `prefix*` denoting the inclusive lower bound of the range defining the area. Examples values: `"94108"`, `"9410*"`, `"9*"`. Required.',
      ),
    ),
    postalCodeRangeEnd: v.pipe(
      v.string(),
      v.description(
        'A postal code or a pattern of the form `prefix*` denoting the inclusive upper bound of the range defining the area. It must have the same length as `postalCodeRangeBegin`: if `postalCodeRangeBegin` is a postal code then `postalCodeRangeEnd` must be a postal code too; if `postalCodeRangeBegin` is a pattern then `postalCodeRangeEnd` must be a pattern with the same prefix length. Optional: if not set, then the area is defined as being all the postal codes matching `postalCodeRangeBegin`.',
      ),
    ),
  }),
)

export type PostalCodeRange = v.InferOutput<typeof PostalCodeRangeSchema>

export const PostalCodeGroupSchema = v.partial(
  v.object({
    country: v.pipe(
      v.string(),
      v.description(
        'The CLDR territory code of the country the postal code group applies to. Required.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the postal code group, referred to in headers. Required.'),
    ),
    postalCodeRanges: v.pipe(
      v.array(PostalCodeRangeSchema),
      v.description('A range of postal codes. Required.'),
    ),
  }),
)

export type PostalCodeGroup = v.InferOutput<typeof PostalCodeGroupSchema>

export const PriceCompetitivenessSchema = v.pipe(
  v.partial(
    v.object({
      benchmarkPriceCurrencyCode: v.pipe(
        v.string(),
        v.description('The price benchmark currency (ISO 4217 code).'),
      ),
      benchmarkPriceMicros: v.pipe(
        v.string(),
        v.description(
          "The latest available price benchmark in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) for the product's catalog in the benchmark country.",
        ),
      ),
      countryCode: v.pipe(
        v.string(),
        v.description('The country of the price benchmark (ISO 3166 code).'),
      ),
    }),
  ),
  v.description(
    'Price competitiveness fields requested by the merchant in the query. Field values are only set if the merchant queries `PriceCompetitivenessProductView`. https://support.google.com/merchants/answer/9626903',
  ),
)

export type PriceCompetitiveness = v.InferOutput<typeof PriceCompetitivenessSchema>

export const PriceInsightsSchema = v.pipe(
  v.partial(
    v.object({
      predictedClicksChangeFraction: v.pipe(
        v.number(),
        v.description(
          'The predicted change in clicks as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in clicks.',
        ),
      ),
      predictedConversionsChangeFraction: v.pipe(
        v.number(),
        v.description(
          'The predicted change in conversions as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in conversions).',
        ),
      ),
      predictedGrossProfitChangeFraction: v.pipe(
        v.number(),
        v.description(
          'The predicted change in gross profit as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in gross profit.',
        ),
      ),
      predictedImpressionsChangeFraction: v.pipe(
        v.number(),
        v.description(
          'The predicted change in impressions as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in impressions.',
        ),
      ),
      predictedMonthlyGrossProfitChangeCurrencyCode: v.pipe(
        v.string(),
        v.description('The predicted monthly gross profit change currency (ISO 4217 code).'),
      ),
      predictedMonthlyGrossProfitChangeMicros: v.pipe(
        v.string(),
        v.description(
          'The predicted change in gross profit in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) after introducing the suggested price for a month compared to current active price.',
        ),
      ),
      suggestedPriceCurrencyCode: v.pipe(
        v.string(),
        v.description('The suggested price currency (ISO 4217 code).'),
      ),
      suggestedPriceMicros: v.pipe(
        v.string(),
        v.description(
          'The latest suggested price in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) for the product.',
        ),
      ),
    }),
  ),
  v.description(
    'Price insights fields requested by the merchant in the query. Field values are only set if the merchant queries `PriceInsightsProductView`. https://support.google.com/merchants/answer/11916926',
  ),
)

export type PriceInsights = v.InferOutput<typeof PriceInsightsSchema>

export const ProductProductDetailSchema = v.partial(
  v.object({
    attributeName: v.pipe(v.string(), v.description('The name of the product detail.')),
    attributeValue: v.pipe(v.string(), v.description('The value of the product detail.')),
    sectionName: v.pipe(
      v.string(),
      v.description('The section header used to group a set of product details.'),
    ),
  }),
)

export type ProductProductDetail = v.InferOutput<typeof ProductProductDetailSchema>

export const ProductDimensionSchema = v.partial(
  v.object({
    unit: v.pipe(
      v.string(),
      v.description('Required. The length units. Acceptable values are: - "`in`" - "`cm`" '),
    ),
    value: v.pipe(
      v.number(),
      v.description(
        'Required. The length value represented as a number. The value can have a maximum precision of four decimal places.',
      ),
    ),
  }),
)

export type ProductDimension = v.InferOutput<typeof ProductDimensionSchema>

export const ProductWeightSchema = v.partial(
  v.object({
    unit: v.pipe(
      v.string(),
      v.description(
        'Required. The weight unit. Acceptable values are: - "`g`" - "`kg`" - "`oz`" - "`lb`" ',
      ),
    ),
    value: v.pipe(
      v.number(),
      v.description(
        'Required. The weight represented as a number. The weight can have a maximum precision of four decimal places.',
      ),
    ),
  }),
)

export type ProductWeight = v.InferOutput<typeof ProductWeightSchema>

export const ProductShippingSchema = v.partial(
  v.object({
    country: v.pipe(
      v.string(),
      v.description('The CLDR territory code of the country to which an item will ship.'),
    ),
    locationGroupName: v.pipe(
      v.string(),
      v.description(
        'The location where the shipping is applicable, represented by a location group name.',
      ),
    ),
    locationId: v.pipe(
      v.string(),
      v.description(
        'The numeric ID of a location that the shipping rate applies to as defined in the Google Ads API.',
      ),
    ),
    maxHandlingTime: v.pipe(
      v.string(),
      v.description(
        "Maximum handling time (inclusive) between when the order is received and shipped in business days. 0 means that the order is shipped on the same day as it's received if it happens before the cut-off time. Both maxHandlingTime and maxTransitTime are required if providing shipping speeds.",
      ),
    ),
    maxTransitTime: v.pipe(
      v.string(),
      v.description(
        "Maximum transit time (inclusive) between when the order has shipped and when it's delivered in business days. 0 means that the order is delivered on the same day as it ships. Both maxHandlingTime and maxTransitTime are required if providing shipping speeds.",
      ),
    ),
    minHandlingTime: v.pipe(
      v.string(),
      v.description(
        "Minimum handling time (inclusive) between when the order is received and shipped in business days. 0 means that the order is shipped on the same day as it's received if it happens before the cut-off time. minHandlingTime can only be present together with maxHandlingTime; but it's not required if maxHandlingTime is present.",
      ),
    ),
    minTransitTime: v.pipe(
      v.string(),
      v.description(
        "Minimum transit time (inclusive) between when the order has shipped and when it's delivered in business days. 0 means that the order is delivered on the same day as it ships. minTransitTime can only be present together with maxTransitTime; but it's not required if maxTransitTime is present.",
      ),
    ),
    postalCode: v.pipe(
      v.string(),
      v.description(
        'The postal code range that the shipping rate applies to, represented by a postal code, a postal code prefix followed by a * wildcard, a range between two postal codes or two postal code prefixes of equal length.',
      ),
    ),
    price: v.pipe(PriceSchema, v.description('Fixed shipping price, represented as a number.')),
    region: v.pipe(
      v.string(),
      v.description('The geographic region to which a shipping rate applies.'),
    ),
    service: v.pipe(
      v.string(),
      v.description('A free-form description of the service class or delivery speed.'),
    ),
  }),
)

export type ProductShipping = v.InferOutput<typeof ProductShippingSchema>

export const ProductShippingDimensionSchema = v.partial(
  v.object({
    unit: v.pipe(v.string(), v.description('The unit of value.')),
    value: v.pipe(
      v.number(),
      v.description(
        'The dimension of the product used to calculate the shipping cost of the item.',
      ),
    ),
  }),
)

export type ProductShippingDimension = v.InferOutput<typeof ProductShippingDimensionSchema>

export const ProductShippingWeightSchema = v.partial(
  v.object({
    unit: v.pipe(v.string(), v.description('The unit of value.')),
    value: v.pipe(
      v.number(),
      v.description('The weight of the product used to calculate the shipping cost of the item.'),
    ),
  }),
)

export type ProductShippingWeight = v.InferOutput<typeof ProductShippingWeightSchema>

export const ProductSubscriptionCostSchema = v.partial(
  v.object({
    amount: v.pipe(
      PriceSchema,
      v.description('The amount the buyer has to pay per subscription period.'),
    ),
    period: v.pipe(v.string(), v.description('The type of subscription period.')),
    periodLength: v.pipe(
      v.string(),
      v.description('The number of subscription periods the buyer has to pay.'),
    ),
  }),
)

export type ProductSubscriptionCost = v.InferOutput<typeof ProductSubscriptionCostSchema>

export const ProductTaxSchema = v.partial(
  v.object({
    country: v.pipe(
      v.string(),
      v.description(
        'The country within which the item is taxed, specified as a CLDR territory code.',
      ),
    ),
    locationId: v.pipe(
      v.string(),
      v.description(
        'The numeric ID of a location that the tax rate applies to as defined in the Google Ads API.',
      ),
    ),
    postalCode: v.pipe(
      v.string(),
      v.description(
        'The postal code range that the tax rate applies to, represented by a ZIP code, a ZIP code prefix using * wildcard, a range between two ZIP codes or two ZIP code prefixes of equal length. Examples: 94114, 94*, 94002-95460, 94*-95*.',
      ),
    ),
    rate: v.pipe(
      v.number(),
      v.description('The percentage of tax rate that applies to the item price.'),
    ),
    region: v.pipe(
      v.string(),
      v.description('The geographic region to which the tax rate applies.'),
    ),
    taxShip: v.pipe(
      v.boolean(),
      v.description('Should be set to true if tax is charged on shipping.'),
    ),
  }),
)

export type ProductTax = v.InferOutput<typeof ProductTaxSchema>

export const ProductUnitPricingBaseMeasureSchema = v.partial(
  v.object({
    unit: v.pipe(v.string(), v.description('The unit of the denominator.')),
    value: v.pipe(v.string(), v.description('The denominator of the unit price.')),
  }),
)

export type ProductUnitPricingBaseMeasure = v.InferOutput<
  typeof ProductUnitPricingBaseMeasureSchema
>

export const ProductUnitPricingMeasureSchema = v.partial(
  v.object({
    unit: v.pipe(v.string(), v.description('The unit of the measure.')),
    value: v.pipe(v.number(), v.description('The measure of an item.')),
  }),
)

export type ProductUnitPricingMeasure = v.InferOutput<typeof ProductUnitPricingMeasureSchema>

export const ProductSchema = v.pipe(
  v.partial(
    v.object({
      additionalImageLinks: v.pipe(
        v.array(v.string()),
        v.description('Additional URLs of images of the item.'),
      ),
      additionalSizeType: v.pipe(
        v.string(),
        v.description(
          'Additional cut of the item. Used together with size_type to represent combined size types for apparel items.',
        ),
      ),
      adsGrouping: v.pipe(
        v.string(),
        v.description(
          'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
        ),
      ),
      adsLabels: v.pipe(
        v.array(v.string()),
        v.description('Similar to ads_grouping, but only works on CPC.'),
      ),
      adsRedirect: v.pipe(
        v.string(),
        v.description(
          'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
        ),
      ),
      adult: v.pipe(
        v.boolean(),
        v.description('Should be set to true if the item is targeted towards adults.'),
      ),
      ageGroup: v.pipe(v.string(), v.description('Target age group of the item.')),
      availability: v.pipe(v.string(), v.description('Availability status of the item.')),
      availabilityDate: v.pipe(
        v.string(),
        v.description(
          'The day a pre-ordered product becomes available for delivery, in ISO 8601 format.',
        ),
      ),
      brand: v.pipe(v.string(), v.description('Brand of the item.')),
      canonicalLink: v.pipe(
        v.string(),
        v.description("URL for the canonical version of your item's landing page."),
      ),
      channel: v.pipe(
        v.string(),
        v.description(
          'Required. The item\'s channel (online or local). Acceptable values are: - "`local`" - "`online`" ',
        ),
      ),
      color: v.pipe(v.string(), v.description('Color of the item.')),
      condition: v.pipe(v.string(), v.description('Condition or state of the item.')),
      contentLanguage: v.pipe(
        v.string(),
        v.description('Required. The two-letter ISO 639-1 language code for the item.'),
      ),
      costOfGoodsSold: v.pipe(
        PriceSchema,
        v.description('Cost of goods sold. Used for gross profit reporting.'),
      ),
      customAttributes: v.pipe(
        v.array(CustomAttributeSchema),
        v.description(
          'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (for example, `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
        ),
      ),
      customLabel0: v.pipe(
        v.string(),
        v.description('Custom label 0 for custom grouping of items in a Shopping campaign.'),
      ),
      customLabel1: v.pipe(
        v.string(),
        v.description('Custom label 1 for custom grouping of items in a Shopping campaign.'),
      ),
      customLabel2: v.pipe(
        v.string(),
        v.description('Custom label 2 for custom grouping of items in a Shopping campaign.'),
      ),
      customLabel3: v.pipe(
        v.string(),
        v.description('Custom label 3 for custom grouping of items in a Shopping campaign.'),
      ),
      customLabel4: v.pipe(
        v.string(),
        v.description('Custom label 4 for custom grouping of items in a Shopping campaign.'),
      ),
      description: v.pipe(v.string(), v.description('Description of the item.')),
      displayAdsId: v.pipe(
        v.string(),
        v.description('An identifier for an item for dynamic remarketing campaigns.'),
      ),
      displayAdsLink: v.pipe(
        v.string(),
        v.description(
          "URL directly to your item's landing page for dynamic remarketing campaigns.",
        ),
      ),
      displayAdsSimilarIds: v.pipe(
        v.array(v.string()),
        v.description('Advertiser-specified recommendations.'),
      ),
      displayAdsTitle: v.pipe(
        v.string(),
        v.description('Title of an item for dynamic remarketing campaigns.'),
      ),
      displayAdsValue: v.pipe(
        v.number(),
        v.description('Offer margin for dynamic remarketing campaigns.'),
      ),
      energyEfficiencyClass: v.pipe(
        v.string(),
        v.description('The energy efficiency class as defined in EU directive 2010/30/EU.'),
      ),
      excludedDestinations: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of destinations to exclude for this target (corresponds to cleared check boxes in Merchant Center). Products that are excluded from all destinations for more than 7 days are automatically deleted.',
        ),
      ),
      expirationDate: v.pipe(
        v.string(),
        v.description(
          'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
        ),
      ),
      externalSellerId: v.pipe(
        v.string(),
        v.description(
          "Required for multi-seller accounts. Use this attribute if you're a marketplace uploading products for various sellers to your multi-seller account.",
        ),
      ),
      feedLabel: v.pipe(
        v.string(),
        v.description(
          'Feed label for the item. Either `targetCountry` or `feedLabel` is required. Must be less than or equal to 20 uppercase letters (A-Z), numbers (0-9), and dashes (-).',
        ),
      ),
      gender: v.pipe(v.string(), v.description('Target gender of the item.')),
      googleProductCategory: v.pipe(
        v.string(),
        v.description(
          "Google's category of the item (see [Google product taxonomy](https://support.google.com/merchants/answer/1705911)). When querying products, this field will contain the user provided value. There is currently no way to get back the auto assigned google product categories through the API.",
        ),
      ),
      gtin: v.pipe(v.string(), v.description('Global Trade Item Number (GTIN) of the item.')),
      id: v.pipe(
        v.string(),
        v.description(
          'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product has one of the 2 forms channel:contentLanguage: targetCountry: offerId or channel:contentLanguage:feedLabel: offerId.',
        ),
      ),
      identifierExists: v.pipe(
        v.boolean(),
        v.description(
          'False when the item does not have unique product identifiers appropriate to its category, such as GTIN, MPN, and brand. Required according to the Unique Product Identifier Rules for all target countries except for Canada.',
        ),
      ),
      imageLink: v.pipe(v.string(), v.description('URL of an image of the item.')),
      includedDestinations: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`.',
        ),
      ),
      installment: v.pipe(
        InstallmentSchema,
        v.description('Number and amount of installments to pay for an item.'),
      ),
      isBundle: v.pipe(
        v.boolean(),
        v.description(
          'Whether the item is a merchant-defined bundle. A bundle is a custom grouping of different products sold by a merchant for a single price.',
        ),
      ),
      itemGroupId: v.pipe(
        v.string(),
        v.description('Shared identifier for all variants of the same product.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#product`"',
        ),
      ),
      lifestyleImageLinks: v.pipe(
        v.array(v.string()),
        v.description(
          'Additional URLs of lifestyle images of the item. Used to explicitly identify images that showcase your item in a real-world context. See the Help Center article for more information.',
        ),
      ),
      link: v.pipe(
        v.string(),
        v.description("URL directly linking to your item's page on your website."),
      ),
      linkTemplate: v.pipe(
        v.string(),
        v.description('URL template for merchant hosted local storefront.'),
      ),
      loyaltyPoints: v.pipe(
        LoyaltyPointsSchema,
        v.description('Loyalty points that users receive after purchasing the item. Japan only.'),
      ),
      material: v.pipe(v.string(), v.description('The material of which the item is made.')),
      maxEnergyEfficiencyClass: v.pipe(
        v.string(),
        v.description('The energy efficiency class as defined in EU directive 2010/30/EU.'),
      ),
      maxHandlingTime: v.pipe(
        v.string(),
        v.description('Maximal product handling time (in business days).'),
      ),
      minEnergyEfficiencyClass: v.pipe(
        v.string(),
        v.description('The energy efficiency class as defined in EU directive 2010/30/EU.'),
      ),
      minHandlingTime: v.pipe(
        v.string(),
        v.description('Minimal product handling time (in business days).'),
      ),
      mobileLink: v.pipe(
        v.string(),
        v.description("URL for the mobile-optimized version of your item's landing page."),
      ),
      mobileLinkTemplate: v.pipe(
        v.string(),
        v.description(
          'URL template for merchant hosted local storefront optimized for mobile devices.',
        ),
      ),
      mpn: v.pipe(v.string(), v.description('Manufacturer Part Number (MPN) of the item.')),
      multipack: v.pipe(
        v.string(),
        v.description('The number of identical products in a merchant-defined multipack.'),
      ),
      offerId: v.pipe(
        v.string(),
        v.description(
          'Required. A unique identifier for the item. Leading and trailing whitespaces are stripped and multiple whitespaces are replaced by a single whitespace upon submission. Only valid unicode characters are accepted. See the products feed specification for details. *Note:* Content API methods that operate on products take the REST ID of the product, *not* this identifier.',
        ),
      ),
      pattern: v.pipe(v.string(), v.description("The item's pattern (for example, polka dots).")),
      pause: v.pipe(
        v.string(),
        v.description(
          'Publication of this item should be temporarily paused. Acceptable values are: - "`ads`" ',
        ),
      ),
      pickupMethod: v.pipe(
        v.string(),
        v.description(
          'The pick up option for the item. Acceptable values are: - "`buy`" - "`reserve`" - "`ship to store`" - "`not supported`" ',
        ),
      ),
      pickupSla: v.pipe(
        v.string(),
        v.description(
          'Item store pickup timeline. Acceptable values are: - "`same day`" - "`next day`" - "`2-day`" - "`3-day`" - "`4-day`" - "`5-day`" - "`6-day`" - "`7-day`" - "`multi-week`" ',
        ),
      ),
      price: v.pipe(PriceSchema, v.description('Price of the item.')),
      productDetails: v.pipe(
        v.array(ProductProductDetailSchema),
        v.description('Technical specification or additional product details.'),
      ),
      productHeight: v.pipe(
        ProductDimensionSchema,
        v.description(
          'The height of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
        ),
      ),
      productHighlights: v.pipe(
        v.array(v.string()),
        v.description('Bullet points describing the most relevant highlights of a product.'),
      ),
      productLength: v.pipe(
        ProductDimensionSchema,
        v.description(
          'The length of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
        ),
      ),
      productTypes: v.pipe(
        v.array(v.string()),
        v.description('Categories of the item (formatted as in product data specification).'),
      ),
      productWeight: v.pipe(
        ProductWeightSchema,
        v.description(
          'The weight of the product in the units provided. The value must be between 0 (exclusive) and 2000 (inclusive).',
        ),
      ),
      productWidth: v.pipe(
        ProductDimensionSchema,
        v.description(
          'The width of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
        ),
      ),
      promotionIds: v.pipe(v.array(v.string()), v.description('The unique ID of a promotion.')),
      salePrice: v.pipe(PriceSchema, v.description('Advertised sale price of the item.')),
      salePriceEffectiveDate: v.pipe(
        v.string(),
        v.description(
          'Date range during which the item is on sale (see product data specification ).',
        ),
      ),
      sellOnGoogleQuantity: v.pipe(
        v.string(),
        v.description(
          'The quantity of the product that is available for selling on Google. Supported only for online products.',
        ),
      ),
      shipping: v.pipe(v.array(ProductShippingSchema), v.description('Shipping rules.')),
      shippingHeight: v.pipe(
        ProductShippingDimensionSchema,
        v.description('Height of the item for shipping.'),
      ),
      shippingLabel: v.pipe(
        v.string(),
        v.description(
          'The shipping label of the product, used to group product in account-level shipping rules.',
        ),
      ),
      shippingLength: v.pipe(
        ProductShippingDimensionSchema,
        v.description('Length of the item for shipping.'),
      ),
      shippingWeight: v.pipe(
        ProductShippingWeightSchema,
        v.description('Weight of the item for shipping.'),
      ),
      shippingWidth: v.pipe(
        ProductShippingDimensionSchema,
        v.description('Width of the item for shipping.'),
      ),
      shoppingAdsExcludedCountries: v.pipe(
        v.array(v.string()),
        v.description(
          'List of country codes (ISO 3166-1 alpha-2) to exclude the offer from Shopping Ads destination. Countries from this list are removed from countries configured in MC feed settings.',
        ),
      ),
      sizeSystem: v.pipe(
        v.string(),
        v.description('System in which the size is specified. Recommended for apparel items.'),
      ),
      sizeType: v.pipe(
        v.string(),
        v.description('The cut of the item. Recommended for apparel items.'),
      ),
      sizes: v.pipe(
        v.array(v.string()),
        v.description(
          'Size of the item. Only one value is allowed. For variants with different sizes, insert a separate product for each size with the same `itemGroupId` value (see size definition).',
        ),
      ),
      source: v.pipe(
        v.string(),
        v.description(
          'The source of the offer, that is, how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
        ),
      ),
      subscriptionCost: v.pipe(
        ProductSubscriptionCostSchema,
        v.description(
          'Number of periods (months or years) and amount of payment per period for an item with an associated subscription contract.',
        ),
      ),
      targetCountry: v.pipe(
        v.string(),
        v.description("Required. The CLDR territory code for the item's country of sale."),
      ),
      taxCategory: v.pipe(
        v.string(),
        v.description(
          'The tax category of the product, used to configure detailed tax nexus in account-level tax settings.',
        ),
      ),
      taxes: v.pipe(v.array(ProductTaxSchema), v.description('Tax information.')),
      title: v.pipe(v.string(), v.description('Title of the item.')),
      transitTimeLabel: v.pipe(
        v.string(),
        v.description(
          'The transit time label of the product, used to group product in account-level transit time tables.',
        ),
      ),
      unitPricingBaseMeasure: v.pipe(
        ProductUnitPricingBaseMeasureSchema,
        v.description('The preference of the denominator of the unit price.'),
      ),
      unitPricingMeasure: v.pipe(
        ProductUnitPricingMeasureSchema,
        v.description('The measure and dimension of an item.'),
      ),
    }),
  ),
  v.description(
    ' Required product attributes are primarily defined by the product data specification. See the Product Data Specification Help Center article for information. Product data. After inserting, updating, or deleting a product, it may take several minutes before changes take effect.',
  ),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const ProductClusterSchema = v.pipe(
  v.partial(
    v.object({
      brand: v.pipe(v.string(), v.description('Brand of the product cluster.')),
      brandInventoryStatus: v.pipe(
        v.picklist([
          'INVENTORY_STATUS_UNSPECIFIED',
          'IN_STOCK',
          'OUT_OF_STOCK',
          'NOT_IN_INVENTORY',
        ]),
        v.description(
          "Tells if there is at least one product of the brand currently `IN_STOCK` in your product feed across multiple countries, all products are `OUT_OF_STOCK` in your product feed, or `NOT_IN_INVENTORY`. The field doesn't take the Best Sellers report country filter into account.",
        ),
      ),
      categoryL1: v.pipe(
        v.string(),
        v.description(
          "Product category (1st level) of the product cluster, represented in Google's product taxonomy.",
        ),
      ),
      categoryL2: v.pipe(
        v.string(),
        v.description(
          "Product category (2nd level) of the product cluster, represented in Google's product taxonomy.",
        ),
      ),
      categoryL3: v.pipe(
        v.string(),
        v.description(
          "Product category (3rd level) of the product cluster, represented in Google's product taxonomy.",
        ),
      ),
      categoryL4: v.pipe(
        v.string(),
        v.description(
          "Product category (4th level) of the product cluster, represented in Google's product taxonomy.",
        ),
      ),
      categoryL5: v.pipe(
        v.string(),
        v.description(
          "Product category (5th level) of the product cluster, represented in Google's product taxonomy.",
        ),
      ),
      inventoryStatus: v.pipe(
        v.picklist([
          'INVENTORY_STATUS_UNSPECIFIED',
          'IN_STOCK',
          'OUT_OF_STOCK',
          'NOT_IN_INVENTORY',
        ]),
        v.description(
          "Tells whether the product cluster is `IN_STOCK` in your product feed across multiple countries, `OUT_OF_STOCK` in your product feed, or `NOT_IN_INVENTORY` at all. The field doesn't take the Best Sellers report country filter into account.",
        ),
      ),
      title: v.pipe(v.string(), v.description('Title of the product cluster.')),
      variantGtins: v.pipe(
        v.array(v.string()),
        v.description('GTINs of example variants of the product cluster.'),
      ),
    }),
  ),
  v.description(
    "Product cluster fields. A product cluster is a grouping for different offers that represent the same product. Values are only set for fields requested explicitly in the request's search query.",
  ),
)

export type ProductCluster = v.InferOutput<typeof ProductClusterSchema>

export const ProductDeliveryTimeAreaDeliveryTimeDeliveryTimeSchema = v.pipe(
  v.partial(
    v.object({
      maxHandlingTimeDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. The maximum number of business days (inclusive) between when an order is placed and when the product ships. If a product ships in the same day, set this value to 0.',
        ),
      ),
      maxTransitTimeDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. The maximum number of business days (inclusive) between when the product ships and when the product is delivered.',
        ),
      ),
      minHandlingTimeDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. The minimum number of business days (inclusive) between when an order is placed and when the product ships. If a product ships in the same day, set this value to 0.',
        ),
      ),
      minTransitTimeDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. The minimum number of business days (inclusive) between when the product ships and when the product is delivered.',
        ),
      ),
    }),
  ),
  v.description('A delivery time for this product.'),
)

export type ProductDeliveryTimeAreaDeliveryTimeDeliveryTime = v.InferOutput<
  typeof ProductDeliveryTimeAreaDeliveryTimeDeliveryTimeSchema
>

export const ProductDeliveryTimeAreaDeliveryTimeSchema = v.pipe(
  v.partial(
    v.object({
      deliveryArea: v.pipe(
        DeliveryAreaSchema,
        v.description(
          'Required. The delivery area associated with `deliveryTime` for this product.',
        ),
      ),
      deliveryTime: v.pipe(
        ProductDeliveryTimeAreaDeliveryTimeDeliveryTimeSchema,
        v.description(
          'Required. The delivery time associated with `deliveryArea` for this product.',
        ),
      ),
    }),
  ),
  v.description('A pairing of `DeliveryArea` associated with a `DeliveryTime` for this product.'),
)

export type ProductDeliveryTimeAreaDeliveryTime = v.InferOutput<
  typeof ProductDeliveryTimeAreaDeliveryTimeSchema
>

export const ProductIdSchema = v.pipe(
  v.partial(
    v.object({
      productId: v.pipe(
        v.string(),
        v.description(
          'The Content API ID of the product, in the form `channel:contentLanguage:targetCountry:offerId`.',
        ),
      ),
    }),
  ),
  v.description('The Content API ID of the product.'),
)

export type ProductId = v.InferOutput<typeof ProductIdSchema>

export const ProductDeliveryTimeSchema = v.pipe(
  v.partial(
    v.object({
      areaDeliveryTimes: v.pipe(
        v.array(ProductDeliveryTimeAreaDeliveryTimeSchema),
        v.description(
          'Required. A set of associations between `DeliveryArea` and `DeliveryTime` entries. The total number of `areaDeliveryTimes` can be at most 100.',
        ),
      ),
      productId: v.pipe(ProductIdSchema, v.description('Required. The `id` of the product.')),
    }),
  ),
  v.description(
    'The estimated days to deliver a product after an order is placed. Only authorized shipping signals partners working with a merchant can use this resource. Merchants should use the [`products`](https://developers.google.com/shopping-content/reference/rest/v2.1/products#productshipping) resource instead.',
  ),
)

export type ProductDeliveryTime = v.InferOutput<typeof ProductDeliveryTimeSchema>

export const ProductStatusDestinationStatusSchema = v.partial(
  v.object({
    approvedCountries: v.pipe(
      v.array(v.string()),
      v.description('List of country codes (ISO 3166-1 alpha-2) where the offer is approved.'),
    ),
    destination: v.pipe(v.string(), v.description('The name of the destination')),
    disapprovedCountries: v.pipe(
      v.array(v.string()),
      v.description('List of country codes (ISO 3166-1 alpha-2) where the offer is disapproved.'),
    ),
    pendingCountries: v.pipe(
      v.array(v.string()),
      v.description(
        'List of country codes (ISO 3166-1 alpha-2) where the offer is pending approval.',
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description('Destination approval status in `targetCountry` of the offer.'),
    ),
  }),
)

export type ProductStatusDestinationStatus = v.InferOutput<
  typeof ProductStatusDestinationStatusSchema
>

export const ProductStatusItemLevelIssueSchema = v.partial(
  v.object({
    applicableCountries: v.pipe(
      v.array(v.string()),
      v.description('List of country codes (ISO 3166-1 alpha-2) where issue applies to the offer.'),
    ),
    attributeName: v.pipe(
      v.string(),
      v.description("The attribute's name, if the issue is caused by a single attribute."),
    ),
    code: v.pipe(v.string(), v.description('The error code of the issue.')),
    description: v.pipe(v.string(), v.description('A short issue description in English.')),
    destination: v.pipe(v.string(), v.description('The destination the issue applies to.')),
    detail: v.pipe(v.string(), v.description('A detailed issue description in English.')),
    documentation: v.pipe(
      v.string(),
      v.description('The URL of a web page to help with resolving this issue.'),
    ),
    resolution: v.pipe(
      v.string(),
      v.description('Whether the issue can be resolved by the merchant.'),
    ),
    servability: v.pipe(v.string(), v.description('How this issue affects serving of the offer.')),
  }),
)

export type ProductStatusItemLevelIssue = v.InferOutput<typeof ProductStatusItemLevelIssueSchema>

export const ProductStatusSchema = v.pipe(
  v.partial(
    v.object({
      creationDate: v.pipe(
        v.string(),
        v.description('Date on which the item has been created, in ISO 8601 format.'),
      ),
      destinationStatuses: v.pipe(
        v.array(ProductStatusDestinationStatusSchema),
        v.description('The intended destinations for the product.'),
      ),
      googleExpirationDate: v.pipe(
        v.string(),
        v.description('Date on which the item expires in Google Shopping, in ISO 8601 format.'),
      ),
      itemLevelIssues: v.pipe(
        v.array(ProductStatusItemLevelIssueSchema),
        v.description('A list of all issues associated with the product.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#productStatus`"',
        ),
      ),
      lastUpdateDate: v.pipe(
        v.string(),
        v.description('Date on which the item has been last updated, in ISO 8601 format.'),
      ),
      link: v.pipe(v.string(), v.description('The link to the product.')),
      productId: v.pipe(
        v.string(),
        v.description('The ID of the product for which status is reported.'),
      ),
      title: v.pipe(v.string(), v.description('The title of the product.')),
    }),
  ),
  v.description(
    'The status of a product, that is, information about a product computed asynchronously.',
  ),
)

export type ProductStatus = v.InferOutput<typeof ProductStatusSchema>

export const ProductViewItemIssueItemIssueTypeSchema = v.pipe(
  v.partial(
    v.object({
      canonicalAttribute: v.pipe(
        v.string(),
        v.description('Canonical attribute name for attribute-specific issues.'),
      ),
    }),
  ),
  v.description('Type of the item issue.'),
)

export type ProductViewItemIssueItemIssueType = v.InferOutput<
  typeof ProductViewItemIssueItemIssueTypeSchema
>

export const ProductViewItemIssueIssueSeverityPerDestinationSchema = v.pipe(
  v.partial(
    v.object({
      demotedCountries: v.pipe(
        v.array(v.string()),
        v.description('List of demoted countries in the destination.'),
      ),
      destination: v.pipe(v.string(), v.description('Issue destination.')),
      disapprovedCountries: v.pipe(
        v.array(v.string()),
        v.description('List of disapproved countries in the destination.'),
      ),
    }),
  ),
  v.description('Issue severity for all affected regions in a destination.'),
)

export type ProductViewItemIssueIssueSeverityPerDestination = v.InferOutput<
  typeof ProductViewItemIssueIssueSeverityPerDestinationSchema
>

export const ProductViewItemIssueItemIssueSeveritySchema = v.pipe(
  v.partial(
    v.object({
      aggregatedSeverity: v.pipe(
        v.picklist(['AGGREGATED_ISSUE_SEVERITY_UNSPECIFIED', 'DISAPPROVED', 'DEMOTED', 'PENDING']),
        v.description('Severity of an issue aggregated for destination.'),
      ),
      severityPerDestination: v.pipe(
        v.array(ProductViewItemIssueIssueSeverityPerDestinationSchema),
        v.description('Item issue severity for every destination.'),
      ),
    }),
  ),
  v.description('Severity of an issue per destination in a region, and aggregated severity.'),
)

export type ProductViewItemIssueItemIssueSeverity = v.InferOutput<
  typeof ProductViewItemIssueItemIssueSeveritySchema
>

export const ProductViewItemIssueSchema = v.pipe(
  v.partial(
    v.object({
      issueType: v.pipe(ProductViewItemIssueItemIssueTypeSchema, v.description('Item issue type.')),
      resolution: v.pipe(
        v.picklist(['UNKNOWN', 'MERCHANT_ACTION', 'PENDING_PROCESSING']),
        v.description('Item issue resolution.'),
      ),
      severity: v.pipe(
        ProductViewItemIssueItemIssueSeveritySchema,
        v.description('Item issue severity.'),
      ),
    }),
  ),
  v.description('Item issue associated with the product.'),
)

export type ProductViewItemIssue = v.InferOutput<typeof ProductViewItemIssueSchema>

export const ProductViewSchema = v.pipe(
  v.partial(
    v.object({
      aggregatedDestinationStatus: v.pipe(
        v.picklist([
          'AGGREGATED_STATUS_UNSPECIFIED',
          'NOT_ELIGIBLE_OR_DISAPPROVED',
          'PENDING',
          'ELIGIBLE_LIMITED',
          'ELIGIBLE',
        ]),
        v.description('Aggregated destination status.'),
      ),
      availability: v.pipe(v.string(), v.description('Availability of the product.')),
      brand: v.pipe(v.string(), v.description('Brand of the product.')),
      categoryL1: v.pipe(
        v.string(),
        v.description(
          "First level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
        ),
      ),
      categoryL2: v.pipe(
        v.string(),
        v.description(
          "Second level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
        ),
      ),
      categoryL3: v.pipe(
        v.string(),
        v.description(
          "Third level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
        ),
      ),
      categoryL4: v.pipe(
        v.string(),
        v.description(
          "Fourth level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
        ),
      ),
      categoryL5: v.pipe(
        v.string(),
        v.description(
          "Fifth level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
        ),
      ),
      channel: v.pipe(
        v.picklist(['CHANNEL_UNSPECIFIED', 'LOCAL', 'ONLINE']),
        v.description('Channel of the product (online versus local).'),
      ),
      condition: v.pipe(v.string(), v.description('Condition of the product.')),
      creationTime: v.pipe(
        v.string(),
        v.description('The time the merchant created the product in timestamp seconds.'),
      ),
      currencyCode: v.pipe(
        v.string(),
        v.description(
          'Product price currency code (for example, ISO 4217). Absent if product price is not available.',
        ),
      ),
      expirationDate: v.pipe(
        DateSchema,
        v.description('Expiration date for the product. Specified on insertion.'),
      ),
      gtin: v.pipe(v.array(v.string()), v.description('GTIN of the product.')),
      id: v.pipe(
        v.string(),
        v.description(
          'The REST ID of the product, in the form of channel:contentLanguage:targetCountry:offerId. Content API methods that operate on products take this as their productId parameter. Should always be included in the SELECT clause.',
        ),
      ),
      itemGroupId: v.pipe(
        v.string(),
        v.description('Item group ID provided by the merchant for grouping variants together.'),
      ),
      itemIssues: v.pipe(
        v.array(ProductViewItemIssueSchema),
        v.description('List of item issues for the product.'),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description('Language code of the product in BCP 47 format.'),
      ),
      offerId: v.pipe(v.string(), v.description('Merchant-provided id of the product.')),
      priceMicros: v.pipe(
        v.string(),
        v.description(
          'Product price specified as micros (1 millionth of a standard unit, 1 USD = 1000000 micros) in the product currency. Absent in case the information about the price of the product is not available.',
        ),
      ),
      productTypeL1: v.pipe(
        v.string(),
        v.description(
          "First level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
        ),
      ),
      productTypeL2: v.pipe(
        v.string(),
        v.description(
          "Second level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
        ),
      ),
      productTypeL3: v.pipe(
        v.string(),
        v.description(
          "Third level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
        ),
      ),
      productTypeL4: v.pipe(
        v.string(),
        v.description(
          "Fourth level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
        ),
      ),
      productTypeL5: v.pipe(
        v.string(),
        v.description(
          "Fifth level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
        ),
      ),
      shippingLabel: v.pipe(
        v.string(),
        v.description('The normalized shipping label specified in the feed'),
      ),
      title: v.pipe(v.string(), v.description('Title of the product.')),
    }),
  ),
  v.description(
    "Product fields. Values are only set for fields requested explicitly in the request's search query.",
  ),
)

export type ProductView = v.InferOutput<typeof ProductViewSchema>

export const ProductsCustomBatchRequestEntrySchema = v.pipe(
  v.partial(
    v.object({
      batchId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('An entry ID, unique within the batch request.'),
      ),
      feedId: v.pipe(
        v.string(),
        v.description(
          'The Content API Supplemental Feed ID. If present then product insertion or deletion applies to a supplemental feed instead of primary Content API feed.',
        ),
      ),
      merchantId: v.pipe(v.string(), v.description('The ID of the managing account.')),
      method: v.pipe(
        v.string(),
        v.description(
          'The method of the batch entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" - "`update`" ',
        ),
      ),
      product: v.pipe(
        ProductSchema,
        v.description(
          "The product to insert or update. Only required if the method is `insert` or `update`. If the `update` method is used with `updateMask` only to delete a field, then this isn't required. For example, setting `salePrice` on the `updateMask` and not providing a `product` will result in an existing sale price on the product specified by `productId` being deleted.",
        ),
      ),
      productId: v.pipe(
        v.string(),
        v.description(
          'The ID of the product to get or mutate. Only defined if the method is `get`, `delete`, or `update`.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'The comma-separated list of product attributes to be updated. Example: `"title,salePrice"`. Attributes specified in the update mask without a value specified in the body will be deleted from the product. *You must specify the update mask to delete attributes.* Only top-level product attributes can be updated. If not defined, product attributes with set values will be updated and other attributes will stay unchanged. Only defined if the method is `update`.',
        ),
      ),
    }),
  ),
  v.description('A batch entry encoding a single non-batch products request.'),
)

export type ProductsCustomBatchRequestEntry = v.InferOutput<
  typeof ProductsCustomBatchRequestEntrySchema
>

export const ProductsCustomBatchRequestSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(ProductsCustomBatchRequestEntrySchema),
      v.description('The request entries to be processed in the batch.'),
    ),
  }),
)

export type ProductsCustomBatchRequest = v.InferOutput<typeof ProductsCustomBatchRequestSchema>

export const ProductsCustomBatchResponseEntrySchema = v.pipe(
  v.partial(
    v.object({
      batchId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The ID of the request entry this entry responds to.'),
      ),
      errors: v.pipe(
        ErrorsSchema,
        v.description(
          'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#productsCustomBatchResponseEntry`"',
        ),
      ),
      product: v.pipe(
        ProductSchema,
        v.description(
          'The inserted product. Only defined if the method is `insert` and if the request was successful.',
        ),
      ),
    }),
  ),
  v.description('A batch entry encoding a single non-batch products response.'),
)

export type ProductsCustomBatchResponseEntry = v.InferOutput<
  typeof ProductsCustomBatchResponseEntrySchema
>

export const ProductsCustomBatchResponseSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(ProductsCustomBatchResponseEntrySchema),
      v.description('The result of the execution of the batch requests.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#productsCustomBatchResponse`".',
      ),
    ),
  }),
)

export type ProductsCustomBatchResponse = v.InferOutput<typeof ProductsCustomBatchResponseSchema>

export const ProductsListResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#productsListResponse`".',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description('The token for the retrieval of the next page of products.'),
    ),
    resources: v.array(ProductSchema),
  }),
)

export type ProductsListResponse = v.InferOutput<typeof ProductsListResponseSchema>

export const ProductstatusesCustomBatchRequestEntrySchema = v.pipe(
  v.partial(
    v.object({
      batchId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('An entry ID, unique within the batch request.'),
      ),
      destinations: v.pipe(
        v.array(v.string()),
        v.description(
          'If set, only issues for the specified destinations are returned, otherwise only issues for the Shopping destination.',
        ),
      ),
      includeAttributes: v.pipe(
        v.boolean(),
        v.description(
          'Deprecated: Setting this field has no effect and attributes are never included.',
        ),
      ),
      merchantId: v.pipe(v.string(), v.description('The ID of the managing account.')),
      method: v.pipe(
        v.string(),
        v.description('The method of the batch entry. Acceptable values are: - "`get`" '),
      ),
      productId: v.pipe(v.string(), v.description('The ID of the product whose status to get.')),
    }),
  ),
  v.description('A batch entry encoding a single non-batch productstatuses request.'),
)

export type ProductstatusesCustomBatchRequestEntry = v.InferOutput<
  typeof ProductstatusesCustomBatchRequestEntrySchema
>

export const ProductstatusesCustomBatchRequestSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(ProductstatusesCustomBatchRequestEntrySchema),
      v.description('The request entries to be processed in the batch.'),
    ),
  }),
)

export type ProductstatusesCustomBatchRequest = v.InferOutput<
  typeof ProductstatusesCustomBatchRequestSchema
>

export const ProductstatusesCustomBatchResponseEntrySchema = v.pipe(
  v.partial(
    v.object({
      batchId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The ID of the request entry this entry responds to.'),
      ),
      errors: v.pipe(
        ErrorsSchema,
        v.description(
          'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#productstatusesCustomBatchResponseEntry`"',
        ),
      ),
      productStatus: v.pipe(
        ProductStatusSchema,
        v.description('The requested product status. Only defined if the request was successful.'),
      ),
    }),
  ),
  v.description('A batch entry encoding a single non-batch productstatuses response.'),
)

export type ProductstatusesCustomBatchResponseEntry = v.InferOutput<
  typeof ProductstatusesCustomBatchResponseEntrySchema
>

export const ProductstatusesCustomBatchResponseSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(ProductstatusesCustomBatchResponseEntrySchema),
      v.description('The result of the execution of the batch requests.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#productstatusesCustomBatchResponse`".',
      ),
    ),
  }),
)

export type ProductstatusesCustomBatchResponse = v.InferOutput<
  typeof ProductstatusesCustomBatchResponseSchema
>

export const ProductstatusesListResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#productstatusesListResponse`".',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description('The token for the retrieval of the next page of products statuses.'),
    ),
    resources: v.array(ProductStatusSchema),
  }),
)

export type ProductstatusesListResponse = v.InferOutput<typeof ProductstatusesListResponseSchema>

export const TimePeriodSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(v.string(), v.description('The ending timestamp.')),
      startTime: v.pipe(v.string(), v.description('The starting timestamp.')),
    }),
  ),
  v.description('A message that represents a time period.'),
)

export type TimePeriod = v.InferOutput<typeof TimePeriodSchema>

export const PromotionPromotionStatusDestinationStatusSchema = v.pipe(
  v.partial(
    v.object({
      destination: v.pipe(v.string(), v.description('The name of the destination.')),
      status: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'IN_REVIEW',
          'REJECTED',
          'LIVE',
          'STOPPED',
          'EXPIRED',
          'PENDING',
        ]),
        v.description('The status for the specified destination.'),
      ),
    }),
  ),
  v.description('The destination status of the promotion.'),
)

export type PromotionPromotionStatusDestinationStatus = v.InferOutput<
  typeof PromotionPromotionStatusDestinationStatusSchema
>

export const PromotionPromotionStatusPromotionIssueSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.string(), v.description('Code of the issue.')),
      detail: v.pipe(v.string(), v.description('Explanation of the issue.')),
    }),
  ),
  v.description('The issue associated with the promotion.'),
)

export type PromotionPromotionStatusPromotionIssue = v.InferOutput<
  typeof PromotionPromotionStatusPromotionIssueSchema
>

export const PromotionPromotionStatusSchema = v.pipe(
  v.partial(
    v.object({
      creationDate: v.pipe(
        v.string(),
        v.description(
          'Date on which the promotion has been created in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
        ),
      ),
      destinationStatuses: v.pipe(
        v.array(PromotionPromotionStatusDestinationStatusSchema),
        v.description('The intended destinations for the promotion.'),
      ),
      lastUpdateDate: v.pipe(
        v.string(),
        v.description(
          'Date on which the promotion status has been last updated in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
        ),
      ),
      promotionIssue: v.pipe(
        v.array(PromotionPromotionStatusPromotionIssueSchema),
        v.description('A list of issues associated with the promotion.'),
      ),
    }),
  ),
  v.description('The status of the promotion.'),
)

export type PromotionPromotionStatus = v.InferOutput<typeof PromotionPromotionStatusSchema>

export const PromotionSchema = v.pipe(
  v.partial(
    v.object({
      brand: v.pipe(
        v.array(v.string()),
        v.description('Product filter by brand for the promotion.'),
      ),
      brandExclusion: v.pipe(
        v.array(v.string()),
        v.description('Product filter by brand exclusion for the promotion.'),
      ),
      contentLanguage: v.pipe(
        v.string(),
        v.description(
          'Required. The content language used as part of the unique identifier. `en` content language is available for all target countries. `fr` content language is available for `CA` and `FR` target countries. `de` content language is available for `DE` target country. `nl` content language is available for `NL` target country. `it` content language is available for `IT` target country. `pt` content language is available for `BR` target country. `ja` content language is available for `JP` target country. `ko` content language is available for `KR` target country.',
        ),
      ),
      couponValueType: v.pipe(
        v.picklist([
          'COUPON_VALUE_TYPE_UNSPECIFIED',
          'MONEY_OFF',
          'PERCENT_OFF',
          'BUY_M_GET_N_MONEY_OFF',
          'BUY_M_GET_N_PERCENT_OFF',
          'BUY_M_GET_MONEY_OFF',
          'BUY_M_GET_PERCENT_OFF',
          'FREE_GIFT',
          'FREE_GIFT_WITH_VALUE',
          'FREE_GIFT_WITH_ITEM_ID',
          'FREE_SHIPPING_STANDARD',
          'FREE_SHIPPING_OVERNIGHT',
          'FREE_SHIPPING_TWO_DAY',
        ]),
        v.description('Required. Coupon value type for the promotion.'),
      ),
      freeGiftDescription: v.pipe(
        v.string(),
        v.description('Free gift description for the promotion.'),
      ),
      freeGiftItemId: v.pipe(v.string(), v.description('Free gift item ID for the promotion.')),
      freeGiftValue: v.pipe(PriceAmountSchema, v.description('Free gift value for the promotion.')),
      genericRedemptionCode: v.pipe(
        v.string(),
        v.description(
          'Generic redemption code for the promotion. To be used with the `offerType` field.',
        ),
      ),
      getThisQuantityDiscounted: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of items discounted in the promotion.'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Required. Output only. The REST promotion ID to uniquely identify the promotion. Content API methods that operate on promotions take this as their `promotionId` parameter. The REST ID for a promotion is of the form channel:contentLanguage:targetCountry:promotionId The `channel` field has a value of `"online"`, `"in_store"`, or `"online_in_store"`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      itemGroupId: v.pipe(
        v.array(v.string()),
        v.description('Product filter by item group ID for the promotion.'),
      ),
      itemGroupIdExclusion: v.pipe(
        v.array(v.string()),
        v.description('Product filter by item group ID exclusion for the promotion.'),
      ),
      itemId: v.pipe(
        v.array(v.string()),
        v.description('Product filter by item ID for the promotion.'),
      ),
      itemIdExclusion: v.pipe(
        v.array(v.string()),
        v.description('Product filter by item ID exclusion for the promotion.'),
      ),
      limitQuantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum purchase quantity for the promotion.'),
      ),
      limitValue: v.pipe(
        PriceAmountSchema,
        v.description('Maximum purchase value for the promotion.'),
      ),
      longTitle: v.pipe(v.string(), v.description('Required. Long title for the promotion.')),
      minimumPurchaseAmount: v.pipe(
        PriceAmountSchema,
        v.description('Minimum purchase amount for the promotion.'),
      ),
      minimumPurchaseQuantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Minimum purchase quantity for the promotion.'),
      ),
      moneyBudget: v.pipe(PriceAmountSchema, v.description('Cost cap for the promotion.')),
      moneyOffAmount: v.pipe(
        PriceAmountSchema,
        v.description('The money off amount offered in the promotion.'),
      ),
      offerType: v.pipe(
        v.picklist(['OFFER_TYPE_UNSPECIFIED', 'NO_CODE', 'GENERIC_CODE']),
        v.description('Required. Type of the promotion.'),
      ),
      orderLimit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Order limit for the promotion.'),
      ),
      percentOff: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The percentage discount offered in the promotion.'),
      ),
      productApplicability: v.pipe(
        v.picklist(['PRODUCT_APPLICABILITY_UNSPECIFIED', 'ALL_PRODUCTS', 'SPECIFIC_PRODUCTS']),
        v.description(
          'Required. Applicability of the promotion to either all products or only specific products.',
        ),
      ),
      productType: v.pipe(
        v.array(v.string()),
        v.description('Product filter by product type for the promotion.'),
      ),
      productTypeExclusion: v.pipe(
        v.array(v.string()),
        v.description('Product filter by product type exclusion for the promotion.'),
      ),
      promotionDestinationIds: v.pipe(
        v.array(v.string()),
        v.description('Destination ID for the promotion.'),
      ),
      promotionDisplayDates: v.pipe(
        v.string(),
        v.description(
          'String representation of the promotion display dates. Deprecated. Use `promotion_display_time_period` instead.',
        ),
      ),
      promotionDisplayTimePeriod: v.pipe(
        TimePeriodSchema,
        v.description("`TimePeriod` representation of the promotion's display dates."),
      ),
      promotionEffectiveDates: v.pipe(
        v.string(),
        v.description(
          'String representation of the promotion effective dates. Deprecated. Use `promotion_effective_time_period` instead.',
        ),
      ),
      promotionEffectiveTimePeriod: v.pipe(
        TimePeriodSchema,
        v.description("Required. `TimePeriod` representation of the promotion's effective dates."),
      ),
      promotionId: v.pipe(
        v.string(),
        v.description(
          'Required. The user provided promotion ID to uniquely identify the promotion.',
        ),
      ),
      promotionStatus: v.pipe(
        PromotionPromotionStatusSchema,
        v.description('Output only. The current status of the promotion.'),
        v.metadata({ readOnly: true }),
      ),
      promotionUrl: v.pipe(
        v.string(),
        v.description(
          "URL to the page on the merchant's site where the promotion shows. Local Inventory ads promotions throw an error if no promo url is included. URL is used to confirm that the promotion is valid and can be redeemed.",
        ),
      ),
      redemptionChannel: v.pipe(
        v.array(v.picklist(['REDEMPTION_CHANNEL_UNSPECIFIED', 'IN_STORE', 'ONLINE'])),
        v.description(
          'Required. Redemption channel for the promotion. At least one channel is required.',
        ),
      ),
      shippingServiceNames: v.pipe(
        v.array(v.string()),
        v.description('Shipping service names for the promotion.'),
      ),
      storeApplicability: v.pipe(
        v.picklist(['STORE_APPLICABILITY_UNSPECIFIED', 'ALL_STORES', 'SPECIFIC_STORES']),
        v.description(
          'Whether the promotion applies to all stores, or only specified stores. Local Inventory ads promotions throw an error if no store applicability is included. An INVALID_ARGUMENT error is thrown if store_applicability is set to ALL_STORES and store_code or score_code_exclusion is set to a value.',
        ),
      ),
      storeCode: v.pipe(
        v.array(v.string()),
        v.description('Store codes to include for the promotion.'),
      ),
      storeCodeExclusion: v.pipe(
        v.array(v.string()),
        v.description('Store codes to exclude for the promotion.'),
      ),
      targetCountry: v.pipe(
        v.string(),
        v.description(
          'Required. The target country used as part of the unique identifier. Can be `AU`, `CA`, `DE`, `FR`, `GB`, `IN`, `US`, `BR`, `ES`, `NL`, `JP`, `IT` or `KR`.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a promotion. See the following articles for more details. * [Promotions feed specification](https://support.google.com/merchants/answer/2906014) * [Local promotions feed specification](https://support.google.com/merchants/answer/10146130) * [Promotions on Buy on Google product data specification](https://support.google.com/merchants/answer/9173673)',
  ),
)

export type Promotion = v.InferOutput<typeof PromotionSchema>

export const PubsubNotificationSettingsSchema = v.pipe(
  v.partial(
    v.object({
      cloudTopicName: v.pipe(
        v.string(),
        v.description('Cloud pub/sub topic to which notifications are sent (read-only).'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#pubsubNotificationSettings`"',
        ),
      ),
      registeredEvents: v.pipe(
        v.array(v.string()),
        v.description('List of event types. Acceptable values are: - "`orderPendingShipment`" '),
      ),
    }),
  ),
  v.description(
    'Settings for Pub/Sub notifications, all methods require that the caller is a direct user of the merchant center account.',
  ),
)

export type PubsubNotificationSettings = v.InferOutput<typeof PubsubNotificationSettingsSchema>

export const ValueSchema = v.pipe(
  v.partial(
    v.object({
      carrierRateName: v.pipe(
        v.string(),
        v.description(
          'The name of a carrier rate referring to a carrier rate defined in the same rate group. Can only be set if all other fields are not set.',
        ),
      ),
      flatRate: v.pipe(
        PriceSchema,
        v.description('A flat rate. Can only be set if all other fields are not set.'),
      ),
      noShipping: v.pipe(
        v.boolean(),
        v.description(
          "If true, then the product can't ship. Must be true when set, can only be set if all other fields are not set.",
        ),
      ),
      pricePercentage: v.pipe(
        v.string(),
        v.description(
          'A percentage of the price represented as a number in decimal notation (for example, `"5.4"`). Can only be set if all other fields are not set.',
        ),
      ),
      subtableName: v.pipe(
        v.string(),
        v.description(
          'The name of a subtable. Can only be set in table cells (not for single values), and only if all other fields are not set.',
        ),
      ),
    }),
  ),
  v.description(
    "The single value of a rate group or the value of a rate group table's cell. Exactly one of `noShipping`, `flatRate`, `pricePercentage`, `carrierRateName`, `subtableName` must be set.",
  ),
)

export type Value = v.InferOutput<typeof ValueSchema>

export const RowSchema = v.partial(
  v.object({
    cells: v.pipe(
      v.array(ValueSchema),
      v.description(
        'The list of cells that constitute the row. Must have the same length as `columnHeaders` for two-dimensional tables, a length of 1 for one-dimensional tables. Required.',
      ),
    ),
  }),
)

export type Row = v.InferOutput<typeof RowSchema>

export const TableSchema = v.partial(
  v.object({
    columnHeaders: v.pipe(
      HeadersSchema,
      v.description(
        "Headers of the table's columns. Optional: if not set then the table has only one dimension.",
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the table. Required for subtables, ignored for the main table.'),
    ),
    rowHeaders: v.pipe(HeadersSchema, v.description("Headers of the table's rows. Required.")),
    rows: v.pipe(
      v.array(RowSchema),
      v.description(
        'The list of rows that constitute the table. Must have the same length as `rowHeaders`. Required.',
      ),
    ),
  }),
)

export type Table = v.InferOutput<typeof TableSchema>

export const RateGroupSchema = v.partial(
  v.object({
    applicableShippingLabels: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of shipping labels defining the products to which this rate group applies to. This is a disjunction: only one of the labels has to match for the rate group to apply. May only be empty for the last rate group of a service. Required.',
      ),
    ),
    carrierRates: v.pipe(
      v.array(CarrierRateSchema),
      v.description(
        'A list of carrier rates that can be referred to by `mainTable` or `singleValue`.',
      ),
    ),
    mainTable: v.pipe(
      TableSchema,
      v.description(
        'A table defining the rate group, when `singleValue` is not expressive enough. Can only be set if `singleValue` is not set.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the rate group. Optional. If set has to be unique within shipping service.',
      ),
    ),
    singleValue: v.pipe(
      ValueSchema,
      v.description(
        'The value of the rate group (for example, flat rate $10). Can only be set if `mainTable` and `subtables` are not set.',
      ),
    ),
    subtables: v.pipe(
      v.array(TableSchema),
      v.description(
        'A list of subtables referred to by `mainTable`. Can only be set if `mainTable` is set.',
      ),
    ),
  }),
)

export type RateGroup = v.InferOutput<typeof RateGroupSchema>

export const RegionalInventorySchema = v.pipe(
  v.partial(
    v.object({
      availability: v.pipe(v.string(), v.description('The availability of the product.')),
      customAttributes: v.pipe(
        v.array(CustomAttributeSchema),
        v.description(
          'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#regionalInventory`".',
        ),
      ),
      price: v.pipe(PriceSchema, v.description('The price of the product.')),
      regionId: v.pipe(v.string(), v.description('The ID uniquely identifying each region.')),
      salePrice: v.pipe(
        PriceSchema,
        v.description(
          'The sale price of the product. Mandatory if `sale_price_effective_date` is defined.',
        ),
      ),
      salePriceEffectiveDate: v.pipe(
        v.string(),
        v.description(
          "A date range represented by a pair of ISO 8601 dates separated by a space, comma, or slash. Both dates might be specified as 'null' if undecided.",
        ),
      ),
    }),
  ),
  v.description(
    'Regional inventory resource. contains the regional name and all attributes which are overridden for the specified region.',
  ),
)

export type RegionalInventory = v.InferOutput<typeof RegionalInventorySchema>

export const RegionalinventoryCustomBatchRequestEntrySchema = v.pipe(
  v.partial(
    v.object({
      batchId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('An entry ID, unique within the batch request.'),
      ),
      merchantId: v.pipe(v.string(), v.description('The ID of the managing account.')),
      method: v.pipe(
        v.string(),
        v.description('Method of the batch request entry. Acceptable values are: - "`insert`" '),
      ),
      productId: v.pipe(
        v.string(),
        v.description('The ID of the product for which to update price and availability.'),
      ),
      regionalInventory: v.pipe(
        RegionalInventorySchema,
        v.description('Price and availability of the product.'),
      ),
    }),
  ),
  v.description('A batch entry encoding a single non-batch regional inventory request.'),
)

export type RegionalinventoryCustomBatchRequestEntry = v.InferOutput<
  typeof RegionalinventoryCustomBatchRequestEntrySchema
>

export const RegionalinventoryCustomBatchRequestSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(RegionalinventoryCustomBatchRequestEntrySchema),
      v.description('The request entries to be processed in the batch.'),
    ),
  }),
)

export type RegionalinventoryCustomBatchRequest = v.InferOutput<
  typeof RegionalinventoryCustomBatchRequestSchema
>

export const RegionalinventoryCustomBatchResponseEntrySchema = v.pipe(
  v.partial(
    v.object({
      batchId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The ID of the request entry this entry responds to.'),
      ),
      errors: v.pipe(
        ErrorsSchema,
        v.description(
          'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#regionalinventoryCustomBatchResponseEntry`".',
        ),
      ),
      regionalInventory: v.pipe(
        RegionalInventorySchema,
        v.description('Price and availability of the product.'),
      ),
    }),
  ),
  v.description('A batch entry encoding a single non-batch regional inventory response.'),
)

export type RegionalinventoryCustomBatchResponseEntry = v.InferOutput<
  typeof RegionalinventoryCustomBatchResponseEntrySchema
>

export const RegionalinventoryCustomBatchResponseSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(RegionalinventoryCustomBatchResponseEntrySchema),
      v.description('The result of the execution of the batch requests.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#regionalinventoryCustomBatchResponse`".',
      ),
    ),
  }),
)

export type RegionalinventoryCustomBatchResponse = v.InferOutput<
  typeof RegionalinventoryCustomBatchResponseSchema
>

export const ReportInteractionRequestSchema = v.pipe(
  v.partial(
    v.object({
      interactionType: v.pipe(
        v.picklist(['INTERACTION_TYPE_UNSPECIFIED', 'INTERACTION_CLICK']),
        v.description(
          'Required. Type of the interaction that is reported, for example INTERACTION_CLICK.',
        ),
      ),
      responseToken: v.pipe(
        v.string(),
        v.description('Required. Token of the response when recommendation was returned.'),
      ),
      subtype: v.pipe(
        v.string(),
        v.description(
          'Optional. Subtype of the recommendations this interaction happened on. This field must be set only to the value that is returned by {@link `RecommendationsService.GenerateRecommendations`} call.',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Required. Type of the recommendations on which this interaction happened. This field must be set only to the value that is returned by {@link `GenerateRecommendationsResponse`} call.',
        ),
      ),
    }),
  ),
  v.description('Request to report interactions on a recommendation.'),
)

export type ReportInteractionRequest = v.InferOutput<typeof ReportInteractionRequestSchema>

export const SegmentsSchema = v.pipe(
  v.partial(
    v.object({
      brand: v.pipe(v.string(), v.description('Brand of the product.')),
      categoryL1: v.pipe(
        v.string(),
        v.description(
          "[Product category (1st level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
        ),
      ),
      categoryL2: v.pipe(
        v.string(),
        v.description(
          "[Product category (2nd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
        ),
      ),
      categoryL3: v.pipe(
        v.string(),
        v.description(
          "[Product category (3rd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
        ),
      ),
      categoryL4: v.pipe(
        v.string(),
        v.description(
          "[Product category (4th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
        ),
      ),
      categoryL5: v.pipe(
        v.string(),
        v.description(
          "[Product category (5th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
        ),
      ),
      currencyCode: v.pipe(
        v.string(),
        v.description(
          'Currency in which price metrics are represented, for example, if you select `ordered_item_sales_micros`, the returned value will be represented by this currency.',
        ),
      ),
      customLabel0: v.pipe(
        v.string(),
        v.description('Custom label 0 for custom grouping of products.'),
      ),
      customLabel1: v.pipe(
        v.string(),
        v.description('Custom label 1 for custom grouping of products.'),
      ),
      customLabel2: v.pipe(
        v.string(),
        v.description('Custom label 2 for custom grouping of products.'),
      ),
      customLabel3: v.pipe(
        v.string(),
        v.description('Custom label 3 for custom grouping of products.'),
      ),
      customLabel4: v.pipe(
        v.string(),
        v.description('Custom label 4 for custom grouping of products.'),
      ),
      customerCountryCode: v.pipe(
        v.string(),
        v.description(
          "Code of the country where the customer is located at the time of the event. Represented in the ISO 3166 format. If the customer country cannot be determined, a special 'ZZ' code is returned.",
        ),
      ),
      date: v.pipe(
        DateSchema,
        v.description('Date in the merchant timezone to which metrics apply.'),
      ),
      offerId: v.pipe(v.string(), v.description('Merchant-provided id of the product.')),
      productTypeL1: v.pipe(
        v.string(),
        v.description(
          "[Product type (1st level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
        ),
      ),
      productTypeL2: v.pipe(
        v.string(),
        v.description(
          "[Product type (2nd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
        ),
      ),
      productTypeL3: v.pipe(
        v.string(),
        v.description(
          "[Product type (3rd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
        ),
      ),
      productTypeL4: v.pipe(
        v.string(),
        v.description(
          "[Product type (4th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
        ),
      ),
      productTypeL5: v.pipe(
        v.string(),
        v.description(
          "[Product type (5th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
        ),
      ),
      program: v.pipe(
        v.picklist([
          'PROGRAM_UNSPECIFIED',
          'SHOPPING_ADS',
          'FREE_PRODUCT_LISTING',
          'FREE_LOCAL_PRODUCT_LISTING',
          'BUY_ON_GOOGLE_LISTING',
        ]),
        v.description('Program to which metrics apply, for example, Free Product Listing.'),
      ),
      title: v.pipe(v.string(), v.description('Title of the product.')),
      week: v.pipe(
        DateSchema,
        v.description(
          'First day of the week (Monday) of the metrics date in the merchant timezone.',
        ),
      ),
    }),
  ),
  v.description(
    "Dimensions according to which metrics are segmented in the response. Values of product dimensions, such as `offer_id`, reflect the state of a product at the time of the corresponding event, for example, impression or order. Segment fields cannot be selected in queries without also selecting at least one metric field. Values are only set for dimensions requested explicitly in the request's search query.",
  ),
)

export type Segments = v.InferOutput<typeof SegmentsSchema>

export const ReportRowSchema = v.pipe(
  v.partial(
    v.object({
      bestSellers: v.pipe(
        BestSellersSchema,
        v.description(
          'Best sellers fields requested by the merchant in the query. Field values are only set if the merchant queries `BestSellersProductClusterView` or `BestSellersBrandView`.',
        ),
      ),
      brand: v.pipe(
        BrandSchema,
        v.description(
          'Brand fields requested by the merchant in the query. Field values are only set if the merchant queries `BestSellersBrandView`.',
        ),
      ),
      metrics: v.pipe(
        MetricsSchema,
        v.description(
          'Metrics requested by the merchant in the query. Metric values are only set for metrics requested explicitly in the query.',
        ),
      ),
      priceCompetitiveness: v.pipe(
        PriceCompetitivenessSchema,
        v.description(
          'Price competitiveness fields requested by the merchant in the query. Field values are only set if the merchant queries `PriceCompetitivenessProductView`.',
        ),
      ),
      priceInsights: v.pipe(
        PriceInsightsSchema,
        v.description(
          'Price insights fields requested by the merchant in the query. Field values are only set if the merchant queries `PriceInsightsProductView`.',
        ),
      ),
      productCluster: v.pipe(
        ProductClusterSchema,
        v.description(
          'Product cluster fields requested by the merchant in the query. Field values are only set if the merchant queries `BestSellersProductClusterView`.',
        ),
      ),
      productView: v.pipe(
        ProductViewSchema,
        v.description(
          'Product fields requested by the merchant in the query. Field values are only set if the merchant queries `ProductView`.',
        ),
      ),
      segments: v.pipe(
        SegmentsSchema,
        v.description(
          'Segmentation dimensions requested by the merchant in the query. Dimension values are only set for dimensions requested explicitly in the query.',
        ),
      ),
    }),
  ),
  v.description('Result row returned from the search query.'),
)

export type ReportRow = v.InferOutput<typeof ReportRowSchema>

export const RequestPhoneVerificationRequestSchema = v.pipe(
  v.partial(
    v.object({
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Language code [IETF BCP 47 syntax](https://tools.ietf.org/html/bcp47) (for example, en-US). Language code is used to provide localized `SMS` and `PHONE_CALL`. Default language used is en-US if not provided.',
        ),
      ),
      phoneNumber: v.pipe(v.string(), v.description('Phone number to be verified.')),
      phoneRegionCode: v.pipe(
        v.string(),
        v.description(
          'Required. Two letter country code for the phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes.',
        ),
      ),
      phoneVerificationMethod: v.pipe(
        v.picklist(['PHONE_VERIFICATION_METHOD_UNSPECIFIED', 'SMS', 'PHONE_CALL']),
        v.description('Verification method to receive verification code.'),
      ),
    }),
  ),
  v.description('Request message for the RequestPhoneVerification method.'),
)

export type RequestPhoneVerificationRequest = v.InferOutput<
  typeof RequestPhoneVerificationRequestSchema
>

export const RequestPhoneVerificationResponseSchema = v.pipe(
  v.partial(
    v.object({
      verificationId: v.pipe(
        v.string(),
        v.description('The verification ID to use in subsequent calls to `verifyphonenumber`.'),
      ),
    }),
  ),
  v.description('Response message for the RequestPhoneVerification method.'),
)

export type RequestPhoneVerificationResponse = v.InferOutput<
  typeof RequestPhoneVerificationResponseSchema
>

export const RequestReviewBuyOnGoogleProgramRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for the RequestReviewProgram method.'),
)

export type RequestReviewBuyOnGoogleProgramRequest = v.InferOutput<
  typeof RequestReviewBuyOnGoogleProgramRequestSchema
>

export const RequestReviewFreeListingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      regionCode: v.pipe(
        v.string(),
        v.description(
          'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
        ),
      ),
    }),
  ),
  v.description('Request message for the RequestReviewFreeListings Program method.'),
)

export type RequestReviewFreeListingsRequest = v.InferOutput<
  typeof RequestReviewFreeListingsRequestSchema
>

export const RequestReviewShoppingAdsRequestSchema = v.pipe(
  v.partial(
    v.object({
      regionCode: v.pipe(
        v.string(),
        v.description(
          'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
        ),
      ),
    }),
  ),
  v.description('Request message for the RequestReviewShoppingAds program method.'),
)

export type RequestReviewShoppingAdsRequest = v.InferOutput<
  typeof RequestReviewShoppingAdsRequestSchema
>

export const ReturnAddressAddressSchema = v.partial(
  v.object({
    country: v.pipe(v.string(), v.description('CLDR country code (for example, "US").')),
    locality: v.pipe(
      v.string(),
      v.description(
        'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
      ),
    ),
    postalCode: v.pipe(v.string(), v.description('Postal code or ZIP (for example, "94043").')),
    recipientName: v.pipe(
      v.string(),
      v.description('Name of the recipient to address returns to.'),
    ),
    region: v.pipe(
      v.string(),
      v.description(
        'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
      ),
    ),
    streetAddress: v.pipe(
      v.array(v.string()),
      v.description(
        'Street-level part of the address. May be up to two lines, each line specified as an array element.',
      ),
    ),
  }),
)

export type ReturnAddressAddress = v.InferOutput<typeof ReturnAddressAddressSchema>

export const ReturnAddressSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(ReturnAddressAddressSchema, v.description('Required. The address.')),
      country: v.pipe(
        v.string(),
        v.description('Required. The country of sale where the return address is applicable.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#returnAddress`"',
        ),
      ),
      label: v.pipe(
        v.string(),
        v.description(
          'Required. The user-defined label of the return address. For the default address, use the label "default".',
        ),
      ),
      phoneNumber: v.pipe(
        v.string(),
        v.description("Required. The merchant's contact phone number regarding the return."),
      ),
      returnAddressId: v.pipe(v.string(), v.description('Return address ID generated by Google.')),
    }),
  ),
  v.description('Return address resource.'),
)

export type ReturnAddress = v.InferOutput<typeof ReturnAddressSchema>

export const ReturnPolicyPolicySchema = v.partial(
  v.object({
    lastReturnDate: v.pipe(
      v.string(),
      v.description(
        'Required. Last day for returning the items. In ISO 8601 format. When specifying the return window like this, set the policy type to "lastReturnDate". Use this for seasonal overrides only.',
      ),
    ),
    numberOfDays: v.pipe(
      v.string(),
      v.description(
        'The number of days items can be returned after delivery, where one day is defined to be 24 hours after the delivery timestamp. When specifying the return window like this, set the policy type to "numberOfDaysAfterDelivery". Acceptable values are 30, 45, 60, 90, 100, 180, 270 and 365 for the default policy. Additional policies further allow 14, 15, 21 and 28 days, but note that for most items a minimum of 30 days is required for returns. Exceptions may be made for electronics. A policy of less than 30 days can only be applied to those items.',
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'Policy type. Use "lastReturnDate" for seasonal overrides only. Note that for most items a minimum of 30 days is required for returns. Exceptions may be made for electronics or non-returnable items such as food, perishables, and living things. A policy of less than 30 days can only be applied to those items. Acceptable values are: - "`lastReturnDate`" - "`lifetimeReturns`" - "`noReturns`" - "`numberOfDaysAfterDelivery`" ',
      ),
    ),
  }),
)

export type ReturnPolicyPolicy = v.InferOutput<typeof ReturnPolicyPolicySchema>

export const ReturnPolicySeasonalOverrideSchema = v.partial(
  v.object({
    endDate: v.pipe(
      v.string(),
      v.description('Required. Last day on which the override applies. In ISO 8601 format.'),
    ),
    name: v.pipe(
      v.string(),
      v.description('Required. The name of the seasonal override as shown in Merchant Center.'),
    ),
    policy: v.pipe(
      ReturnPolicyPolicySchema,
      v.description('Required. The policy which is in effect during that time.'),
    ),
    startDate: v.pipe(
      v.string(),
      v.description('Required. First day on which the override applies. In ISO 8601 format.'),
    ),
  }),
)

export type ReturnPolicySeasonalOverride = v.InferOutput<typeof ReturnPolicySeasonalOverrideSchema>

export const ReturnPolicySchema = v.pipe(
  v.partial(
    v.object({
      country: v.pipe(
        v.string(),
        v.description('Required. The country of sale where the return policy is applicable.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#returnPolicy`"',
        ),
      ),
      label: v.pipe(
        v.string(),
        v.description(
          'Required. The user-defined label of the return policy. For the default policy, use the label "default".',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Required. The name of the policy as shown in Merchant Center.'),
      ),
      nonFreeReturnReasons: v.pipe(
        v.array(v.string()),
        v.description('Return reasons that will incur return fees.'),
      ),
      policy: v.pipe(ReturnPolicyPolicySchema, v.description('Required. The policy.')),
      returnPolicyId: v.pipe(v.string(), v.description('Return policy ID generated by Google.')),
      returnShippingFee: v.pipe(
        PriceSchema,
        v.description('The return shipping fee that will apply to non free return reasons.'),
      ),
      seasonalOverrides: v.pipe(
        v.array(ReturnPolicySeasonalOverrideSchema),
        v.description('An optional list of seasonal overrides.'),
      ),
    }),
  ),
  v.description('Return policy resource.'),
)

export type ReturnPolicy = v.InferOutput<typeof ReturnPolicySchema>

export const ReturnShippingLabelSchema = v.pipe(
  v.partial(
    v.object({
      carrier: v.pipe(v.string(), v.description('Name of the carrier.')),
      labelUri: v.pipe(
        v.string(),
        v.description('The URL for the return shipping label in PDF format'),
      ),
      trackingId: v.pipe(v.string(), v.description('The tracking id of this return label.')),
    }),
  ),
  v.description('Return shipping label for a Buy on Google merchant-managed return.'),
)

export type ReturnShippingLabel = v.InferOutput<typeof ReturnShippingLabelSchema>

export const ReturnaddressCustomBatchRequestEntrySchema = v.partial(
  v.object({
    batchId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('An entry ID, unique within the batch request.'),
    ),
    merchantId: v.pipe(v.string(), v.description('The Merchant Center account ID.')),
    method: v.pipe(
      v.string(),
      v.description(
        'Method of the batch request entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" ',
      ),
    ),
    returnAddress: v.pipe(
      ReturnAddressSchema,
      v.description(
        'The return address to submit. This should be set only if the method is `insert`.',
      ),
    ),
    returnAddressId: v.pipe(
      v.string(),
      v.description(
        'The return address ID. This should be set only if the method is `delete` or `get`.',
      ),
    ),
  }),
)

export type ReturnaddressCustomBatchRequestEntry = v.InferOutput<
  typeof ReturnaddressCustomBatchRequestEntrySchema
>

export const ReturnaddressCustomBatchRequestSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(ReturnaddressCustomBatchRequestEntrySchema),
      v.description('The request entries to be processed in the batch.'),
    ),
  }),
)

export type ReturnaddressCustomBatchRequest = v.InferOutput<
  typeof ReturnaddressCustomBatchRequestSchema
>

export const ReturnaddressCustomBatchResponseEntrySchema = v.partial(
  v.object({
    batchId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('The ID of the request entry to which this entry responds.'),
    ),
    errors: v.pipe(
      ErrorsSchema,
      v.description('A list of errors defined if, and only if, the request failed.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnaddressCustomBatchResponseEntry`"',
      ),
    ),
    returnAddress: v.pipe(ReturnAddressSchema, v.description('The retrieved return address.')),
  }),
)

export type ReturnaddressCustomBatchResponseEntry = v.InferOutput<
  typeof ReturnaddressCustomBatchResponseEntrySchema
>

export const ReturnaddressCustomBatchResponseSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(ReturnaddressCustomBatchResponseEntrySchema),
      v.description('The result of the execution of the batch requests.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnaddressCustomBatchResponse`".',
      ),
    ),
  }),
)

export type ReturnaddressCustomBatchResponse = v.InferOutput<
  typeof ReturnaddressCustomBatchResponseSchema
>

export const ReturnaddressListResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnaddressListResponse`".',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description('The token for the retrieval of the next page of addresses.'),
    ),
    resources: v.array(ReturnAddressSchema),
  }),
)

export type ReturnaddressListResponse = v.InferOutput<typeof ReturnaddressListResponseSchema>

export const ReturnpolicyCustomBatchRequestEntrySchema = v.partial(
  v.object({
    batchId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('An entry ID, unique within the batch request.'),
    ),
    merchantId: v.pipe(v.string(), v.description('The Merchant Center account ID.')),
    method: v.pipe(
      v.string(),
      v.description(
        'Method of the batch request entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" ',
      ),
    ),
    returnPolicy: v.pipe(
      ReturnPolicySchema,
      v.description(
        'The return policy to submit. This should be set only if the method is `insert`.',
      ),
    ),
    returnPolicyId: v.pipe(
      v.string(),
      v.description(
        'The return policy ID. This should be set only if the method is `delete` or `get`.',
      ),
    ),
  }),
)

export type ReturnpolicyCustomBatchRequestEntry = v.InferOutput<
  typeof ReturnpolicyCustomBatchRequestEntrySchema
>

export const ReturnpolicyCustomBatchRequestSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(ReturnpolicyCustomBatchRequestEntrySchema),
      v.description('The request entries to be processed in the batch.'),
    ),
  }),
)

export type ReturnpolicyCustomBatchRequest = v.InferOutput<
  typeof ReturnpolicyCustomBatchRequestSchema
>

export const ReturnpolicyCustomBatchResponseEntrySchema = v.partial(
  v.object({
    batchId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('The ID of the request entry to which this entry responds.'),
    ),
    errors: v.pipe(
      ErrorsSchema,
      v.description('A list of errors defined if, and only if, the request failed.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnpolicyCustomBatchResponseEntry`"',
      ),
    ),
    returnPolicy: v.pipe(ReturnPolicySchema, v.description('The retrieved return policy.')),
  }),
)

export type ReturnpolicyCustomBatchResponseEntry = v.InferOutput<
  typeof ReturnpolicyCustomBatchResponseEntrySchema
>

export const ReturnpolicyCustomBatchResponseSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(ReturnpolicyCustomBatchResponseEntrySchema),
      v.description('The result of the execution of the batch requests.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnpolicyCustomBatchResponse`".',
      ),
    ),
  }),
)

export type ReturnpolicyCustomBatchResponse = v.InferOutput<
  typeof ReturnpolicyCustomBatchResponseSchema
>

export const ReturnpolicyListResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnpolicyListResponse`".',
      ),
    ),
    resources: v.array(ReturnPolicySchema),
  }),
)

export type ReturnpolicyListResponse = v.InferOutput<typeof ReturnpolicyListResponseSchema>

export const SearchRequestSchema = v.pipe(
  v.partial(
    v.object({
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of ReportRows to retrieve in a single page. Defaults to the maximum of 1000. Values above 1000 are coerced to 1000.',
        ),
      ),
      pageToken: v.pipe(
        v.string(),
        v.description(
          'Token of the page to retrieve. If not specified, the first page of results is returned. In order to request the next page of results, the value obtained from `next_page_token` in the previous response should be used.',
        ),
      ),
      query: v.pipe(
        v.string(),
        v.description(
          'Required. Query that defines performance metrics to retrieve and dimensions according to which the metrics are to be segmented. For details on how to construct your query, see the [Query Language guide](https://developers.google.com/shopping-content/guides/reports/query-language/overview).',
        ),
      ),
    }),
  ),
  v.description('Request message for the ReportService.Search method.'),
)

export type SearchRequest = v.InferOutput<typeof SearchRequestSchema>

export const SearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token which can be sent as `page_token` to retrieve the next page. If omitted, there are no subsequent pages.',
        ),
      ),
      results: v.pipe(
        v.array(ReportRowSchema),
        v.description('Rows that matched the search query.'),
      ),
    }),
  ),
  v.description('Response message for the ReportService.Search method.'),
)

export type SearchResponse = v.InferOutput<typeof SearchResponseSchema>

export const ServiceSchema = v.partial(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description('A boolean exposing the active status of the shipping service. Required.'),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The CLDR code of the currency to which this service applies. Must match that of the prices in rate groups.',
      ),
    ),
    deliveryCountry: v.pipe(
      v.string(),
      v.description(
        'The CLDR territory code of the country to which the service applies. Required.',
      ),
    ),
    deliveryTime: v.pipe(
      DeliveryTimeSchema,
      v.description(
        'Time spent in various aspects from order to the delivery of the product. Required.',
      ),
    ),
    eligibility: v.pipe(
      v.string(),
      v.description(
        'Eligibility for this service. Acceptable values are: - "`All scenarios`" - "`All scenarios except Shopping Actions`" - "`Shopping Actions`" ',
      ),
    ),
    minimumOrderValue: v.pipe(
      PriceSchema,
      v.description(
        'Minimum order value for this service. If set, indicates that customers will have to spend at least this amount. All prices within a service must have the same currency. Cannot be set together with minimum_order_value_table.',
      ),
    ),
    minimumOrderValueTable: v.pipe(
      MinimumOrderValueTableSchema,
      v.description(
        'Table of per store minimum order values for the pickup fulfillment type. Cannot be set together with minimum_order_value.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Free-form name of the service. Must be unique within target account. Required.',
      ),
    ),
    pickupService: v.pipe(
      PickupCarrierServiceSchema,
      v.description(
        'The carrier-service pair delivering items to collection points. The list of supported pickup services can be retrieved through the `getSupportedPickupServices` method. Required if and only if the service delivery type is `pickup`.',
      ),
    ),
    rateGroups: v.pipe(
      v.array(RateGroupSchema),
      v.description(
        'Shipping rate group definitions. Only the last one is allowed to have an empty `applicableShippingLabels`, which means "everything else". The other `applicableShippingLabels` must not overlap.',
      ),
    ),
    shipmentType: v.pipe(
      v.string(),
      v.description(
        'Type of locations this service ships orders to. Acceptable values are: - "`delivery`" - "`pickup`" ',
      ),
    ),
  }),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const SettlementReportSchema = v.pipe(
  v.partial(
    v.object({
      endDate: v.pipe(
        v.string(),
        v.description(
          'The end date on which all transactions are included in the report, in ISO 8601 format.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#settlementReport`"',
        ),
      ),
      previousBalance: v.pipe(
        PriceSchema,
        v.description(
          'The residual amount from the previous invoice. This is set only if the previous invoices are not paid because of negative balance.',
        ),
      ),
      settlementId: v.pipe(v.string(), v.description('The ID of the settlement report.')),
      startDate: v.pipe(
        v.string(),
        v.description(
          'The start date on which all transactions are included in the report, in ISO 8601 format.',
        ),
      ),
      transferAmount: v.pipe(PriceSchema, v.description('The money due to the merchant.')),
      transferDate: v.pipe(
        v.string(),
        v.description(
          'Date on which transfer for this payment was initiated by Google, in ISO 8601 format.',
        ),
      ),
      transferIds: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of bank identifiers used for the transfer. For example, Trace ID for Federal Automated Clearing House (ACH). This may also be known as the Wire ID.',
        ),
      ),
    }),
  ),
  v.description(
    ' Settlement reports detail order-level and item-level credits and debits between you and Google.',
  ),
)

export type SettlementReport = v.InferOutput<typeof SettlementReportSchema>

export const SettlementTransactionAmountCommissionSchema = v.partial(
  v.object({
    category: v.pipe(
      v.string(),
      v.description(
        'The category of the commission. Acceptable values are: - "`animalsAndPetSupplies`" - "`dogCatFoodAndCatLitter`" - "`apparelAndAccessories`" - "`shoesHandbagsAndSunglasses`" - "`costumesAndAccessories`" - "`jewelry`" - "`watches`" - "`hobbiesArtsAndCrafts`" - "`homeAndGarden`" - "`entertainmentCollectibles`" - "`collectibleCoins`" - "`sportsCollectibles`" - "`sportingGoods`" - "`toysAndGames`" - "`musicalInstruments`" - "`giftCards`" - "`babyAndToddler`" - "`babyFoodWipesAndDiapers`" - "`businessAndIndustrial`" - "`camerasOpticsAndPhotography`" - "`consumerElectronics`" - "`electronicsAccessories`" - "`personalComputers`" - "`videoGameConsoles`" - "`foodAndGrocery`" - "`beverages`" - "`tobaccoProducts`" - "`furniture`" - "`hardware`" - "`buildingMaterials`" - "`tools`" - "`healthAndPersonalCare`" - "`beauty`" - "`householdSupplies`" - "`kitchenAndDining`" - "`majorAppliances`" - "`luggageAndBags`" - "`media`" - "`officeSupplies`" - "`softwareAndVideoGames`" - "`vehiclePartsAndAccessories`" - "`vehicleTiresAndWheels`" - "`vehicles`" - "`everythingElse`" ',
      ),
    ),
    rate: v.pipe(v.string(), v.description('Rate of the commission in percentage.')),
  }),
)

export type SettlementTransactionAmountCommission = v.InferOutput<
  typeof SettlementTransactionAmountCommissionSchema
>

export const SettlementTransactionAmountSchema = v.partial(
  v.object({
    commission: SettlementTransactionAmountCommissionSchema,
    description: v.pipe(
      v.string(),
      v.description(
        'The description of the event. Acceptable values are: - "`taxWithhold`" - "`principal`" - "`principalAdjustment`" - "`shippingFee`" - "`merchantRemittedSalesTax`" - "`googleRemittedSalesTax`" - "`merchantCoupon`" - "`merchantCouponTax`" - "`merchantRemittedDisposalTax`" - "`googleRemittedDisposalTax`" - "`merchantRemittedRedemptionFee`" - "`googleRemittedRedemptionFee`" - "`eeeEcoFee`" - "`furnitureEcoFee`" - "`copyPrivateFee`" - "`eeeEcoFeeCommission`" - "`furnitureEcoFeeCommission`" - "`copyPrivateFeeCommission`" - "`principalRefund`" - "`principalRefundTax`" - "`itemCommission`" - "`adjustmentCommission`" - "`shippingFeeCommission`" - "`commissionRefund`" - "`damaged`" - "`damagedOrDefectiveItem`" - "`expiredItem`" - "`faultyItem`" - "`incorrectItemReceived`" - "`itemMissing`" - "`qualityNotExpected`" - "`receivedTooLate`" - "`storePackageMissing`" - "`transitPackageMissing`" - "`unsuccessfulDeliveryUndeliverable`" - "`wrongChargeInStore`" - "`wrongItem`" - "`returns`" - "`undeliverable`" - "`issueRelatedRefundAndReplacementAmountDescription`" - "`refundFromMerchant`" - "`returnLabelShippingFee`" - "`lumpSumCorrection`" - "`pspFee`" - "`principalRefundDoesNotFit`" - "`principalRefundOrderedWrongItem`" - "`principalRefundQualityNotExpected`" - "`principalRefundBetterPriceFound`" - "`principalRefundNoLongerNeeded`" - "`principalRefundChangedMind`" - "`principalRefundReceivedTooLate`" - "`principalRefundIncorrectItemReceived`" - "`principalRefundDamagedOrDefectiveItem`" - "`principalRefundDidNotMatchDescription`" - "`principalRefundExpiredItem`" ',
      ),
    ),
    transactionAmount: v.pipe(
      PriceSchema,
      v.description('The amount that contributes to the line item price.'),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of the amount. Acceptable values are: - "`itemPrice`" - "`orderPrice`" - "`refund`" - "`earlyRefund`" - "`courtesyRefund`" - "`returnRefund`" - "`returnLabelShippingFeeAmount`" - "`lumpSumCorrectionAmount`" ',
      ),
    ),
  }),
)

export type SettlementTransactionAmount = v.InferOutput<typeof SettlementTransactionAmountSchema>

export const SettlementTransactionIdentifiersSchema = v.partial(
  v.object({
    adjustmentId: v.pipe(
      v.string(),
      v.description("The identifier of the adjustments, if it's available."),
    ),
    merchantOrderId: v.pipe(v.string(), v.description('The merchant provided order ID.')),
    orderItemId: v.pipe(v.string(), v.description('The identifier of the item.')),
    settlementEntryId: v.pipe(
      v.string(),
      v.description('The unique ID of the settlement transaction entry.'),
    ),
    shipmentIds: v.pipe(v.array(v.string()), v.description('The shipment ids for the item.')),
    transactionId: v.pipe(v.string(), v.description('The Google transaction ID.')),
  }),
)

export type SettlementTransactionIdentifiers = v.InferOutput<
  typeof SettlementTransactionIdentifiersSchema
>

export const SettlementTransactionTransactionSchema = v.partial(
  v.object({
    postDate: v.pipe(
      v.string(),
      v.description('The time on which the event occurred in ISO 8601 format.'),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of the transaction that occurred. Acceptable values are: - "`order`" - "`reversal`" - "`orderRefund`" - "`reversalRefund`" - "`issueRelatedRefundAndReplacement`" - "`returnLabelShippingFeeTransaction`" - "`reversalIssueRelatedRefundAndReplacement`" - "`reversalReturnLabelShippingFeeTransaction`" - "`lumpSumCorrectionTransaction`" ',
      ),
    ),
  }),
)

export type SettlementTransactionTransaction = v.InferOutput<
  typeof SettlementTransactionTransactionSchema
>

export const SettlementTransactionSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        SettlementTransactionAmountSchema,
        v.description('The amount for the transaction.'),
      ),
      identifiers: v.pipe(
        SettlementTransactionIdentifiersSchema,
        v.description('Identifiers of the transaction.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#settlementTransaction`"',
        ),
      ),
      transaction: v.pipe(
        SettlementTransactionTransactionSchema,
        v.description('Details of the transaction.'),
      ),
    }),
  ),
  v.description('Settlement transactions give a detailed breakdown of the settlement report.'),
)

export type SettlementTransaction = v.InferOutput<typeof SettlementTransactionSchema>

export const SettlementreportsListResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#settlementreportsListResponse`".',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description('The token for the retrieval of the next page of returns.'),
    ),
    resources: v.array(SettlementReportSchema),
  }),
)

export type SettlementreportsListResponse = v.InferOutput<
  typeof SettlementreportsListResponseSchema
>

export const SettlementtransactionsListResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#settlementtransactionsListResponse`".',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description('The token for the retrieval of the next page of returns.'),
    ),
    resources: v.array(SettlementTransactionSchema),
  }),
)

export type SettlementtransactionsListResponse = v.InferOutput<
  typeof SettlementtransactionsListResponseSchema
>

export const WarehouseCutoffTimeSchema = v.partial(
  v.object({
    hour: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Required. Hour (24-hour clock) of the cutoff time until which an order has to be placed to be processed in the same day by the warehouse. Hour is based on the timezone of warehouse.',
      ),
    ),
    minute: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Required. Minute of the cutoff time until which an order has to be placed to be processed in the same day by the warehouse. Minute is based on the timezone of warehouse.',
      ),
    ),
  }),
)

export type WarehouseCutoffTime = v.InferOutput<typeof WarehouseCutoffTimeSchema>

export const WarehouseSchema = v.pipe(
  v.partial(
    v.object({
      businessDayConfig: v.pipe(
        BusinessDayConfigSchema,
        v.description(
          'Business days of the warehouse. If not set, will be Monday to Friday by default.',
        ),
      ),
      cutoffTime: v.pipe(
        WarehouseCutoffTimeSchema,
        v.description(
          'Required. The latest time of day that an order can be accepted and begin processing. Later orders will be processed in the next day. The time is based on the warehouse postal code.',
        ),
      ),
      handlingDays: v.pipe(
        v.string(),
        v.description(
          'Required. The number of days it takes for this warehouse to pack up and ship an item. This is on the warehouse level, but can be overridden on the offer level based on the attributes of an item.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Required. The name of the warehouse. Must be unique within account.'),
      ),
      shippingAddress: v.pipe(
        AddressSchema,
        v.description('Required. Shipping address of the warehouse.'),
      ),
    }),
  ),
  v.description('A fulfillment warehouse, which stores and handles inventory.'),
)

export type Warehouse = v.InferOutput<typeof WarehouseSchema>

export const ShippingSettingsSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description(
          'The ID of the account to which these account shipping settings belong. Ignored upon update, always present in get request responses.',
        ),
      ),
      postalCodeGroups: v.pipe(
        v.array(PostalCodeGroupSchema),
        v.description(
          'A list of postal code groups that can be referred to in `services`. Optional.',
        ),
      ),
      services: v.pipe(
        v.array(ServiceSchema),
        v.description("The target account's list of services. Optional."),
      ),
      warehouses: v.pipe(
        v.array(WarehouseSchema),
        v.description('Optional. A list of warehouses which can be referred to in `services`.'),
      ),
    }),
  ),
  v.description(
    "The merchant account's shipping settings. All methods except getsupportedcarriers and getsupportedholidays require the admin role.",
  ),
)

export type ShippingSettings = v.InferOutput<typeof ShippingSettingsSchema>

export const ShippingsettingsCustomBatchRequestEntrySchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description('The ID of the account for which to get/update account shipping settings.'),
      ),
      batchId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('An entry ID, unique within the batch request.'),
      ),
      merchantId: v.pipe(v.string(), v.description('The ID of the managing account.')),
      method: v.pipe(
        v.string(),
        v.description(
          'The method of the batch entry. Acceptable values are: - "`get`" - "`update`" ',
        ),
      ),
      shippingSettings: v.pipe(
        ShippingSettingsSchema,
        v.description(
          'The account shipping settings to update. Only defined if the method is `update`.',
        ),
      ),
    }),
  ),
  v.description('A batch entry encoding a single non-batch shippingsettings request.'),
)

export type ShippingsettingsCustomBatchRequestEntry = v.InferOutput<
  typeof ShippingsettingsCustomBatchRequestEntrySchema
>

export const ShippingsettingsCustomBatchRequestSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(ShippingsettingsCustomBatchRequestEntrySchema),
      v.description('The request entries to be processed in the batch.'),
    ),
  }),
)

export type ShippingsettingsCustomBatchRequest = v.InferOutput<
  typeof ShippingsettingsCustomBatchRequestSchema
>

export const ShippingsettingsCustomBatchResponseEntrySchema = v.pipe(
  v.partial(
    v.object({
      batchId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The ID of the request entry to which this entry responds.'),
      ),
      errors: v.pipe(
        ErrorsSchema,
        v.description(
          'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsCustomBatchResponseEntry`"',
        ),
      ),
      shippingSettings: v.pipe(
        ShippingSettingsSchema,
        v.description('The retrieved or updated account shipping settings.'),
      ),
    }),
  ),
  v.description('A batch entry encoding a single non-batch shipping settings response.'),
)

export type ShippingsettingsCustomBatchResponseEntry = v.InferOutput<
  typeof ShippingsettingsCustomBatchResponseEntrySchema
>

export const ShippingsettingsCustomBatchResponseSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(ShippingsettingsCustomBatchResponseEntrySchema),
      v.description('The result of the execution of the batch requests.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsCustomBatchResponse`".',
      ),
    ),
  }),
)

export type ShippingsettingsCustomBatchResponse = v.InferOutput<
  typeof ShippingsettingsCustomBatchResponseSchema
>

export const ShippingsettingsGetSupportedCarriersResponseSchema = v.partial(
  v.object({
    carriers: v.pipe(
      v.array(CarriersCarrierSchema),
      v.description('A list of supported carriers. May be empty.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsGetSupportedCarriersResponse`".',
      ),
    ),
  }),
)

export type ShippingsettingsGetSupportedCarriersResponse = v.InferOutput<
  typeof ShippingsettingsGetSupportedCarriersResponseSchema
>

export const ShippingsettingsGetSupportedHolidaysResponseSchema = v.partial(
  v.object({
    holidays: v.pipe(
      v.array(HolidaysHolidaySchema),
      v.description('A list of holidays applicable for delivery guarantees. May be empty.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsGetSupportedHolidaysResponse`".',
      ),
    ),
  }),
)

export type ShippingsettingsGetSupportedHolidaysResponse = v.InferOutput<
  typeof ShippingsettingsGetSupportedHolidaysResponseSchema
>

export const ShippingsettingsGetSupportedPickupServicesResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsGetSupportedPickupServicesResponse`".',
      ),
    ),
    pickupServices: v.pipe(
      v.array(PickupServicesPickupServiceSchema),
      v.description('A list of supported pickup services. May be empty.'),
    ),
  }),
)

export type ShippingsettingsGetSupportedPickupServicesResponse = v.InferOutput<
  typeof ShippingsettingsGetSupportedPickupServicesResponseSchema
>

export const ShippingsettingsListResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsListResponse`".',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description('The token for the retrieval of the next page of shipping settings.'),
    ),
    resources: v.array(ShippingSettingsSchema),
  }),
)

export type ShippingsettingsListResponse = v.InferOutput<typeof ShippingsettingsListResponseSchema>

export const ShoppingAdsProgramStatusReviewIneligibilityReasonDetailsSchema = v.pipe(
  v.partial(
    v.object({
      cooldownTime: v.pipe(
        v.string(),
        v.description(
          'This timestamp represents end of cooldown period for review ineligbility reason `IN_COOLDOWN_PERIOD`.',
        ),
      ),
    }),
  ),
  v.description('Additional details for review ineligibility reasons.'),
)

export type ShoppingAdsProgramStatusReviewIneligibilityReasonDetails = v.InferOutput<
  typeof ShoppingAdsProgramStatusReviewIneligibilityReasonDetailsSchema
>

export const ShoppingAdsProgramStatusRegionStatusSchema = v.pipe(
  v.partial(
    v.object({
      disapprovalDate: v.pipe(
        v.string(),
        v.description(
          'Date by which eligibilityStatus will go from `WARNING` to `DISAPPROVED`. Only visible when your eligibilityStatus is WARNING. In [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DD`.',
        ),
      ),
      eligibilityStatus: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'APPROVED',
          'DISAPPROVED',
          'WARNING',
          'UNDER_REVIEW',
          'PENDING_REVIEW',
          'ONBOARDING',
        ]),
        v.description('Eligibility status of the Shopping Ads program.'),
      ),
      onboardingIssues: v.pipe(
        v.array(v.string()),
        v.description('Issues that must be fixed to be eligible for review.'),
      ),
      regionCodes: v.pipe(
        v.array(v.string()),
        v.description(
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) codes for all the regions with the same `eligibilityStatus` and `reviewEligibility`.',
        ),
      ),
      reviewEligibilityStatus: v.pipe(
        v.picklist(['REVIEW_ELIGIBILITY_UNSPECIFIED', 'ELIGIBLE', 'INELIGIBLE']),
        v.description(
          'If a program is eligible for review in a specific region. Only visible if `eligibilityStatus` is `DISAPPROVED`.',
        ),
      ),
      reviewIneligibilityReason: v.pipe(
        v.picklist([
          'REVIEW_INELIGIBILITY_REASON_UNSPECIFIED',
          'ONBOARDING_ISSUES',
          'NOT_ENOUGH_OFFERS',
          'IN_COOLDOWN_PERIOD',
          'ALREADY_UNDER_REVIEW',
          'NO_REVIEW_REQUIRED',
          'WILL_BE_REVIEWED_AUTOMATICALLY',
          'IS_RETIRED',
          'ALREADY_REVIEWED',
        ]),
        v.description('Review ineligibility reason if account is not eligible for review.'),
      ),
      reviewIneligibilityReasonDescription: v.pipe(
        v.string(),
        v.description(
          'Reason a program in a specific region isn’t eligible for review. Only visible if `reviewEligibilityStatus` is `INELIGIBLE`.',
        ),
      ),
      reviewIneligibilityReasonDetails: v.pipe(
        ShoppingAdsProgramStatusReviewIneligibilityReasonDetailsSchema,
        v.description(
          'Additional information for ineligibility. If `reviewIneligibilityReason` is `IN_COOLDOWN_PERIOD`, a timestamp for the end of the cooldown period is provided.',
        ),
      ),
      reviewIssues: v.pipe(
        v.array(v.string()),
        v.description(
          'Issues evaluated in the review process. Fix all issues before requesting a review.',
        ),
      ),
    }),
  ),
  v.description('Status of program and region.'),
)

export type ShoppingAdsProgramStatusRegionStatus = v.InferOutput<
  typeof ShoppingAdsProgramStatusRegionStatusSchema
>

export const ShoppingAdsProgramStatusSchema = v.pipe(
  v.partial(
    v.object({
      globalState: v.pipe(
        v.picklist(['PROGRAM_STATE_UNSPECIFIED', 'NOT_ENABLED', 'NO_OFFERS_UPLOADED', 'ENABLED']),
        v.description(
          'State of the program. `ENABLED` if there are offers for at least one region.',
        ),
      ),
      regionStatuses: v.pipe(
        v.array(ShoppingAdsProgramStatusRegionStatusSchema),
        v.description(
          'Status of the program in each region. Regions with the same status and review eligibility are grouped together in `regionCodes`.',
        ),
      ),
    }),
  ),
  v.description('Response message for GetShoppingAdsProgramStatus.'),
)

export type ShoppingAdsProgramStatus = v.InferOutput<typeof ShoppingAdsProgramStatusSchema>

export const UndeleteConversionSourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for the UndeleteConversionSource method.'),
)

export type UndeleteConversionSourceRequest = v.InferOutput<
  typeof UndeleteConversionSourceRequestSchema
>

export const VerifyPhoneNumberRequestSchema = v.pipe(
  v.partial(
    v.object({
      phoneVerificationMethod: v.pipe(
        v.picklist(['PHONE_VERIFICATION_METHOD_UNSPECIFIED', 'SMS', 'PHONE_CALL']),
        v.description('Verification method used to receive verification code.'),
      ),
      verificationCode: v.pipe(
        v.string(),
        v.description('The verification code that was sent to the phone number for validation.'),
      ),
      verificationId: v.pipe(
        v.string(),
        v.description('The verification ID returned by `requestphoneverification`.'),
      ),
    }),
  ),
  v.description('Request message for the VerifyPhoneNumber method.'),
)

export type VerifyPhoneNumberRequest = v.InferOutput<typeof VerifyPhoneNumberRequestSchema>

export const VerifyPhoneNumberResponseSchema = v.pipe(
  v.partial(
    v.object({
      verifiedPhoneNumber: v.pipe(
        v.string(),
        v.description(
          'Verified phone number if verification is successful. This phone number can only be replaced by another verified phone number.',
        ),
      ),
    }),
  ),
  v.description('Response message for the VerifyPhoneNumber method.'),
)

export type VerifyPhoneNumberResponse = v.InferOutput<typeof VerifyPhoneNumberResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: AccountsAuthInfoResponseSchema,
})

export const postAccountsBatchHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AccountsCustomBatchRequestSchema,
  response: AccountsCustomBatchResponseSchema,
})

export const postAccountsAccountIdCredentialsHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AccountCredentialsSchema,
  response: AccountCredentialsSchema,
})

export const getAccountsAccountIdLabelsHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListAccountLabelsResponseSchema,
})

export const postAccountsAccountIdLabelsHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AccountLabelSchema,
  response: AccountLabelSchema,
})

export const deleteAccountsAccountIdLabelsLabelIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), labelId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const patchAccountsAccountIdLabelsLabelIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), labelId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AccountLabelSchema,
  response: AccountLabelSchema,
})

export const getAccountsAccountIdReturncarrierHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ListAccountReturnCarrierResponseSchema,
})

export const postAccountsAccountIdReturncarrierHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AccountReturnCarrierSchema,
  response: AccountReturnCarrierSchema,
})

export const deleteAccountsAccountIdReturncarrierCarrierAccountIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), carrierAccountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const patchAccountsAccountIdReturncarrierCarrierAccountIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), carrierAccountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AccountReturnCarrierSchema,
  response: AccountReturnCarrierSchema,
})

export const postAccountstatusesBatchHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AccountstatusesCustomBatchRequestSchema,
  response: AccountstatusesCustomBatchResponseSchema,
})

export const postAccounttaxBatchHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AccounttaxCustomBatchRequestSchema,
  response: AccounttaxCustomBatchResponseSchema,
})

export const postDatafeedsBatchHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DatafeedsCustomBatchRequestSchema,
  response: DatafeedsCustomBatchResponseSchema,
})

export const postDatafeedstatusesBatchHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DatafeedstatusesCustomBatchRequestSchema,
  response: DatafeedstatusesCustomBatchResponseSchema,
})

export const postLiasettingsBatchHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: LiasettingsCustomBatchRequestSchema,
  response: LiasettingsCustomBatchResponseSchema,
})

export const getLiasettingsPosdataprovidersHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: LiasettingsListPosDataProvidersResponseSchema,
})

export const postLocalinventoryBatchHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: LocalinventoryCustomBatchRequestSchema,
  response: LocalinventoryCustomBatchResponseSchema,
})

export const postPosBatchHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PosCustomBatchRequestSchema,
  response: PosCustomBatchResponseSchema,
})

export const postProductsBatchHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ProductsCustomBatchRequestSchema,
  response: ProductsCustomBatchResponseSchema,
})

export const postProductstatusesBatchHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ProductstatusesCustomBatchRequestSchema,
  response: ProductstatusesCustomBatchResponseSchema,
})

export const postRegionalinventoryBatchHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RegionalinventoryCustomBatchRequestSchema,
  response: RegionalinventoryCustomBatchResponseSchema,
})

export const postReturnaddressBatchHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ReturnaddressCustomBatchRequestSchema,
  response: ReturnaddressCustomBatchResponseSchema,
})

export const postReturnpolicyBatchHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ReturnpolicyCustomBatchRequestSchema,
  response: ReturnpolicyCustomBatchResponseSchema,
})

export const postShippingsettingsBatchHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ShippingsettingsCustomBatchRequestSchema,
  response: ShippingsettingsCustomBatchResponseSchema,
})

export const getCssGroupIdCssesHandler = defineHandler({
  param: v.object({ cssGroupId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListCssesResponseSchema,
})

export const getCssGroupIdCssesCssDomainIdHandler = defineHandler({
  param: v.object({ cssGroupId: v.string(), cssDomainId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: CssSchema,
})

export const postCssGroupIdCssesCssDomainIdUpdatelabelsHandler = defineHandler({
  param: v.object({ cssGroupId: v.string(), cssDomainId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: LabelIdsSchema,
  response: CssSchema,
})

export const getMerchantIdAccountsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      label: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.string(),
      pageToken: v.string(),
      view: v.picklist(['MERCHANT', 'CSS']),
    }),
  ),
  response: AccountsListResponseSchema,
})

export const postMerchantIdAccountsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AccountSchema,
  response: AccountSchema,
})

export const getMerchantIdAccountsAccountIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      view: v.picklist(['MERCHANT', 'CSS']),
    }),
  ),
  response: AccountSchema,
})

export const putMerchantIdAccountsAccountIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AccountSchema,
  response: AccountSchema,
})

export const deleteMerchantIdAccountsAccountIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const postMerchantIdAccountsAccountIdClaimwebsiteHandler = defineHandler({
  param: v.object({ merchantId: v.string(), accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      overwrite: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: AccountsClaimWebsiteResponseSchema,
})

export const postMerchantIdAccountsAccountIdLinkHandler = defineHandler({
  param: v.object({ merchantId: v.string(), accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AccountsLinkRequestSchema,
  response: AccountsLinkResponseSchema,
})

export const getMerchantIdAccountsAccountIdListlinksHandler = defineHandler({
  param: v.object({ merchantId: v.string(), accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: AccountsListLinksResponseSchema,
})

export const postMerchantIdAccountsAccountIdRequestphoneverificationHandler = defineHandler({
  param: v.object({ merchantId: v.string(), accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RequestPhoneVerificationRequestSchema,
  response: RequestPhoneVerificationResponseSchema,
})

export const postMerchantIdAccountsAccountIdUpdatelabelsHandler = defineHandler({
  param: v.object({ merchantId: v.string(), accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AccountsUpdateLabelsRequestSchema,
  response: AccountsUpdateLabelsResponseSchema,
})

export const postMerchantIdAccountsAccountIdVerifyphonenumberHandler = defineHandler({
  param: v.object({ merchantId: v.string(), accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: VerifyPhoneNumberRequestSchema,
  response: VerifyPhoneNumberResponseSchema,
})

export const getMerchantIdAccountstatusesHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      destinations: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: AccountstatusesListResponseSchema,
})

export const getMerchantIdAccountstatusesAccountIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      destinations: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: AccountStatusSchema,
})

export const getMerchantIdAccounttaxHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: AccounttaxListResponseSchema,
})

export const getMerchantIdAccounttaxAccountIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: AccountTaxSchema,
})

export const putMerchantIdAccounttaxAccountIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AccountTaxSchema,
  response: AccountTaxSchema,
})

export const getMerchantIdBuyongoogleprogramsRegionCodeHandler = defineHandler({
  param: v.object({ merchantId: v.string(), regionCode: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: BuyOnGoogleProgramStatusSchema,
})

export const patchMerchantIdBuyongoogleprogramsRegionCodeHandler = defineHandler({
  param: v.object({ merchantId: v.string(), regionCode: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: BuyOnGoogleProgramStatusSchema,
  response: BuyOnGoogleProgramStatusSchema,
})

export const postMerchantIdBuyongoogleprogramsRegionCodeActivateHandler = defineHandler({
  param: v.object({ merchantId: v.string(), regionCode: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ActivateBuyOnGoogleProgramRequestSchema,
})

export const postMerchantIdBuyongoogleprogramsRegionCodeOnboardHandler = defineHandler({
  param: v.object({ merchantId: v.string(), regionCode: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OnboardBuyOnGoogleProgramRequestSchema,
})

export const postMerchantIdBuyongoogleprogramsRegionCodePauseHandler = defineHandler({
  param: v.object({ merchantId: v.string(), regionCode: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PauseBuyOnGoogleProgramRequestSchema,
})

export const postMerchantIdBuyongoogleprogramsRegionCodeRequestreviewHandler = defineHandler({
  param: v.object({ merchantId: v.string(), regionCode: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RequestReviewBuyOnGoogleProgramRequestSchema,
})

export const getMerchantIdCollectionsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListCollectionsResponseSchema,
})

export const postMerchantIdCollectionsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CollectionSchema,
  response: CollectionSchema,
})

export const getMerchantIdCollectionsCollectionIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), collectionId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: CollectionSchema,
})

export const deleteMerchantIdCollectionsCollectionIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), collectionId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const getMerchantIdCollectionstatusesHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListCollectionStatusesResponseSchema,
})

export const getMerchantIdCollectionstatusesCollectionIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), collectionId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: CollectionStatusSchema,
})

export const getMerchantIdConversionsourcesHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      showDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ListConversionSourcesResponseSchema,
})

export const postMerchantIdConversionsourcesHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ConversionSourceSchema,
  response: ConversionSourceSchema,
})

export const getMerchantIdConversionsourcesConversionSourceIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), conversionSourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ConversionSourceSchema,
})

export const deleteMerchantIdConversionsourcesConversionSourceIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), conversionSourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const patchMerchantIdConversionsourcesConversionSourceIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), conversionSourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: ConversionSourceSchema,
  response: ConversionSourceSchema,
})

export const postMerchantIdConversionsourcesConversionSourceIdUndeleteHandler = defineHandler({
  param: v.object({ merchantId: v.string(), conversionSourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UndeleteConversionSourceRequestSchema,
})

export const getMerchantIdDatafeedsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: DatafeedsListResponseSchema,
})

export const postMerchantIdDatafeedsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DatafeedSchema,
  response: DatafeedSchema,
})

export const getMerchantIdDatafeedsDatafeedIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), datafeedId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: DatafeedSchema,
})

export const putMerchantIdDatafeedsDatafeedIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), datafeedId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DatafeedSchema,
  response: DatafeedSchema,
})

export const deleteMerchantIdDatafeedsDatafeedIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), datafeedId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const postMerchantIdDatafeedsDatafeedIdFetchNowHandler = defineHandler({
  param: v.object({ merchantId: v.string(), datafeedId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: DatafeedsFetchNowResponseSchema,
})

export const getMerchantIdDatafeedstatusesHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: DatafeedstatusesListResponseSchema,
})

export const getMerchantIdDatafeedstatusesDatafeedIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), datafeedId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      country: v.string(),
      feedLabel: v.string(),
      language: v.string(),
    }),
  ),
  response: DatafeedStatusSchema,
})

export const getMerchantIdFreelistingsprogramHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: FreeListingsProgramStatusSchema,
})

export const postMerchantIdFreelistingsprogramRequestreviewHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RequestReviewFreeListingsRequestSchema,
})

export const getMerchantIdLiasettingsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: LiasettingsListResponseSchema,
})

export const getMerchantIdLiasettingsAccountIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: LiaSettingsSchema,
})

export const putMerchantIdLiasettingsAccountIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: LiaSettingsSchema,
  response: LiaSettingsSchema,
})

export const getMerchantIdLiasettingsAccountIdAccessiblegmbaccountsHandler = defineHandler({
  param: v.object({ merchantId: v.string(), accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: LiasettingsGetAccessibleGmbAccountsResponseSchema,
})

export const postMerchantIdLiasettingsAccountIdRequestgmbaccessHandler = defineHandler({
  param: v.object({ merchantId: v.string(), accountId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    gmbEmail: v.string(),
  }),
  response: LiasettingsRequestGmbAccessResponseSchema,
})

export const postMerchantIdLiasettingsAccountIdRequestinventoryverificationCountryHandler =
  defineHandler({
    param: v.object({ merchantId: v.string(), accountId: v.string(), country: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: LiasettingsRequestInventoryVerificationResponseSchema,
  })

export const postMerchantIdLiasettingsAccountIdSetinventoryverificationcontactHandler =
  defineHandler({
    param: v.object({ merchantId: v.string(), accountId: v.string() }),
    query: v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      country: v.string(),
      language: v.string(),
      contactName: v.string(),
      contactEmail: v.string(),
    }),
    response: LiasettingsSetInventoryVerificationContactResponseSchema,
  })

export const postMerchantIdLiasettingsAccountIdSetposdataproviderHandler = defineHandler({
  param: v.object({ merchantId: v.string(), accountId: v.string() }),
  query: v.object({
    '$.xgafv': v.optional(v.picklist(['1', '2'])),
    access_token: v.optional(v.string()),
    alt: v.optional(v.picklist(['json', 'media', 'proto'])),
    callback: v.optional(v.string()),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    upload_protocol: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    country: v.string(),
    posDataProviderId: v.optional(v.string()),
    posExternalAccountId: v.optional(v.string()),
  }),
  response: LiasettingsSetPosDataProviderResponseSchema,
})

export const postMerchantIdOrderinvoicesOrderIdCreateChargeInvoiceHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OrderinvoicesCreateChargeInvoiceRequestSchema,
  response: OrderinvoicesCreateChargeInvoiceResponseSchema,
})

export const postMerchantIdOrderinvoicesOrderIdCreateRefundInvoiceHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OrderinvoicesCreateRefundInvoiceRequestSchema,
  response: OrderinvoicesCreateRefundInvoiceResponseSchema,
})

export const getMerchantIdOrderreportsDisbursementsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      disbursementEndDate: v.string(),
      disbursementStartDate: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: OrderreportsListDisbursementsResponseSchema,
})

export const getMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsHandler =
  defineHandler({
    param: v.object({ merchantId: v.string(), disbursementId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
        transactionEndDate: v.string(),
        transactionStartDate: v.string(),
      }),
    ),
    response: OrderreportsListTransactionsResponseSchema,
  })

export const getMerchantIdOrderreturnsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      acknowledged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      createdEndDate: v.string(),
      createdStartDate: v.string(),
      googleOrderIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      orderBy: v.picklist(['RETURN_CREATION_TIME_DESC', 'RETURN_CREATION_TIME_ASC']),
      pageToken: v.string(),
      shipmentStates: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['NEW', 'SHIPPED', 'COMPLETED', 'UNDELIVERABLE', 'PENDING'])),
      ),
      shipmentStatus: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['NEW', 'IN_PROGRESS', 'PROCESSED'])),
      ),
      shipmentTrackingNumbers: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      shipmentTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['BY_MAIL', 'RETURNLESS', 'CONTACT_CUSTOMER_SUPPORT'])),
      ),
    }),
  ),
  response: OrderreturnsListResponseSchema,
})

export const postMerchantIdOrderreturnsCreateOrderReturnHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OrderreturnsCreateOrderReturnRequestSchema,
  response: OrderreturnsCreateOrderReturnResponseSchema,
})

export const getMerchantIdOrderreturnsReturnIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), returnId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: MerchantOrderReturnSchema,
})

export const postMerchantIdOrderreturnsReturnIdAcknowledgeHandler = defineHandler({
  param: v.object({ merchantId: v.string(), returnId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OrderreturnsAcknowledgeRequestSchema,
  response: OrderreturnsAcknowledgeResponseSchema,
})

export const postMerchantIdOrderreturnsReturnIdLabelsHandler = defineHandler({
  param: v.object({ merchantId: v.string(), returnId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ReturnShippingLabelSchema,
  response: ReturnShippingLabelSchema,
})

export const postMerchantIdOrderreturnsReturnIdProcessHandler = defineHandler({
  param: v.object({ merchantId: v.string(), returnId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OrderreturnsProcessRequestSchema,
  response: OrderreturnsProcessResponseSchema,
})

export const getMerchantIdOrdersHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      acknowledged: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      orderBy: v.string(),
      pageToken: v.string(),
      placedDateEnd: v.string(),
      placedDateStart: v.string(),
      statuses: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'ACTIVE',
            'COMPLETED',
            'CANCELED',
            'IN_PROGRESS',
            'PENDING_SHIPMENT',
            'PARTIALLY_SHIPPED',
            'SHIPPED',
            'PARTIALLY_DELIVERED',
            'DELIVERED',
            'PARTIALLY_RETURNED',
            'RETURNED',
          ]),
        ),
      ),
    }),
  ),
  response: OrdersListResponseSchema,
})

export const getMerchantIdOrdersOrderIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OrderSchema,
})

export const postMerchantIdOrdersOrderIdAcknowledgeHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OrdersAcknowledgeRequestSchema,
  response: OrdersAcknowledgeResponseSchema,
})

export const postMerchantIdOrdersOrderIdCancelHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OrdersCancelRequestSchema,
  response: OrdersCancelResponseSchema,
})

export const postMerchantIdOrdersOrderIdCancelLineItemHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OrdersCancelLineItemRequestSchema,
  response: OrdersCancelLineItemResponseSchema,
})

export const postMerchantIdOrdersOrderIdCaptureOrderHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CaptureOrderRequestSchema,
  response: CaptureOrderResponseSchema,
})

export const postMerchantIdOrdersOrderIdInStoreRefundLineItemHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OrdersInStoreRefundLineItemRequestSchema,
  response: OrdersInStoreRefundLineItemResponseSchema,
})

export const postMerchantIdOrdersOrderIdRefunditemHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OrdersRefundItemRequestSchema,
  response: OrdersRefundItemResponseSchema,
})

export const postMerchantIdOrdersOrderIdRefundorderHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OrdersRefundOrderRequestSchema,
  response: OrdersRefundOrderResponseSchema,
})

export const postMerchantIdOrdersOrderIdRejectReturnLineItemHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OrdersRejectReturnLineItemRequestSchema,
  response: OrdersRejectReturnLineItemResponseSchema,
})

export const postMerchantIdOrdersOrderIdReturnRefundLineItemHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OrdersReturnRefundLineItemRequestSchema,
  response: OrdersReturnRefundLineItemResponseSchema,
})

export const postMerchantIdOrdersOrderIdSetLineItemMetadataHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OrdersSetLineItemMetadataRequestSchema,
  response: OrdersSetLineItemMetadataResponseSchema,
})

export const postMerchantIdOrdersOrderIdShipLineItemsHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OrdersShipLineItemsRequestSchema,
  response: OrdersShipLineItemsResponseSchema,
})

export const postMerchantIdOrdersOrderIdTestreturnHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OrdersCreateTestReturnRequestSchema,
  response: OrdersCreateTestReturnResponseSchema,
})

export const postMerchantIdOrdersOrderIdUpdateLineItemShippingDetailsHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OrdersUpdateLineItemShippingDetailsRequestSchema,
  response: OrdersUpdateLineItemShippingDetailsResponseSchema,
})

export const postMerchantIdOrdersOrderIdUpdateMerchantOrderIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OrdersUpdateMerchantOrderIdRequestSchema,
  response: OrdersUpdateMerchantOrderIdResponseSchema,
})

export const postMerchantIdOrdersOrderIdUpdateShipmentHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OrdersUpdateShipmentRequestSchema,
  response: OrdersUpdateShipmentResponseSchema,
})

export const getMerchantIdOrdersbymerchantidMerchantOrderIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), merchantOrderId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OrdersGetByMerchantOrderIdResponseSchema,
})

export const postMerchantIdOrdertrackingsignalsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OrderTrackingSignalSchema,
  response: OrderTrackingSignalSchema,
})

export const postMerchantIdPosTargetMerchantIdInventoryHandler = defineHandler({
  param: v.object({ merchantId: v.string(), targetMerchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PosInventoryRequestSchema,
  response: PosInventoryResponseSchema,
})

export const postMerchantIdPosTargetMerchantIdSaleHandler = defineHandler({
  param: v.object({ merchantId: v.string(), targetMerchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PosSaleRequestSchema,
  response: PosSaleResponseSchema,
})

export const getMerchantIdPosTargetMerchantIdStoreHandler = defineHandler({
  param: v.object({ merchantId: v.string(), targetMerchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: PosListResponseSchema,
})

export const postMerchantIdPosTargetMerchantIdStoreHandler = defineHandler({
  param: v.object({ merchantId: v.string(), targetMerchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PosStoreSchema,
  response: PosStoreSchema,
})

export const getMerchantIdPosTargetMerchantIdStoreStoreCodeHandler = defineHandler({
  param: v.object({ merchantId: v.string(), targetMerchantId: v.string(), storeCode: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: PosStoreSchema,
})

export const deleteMerchantIdPosTargetMerchantIdStoreStoreCodeHandler = defineHandler({
  param: v.object({ merchantId: v.string(), targetMerchantId: v.string(), storeCode: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const postMerchantIdProductdeliverytimeHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ProductDeliveryTimeSchema,
  response: ProductDeliveryTimeSchema,
})

export const getMerchantIdProductdeliverytimeProductIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), productId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ProductDeliveryTimeSchema,
})

export const deleteMerchantIdProductdeliverytimeProductIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), productId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const getMerchantIdProductsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ProductsListResponseSchema,
})

export const postMerchantIdProductsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      feedId: v.string(),
    }),
  ),
  json: ProductSchema,
  response: ProductSchema,
})

export const getMerchantIdProductsProductIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), productId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ProductSchema,
})

export const deleteMerchantIdProductsProductIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), productId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      feedId: v.string(),
    }),
  ),
})

export const patchMerchantIdProductsProductIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), productId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: ProductSchema,
  response: ProductSchema,
})

export const postMerchantIdProductsProductIdLocalinventoryHandler = defineHandler({
  param: v.object({ merchantId: v.string(), productId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: LocalInventorySchema,
  response: LocalInventorySchema,
})

export const postMerchantIdProductsProductIdRegionalinventoryHandler = defineHandler({
  param: v.object({ merchantId: v.string(), productId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RegionalInventorySchema,
  response: RegionalInventorySchema,
})

export const getMerchantIdProductstatusesHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      destinations: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ProductstatusesListResponseSchema,
})

export const getMerchantIdProductstatusesProductIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), productId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      destinations: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: ProductStatusSchema,
})

export const getMerchantIdProductstatusesProductIdRepricingreportsHandler = defineHandler({
  param: v.object({ merchantId: v.string(), productId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      endDate: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      ruleId: v.string(),
      startDate: v.string(),
    }),
  ),
  response: ListRepricingProductReportsResponseSchema,
})

export const postMerchantIdPromotionsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PromotionSchema,
  response: PromotionSchema,
})

export const getMerchantIdPromotionsIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: PromotionSchema,
})

export const getMerchantIdPubsubnotificationsettingsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: PubsubNotificationSettingsSchema,
})

export const putMerchantIdPubsubnotificationsettingsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PubsubNotificationSettingsSchema,
  response: PubsubNotificationSettingsSchema,
})

export const getMerchantIdQuotasHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListMethodQuotasResponseSchema,
})

export const getMerchantIdRecommendationsGenerateHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      allowedTag: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      languageCode: v.string(),
    }),
  ),
  response: GenerateRecommendationsResponseSchema,
})

export const postMerchantIdRecommendationsReportInteractionHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ReportInteractionRequestSchema,
})

export const getMerchantIdRegionsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListRegionsResponseSchema,
})

export const postMerchantIdRegionsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      regionId: v.string(),
    }),
  ),
  json: RegionSchema,
  response: RegionSchema,
})

export const getMerchantIdRegionsRegionIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), regionId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: RegionSchema,
})

export const deleteMerchantIdRegionsRegionIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), regionId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const patchMerchantIdRegionsRegionIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), regionId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: RegionSchema,
  response: RegionSchema,
})

export const postMerchantIdReportsSearchHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SearchRequestSchema,
  response: SearchResponseSchema,
})

export const getMerchantIdRepricingrulesHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      countryCode: v.string(),
      languageCode: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListRepricingRulesResponseSchema,
})

export const postMerchantIdRepricingrulesHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      ruleId: v.string(),
    }),
  ),
  json: RepricingRuleSchema,
  response: RepricingRuleSchema,
})

export const getMerchantIdRepricingrulesRuleIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), ruleId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: RepricingRuleSchema,
})

export const deleteMerchantIdRepricingrulesRuleIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), ruleId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const patchMerchantIdRepricingrulesRuleIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), ruleId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RepricingRuleSchema,
  response: RepricingRuleSchema,
})

export const getMerchantIdRepricingrulesRuleIdRepricingreportsHandler = defineHandler({
  param: v.object({ merchantId: v.string(), ruleId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      endDate: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      startDate: v.string(),
    }),
  ),
  response: ListRepricingRuleReportsResponseSchema,
})

export const getMerchantIdReturnaddressHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      country: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ReturnaddressListResponseSchema,
})

export const postMerchantIdReturnaddressHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ReturnAddressSchema,
  response: ReturnAddressSchema,
})

export const getMerchantIdReturnaddressReturnAddressIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), returnAddressId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ReturnAddressSchema,
})

export const deleteMerchantIdReturnaddressReturnAddressIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), returnAddressId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const getMerchantIdReturnpolicyHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ReturnpolicyListResponseSchema,
})

export const postMerchantIdReturnpolicyHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ReturnPolicySchema,
  response: ReturnPolicySchema,
})

export const getMerchantIdReturnpolicyReturnPolicyIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), returnPolicyId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ReturnPolicySchema,
})

export const deleteMerchantIdReturnpolicyReturnPolicyIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), returnPolicyId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const getMerchantIdReturnpolicyonlineHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ListReturnPolicyOnlineResponseSchema,
})

export const postMerchantIdReturnpolicyonlineHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ReturnPolicyOnlineSchema,
  response: ReturnPolicyOnlineSchema,
})

export const getMerchantIdReturnpolicyonlineReturnPolicyIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), returnPolicyId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ReturnPolicyOnlineSchema,
})

export const deleteMerchantIdReturnpolicyonlineReturnPolicyIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), returnPolicyId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const patchMerchantIdReturnpolicyonlineReturnPolicyIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), returnPolicyId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ReturnPolicyOnlineSchema,
  response: ReturnPolicyOnlineSchema,
})

export const getMerchantIdSettlementreportsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      transferEndDate: v.string(),
      transferStartDate: v.string(),
    }),
  ),
  response: SettlementreportsListResponseSchema,
})

export const getMerchantIdSettlementreportsSettlementIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), settlementId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: SettlementReportSchema,
})

export const getMerchantIdSettlementreportsSettlementIdTransactionsHandler = defineHandler({
  param: v.object({ merchantId: v.string(), settlementId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      transactionIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: SettlementtransactionsListResponseSchema,
})

export const getMerchantIdShippingsettingsHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ShippingsettingsListResponseSchema,
})

export const getMerchantIdShippingsettingsAccountIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ShippingSettingsSchema,
})

export const putMerchantIdShippingsettingsAccountIdHandler = defineHandler({
  param: v.object({ merchantId: v.string(), accountId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ShippingSettingsSchema,
  response: ShippingSettingsSchema,
})

export const getMerchantIdShoppingadsprogramHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ShoppingAdsProgramStatusSchema,
})

export const postMerchantIdShoppingadsprogramRequestreviewHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RequestReviewShoppingAdsRequestSchema,
})

export const getMerchantIdSupportedCarriersHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ShippingsettingsGetSupportedCarriersResponseSchema,
})

export const getMerchantIdSupportedHolidaysHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ShippingsettingsGetSupportedHolidaysResponseSchema,
})

export const getMerchantIdSupportedPickupServicesHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ShippingsettingsGetSupportedPickupServicesResponseSchema,
})

export const postMerchantIdTestordersHandler = defineHandler({
  param: v.object({ merchantId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OrdersCreateTestOrderRequestSchema,
  response: OrdersCreateTestOrderResponseSchema,
})

export const postMerchantIdTestordersOrderIdAdvanceHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OrdersAdvanceTestOrderResponseSchema,
})

export const postMerchantIdTestordersOrderIdCancelByCustomerHandler = defineHandler({
  param: v.object({ merchantId: v.string(), orderId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OrdersCancelTestOrderByCustomerRequestSchema,
  response: OrdersCancelTestOrderByCustomerResponseSchema,
})

export const getMerchantIdTestordertemplatesTemplateNameHandler = defineHandler({
  param: v.object({
    merchantId: v.string(),
    templateName: v.picklist([
      'TEMPLATE1',
      'TEMPLATE2',
      'TEMPLATE1A',
      'TEMPLATE1B',
      'TEMPLATE3',
      'TEMPLATE4',
    ]),
  }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      country: v.string(),
    }),
  ),
  response: OrdersGetTestOrderTemplateResponseSchema,
})
