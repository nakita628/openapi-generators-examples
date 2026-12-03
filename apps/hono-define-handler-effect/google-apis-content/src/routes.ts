import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AccountAdsLinkSchema = Schema.Struct({
  adsId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Customer ID of the Ads account.' }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Status of the link between this Merchant Center account and the Ads account. Upon retrieval, it represents the actual status of the link and can be either `active` if it was approved in Google Ads or `pending` if it\'s pending approval. Upon insertion, it represents the *intended* status of the link. Re-uploading a link with status `active` when it\'s still pending or with status `pending` when it\'s already active will have no effect: the status will remain unchanged. Re-uploading a link with deprecated status `inactive` is equivalent to not submitting the link at all and will delete the link if it was active or cancel the link request if it was pending. Acceptable values are: - "`active`" - "`pending`" ',
    }),
  ),
})

export type AccountAdsLink = Schema.Schema.Type<typeof AccountAdsLinkSchema>

export const AccountImageImprovementsSettingsSchema = Schema.Struct({
  allowAutomaticImageImprovements: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enables automatic image improvements.' }),
  ),
}).annotate({ description: 'Settings for the Automatic Image Improvements.' })

export type AccountImageImprovementsSettings = Schema.Schema.Type<
  typeof AccountImageImprovementsSettingsSchema
>

export const AccountImageImprovementsSchema = Schema.Struct({
  accountImageImprovementsSettings: Schema.optionalKey(
    AccountImageImprovementsSettingsSchema.annotate({
      description:
        'Determines how the images should be automatically updated. If this field is not present, then the settings will be deleted. If there are no settings for subaccount, they are inherited from aggregator.',
    }),
  ),
  effectiveAllowAutomaticImageImprovements: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. The effective value of allow_automatic_image_improvements. If account_image_improvements_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    "This improvement will attempt to automatically correct submitted images if they don't meet the [image requirements](https://support.google.com/merchants/answer/6324350), for example, removing overlays. If successful, the image will be replaced and approved. This improvement is only applied to images of disapproved offers. For more information see: [Automatic image improvements](https://support.google.com/merchants/answer/9242973)",
})

export type AccountImageImprovements = Schema.Schema.Type<typeof AccountImageImprovementsSchema>

export const AccountItemUpdatesSettingsSchema = Schema.Struct({
  allowAvailabilityUpdates: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If availability updates are enabled, any previous availability values get overwritten if Google finds an out-of-stock annotation on the offer's page. If additionally `allow_availability_updates` field is set to true, values get overwritten if Google finds an in-stock annotation on the offer’s page.",
    }),
  ),
  allowConditionUpdates: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If condition updates are enabled, Google always updates item condition with the condition detected from the details of your product.',
    }),
  ),
  allowPriceUpdates: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If price updates are enabled, Google always updates the active price with the crawled information.',
    }),
  ),
  allowStrictAvailabilityUpdates: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If allow_availability_updates is enabled, items are automatically updated in all your Shopping target countries. By default, availability updates will only be applied to items that are 'out of stock' on your website but 'in stock' on Shopping. Set this to true to also update items that are 'in stock' on your website, but 'out of stock' on Google Shopping. In order for this field to have an effect, you must also allow availability updates.",
    }),
  ),
}).annotate({ description: 'Settings for the Automatic Item Updates.' })

export type AccountItemUpdatesSettings = Schema.Schema.Type<typeof AccountItemUpdatesSettingsSchema>

export const AccountItemUpdatesSchema = Schema.Struct({
  accountItemUpdatesSettings: Schema.optionalKey(
    AccountItemUpdatesSettingsSchema.annotate({
      description:
        'Determines which attributes of the items should be automatically updated. If this field is not present, then the settings will be deleted. If there are no settings for subaccount, they are inherited from aggregator.',
    }),
  ),
  effectiveAllowAvailabilityUpdates: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. The effective value of allow_availability_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
      readOnly: true,
    }),
  ),
  effectiveAllowConditionUpdates: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. The effective value of allow_condition_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
      readOnly: true,
    }),
  ),
  effectiveAllowPriceUpdates: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. The effective value of allow_price_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
      readOnly: true,
    }),
  ),
  effectiveAllowStrictAvailabilityUpdates: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. The effective value of allow_strict_availability_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    "Turning on [item updates](https://support.google.com/merchants/answer/3246284) allows Google to automatically update items for you. When item updates are on, Google uses the structured data markup on the website and advanced data extractors to update the price and availability of the items. When the item updates are off, items with mismatched data aren't shown.",
})

export type AccountItemUpdates = Schema.Schema.Type<typeof AccountItemUpdatesSchema>

export const AccountShippingImprovementsSchema = Schema.Struct({
  allowShippingImprovements: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enables automatic shipping improvements.' }),
  ),
}).annotate({
  description:
    'Not available for MCAs [accounts](https://support.google.com/merchants/answer/188487). By turning on [automatic shipping improvements](https://support.google.com/merchants/answer/10027038), you are allowing Google to improve the accuracy of your delivery times shown to shoppers using Google. More accurate delivery times, especially when faster, typically lead to better conversion rates. Google will improve your estimated delivery times based on various factors: * Delivery address of an order * Current handling time and shipping time settings * Estimated weekdays or business days * Parcel tracking data',
})

export type AccountShippingImprovements = Schema.Schema.Type<
  typeof AccountShippingImprovementsSchema
>

export const AccountAutomaticImprovementsSchema = Schema.Struct({
  imageImprovements: Schema.optionalKey(
    AccountImageImprovementsSchema.annotate({
      description:
        "This improvement will attempt to automatically correct submitted images if they don't meet the [image requirements](https://support.google.com/merchants/answer/6324350), for example, removing overlays. If successful, the image will be replaced and approved. This improvement is only applied to images of disapproved offers. For more information see: [Automatic image improvements](https://support.google.com/merchants/answer/9242973) This field is only updated (cleared) if provided.",
    }),
  ),
  itemUpdates: Schema.optionalKey(
    AccountItemUpdatesSchema.annotate({
      description:
        "Turning on [item updates](https://support.google.com/merchants/answer/3246284) allows Google to automatically update items for you. When item updates are on, Google uses the structured data markup on the website and advanced data extractors to update the price and availability of the items. When the item updates are off, items with mismatched data aren't shown. This field is only updated (cleared) if provided.",
    }),
  ),
  shippingImprovements: Schema.optionalKey(
    AccountShippingImprovementsSchema.annotate({
      description:
        'Not available for MCAs [accounts](https://support.google.com/merchants/answer/188487). By turning on [automatic shipping improvements](https://support.google.com/merchants/answer/10027038), you are allowing Google to improve the accuracy of your delivery times shown to shoppers using Google. More accurate delivery times, especially when faster, typically lead to better conversion rates. Google will improve your estimated delivery times based on various factors: - Delivery address of an order - Current handling time and shipping time settings - Estimated weekdays or business days - Parcel tracking data This field is only updated (cleared) if provided.',
    }),
  ),
}).annotate({
  description:
    'The automatic improvements of the account can be used to automatically update items, improve images and shipping.',
})

export type AccountAutomaticImprovements = Schema.Schema.Type<
  typeof AccountAutomaticImprovementsSchema
>

export const AccountAddressSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'CLDR country code (for example, "US"). All MCA sub-accounts inherit the country of their parent MCA by default, however the country can be updated for individual sub-accounts.',
    }),
  ),
  locality: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Postal code or ZIP (for example, "94043").' }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
    }),
  ),
  streetAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Street-level part of the address. Use `\\n` to add a second line.',
    }),
  ),
})

export type AccountAddress = Schema.Schema.Type<typeof AccountAddressSchema>

export const AccountCustomerServiceSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String.annotate({ description: 'Customer service email.' })),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Customer service phone number.' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'Customer service URL.' })),
})

export type AccountCustomerService = Schema.Schema.Type<typeof AccountCustomerServiceSchema>

export const AccountBusinessInformationSchema = Schema.Struct({
  address: Schema.optionalKey(
    AccountAddressSchema.annotate({
      description: 'The address of the business. Use `\\n` to add a second address line.',
    }),
  ),
  customerService: Schema.optionalKey(
    AccountCustomerServiceSchema.annotate({
      description: 'The customer service information of the business.',
    }),
  ),
  koreanBusinessRegistrationNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The 10-digit [Korean business registration number](https://support.google.com/merchants/answer/9037766) separated with dashes in the format: XXX-XX-XXXXX. This field will only be updated if explicitly set.',
    }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The phone number of the business in [E.164](https://en.wikipedia.org/wiki/E.164) format. This can only be updated if a verified phone number is not already set. To replace a verified phone number use the `Accounts.requestphoneverification` and `Accounts.verifyphonenumber`.',
    }),
  ),
  phoneVerificationStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Verification status of the phone number of the business. This status is read only and can be updated only by successful phone verification. Acceptable values are: - "`verified`" - "`unverified`" ',
    }),
  ),
})

export type AccountBusinessInformation = Schema.Schema.Type<typeof AccountBusinessInformationSchema>

export const AccountConversionSettingsSchema = Schema.Struct({
  freeListingsAutoTaggingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When enabled, free listing URLs have a parameter to enable conversion tracking for products owned by the current merchant account. See [auto-tagging](https://support.google.com/merchants/answer/11127659).',
    }),
  ),
}).annotate({ description: 'Settings for conversion tracking.' })

export type AccountConversionSettings = Schema.Schema.Type<typeof AccountConversionSettingsSchema>

export const AccountGoogleMyBusinessLinkSchema = Schema.Struct({
  gmbAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the Business Profile. If this is provided, then `gmbEmail` is ignored. The value of this field should match the `accountId` used by the Business Profile API.',
    }),
  ),
  gmbEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Business Profile email address of a specific account within a Business Profile. A sample account within a Business Profile could be a business account with set of locations, managed under the Business Profile.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Status of the link between this Merchant Center account and the Business Profile. Acceptable values are: - "`active`" - "`pending`" ',
    }),
  ),
})

export type AccountGoogleMyBusinessLink = Schema.Schema.Type<
  typeof AccountGoogleMyBusinessLinkSchema
>

export const AccountUserSchema = Schema.Struct({
  admin: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Whether user is an admin.' })),
  emailAddress: Schema.optionalKey(
    Schema.String.annotate({ description: "User's email address." }),
  ),
  orderManager: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether user is an order manager.' }),
  ),
  paymentsAnalyst: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether user can access payment statements.' }),
  ),
  paymentsManager: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether user can manage payment settings.' }),
  ),
  reportingManager: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether user is a reporting manager.' }),
  ),
})

export type AccountUser = Schema.Schema.Type<typeof AccountUserSchema>

export const AccountYouTubeChannelLinkSchema = Schema.Struct({
  channelId: Schema.optionalKey(Schema.String.annotate({ description: 'Channel ID.' })),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Status of the link between this Merchant Center account and the YouTube channel. Upon retrieval, it represents the actual status of the link and can be either `active` if it was approved in YT Creator Studio or `pending` if it's pending approval. Upon insertion, it represents the *intended* status of the link. Re-uploading a link with status `active` when it's still pending or with status `pending` when it's already active will have no effect: the status will remain unchanged. Re-uploading a link with deprecated status `inactive` is equivalent to not submitting the link at all and will delete the link if it was active or cancel the link request if it was pending.",
    }),
  ),
})

export type AccountYouTubeChannelLink = Schema.Schema.Type<typeof AccountYouTubeChannelLinkSchema>

export const AccountSchema = Schema.Struct({
  accountManagement: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. How the account is managed. Acceptable values are: - "`manual`" - "`automatic`" ',
      readOnly: true,
    }),
  ),
  adsLinks: Schema.optionalKey(
    Schema.Array(AccountAdsLinkSchema).annotate({
      description:
        'Linked Ads accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the Ads interface or through the Google Ads API. To delete an active link, or to cancel a link request, remove it from the list.',
    }),
  ),
  adultContent: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether the merchant sells adult content.' }),
  ),
  automaticImprovements: Schema.optionalKey(
    AccountAutomaticImprovementsSchema.annotate({
      description:
        'The automatic improvements of the account can be used to automatically update items, improve images and shipping. Each section inside AutomaticImprovements is updated separately.',
    }),
  ),
  automaticLabelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Automatically created label IDs that are assigned to the account by CSS Center.',
    }),
  ),
  businessInformation: Schema.optionalKey(
    AccountBusinessInformationSchema.annotate({
      description: 'The business information of the account.',
    }),
  ),
  conversionSettings: Schema.optionalKey(
    AccountConversionSettingsSchema.annotate({ description: 'Settings for conversion tracking.' }),
  ),
  cssId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of CSS the account belongs to.' }),
  ),
  googleMyBusinessLink: Schema.optionalKey(
    AccountGoogleMyBusinessLinkSchema.annotate({
      description:
        'The Business Profile which is linked or in the process of being linked with the Merchant Center account.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. 64-bit Merchant Center account ID.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#account`".',
    }),
  ),
  labelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Manually created label IDs that are assigned to the account by CSS.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Display name for the account.' }),
  ),
  sellerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Client-specific, locally-unique, internal ID for the child account.',
    }),
  ),
  users: Schema.optionalKey(
    Schema.Array(AccountUserSchema).annotate({
      description:
        'Users with access to the account. Every account (except for subaccounts) must have at least one admin user.',
    }),
  ),
  websiteUrl: Schema.optionalKey(
    Schema.String.annotate({ description: "The merchant's website." }),
  ),
  youtubeChannelLinks: Schema.optionalKey(
    Schema.Array(AccountYouTubeChannelLinkSchema).annotate({
      description:
        'Linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
    }),
  ),
}).annotate({
  description:
    "Account data. After the creation of a new account it may take a few minutes before it's fully operational. The methods delete, insert, and update require the admin role.",
})

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountCredentialsSchema = Schema.Struct({
  accessToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'An OAuth access token.' }),
  ),
  expiresIn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The amount of time, in seconds, after which the access token is no longer valid.',
    }),
  ),
  purpose: Schema.optionalKey(
    Schema.Literals([
      'ACCOUNT_CREDENTIALS_PURPOSE_UNSPECIFIED',
      'SHOPIFY_ORDER_MANAGEMENT',
      'SHOPIFY_INTEGRATION',
    ]).annotate({ description: 'Indicates to Google how Google should use these OAuth tokens.' }),
  ),
}).annotate({
  description: "Credentials allowing Google to call a partner's API on behalf of a merchant.",
})

export type AccountCredentials = Schema.Schema.Type<typeof AccountCredentialsSchema>

export const AccountIdentifierSchema = Schema.Struct({
  aggregatorId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The aggregator ID, set for aggregators and subaccounts (in that case, it represents the aggregator of the subaccount).',
    }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The merchant account ID, set for individual accounts and subaccounts.',
    }),
  ),
})

export type AccountIdentifier = Schema.Schema.Type<typeof AccountIdentifierSchema>

export const AccountLabelSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Immutable. The ID of account this label belongs to.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of this label.' }),
  ),
  labelId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The ID of the label.', readOnly: true }),
  ),
  labelType: Schema.optionalKey(
    Schema.Literals(['LABEL_TYPE_UNSPECIFIED', 'MANUAL', 'AUTOMATIC']).annotate({
      description: 'Output only. The type of this label.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of this label.' }),
  ),
}).annotate({
  description: 'Label assigned by CSS domain or CSS group to one of its sub-accounts.',
})

export type AccountLabel = Schema.Schema.Type<typeof AccountLabelSchema>

export const AccountReturnCarrierSchema = Schema.Struct({
  carrierAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Immutable. The Google-provided unique carrier ID, used to update the resource.',
      readOnly: true,
    }),
  ),
  carrierAccountName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the carrier account.' }),
  ),
  carrierAccountNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of the carrier account.' }),
  ),
  carrierCode: Schema.optionalKey(
    Schema.Literals(['CARRIER_CODE_UNSPECIFIED', 'FEDEX', 'UPS']).annotate({
      description: 'The carrier code enum. Accepts the values FEDEX or UPS.',
    }),
  ),
}).annotate({
  description:
    ' The return carrier information. This service is designed for merchants enrolled in the Buy on Google program. ',
})

export type AccountReturnCarrier = Schema.Schema.Type<typeof AccountReturnCarrierSchema>

export const AccountStatusAccountLevelIssueSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'Country for which this issue is reported.' }),
  ),
  destination: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The destination the issue applies to. If this field is empty then the issue applies to all available destinations.',
    }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional details about the issue.' }),
  ),
  documentation: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of a web page to help resolving this issue.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Issue identifier.' })),
  severity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Severity of the issue. Acceptable values are: - "`critical`" - "`error`" - "`suggestion`" ',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Short description of the issue.' }),
  ),
})

export type AccountStatusAccountLevelIssue = Schema.Schema.Type<
  typeof AccountStatusAccountLevelIssueSchema
>

export const AccountStatusItemLevelIssueSchema = Schema.Struct({
  attributeName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The attribute's name, if the issue is caused by a single attribute.",
    }),
  ),
  code: Schema.optionalKey(Schema.String.annotate({ description: 'The error code of the issue.' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short issue description in English.' }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({ description: 'A detailed issue description in English.' }),
  ),
  documentation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of a web page to help with resolving this issue.',
    }),
  ),
  numItems: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of items with this issue.' }),
  ),
  resolution: Schema.optionalKey(
    Schema.String.annotate({ description: 'Whether the issue can be resolved by the merchant.' }),
  ),
  servability: Schema.optionalKey(
    Schema.String.annotate({ description: 'How this issue affects serving of the offer.' }),
  ),
})

export type AccountStatusItemLevelIssue = Schema.Schema.Type<
  typeof AccountStatusItemLevelIssueSchema
>

export const AccountStatusStatisticsSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.String.annotate({ description: 'Number of active offers.' })),
  disapproved: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of disapproved offers.' }),
  ),
  expiring: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of expiring offers.' }),
  ),
  pending: Schema.optionalKey(Schema.String.annotate({ description: 'Number of pending offers.' })),
})

export type AccountStatusStatistics = Schema.Schema.Type<typeof AccountStatusStatisticsSchema>

export const AccountStatusProductsSchema = Schema.Struct({
  channel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The channel the data applies to. Acceptable values are: - "`local`" - "`online`" ',
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country the data applies to.' }),
  ),
  destination: Schema.optionalKey(
    Schema.String.annotate({ description: 'The destination the data applies to.' }),
  ),
  itemLevelIssues: Schema.optionalKey(
    Schema.Array(AccountStatusItemLevelIssueSchema).annotate({
      description: 'List of item-level issues.',
    }),
  ),
  statistics: Schema.optionalKey(
    AccountStatusStatisticsSchema.annotate({ description: 'Aggregated product statistics.' }),
  ),
})

export type AccountStatusProducts = Schema.Schema.Type<typeof AccountStatusProductsSchema>

export const AccountStatusSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the account for which the status is reported.',
    }),
  ),
  accountLevelIssues: Schema.optionalKey(
    Schema.Array(AccountStatusAccountLevelIssueSchema).annotate({
      description: 'A list of account level issues.',
    }),
  ),
  accountManagement: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'How the account is managed. Acceptable values are: - "`manual`" - "`automatic`" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountStatus`"',
    }),
  ),
  products: Schema.optionalKey(
    Schema.Array(AccountStatusProductsSchema).annotate({
      description:
        'List of product-related data by channel, destination, and country. Data in this field may be delayed by up to 30 minutes.',
    }),
  ),
  websiteClaimed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether the account's website is claimed or not." }),
  ),
}).annotate({
  description:
    'The status of an account, that is, information about its products, which is computed offline and not returned immediately at insertion time.',
})

export type AccountStatus = Schema.Schema.Type<typeof AccountStatusSchema>

export const AccountTaxTaxRuleSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'Country code in which tax is applicable.' }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. State (or province) is which the tax is applicable, described by its location ID (also called criteria ID).',
    }),
  ),
  ratePercent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Explicit tax rate in percent, represented as a floating point number without the percentage character. Must not be negative.',
    }),
  ),
  shippingTaxed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, shipping charges are also taxed.' }),
  ),
  useGlobalRate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the tax rate is taken from a global tax table or specified explicitly.',
    }),
  ),
}).annotate({ description: 'Tax calculation rule to apply in a state or province (US only).' })

export type AccountTaxTaxRule = Schema.Schema.Type<typeof AccountTaxTaxRuleSchema>

export const AccountTaxSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The ID of the account to which these account tax settings belong.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountTax`".',
    }),
  ),
  rules: Schema.optionalKey(
    Schema.Array(AccountTaxTaxRuleSchema).annotate({
      description:
        'Tax rules. Updating the tax rules will enable "US" taxes (not reversible). Defining no rules is equivalent to not charging tax at all.',
    }),
  ),
}).annotate({
  description: 'The tax settings of a merchant account. All methods require the admin role.',
})

export type AccountTax = Schema.Schema.Type<typeof AccountTaxSchema>

export const AccountsAuthInfoResponseSchema = Schema.Struct({
  accountIdentifiers: Schema.optionalKey(
    Schema.Array(AccountIdentifierSchema).annotate({
      description:
        'The account identifiers corresponding to the authenticated user. - For an individual account: only the merchant ID is defined - For an aggregator: only the aggregator ID is defined - For a subaccount of an MCA: both the merchant ID and the aggregator ID are defined. ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsAuthInfoResponse`".',
    }),
  ),
})

export type AccountsAuthInfoResponse = Schema.Schema.Type<typeof AccountsAuthInfoResponseSchema>

export const AccountsClaimWebsiteResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsClaimWebsiteResponse`".',
    }),
  ),
})

export type AccountsClaimWebsiteResponse = Schema.Schema.Type<
  typeof AccountsClaimWebsiteResponseSchema
>

export const AccountsCustomBatchRequestEntryLinkRequestSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Action to perform for this link. The `"request"` action is only available to select merchants. Acceptable values are: - "`approve`" - "`remove`" - "`request`" ',
    }),
  ),
  linkType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" - "`paymentServiceProvider`" ',
    }),
  ),
  linkedAccountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the linked account.' }),
  ),
  services: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Provided services. Acceptable values are: - "`shoppingAdsProductManagement`" - "`shoppingActionsProductManagement`" - "`shoppingActionsOrderManagement`" - "`paymentProcessing`" ',
    }),
  ),
})

export type AccountsCustomBatchRequestEntryLinkRequest = Schema.Schema.Type<
  typeof AccountsCustomBatchRequestEntryLinkRequestSchema
>

export const AccountsCustomBatchRequestEntrySchema = Schema.Struct({
  account: Schema.optionalKey(
    AccountSchema.annotate({
      description:
        'The account to create or update. Only defined if the method is `insert` or `update`.',
    }),
  ),
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the targeted account. Only defined if the method is not `insert`.',
    }),
  ),
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'An entry ID, unique within the batch request.',
    }),
  ),
  force: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the account should be deleted if the account has offers. Only applicable if the method is `delete`.',
    }),
  ),
  labelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Label IDs for the 'updatelabels' request.",
    }),
  ),
  linkRequest: Schema.optionalKey(
    AccountsCustomBatchRequestEntryLinkRequestSchema.annotate({
      description: 'Details about the `link` request.',
    }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the managing account.' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The method of the batch entry. Acceptable values are: - "`claimWebsite`" - "`delete`" - "`get`" - "`insert`" - "`link`" - "`update`" ',
    }),
  ),
  overwrite: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Only applicable if the method is `claimwebsite`. Indicates whether or not to take the claim from another account in case there is a conflict.',
    }),
  ),
  view: Schema.optionalKey(
    Schema.String.annotate({
      description: "Controls which fields are visible. Only applicable if the method is 'get'.",
    }),
  ),
}).annotate({ description: 'A batch entry encoding a single non-batch accounts request.' })

export type AccountsCustomBatchRequestEntry = Schema.Schema.Type<
  typeof AccountsCustomBatchRequestEntrySchema
>

export const AccountsCustomBatchRequestSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(AccountsCustomBatchRequestEntrySchema).annotate({
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export type AccountsCustomBatchRequest = Schema.Schema.Type<typeof AccountsCustomBatchRequestSchema>

export const ErrorSchema = Schema.Struct({
  domain: Schema.optionalKey(Schema.String.annotate({ description: 'The domain of the error.' })),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the error.' }),
  ),
  reason: Schema.optionalKey(Schema.String.annotate({ description: 'The error code.' })),
}).annotate({ description: 'An error returned by the API.' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorsSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The HTTP status of the first error in `errors`.',
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({ description: 'A list of errors.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message of the first error in `errors`.' }),
  ),
}).annotate({ description: 'A list of errors returned by a failed batch entry.' })

export type Errors = Schema.Schema.Type<typeof ErrorsSchema>

export const AccountsCustomBatchResponseEntrySchema = Schema.Struct({
  account: Schema.optionalKey(
    AccountSchema.annotate({
      description:
        'The retrieved, created, or updated account. Not defined if the method was `delete`, `claimwebsite` or `link`.',
    }),
  ),
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The ID of the request entry this entry responds to.',
    }),
  ),
  errors: Schema.optionalKey(
    ErrorsSchema.annotate({
      description:
        'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsCustomBatchResponseEntry`"',
    }),
  ),
}).annotate({ description: 'A batch entry encoding a single non-batch accounts response.' })

export type AccountsCustomBatchResponseEntry = Schema.Schema.Type<
  typeof AccountsCustomBatchResponseEntrySchema
>

export const AccountsCustomBatchResponseSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(AccountsCustomBatchResponseEntrySchema).annotate({
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsCustomBatchResponse`".',
    }),
  ),
})

export type AccountsCustomBatchResponse = Schema.Schema.Type<
  typeof AccountsCustomBatchResponseSchema
>

export const ECommercePlatformLinkInfoSchema = Schema.Struct({
  externalAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id used by the third party service provider to identify the merchant.',
    }),
  ),
}).annotate({ description: 'Additional information required for E_COMMERCE_PLATFORM link type.' })

export type ECommercePlatformLinkInfo = Schema.Schema.Type<typeof ECommercePlatformLinkInfoSchema>

export const PaymentServiceProviderLinkInfoSchema = Schema.Struct({
  externalAccountBusinessCountry: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The business country of the merchant account as identified by the third party service provider.',
    }),
  ),
  externalAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id used by the third party service provider to identify the merchant.',
    }),
  ),
}).annotate({
  description: 'Additional information required for PAYMENT_SERVICE_PROVIDER link type.',
})

export type PaymentServiceProviderLinkInfo = Schema.Schema.Type<
  typeof PaymentServiceProviderLinkInfoSchema
>

export const AccountsLinkRequestSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Action to perform for this link. The `"request"` action is only available to select merchants. Acceptable values are: - "`approve`" - "`remove`" - "`request`" ',
    }),
  ),
  eCommercePlatformLinkInfo: Schema.optionalKey(
    ECommercePlatformLinkInfoSchema.annotate({
      description: 'Additional information required for `eCommercePlatform` link type.',
    }),
  ),
  linkType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" - "`paymentServiceProvider`" ',
    }),
  ),
  linkedAccountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the linked account.' }),
  ),
  paymentServiceProviderLinkInfo: Schema.optionalKey(
    PaymentServiceProviderLinkInfoSchema.annotate({
      description: 'Additional information required for `paymentServiceProvider` link type.',
    }),
  ),
  services: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        ' Acceptable values are: - "`shoppingAdsProductManagement`" - "`shoppingActionsProductManagement`" - "`shoppingActionsOrderManagement`" - "`paymentProcessing`" ',
    }),
  ),
})

export type AccountsLinkRequest = Schema.Schema.Type<typeof AccountsLinkRequestSchema>

export const AccountsLinkResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsLinkResponse`".',
    }),
  ),
})

export type AccountsLinkResponse = Schema.Schema.Type<typeof AccountsLinkResponseSchema>

export const LinkServiceSchema = Schema.Struct({
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Service provided to or by the linked account. Acceptable values are: - "`shoppingActionsOrderManagement`" - "`shoppingActionsProductManagement`" - "`shoppingAdsProductManagement`" - "`paymentProcessing`" ',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Status of the link Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
    }),
  ),
})

export type LinkService = Schema.Schema.Type<typeof LinkServiceSchema>

export const LinkedAccountSchema = Schema.Struct({
  linkedAccountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the linked account.' }),
  ),
  services: Schema.optionalKey(
    Schema.Array(LinkServiceSchema).annotate({ description: 'List of provided services.' }),
  ),
})

export type LinkedAccount = Schema.Schema.Type<typeof LinkedAccountSchema>

export const AccountsListLinksResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsListLinksResponse`".',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(LinkedAccountSchema).annotate({ description: 'The list of available links.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token for the retrieval of the next page of links.',
    }),
  ),
})

export type AccountsListLinksResponse = Schema.Schema.Type<typeof AccountsListLinksResponseSchema>

export const AccountsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsListResponse`".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token for the retrieval of the next page of accounts.',
    }),
  ),
  resources: Schema.optionalKey(Schema.Array(AccountSchema)),
})

export type AccountsListResponse = Schema.Schema.Type<typeof AccountsListResponseSchema>

export const AccountsUpdateLabelsRequestSchema = Schema.Struct({
  labelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The IDs of labels that should be assigned to the account.',
    }),
  ),
})

export type AccountsUpdateLabelsRequest = Schema.Schema.Type<
  typeof AccountsUpdateLabelsRequestSchema
>

export const AccountsUpdateLabelsResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsUpdateLabelsResponse`".',
    }),
  ),
})

export type AccountsUpdateLabelsResponse = Schema.Schema.Type<
  typeof AccountsUpdateLabelsResponseSchema
>

export const AccountstatusesCustomBatchRequestEntrySchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the (sub-)account whose status to get.' }),
  ),
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'An entry ID, unique within the batch request.',
    }),
  ),
  destinations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'If set, only issues for the specified destinations are returned, otherwise only issues for the Shopping destination.',
    }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the managing account.' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The method of the batch entry. Acceptable values are: - "`get`" ',
    }),
  ),
}).annotate({ description: 'A batch entry encoding a single non-batch accountstatuses request.' })

export type AccountstatusesCustomBatchRequestEntry = Schema.Schema.Type<
  typeof AccountstatusesCustomBatchRequestEntrySchema
>

export const AccountstatusesCustomBatchRequestSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(AccountstatusesCustomBatchRequestEntrySchema).annotate({
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export type AccountstatusesCustomBatchRequest = Schema.Schema.Type<
  typeof AccountstatusesCustomBatchRequestSchema
>

export const AccountstatusesCustomBatchResponseEntrySchema = Schema.Struct({
  accountStatus: Schema.optionalKey(
    AccountStatusSchema.annotate({
      description:
        'The requested account status. Defined if and only if the request was successful.',
    }),
  ),
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The ID of the request entry this entry responds to.',
    }),
  ),
  errors: Schema.optionalKey(
    ErrorsSchema.annotate({
      description:
        'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
    }),
  ),
}).annotate({ description: 'A batch entry encoding a single non-batch accountstatuses response.' })

export type AccountstatusesCustomBatchResponseEntry = Schema.Schema.Type<
  typeof AccountstatusesCustomBatchResponseEntrySchema
>

export const AccountstatusesCustomBatchResponseSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(AccountstatusesCustomBatchResponseEntrySchema).annotate({
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountstatusesCustomBatchResponse`".',
    }),
  ),
})

export type AccountstatusesCustomBatchResponse = Schema.Schema.Type<
  typeof AccountstatusesCustomBatchResponseSchema
>

export const AccountstatusesListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountstatusesListResponse`".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token for the retrieval of the next page of account statuses.',
    }),
  ),
  resources: Schema.optionalKey(Schema.Array(AccountStatusSchema)),
})

export type AccountstatusesListResponse = Schema.Schema.Type<
  typeof AccountstatusesListResponseSchema
>

export const AccounttaxCustomBatchRequestEntrySchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the account for which to get/update account tax settings.',
    }),
  ),
  accountTax: Schema.optionalKey(
    AccountTaxSchema.annotate({
      description: 'The account tax settings to update. Only defined if the method is `update`.',
    }),
  ),
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'An entry ID, unique within the batch request.',
    }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the managing account.' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The method of the batch entry. Acceptable values are: - "`get`" - "`update`" ',
    }),
  ),
}).annotate({ description: 'A batch entry encoding a single non-batch accounttax request.' })

export type AccounttaxCustomBatchRequestEntry = Schema.Schema.Type<
  typeof AccounttaxCustomBatchRequestEntrySchema
>

export const AccounttaxCustomBatchRequestSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(AccounttaxCustomBatchRequestEntrySchema).annotate({
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export type AccounttaxCustomBatchRequest = Schema.Schema.Type<
  typeof AccounttaxCustomBatchRequestSchema
>

export const AccounttaxCustomBatchResponseEntrySchema = Schema.Struct({
  accountTax: Schema.optionalKey(
    AccountTaxSchema.annotate({ description: 'The retrieved or updated account tax settings.' }),
  ),
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The ID of the request entry this entry responds to.',
    }),
  ),
  errors: Schema.optionalKey(
    ErrorsSchema.annotate({
      description:
        'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accounttaxCustomBatchResponseEntry`"',
    }),
  ),
}).annotate({ description: 'A batch entry encoding a single non-batch accounttax response.' })

export type AccounttaxCustomBatchResponseEntry = Schema.Schema.Type<
  typeof AccounttaxCustomBatchResponseEntrySchema
>

export const AccounttaxCustomBatchResponseSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(AccounttaxCustomBatchResponseEntrySchema).annotate({
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accounttaxCustomBatchResponse`".',
    }),
  ),
})

export type AccounttaxCustomBatchResponse = Schema.Schema.Type<
  typeof AccounttaxCustomBatchResponseSchema
>

export const AccounttaxListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accounttaxListResponse`".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token for the retrieval of the next page of account tax settings.',
    }),
  ),
  resources: Schema.optionalKey(Schema.Array(AccountTaxSchema)),
})

export type AccounttaxListResponse = Schema.Schema.Type<typeof AccounttaxListResponseSchema>

export const ActivateBuyOnGoogleProgramRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for the ActivateProgram method.',
})

export type ActivateBuyOnGoogleProgramRequest = Schema.Schema.Type<
  typeof ActivateBuyOnGoogleProgramRequestSchema
>

export const AddressSchema = Schema.Struct({
  administrativeArea: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. [CLDR country code](https://github.com/unicode-org/cldr/blob/latest/common/main/en.xml) (for example, "US").',
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Postal code or ZIP (for example, "94043").' }),
  ),
  streetAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Street-level part of the address. Use `\\n` to add a second line.',
    }),
  ),
})

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const PriceSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'The currency of the price.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The price represented as a number.' }),
  ),
})

export type Price = Schema.Schema.Type<typeof PriceSchema>

export const AmountSchema = Schema.Struct({
  priceAmount: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        '[required] The pre-tax or post-tax price depending on the location of the order.',
    }),
  ),
  taxAmount: Schema.optionalKey(PriceSchema.annotate({ description: '[required] Tax value.' })),
})

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const AttributionSettingsConversionTypeSchema = Schema.Struct({
  includeInReporting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Option indicating if the type should be included in Merchant Center reporting.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. Conversion event name, as it'll be reported by the client.",
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Message representing a types of conversion events' })

export type AttributionSettingsConversionType = Schema.Schema.Type<
  typeof AttributionSettingsConversionTypeSchema
>

export const AttributionSettingsSchema = Schema.Struct({
  attributionLookbackWindowInDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. Lookback windows (in days) used for attribution in this source. Supported values are 7, 30, 60, 90.',
    }),
  ),
  attributionModel: Schema.optionalKey(
    Schema.Literals([
      'ATTRIBUTION_MODEL_UNSPECIFIED',
      'CROSS_CHANNEL_LAST_CLICK',
      'ADS_PREFERRED_LAST_CLICK',
      'CROSS_CHANNEL_DATA_DRIVEN',
      'CROSS_CHANNEL_FIRST_CLICK',
      'CROSS_CHANNEL_LINEAR',
      'CROSS_CHANNEL_POSITION_BASED',
      'CROSS_CHANNEL_TIME_DECAY',
    ]).annotate({ description: 'Required. Attribution model.' }),
  ),
  conversionType: Schema.optionalKey(
    Schema.Array(AttributionSettingsConversionTypeSchema).annotate({
      description:
        'Immutable. Unordered list. List of different conversion types a conversion event can be classified as. A standard "purchase" type will be automatically created if this list is empty at creation time.',
    }),
  ),
}).annotate({
  description:
    'Represents attribution settings for conversion sources receiving pre-attribution data.',
})

export type AttributionSettings = Schema.Schema.Type<typeof AttributionSettingsSchema>

export const DateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type Date = Schema.Schema.Type<typeof DateSchema>

export const BestSellersSchema = Schema.Struct({
  categoryId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Google product category ID to calculate the ranking for, represented in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436). If a `WHERE` condition on `best_sellers.category_id` is not specified in the query, rankings for all top-level categories are returned.",
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Country where the ranking is calculated. A `WHERE` condition on `best_sellers.country_code` is required in the query.',
    }),
  ),
  previousRank: Schema.optionalKey(
    Schema.String.annotate({ description: 'Popularity rank in the previous week or month.' }),
  ),
  previousRelativeDemand: Schema.optionalKey(
    Schema.Literals([
      'RELATIVE_DEMAND_UNSPECIFIED',
      'VERY_LOW',
      'LOW',
      'MEDIUM',
      'HIGH',
      'VERY_HIGH',
    ]).annotate({
      description:
        'Estimated demand in relation to the item with the highest popularity rank in the same category and country in the previous week or month.',
    }),
  ),
  rank: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Popularity on Shopping ads and free listings, in the selected category and country, based on the estimated number of units sold.',
    }),
  ),
  relativeDemand: Schema.optionalKey(
    Schema.Literals([
      'RELATIVE_DEMAND_UNSPECIFIED',
      'VERY_LOW',
      'LOW',
      'MEDIUM',
      'HIGH',
      'VERY_HIGH',
    ]).annotate({
      description:
        'Estimated demand in relation to the item with the highest popularity rank in the same category and country.',
    }),
  ),
  relativeDemandChange: Schema.optionalKey(
    Schema.Literals([
      'RELATIVE_DEMAND_CHANGE_TYPE_UNSPECIFIED',
      'SINKER',
      'FLAT',
      'RISER',
    ]).annotate({
      description: 'Change in the estimated demand. Whether it rose, sank or remained flat.',
    }),
  ),
  reportDate: Schema.optionalKey(
    DateSchema.annotate({
      description:
        'Report date. The value of this field can only be one of the following: * The first day of the week (Monday) for weekly reports. * The first day of the month for monthly reports. If a `WHERE` condition on `best_sellers.report_date` is not specified in the query, the latest available weekly or monthly report is returned.',
    }),
  ),
  reportGranularity: Schema.optionalKey(
    Schema.Literals(['REPORT_GRANULARITY_UNSPECIFIED', 'WEEKLY', 'MONTHLY']).annotate({
      description:
        'Granularity of the report. The ranking can be done over a week or a month timeframe. A `WHERE` condition on `best_sellers.report_granularity` is required in the query.',
    }),
  ),
}).annotate({
  description:
    'Fields related to the [Best sellers reports](https://support.google.com/merchants/answer/9488679).',
})

export type BestSellers = Schema.Schema.Type<typeof BestSellersSchema>

export const BrandSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the brand.' })),
}).annotate({
  description:
    "Brand fields. Values are only set for fields requested explicitly in the request's search query.",
})

export type Brand = Schema.Schema.Type<typeof BrandSchema>

export const BusinessDayConfigSchema = Schema.Struct({
  businessDays: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Regular business days, such as \'"monday"\'. May not be empty.',
    }),
  ),
})

export type BusinessDayConfig = Schema.Schema.Type<typeof BusinessDayConfigSchema>

export const BuyOnGoogleProgramStatusSchema = Schema.Struct({
  businessModel: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'BUSINESS_MODEL_UNSPECIFIED',
        'MANUFACTURER',
        'IMPORTER',
        'RESELLER',
        'OTHER',
      ]),
    ).annotate({ description: 'The business models in which merchant participates.' }),
  ),
  customerServicePendingEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The customer service pending email. After verification this field becomes empty.',
    }),
  ),
  customerServicePendingPhoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The pending phone number specified for BuyOnGoogle program. It might be different than account level phone number. In order to update this field the customer_service_pending_phone_region_code must also be set. After verification this field becomes empty.',
    }),
  ),
  customerServicePendingPhoneRegionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Two letter country code for the pending phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes. In order to update this field the customer_service_pending_phone_number must also be set. After verification this field becomes empty.',
    }),
  ),
  customerServiceVerifiedEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The customer service verified email.',
      readOnly: true,
    }),
  ),
  customerServiceVerifiedPhoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The verified phone number specified for BuyOnGoogle program. It might be different than account level phone number.',
      readOnly: true,
    }),
  ),
  customerServiceVerifiedPhoneRegionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Two letter country code for the verified phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes.',
      readOnly: true,
    }),
  ),
  onlineSalesChannel: Schema.optionalKey(
    Schema.Literals([
      'ONLINE_SALES_CHANNEL_UNSPECIFIED',
      'GOOGLE_EXCLUSIVE',
      'GOOGLE_AND_OTHER_WEBSITES',
    ]).annotate({ description: 'The channels through which the merchant is selling.' }),
  ),
  participationStage: Schema.optionalKey(
    Schema.Literals([
      'PROGRAM_PARTICIPATION_STAGE_UNSPECIFIED',
      'NOT_ELIGIBLE',
      'ELIGIBLE',
      'ONBOARDING',
      'ELIGIBLE_FOR_REVIEW',
      'PENDING_REVIEW',
      'REVIEW_DISAPPROVED',
      'ACTIVE',
      'PAUSED',
    ]).annotate({
      description: 'Output only. The current participation stage for the program.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Response message for the GetProgramStatus method.' })

export type BuyOnGoogleProgramStatus = Schema.Schema.Type<typeof BuyOnGoogleProgramStatusSchema>

export const CaptureOrderRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for the CaptureOrder method.',
})

export type CaptureOrderRequest = Schema.Schema.Type<typeof CaptureOrderRequestSchema>

export const CaptureOrderResponseSchema = Schema.Struct({
  executionStatus: Schema.optionalKey(
    Schema.Literals(['EXECUTION_STATUS_UNSPECIFIED', 'EXECUTED', 'DUPLICATE']).annotate({
      description:
        'The status of the execution. Only defined if the request was successful. Acceptable values are: * "duplicate" * "executed"',
    }),
  ),
}).annotate({ description: 'Response message for the CaptureOrder method.' })

export type CaptureOrderResponse = Schema.Schema.Type<typeof CaptureOrderResponseSchema>

export const CarrierRateSchema = Schema.Struct({
  carrierName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Carrier service, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved through the `getSupportedCarriers` method. Required.',
    }),
  ),
  carrierService: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved through the `getSupportedCarriers` method. Required.',
    }),
  ),
  flatAdjustment: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Additive shipping rate modifier. Can be negative. For example `{ "value": "1", "currency" : "USD" }` adds $1 to the rate, `{ "value": "-3", "currency" : "USD" }` removes $3 from the rate. Optional.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the carrier rate. Must be unique per rate group. Required.',
    }),
  ),
  originPostalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Shipping origin for this carrier rate. Required.' }),
  ),
  percentageAdjustment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Multiplicative shipping rate modifier as a number in decimal notation. Can be negative. For example `"5.4"` increases the rate by 5.4%, `"-3"` decreases the rate by 3%. Optional.',
    }),
  ),
})

export type CarrierRate = Schema.Schema.Type<typeof CarrierRateSchema>

export const CarriersCarrierSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The CLDR country code of the carrier (for example, "US"). Always present.',
    }),
  ),
  eddServices: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of services supported for EDD (Estimated Delivery Date) calculation. This is the list of valid values for WarehouseBasedDeliveryTime.carrierService.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the carrier (for example, `"UPS"`). Always present.',
    }),
  ),
  services: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of supported services (for example, `"ground"`) for that carrier. Contains at least one service. This is the list of valid values for CarrierRate.carrierService.',
    }),
  ),
})

export type CarriersCarrier = Schema.Schema.Type<typeof CarriersCarrierSchema>

export const CollectionFeaturedProductSchema = Schema.Struct({
  offerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier for the product item.' }),
  ),
  x: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Required. X-coordinate of the product callout on the Shoppable Image.',
    }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Required. Y-coordinate of the product callout on the Shoppable Image.',
    }),
  ),
}).annotate({
  description:
    'The message for FeaturedProduct. [FeaturedProduct](https://support.google.com/merchants/answer/9703736)',
})

export type CollectionFeaturedProduct = Schema.Schema.Type<typeof CollectionFeaturedProductSchema>

export const CollectionSchema = Schema.Struct({
  customLabel0: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns. [Custom label](https://support.google.com/merchants/answer/9674217)',
    }),
  ),
  customLabel1: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
    }),
  ),
  customLabel2: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
    }),
  ),
  customLabel3: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
    }),
  ),
  customLabel4: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
    }),
  ),
  featuredProduct: Schema.optionalKey(
    Schema.Array(CollectionFeaturedProductSchema).annotate({
      description:
        'This identifies one or more products associated with the collection. Used as a lookup to the corresponding product ID in your product feeds. Provide a maximum of 100 featuredProduct (for collections). Provide up to 10 featuredProduct (for Shoppable Images only) with ID and X and Y coordinates. [featured_product attribute](https://support.google.com/merchants/answer/9703736)',
    }),
  ),
  headline: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Your collection's name. [headline attribute](https://support.google.com/merchants/answer/9673580)",
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The REST ID of the collection. Content API methods that operate on collections take this as their collectionId parameter. The REST ID for a collection is of the form collectionId. [id attribute](https://support.google.com/merchants/answer/9649290)',
    }),
  ),
  imageLink: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The URL of a collection’s image. [image_link attribute](https://support.google.com/merchants/answer/9703236)',
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language of a collection and the language of any featured products linked to the collection. [language attribute](https://support.google.com/merchants/answer/9673781)',
    }),
  ),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A collection’s landing page. URL directly linking to your collection's page on your website. [link attribute](https://support.google.com/merchants/answer/9673983)",
    }),
  ),
  mobileLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A collection’s mobile-optimized landing page when you have a different URL for mobile and desktop traffic. [mobile_link attribute](https://support.google.com/merchants/answer/9646123)',
    }),
  ),
  productCountry: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[product_country attribute](https://support.google.com/merchants/answer/9674155)',
    }),
  ),
}).annotate({ description: 'The collection message.' })

export type Collection = Schema.Schema.Type<typeof CollectionSchema>

export const CollectionStatusItemLevelIssueSchema = Schema.Struct({
  applicableCountries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Country codes (ISO 3166-1 alpha-2) where issue applies to the offer.',
    }),
  ),
  attributeName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The attribute's name, if the issue is caused by a single attribute.",
    }),
  ),
  code: Schema.optionalKey(Schema.String.annotate({ description: 'The error code of the issue.' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short issue description in English.' }),
  ),
  destination: Schema.optionalKey(
    Schema.String.annotate({ description: 'The destination the issue applies to.' }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({ description: 'A detailed issue description in English.' }),
  ),
  documentation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of a web page to help with resolving this issue.',
    }),
  ),
  resolution: Schema.optionalKey(
    Schema.String.annotate({ description: 'Whether the issue can be resolved by the merchant.' }),
  ),
  servability: Schema.optionalKey(
    Schema.String.annotate({
      description: 'How this issue affects the serving of the collection.',
    }),
  ),
}).annotate({ description: 'Issue associated with the collection.' })

export type CollectionStatusItemLevelIssue = Schema.Schema.Type<
  typeof CollectionStatusItemLevelIssueSchema
>

export const CollectionStatusDestinationStatusSchema = Schema.Struct({
  approvedCountries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Country codes (ISO 3166-1 alpha-2) where the collection is approved.',
    }),
  ),
  destination: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the destination' }),
  ),
  disapprovedCountries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Country codes (ISO 3166-1 alpha-2) where the collection is disapproved.',
    }),
  ),
  pendingCountries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Country codes (ISO 3166-1 alpha-2) where the collection is pending approval.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status for the specified destination in the collections target country.',
    }),
  ),
}).annotate({ description: 'Destination status message.' })

export type CollectionStatusDestinationStatus = Schema.Schema.Type<
  typeof CollectionStatusDestinationStatusSchema
>

export const CollectionStatusSchema = Schema.Struct({
  collectionLevelIssuses: Schema.optionalKey(
    Schema.Array(CollectionStatusItemLevelIssueSchema).annotate({
      description: 'A list of all issues associated with the collection.',
    }),
  ),
  creationDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date on which the collection has been created in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
    }),
  ),
  destinationStatuses: Schema.optionalKey(
    Schema.Array(CollectionStatusDestinationStatusSchema).annotate({
      description: 'The intended destinations for the collection.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The ID of the collection for which status is reported.',
    }),
  ),
  lastUpdateDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date on which the collection has been last updated in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
    }),
  ),
}).annotate({ description: 'The collectionstatus message.' })

export type CollectionStatus = Schema.Schema.Type<typeof CollectionStatusSchema>

export const GoogleAnalyticsLinkSchema = Schema.Struct({
  attributionSettings: Schema.optionalKey(
    AttributionSettingsSchema.annotate({
      description: 'Output only. Attribution settings for the linked Google Analytics property.',
      readOnly: true,
    }),
  ),
  propertyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. ID of the Google Analytics property the merchant is linked to.',
    }),
  ),
  propertyName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the Google Analytics property the merchant is linked to.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    '"Google Analytics Link" sources can be used to get conversion data from an existing Google Analytics property into the linked Merchant Center account.',
})

export type GoogleAnalyticsLink = Schema.Schema.Type<typeof GoogleAnalyticsLinkSchema>

export const MerchantCenterDestinationSchema = Schema.Struct({
  attributionSettings: Schema.optionalKey(
    AttributionSettingsSchema.annotate({
      description: 'Required. Attribution settings being used for the Merchant Center Destination.',
    }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Three-letter currency code (ISO 4217). The currency code defines in which currency the conversions sent to this destination will be reported in Merchant Center.',
    }),
  ),
  destinationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Merchant Center Destination ID.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Merchant-specified display name for the destination. This is the name that identifies the conversion source within the Merchant Center UI. Limited to 64 characters.',
    }),
  ),
}).annotate({
  description:
    '"Merchant Center Destination" sources can be used to send conversion events from a website using a Google tag directly to a Merchant Center account where the source is created.',
})

export type MerchantCenterDestination = Schema.Schema.Type<typeof MerchantCenterDestinationSchema>

export const ConversionSourceSchema = Schema.Struct({
  conversionSourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Generated by the Content API upon creation of a new `ConversionSource`. Format: [a-z]{4}:.+ The four characters before the colon represent the type of conversio source. Content after the colon represents the ID of the conversion source within that type. The ID of two different conversion sources might be the same across different types. The following type prefixes are supported: - galk: For GoogleAnalyticsLink sources. - mcdn: For MerchantCenterDestination sources.',
      readOnly: true,
    }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time when an archived conversion source becomes permanently deleted and is no longer available to undelete.',
      readOnly: true,
    }),
  ),
  googleAnalyticsLink: Schema.optionalKey(
    GoogleAnalyticsLinkSchema.annotate({
      description: 'Immutable. Conversion Source of type "Link to Google Analytics Property".',
    }),
  ),
  merchantCenterDestination: Schema.optionalKey(
    MerchantCenterDestinationSchema.annotate({
      description: 'Conversion Source of type "Merchant Center Tag Destination".',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'ACTIVE', 'ARCHIVED', 'PENDING']).annotate({
      description:
        "Output only. Current state of this conversion source. Can't be edited through the API.",
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a conversion source owned by a Merchant account. A merchant account can have up to 200 conversion sources.',
})

export type ConversionSource = Schema.Schema.Type<typeof ConversionSourceSchema>

export const CssSchema = Schema.Struct({
  cssDomainId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Immutable. The CSS domain ID.',
      readOnly: true,
    }),
  ),
  cssGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Immutable. The ID of the CSS group this CSS domain is affiliated with. Only populated for CSS group users.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Immutable. The CSS domain's display name, used when space is constrained.",
      readOnly: true,
    }),
  ),
  fullName: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. Immutable. The CSS domain's full name.",
      readOnly: true,
    }),
  ),
  homepageUri: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. Immutable. The CSS domain's homepage.",
      readOnly: true,
    }),
  ),
  labelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of label IDs that are assigned to this CSS domain by its CSS group. Only populated for CSS group users.',
    }),
  ),
}).annotate({ description: 'Information about CSS domain.' })

export type Css = Schema.Schema.Type<typeof CssSchema>

type CustomAttributeType = {
  groupValues?: readonly CustomAttributeType[]
  name?: string
  value?: string
}

export const CustomAttributeSchema: Schema.Codec<CustomAttributeType, unknown> = Schema.Struct({
  groupValues: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => CustomAttributeSchema)).annotate({
      description:
        'Subattributes within this attribute group. Exactly one of value or groupValues must be provided.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the attribute. Underscores will be replaced by spaces upon insertion.',
    }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The value of the attribute.' })),
})

export type CustomAttribute = Schema.Schema.Type<typeof CustomAttributeSchema>

export const CustomerReturnReasonSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the reason.' }),
  ),
  reasonCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Code of the return reason. Acceptable values are: - "`betterPriceFound`" - "`changedMind`" - "`damagedOrDefectiveItem`" - "`didNotMatchDescription`" - "`doesNotFit`" - "`expiredItem`" - "`incorrectItemReceived`" - "`noLongerNeeded`" - "`notSpecified`" - "`orderedWrongItem`" - "`other`" - "`qualityNotExpected`" - "`receivedTooLate`" - "`undeliverable`" ',
    }),
  ),
})

export type CustomerReturnReason = Schema.Schema.Type<typeof CustomerReturnReasonSchema>

export const CutoffTimeSchema = Schema.Struct({
  hour: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'Hour of the cutoff time until which an order has to be placed to be processed in the same day. Required.',
    }),
  ),
  minute: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'Minute of the cutoff time until which an order has to be placed to be processed in the same day. Required.',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timezone identifier for the cutoff time (for example, "Europe/Zurich"). List of identifiers. Required.',
    }),
  ),
})

export type CutoffTime = Schema.Schema.Type<typeof CutoffTimeSchema>

export const DatafeedFetchScheduleSchema = Schema.Struct({
  dayOfMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The day of the month the feed file should be fetched (1-31).',
    }),
  ),
  fetchUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL where the feed file can be fetched. Google Merchant Center will support automatic scheduled uploads using the HTTP, HTTPS, FTP, or SFTP protocols, so the value will need to be a valid link using one of those four protocols.',
    }),
  ),
  hour: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The hour of the day the feed file should be fetched (0-23).',
    }),
  ),
  minuteOfHour: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The minute of the hour the feed file should be fetched (0-59). Read-only.',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional password for fetch_url.' }),
  ),
  paused: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the scheduled fetch is paused or not.' }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time zone used for schedule. UTC by default. For example, "America/Los_Angeles".',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional user name for fetch_url.' }),
  ),
  weekday: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The day of the week the feed file should be fetched. Acceptable values are: - "`monday`" - "`tuesday`" - "`wednesday`" - "`thursday`" - "`friday`" - "`saturday`" - "`sunday`" ',
    }),
  ),
}).annotate({
  description:
    'The required fields vary based on the frequency of fetching. For a monthly fetch schedule, day_of_month and hour are required. For a weekly fetch schedule, weekday and hour are required. For a daily fetch schedule, only hour is required.',
})

export type DatafeedFetchSchedule = Schema.Schema.Type<typeof DatafeedFetchScheduleSchema>

export const DatafeedFormatSchema = Schema.Struct({
  columnDelimiter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Delimiter for the separation of values in a delimiter-separated values feed. If not specified, the delimiter will be auto-detected. Ignored for non-DSV data feeds. Acceptable values are: - "`pipe`" - "`tab`" - "`tilde`" ',
    }),
  ),
  fileEncoding: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Character encoding scheme of the data feed. If not specified, the encoding will be auto-detected. Acceptable values are: - "`latin-1`" - "`utf-16be`" - "`utf-16le`" - "`utf-8`" - "`windows-1252`" ',
    }),
  ),
  quotingMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies how double quotes are interpreted. If not specified, the mode will be auto-detected. Ignored for non-DSV data feeds. Acceptable values are: - "`normal character`" - "`value quoting`" ',
    }),
  ),
})

export type DatafeedFormat = Schema.Schema.Type<typeof DatafeedFormatSchema>

export const DatafeedTargetSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated. Use `feedLabel` instead. The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
    }),
  ),
  excludedDestinations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of destinations to exclude for this target (corresponds to cleared check boxes in Merchant Center). Products that are excluded from all destinations for more than 7 days are automatically deleted.',
    }),
  ),
  feedLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Feed label for the DatafeedTarget. Either `country` or `feedLabel` is required. If both `feedLabel` and `country` is specified, the values must match. Must be less than or equal to 20 uppercase letters (A-Z), numbers (0-9), and dashes (-).',
    }),
  ),
  includedDestinations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`.',
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targets[].country`.',
    }),
  ),
  targetCountries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The countries where the items may be displayed. Represented as a CLDR territory code. Will be ignored for "product inventory" feeds.',
    }),
  ),
})

export type DatafeedTarget = Schema.Schema.Type<typeof DatafeedTargetSchema>

export const DatafeedSchema = Schema.Struct({
  attributeLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
    }),
  ),
  contentType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The type of data feed. For product inventory feeds, only feeds for local stores, not online stores, are supported. Acceptable values are: - "`local products`" - "`product inventory`" - "`products`" ',
    }),
  ),
  fetchSchedule: Schema.optionalKey(
    DatafeedFetchScheduleSchema.annotate({ description: 'Fetch schedule for the feed file.' }),
  ),
  fileName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The filename of the feed. All feeds must have a unique file name.',
    }),
  ),
  format: Schema.optionalKey(
    DatafeedFormatSchema.annotate({ description: 'Format of the feed file.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required for update. The ID of the data feed.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#datafeed`"',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required for insert. A descriptive name of the data feed.',
    }),
  ),
  targets: Schema.optionalKey(
    Schema.Array(DatafeedTargetSchema).annotate({
      description: 'The targets this feed should apply to (country, language, destinations).',
    }),
  ),
}).annotate({ description: 'Datafeed configuration data.' })

export type Datafeed = Schema.Schema.Type<typeof DatafeedSchema>

export const DatafeedStatusExampleSchema = Schema.Struct({
  itemId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the example item.' }),
  ),
  lineNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Line number in the data feed where the example is found.',
    }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The problematic value.' })),
}).annotate({ description: 'An example occurrence for a particular error.' })

export type DatafeedStatusExample = Schema.Schema.Type<typeof DatafeedStatusExampleSchema>

export const DatafeedStatusErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The code of the error, for example, "validation/invalid_value".',
    }),
  ),
  count: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of occurrences of the error in the feed.' }),
  ),
  examples: Schema.optionalKey(
    Schema.Array(DatafeedStatusExampleSchema).annotate({
      description: 'A list of example occurrences of the error, grouped by product.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The error message, for example, "Invalid price".' }),
  ),
}).annotate({ description: 'An error occurring in the feed, like "invalid price".' })

export type DatafeedStatusError = Schema.Schema.Type<typeof DatafeedStatusErrorSchema>

export const DatafeedStatusSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The country for which the status is reported, represented as a CLDR territory code.',
    }),
  ),
  datafeedId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the feed for which the status is reported.' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(DatafeedStatusErrorSchema).annotate({
      description: 'The list of errors occurring in the feed.',
    }),
  ),
  feedLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'The feed label status is reported for.' }),
  ),
  itemsTotal: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of items in the feed that were processed.' }),
  ),
  itemsValid: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of items in the feed that were valid.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedStatus`"',
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The two-letter ISO 639-1 language for which the status is reported.',
    }),
  ),
  lastUploadDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last date at which the feed was uploaded.' }),
  ),
  processingStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The processing status of the feed. Acceptable values are: - "`"`failure`": The feed could not be processed or all items had errors.`" - "`in progress`": The feed is being processed. - "`none`": The feed has not yet been processed. For example, a feed that has never been uploaded will have this processing status. - "`success`": The feed was processed successfully, though some items might have had errors. ',
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(DatafeedStatusErrorSchema).annotate({
      description: 'The list of errors occurring in the feed.',
    }),
  ),
}).annotate({
  description:
    'The status of a datafeed, that is, the result of the last retrieval of the datafeed computed asynchronously when the feed processing is finished.',
})

export type DatafeedStatus = Schema.Schema.Type<typeof DatafeedStatusSchema>

export const DatafeedsCustomBatchRequestEntrySchema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'An entry ID, unique within the batch request.',
    }),
  ),
  datafeed: Schema.optionalKey(
    DatafeedSchema.annotate({ description: 'The data feed to insert.' }),
  ),
  datafeedId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the data feed to get, delete or fetch.' }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the managing account.' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The method of the batch entry. Acceptable values are: - "`delete`" - "`fetchNow`" - "`get`" - "`insert`" - "`update`" ',
    }),
  ),
}).annotate({ description: 'A batch entry encoding a single non-batch datafeeds request.' })

export type DatafeedsCustomBatchRequestEntry = Schema.Schema.Type<
  typeof DatafeedsCustomBatchRequestEntrySchema
>

export const DatafeedsCustomBatchRequestSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(DatafeedsCustomBatchRequestEntrySchema).annotate({
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export type DatafeedsCustomBatchRequest = Schema.Schema.Type<
  typeof DatafeedsCustomBatchRequestSchema
>

export const DatafeedsCustomBatchResponseEntrySchema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The ID of the request entry this entry responds to.',
    }),
  ),
  datafeed: Schema.optionalKey(
    DatafeedSchema.annotate({
      description: 'The requested data feed. Defined if and only if the request was successful.',
    }),
  ),
  errors: Schema.optionalKey(
    ErrorsSchema.annotate({
      description:
        'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
    }),
  ),
}).annotate({ description: 'A batch entry encoding a single non-batch datafeeds response.' })

export type DatafeedsCustomBatchResponseEntry = Schema.Schema.Type<
  typeof DatafeedsCustomBatchResponseEntrySchema
>

export const DatafeedsCustomBatchResponseSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(DatafeedsCustomBatchResponseEntrySchema).annotate({
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedsCustomBatchResponse`".',
    }),
  ),
})

export type DatafeedsCustomBatchResponse = Schema.Schema.Type<
  typeof DatafeedsCustomBatchResponseSchema
>

export const DatafeedsFetchNowResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedsFetchNowResponse`".',
    }),
  ),
})

export type DatafeedsFetchNowResponse = Schema.Schema.Type<typeof DatafeedsFetchNowResponseSchema>

export const DatafeedsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedsListResponse`".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token for the retrieval of the next page of datafeeds.',
    }),
  ),
  resources: Schema.optionalKey(Schema.Array(DatafeedSchema)),
})

export type DatafeedsListResponse = Schema.Schema.Type<typeof DatafeedsListResponseSchema>

export const DatafeedstatusesCustomBatchRequestEntrySchema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'An entry ID, unique within the batch request.',
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated. Use `feedLabel` instead. The country to get the datafeed status for. If this parameter is provided, then `language` must also be provided. Note that for multi-target datafeeds this parameter is required.',
    }),
  ),
  datafeedId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the data feed to get.' }),
  ),
  feedLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The feed label to get the datafeed status for. If this parameter is provided, then `language` must also be provided. Note that for multi-target datafeeds this parameter is required.',
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language to get the datafeed status for. If this parameter is provided then `country` must also be provided. Note that for multi-target datafeeds this parameter is required.',
    }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the managing account.' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The method of the batch entry. Acceptable values are: - "`get`" ',
    }),
  ),
}).annotate({ description: 'A batch entry encoding a single non-batch datafeedstatuses request.' })

export type DatafeedstatusesCustomBatchRequestEntry = Schema.Schema.Type<
  typeof DatafeedstatusesCustomBatchRequestEntrySchema
>

export const DatafeedstatusesCustomBatchRequestSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(DatafeedstatusesCustomBatchRequestEntrySchema).annotate({
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export type DatafeedstatusesCustomBatchRequest = Schema.Schema.Type<
  typeof DatafeedstatusesCustomBatchRequestSchema
>

export const DatafeedstatusesCustomBatchResponseEntrySchema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The ID of the request entry this entry responds to.',
    }),
  ),
  datafeedStatus: Schema.optionalKey(
    DatafeedStatusSchema.annotate({
      description:
        'The requested data feed status. Defined if and only if the request was successful.',
    }),
  ),
  errors: Schema.optionalKey(
    ErrorsSchema.annotate({
      description:
        'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
    }),
  ),
}).annotate({ description: 'A batch entry encoding a single non-batch datafeedstatuses response.' })

export type DatafeedstatusesCustomBatchResponseEntry = Schema.Schema.Type<
  typeof DatafeedstatusesCustomBatchResponseEntrySchema
>

export const DatafeedstatusesCustomBatchResponseSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(DatafeedstatusesCustomBatchResponseEntrySchema).annotate({
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedstatusesCustomBatchResponse`".',
    }),
  ),
})

export type DatafeedstatusesCustomBatchResponse = Schema.Schema.Type<
  typeof DatafeedstatusesCustomBatchResponseSchema
>

export const DatafeedstatusesListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedstatusesListResponse`".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token for the retrieval of the next page of datafeed statuses.',
    }),
  ),
  resources: Schema.optionalKey(Schema.Array(DatafeedStatusSchema)),
})

export type DatafeedstatusesListResponse = Schema.Schema.Type<
  typeof DatafeedstatusesListResponseSchema
>

export const TimeZoneSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IANA Time Zone Database time zone, e.g. "America/New_York".',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".',
    }),
  ),
}).annotate({
  description:
    'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
})

export type TimeZone = Schema.Schema.Type<typeof TimeZoneSchema>

export const DateTimeSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
    }),
  ),
  hours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
    }),
  ),
  minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.',
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
    }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
    }),
  ),
  seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
    }),
  ),
  timeZone: Schema.optionalKey(TimeZoneSchema.annotate({ description: 'Time zone.' })),
  utcOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
    }),
  ),
}).annotate({
  description:
    "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
})

export type DateTime = Schema.Schema.Type<typeof DateTimeSchema>

export const DeliveryAreaPostalCodeRangeSchema = Schema.Struct({
  firstPostalCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A postal code or a pattern of the form prefix* denoting the inclusive lower bound of the range defining the area. Examples values: `"94108"`, `"9410*"`, `"9*"`.',
    }),
  ),
  lastPostalCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A postal code or a pattern of the form prefix* denoting the inclusive upper bound of the range defining the area (for example [070* - 078*] results in the range [07000 - 07899]). It must have the same length as `firstPostalCode`: if `firstPostalCode` is a postal code then `lastPostalCode` must be a postal code too; if firstPostalCode is a pattern then `lastPostalCode` must be a pattern with the same prefix length. Ignored if not set, then the area is defined as being all the postal codes matching `firstPostalCode`.',
    }),
  ),
}).annotate({
  description:
    'A range of postal codes that defines the delivery area. Only set `firstPostalCode` when specifying a single postal code.',
})

export type DeliveryAreaPostalCodeRange = Schema.Schema.Type<
  typeof DeliveryAreaPostalCodeRangeSchema
>

export const DeliveryAreaSchema = Schema.Struct({
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The country that the product can be delivered to. Submit a [unicode CLDR region](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) such as `US` or `CH`.',
    }),
  ),
  postalCodeRange: Schema.optionalKey(
    DeliveryAreaPostalCodeRangeSchema.annotate({
      description:
        'A postal code, postal code range or postal code prefix that defines this area. Limited to US and AUS.',
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A state, territory, or prefecture. This is supported for the United States, Australia, and Japan. Provide a subdivision code from the ISO 3166-2 code tables ([US](https://en.wikipedia.org/wiki/ISO_3166-2:US), [AU](https://en.wikipedia.org/wiki/ISO_3166-2:AU), or [JP](https://en.wikipedia.org/wiki/ISO_3166-2:JP)) without country prefix (for example, `"NY"`, `"NSW"`, `"03"`).',
    }),
  ),
}).annotate({
  description:
    'A delivery area for the product. Only one of `countryCode` or `postalCodeRange` must be set.',
})

export type DeliveryArea = Schema.Schema.Type<typeof DeliveryAreaSchema>

export const HolidayCutoffSchema = Schema.Struct({
  deadlineDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date of the order deadline, in ISO 8601 format. For example, "2016-11-29" for 29th November 2016. Required.',
    }),
  ),
  deadlineHour: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'Hour of the day on the deadline date until which the order has to be placed to qualify for the delivery guarantee. Possible values are: 0 (midnight), 1, ..., 12 (noon), 13, ..., 23. Required.',
    }),
  ),
  deadlineTimezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timezone identifier for the deadline hour (for example, "Europe/Zurich"). List of identifiers. Required.',
    }),
  ),
  holidayId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the holiday. Required.' }),
  ),
  visibleFromDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date on which the deadline will become visible to consumers in ISO 8601 format. For example, "2016-10-31" for 31st October 2016. Required.',
    }),
  ),
})

export type HolidayCutoff = Schema.Schema.Type<typeof HolidayCutoffSchema>

export const TransitTableTransitTimeRowTransitTimeValueSchema = Schema.Struct({
  maxTransitTimeInDays: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'Must be greater than or equal to `minTransitTimeInDays`.',
    }),
  ),
  minTransitTimeInDays: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'Transit time range (min-max) in business days. 0 means same day delivery, 1 means next day delivery.',
    }),
  ),
})

export type TransitTableTransitTimeRowTransitTimeValue = Schema.Schema.Type<
  typeof TransitTableTransitTimeRowTransitTimeValueSchema
>

export const TransitTableTransitTimeRowSchema = Schema.Struct({
  values: Schema.optionalKey(Schema.Array(TransitTableTransitTimeRowTransitTimeValueSchema)),
})

export type TransitTableTransitTimeRow = Schema.Schema.Type<typeof TransitTableTransitTimeRowSchema>

export const TransitTableSchema = Schema.Struct({
  postalCodeGroupNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of postal group names. The last value can be `"all other locations"`. Example: `["zone 1", "zone 2", "all other locations"]`. The referred postal code groups must match the delivery country of the service.',
    }),
  ),
  rows: Schema.optionalKey(Schema.Array(TransitTableTransitTimeRowSchema)),
  transitTimeLabels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of transit time labels. The last value can be `"all other labels"`. Example: `["food", "electronics", "all other labels"]`.',
    }),
  ),
})

export type TransitTable = Schema.Schema.Type<typeof TransitTableSchema>

export const WarehouseBasedDeliveryTimeSchema = Schema.Struct({
  carrier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Carrier, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved through the `listSupportedCarriers` method.',
    }),
  ),
  carrierService: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved through the `listSupportedCarriers` method. The name of the service must be in the eddSupportedServices list.',
    }),
  ),
  originAdministrativeArea: Schema.optionalKey(
    Schema.String.annotate({ description: "Shipping origin's state." }),
  ),
  originCity: Schema.optionalKey(
    Schema.String.annotate({ description: "Shipping origin's city." }),
  ),
  originCountry: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Shipping origin's country represented as a [CLDR territory code](https://github.com/unicode-org/cldr/blob/latest/common/main/en.xml).",
    }),
  ),
  originPostalCode: Schema.optionalKey(Schema.String.annotate({ description: 'Shipping origin.' })),
  originStreetAddress: Schema.optionalKey(
    Schema.String.annotate({ description: "Shipping origin's street address." }),
  ),
  warehouseName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the warehouse. Warehouse name need to be matched with name. If warehouseName is set, the below fields will be ignored. The warehouse info will be read from warehouse.',
    }),
  ),
})

export type WarehouseBasedDeliveryTime = Schema.Schema.Type<typeof WarehouseBasedDeliveryTimeSchema>

export const DeliveryTimeSchema = Schema.Struct({
  cutoffTime: Schema.optionalKey(
    CutoffTimeSchema.annotate({
      description:
        'Business days cutoff time definition. If not configured the cutoff time will be defaulted to 8AM PST.',
    }),
  ),
  handlingBusinessDayConfig: Schema.optionalKey(
    BusinessDayConfigSchema.annotate({
      description:
        'The business days during which orders can be handled. If not provided, Monday to Friday business days will be assumed.',
    }),
  ),
  holidayCutoffs: Schema.optionalKey(
    Schema.Array(HolidayCutoffSchema).annotate({
      description:
        'Holiday cutoff definitions. If configured, they specify order cutoff times for holiday-specific shipping.',
    }),
  ),
  maxHandlingTimeInDays: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'Maximum number of business days spent before an order is shipped. 0 means same day shipped, 1 means next day shipped. Must be greater than or equal to `minHandlingTimeInDays`.',
    }),
  ),
  maxTransitTimeInDays: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'Maximum number of business days that are spent in transit. 0 means same day delivery, 1 means next day delivery. Must be greater than or equal to `minTransitTimeInDays`.',
    }),
  ),
  minHandlingTimeInDays: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'Minimum number of business days spent before an order is shipped. 0 means same day shipped, 1 means next day shipped.',
    }),
  ),
  minTransitTimeInDays: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'Minimum number of business days that are spent in transit. 0 means same day delivery, 1 means next day delivery. Either `{min,max}TransitTimeInDays` or `transitTimeTable` must be set, but not both.',
    }),
  ),
  transitBusinessDayConfig: Schema.optionalKey(
    BusinessDayConfigSchema.annotate({
      description:
        'The business days during which orders can be in-transit. If not provided, Monday to Friday business days will be assumed.',
    }),
  ),
  transitTimeTable: Schema.optionalKey(
    TransitTableSchema.annotate({
      description:
        'Transit time table, number of business days spent in transit based on row and column dimensions. Either `{min,max}TransitTimeInDays` or `transitTimeTable` can be set, but not both.',
    }),
  ),
  warehouseBasedDeliveryTimes: Schema.optionalKey(
    Schema.Array(WarehouseBasedDeliveryTimeSchema).annotate({
      description:
        'Indicates that the delivery time should be calculated per warehouse (shipping origin location) based on the settings of the selected carrier. When set, no other transit time related field in DeliveryTime should be set.',
    }),
  ),
})

export type DeliveryTime = Schema.Schema.Type<typeof DeliveryTimeSchema>

export const FreeListingsProgramStatusReviewIneligibilityReasonDetailsSchema = Schema.Struct({
  cooldownTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This timestamp represents end of cooldown period for review ineligbility reason `IN_COOLDOWN_PERIOD`.',
    }),
  ),
}).annotate({ description: 'Additional details for review ineligibility reasons.' })

export type FreeListingsProgramStatusReviewIneligibilityReasonDetails = Schema.Schema.Type<
  typeof FreeListingsProgramStatusReviewIneligibilityReasonDetailsSchema
>

export const FreeListingsProgramStatusRegionStatusSchema = Schema.Struct({
  disapprovalDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date by which eligibilityStatus will go from `WARNING` to `DISAPPROVED`. Only visible when your eligibilityStatus is WARNING. In [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DD`.',
    }),
  ),
  eligibilityStatus: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'APPROVED',
      'DISAPPROVED',
      'WARNING',
      'UNDER_REVIEW',
      'PENDING_REVIEW',
      'ONBOARDING',
    ]).annotate({ description: 'Eligibility status of the standard free listing program.' }),
  ),
  onboardingIssues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Issues that must be fixed to be eligible for review.',
    }),
  ),
  regionCodes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) codes for all the regions with the same `eligibilityStatus` and `reviewEligibility`.',
    }),
  ),
  reviewEligibilityStatus: Schema.optionalKey(
    Schema.Literals(['REVIEW_ELIGIBILITY_UNSPECIFIED', 'ELIGIBLE', 'INELIGIBLE']).annotate({
      description:
        'If a program is eligible for review in a specific region. Only visible if `eligibilityStatus` is `DISAPPROVED`.',
    }),
  ),
  reviewIneligibilityReason: Schema.optionalKey(
    Schema.Literals([
      'REVIEW_INELIGIBILITY_REASON_UNSPECIFIED',
      'ONBOARDING_ISSUES',
      'NOT_ENOUGH_OFFERS',
      'IN_COOLDOWN_PERIOD',
      'ALREADY_UNDER_REVIEW',
      'NO_REVIEW_REQUIRED',
      'WILL_BE_REVIEWED_AUTOMATICALLY',
      'IS_RETIRED',
      'ALREADY_REVIEWED',
    ]).annotate({
      description: 'Review ineligibility reason if account is not eligible for review.',
    }),
  ),
  reviewIneligibilityReasonDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reason a program in a specific region isn’t eligible for review. Only visible if `reviewEligibilityStatus` is `INELIGIBLE`.',
    }),
  ),
  reviewIneligibilityReasonDetails: Schema.optionalKey(
    FreeListingsProgramStatusReviewIneligibilityReasonDetailsSchema.annotate({
      description:
        'Additional information for ineligibility. If `reviewIneligibilityReason` is `IN_COOLDOWN_PERIOD`, a timestamp for the end of the cooldown period is provided.',
    }),
  ),
  reviewIssues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Issues evaluated in the review process. Fix all issues before requesting a review.',
    }),
  ),
}).annotate({ description: 'Status of program and region.' })

export type FreeListingsProgramStatusRegionStatus = Schema.Schema.Type<
  typeof FreeListingsProgramStatusRegionStatusSchema
>

export const FreeListingsProgramStatusSchema = Schema.Struct({
  globalState: Schema.optionalKey(
    Schema.Literals([
      'PROGRAM_STATE_UNSPECIFIED',
      'NOT_ENABLED',
      'NO_OFFERS_UPLOADED',
      'ENABLED',
    ]).annotate({
      description: 'State of the program. `ENABLED` if there are offers for at least one region.',
    }),
  ),
  regionStatuses: Schema.optionalKey(
    Schema.Array(FreeListingsProgramStatusRegionStatusSchema).annotate({
      description:
        'Status of the program in each region. Regions with the same status and review eligibility are grouped together in `regionCodes`.',
    }),
  ),
}).annotate({ description: 'Response message for GetFreeListingsProgramStatus.' })

export type FreeListingsProgramStatus = Schema.Schema.Type<typeof FreeListingsProgramStatusSchema>

export const RecommendationCallToActionSchema = Schema.Struct({
  intent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Intent of the action. This value describes the intent (for example, `OPEN_CREATE_EMAIL_CAMPAIGN_FLOW`) and can vary from recommendation to recommendation. This value can change over time for the same recommendation. Currently available intent values: - OPEN_CREATE_EMAIL_CAMPAIGN_FLOW: Opens a user journey where they can create a marketing email campaign. (No default URL) - OPEN_CREATE_COLLECTION_TAB: Opens a user journey where they can [create a collection](https://support.google.com/merchants/answer/9703228) for their Merchant account. (No default URL)',
      readOnly: true,
    }),
  ),
  localizedText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Localized text of the CTA. Optional.',
      readOnly: true,
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. URL of the CTA. This field will only be set for some recommendations where there is a suggested landing URL. Otherwise it will be set to an empty string. We recommend developers to use their own custom landing page according to the description of the intent field above when this uri field is empty.',
    }),
  ),
}).annotate({
  description:
    'Call to action (CTA) that explains how a merchant can implement this recommendation',
})

export type RecommendationCallToAction = Schema.Schema.Type<typeof RecommendationCallToActionSchema>

export const RecommendationDescriptionSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Text of the description.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['DESCRIPTION_TYPE_UNSPECIFIED', 'SHORT', 'LONG']).annotate({
      description: 'Output only. Type of the description.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Google-provided description for the recommendation.' })

export type RecommendationDescription = Schema.Schema.Type<typeof RecommendationDescriptionSchema>

export const RecommendationCreativeSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['CREATIVE_TYPE_UNSPECIFIED', 'VIDEO', 'PHOTO']).annotate({
      description: 'Type of the creative.',
    }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'URL of the creative.' })),
}).annotate({
  description:
    'Creative is a multimedia attachment to recommendation that can be used on the frontend.',
})

export type RecommendationCreative = Schema.Schema.Type<typeof RecommendationCreativeSchema>

export const RecommendationSchema = Schema.Struct({
  additionalCallToAction: Schema.optionalKey(
    Schema.Array(RecommendationCallToActionSchema).annotate({
      description: 'Output only. CTAs of this recommendation. Repeated.',
      readOnly: true,
    }),
  ),
  additionalDescriptions: Schema.optionalKey(
    Schema.Array(RecommendationDescriptionSchema).annotate({
      description:
        'Output only. List of additional localized descriptions for a recommendation. Localication uses the `languageCode` field in `GenerateRecommendations` requests. Not all description types are guaranteed to be present and we recommend to rely on default description.',
      readOnly: true,
    }),
  ),
  creative: Schema.optionalKey(
    Schema.Array(RecommendationCreativeSchema).annotate({
      description: 'Output only. Any creatives attached to the recommendation. Repeated.',
      readOnly: true,
    }),
  ),
  defaultCallToAction: Schema.optionalKey(
    RecommendationCallToActionSchema.annotate({
      description: 'Optional. Default CTA of the recommendation.',
    }),
  ),
  defaultDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Localized recommendation description. The localization the {@link `GenerateRecommendationsRequest.language_code`} field in {@link `GenerateRecommendationsRequest`} requests.',
    }),
  ),
  numericalImpact: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Optional. A numerical score of the impact from the recommendation's description. For example, a recommendation might suggest an upward trend in sales for a certain product. Higher number means larger impact.",
    }),
  ),
  paid: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates whether a user needs to pay when they complete the user journey suggested by the recommendation.',
    }),
  ),
  recommendationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Localized recommendation name. The localization uses the {@link `GenerateRecommendationsRequest.language_code`} field in {@link `GenerateRecommendationsRequest`} requests.',
    }),
  ),
  subType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Subtype of the recommendations. Only applicable when multiple recommendations can be generated per type, and is used as an identifier of recommendation under the same recommendation type.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Localized Recommendation Title. Localization uses the {@link `GenerateRecommendationsRequest.language_code`} field in {@link `GenerateRecommendationsRequest`} requests.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Type of the recommendation. List of currently available recommendation types: - OPPORTUNITY_CREATE_NEW_COLLECTION - OPPORTUNITY_CREATE_EMAIL_CAMPAIGN',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    "Recommendations are suggested ways to improve your merchant account's performance. For example, to engage with a feature, or start using a new Google product.",
})

export type Recommendation = Schema.Schema.Type<typeof RecommendationSchema>

export const GenerateRecommendationsResponseSchema = Schema.Struct({
  recommendations: Schema.optionalKey(
    Schema.Array(RecommendationSchema).annotate({
      description: 'Recommendations generated for a request.',
    }),
  ),
  responseToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Response token is a string created for each `GenerateRecommendationsResponse`. This token doesn't expire, and is globally unique. This token must be used when reporting interactions for recommendations.",
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Response containing generated recommendations.' })

export type GenerateRecommendationsResponse = Schema.Schema.Type<
  typeof GenerateRecommendationsResponseSchema
>

export const GmbAccountsGmbAccountSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email which identifies the Business Profile.' }),
  ),
  listingCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of listings under this account.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Business Profile.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the Business Profile (User or Business).' }),
  ),
})

export type GmbAccountsGmbAccount = Schema.Schema.Type<typeof GmbAccountsGmbAccountSchema>

export const GmbAccountsSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the Merchant Center account.' }),
  ),
  gmbAccounts: Schema.optionalKey(
    Schema.Array(GmbAccountsGmbAccountSchema).annotate({
      description: 'A list of Business Profiles which are available to the merchant.',
    }),
  ),
})

export type GmbAccounts = Schema.Schema.Type<typeof GmbAccountsSchema>

export const LocationIdSetSchema = Schema.Struct({
  locationIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A non-empty list of location IDs. They must all be of the same location type (for example, state).',
    }),
  ),
})

export type LocationIdSet = Schema.Schema.Type<typeof LocationIdSetSchema>

export const WeightSchema = Schema.Struct({
  unit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The weight unit. Acceptable values are: - "`kg`" - "`lb`" ',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The weight represented as a number. The weight can have a maximum precision of four decimal places.',
    }),
  ),
})

export type Weight = Schema.Schema.Type<typeof WeightSchema>

export const HeadersSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(LocationIdSetSchema).annotate({
      description:
        'A list of location ID sets. Must be non-empty. Can only be set if all other fields are not set.',
    }),
  ),
  numberOfItems: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of inclusive number of items upper bounds. The last value can be `"infinity"`. For example `["10", "50", "infinity"]` represents the headers "<= 10 items", "<= 50 items", and "> 50 items". Must be non-empty. Can only be set if all other fields are not set.',
    }),
  ),
  postalCodeGroupNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of postal group names. The last value can be `"all other locations"`. Example: `["zone 1", "zone 2", "all other locations"]`. The referred postal code groups must match the delivery country of the service. Must be non-empty. Can only be set if all other fields are not set.',
    }),
  ),
  prices: Schema.optionalKey(
    Schema.Array(PriceSchema).annotate({
      description:
        'A list of inclusive order price upper bounds. The last price\'s value can be `"infinity"`. For example `[{"value": "10", "currency": "USD"}, {"value": "500", "currency": "USD"}, {"value": "infinity", "currency": "USD"}]` represents the headers "<= $10", "<= $500", and "> $500". All prices within a service must have the same currency. Must be non-empty. Can only be set if all other fields are not set.',
    }),
  ),
  weights: Schema.optionalKey(
    Schema.Array(WeightSchema).annotate({
      description:
        'A list of inclusive order weight upper bounds. The last weight\'s value can be `"infinity"`. For example `[{"value": "10", "unit": "kg"}, {"value": "50", "unit": "kg"}, {"value": "infinity", "unit": "kg"}]` represents the headers "<= 10kg", "<= 50kg", and "> 50kg". All weights within a service must have the same unit. Must be non-empty. Can only be set if all other fields are not set.',
    }),
  ),
}).annotate({
  description:
    'A non-empty list of row or column headers for a table. Exactly one of `prices`, `weights`, `numItems`, `postalCodeGroupNames`, or `location` must be set.',
})

export type Headers = Schema.Schema.Type<typeof HeadersSchema>

export const HolidaysHolidaySchema = Schema.Struct({
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The CLDR territory code of the country in which the holiday is available. For example, "US", "DE", "GB". A holiday cutoff can only be configured in a shipping settings service with matching delivery country. Always present.',
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date of the holiday, in ISO 8601 format. For example, "2016-12-25" for Christmas 2016. Always present.',
    }),
  ),
  deliveryGuaranteeDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date on which the order has to arrive at the customer\'s, in ISO 8601 format. For example, "2016-12-24" for 24th December 2016. Always present.',
    }),
  ),
  deliveryGuaranteeHour: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Hour of the day in the delivery location's timezone on the guaranteed delivery date by which the order has to arrive at the customer's. Possible values are: 0 (midnight), 1, ..., 12 (noon), 13, ..., 23. Always present.",
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier for the holiday to be used when configuring holiday cutoffs. Always present.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The holiday type. Always present. Acceptable values are: - "`Christmas`" - "`Easter`" - "`Father\'s Day`" - "`Halloween`" - "`Independence Day (USA)`" - "`Mother\'s Day`" - "`Thanksgiving`" - "`Valentine\'s Day`" ',
    }),
  ),
})

export type HolidaysHoliday = Schema.Schema.Type<typeof HolidaysHolidaySchema>

export const InapplicabilityDetailsSchema = Schema.Struct({
  inapplicableCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Count of this inapplicable reason code.' }),
  ),
  inapplicableReason: Schema.optionalKey(
    Schema.Literals([
      'INAPPLICABLE_REASON_UNSPECIFIED',
      'CANNOT_BEAT_BUYBOX_WINNER',
      'ALREADY_WINNING_BUYBOX',
      'TRIUMPHED_OVER_BY_SAME_TYPE_RULE',
      'TRIUMPHED_OVER_BY_OTHER_RULE_ON_OFFER',
      'RESTRICTIONS_NOT_MET',
      'UNCATEGORIZED',
      'INVALID_AUTO_PRICE_MIN',
      'INVALID_FLOOR_CONFIG',
    ]).annotate({ description: 'Reason code this rule was not applicable.' }),
  ),
}).annotate({ description: 'Map of inapplicability details.' })

export type InapplicabilityDetails = Schema.Schema.Type<typeof InapplicabilityDetailsSchema>

export const InstallmentSchema = Schema.Struct({
  amount: Schema.optionalKey(
    PriceSchema.annotate({ description: 'The amount the buyer has to pay per month.' }),
  ),
  months: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of installments the buyer has to pay.' }),
  ),
})

export type Installment = Schema.Schema.Type<typeof InstallmentSchema>

export const InvoiceSummaryAdditionalChargeSummarySchema = Schema.Struct({
  totalAmount: Schema.optionalKey(
    AmountSchema.annotate({ description: '[required] Total additional charge for this type.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[required] Type of the additional charge. Acceptable values are: - "`shipping`" ',
    }),
  ),
})

export type InvoiceSummaryAdditionalChargeSummary = Schema.Schema.Type<
  typeof InvoiceSummaryAdditionalChargeSummarySchema
>

export const InvoiceSummarySchema = Schema.Struct({
  additionalChargeSummaries: Schema.optionalKey(
    Schema.Array(InvoiceSummaryAdditionalChargeSummarySchema).annotate({
      description: 'Summary of the total amounts of the additional charges.',
    }),
  ),
  productTotal: Schema.optionalKey(
    AmountSchema.annotate({ description: '[required] Total price for the product.' }),
  ),
})

export type InvoiceSummary = Schema.Schema.Type<typeof InvoiceSummarySchema>

export const LabelIdsSchema = Schema.Struct({
  labelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The list of label IDs.' }),
  ),
}).annotate({ description: 'The IDs of labels that should be assigned to the CSS domain.' })

export type LabelIds = Schema.Schema.Type<typeof LabelIdsSchema>

export const LiaAboutPageSettingsSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the verification process for the About page. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
    }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL for the About page.' })),
})

export type LiaAboutPageSettings = Schema.Schema.Type<typeof LiaAboutPageSettingsSchema>

export const LiaInventorySettingsSchema = Schema.Struct({
  inventoryVerificationContactEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email of the contact for the inventory verification process.',
    }),
  ),
  inventoryVerificationContactName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the contact for the inventory verification process.',
    }),
  ),
  inventoryVerificationContactStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the verification contact. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the inventory verification process. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
    }),
  ),
})

export type LiaInventorySettings = Schema.Schema.Type<typeof LiaInventorySettingsSchema>

export const LiaOnDisplayToOrderSettingsSchema = Schema.Struct({
  shippingCostPolicyUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Shipping cost and policy URL.' }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the ?On display to order? feature. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
    }),
  ),
})

export type LiaOnDisplayToOrderSettings = Schema.Schema.Type<
  typeof LiaOnDisplayToOrderSettingsSchema
>

export const LiaPosDataProviderSchema = Schema.Struct({
  posDataProviderId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the POS data provider.' }),
  ),
  posExternalAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account ID by which this merchant is known to the POS data provider.',
    }),
  ),
})

export type LiaPosDataProvider = Schema.Schema.Type<typeof LiaPosDataProviderSchema>

export const LiaCountrySettingsSchema = Schema.Struct({
  about: Schema.optionalKey(
    LiaAboutPageSettingsSchema.annotate({ description: 'The settings for the About page.' }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. CLDR country code (for example, "US").' }),
  ),
  hostedLocalStorefrontActive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The status of the "Merchant hosted local storefront" feature.',
    }),
  ),
  inventory: Schema.optionalKey(
    LiaInventorySettingsSchema.annotate({ description: 'LIA inventory verification settings.' }),
  ),
  onDisplayToOrder: Schema.optionalKey(
    LiaOnDisplayToOrderSettingsSchema.annotate({
      description: 'LIA "On Display To Order" settings.',
    }),
  ),
  posDataProvider: Schema.optionalKey(
    LiaPosDataProviderSchema.annotate({
      description: 'The POS data provider linked with this country.',
    }),
  ),
  storePickupActive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The status of the "Store pickup" feature.' }),
  ),
})

export type LiaCountrySettings = Schema.Schema.Type<typeof LiaCountrySettingsSchema>

export const LiaSettingsSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the account to which these LIA settings belong. Ignored upon update, always present in get request responses.',
    }),
  ),
  countrySettings: Schema.optionalKey(
    Schema.Array(LiaCountrySettingsSchema).annotate({
      description: 'The LIA settings for each country.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liaSettings`"',
    }),
  ),
}).annotate({
  description:
    'Local Inventory ads (LIA) settings. All methods except listposdataproviders require the admin role.',
})

export type LiaSettings = Schema.Schema.Type<typeof LiaSettingsSchema>

export const LiasettingsCustomBatchRequestEntrySchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the account for which to get/update account LIA settings.',
    }),
  ),
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'An entry ID, unique within the batch request.',
    }),
  ),
  contactEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Inventory validation contact email. Required only for SetInventoryValidationContact.',
    }),
  ),
  contactName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Inventory validation contact name. Required only for SetInventoryValidationContact.',
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country code. Required only for RequestInventoryVerification.',
    }),
  ),
  gmbEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Business Profile. Required only for RequestGmbAccess.',
    }),
  ),
  liaSettings: Schema.optionalKey(
    LiaSettingsSchema.annotate({
      description: 'The account Lia settings to update. Only defined if the method is `update`.',
    }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the managing account.' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The method of the batch entry. Acceptable values are: - "`get`" - "`getAccessibleGmbAccounts`" - "`requestGmbAccess`" - "`requestInventoryVerification`" - "`setInventoryVerificationContact`" - "`update`" ',
    }),
  ),
  posDataProviderId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of POS data provider. Required only for SetPosProvider.',
    }),
  ),
  posExternalAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account ID by which this merchant is known to the POS provider.',
    }),
  ),
})

export type LiasettingsCustomBatchRequestEntry = Schema.Schema.Type<
  typeof LiasettingsCustomBatchRequestEntrySchema
>

export const LiasettingsCustomBatchRequestSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(LiasettingsCustomBatchRequestEntrySchema).annotate({
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export type LiasettingsCustomBatchRequest = Schema.Schema.Type<
  typeof LiasettingsCustomBatchRequestSchema
>

export const PosDataProvidersPosDataProviderSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of Pos data Provider.' }),
  ),
  fullName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The full name of this POS data Provider.' }),
  ),
  providerId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the account.' })),
})

export type PosDataProvidersPosDataProvider = Schema.Schema.Type<
  typeof PosDataProvidersPosDataProviderSchema
>

export const PosDataProvidersSchema = Schema.Struct({
  country: Schema.optionalKey(Schema.String.annotate({ description: 'Country code.' })),
  posDataProviders: Schema.optionalKey(
    Schema.Array(PosDataProvidersPosDataProviderSchema).annotate({
      description: 'A list of POS data providers.',
    }),
  ),
})

export type PosDataProviders = Schema.Schema.Type<typeof PosDataProvidersSchema>

export const LiasettingsCustomBatchResponseEntrySchema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The ID of the request entry to which this entry responds.',
    }),
  ),
  errors: Schema.optionalKey(
    ErrorsSchema.annotate({
      description: 'A list of errors defined if, and only if, the request failed.',
    }),
  ),
  gmbAccounts: Schema.optionalKey(
    GmbAccountsSchema.annotate({ description: 'The list of accessible Business Profiles.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsCustomBatchResponseEntry`"',
    }),
  ),
  liaSettings: Schema.optionalKey(
    LiaSettingsSchema.annotate({ description: 'The retrieved or updated Lia settings.' }),
  ),
  posDataProviders: Schema.optionalKey(
    Schema.Array(PosDataProvidersSchema).annotate({
      description: 'The list of POS data providers.',
    }),
  ),
})

export type LiasettingsCustomBatchResponseEntry = Schema.Schema.Type<
  typeof LiasettingsCustomBatchResponseEntrySchema
>

export const LiasettingsCustomBatchResponseSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(LiasettingsCustomBatchResponseEntrySchema).annotate({
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsCustomBatchResponse`".',
    }),
  ),
})

export type LiasettingsCustomBatchResponse = Schema.Schema.Type<
  typeof LiasettingsCustomBatchResponseSchema
>

export const LiasettingsGetAccessibleGmbAccountsResponseSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the Merchant Center account.' }),
  ),
  gmbAccounts: Schema.optionalKey(
    Schema.Array(GmbAccountsGmbAccountSchema).annotate({
      description: 'A list of Business Profiles which are available to the merchant.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsGetAccessibleGmbAccountsResponse`".',
    }),
  ),
})

export type LiasettingsGetAccessibleGmbAccountsResponse = Schema.Schema.Type<
  typeof LiasettingsGetAccessibleGmbAccountsResponseSchema
>

export const LiasettingsListPosDataProvidersResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsListPosDataProvidersResponse`".',
    }),
  ),
  posDataProviders: Schema.optionalKey(
    Schema.Array(PosDataProvidersSchema).annotate({
      description: 'The list of POS data providers for each eligible country',
    }),
  ),
})

export type LiasettingsListPosDataProvidersResponse = Schema.Schema.Type<
  typeof LiasettingsListPosDataProvidersResponseSchema
>

export const LiasettingsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsListResponse`".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token for the retrieval of the next page of LIA settings.',
    }),
  ),
  resources: Schema.optionalKey(Schema.Array(LiaSettingsSchema)),
})

export type LiasettingsListResponse = Schema.Schema.Type<typeof LiasettingsListResponseSchema>

export const LiasettingsRequestGmbAccessResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsRequestGmbAccessResponse`".',
    }),
  ),
})

export type LiasettingsRequestGmbAccessResponse = Schema.Schema.Type<
  typeof LiasettingsRequestGmbAccessResponseSchema
>

export const LiasettingsRequestInventoryVerificationResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsRequestInventoryVerificationResponse`".',
    }),
  ),
})

export type LiasettingsRequestInventoryVerificationResponse = Schema.Schema.Type<
  typeof LiasettingsRequestInventoryVerificationResponseSchema
>

export const LiasettingsSetInventoryVerificationContactResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsSetInventoryVerificationContactResponse`".',
    }),
  ),
})

export type LiasettingsSetInventoryVerificationContactResponse = Schema.Schema.Type<
  typeof LiasettingsSetInventoryVerificationContactResponseSchema
>

export const LiasettingsSetPosDataProviderResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsSetPosDataProviderResponse`".',
    }),
  ),
})

export type LiasettingsSetPosDataProviderResponse = Schema.Schema.Type<
  typeof LiasettingsSetPosDataProviderResponseSchema
>

export const ListAccountLabelsResponseSchema = Schema.Struct({
  accountLabels: Schema.optionalKey(
    Schema.Array(AccountLabelSchema).annotate({
      description: 'The labels from the specified account.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'Response message for the `ListAccountLabels` method.' })

export type ListAccountLabelsResponse = Schema.Schema.Type<typeof ListAccountLabelsResponseSchema>

export const ListAccountReturnCarrierResponseSchema = Schema.Struct({
  accountReturnCarriers: Schema.optionalKey(
    Schema.Array(AccountReturnCarrierSchema).annotate({
      description: 'List of all available account return carriers for the merchant.',
    }),
  ),
}).annotate({ description: 'Response for listing account return carriers.' })

export type ListAccountReturnCarrierResponse = Schema.Schema.Type<
  typeof ListAccountReturnCarrierResponseSchema
>

export const ListCollectionStatusesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(CollectionStatusSchema).annotate({
      description: 'The collectionstatuses listed.',
    }),
  ),
}).annotate({ description: 'Response message for the ListCollectionStatuses method.' })

export type ListCollectionStatusesResponse = Schema.Schema.Type<
  typeof ListCollectionStatusesResponseSchema
>

export const ListCollectionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(CollectionSchema).annotate({ description: 'The collections listed.' }),
  ),
}).annotate({ description: 'Response message for the ListCollections method.' })

export type ListCollectionsResponse = Schema.Schema.Type<typeof ListCollectionsResponseSchema>

export const ListConversionSourcesResponseSchema = Schema.Struct({
  conversionSources: Schema.optionalKey(
    Schema.Array(ConversionSourceSchema).annotate({ description: 'List of conversion sources.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token to be used to fetch the next results page.' }),
  ),
}).annotate({ description: 'Response message for the ListConversionSources method.' })

export type ListConversionSourcesResponse = Schema.Schema.Type<
  typeof ListConversionSourcesResponseSchema
>

export const ListCssesResponseSchema = Schema.Struct({
  csses: Schema.optionalKey(
    Schema.Array(CssSchema).annotate({
      description: 'The CSS domains affiliated with the specified CSS group.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'The response message for the `ListCsses` method' })

export type ListCssesResponse = Schema.Schema.Type<typeof ListCssesResponseSchema>

export const MethodQuotaSchema = Schema.Struct({
  method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The method name, for example `products.list`. Method name does not contain version because quota can be shared between different API versions of the same method.',
    }),
  ),
  quotaLimit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The current quota limit per day, meaning the maximum number of calls for the method.',
    }),
  ),
  quotaUsage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The current quota usage, meaning the number of calls already made to the method.',
    }),
  ),
}).annotate({
  description:
    'The quota information per method in the Content API. Includes only methods with current usage greater than zero for your account.',
})

export type MethodQuota = Schema.Schema.Type<typeof MethodQuotaSchema>

export const ListMethodQuotasResponseSchema = Schema.Struct({
  methodQuotas: Schema.optionalKey(
    Schema.Array(MethodQuotaSchema).annotate({
      description: 'The current quota usage and limits per each method.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'Response message for the ListMethodQuotas method.' })

export type ListMethodQuotasResponse = Schema.Schema.Type<typeof ListMethodQuotasResponseSchema>

export const RegionGeoTargetAreaSchema = Schema.Struct({
  geotargetCriteriaIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. A non-empty list of [location IDs](https://developers.google.com/adwords/api/docs/appendix/geotargeting). They must all be of the same location type (e.g., state).',
    }),
  ),
}).annotate({ description: 'A list of geotargets that defines the region area.' })

export type RegionGeoTargetArea = Schema.Schema.Type<typeof RegionGeoTargetAreaSchema>

export const RegionPostalCodeAreaPostalCodeRangeSchema = Schema.Struct({
  begin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A postal code or a pattern of the form prefix* denoting the inclusive lower bound of the range defining the area. Examples values: "94108", "9410*", "9*".',
    }),
  ),
  end: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A postal code or a pattern of the form prefix* denoting the inclusive upper bound of the range defining the area. It must have the same length as postalCodeRangeBegin: if postalCodeRangeBegin is a postal code then postalCodeRangeEnd must be a postal code too; if postalCodeRangeBegin is a pattern then postalCodeRangeEnd must be a pattern with the same prefix length. Optional: if not set, then the area is defined as being all the postal codes matching postalCodeRangeBegin.',
    }),
  ),
}).annotate({ description: 'A range of postal codes that defines the region area.' })

export type RegionPostalCodeAreaPostalCodeRange = Schema.Schema.Type<
  typeof RegionPostalCodeAreaPostalCodeRangeSchema
>

export const RegionPostalCodeAreaSchema = Schema.Struct({
  postalCodes: Schema.optionalKey(
    Schema.Array(RegionPostalCodeAreaPostalCodeRangeSchema).annotate({
      description: 'Required. A range of postal codes.',
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. CLDR territory code or the country the postal code group applies to.',
    }),
  ),
}).annotate({
  description:
    "A list of postal codes that defines the region area. Note: All regions defined using postal codes are accessible via the account's `ShippingSettings.postalCodeGroups` resource.",
})

export type RegionPostalCodeArea = Schema.Schema.Type<typeof RegionPostalCodeAreaSchema>

export const RegionSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the region.' }),
  ),
  geotargetArea: Schema.optionalKey(
    RegionGeoTargetAreaSchema.annotate({
      description: 'A list of geotargets that defines the region area.',
    }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Immutable. Merchant that owns the region.',
      readOnly: true,
    }),
  ),
  postalCodeArea: Schema.optionalKey(
    RegionPostalCodeAreaSchema.annotate({
      description: 'A list of postal codes that defines the region area.',
    }),
  ),
  regionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Immutable. The ID uniquely identifying each region.',
      readOnly: true,
    }),
  ),
  regionalInventoryEligible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Indicates if the region is eligible to use in the Regional Inventory configuration.',
      readOnly: true,
    }),
  ),
  shippingEligible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Indicates if the region is eligible to use in the Shipping Services configuration.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents a geographic region that you can use as a target with both the `RegionalInventory` and `ShippingSettings` services. You can define regions as collections of either postal codes or, in some countries, using predefined geotargets.',
})

export type Region = Schema.Schema.Type<typeof RegionSchema>

export const ListRegionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  regions: Schema.optionalKey(
    Schema.Array(RegionSchema).annotate({
      description: 'The regions from the specified merchant.',
    }),
  ),
}).annotate({ description: 'Response message for the `ListRegions` method.' })

export type ListRegionsResponse = Schema.Schema.Type<typeof ListRegionsResponseSchema>

export const RepricingProductReportBuyboxWinningProductStatsSchema = Schema.Struct({
  buyboxWinsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of times this product won the buybox with these rules during this time period.',
    }),
  ),
}).annotate({ description: 'Stats specific to buybox winning rules for product report.' })

export type RepricingProductReportBuyboxWinningProductStats = Schema.Schema.Type<
  typeof RepricingProductReportBuyboxWinningProductStatsSchema
>

export const PriceAmountSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'The currency of the price.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The price represented as a number.' }),
  ),
}).annotate({ description: 'The price represented as a number and currency.' })

export type PriceAmount = Schema.Schema.Type<typeof PriceAmountSchema>

export const RepricingProductReportSchema = Schema.Struct({
  applicationCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Total count of Repricer applications. This value captures how many times the rule of this type was applied to this product during this reporting period.',
    }),
  ),
  buyboxWinningProductStats: Schema.optionalKey(
    RepricingProductReportBuyboxWinningProductStatsSchema.annotate({
      description: 'Stats specific to buybox winning rules for product report (deprecated).',
    }),
  ),
  date: Schema.optionalKey(
    DateSchema.annotate({
      description:
        "Date of the stats in this report. The report starts and ends according to the merchant's timezone.",
    }),
  ),
  highWatermark: Schema.optionalKey(
    PriceAmountSchema.annotate({
      description: 'Maximum displayed price after repriced during this reporting period.',
    }),
  ),
  inapplicabilityDetails: Schema.optionalKey(
    Schema.Array(InapplicabilityDetailsSchema).annotate({
      description:
        'List of all reasons the rule did not apply to the product during the specified reporting period.',
    }),
  ),
  lowWatermark: Schema.optionalKey(
    PriceAmountSchema.annotate({
      description: 'Minimum displayed price after repriced during this reporting period.',
    }),
  ),
  orderItemCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Total unit count of impacted products ordered while the rule was active on the date of the report. This count includes all orders that were started while the rule was active, even if the rule was no longer active when the order was completed.',
    }),
  ),
  ruleIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Ids of the Repricing rule for this report.',
    }),
  ),
  totalGmv: Schema.optionalKey(
    PriceAmountSchema.annotate({
      description:
        'Total GMV generated by impacted products while the rule was active on the date of the report. This value includes all orders that were started while the rule was active, even if the rule was no longer active when the order was completed.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'REPRICING_RULE_TYPE_UNSPECIFIED',
      'TYPE_STATS_BASED',
      'TYPE_COGS_BASED',
      'TYPE_SALES_VOLUME_BASED',
      'TYPE_COMPETITIVE_PRICE',
    ]).annotate({ description: 'Type of the rule.' }),
  ),
}).annotate({
  description:
    'Resource that represents a daily Repricing product report. Each report contains stats for a single type of Repricing rule for a single product on a given day. If there are multiple rules of the same type for the product on that day, the report lists all the rules by rule ids, combines the stats, and paginates the results by date. To retrieve the stats of a particular rule, provide the rule_id in the request.',
})

export type RepricingProductReport = Schema.Schema.Type<typeof RepricingProductReportSchema>

export const ListRepricingProductReportsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token for retrieving the next page. Its absence means there is no subsequent page.',
    }),
  ),
  repricingProductReports: Schema.optionalKey(
    Schema.Array(RepricingProductReportSchema).annotate({
      description: 'Periodic reports for the given Repricing product.',
    }),
  ),
}).annotate({ description: 'Response message for the ListRepricingProductReports method.' })

export type ListRepricingProductReportsResponse = Schema.Schema.Type<
  typeof ListRepricingProductReportsResponseSchema
>

export const RepricingRuleReportBuyboxWinningRuleStatsSchema = Schema.Struct({
  buyboxWonProductCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of unique products that won the buybox with this rule during this period of time.',
    }),
  ),
}).annotate({ description: 'Stats specific to buybox winning rules for rule report.' })

export type RepricingRuleReportBuyboxWinningRuleStats = Schema.Schema.Type<
  typeof RepricingRuleReportBuyboxWinningRuleStatsSchema
>

export const RepricingRuleReportSchema = Schema.Struct({
  buyboxWinningRuleStats: Schema.optionalKey(
    RepricingRuleReportBuyboxWinningRuleStatsSchema.annotate({
      description: 'Stats specific to buybox winning rules for rule report (deprecated).',
    }),
  ),
  date: Schema.optionalKey(
    DateSchema.annotate({
      description:
        "Date of the stats in this report. The report starts and ends according to the merchant's timezone.",
    }),
  ),
  impactedProducts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of product ids that are impacted by this rule during this reporting period. Out of stock products and products not searched for by customers are examples of non-impacted products.',
    }),
  ),
  inapplicabilityDetails: Schema.optionalKey(
    Schema.Array(InapplicabilityDetailsSchema).annotate({
      description:
        'List of all reasons the rule did not apply to the inapplicable products during the specified reporting period.',
    }),
  ),
  inapplicableProducts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of product ids that are inapplicable to this rule during this reporting period. To get the inapplicable reason for a specific product, see RepricingProductReport.',
    }),
  ),
  orderItemCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Total unit count of impacted products ordered while the rule was active on the date of the report. This count includes all orders that were started while the rule was active, even if the rule was no longer active when the order was completed.',
    }),
  ),
  ruleId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Id of the Repricing rule for this report.' }),
  ),
  totalGmv: Schema.optionalKey(
    PriceAmountSchema.annotate({
      description:
        'Total GMV generated by impacted products while the rule was active on the date of the report. This value includes all orders that were started while the rule was active, even if the rule was no longer active when the order was completed.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'REPRICING_RULE_TYPE_UNSPECIFIED',
      'TYPE_STATS_BASED',
      'TYPE_COGS_BASED',
      'TYPE_SALES_VOLUME_BASED',
      'TYPE_COMPETITIVE_PRICE',
    ]).annotate({ description: 'Type of the rule.' }),
  ),
}).annotate({ description: 'Resource that represents a daily Repricing rule report. Next ID: 11' })

export type RepricingRuleReport = Schema.Schema.Type<typeof RepricingRuleReportSchema>

export const ListRepricingRuleReportsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token for retrieving the next page. Its absence means there is no subsequent page.',
    }),
  ),
  repricingRuleReports: Schema.optionalKey(
    Schema.Array(RepricingRuleReportSchema).annotate({
      description: 'Daily reports for the given Repricing rule.',
    }),
  ),
}).annotate({ description: 'Response message for the ListRepricingRuleReports method.' })

export type ListRepricingRuleReportsResponse = Schema.Schema.Type<
  typeof ListRepricingRuleReportsResponseSchema
>

export const RepricingRuleCostOfGoodsSaleRuleSchema = Schema.Struct({
  percentageDelta: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The percent change against the COGS. Ex: 20 would mean to set the adjusted price 1.2X of the COGS data.',
    }),
  ),
  priceDelta: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The price delta against the COGS. E.g. 2 means $2 more of the COGS.',
    }),
  ),
}).annotate({
  description: 'A repricing rule that changes the sale price based on cost of goods sale.',
})

export type RepricingRuleCostOfGoodsSaleRule = Schema.Schema.Type<
  typeof RepricingRuleCostOfGoodsSaleRuleSchema
>

export const RepricingRuleEffectiveTimeFixedTimePeriodSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The end time (exclusive) of the period. It can only be hour granularity.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The start time (inclusive) of the period. It can only be hour granularity.',
    }),
  ),
}).annotate({ description: 'Definition of a fixed time period.' })

export type RepricingRuleEffectiveTimeFixedTimePeriod = Schema.Schema.Type<
  typeof RepricingRuleEffectiveTimeFixedTimePeriodSchema
>

export const RepricingRuleEffectiveTimeSchema = Schema.Struct({
  fixedTimePeriods: Schema.optionalKey(
    Schema.Array(RepricingRuleEffectiveTimeFixedTimePeriodSchema).annotate({
      description:
        'A list of fixed time periods combined with OR. The maximum number of entries is limited to 5.',
    }),
  ),
})

export type RepricingRuleEffectiveTime = Schema.Schema.Type<typeof RepricingRuleEffectiveTimeSchema>

export const RepricingRuleEligibleOfferMatcherStringMatcherSchema = Schema.Struct({
  strAttributes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'String attributes, as long as such attribute of an offer is one of the string attribute values, the offer is considered as passing the matcher. The string matcher checks an offer for inclusivity in the string attributes, not equality. Only literal string matching is supported, no regex.',
    }),
  ),
}).annotate({ description: 'Matcher by string attributes.' })

export type RepricingRuleEligibleOfferMatcherStringMatcher = Schema.Schema.Type<
  typeof RepricingRuleEligibleOfferMatcherStringMatcherSchema
>

export const RepricingRuleEligibleOfferMatcherSchema = Schema.Struct({
  brandMatcher: Schema.optionalKey(
    RepricingRuleEligibleOfferMatcherStringMatcherSchema.annotate({
      description: 'Filter by the brand.',
    }),
  ),
  itemGroupIdMatcher: Schema.optionalKey(
    RepricingRuleEligibleOfferMatcherStringMatcherSchema.annotate({
      description: 'Filter by the item group id.',
    }),
  ),
  matcherOption: Schema.optionalKey(
    Schema.Literals([
      'MATCHER_OPTION_UNSPECIFIED',
      'MATCHER_OPTION_CUSTOM_FILTER',
      'MATCHER_OPTION_USE_FEED_ATTRIBUTE',
      'MATCHER_OPTION_ALL_PRODUCTS',
    ]).annotate({
      description:
        'Determines whether to use the custom matchers or the product feed attribute "repricing_rule_id" to specify offer-rule mapping.',
    }),
  ),
  offerIdMatcher: Schema.optionalKey(
    RepricingRuleEligibleOfferMatcherStringMatcherSchema.annotate({
      description: 'Filter by the offer id.',
    }),
  ),
  skipWhenOnPromotion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "When true, the rule won't be applied to offers with active promotions.",
    }),
  ),
}).annotate({
  description:
    'Matcher that specifies eligible offers. When the USE_FEED_ATTRIBUTE option is selected, only the repricing_rule_id attribute on the product feed is used to specify offer-rule mapping. When the CUSTOM_FILTER option is selected, only the *_matcher fields are used to filter the offers for offer-rule mapping. If the CUSTOM_FILTER option is selected, an offer needs to satisfy each custom filter matcher to be eligible for a rule. Size limit: the sum of the number of entries in all the matchers should not exceed 20. For example, there can be 15 product ids and 5 brands, but not 10 product ids and 11 brands.',
})

export type RepricingRuleEligibleOfferMatcher = Schema.Schema.Type<
  typeof RepricingRuleEligibleOfferMatcherSchema
>

export const RepricingRuleRestrictionBoundarySchema = Schema.Struct({
  percentageDelta: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The percentage delta relative to the offer selling price. This field is signed. It must be negative in floor. When it is used in floor, it should be > -100. For example, if an offer is selling at $10 and this field is -30 in floor, the repricing rule only applies if the calculated new price is >= $7.',
    }),
  ),
  priceDelta: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The price micros relative to the offer selling price. This field is signed. It must be negative in floor. For example, if an offer is selling at $10 and this field is -$2 in floor, the repricing rule only applies if the calculated new price is >= $8.',
    }),
  ),
}).annotate({ description: 'Definition of a boundary.' })

export type RepricingRuleRestrictionBoundary = Schema.Schema.Type<
  typeof RepricingRuleRestrictionBoundarySchema
>

export const RepricingRuleRestrictionSchema = Schema.Struct({
  floor: Schema.optionalKey(
    RepricingRuleRestrictionBoundarySchema.annotate({
      description:
        'The inclusive floor lower bound. The repricing rule only applies when new price >= floor.',
    }),
  ),
  useAutoPricingMinPrice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, use the AUTO_PRICING_MIN_PRICE offer attribute as the lower bound of the rule. If use_auto_pricing_min_price is true, then only offers with `AUTO_PRICING_MIN_PRICE` existing on the offer will get Repricer treatment, even if a floor value is set on the rule. Also, if use_auto_pricing_min_price is true, the floor restriction will be ignored.',
    }),
  ),
}).annotate({
  description:
    'Definition of a rule restriction. At least one of the following needs to be true: (1) use_auto_pricing_min_price is true (2) floor.price_delta exists (3) floor.percentage_delta exists If floor.price_delta and floor.percentage_delta are both set on a rule, the highest value will be chosen by the Repricer. In other words, for a product with a price of $50, if the `floor.percentage_delta` is "-10" and the floor.price_delta is "-12", the offer price will only be lowered $5 (10% lower than the original offer price).',
})

export type RepricingRuleRestriction = Schema.Schema.Type<typeof RepricingRuleRestrictionSchema>

export const RepricingRuleStatsBasedRuleSchema = Schema.Struct({
  percentageDelta: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The percent change against the price target. Valid from 0 to 100 inclusively.',
    }),
  ),
  priceDelta: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The price delta against the above price target. A positive value means the price should be adjusted to be above statistical measure, and a negative value means below. Currency code must not be included.',
    }),
  ),
}).annotate({ description: 'Definition of stats based rule.' })

export type RepricingRuleStatsBasedRule = Schema.Schema.Type<
  typeof RepricingRuleStatsBasedRuleSchema
>

export const RepricingRuleSchema = Schema.Struct({
  cogsBasedRule: Schema.optionalKey(
    RepricingRuleCostOfGoodsSaleRuleSchema.annotate({
      description:
        'The rule definition for TYPE_COGS_BASED. Required when the rule type is TYPE_COGS_BASED.',
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) (e.g. "US").',
    }),
  ),
  effectiveTimePeriod: Schema.optionalKey(
    RepricingRuleEffectiveTimeSchema.annotate({
      description: 'Required. Time period when the rule should take effect.',
    }),
  ),
  eligibleOfferMatcher: Schema.optionalKey(
    RepricingRuleEligibleOfferMatcherSchema.annotate({
      description: 'Required. Match criteria for the eligible offers.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. The two-letter ISO 639-1 language code associated with the repricing rule.',
    }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Immutable. Merchant that owns the repricing rule.',
      readOnly: true,
    }),
  ),
  paused: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Represents whether a rule is paused. A paused rule will behave like a non-paused rule within CRUD operations, with the major difference that a paused rule will not be evaluated and will have no effect on offers.',
    }),
  ),
  restriction: Schema.optionalKey(
    RepricingRuleRestrictionSchema.annotate({
      description: 'Required. Restriction of the rule appliance.',
    }),
  ),
  ruleId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Immutable. The ID to uniquely identify each repricing rule.',
      readOnly: true,
    }),
  ),
  statsBasedRule: Schema.optionalKey(
    RepricingRuleStatsBasedRuleSchema.annotate({
      description:
        'The rule definition for TYPE_STATS_BASED. Required when the rule type is TYPE_STATS_BASED.',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title for the rule.' })),
  type: Schema.optionalKey(
    Schema.Literals([
      'REPRICING_RULE_TYPE_UNSPECIFIED',
      'TYPE_STATS_BASED',
      'TYPE_COGS_BASED',
      'TYPE_SALES_VOLUME_BASED',
      'TYPE_COMPETITIVE_PRICE',
    ]).annotate({ description: 'Required. Immutable. The type of the rule.' }),
  ),
}).annotate({
  description:
    'Represents a repricing rule. A repricing rule is used by shopping serving to adjust transactable offer prices if conditions are met.',
})

export type RepricingRule = Schema.Schema.Type<typeof RepricingRuleSchema>

export const ListRepricingRulesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  repricingRules: Schema.optionalKey(
    Schema.Array(RepricingRuleSchema).annotate({
      description: 'The rules from the specified merchant.',
    }),
  ),
}).annotate({ description: 'Response message for the `ListRepricingRules` method.' })

export type ListRepricingRulesResponse = Schema.Schema.Type<typeof ListRepricingRulesResponseSchema>

export const ReturnPolicyOnlinePolicySchema = Schema.Struct({
  days: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of days items can be returned after delivery, where one day is defined to be 24 hours after the delivery timestamp. Required for `numberOfDaysAfterDelivery` returns.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'NUMBER_OF_DAYS_AFTER_DELIVERY',
      'NO_RETURNS',
      'LIFETIME_RETURNS',
    ]).annotate({ description: 'Policy type.' }),
  ),
}).annotate({ description: 'The available policies.' })

export type ReturnPolicyOnlinePolicy = Schema.Schema.Type<typeof ReturnPolicyOnlinePolicySchema>

export const ReturnPolicyOnlineRestockingFeeSchema = Schema.Struct({
  fixedFee: Schema.optionalKey(
    PriceAmountSchema.annotate({ description: 'Fixed restocking fee.' }),
  ),
  microPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Percent of total price in micros. 15,000,000 means 15% of the total price would be charged.',
    }),
  ),
}).annotate({
  description: 'The restocking fee. This can either be a fixed fee or a micro percent.',
})

export type ReturnPolicyOnlineRestockingFee = Schema.Schema.Type<
  typeof ReturnPolicyOnlineRestockingFeeSchema
>

export const ReturnPolicyOnlineReturnShippingFeeSchema = Schema.Struct({
  fixedFee: Schema.optionalKey(
    PriceAmountSchema.annotate({
      description:
        'Fixed return shipping fee amount. This value is only applicable when type is FIXED. We will treat the return shipping fee as free if type is FIXED and this value is not set.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'FIXED', 'CUSTOMER_PAYING_ACTUAL_FEE']).annotate({
      description: 'Type of return shipping fee.',
    }),
  ),
}).annotate({
  description:
    'The return shipping fee. This can either be a fixed fee or a boolean to indicate that the customer pays the actual shipping cost.',
})

export type ReturnPolicyOnlineReturnShippingFee = Schema.Schema.Type<
  typeof ReturnPolicyOnlineReturnShippingFeeSchema
>

export const ReturnPolicyOnlineReturnReasonCategoryInfoSchema = Schema.Struct({
  returnLabelSource: Schema.optionalKey(
    Schema.Literals([
      'RETURN_LABEL_SOURCE_UNSPECIFIED',
      'DOWNLOAD_AND_PRINT',
      'IN_THE_BOX',
      'CUSTOMER_RESPONSIBILITY',
    ]).annotate({ description: 'The corresponding return label source.' }),
  ),
  returnReasonCategory: Schema.optionalKey(
    Schema.Literals([
      'RETURN_REASON_CATEGORY_UNSPECIFIED',
      'BUYER_REMORSE',
      'ITEM_DEFECT',
    ]).annotate({ description: 'The return reason category.' }),
  ),
  returnShippingFee: Schema.optionalKey(
    ReturnPolicyOnlineReturnShippingFeeSchema.annotate({
      description:
        "The corresponding return shipping fee. This is only applicable when returnLabelSource is not the customer's responsibility.",
    }),
  ),
}).annotate({ description: 'The return reason category info wrapper.' })

export type ReturnPolicyOnlineReturnReasonCategoryInfo = Schema.Schema.Type<
  typeof ReturnPolicyOnlineReturnReasonCategoryInfoSchema
>

export const ReturnPolicyOnlineSchema = Schema.Struct({
  countries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The countries of sale where the return policy is applicable. The values must be a valid 2 letter ISO 3166 code, e.g. "US".',
    }),
  ),
  itemConditions: Schema.optionalKey(
    Schema.Array(Schema.Literals(['ITEM_CONDITION_UNSPECIFIED', 'NEW', 'USED'])).annotate({
      description:
        'The item conditions that are accepted for returns. This is required to not be empty unless the type of return policy is noReturns.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique user-defined label of the return policy. The same label cannot be used in different return policies for the same country. Policies with the label 'default' will apply to all products, unless a product specifies a return_policy_label attribute.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the policy as shown in Merchant Center.' }),
  ),
  policy: Schema.optionalKey(
    ReturnPolicyOnlinePolicySchema.annotate({ description: 'The return policy.' }),
  ),
  restockingFee: Schema.optionalKey(
    ReturnPolicyOnlineRestockingFeeSchema.annotate({
      description:
        'The restocking fee that applies to all return reason categories. This would be treated as a free restocking fee if the value is not set.',
    }),
  ),
  returnMethods: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['RETURN_METHOD_UNSPECIFIED', 'BY_MAIL', 'IN_STORE', 'AT_A_KIOSK']),
    ).annotate({
      description:
        'The return methods of how customers can return an item. This value is required to not be empty unless the type of return policy is noReturns.',
    }),
  ),
  returnPolicyId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Return policy ID generated by Google.',
      readOnly: true,
    }),
  ),
  returnPolicyUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The return policy uri. This can used by Google to do a sanity check for the policy.',
    }),
  ),
  returnReasonCategoryInfo: Schema.optionalKey(
    Schema.Array(ReturnPolicyOnlineReturnReasonCategoryInfoSchema).annotate({
      description:
        'The return reason category information. This required to not be empty unless the type of return policy is noReturns.',
    }),
  ),
}).annotate({
  description:
    'Return policy online object. This is currently used to represent return policies for ads and free listings programs.',
})

export type ReturnPolicyOnline = Schema.Schema.Type<typeof ReturnPolicyOnlineSchema>

export const ListReturnPolicyOnlineResponseSchema = Schema.Struct({
  returnPolicies: Schema.optionalKey(
    Schema.Array(ReturnPolicyOnlineSchema).annotate({
      description: 'The retrieved return policies.',
    }),
  ),
}).annotate({ description: 'Response message for the `ListReturnPolicyOnline` method.' })

export type ListReturnPolicyOnlineResponse = Schema.Schema.Type<
  typeof ListReturnPolicyOnlineResponseSchema
>

export const LocalInventorySchema = Schema.Struct({
  availability: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Availability of the product. For accepted attribute values, see the local product inventory feed specification.',
    }),
  ),
  customAttributes: Schema.optionalKey(
    Schema.Array(CustomAttributeSchema).annotate({
      description:
        'A list of custom (merchant-provided) attributes. Can also be used to submit any attribute of the feed specification in its generic form, for example, `{ "name": "size type", "value": "regular" }`.',
    }),
  ),
  instoreProductLocation: Schema.optionalKey(
    Schema.String.annotate({ description: 'In-store product location.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#localInventory`"',
    }),
  ),
  pickupMethod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Supported pickup method for this offer. Unless the value is "not supported", this field must be submitted together with `pickupSla`. For accepted attribute values, see the local product inventory feed specification.',
    }),
  ),
  pickupSla: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Expected date that an order will be ready for pickup relative to the order date. Must be submitted together with `pickupMethod`. For accepted attribute values, see the local product inventory feed specification.',
    }),
  ),
  price: Schema.optionalKey(PriceSchema.annotate({ description: 'Price of the product.' })),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'Quantity of the product. Must be nonnegative.',
    }),
  ),
  salePrice: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Sale price of the product. Mandatory if `sale_price_effective_date` is defined.',
    }),
  ),
  salePriceEffectiveDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A date range represented by a pair of ISO 8601 dates separated by a space, comma, or slash. Both dates may be specified as 'null' if undecided.",
    }),
  ),
  storeCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Store code of this local inventory resource.',
    }),
  ),
}).annotate({
  description:
    'Local inventory resource. For accepted attribute values, see the local product inventory feed specification.',
})

export type LocalInventory = Schema.Schema.Type<typeof LocalInventorySchema>

export const LocalinventoryCustomBatchRequestEntrySchema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'An entry ID, unique within the batch request.',
    }),
  ),
  localInventory: Schema.optionalKey(
    LocalInventorySchema.annotate({ description: 'Local inventory of the product.' }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the managing account.' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Method of the batch request entry. Acceptable values are: - "`insert`" ',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the product for which to update local inventory.',
    }),
  ),
}).annotate({ description: 'Batch entry encoding a single local inventory update request.' })

export type LocalinventoryCustomBatchRequestEntry = Schema.Schema.Type<
  typeof LocalinventoryCustomBatchRequestEntrySchema
>

export const LocalinventoryCustomBatchRequestSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(LocalinventoryCustomBatchRequestEntrySchema).annotate({
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export type LocalinventoryCustomBatchRequest = Schema.Schema.Type<
  typeof LocalinventoryCustomBatchRequestSchema
>

export const LocalinventoryCustomBatchResponseEntrySchema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The ID of the request entry this entry responds to.',
    }),
  ),
  errors: Schema.optionalKey(
    ErrorsSchema.annotate({
      description:
        'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#localinventoryCustomBatchResponseEntry`"',
    }),
  ),
}).annotate({ description: 'Batch entry encoding a single local inventory update response.' })

export type LocalinventoryCustomBatchResponseEntry = Schema.Schema.Type<
  typeof LocalinventoryCustomBatchResponseEntrySchema
>

export const LocalinventoryCustomBatchResponseSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(LocalinventoryCustomBatchResponseEntrySchema).annotate({
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#localinventoryCustomBatchResponse`".',
    }),
  ),
})

export type LocalinventoryCustomBatchResponse = Schema.Schema.Type<
  typeof LocalinventoryCustomBatchResponseSchema
>

export const LoyaltyPointsSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of loyalty points program. It is recommended to limit the name to 12 full-width characters or 24 Roman characters.',
    }),
  ),
  pointsValue: Schema.optionalKey(
    Schema.String.annotate({ description: "The retailer's loyalty points in absolute value." }),
  ),
  ratio: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The ratio of a point when converted to currency. Google assumes currency based on Merchant Center settings. If ratio is left out, it defaults to 1.0.',
    }),
  ),
})

export type LoyaltyPoints = Schema.Schema.Type<typeof LoyaltyPointsSchema>

export const MerchantRejectionReasonSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the reason.' }),
  ),
  reasonCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Code of the rejection reason.' }),
  ),
})

export type MerchantRejectionReason = Schema.Schema.Type<typeof MerchantRejectionReasonSchema>

export const RefundReasonSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the reason.' }),
  ),
  reasonCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Code of the refund reason. Acceptable values are: - "`adjustment`" - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`customerSupportRequested`" - "`deliveredLateByCarrier`" - "`deliveredTooLate`" - "`expiredItem`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`feeAdjustment`" - "`invalidCoupon`" - "`lateShipmentCredit`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceAdjustment`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`promoReallocation`" - "`qualityNotAsExpected`" - "`returnRefundAbuse`" - "`shippingCostAdjustment`" - "`shippingPriceError`" - "`taxAdjustment`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    }),
  ),
})

export type RefundReason = Schema.Schema.Type<typeof RefundReasonSchema>

export const OrderLineItemProductFeeSchema = Schema.Struct({
  amount: Schema.optionalKey(PriceSchema.annotate({ description: 'Amount of the fee.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the fee.' })),
})

export type OrderLineItemProductFee = Schema.Schema.Type<typeof OrderLineItemProductFeeSchema>

export const OrderLineItemProductVariantAttributeSchema = Schema.Struct({
  dimension: Schema.optionalKey(
    Schema.String.annotate({ description: 'The dimension of the variant.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value for the dimension.' }),
  ),
})

export type OrderLineItemProductVariantAttribute = Schema.Schema.Type<
  typeof OrderLineItemProductVariantAttributeSchema
>

export const OrderLineItemProductSchema = Schema.Struct({
  brand: Schema.optionalKey(Schema.String.annotate({ description: 'Brand of the item.' })),
  condition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Condition or state of the item. Acceptable values are: - "`new`" - "`refurbished`" - "`used`" ',
    }),
  ),
  contentLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: 'The two-letter ISO 639-1 language code for the item.' }),
  ),
  fees: Schema.optionalKey(
    Schema.Array(OrderLineItemProductFeeSchema).annotate({
      description: 'Associated fees at order creation time.',
    }),
  ),
  gtin: Schema.optionalKey(
    Schema.String.annotate({ description: 'Global Trade Item Number (GTIN) of the item.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The REST ID of the product.' })),
  imageLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of an image of the item.' }),
  ),
  itemGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Shared identifier for all variants of the same product.',
    }),
  ),
  mpn: Schema.optionalKey(
    Schema.String.annotate({ description: 'Manufacturer Part Number (MPN) of the item.' }),
  ),
  offerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'An identifier of the item.' }),
  ),
  price: Schema.optionalKey(PriceSchema.annotate({ description: 'Price of the item.' })),
  shownImage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to the cached image shown to the user when order was placed.',
    }),
  ),
  targetCountry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The CLDR territory code of the target country of the product.',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the product.' })),
  variantAttributes: Schema.optionalKey(
    Schema.Array(OrderLineItemProductVariantAttributeSchema).annotate({
      description:
        'Variant attributes for the item. These are dimensions of the product, such as color, gender, material, pattern, and size. You can find a comprehensive list of variant attributes here.',
    }),
  ),
})

export type OrderLineItemProduct = Schema.Schema.Type<typeof OrderLineItemProductSchema>

export const MonetaryAmountSchema = Schema.Struct({
  priceAmount: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'The pre-tax or post-tax price depends on the location of the order. - For countries (for example, "US". where price attribute excludes tax, this field corresponds to the pre-tax value. - For coutries (for example, "France") where price attribute includes tax, this field corresponds to the post-tax value .',
    }),
  ),
  taxAmount: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Tax value, present only for countries where price attribute excludes tax (for example, "US". No tax is referenced as 0 value with the corresponding `currency`.',
    }),
  ),
})

export type MonetaryAmount = Schema.Schema.Type<typeof MonetaryAmountSchema>

export const MerchantOrderReturnItemSchema = Schema.Struct({
  customerReturnReason: Schema.optionalKey(
    CustomerReturnReasonSchema.annotate({
      description: 'The reason that the customer chooses to return an item.',
    }),
  ),
  itemId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Product level item ID. If the returned items are of the same product, they will have the same ID.',
    }),
  ),
  merchantRejectionReason: Schema.optionalKey(
    MerchantRejectionReasonSchema.annotate({
      description: 'The reason that the merchant chose to reject an item return.',
    }),
  ),
  merchantReturnReason: Schema.optionalKey(
    RefundReasonSchema.annotate({
      description: 'The reason that merchant chooses to accept a return item.',
    }),
  ),
  product: Schema.optionalKey(
    OrderLineItemProductSchema.annotate({
      description: 'Product data from the time of the order placement.',
    }),
  ),
  refundableAmount: Schema.optionalKey(
    MonetaryAmountSchema.annotate({
      description: 'Maximum amount that can be refunded for this return item.',
    }),
  ),
  returnItemId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unit level ID for the return item. Different units of the same product will have different IDs.',
    }),
  ),
  returnShipmentIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'IDs of the return shipments that this return item belongs to.',
    }),
  ),
  shipmentGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the original shipment group. Provided for shipments with invoice support.',
    }),
  ),
  shipmentUnitId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the shipment unit assigned by the merchant. Provided for shipments with invoice support.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'State of the item. Acceptable values are: - "`canceled`" - "`new`" - "`received`" - "`refunded`" - "`rejected`" ',
    }),
  ),
})

export type MerchantOrderReturnItem = Schema.Schema.Type<typeof MerchantOrderReturnItemSchema>

export const ReturnPricingInfoSchema = Schema.Struct({
  chargeReturnShippingFee: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Default option for whether merchant should charge the customer for return shipping costs, based on customer selected return reason and merchant's return policy for the items being returned.",
    }),
  ),
  maxReturnShippingFee: Schema.optionalKey(
    MonetaryAmountSchema.annotate({
      description:
        "Maximum return shipping costs that may be charged to the customer depending on merchant's assessment of the return reason and the merchant's return policy for the items being returned.",
    }),
  ),
  refundableItemsTotalAmount: Schema.optionalKey(
    MonetaryAmountSchema.annotate({
      description:
        'Total amount that can be refunded for the items in this return. It represents the total amount received by the merchant for the items, after applying merchant coupons.',
    }),
  ),
  refundableShippingAmount: Schema.optionalKey(
    MonetaryAmountSchema.annotate({
      description: 'Maximum amount that can be refunded for the original shipping fee.',
    }),
  ),
  totalRefundedAmount: Schema.optionalKey(
    MonetaryAmountSchema.annotate({
      description:
        'Total amount already refunded by the merchant. It includes all types of refunds (items, shipping, etc.) Not provided if no refund has been applied yet.',
    }),
  ),
})

export type ReturnPricingInfo = Schema.Schema.Type<typeof ReturnPricingInfoSchema>

export const ShipmentTrackingInfoSchema = Schema.Struct({
  carrier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The shipping carrier that handles the package. Acceptable values are: - "`boxtal`" - "`bpost`" - "`chronopost`" - "`colisPrive`" - "`colissimo`" - "`cxt`" - "`deliv`" - "`dhl`" - "`dpd`" - "`dynamex`" - "`eCourier`" - "`easypost`" - "`efw`" - "`fedex`" - "`fedexSmartpost`" - "`geodis`" - "`gls`" - "`googleCourier`" - "`gsx`" - "`jdLogistics`" - "`laPoste`" - "`lasership`" - "`manual`" - "`mpx`" - "`onTrac`" - "`other`" - "`tnt`" - "`uds`" - "`ups`" - "`usps`" ',
    }),
  ),
  trackingNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tracking number for the package.' }),
  ),
})

export type ShipmentTrackingInfo = Schema.Schema.Type<typeof ShipmentTrackingInfoSchema>

export const ReturnShipmentSchema = Schema.Struct({
  creationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date of creation of the shipment, in ISO 8601 format.',
    }),
  ),
  deliveryDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date of delivery of the shipment, in ISO 8601 format.',
    }),
  ),
  returnMethodType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of the return method. Acceptable values are: - "`byMail`" - "`contactCustomerSupport`" - "`returnless`" - "`inStore`" ',
    }),
  ),
  shipmentId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Shipment ID generated by Google.' }),
  ),
  shipmentTrackingInfos: Schema.optionalKey(
    Schema.Array(ShipmentTrackingInfoSchema).annotate({
      description:
        'Tracking information of the shipment. One return shipment might be handled by several shipping carriers sequentially.',
    }),
  ),
  shippingDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date of shipping of the shipment, in ISO 8601 format.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'State of the shipment. Acceptable values are: - "`completed`" - "`new`" - "`shipped`" - "`undeliverable`" - "`pending`" ',
    }),
  ),
})

export type ReturnShipment = Schema.Schema.Type<typeof ReturnShipmentSchema>

export const MerchantOrderReturnSchema = Schema.Struct({
  creationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date of creation of the return, in ISO 8601 format.',
    }),
  ),
  merchantOrderId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Merchant defined order ID.' }),
  ),
  orderId: Schema.optionalKey(Schema.String.annotate({ description: 'Google order ID.' })),
  orderReturnId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Order return ID generated by Google.' }),
  ),
  returnItems: Schema.optionalKey(
    Schema.Array(MerchantOrderReturnItemSchema).annotate({ description: 'Items of the return.' }),
  ),
  returnPricingInfo: Schema.optionalKey(
    ReturnPricingInfoSchema.annotate({ description: 'Information about shipping costs.' }),
  ),
  returnShipments: Schema.optionalKey(
    Schema.Array(ReturnShipmentSchema).annotate({ description: 'Shipments of the return.' }),
  ),
}).annotate({
  description:
    'Order return. Production access (all methods) requires the order manager role. Sandbox access does not.',
})

export type MerchantOrderReturn = Schema.Schema.Type<typeof MerchantOrderReturnSchema>

export const MetricsSchema = Schema.Struct({
  aos: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Average order size - the average number of items in an order. **This metric cannot be segmented by product dimensions and customer_country_code.**',
    }),
  ),
  aovMicros: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Average order value in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) - the average value (total price of items) of all placed orders. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by product dimensions and customer_country_code.**",
    }),
  ),
  clicks: Schema.optionalKey(Schema.String.annotate({ description: 'Number of clicks.' })),
  conversionRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Number of conversions divided by the number of clicks, reported on the impression date. The metric is currently available only for the FREE_PRODUCT_LISTING program.',
    }),
  ),
  conversionValueMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Value of conversions in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) attributed to the product, reported on the conversion date. The metric is currently available only for the FREE_PRODUCT_LISTING program. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response.",
    }),
  ),
  conversions: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Number of conversions attributed to the product, reported on the conversion date. Depending on the attribution model, a conversion might be distributed across multiple clicks, where each click gets its own credit assigned. This metric is a sum of all such credits. The metric is currently available only for the FREE_PRODUCT_LISTING program.',
    }),
  ),
  ctr: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Click-through rate - the number of clicks merchant's products receive (clicks) divided by the number of times the products are shown (impressions).",
    }),
  ),
  daysToShip: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Average number of days between an order being placed and the order being fully shipped, reported on the last shipment date. **This metric cannot be segmented by product dimensions and customer_country_code.**',
    }),
  ),
  impressions: Schema.optionalKey(
    Schema.String.annotate({ description: "Number of times merchant's products are shown." }),
  ),
  itemDaysToShip: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Average number of days between an item being ordered and the item being **This metric cannot be segmented by customer_country_code.**',
    }),
  ),
  itemFillRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Percentage of shipped items in relation to all finalized items (shipped or rejected by the merchant; unshipped items are not taken into account), reported on the order date. Item fill rate is lowered by merchant rejections. **This metric cannot be segmented by customer_country_code.**',
    }),
  ),
  orderedItemSalesMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Total price of ordered items in micros (1 millionth of a standard unit, 1 USD = 1000000 micros). Excludes shipping, taxes (US only), and customer cancellations that happened within 30 minutes of placing the order. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
    }),
  ),
  orderedItems: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of ordered items. Excludes customer cancellations that happened within 30 minutes of placing the order. **This metric cannot be segmented by customer_country_code.**',
    }),
  ),
  orders: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of placed orders. Excludes customer cancellations that happened within 30 minutes of placing the order. **This metric cannot be segmented by product dimensions and customer_country_code.**',
    }),
  ),
  rejectedItems: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of ordered items canceled by the merchant, reported on the order date. **This metric cannot be segmented by customer_country_code.**',
    }),
  ),
  returnRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Total price of returned items divided by the total price of shipped items, reported on the order date. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
    }),
  ),
  returnedItems: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of ordered items sent back for return, reported on the date when the merchant accepted the return. **This metric cannot be segmented by customer_country_code.**',
    }),
  ),
  returnsMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Total price of ordered items sent back for return in micros (1 millionth of a standard unit, 1 USD = 1000000 micros), reported on the date when the merchant accepted the return. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
    }),
  ),
  shippedItemSalesMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Total price of shipped items in micros (1 millionth of a standard unit, 1 USD = 1000000 micros), reported on the order date. Excludes shipping and taxes (US only). The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
    }),
  ),
  shippedItems: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of shipped items, reported on the shipment date. **This metric cannot be segmented by customer_country_code.**',
    }),
  ),
  shippedOrders: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of fully shipped orders, reported on the last shipment date. **This metric cannot be segmented by product dimensions and customer_country_code.**',
    }),
  ),
  unshippedItems: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Number of ordered items not shipped up until the end of the queried day. If a multi-day period is specified in the search query, the returned value is the average number of unshipped items over the days in the queried period. **This metric cannot be segmented by customer_country_code.**',
    }),
  ),
  unshippedOrders: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Number of orders not shipped or partially shipped up until the end of the queried day. If a multi-day period is specified in the search query, the returned value is the average number of unshipped orders over the days in the queried period. **This metric cannot be segmented by product dimensions and customer_country_code.**',
    }),
  ),
}).annotate({
  description:
    "Performance metrics. Values are only set for metrics requested explicitly in the request's search query.",
})

export type Metrics = Schema.Schema.Type<typeof MetricsSchema>

export const MinimumOrderValueTableStoreCodeSetWithMovSchema = Schema.Struct({
  storeCodes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of unique store codes or empty for the catch all.',
    }),
  ),
  value: Schema.optionalKey(
    PriceSchema.annotate({ description: 'The minimum order value for the given stores.' }),
  ),
}).annotate({
  description:
    "A list of store code sets sharing the same minimum order value. At least two sets are required and the last one must be empty, which signifies 'MOV for all other stores'. Each store code can only appear once across all the sets. All prices within a service must have the same currency.",
})

export type MinimumOrderValueTableStoreCodeSetWithMov = Schema.Schema.Type<
  typeof MinimumOrderValueTableStoreCodeSetWithMovSchema
>

export const MinimumOrderValueTableSchema = Schema.Struct({
  storeCodeSetWithMovs: Schema.optionalKey(
    Schema.Array(MinimumOrderValueTableStoreCodeSetWithMovSchema),
  ),
})

export type MinimumOrderValueTable = Schema.Schema.Type<typeof MinimumOrderValueTableSchema>

export const OnboardBuyOnGoogleProgramRequestSchema = Schema.Struct({
  customerServiceEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'The customer service email.' }),
  ),
}).annotate({ description: 'Request message for the OnboardProgram method.' })

export type OnboardBuyOnGoogleProgramRequest = Schema.Schema.Type<
  typeof OnboardBuyOnGoogleProgramRequestSchema
>

export const OrderOrderAnnotationSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Key for additional google provided (as key-value pairs) annotation.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Value for additional google provided (as key-value pairs) annotation.',
    }),
  ),
})

export type OrderOrderAnnotation = Schema.Schema.Type<typeof OrderOrderAnnotationSchema>

export const OrderAddressSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'CLDR country code (for example, "US").' }),
  ),
  fullAddress: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Strings representing the lines of the printed label for mailing the order, for example: John Smith 1600 Amphitheatre Parkway Mountain View, CA, 94043 United States ',
    }),
  ),
  isPostOfficeBox: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the address is a post office box.' }),
  ),
  locality: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Postal Code or ZIP (for example, "94043").' }),
  ),
  recipientName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the recipient.' }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
    }),
  ),
  streetAddress: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Street-level part of the address. Use `\\n` to add a second line.',
    }),
  ),
})

export type OrderAddress = Schema.Schema.Type<typeof OrderAddressSchema>

export const OrderCustomerLoyaltyInfoSchema = Schema.Struct({
  loyaltyNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The loyalty card/membership number.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of card/membership holder, this field will be populated when',
    }),
  ),
})

export type OrderCustomerLoyaltyInfo = Schema.Schema.Type<typeof OrderCustomerLoyaltyInfoSchema>

export const OrderCustomerMarketingRightsInfoSchema = Schema.Struct({
  explicitMarketingPreference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last known customer selection regarding marketing preferences. In certain cases this selection might not be known, so this field would be empty. If a customer selected `granted` in their most recent order, they can be subscribed to marketing emails. Customers who have chosen `denied` must not be subscribed, or must be unsubscribed if already opted-in. Acceptable values are: - "`denied`" - "`granted`" ',
    }),
  ),
  lastUpdatedTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Timestamp when last time marketing preference was updated. Could be empty, if user wasn't offered a selection yet.",
    }),
  ),
  marketingEmailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Email address that can be used for marketing purposes. The field may be empty even if `explicitMarketingPreference` is 'granted'. This happens when retrieving an old order from the customer who deleted their account.",
    }),
  ),
})

export type OrderCustomerMarketingRightsInfo = Schema.Schema.Type<
  typeof OrderCustomerMarketingRightsInfoSchema
>

export const OrderCustomerSchema = Schema.Struct({
  fullName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Full name of the customer.' }),
  ),
  invoiceReceivingEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email address for the merchant to send value-added tax or invoice documentation of the order. Only the last document sent is made available to the customer. For more information, see About automated VAT invoicing for Buy on Google.',
    }),
  ),
  loyaltyInfo: Schema.optionalKey(
    OrderCustomerLoyaltyInfoSchema.annotate({ description: 'Loyalty program information.' }),
  ),
  marketingRightsInfo: Schema.optionalKey(
    OrderCustomerMarketingRightsInfoSchema.annotate({
      description:
        "Customer's marketing preferences. Contains the marketing opt-in information that is current at the time that the merchant call. User preference selections can change from one order to the next so preferences must be checked with every order.",
    }),
  ),
})

export type OrderCustomer = Schema.Schema.Type<typeof OrderCustomerSchema>

export const OrderDeliveryDetailsSchema = Schema.Struct({
  address: Schema.optionalKey(OrderAddressSchema.annotate({ description: 'The delivery address' })),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The phone number of the person receiving the delivery.',
    }),
  ),
})

export type OrderDeliveryDetails = Schema.Schema.Type<typeof OrderDeliveryDetailsSchema>

export const OrderLineItemAdjustmentSchema = Schema.Struct({
  priceAdjustment: Schema.optionalKey(
    PriceSchema.annotate({ description: 'Adjustment for total price of the line item.' }),
  ),
  taxAdjustment: Schema.optionalKey(
    PriceSchema.annotate({ description: 'Adjustment for total tax of the line item.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of this adjustment. Acceptable values are: - "`promotion`" ',
    }),
  ),
})

export type OrderLineItemAdjustment = Schema.Schema.Type<typeof OrderLineItemAdjustmentSchema>

export const OrderMerchantProvidedAnnotationSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Key for additional merchant provided (as key-value pairs) annotation about the line item.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Value for additional merchant provided (as key-value pairs) annotation about the line item.',
    }),
  ),
})

export type OrderMerchantProvidedAnnotation = Schema.Schema.Type<
  typeof OrderMerchantProvidedAnnotationSchema
>

export const OrderCancellationSchema = Schema.Struct({
  actor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The actor that created the cancellation. Acceptable values are: - "`customer`" - "`googleBot`" - "`googleCustomerService`" - "`googlePayments`" - "`googleSabre`" - "`merchant`" ',
    }),
  ),
  creationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date on which the cancellation has been created, in ISO 8601 format.',
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The quantity that was canceled.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for the cancellation. Orders that are canceled with a noInventory reason will lead to the removal of the product from Buy on Google until you make an update to that product. This won\'t affect your Shopping ads. Acceptable values are: - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`customerCanceled`" - "`customerInitiatedCancel`" - "`customerSupportRequested`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceError`" - "`returnRefundAbuse`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
    }),
  ),
  reasonText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The explanation of the reason.' }),
  ),
})

export type OrderCancellation = Schema.Schema.Type<typeof OrderCancellationSchema>

export const OrderLineItemReturnInfoSchema = Schema.Struct({
  daysToReturn: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. How many days later the item can be returned.',
    }),
  ),
  isReturnable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Required. Whether the item is returnable.' }),
  ),
  policyUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. URL of the item return policy.' }),
  ),
})

export type OrderLineItemReturnInfo = Schema.Schema.Type<typeof OrderLineItemReturnInfoSchema>

export const OrderReturnSchema = Schema.Struct({
  actor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The actor that created the refund. Acceptable values are: - "`customer`" - "`googleBot`" - "`googleCustomerService`" - "`googlePayments`" - "`googleSabre`" - "`merchant`" ',
    }),
  ),
  creationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date on which the item has been created, in ISO 8601 format.',
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({ description: 'Quantity that is returned.' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    }),
  ),
  reasonText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The explanation of the reason.' }),
  ),
})

export type OrderReturn = Schema.Schema.Type<typeof OrderReturnSchema>

export const OrderLineItemShippingDetailsMethodSchema = Schema.Struct({
  carrier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The carrier for the shipping. Optional. See `shipments[].carrier` for a list of acceptable values.',
    }),
  ),
  maxDaysInTransit: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'Required. Maximum transit time.',
    }),
  ),
  methodName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of the shipping method.' }),
  ),
  minDaysInTransit: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'Required. Minimum transit time.',
    }),
  ),
})

export type OrderLineItemShippingDetailsMethod = Schema.Schema.Type<
  typeof OrderLineItemShippingDetailsMethodSchema
>

export const OrderLineItemShippingDetailsSchema = Schema.Struct({
  deliverByDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The delivery by date, in ISO 8601 format.' }),
  ),
  method: Schema.optionalKey(
    OrderLineItemShippingDetailsMethodSchema.annotate({
      description: 'Required. Details of the shipping method.',
    }),
  ),
  pickupPromiseInMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'The promised time in minutes in which the order will be ready for pickup. This only applies to buy-online-pickup-in-store same-day order.',
    }),
  ),
  shipByDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The ship by date, in ISO 8601 format.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of shipment. Indicates whether `deliveryDetails` or `pickupDetails` is applicable for this shipment. Acceptable values are: - "`delivery`" - "`pickup`" ',
    }),
  ),
})

export type OrderLineItemShippingDetails = Schema.Schema.Type<
  typeof OrderLineItemShippingDetailsSchema
>

export const OrderLineItemSchema = Schema.Struct({
  adjustments: Schema.optionalKey(
    Schema.Array(OrderLineItemAdjustmentSchema).annotate({
      description: 'Price and tax adjustments applied on the line item.',
    }),
  ),
  annotations: Schema.optionalKey(
    Schema.Array(OrderMerchantProvidedAnnotationSchema).annotate({
      description: 'Annotations that are attached to the line item.',
    }),
  ),
  cancellations: Schema.optionalKey(
    Schema.Array(OrderCancellationSchema).annotate({
      description: 'Cancellations of the line item.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the line item.' })),
  price: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Total price for the line item. For example, if two items for $10 are purchased, the total price will be $20.',
    }),
  ),
  product: Schema.optionalKey(
    OrderLineItemProductSchema.annotate({
      description:
        'Product data as seen by customer from the time of the order placement. Note that certain attributes values (for example, title or gtin) might be reformatted and no longer match values submitted through product feed.',
    }),
  ),
  quantityCanceled: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({ description: 'Number of items canceled.' }),
  ),
  quantityDelivered: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({ description: 'Number of items delivered.' }),
  ),
  quantityOrdered: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({ description: 'Number of items ordered.' }),
  ),
  quantityPending: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({ description: 'Number of items pending.' }),
  ),
  quantityReadyForPickup: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'Number of items ready for pickup.',
    }),
  ),
  quantityReturned: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({ description: 'Number of items returned.' }),
  ),
  quantityShipped: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({ description: 'Number of items shipped.' }),
  ),
  quantityUndeliverable: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'Number of items undeliverable.',
    }),
  ),
  returnInfo: Schema.optionalKey(
    OrderLineItemReturnInfoSchema.annotate({
      description: 'Details of the return policy for the line item.',
    }),
  ),
  returns: Schema.optionalKey(
    Schema.Array(OrderReturnSchema).annotate({ description: 'Returns of the line item.' }),
  ),
  shippingDetails: Schema.optionalKey(
    OrderLineItemShippingDetailsSchema.annotate({
      description: 'Details of the requested shipping for the line item.',
    }),
  ),
  tax: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Total tax amount for the line item. For example, if two items are purchased, and each have a cost tax of $2, the total tax amount will be $4.',
    }),
  ),
})

export type OrderLineItem = Schema.Schema.Type<typeof OrderLineItemSchema>

export const OrderPickupDetailsCollectorSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the person picking up the shipment.' }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Phone number of the person picking up the shipment.' }),
  ),
})

export type OrderPickupDetailsCollector = Schema.Schema.Type<
  typeof OrderPickupDetailsCollectorSchema
>

export const OrderPickupDetailsSchema = Schema.Struct({
  address: Schema.optionalKey(
    OrderAddressSchema.annotate({
      description:
        'Address of the pickup location where the shipment should be sent. Note that `recipientName` in the address is the name of the business at the pickup location.',
    }),
  ),
  collectors: Schema.optionalKey(
    Schema.Array(OrderPickupDetailsCollectorSchema).annotate({
      description: 'Collectors authorized to pick up shipment from the pickup location.',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the pickup location.' }),
  ),
  pickupType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The pickup type of this order. Acceptable values are: - "`merchantStore`" - "`merchantStoreCurbside`" - "`merchantStoreLocker`" - "`thirdPartyPickupPoint`" - "`thirdPartyLocker`" ',
    }),
  ),
})

export type OrderPickupDetails = Schema.Schema.Type<typeof OrderPickupDetailsSchema>

export const OrderPromotionItemSchema = Schema.Struct({
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The line item ID of a product. Do not provide for `orders.createtestorder`.',
    }),
  ),
  offerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Offer ID of a product. Only for `orders.createtestorder`.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({ description: '`orders.createtestorder`.' }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The quantity of the associated product. Do not provide for `orders.createtestorder`.',
    }),
  ),
})

export type OrderPromotionItem = Schema.Schema.Type<typeof OrderPromotionItemSchema>

export const OrderPromotionSchema = Schema.Struct({
  applicableItems: Schema.optionalKey(
    Schema.Array(OrderPromotionItemSchema).annotate({
      description:
        'Items that this promotion may be applied to. If empty, there are no restrictions on applicable items and quantity. This field will also be empty for shipping promotions because shipping is not tied to any specific item.',
    }),
  ),
  appliedItems: Schema.optionalKey(
    Schema.Array(OrderPromotionItemSchema).annotate({
      description:
        'Items that this promotion have been applied to. Do not provide for `orders.createtestorder`. This field will be empty for shipping promotions because shipping is not tied to any specific item.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Promotion end time in ISO 8601 format. Date, time, and offset required, for example, "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z".',
    }),
  ),
  funder: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The party funding the promotion. Only `merchant` is supported for `orders.createtestorder`. Acceptable values are: - "`google`" - "`merchant`" ',
    }),
  ),
  merchantPromotionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. This field is used to identify promotions within merchants' own systems.",
    }),
  ),
  priceValue: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Estimated discount applied to price. Amount is pre-tax or post-tax depending on location of order.',
    }),
  ),
  shortTitle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short title of the promotion to be shown on the checkout page. Do not provide for `orders.createtestorder`.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Promotion start time in ISO 8601 format. Date, time, and offset required, for example, "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z".',
    }),
  ),
  subtype: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The category of the promotion. Only `moneyOff` is supported for `orders.createtestorder`. Acceptable values are: - "`buyMGetMoneyOff`" - "`buyMGetNMoneyOff`" - "`buyMGetNPercentOff`" - "`buyMGetPercentOff`" - "`freeGift`" - "`freeGiftWithItemId`" - "`freeGiftWithValue`" - "`freeShippingOvernight`" - "`freeShippingStandard`" - "`freeShippingTwoDay`" - "`moneyOff`" - "`percentOff`" - "`rewardPoints`" - "`salePrice`" ',
    }),
  ),
  taxValue: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Estimated discount applied to tax (if allowed by law). Do not provide for `orders.createtestorder`.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The title of the promotion.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The scope of the promotion. Only `product` is supported for `orders.createtestorder`. Acceptable values are: - "`product`" - "`shipping`" ',
    }),
  ),
})

export type OrderPromotion = Schema.Schema.Type<typeof OrderPromotionSchema>

export const OrderRefundSchema = Schema.Struct({
  actor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The actor that created the refund. Acceptable values are: - "`customer`" - "`googleBot`" - "`googleCustomerService`" - "`googlePayments`" - "`googleSabre`" - "`merchant`" ',
    }),
  ),
  amount: Schema.optionalKey(PriceSchema.annotate({ description: 'The amount that is refunded.' })),
  creationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date on which the item has been created, in ISO 8601 format.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for the refund. Acceptable values are: - "`adjustment`" - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`customerSupportRequested`" - "`deliveredLateByCarrier`" - "`deliveredTooLate`" - "`expiredItem`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`feeAdjustment`" - "`invalidCoupon`" - "`lateShipmentCredit`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceAdjustment`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`promoReallocation`" - "`qualityNotAsExpected`" - "`returnRefundAbuse`" - "`shippingCostAdjustment`" - "`shippingPriceError`" - "`taxAdjustment`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    }),
  ),
  reasonText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The explanation of the reason.' }),
  ),
})

export type OrderRefund = Schema.Schema.Type<typeof OrderRefundSchema>

export const OrderShipmentLineItemShipmentSchema = Schema.Struct({
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the line item that is shipped. This value is assigned by Google when an order is created. Either lineItemId or productId is required.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the product to ship. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The quantity that is shipped.',
    }),
  ),
})

export type OrderShipmentLineItemShipment = Schema.Schema.Type<
  typeof OrderShipmentLineItemShipmentSchema
>

export const OrderShipmentScheduledDeliveryDetailsSchema = Schema.Struct({
  carrierPhoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The phone number of the carrier fulfilling the delivery. The phone number is formatted as the international notation in ITU-T Recommendation E.123 (for example, "+41 44 668 1800").',
    }),
  ),
  scheduledDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date a shipment is scheduled for delivery, in ISO 8601 format.',
    }),
  ),
})

export type OrderShipmentScheduledDeliveryDetails = Schema.Schema.Type<
  typeof OrderShipmentScheduledDeliveryDetailsSchema
>

export const OrderShipmentSchema = Schema.Struct({
  carrier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The carrier handling the shipment. For supported carriers, Google includes the carrier name and tracking URL in emails to customers. For select supported carriers, Google also automatically updates the shipment status based on the provided shipment ID. *Note:* You can also use unsupported carriers, but emails to customers won\'t include the carrier name or tracking URL, and there will be no automatic order status updates. Supported carriers for "US" are: - "`ups`" (United Parcel Service) *automatic status updates* - "`usps`" (United States Postal Service) *automatic status updates* - "`fedex`" (FedEx) *automatic status updates * - "`dhl`" (DHL eCommerce) *automatic status updates* (US only) - "`ontrac`" (OnTrac) *automatic status updates * - "`dhl express`" (DHL Express) - "`deliv`" (Deliv) - "`dynamex`" (TForce) - "`lasership`" (LaserShip) - "`mpx`" (Military Parcel Xpress) - "`uds`" (United Delivery Service) - "`efw`" (Estes Forwarding Worldwide) - "`jd logistics`" (JD Logistics) - "`yunexpress`" (YunExpress) - "`china post`" (China Post) - "`china ems`" (China Post Express Mail Service) - "`singapore post`" (Singapore Post) - "`pos malaysia`" (Pos Malaysia) - "`postnl`" (PostNL) - "`ptt`" (PTT Turkish Post) - "`eub`" (ePacket) - "`chukou1`" (Chukou1 Logistics) - "`bestex`" (Best Express) - "`canada post`" (Canada Post) - "`purolator`" (Purolator) - "`canpar`" (Canpar) - "`india post`" (India Post) - "`blue dart`" (Blue Dart) - "`delhivery`" (Delhivery) - "`dtdc`" (DTDC) - "`tpc india`" (TPC India) - "`lso`" (Lone Star Overnight) - "`tww`" (Team Worldwide) - "`deliver-it`" (Deliver-IT) - "`cdl last mile`" (CDL Last Mile) Supported carriers for FR are: - "`la poste`" (La Poste) *automatic status updates * - "`colissimo`" (Colissimo by La Poste) *automatic status updates* - "`ups`" (United Parcel Service) *automatic status updates * - "`chronopost`" (Chronopost by La Poste) - "`gls`" (General Logistics Systems France) - "`dpd`" (DPD Group by GeoPost) - "`bpost`" (Belgian Post Group) - "`colis prive`" (Colis Privé) - "`boxtal`" (Boxtal) - "`geodis`" (GEODIS) - "`tnt`" (TNT) - "`db schenker`" (DB Schenker) - "`aramex`" (Aramex) ',
    }),
  ),
  creationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date on which the shipment has been created, in ISO 8601 format.',
    }),
  ),
  deliveryDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date on which the shipment has been delivered, in ISO 8601 format. Present only if `status` is `delivered`',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the shipment.' })),
  lineItems: Schema.optionalKey(
    Schema.Array(OrderShipmentLineItemShipmentSchema).annotate({
      description: 'The line items that are shipped.',
    }),
  ),
  scheduledDeliveryDetails: Schema.optionalKey(
    OrderShipmentScheduledDeliveryDetailsSchema.annotate({
      description: 'Delivery details of the shipment if scheduling is needed.',
    }),
  ),
  shipmentGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The shipment group ID of the shipment. This is set in shiplineitems request.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the shipment. Acceptable values are: - "`delivered`" - "`readyForPickup`" - "`shipped`" - "`undeliverable`" ',
    }),
  ),
  trackingId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tracking ID for the shipment.' }),
  ),
})

export type OrderShipment = Schema.Schema.Type<typeof OrderShipmentSchema>

export const OrderSchema = Schema.Struct({
  acknowledged: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the order was acknowledged.' }),
  ),
  annotations: Schema.optionalKey(
    Schema.Array(OrderOrderAnnotationSchema).annotate({
      description: 'List of key-value pairs that are attached to a given order.',
    }),
  ),
  billingAddress: Schema.optionalKey(
    OrderAddressSchema.annotate({ description: 'The billing address.' }),
  ),
  customer: Schema.optionalKey(
    OrderCustomerSchema.annotate({
      description: 'The details of the customer who placed the order.',
    }),
  ),
  deliveryDetails: Schema.optionalKey(
    OrderDeliveryDetailsSchema.annotate({
      description: 'Delivery details for shipments of type `delivery`.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The REST ID of the order. Globally unique.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#order`"',
    }),
  ),
  lineItems: Schema.optionalKey(
    Schema.Array(OrderLineItemSchema).annotate({ description: 'Line items that are ordered.' }),
  ),
  merchantId: Schema.optionalKey(Schema.String),
  merchantOrderId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Merchant-provided ID of the order.' }),
  ),
  netPriceAmount: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'The net amount for the order (price part). For example, if an order was originally for $100 and a refund was issued for $20, the net amount will be $80.',
    }),
  ),
  netTaxAmount: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'The net amount for the order (tax part). Note that in certain cases due to taxable base adjustment `netTaxAmount` might not match to a sum of tax field across all lineItems and refunds.',
    }),
  ),
  paymentStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the payment. Acceptable values are: - "`paymentCaptured`" - "`paymentRejected`" - "`paymentSecured`" - "`pendingAuthorization`" ',
    }),
  ),
  pickupDetails: Schema.optionalKey(
    OrderPickupDetailsSchema.annotate({
      description: 'Pickup details for shipments of type `pickup`.',
    }),
  ),
  placedDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date when the order was placed, in ISO 8601 format.',
    }),
  ),
  promotions: Schema.optionalKey(
    Schema.Array(OrderPromotionSchema).annotate({
      description:
        'Promotions associated with the order. To determine which promotions apply to which products, check the `Promotions[].appliedItems[].lineItemId` field against the `LineItems[].id` field for each promotion. If a promotion is applied to more than 1 offerId, divide the discount value by the number of affected offers to determine how much discount to apply to each offerId. Examples: 1. To calculate price paid by the customer for a single line item including the discount: For each promotion, subtract the `LineItems[].adjustments[].priceAdjustment.value` amount from the `LineItems[].Price.value`. 2. To calculate price paid by the customer for a single line item including the discount in case of multiple quantity: For each promotion, divide the `LineItems[].adjustments[].priceAdjustment.value` by the quantity of products then subtract the resulting value from the `LineItems[].Product.Price.value` for each quantity item. Only 1 promotion can be applied to an offerId in a given order. To refund an item which had a promotion applied to it, make sure to refund the amount after first subtracting the promotion discount from the item price. More details about the program are here.',
    }),
  ),
  refunds: Schema.optionalKey(
    Schema.Array(OrderRefundSchema).annotate({ description: 'Refunds for the order.' }),
  ),
  shipments: Schema.optionalKey(
    Schema.Array(OrderShipmentSchema).annotate({ description: 'Shipments of the order.' }),
  ),
  shippingCost: Schema.optionalKey(
    PriceSchema.annotate({ description: 'The total cost of shipping for all items.' }),
  ),
  shippingCostTax: Schema.optionalKey(
    PriceSchema.annotate({ description: 'The tax for the total shipping cost.' }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the order. Acceptable values are: - "`canceled`" - "`delivered`" - "`inProgress`" - "`partiallyDelivered`" - "`partiallyReturned`" - "`partiallyShipped`" - "`pendingShipment`" - "`returned`" - "`shipped`" ',
    }),
  ),
  taxCollector: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The party responsible for collecting and remitting taxes. Acceptable values are: - "`marketplaceFacilitator`" - "`merchant`" ',
    }),
  ),
}).annotate({
  description:
    'Order. Production access (all methods) requires the order manager role. Sandbox access does not.',
})

export type Order = Schema.Schema.Type<typeof OrderSchema>

export const OrderReportDisbursementSchema = Schema.Struct({
  disbursementAmount: Schema.optionalKey(
    PriceSchema.annotate({ description: 'The disbursement amount.' }),
  ),
  disbursementCreationDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The disbursement date, in ISO 8601 format.' }),
  ),
  disbursementDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date the disbursement was initiated, in ISO 8601 format.',
    }),
  ),
  disbursementId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the disbursement.' }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the managing account.' }),
  ),
}).annotate({ description: 'Order disbursement. All methods require the payment analyst role.' })

export type OrderReportDisbursement = Schema.Schema.Type<typeof OrderReportDisbursementSchema>

export const ProductAmountSchema = Schema.Struct({
  priceAmount: Schema.optionalKey(
    PriceSchema.annotate({
      description: 'The pre-tax or post-tax price depending on the location of the order.',
    }),
  ),
  remittedTaxAmount: Schema.optionalKey(
    PriceSchema.annotate({ description: 'Remitted tax value.' }),
  ),
  taxAmount: Schema.optionalKey(PriceSchema.annotate({ description: 'Tax value.' })),
})

export type ProductAmount = Schema.Schema.Type<typeof ProductAmountSchema>

export const OrderReportTransactionSchema = Schema.Struct({
  disbursementAmount: Schema.optionalKey(
    PriceSchema.annotate({ description: 'The disbursement amount.' }),
  ),
  disbursementCreationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date the disbursement was created, in ISO 8601 format.',
    }),
  ),
  disbursementDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date the disbursement was initiated, in ISO 8601 format.',
    }),
  ),
  disbursementId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the disbursement.' }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the managing account.' }),
  ),
  merchantOrderId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Merchant-provided ID of the order.' }),
  ),
  orderId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the order.' })),
  productAmount: Schema.optionalKey(
    ProductAmountSchema.annotate({ description: 'Total amount for the items.' }),
  ),
  transactionDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date of the transaction, in ISO 8601 format.' }),
  ),
})

export type OrderReportTransaction = Schema.Schema.Type<typeof OrderReportTransactionSchema>

export const OrderTrackingSignalLineItemDetailsSchema = Schema.Struct({
  brand: Schema.optionalKey(Schema.String.annotate({ description: 'Brand of the product.' })),
  gtin: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Global Trade Item Number.' }),
  ),
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The ID for this line item.' }),
  ),
  mpn: Schema.optionalKey(Schema.String.annotate({ description: 'The manufacturer part number.' })),
  productDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Plain text description of this product (deprecated: Please use product_title instead).',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The Content API REST ID of the product, in the form channel:contentLanguage:targetCountry:offerId.',
    }),
  ),
  productTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Plain text title of this product.' }),
  ),
  quantity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The quantity of the line item in the order.' }),
  ),
  sku: Schema.optionalKey(
    Schema.String.annotate({ description: 'Merchant SKU for this item (deprecated).' }),
  ),
  upc: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Universal product code for this item (deprecated: Please use GTIN instead).',
    }),
  ),
}).annotate({ description: 'The line items of the order.' })

export type OrderTrackingSignalLineItemDetails = Schema.Schema.Type<
  typeof OrderTrackingSignalLineItemDetailsSchema
>

export const OrderTrackingSignalShipmentLineItemMappingSchema = Schema.Struct({
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The line item ID.' }),
  ),
  quantity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The line item quantity in the shipment.' }),
  ),
  shipmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The shipment ID. This field will be hashed in returned OrderTrackingSignal creation response.',
    }),
  ),
}).annotate({
  description:
    'Represents how many items are in the shipment for the given shipment_id and line_item_id.',
})

export type OrderTrackingSignalShipmentLineItemMapping = Schema.Schema.Type<
  typeof OrderTrackingSignalShipmentLineItemMappingSchema
>

export const OrderTrackingSignalShippingInfoSchema = Schema.Struct({
  actualDeliveryTime: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The time when the shipment was actually delivered. Include the year and timezone string, if available. This field is required, if one of the following fields is absent: tracking_id or carrier_name.',
    }),
  ),
  carrierName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the shipping carrier for the delivery. This field is required if one of the following fields is absent: earliest_delivery_promise_time, latest_delivery_promise_time, and actual_delivery_time.',
    }),
  ),
  carrierServiceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The service type for fulfillment, e.g., GROUND, FIRST_CLASS, etc.',
    }),
  ),
  earliestDeliveryPromiseTime: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The earliest delivery promised time. Include the year and timezone string, if available. This field is required, if one of the following fields is absent: tracking_id or carrier_name.',
    }),
  ),
  latestDeliveryPromiseTime: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The latest delivery promised time. Include the year and timezone string, if available. This field is required, if one of the following fields is absent: tracking_id or carrier_name.',
    }),
  ),
  originPostalCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The origin postal code, as a continuous string without spaces or dashes, e.g. "95016". This field will be anonymized in returned OrderTrackingSignal creation response.',
    }),
  ),
  originRegionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [CLDR territory code] (http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) for the shipping origin.',
    }),
  ),
  shipmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The shipment ID. This field will be hashed in returned OrderTrackingSignal creation response.',
    }),
  ),
  shippedTime: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The time when the shipment was shipped. Include the year and timezone string, if available.',
    }),
  ),
  shippingStatus: Schema.optionalKey(
    Schema.Literals(['SHIPPING_STATE_UNSPECIFIED', 'SHIPPED', 'DELIVERED']).annotate({
      description: 'The status of the shipment.',
    }),
  ),
  trackingId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The tracking ID of the shipment. This field is required if one of the following fields is absent: earliest_delivery_promise_time, latest_delivery_promise_time, and actual_delivery_time.',
    }),
  ),
}).annotate({ description: 'The shipping information for the order.' })

export type OrderTrackingSignalShippingInfo = Schema.Schema.Type<
  typeof OrderTrackingSignalShippingInfoSchema
>

export const OrderTrackingSignalSchema = Schema.Struct({
  customerShippingFee: Schema.optionalKey(
    PriceAmountSchema.annotate({
      description:
        'The shipping fee of the order; this value should be set to zero in the case of free shipping.',
    }),
  ),
  deliveryPostalCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The delivery postal code, as a continuous string without spaces or dashes, e.g. "95016". This field will be anonymized in returned OrderTrackingSignal creation response.',
    }),
  ),
  deliveryRegionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The [CLDR territory code] (http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) for the shipping destination.',
    }),
  ),
  lineItems: Schema.optionalKey(
    Schema.Array(OrderTrackingSignalLineItemDetailsSchema).annotate({
      description: 'Information about line items in the order.',
    }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Google merchant ID of this order tracking signal. This value is optional. If left unset, the caller's merchant ID is used. You must request access in order to provide data on behalf of another merchant. For more information, see [Submitting Order Tracking Signals](/shopping-content/guides/order-tracking-signals).",
    }),
  ),
  orderCreatedTime: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'Required. The time when the order was created on the merchant side. Include the year and timezone string, if available.',
    }),
  ),
  orderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The ID of the order on the merchant side. This field will be hashed in returned OrderTrackingSignal creation response.',
    }),
  ),
  orderTrackingSignalId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The ID that uniquely identifies this order tracking signal.',
      readOnly: true,
    }),
  ),
  shipmentLineItemMapping: Schema.optionalKey(
    Schema.Array(OrderTrackingSignalShipmentLineItemMappingSchema).annotate({
      description: 'The mapping of the line items to the shipment information.',
    }),
  ),
  shippingInfo: Schema.optionalKey(
    Schema.Array(OrderTrackingSignalShippingInfoSchema).annotate({
      description: 'The shipping information for the order.',
    }),
  ),
}).annotate({
  description: 'Represents a merchant trade from which signals are extracted, e.g. shipping.',
})

export type OrderTrackingSignal = Schema.Schema.Type<typeof OrderTrackingSignalSchema>

export const UnitInvoiceAdditionalChargeSchema = Schema.Struct({
  additionalChargeAmount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        '[required] Amount of the additional charge per unit. *Note:* Invoicing works on a per unit bases. The `additionalChargeAmount` is the amount charged per unit, and will be multiplied by the number of entries in `shipmentUnitID`.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[required] Type of the additional charge. Acceptable values are: - "`shipping`" ',
    }),
  ),
})

export type UnitInvoiceAdditionalCharge = Schema.Schema.Type<
  typeof UnitInvoiceAdditionalChargeSchema
>

export const UnitInvoiceTaxLineSchema = Schema.Struct({
  taxAmount: Schema.optionalKey(
    PriceSchema.annotate({ description: '[required] Tax amount for the tax type.' }),
  ),
  taxName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional name of the tax type. This should only be provided if `taxType` is `otherFeeTax`.',
    }),
  ),
  taxType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[required] Type of the tax. Acceptable values are: - "`otherFee`" - "`otherFeeTax`" - "`sales`" ',
    }),
  ),
})

export type UnitInvoiceTaxLine = Schema.Schema.Type<typeof UnitInvoiceTaxLineSchema>

export const UnitInvoiceSchema = Schema.Struct({
  additionalCharges: Schema.optionalKey(
    Schema.Array(UnitInvoiceAdditionalChargeSchema).annotate({
      description: 'Additional charges for a unit, for example, shipping costs.',
    }),
  ),
  unitPrice: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        '[required] Pre-tax or post-tax price of one unit depending on the locality of the order. *Note:* Invoicing works on a per unit basis. The `unitPrice` is the price of a single unit, and will be multiplied by the number of entries in `shipmentUnitId`.',
    }),
  ),
  unitPriceTaxes: Schema.optionalKey(
    Schema.Array(UnitInvoiceTaxLineSchema).annotate({
      description: 'Tax amounts to apply to the unit price.',
    }),
  ),
})

export type UnitInvoice = Schema.Schema.Type<typeof UnitInvoiceSchema>

export const ShipmentInvoiceLineItemInvoiceSchema = Schema.Struct({
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the line item. Either lineItemId or productId must be set.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the product. This is the REST ID used in the products service. Either lineItemId or productId must be set.',
    }),
  ),
  shipmentUnitIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        '[required] The shipment unit ID is assigned by the merchant and defines individual quantities within a line item. The same ID can be assigned to units that are the same while units that differ must be assigned a different ID (for example: free or promotional units).',
    }),
  ),
  unitInvoice: Schema.optionalKey(
    UnitInvoiceSchema.annotate({ description: '[required] Invoice details for a single unit.' }),
  ),
})

export type ShipmentInvoiceLineItemInvoice = Schema.Schema.Type<
  typeof ShipmentInvoiceLineItemInvoiceSchema
>

export const OrderinvoicesCreateChargeInvoiceRequestSchema = Schema.Struct({
  invoiceId: Schema.optionalKey(
    Schema.String.annotate({ description: '[required] The ID of the invoice.' }),
  ),
  invoiceSummary: Schema.optionalKey(
    InvoiceSummarySchema.annotate({ description: '[required] Invoice summary.' }),
  ),
  lineItemInvoices: Schema.optionalKey(
    Schema.Array(ShipmentInvoiceLineItemInvoiceSchema).annotate({
      description: '[required] Invoice details per line item.',
    }),
  ),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[required] The ID of the operation, unique across all operations for a given order.',
    }),
  ),
  shipmentGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[required] ID of the shipment group. It is assigned by the merchant in the `shipLineItems` method and is used to group multiple line items that have the same kind of shipping charges.',
    }),
  ),
})

export type OrderinvoicesCreateChargeInvoiceRequest = Schema.Schema.Type<
  typeof OrderinvoicesCreateChargeInvoiceRequestSchema
>

export const OrderinvoicesCreateChargeInvoiceResponseSchema = Schema.Struct({
  executionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderinvoicesCreateChargeInvoiceResponse`".',
    }),
  ),
})

export type OrderinvoicesCreateChargeInvoiceResponse = Schema.Schema.Type<
  typeof OrderinvoicesCreateChargeInvoiceResponseSchema
>

export const OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema =
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Optional description of the refund reason.' }),
    ),
    reason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '[required] Reason for the refund. Acceptable values are: - "`adjustment`" - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`customerSupportRequested`" - "`deliveredLateByCarrier`" - "`deliveredTooLate`" - "`expiredItem`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`feeAdjustment`" - "`invalidCoupon`" - "`lateShipmentCredit`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceAdjustment`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`promoReallocation`" - "`qualityNotAsExpected`" - "`returnRefundAbuse`" - "`shippingCostAdjustment`" - "`shippingPriceError`" - "`taxAdjustment`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
      }),
    ),
  })

export type OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOption =
  Schema.Schema.Type<
    typeof OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema
  >

export const OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema =
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Optional description of the return reason.' }),
    ),
    reason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '[required] Reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
      }),
    ),
  })

export type OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOption =
  Schema.Schema.Type<
    typeof OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema
  >

export const ShipmentInvoiceSchema = Schema.Struct({
  invoiceSummary: Schema.optionalKey(
    InvoiceSummarySchema.annotate({ description: '[required] Invoice summary.' }),
  ),
  lineItemInvoices: Schema.optionalKey(
    Schema.Array(ShipmentInvoiceLineItemInvoiceSchema).annotate({
      description: '[required] Invoice details per line item.',
    }),
  ),
  shipmentGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[required] ID of the shipment group. It is assigned by the merchant in the `shipLineItems` method and is used to group multiple line items that have the same kind of shipping charges.',
    }),
  ),
})

export type ShipmentInvoice = Schema.Schema.Type<typeof ShipmentInvoiceSchema>

export const OrderinvoicesCreateRefundInvoiceRequestSchema = Schema.Struct({
  invoiceId: Schema.optionalKey(
    Schema.String.annotate({ description: '[required] The ID of the invoice.' }),
  ),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[required] The ID of the operation, unique across all operations for a given order.',
    }),
  ),
  refundOnlyOption: Schema.optionalKey(
    OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema.annotate({
      description:
        'Option to create a refund-only invoice. Exactly one of `refundOnlyOption` or `returnOption` must be provided.',
    }),
  ),
  returnOption: Schema.optionalKey(
    OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema.annotate({
      description:
        'Option to create an invoice for a refund and mark all items within the invoice as returned. Exactly one of `refundOnlyOption` or `returnOption` must be provided.',
    }),
  ),
  shipmentInvoices: Schema.optionalKey(
    Schema.Array(ShipmentInvoiceSchema).annotate({
      description: 'Invoice details for different shipment groups.',
    }),
  ),
})

export type OrderinvoicesCreateRefundInvoiceRequest = Schema.Schema.Type<
  typeof OrderinvoicesCreateRefundInvoiceRequestSchema
>

export const OrderinvoicesCreateRefundInvoiceResponseSchema = Schema.Struct({
  executionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderinvoicesCreateRefundInvoiceResponse`".',
    }),
  ),
})

export type OrderinvoicesCreateRefundInvoiceResponse = Schema.Schema.Type<
  typeof OrderinvoicesCreateRefundInvoiceResponseSchema
>

export const OrderreportsListDisbursementsResponseSchema = Schema.Struct({
  disbursements: Schema.optionalKey(
    Schema.Array(OrderReportDisbursementSchema).annotate({
      description: 'The list of disbursements.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreportsListDisbursementsResponse`".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token for the retrieval of the next page of disbursements.',
    }),
  ),
})

export type OrderreportsListDisbursementsResponse = Schema.Schema.Type<
  typeof OrderreportsListDisbursementsResponseSchema
>

export const OrderreportsListTransactionsResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreportsListTransactionsResponse`".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token for the retrieval of the next page of transactions.',
    }),
  ),
  transactions: Schema.optionalKey(
    Schema.Array(OrderReportTransactionSchema).annotate({
      description: 'The list of transactions.',
    }),
  ),
})

export type OrderreportsListTransactionsResponse = Schema.Schema.Type<
  typeof OrderreportsListTransactionsResponseSchema
>

export const OrderreturnsAcknowledgeRequestSchema = Schema.Struct({
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[required] The ID of the operation, unique across all operations for a given order return.',
    }),
  ),
})

export type OrderreturnsAcknowledgeRequest = Schema.Schema.Type<
  typeof OrderreturnsAcknowledgeRequestSchema
>

export const OrderreturnsAcknowledgeResponseSchema = Schema.Struct({
  executionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsAcknowledgeResponse`".',
    }),
  ),
})

export type OrderreturnsAcknowledgeResponse = Schema.Schema.Type<
  typeof OrderreturnsAcknowledgeResponseSchema
>

export const OrderreturnsLineItemSchema = Schema.Struct({
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the line item. This value is assigned by Google when an order is created. Either lineItemId or productId is required.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the product to cancel. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The quantity of this line item.',
    }),
  ),
})

export type OrderreturnsLineItem = Schema.Schema.Type<typeof OrderreturnsLineItemSchema>

export const OrderreturnsCreateOrderReturnRequestSchema = Schema.Struct({
  lineItems: Schema.optionalKey(
    Schema.Array(OrderreturnsLineItemSchema).annotate({
      description: 'The list of line items to return.',
    }),
  ),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  orderId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the order.' })),
  returnMethodType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The way of the package being returned.' }),
  ),
})

export type OrderreturnsCreateOrderReturnRequest = Schema.Schema.Type<
  typeof OrderreturnsCreateOrderReturnRequestSchema
>

export const OrderreturnsCreateOrderReturnResponseSchema = Schema.Struct({
  executionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsCreateOrderReturnResponse`".',
    }),
  ),
  orderReturn: Schema.optionalKey(
    MerchantOrderReturnSchema.annotate({ description: 'Created order return.' }),
  ),
})

export type OrderreturnsCreateOrderReturnResponse = Schema.Schema.Type<
  typeof OrderreturnsCreateOrderReturnResponseSchema
>

export const OrderreturnsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsListResponse`".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token for the retrieval of the next page of returns.',
    }),
  ),
  resources: Schema.optionalKey(Schema.Array(MerchantOrderReturnSchema)),
})

export type OrderreturnsListResponse = Schema.Schema.Type<typeof OrderreturnsListResponseSchema>

export const OrderreturnsPartialRefundSchema = Schema.Struct({
  priceAmount: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'The pre-tax or post-tax amount to be refunded, depending on the location of the order.',
    }),
  ),
  taxAmount: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Tax amount to be refunded. Note: This has different meaning depending on the location of the order.',
    }),
  ),
})

export type OrderreturnsPartialRefund = Schema.Schema.Type<typeof OrderreturnsPartialRefundSchema>

export const OrderreturnsRefundOperationSchema = Schema.Struct({
  fullRefund: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the item will be fully refunded. Allowed only when payment_type is FOP. Merchant can choose this refund option to indicate the full remaining amount of corresponding object to be refunded to the customer through FOP.',
    }),
  ),
  partialRefund: Schema.optionalKey(
    OrderreturnsPartialRefundSchema.annotate({
      description:
        'If this is set, the item will be partially refunded. Merchant can choose this refund option to specify the customized amount that to be refunded to the customer.',
    }),
  ),
  paymentType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The payment way of issuing refund. Default value is ORIGINAL_FOP if not set.',
    }),
  ),
  reasonText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The explanation of the reason.' }),
  ),
  returnRefundReason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Code of the refund reason.' }),
  ),
})

export type OrderreturnsRefundOperation = Schema.Schema.Type<
  typeof OrderreturnsRefundOperationSchema
>

export const OrderreturnsRejectOperationSchema = Schema.Struct({
  reason: Schema.optionalKey(Schema.String.annotate({ description: 'The reason for the return.' })),
  reasonText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The explanation of the reason.' }),
  ),
})

export type OrderreturnsRejectOperation = Schema.Schema.Type<
  typeof OrderreturnsRejectOperationSchema
>

export const OrderreturnsReturnItemSchema = Schema.Struct({
  refund: Schema.optionalKey(
    OrderreturnsRefundOperationSchema.annotate({ description: 'Refunds the item.' }),
  ),
  reject: Schema.optionalKey(
    OrderreturnsRejectOperationSchema.annotate({ description: 'Rejects the item.' }),
  ),
  returnItemId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unit level ID for the return item. Different units of the same product will have different IDs.',
    }),
  ),
})

export type OrderreturnsReturnItem = Schema.Schema.Type<typeof OrderreturnsReturnItemSchema>

export const OrderreturnsProcessRequestSchema = Schema.Struct({
  fullChargeReturnShippingCost: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Option to charge the customer return shipping cost.' }),
  ),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[required] The ID of the operation, unique across all operations for a given order return.',
    }),
  ),
  refundShippingFee: Schema.optionalKey(
    OrderreturnsRefundOperationSchema.annotate({
      description: 'Refunds for original shipping fee.',
    }),
  ),
  returnItems: Schema.optionalKey(
    Schema.Array(OrderreturnsReturnItemSchema).annotate({
      description: 'The list of items to return.',
    }),
  ),
})

export type OrderreturnsProcessRequest = Schema.Schema.Type<typeof OrderreturnsProcessRequestSchema>

export const OrderreturnsProcessResponseSchema = Schema.Struct({
  executionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsProcessResponse`".',
    }),
  ),
})

export type OrderreturnsProcessResponse = Schema.Schema.Type<
  typeof OrderreturnsProcessResponseSchema
>

export const OrdersAcknowledgeRequestSchema = Schema.Struct({
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
})

export type OrdersAcknowledgeRequest = Schema.Schema.Type<typeof OrdersAcknowledgeRequestSchema>

export const OrdersAcknowledgeResponseSchema = Schema.Struct({
  executionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersAcknowledgeResponse`".',
    }),
  ),
})

export type OrdersAcknowledgeResponse = Schema.Schema.Type<typeof OrdersAcknowledgeResponseSchema>

export const OrdersAdvanceTestOrderResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersAdvanceTestOrderResponse`".',
    }),
  ),
})

export type OrdersAdvanceTestOrderResponse = Schema.Schema.Type<
  typeof OrdersAdvanceTestOrderResponseSchema
>

export const OrdersCancelLineItemRequestSchema = Schema.Struct({
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the line item to cancel. Either lineItemId or productId is required.',
    }),
  ),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the product to cancel. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({ description: 'The quantity to cancel.' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
    }),
  ),
  reasonText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The explanation of the reason.' }),
  ),
})

export type OrdersCancelLineItemRequest = Schema.Schema.Type<
  typeof OrdersCancelLineItemRequestSchema
>

export const OrdersCancelLineItemResponseSchema = Schema.Struct({
  executionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCancelLineItemResponse`".',
    }),
  ),
})

export type OrdersCancelLineItemResponse = Schema.Schema.Type<
  typeof OrdersCancelLineItemResponseSchema
>

export const OrdersCancelRequestSchema = Schema.Struct({
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
    }),
  ),
  reasonText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The explanation of the reason.' }),
  ),
})

export type OrdersCancelRequest = Schema.Schema.Type<typeof OrdersCancelRequestSchema>

export const OrdersCancelResponseSchema = Schema.Struct({
  executionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCancelResponse`".',
    }),
  ),
})

export type OrdersCancelResponse = Schema.Schema.Type<typeof OrdersCancelResponseSchema>

export const OrdersCancelTestOrderByCustomerRequestSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for the cancellation. Acceptable values are: - "`changedMind`" - "`orderedWrongItem`" - "`other`" ',
    }),
  ),
})

export type OrdersCancelTestOrderByCustomerRequest = Schema.Schema.Type<
  typeof OrdersCancelTestOrderByCustomerRequestSchema
>

export const OrdersCancelTestOrderByCustomerResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCancelTestOrderByCustomerResponse`".',
    }),
  ),
})

export type OrdersCancelTestOrderByCustomerResponse = Schema.Schema.Type<
  typeof OrdersCancelTestOrderByCustomerResponseSchema
>

export const TestOrderAddressSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'CLDR country code (for example, "US").' }),
  ),
  fullAddress: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Strings representing the lines of the printed label for mailing the order, for example: John Smith 1600 Amphitheatre Parkway Mountain View, CA, 94043 United States ',
    }),
  ),
  isPostOfficeBox: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the address is a post office box.' }),
  ),
  locality: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Postal Code or ZIP (for example, "94043").' }),
  ),
  recipientName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the recipient.' }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
    }),
  ),
  streetAddress: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Street-level part of the address. Use `\\n` to add a second line.',
    }),
  ),
})

export type TestOrderAddress = Schema.Schema.Type<typeof TestOrderAddressSchema>

export const TestOrderDeliveryDetailsSchema = Schema.Struct({
  address: Schema.optionalKey(
    TestOrderAddressSchema.annotate({ description: 'The delivery address' }),
  ),
  isScheduledDelivery: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the order is scheduled delivery order.' }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The phone number of the person receiving the delivery.',
    }),
  ),
})

export type TestOrderDeliveryDetails = Schema.Schema.Type<typeof TestOrderDeliveryDetailsSchema>

export const TestOrderLineItemProductSchema = Schema.Struct({
  brand: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Brand of the item.' }),
  ),
  condition: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Condition or state of the item. Acceptable values are: - "`new`" ',
    }),
  ),
  contentLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The two-letter ISO 639-1 language code for the item. Acceptable values are: - "`en`" - "`fr`" ',
    }),
  ),
  fees: Schema.optionalKey(
    Schema.Array(OrderLineItemProductFeeSchema).annotate({
      description: 'Fees for the item. Optional.',
    }),
  ),
  gtin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Global Trade Item Number (GTIN) of the item. Optional.',
    }),
  ),
  imageLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. URL of an image of the item.' }),
  ),
  itemGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Shared identifier for all variants of the same product. Optional.',
    }),
  ),
  mpn: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Manufacturer Part Number (MPN) of the item. Optional.',
    }),
  ),
  offerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. An identifier of the item.' }),
  ),
  price: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Required. The price for the product. Tax is automatically calculated for orders where marketplace facilitator tax laws are applicable. Otherwise, tax settings from Merchant Center are applied.',
    }),
  ),
  targetCountry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The CLDR territory code of the target country of the product.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The title of the product.' }),
  ),
  variantAttributes: Schema.optionalKey(
    Schema.Array(OrderLineItemProductVariantAttributeSchema).annotate({
      description: 'Variant attributes for the item. Optional.',
    }),
  ),
})

export type TestOrderLineItemProduct = Schema.Schema.Type<typeof TestOrderLineItemProductSchema>

export const TestOrderLineItemSchema = Schema.Struct({
  product: Schema.optionalKey(
    TestOrderLineItemProductSchema.annotate({
      description: 'Required. Product data from the time of the order placement.',
    }),
  ),
  quantityOrdered: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'Required. Number of items ordered.',
    }),
  ),
  returnInfo: Schema.optionalKey(
    OrderLineItemReturnInfoSchema.annotate({
      description: 'Required. Details of the return policy for the line item.',
    }),
  ),
  shippingDetails: Schema.optionalKey(
    OrderLineItemShippingDetailsSchema.annotate({
      description: 'Required. Details of the requested shipping for the line item.',
    }),
  ),
})

export type TestOrderLineItem = Schema.Schema.Type<typeof TestOrderLineItemSchema>

export const TestOrderPickupDetailsPickupPersonSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Full name of the pickup person.' }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The phone number of the person picking up the items.',
    }),
  ),
})

export type TestOrderPickupDetailsPickupPerson = Schema.Schema.Type<
  typeof TestOrderPickupDetailsPickupPersonSchema
>

export const TestOrderPickupDetailsSchema = Schema.Struct({
  locationCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Code of the location defined by provider or merchant.',
    }),
  ),
  pickupLocationAddress: Schema.optionalKey(
    TestOrderAddressSchema.annotate({ description: 'Required. Pickup location address.' }),
  ),
  pickupLocationType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Pickup location type. Acceptable values are: - "`locker`" - "`store`" - "`curbside`" ',
    }),
  ),
  pickupPersons: Schema.optionalKey(
    Schema.Array(TestOrderPickupDetailsPickupPersonSchema).annotate({
      description: 'Required. all pickup persons set by users.',
    }),
  ),
})

export type TestOrderPickupDetails = Schema.Schema.Type<typeof TestOrderPickupDetailsSchema>

export const TestOrderSchema = Schema.Struct({
  deliveryDetails: Schema.optionalKey(
    TestOrderDeliveryDetailsSchema.annotate({
      description: 'Overrides the predefined delivery details if provided.',
    }),
  ),
  enableOrderinvoices: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the orderinvoices service should support this order.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#testOrder`"',
    }),
  ),
  lineItems: Schema.optionalKey(
    Schema.Array(TestOrderLineItemSchema).annotate({
      description:
        'Required. Line items that are ordered. At least one line item must be provided.',
    }),
  ),
  notificationMode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Restricted. Do not use.' }),
  ),
  pickupDetails: Schema.optionalKey(
    TestOrderPickupDetailsSchema.annotate({
      description: 'Overrides the predefined pickup details if provided.',
    }),
  ),
  predefinedBillingAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The billing address. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
    }),
  ),
  predefinedDeliveryAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Identifier of one of the predefined delivery addresses for the delivery. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
    }),
  ),
  predefinedEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Email address of the customer. Acceptable values are: - "`pog.dwight.schrute@gmail.com`" - "`pog.jim.halpert@gmail.com`" - "`penpog.pam.beesly@gmail.comding`" ',
    }),
  ),
  predefinedPickupDetails: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier of one of the predefined pickup details. Required for orders containing line items with shipping type `pickup`. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
    }),
  ),
  promotions: Schema.optionalKey(
    Schema.Array(OrderPromotionSchema).annotate({
      description: 'Promotions associated with the order.',
    }),
  ),
  shippingCost: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Required. The price of shipping for all items. Shipping tax is automatically calculated for orders where marketplace facilitator tax laws are applicable. Otherwise, tax settings from Merchant Center are applied. Note that shipping is not taxed in certain states.',
    }),
  ),
  shippingOption: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The requested shipping option. Acceptable values are: - "`economy`" - "`expedited`" - "`oneDay`" - "`sameDay`" - "`standard`" - "`twoDay`" ',
    }),
  ),
})

export type TestOrder = Schema.Schema.Type<typeof TestOrderSchema>

export const OrdersCreateTestOrderRequestSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The CLDR territory code of the country of the test order to create. Affects the currency and addresses of orders created through `template_name`, or the addresses of orders created through `test_order`. Acceptable values are: - "`US`" - "`FR`" Defaults to "`US`".',
    }),
  ),
  templateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The test order template to use. Specify as an alternative to `testOrder` as a shortcut for retrieving a template and then creating an order using that template. Acceptable values are: - "`template1`" - "`template1a`" - "`template1b`" - "`template2`" - "`template3`" ',
    }),
  ),
  testOrder: Schema.optionalKey(
    TestOrderSchema.annotate({ description: 'The test order to create.' }),
  ),
})

export type OrdersCreateTestOrderRequest = Schema.Schema.Type<
  typeof OrdersCreateTestOrderRequestSchema
>

export const OrdersCreateTestOrderResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCreateTestOrderResponse`".',
    }),
  ),
  orderId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the newly created test order.' }),
  ),
})

export type OrdersCreateTestOrderResponse = Schema.Schema.Type<
  typeof OrdersCreateTestOrderResponseSchema
>

export const OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema = Schema.Struct({
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the line item to return.' }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({ description: 'Quantity that is returned.' }),
  ),
})

export type OrdersCustomBatchRequestEntryCreateTestReturnReturnItem = Schema.Schema.Type<
  typeof OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema
>

export const OrdersCreateTestReturnRequestSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema).annotate({
      description: 'Returned items.',
    }),
  ),
})

export type OrdersCreateTestReturnRequest = Schema.Schema.Type<
  typeof OrdersCreateTestReturnRequestSchema
>

export const OrdersCreateTestReturnResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCreateTestReturnResponse`".',
    }),
  ),
  returnId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the newly created test order return.' }),
  ),
})

export type OrdersCreateTestReturnResponse = Schema.Schema.Type<
  typeof OrdersCreateTestReturnResponseSchema
>

export const OrdersCustomBatchRequestEntryRefundItemItemSchema = Schema.Struct({
  amount: Schema.optionalKey(
    MonetaryAmountSchema.annotate({
      description:
        'The total amount that is refunded. (for example, refunding $5 each for 2 products should be done by setting quantity to 2 and amount to 10$) In case of multiple refunds, this should be the amount you currently want to refund to the customer.',
    }),
  ),
  fullRefund: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, the full item will be refunded. If this is true, amount shouldn't be provided and will be ignored.",
    }),
  ),
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the line item. Either lineItemId or productId is required.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the product. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of products that are refunded.',
    }),
  ),
})

export type OrdersCustomBatchRequestEntryRefundItemItem = Schema.Schema.Type<
  typeof OrdersCustomBatchRequestEntryRefundItemItemSchema
>

export const OrdersCustomBatchRequestEntryRefundItemShippingSchema = Schema.Struct({
  amount: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'The amount that is refunded. If this is not the first refund for the shipment, this should be the newly refunded amount.',
    }),
  ),
  fullRefund: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to true, all shipping costs for the order will be refunded. If this is true, amount shouldn't be provided and will be ignored. If set to false, submit the amount of the partial shipping refund, excluding the shipping tax. The shipping tax is calculated and handled on Google's side.",
    }),
  ),
})

export type OrdersCustomBatchRequestEntryRefundItemShipping = Schema.Schema.Type<
  typeof OrdersCustomBatchRequestEntryRefundItemShippingSchema
>

export const OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema = Schema.Struct({
  carrier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
    }),
  ),
  shipmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The ID of the shipment. This is assigned by the merchant and is unique to each shipment.',
    }),
  ),
  trackingId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tracking ID for the shipment.' }),
  ),
})

export type OrdersCustomBatchRequestEntryShipLineItemsShipmentInfo = Schema.Schema.Type<
  typeof OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema
>

export const OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema =
  Schema.Struct({
    carrierPhoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The phone number of the carrier fulfilling the delivery. The phone number should be formatted as the international notation in',
      }),
    ),
    scheduledDate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The date a shipment is scheduled for delivery, in ISO 8601 format.',
      }),
    ),
  }).annotate({
    description: 'ScheduledDeliveryDetails used to update the scheduled delivery order.',
  })

export type OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetails =
  Schema.Schema.Type<
    typeof OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema
  >

export const OrdersGetByMerchantOrderIdResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersGetByMerchantOrderIdResponse`".',
    }),
  ),
  order: Schema.optionalKey(OrderSchema.annotate({ description: 'The requested order.' })),
})

export type OrdersGetByMerchantOrderIdResponse = Schema.Schema.Type<
  typeof OrdersGetByMerchantOrderIdResponseSchema
>

export const OrdersGetTestOrderTemplateResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersGetTestOrderTemplateResponse`".',
    }),
  ),
  template: Schema.optionalKey(
    TestOrderSchema.annotate({ description: 'The requested test order template.' }),
  ),
})

export type OrdersGetTestOrderTemplateResponse = Schema.Schema.Type<
  typeof OrdersGetTestOrderTemplateResponseSchema
>

export const OrdersInStoreRefundLineItemRequestSchema = Schema.Struct({
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the line item to return. Either lineItemId or productId is required.',
    }),
  ),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  priceAmount: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'The amount to be refunded. This may be pre-tax or post-tax depending on the location of the order. Required.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The quantity to return and refund.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    }),
  ),
  reasonText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The explanation of the reason.' }),
  ),
  taxAmount: Schema.optionalKey(
    PriceSchema.annotate({ description: 'The amount of tax to be refunded. Required.' }),
  ),
})

export type OrdersInStoreRefundLineItemRequest = Schema.Schema.Type<
  typeof OrdersInStoreRefundLineItemRequestSchema
>

export const OrdersInStoreRefundLineItemResponseSchema = Schema.Struct({
  executionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersInStoreRefundLineItemResponse`".',
    }),
  ),
})

export type OrdersInStoreRefundLineItemResponse = Schema.Schema.Type<
  typeof OrdersInStoreRefundLineItemResponseSchema
>

export const OrdersListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersListResponse`".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token for the retrieval of the next page of orders.',
    }),
  ),
  resources: Schema.optionalKey(Schema.Array(OrderSchema)),
})

export type OrdersListResponse = Schema.Schema.Type<typeof OrdersListResponseSchema>

export const OrdersRefundItemRequestSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(OrdersCustomBatchRequestEntryRefundItemItemSchema).annotate({
      description:
        'The items that are refunded. Either Item or Shipping must be provided in the request.',
    }),
  ),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for the refund. Acceptable values are: - "`shippingCostAdjustment`" - "`priceAdjustment`" - "`taxAdjustment`" - "`feeAdjustment`" - "`courtesyAdjustment`" - "`adjustment`" - "`customerCancelled`" - "`noInventory`" - "`productNotAsDescribed`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" - "`lateShipmentCredit`" - "`deliveredLateByCarrier`" - "`productArrivedDamaged`" ',
    }),
  ),
  reasonText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The explanation of the reason.' }),
  ),
  shipping: Schema.optionalKey(
    OrdersCustomBatchRequestEntryRefundItemShippingSchema.annotate({
      description:
        'The refund on shipping. Optional, but either Item or Shipping must be provided in the request.',
    }),
  ),
})

export type OrdersRefundItemRequest = Schema.Schema.Type<typeof OrdersRefundItemRequestSchema>

export const OrdersRefundItemResponseSchema = Schema.Struct({
  executionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersRefundItemResponse`".',
    }),
  ),
})

export type OrdersRefundItemResponse = Schema.Schema.Type<typeof OrdersRefundItemResponseSchema>

export const OrdersRefundOrderRequestSchema = Schema.Struct({
  amount: Schema.optionalKey(
    MonetaryAmountSchema.annotate({
      description:
        'The amount that is refunded. If this is not the first refund for the order, this should be the newly refunded amount.',
    }),
  ),
  fullRefund: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, the full order will be refunded, including shipping. If this is true, amount shouldn't be provided and will be ignored.",
    }),
  ),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for the refund. Acceptable values are: - "`courtesyAdjustment`" - "`other`" ',
    }),
  ),
  reasonText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The explanation of the reason.' }),
  ),
})

export type OrdersRefundOrderRequest = Schema.Schema.Type<typeof OrdersRefundOrderRequestSchema>

export const OrdersRefundOrderResponseSchema = Schema.Struct({
  executionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersRefundOrderResponse`".',
    }),
  ),
})

export type OrdersRefundOrderResponse = Schema.Schema.Type<typeof OrdersRefundOrderResponseSchema>

export const OrdersRejectReturnLineItemRequestSchema = Schema.Struct({
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the line item to return. Either lineItemId or productId is required.',
    }),
  ),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The quantity to return and refund.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for the return. Acceptable values are: - "`damagedOrUsed`" - "`missingComponent`" - "`notEligible`" - "`other`" - "`outOfReturnWindow`" ',
    }),
  ),
  reasonText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The explanation of the reason.' }),
  ),
})

export type OrdersRejectReturnLineItemRequest = Schema.Schema.Type<
  typeof OrdersRejectReturnLineItemRequestSchema
>

export const OrdersRejectReturnLineItemResponseSchema = Schema.Struct({
  executionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersRejectReturnLineItemResponse`".',
    }),
  ),
})

export type OrdersRejectReturnLineItemResponse = Schema.Schema.Type<
  typeof OrdersRejectReturnLineItemResponseSchema
>

export const OrdersReturnRefundLineItemRequestSchema = Schema.Struct({
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the line item to return. Either lineItemId or productId is required.',
    }),
  ),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  priceAmount: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'The amount to be refunded. This may be pre-tax or post-tax depending on the location of the order. If omitted, refundless return is assumed.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The quantity to return and refund. Quantity is required.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    }),
  ),
  reasonText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The explanation of the reason.' }),
  ),
  taxAmount: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'The amount of tax to be refunded. Optional, but if filled, then priceAmount must be set. Calculated automatically if not provided.',
    }),
  ),
})

export type OrdersReturnRefundLineItemRequest = Schema.Schema.Type<
  typeof OrdersReturnRefundLineItemRequestSchema
>

export const OrdersReturnRefundLineItemResponseSchema = Schema.Struct({
  executionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersReturnRefundLineItemResponse`".',
    }),
  ),
})

export type OrdersReturnRefundLineItemResponse = Schema.Schema.Type<
  typeof OrdersReturnRefundLineItemResponseSchema
>

export const OrdersSetLineItemMetadataRequestSchema = Schema.Struct({
  annotations: Schema.optionalKey(Schema.Array(OrderMerchantProvidedAnnotationSchema)),
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the line item to set metadata. Either lineItemId or productId is required.',
    }),
  ),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    }),
  ),
})

export type OrdersSetLineItemMetadataRequest = Schema.Schema.Type<
  typeof OrdersSetLineItemMetadataRequestSchema
>

export const OrdersSetLineItemMetadataResponseSchema = Schema.Struct({
  executionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersSetLineItemMetadataResponse`".',
    }),
  ),
})

export type OrdersSetLineItemMetadataResponse = Schema.Schema.Type<
  typeof OrdersSetLineItemMetadataResponseSchema
>

export const OrdersShipLineItemsRequestSchema = Schema.Struct({
  lineItems: Schema.optionalKey(
    Schema.Array(OrderShipmentLineItemShipmentSchema).annotate({
      description: 'Line items to ship.',
    }),
  ),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  shipmentGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the shipment group. Required for orders that use the orderinvoices service.',
    }),
  ),
  shipmentInfos: Schema.optionalKey(
    Schema.Array(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema).annotate({
      description:
        'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
    }),
  ),
})

export type OrdersShipLineItemsRequest = Schema.Schema.Type<typeof OrdersShipLineItemsRequestSchema>

export const OrdersShipLineItemsResponseSchema = Schema.Struct({
  executionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersShipLineItemsResponse`".',
    }),
  ),
})

export type OrdersShipLineItemsResponse = Schema.Schema.Type<
  typeof OrdersShipLineItemsResponseSchema
>

export const OrdersUpdateLineItemShippingDetailsRequestSchema = Schema.Struct({
  deliverByDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can't be a date in the past.",
    }),
  ),
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the line item to set metadata. Either lineItemId or productId is required.',
    }),
  ),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    }),
  ),
  shipByDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can't be a date in the past.",
    }),
  ),
})

export type OrdersUpdateLineItemShippingDetailsRequest = Schema.Schema.Type<
  typeof OrdersUpdateLineItemShippingDetailsRequestSchema
>

export const OrdersUpdateLineItemShippingDetailsResponseSchema = Schema.Struct({
  executionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersUpdateLineItemShippingDetailsResponse`".',
    }),
  ),
})

export type OrdersUpdateLineItemShippingDetailsResponse = Schema.Schema.Type<
  typeof OrdersUpdateLineItemShippingDetailsResponseSchema
>

export const OrdersUpdateMerchantOrderIdRequestSchema = Schema.Struct({
  merchantOrderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The merchant order id to be assigned to the order. Must be unique per merchant.',
    }),
  ),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
})

export type OrdersUpdateMerchantOrderIdRequest = Schema.Schema.Type<
  typeof OrdersUpdateMerchantOrderIdRequestSchema
>

export const OrdersUpdateMerchantOrderIdResponseSchema = Schema.Struct({
  executionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersUpdateMerchantOrderIdResponse`".',
    }),
  ),
})

export type OrdersUpdateMerchantOrderIdResponse = Schema.Schema.Type<
  typeof OrdersUpdateMerchantOrderIdResponseSchema
>

export const OrdersUpdateShipmentRequestSchema = Schema.Struct({
  carrier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The carrier handling the shipment. Not updated if missing. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
    }),
  ),
  deliveryDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date on which the shipment has been delivered, in ISO 8601 format. Optional and can be provided only if `status` is `delivered`.',
    }),
  ),
  lastPickupDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date after which the pickup will expire, in ISO 8601 format. Required only when order is buy-online-pickup-in-store(BOPIS) and `status` is `ready for pickup`.',
    }),
  ),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  readyPickupDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date on which the shipment has been ready for pickup, in ISO 8601 format. Optional and can be provided only if `status` is `ready for pickup`.',
    }),
  ),
  scheduledDeliveryDetails: Schema.optionalKey(
    OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema.annotate({
      description: 'Delivery details of the shipment if scheduling is needed.',
    }),
  ),
  shipmentId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the shipment.' }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'New status for the shipment. Not updated if missing. Acceptable values are: - "`delivered`" - "`undeliverable`" - "`readyForPickup`" ',
    }),
  ),
  trackingId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The tracking ID for the shipment. Not updated if missing.',
    }),
  ),
  undeliveredDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date on which the shipment has been undeliverable, in ISO 8601 format. Optional and can be provided only if `status` is `undeliverable`.',
    }),
  ),
})

export type OrdersUpdateShipmentRequest = Schema.Schema.Type<
  typeof OrdersUpdateShipmentRequestSchema
>

export const OrdersUpdateShipmentResponseSchema = Schema.Struct({
  executionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersUpdateShipmentResponse`".',
    }),
  ),
})

export type OrdersUpdateShipmentResponse = Schema.Schema.Type<
  typeof OrdersUpdateShipmentResponseSchema
>

export const PauseBuyOnGoogleProgramRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for the PauseProgram method.',
})

export type PauseBuyOnGoogleProgramRequest = Schema.Schema.Type<
  typeof PauseBuyOnGoogleProgramRequestSchema
>

export const PickupCarrierServiceSchema = Schema.Struct({
  carrierName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the pickup carrier (for example, `"UPS"`). Required.',
    }),
  ),
  serviceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the pickup service (for example, `"Access point"`). Required.',
    }),
  ),
})

export type PickupCarrierService = Schema.Schema.Type<typeof PickupCarrierServiceSchema>

export const PickupServicesPickupServiceSchema = Schema.Struct({
  carrierName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the carrier (for example, `"UPS"`). Always present.',
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The CLDR country code of the carrier (for example, "US"). Always present.',
    }),
  ),
  serviceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the pickup service (for example, `"Access point"`). Always present.',
    }),
  ),
})

export type PickupServicesPickupService = Schema.Schema.Type<
  typeof PickupServicesPickupServiceSchema
>

export const PosInventorySchema = Schema.Struct({
  contentLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The two-letter ISO 639-1 language code for the item.',
    }),
  ),
  gtin: Schema.optionalKey(Schema.String.annotate({ description: 'Global Trade Item Number.' })),
  itemId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. A unique identifier for the item.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#posInventory`"',
    }),
  ),
  price: Schema.optionalKey(
    PriceSchema.annotate({ description: 'Required. The current price of the item.' }),
  ),
  quantity: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The available quantity of the item.' }),
  ),
  storeCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
    }),
  ),
  targetCountry: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The CLDR territory code for the item.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The inventory timestamp, in ISO 8601 format.',
    }),
  ),
}).annotate({ description: 'The absolute quantity of an item available at the given store.' })

export type PosInventory = Schema.Schema.Type<typeof PosInventorySchema>

export const PosSaleSchema = Schema.Struct({
  contentLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The two-letter ISO 639-1 language code for the item.',
    }),
  ),
  gtin: Schema.optionalKey(Schema.String.annotate({ description: 'Global Trade Item Number.' })),
  itemId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. A unique identifier for the item.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#posSale`"',
    }),
  ),
  price: Schema.optionalKey(
    PriceSchema.annotate({ description: 'Required. The price of the item.' }),
  ),
  quantity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The relative change of the available quantity. Negative for items returned.',
    }),
  ),
  saleId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique ID to group items from the same sale event.' }),
  ),
  storeCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
    }),
  ),
  targetCountry: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The CLDR territory code for the item.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The inventory timestamp, in ISO 8601 format.',
    }),
  ),
}).annotate({ description: 'The change of the available quantity of an item at the given store.' })

export type PosSale = Schema.Schema.Type<typeof PosSaleSchema>

export const PosStoreSchema = Schema.Struct({
  gcidCategory: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The business type of the store.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#posStore`"',
    }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The store phone number.' }),
  ),
  placeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Google Place Id of the store location.' }),
  ),
  storeAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The street address of the store.' }),
  ),
  storeCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. A store identifier that is unique for the given merchant.',
    }),
  ),
  storeName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The merchant or store name.' }),
  ),
  websiteUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The website url for the store or merchant.' }),
  ),
}).annotate({ description: 'Store resource.' })

export type PosStore = Schema.Schema.Type<typeof PosStoreSchema>

export const PosCustomBatchRequestEntrySchema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'An entry ID, unique within the batch request.',
    }),
  ),
  inventory: Schema.optionalKey(
    PosInventorySchema.annotate({
      description: 'The inventory to submit. This should be set only if the method is `inventory`.',
    }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the POS data provider.' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The method of the batch entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" - "`inventory`" - "`sale`" ',
    }),
  ),
  sale: Schema.optionalKey(
    PosSaleSchema.annotate({
      description:
        'The sale information to submit. This should be set only if the method is `sale`.',
    }),
  ),
  store: Schema.optionalKey(
    PosStoreSchema.annotate({
      description:
        'The store information to submit. This should be set only if the method is `insert`.',
    }),
  ),
  storeCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The store code. This should be set only if the method is `delete` or `get`.',
    }),
  ),
  targetMerchantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the account for which to get/submit data.' }),
  ),
})

export type PosCustomBatchRequestEntry = Schema.Schema.Type<typeof PosCustomBatchRequestEntrySchema>

export const PosCustomBatchRequestSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(PosCustomBatchRequestEntrySchema).annotate({
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export type PosCustomBatchRequest = Schema.Schema.Type<typeof PosCustomBatchRequestSchema>

export const PosCustomBatchResponseEntrySchema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The ID of the request entry to which this entry responds.',
    }),
  ),
  errors: Schema.optionalKey(
    ErrorsSchema.annotate({
      description: 'A list of errors defined if, and only if, the request failed.',
    }),
  ),
  inventory: Schema.optionalKey(
    PosInventorySchema.annotate({ description: 'The updated inventory information.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#posCustomBatchResponseEntry`"',
    }),
  ),
  sale: Schema.optionalKey(
    PosSaleSchema.annotate({ description: 'The updated sale information.' }),
  ),
  store: Schema.optionalKey(
    PosStoreSchema.annotate({ description: 'The retrieved or updated store information.' }),
  ),
})

export type PosCustomBatchResponseEntry = Schema.Schema.Type<
  typeof PosCustomBatchResponseEntrySchema
>

export const PosCustomBatchResponseSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(PosCustomBatchResponseEntrySchema).annotate({
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#posCustomBatchResponse`".',
    }),
  ),
})

export type PosCustomBatchResponse = Schema.Schema.Type<typeof PosCustomBatchResponseSchema>

export const PosInventoryRequestSchema = Schema.Struct({
  contentLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The two-letter ISO 639-1 language code for the item.',
    }),
  ),
  gtin: Schema.optionalKey(Schema.String.annotate({ description: 'Global Trade Item Number.' })),
  itemId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. A unique identifier for the item.' }),
  ),
  price: Schema.optionalKey(
    PriceSchema.annotate({ description: 'Required. The current price of the item.' }),
  ),
  quantity: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The available quantity of the item.' }),
  ),
  storeCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
    }),
  ),
  targetCountry: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The CLDR territory code for the item.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The inventory timestamp, in ISO 8601 format.',
    }),
  ),
})

export type PosInventoryRequest = Schema.Schema.Type<typeof PosInventoryRequestSchema>

export const PosInventoryResponseSchema = Schema.Struct({
  contentLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The two-letter ISO 639-1 language code for the item.',
    }),
  ),
  gtin: Schema.optionalKey(Schema.String.annotate({ description: 'Global Trade Item Number.' })),
  itemId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. A unique identifier for the item.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#posInventoryResponse`".',
    }),
  ),
  price: Schema.optionalKey(
    PriceSchema.annotate({ description: 'Required. The current price of the item.' }),
  ),
  quantity: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The available quantity of the item.' }),
  ),
  storeCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
    }),
  ),
  targetCountry: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The CLDR territory code for the item.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The inventory timestamp, in ISO 8601 format.',
    }),
  ),
})

export type PosInventoryResponse = Schema.Schema.Type<typeof PosInventoryResponseSchema>

export const PosListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#posListResponse`".',
    }),
  ),
  resources: Schema.optionalKey(Schema.Array(PosStoreSchema)),
})

export type PosListResponse = Schema.Schema.Type<typeof PosListResponseSchema>

export const PosSaleRequestSchema = Schema.Struct({
  contentLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The two-letter ISO 639-1 language code for the item.',
    }),
  ),
  gtin: Schema.optionalKey(Schema.String.annotate({ description: 'Global Trade Item Number.' })),
  itemId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. A unique identifier for the item.' }),
  ),
  price: Schema.optionalKey(
    PriceSchema.annotate({ description: 'Required. The price of the item.' }),
  ),
  quantity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The relative change of the available quantity. Negative for items returned.',
    }),
  ),
  saleId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique ID to group items from the same sale event.' }),
  ),
  storeCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
    }),
  ),
  targetCountry: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The CLDR territory code for the item.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The inventory timestamp, in ISO 8601 format.',
    }),
  ),
})

export type PosSaleRequest = Schema.Schema.Type<typeof PosSaleRequestSchema>

export const PosSaleResponseSchema = Schema.Struct({
  contentLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The two-letter ISO 639-1 language code for the item.',
    }),
  ),
  gtin: Schema.optionalKey(Schema.String.annotate({ description: 'Global Trade Item Number.' })),
  itemId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. A unique identifier for the item.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#posSaleResponse`".',
    }),
  ),
  price: Schema.optionalKey(
    PriceSchema.annotate({ description: 'Required. The price of the item.' }),
  ),
  quantity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The relative change of the available quantity. Negative for items returned.',
    }),
  ),
  saleId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique ID to group items from the same sale event.' }),
  ),
  storeCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
    }),
  ),
  targetCountry: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The CLDR territory code for the item.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The inventory timestamp, in ISO 8601 format.',
    }),
  ),
})

export type PosSaleResponse = Schema.Schema.Type<typeof PosSaleResponseSchema>

export const PostalCodeRangeSchema = Schema.Struct({
  postalCodeRangeBegin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A postal code or a pattern of the form `prefix*` denoting the inclusive lower bound of the range defining the area. Examples values: `"94108"`, `"9410*"`, `"9*"`. Required.',
    }),
  ),
  postalCodeRangeEnd: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A postal code or a pattern of the form `prefix*` denoting the inclusive upper bound of the range defining the area. It must have the same length as `postalCodeRangeBegin`: if `postalCodeRangeBegin` is a postal code then `postalCodeRangeEnd` must be a postal code too; if `postalCodeRangeBegin` is a pattern then `postalCodeRangeEnd` must be a pattern with the same prefix length. Optional: if not set, then the area is defined as being all the postal codes matching `postalCodeRangeBegin`.',
    }),
  ),
})

export type PostalCodeRange = Schema.Schema.Type<typeof PostalCodeRangeSchema>

export const PostalCodeGroupSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The CLDR territory code of the country the postal code group applies to. Required.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the postal code group, referred to in headers. Required.',
    }),
  ),
  postalCodeRanges: Schema.optionalKey(
    Schema.Array(PostalCodeRangeSchema).annotate({
      description: 'A range of postal codes. Required.',
    }),
  ),
})

export type PostalCodeGroup = Schema.Schema.Type<typeof PostalCodeGroupSchema>

export const PriceCompetitivenessSchema = Schema.Struct({
  benchmarkPriceCurrencyCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The price benchmark currency (ISO 4217 code).' }),
  ),
  benchmarkPriceMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The latest available price benchmark in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) for the product's catalog in the benchmark country.",
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country of the price benchmark (ISO 3166 code).' }),
  ),
}).annotate({
  description:
    'Price competitiveness fields requested by the merchant in the query. Field values are only set if the merchant queries `PriceCompetitivenessProductView`. https://support.google.com/merchants/answer/9626903',
})

export type PriceCompetitiveness = Schema.Schema.Type<typeof PriceCompetitivenessSchema>

export const PriceInsightsSchema = Schema.Struct({
  predictedClicksChangeFraction: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The predicted change in clicks as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in clicks.',
    }),
  ),
  predictedConversionsChangeFraction: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The predicted change in conversions as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in conversions).',
    }),
  ),
  predictedGrossProfitChangeFraction: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The predicted change in gross profit as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in gross profit.',
    }),
  ),
  predictedImpressionsChangeFraction: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The predicted change in impressions as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in impressions.',
    }),
  ),
  predictedMonthlyGrossProfitChangeCurrencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The predicted monthly gross profit change currency (ISO 4217 code).',
    }),
  ),
  predictedMonthlyGrossProfitChangeMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The predicted change in gross profit in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) after introducing the suggested price for a month compared to current active price.',
    }),
  ),
  suggestedPriceCurrencyCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The suggested price currency (ISO 4217 code).' }),
  ),
  suggestedPriceMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The latest suggested price in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) for the product.',
    }),
  ),
}).annotate({
  description:
    'Price insights fields requested by the merchant in the query. Field values are only set if the merchant queries `PriceInsightsProductView`. https://support.google.com/merchants/answer/11916926',
})

export type PriceInsights = Schema.Schema.Type<typeof PriceInsightsSchema>

export const ProductProductDetailSchema = Schema.Struct({
  attributeName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the product detail.' }),
  ),
  attributeValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value of the product detail.' }),
  ),
  sectionName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The section header used to group a set of product details.',
    }),
  ),
})

export type ProductProductDetail = Schema.Schema.Type<typeof ProductProductDetailSchema>

export const ProductDimensionSchema = Schema.Struct({
  unit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The length units. Acceptable values are: - "`in`" - "`cm`" ',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Required. The length value represented as a number. The value can have a maximum precision of four decimal places.',
    }),
  ),
})

export type ProductDimension = Schema.Schema.Type<typeof ProductDimensionSchema>

export const ProductWeightSchema = Schema.Struct({
  unit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The weight unit. Acceptable values are: - "`g`" - "`kg`" - "`oz`" - "`lb`" ',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Required. The weight represented as a number. The weight can have a maximum precision of four decimal places.',
    }),
  ),
})

export type ProductWeight = Schema.Schema.Type<typeof ProductWeightSchema>

export const ProductShippingSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The CLDR territory code of the country to which an item will ship.',
    }),
  ),
  locationGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The location where the shipping is applicable, represented by a location group name.',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The numeric ID of a location that the shipping rate applies to as defined in the Google Ads API.',
    }),
  ),
  maxHandlingTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Maximum handling time (inclusive) between when the order is received and shipped in business days. 0 means that the order is shipped on the same day as it's received if it happens before the cut-off time. Both maxHandlingTime and maxTransitTime are required if providing shipping speeds.",
    }),
  ),
  maxTransitTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Maximum transit time (inclusive) between when the order has shipped and when it's delivered in business days. 0 means that the order is delivered on the same day as it ships. Both maxHandlingTime and maxTransitTime are required if providing shipping speeds.",
    }),
  ),
  minHandlingTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Minimum handling time (inclusive) between when the order is received and shipped in business days. 0 means that the order is shipped on the same day as it's received if it happens before the cut-off time. minHandlingTime can only be present together with maxHandlingTime; but it's not required if maxHandlingTime is present.",
    }),
  ),
  minTransitTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Minimum transit time (inclusive) between when the order has shipped and when it's delivered in business days. 0 means that the order is delivered on the same day as it ships. minTransitTime can only be present together with maxTransitTime; but it's not required if maxTransitTime is present.",
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The postal code range that the shipping rate applies to, represented by a postal code, a postal code prefix followed by a * wildcard, a range between two postal codes or two postal code prefixes of equal length.',
    }),
  ),
  price: Schema.optionalKey(
    PriceSchema.annotate({ description: 'Fixed shipping price, represented as a number.' }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The geographic region to which a shipping rate applies.',
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A free-form description of the service class or delivery speed.',
    }),
  ),
})

export type ProductShipping = Schema.Schema.Type<typeof ProductShippingSchema>

export const ProductShippingDimensionSchema = Schema.Struct({
  unit: Schema.optionalKey(Schema.String.annotate({ description: 'The unit of value.' })),
  value: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The dimension of the product used to calculate the shipping cost of the item.',
    }),
  ),
})

export type ProductShippingDimension = Schema.Schema.Type<typeof ProductShippingDimensionSchema>

export const ProductShippingWeightSchema = Schema.Struct({
  unit: Schema.optionalKey(Schema.String.annotate({ description: 'The unit of value.' })),
  value: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The weight of the product used to calculate the shipping cost of the item.',
    }),
  ),
})

export type ProductShippingWeight = Schema.Schema.Type<typeof ProductShippingWeightSchema>

export const ProductSubscriptionCostSchema = Schema.Struct({
  amount: Schema.optionalKey(
    PriceSchema.annotate({
      description: 'The amount the buyer has to pay per subscription period.',
    }),
  ),
  period: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of subscription period.' }),
  ),
  periodLength: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of subscription periods the buyer has to pay.',
    }),
  ),
})

export type ProductSubscriptionCost = Schema.Schema.Type<typeof ProductSubscriptionCostSchema>

export const ProductTaxSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The country within which the item is taxed, specified as a CLDR territory code.',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The numeric ID of a location that the tax rate applies to as defined in the Google Ads API.',
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The postal code range that the tax rate applies to, represented by a ZIP code, a ZIP code prefix using * wildcard, a range between two ZIP codes or two ZIP code prefixes of equal length. Examples: 94114, 94*, 94002-95460, 94*-95*.',
    }),
  ),
  rate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The percentage of tax rate that applies to the item price.',
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({ description: 'The geographic region to which the tax rate applies.' }),
  ),
  taxShip: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Should be set to true if tax is charged on shipping.',
    }),
  ),
})

export type ProductTax = Schema.Schema.Type<typeof ProductTaxSchema>

export const ProductUnitPricingBaseMeasureSchema = Schema.Struct({
  unit: Schema.optionalKey(Schema.String.annotate({ description: 'The unit of the denominator.' })),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The denominator of the unit price.' }),
  ),
})

export type ProductUnitPricingBaseMeasure = Schema.Schema.Type<
  typeof ProductUnitPricingBaseMeasureSchema
>

export const ProductUnitPricingMeasureSchema = Schema.Struct({
  unit: Schema.optionalKey(Schema.String.annotate({ description: 'The unit of the measure.' })),
  value: Schema.optionalKey(Schema.Number.annotate({ description: 'The measure of an item.' })),
})

export type ProductUnitPricingMeasure = Schema.Schema.Type<typeof ProductUnitPricingMeasureSchema>

export const ProductSchema = Schema.Struct({
  additionalImageLinks: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Additional URLs of images of the item.' }),
  ),
  additionalSizeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional cut of the item. Used together with size_type to represent combined size types for apparel items.',
    }),
  ),
  adsGrouping: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
    }),
  ),
  adsLabels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Similar to ads_grouping, but only works on CPC.',
    }),
  ),
  adsRedirect: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
    }),
  ),
  adult: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Should be set to true if the item is targeted towards adults.',
    }),
  ),
  ageGroup: Schema.optionalKey(
    Schema.String.annotate({ description: 'Target age group of the item.' }),
  ),
  availability: Schema.optionalKey(
    Schema.String.annotate({ description: 'Availability status of the item.' }),
  ),
  availabilityDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The day a pre-ordered product becomes available for delivery, in ISO 8601 format.',
    }),
  ),
  brand: Schema.optionalKey(Schema.String.annotate({ description: 'Brand of the item.' })),
  canonicalLink: Schema.optionalKey(
    Schema.String.annotate({
      description: "URL for the canonical version of your item's landing page.",
    }),
  ),
  channel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The item\'s channel (online or local). Acceptable values are: - "`local`" - "`online`" ',
    }),
  ),
  color: Schema.optionalKey(Schema.String.annotate({ description: 'Color of the item.' })),
  condition: Schema.optionalKey(
    Schema.String.annotate({ description: 'Condition or state of the item.' }),
  ),
  contentLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The two-letter ISO 639-1 language code for the item.',
    }),
  ),
  costOfGoodsSold: Schema.optionalKey(
    PriceSchema.annotate({ description: 'Cost of goods sold. Used for gross profit reporting.' }),
  ),
  customAttributes: Schema.optionalKey(
    Schema.Array(CustomAttributeSchema).annotate({
      description:
        'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (for example, `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
    }),
  ),
  customLabel0: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom label 0 for custom grouping of items in a Shopping campaign.',
    }),
  ),
  customLabel1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom label 1 for custom grouping of items in a Shopping campaign.',
    }),
  ),
  customLabel2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom label 2 for custom grouping of items in a Shopping campaign.',
    }),
  ),
  customLabel3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom label 3 for custom grouping of items in a Shopping campaign.',
    }),
  ),
  customLabel4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom label 4 for custom grouping of items in a Shopping campaign.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the item.' }),
  ),
  displayAdsId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An identifier for an item for dynamic remarketing campaigns.',
    }),
  ),
  displayAdsLink: Schema.optionalKey(
    Schema.String.annotate({
      description: "URL directly to your item's landing page for dynamic remarketing campaigns.",
    }),
  ),
  displayAdsSimilarIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Advertiser-specified recommendations.' }),
  ),
  displayAdsTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of an item for dynamic remarketing campaigns.' }),
  ),
  displayAdsValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Offer margin for dynamic remarketing campaigns.' }),
  ),
  energyEfficiencyClass: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The energy efficiency class as defined in EU directive 2010/30/EU.',
    }),
  ),
  excludedDestinations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of destinations to exclude for this target (corresponds to cleared check boxes in Merchant Center). Products that are excluded from all destinations for more than 7 days are automatically deleted.',
    }),
  ),
  expirationDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
    }),
  ),
  externalSellerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required for multi-seller accounts. Use this attribute if you're a marketplace uploading products for various sellers to your multi-seller account.",
    }),
  ),
  feedLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Feed label for the item. Either `targetCountry` or `feedLabel` is required. Must be less than or equal to 20 uppercase letters (A-Z), numbers (0-9), and dashes (-).',
    }),
  ),
  gender: Schema.optionalKey(Schema.String.annotate({ description: 'Target gender of the item.' })),
  googleProductCategory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Google's category of the item (see [Google product taxonomy](https://support.google.com/merchants/answer/1705911)). When querying products, this field will contain the user provided value. There is currently no way to get back the auto assigned google product categories through the API.",
    }),
  ),
  gtin: Schema.optionalKey(
    Schema.String.annotate({ description: 'Global Trade Item Number (GTIN) of the item.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product has one of the 2 forms channel:contentLanguage: targetCountry: offerId or channel:contentLanguage:feedLabel: offerId.',
    }),
  ),
  identifierExists: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'False when the item does not have unique product identifiers appropriate to its category, such as GTIN, MPN, and brand. Required according to the Unique Product Identifier Rules for all target countries except for Canada.',
    }),
  ),
  imageLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of an image of the item.' }),
  ),
  includedDestinations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`.',
    }),
  ),
  installment: Schema.optionalKey(
    InstallmentSchema.annotate({
      description: 'Number and amount of installments to pay for an item.',
    }),
  ),
  isBundle: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the item is a merchant-defined bundle. A bundle is a custom grouping of different products sold by a merchant for a single price.',
    }),
  ),
  itemGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Shared identifier for all variants of the same product.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#product`"',
    }),
  ),
  lifestyleImageLinks: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Additional URLs of lifestyle images of the item. Used to explicitly identify images that showcase your item in a real-world context. See the Help Center article for more information.',
    }),
  ),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: "URL directly linking to your item's page on your website.",
    }),
  ),
  linkTemplate: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL template for merchant hosted local storefront.' }),
  ),
  loyaltyPoints: Schema.optionalKey(
    LoyaltyPointsSchema.annotate({
      description: 'Loyalty points that users receive after purchasing the item. Japan only.',
    }),
  ),
  material: Schema.optionalKey(
    Schema.String.annotate({ description: 'The material of which the item is made.' }),
  ),
  maxEnergyEfficiencyClass: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The energy efficiency class as defined in EU directive 2010/30/EU.',
    }),
  ),
  maxHandlingTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Maximal product handling time (in business days).' }),
  ),
  minEnergyEfficiencyClass: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The energy efficiency class as defined in EU directive 2010/30/EU.',
    }),
  ),
  minHandlingTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Minimal product handling time (in business days).' }),
  ),
  mobileLink: Schema.optionalKey(
    Schema.String.annotate({
      description: "URL for the mobile-optimized version of your item's landing page.",
    }),
  ),
  mobileLinkTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL template for merchant hosted local storefront optimized for mobile devices.',
    }),
  ),
  mpn: Schema.optionalKey(
    Schema.String.annotate({ description: 'Manufacturer Part Number (MPN) of the item.' }),
  ),
  multipack: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of identical products in a merchant-defined multipack.',
    }),
  ),
  offerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A unique identifier for the item. Leading and trailing whitespaces are stripped and multiple whitespaces are replaced by a single whitespace upon submission. Only valid unicode characters are accepted. See the products feed specification for details. *Note:* Content API methods that operate on products take the REST ID of the product, *not* this identifier.',
    }),
  ),
  pattern: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's pattern (for example, polka dots)." }),
  ),
  pause: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Publication of this item should be temporarily paused. Acceptable values are: - "`ads`" ',
    }),
  ),
  pickupMethod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The pick up option for the item. Acceptable values are: - "`buy`" - "`reserve`" - "`ship to store`" - "`not supported`" ',
    }),
  ),
  pickupSla: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Item store pickup timeline. Acceptable values are: - "`same day`" - "`next day`" - "`2-day`" - "`3-day`" - "`4-day`" - "`5-day`" - "`6-day`" - "`7-day`" - "`multi-week`" ',
    }),
  ),
  price: Schema.optionalKey(PriceSchema.annotate({ description: 'Price of the item.' })),
  productDetails: Schema.optionalKey(
    Schema.Array(ProductProductDetailSchema).annotate({
      description: 'Technical specification or additional product details.',
    }),
  ),
  productHeight: Schema.optionalKey(
    ProductDimensionSchema.annotate({
      description:
        'The height of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
    }),
  ),
  productHighlights: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Bullet points describing the most relevant highlights of a product.',
    }),
  ),
  productLength: Schema.optionalKey(
    ProductDimensionSchema.annotate({
      description:
        'The length of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
    }),
  ),
  productTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Categories of the item (formatted as in product data specification).',
    }),
  ),
  productWeight: Schema.optionalKey(
    ProductWeightSchema.annotate({
      description:
        'The weight of the product in the units provided. The value must be between 0 (exclusive) and 2000 (inclusive).',
    }),
  ),
  productWidth: Schema.optionalKey(
    ProductDimensionSchema.annotate({
      description:
        'The width of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
    }),
  ),
  promotionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The unique ID of a promotion.' }),
  ),
  salePrice: Schema.optionalKey(
    PriceSchema.annotate({ description: 'Advertised sale price of the item.' }),
  ),
  salePriceEffectiveDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date range during which the item is on sale (see product data specification ).',
    }),
  ),
  sellOnGoogleQuantity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The quantity of the product that is available for selling on Google. Supported only for online products.',
    }),
  ),
  shipping: Schema.optionalKey(
    Schema.Array(ProductShippingSchema).annotate({ description: 'Shipping rules.' }),
  ),
  shippingHeight: Schema.optionalKey(
    ProductShippingDimensionSchema.annotate({ description: 'Height of the item for shipping.' }),
  ),
  shippingLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The shipping label of the product, used to group product in account-level shipping rules.',
    }),
  ),
  shippingLength: Schema.optionalKey(
    ProductShippingDimensionSchema.annotate({ description: 'Length of the item for shipping.' }),
  ),
  shippingWeight: Schema.optionalKey(
    ProductShippingWeightSchema.annotate({ description: 'Weight of the item for shipping.' }),
  ),
  shippingWidth: Schema.optionalKey(
    ProductShippingDimensionSchema.annotate({ description: 'Width of the item for shipping.' }),
  ),
  shoppingAdsExcludedCountries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of country codes (ISO 3166-1 alpha-2) to exclude the offer from Shopping Ads destination. Countries from this list are removed from countries configured in MC feed settings.',
    }),
  ),
  sizeSystem: Schema.optionalKey(
    Schema.String.annotate({
      description: 'System in which the size is specified. Recommended for apparel items.',
    }),
  ),
  sizeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The cut of the item. Recommended for apparel items.' }),
  ),
  sizes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Size of the item. Only one value is allowed. For variants with different sizes, insert a separate product for each size with the same `itemGroupId` value (see size definition).',
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The source of the offer, that is, how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
    }),
  ),
  subscriptionCost: Schema.optionalKey(
    ProductSubscriptionCostSchema.annotate({
      description:
        'Number of periods (months or years) and amount of payment per period for an item with an associated subscription contract.',
    }),
  ),
  targetCountry: Schema.optionalKey(
    Schema.String.annotate({
      description: "Required. The CLDR territory code for the item's country of sale.",
    }),
  ),
  taxCategory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The tax category of the product, used to configure detailed tax nexus in account-level tax settings.',
    }),
  ),
  taxes: Schema.optionalKey(
    Schema.Array(ProductTaxSchema).annotate({ description: 'Tax information.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the item.' })),
  transitTimeLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The transit time label of the product, used to group product in account-level transit time tables.',
    }),
  ),
  unitPricingBaseMeasure: Schema.optionalKey(
    ProductUnitPricingBaseMeasureSchema.annotate({
      description: 'The preference of the denominator of the unit price.',
    }),
  ),
  unitPricingMeasure: Schema.optionalKey(
    ProductUnitPricingMeasureSchema.annotate({
      description: 'The measure and dimension of an item.',
    }),
  ),
}).annotate({
  description:
    ' Required product attributes are primarily defined by the product data specification. See the Product Data Specification Help Center article for information. Product data. After inserting, updating, or deleting a product, it may take several minutes before changes take effect.',
})

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const ProductClusterSchema = Schema.Struct({
  brand: Schema.optionalKey(
    Schema.String.annotate({ description: 'Brand of the product cluster.' }),
  ),
  brandInventoryStatus: Schema.optionalKey(
    Schema.Literals([
      'INVENTORY_STATUS_UNSPECIFIED',
      'IN_STOCK',
      'OUT_OF_STOCK',
      'NOT_IN_INVENTORY',
    ]).annotate({
      description:
        "Tells if there is at least one product of the brand currently `IN_STOCK` in your product feed across multiple countries, all products are `OUT_OF_STOCK` in your product feed, or `NOT_IN_INVENTORY`. The field doesn't take the Best Sellers report country filter into account.",
    }),
  ),
  categoryL1: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Product category (1st level) of the product cluster, represented in Google's product taxonomy.",
    }),
  ),
  categoryL2: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Product category (2nd level) of the product cluster, represented in Google's product taxonomy.",
    }),
  ),
  categoryL3: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Product category (3rd level) of the product cluster, represented in Google's product taxonomy.",
    }),
  ),
  categoryL4: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Product category (4th level) of the product cluster, represented in Google's product taxonomy.",
    }),
  ),
  categoryL5: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Product category (5th level) of the product cluster, represented in Google's product taxonomy.",
    }),
  ),
  inventoryStatus: Schema.optionalKey(
    Schema.Literals([
      'INVENTORY_STATUS_UNSPECIFIED',
      'IN_STOCK',
      'OUT_OF_STOCK',
      'NOT_IN_INVENTORY',
    ]).annotate({
      description:
        "Tells whether the product cluster is `IN_STOCK` in your product feed across multiple countries, `OUT_OF_STOCK` in your product feed, or `NOT_IN_INVENTORY` at all. The field doesn't take the Best Sellers report country filter into account.",
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of the product cluster.' }),
  ),
  variantGtins: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'GTINs of example variants of the product cluster.',
    }),
  ),
}).annotate({
  description:
    "Product cluster fields. A product cluster is a grouping for different offers that represent the same product. Values are only set for fields requested explicitly in the request's search query.",
})

export type ProductCluster = Schema.Schema.Type<typeof ProductClusterSchema>

export const ProductDeliveryTimeAreaDeliveryTimeDeliveryTimeSchema = Schema.Struct({
  maxHandlingTimeDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. The maximum number of business days (inclusive) between when an order is placed and when the product ships. If a product ships in the same day, set this value to 0.',
    }),
  ),
  maxTransitTimeDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. The maximum number of business days (inclusive) between when the product ships and when the product is delivered.',
    }),
  ),
  minHandlingTimeDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. The minimum number of business days (inclusive) between when an order is placed and when the product ships. If a product ships in the same day, set this value to 0.',
    }),
  ),
  minTransitTimeDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. The minimum number of business days (inclusive) between when the product ships and when the product is delivered.',
    }),
  ),
}).annotate({ description: 'A delivery time for this product.' })

export type ProductDeliveryTimeAreaDeliveryTimeDeliveryTime = Schema.Schema.Type<
  typeof ProductDeliveryTimeAreaDeliveryTimeDeliveryTimeSchema
>

export const ProductDeliveryTimeAreaDeliveryTimeSchema = Schema.Struct({
  deliveryArea: Schema.optionalKey(
    DeliveryAreaSchema.annotate({
      description: 'Required. The delivery area associated with `deliveryTime` for this product.',
    }),
  ),
  deliveryTime: Schema.optionalKey(
    ProductDeliveryTimeAreaDeliveryTimeDeliveryTimeSchema.annotate({
      description: 'Required. The delivery time associated with `deliveryArea` for this product.',
    }),
  ),
}).annotate({
  description: 'A pairing of `DeliveryArea` associated with a `DeliveryTime` for this product.',
})

export type ProductDeliveryTimeAreaDeliveryTime = Schema.Schema.Type<
  typeof ProductDeliveryTimeAreaDeliveryTimeSchema
>

export const ProductIdSchema = Schema.Struct({
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Content API ID of the product, in the form `channel:contentLanguage:targetCountry:offerId`.',
    }),
  ),
}).annotate({ description: 'The Content API ID of the product.' })

export type ProductId = Schema.Schema.Type<typeof ProductIdSchema>

export const ProductDeliveryTimeSchema = Schema.Struct({
  areaDeliveryTimes: Schema.optionalKey(
    Schema.Array(ProductDeliveryTimeAreaDeliveryTimeSchema).annotate({
      description:
        'Required. A set of associations between `DeliveryArea` and `DeliveryTime` entries. The total number of `areaDeliveryTimes` can be at most 100.',
    }),
  ),
  productId: Schema.optionalKey(
    ProductIdSchema.annotate({ description: 'Required. The `id` of the product.' }),
  ),
}).annotate({
  description:
    'The estimated days to deliver a product after an order is placed. Only authorized shipping signals partners working with a merchant can use this resource. Merchants should use the [`products`](https://developers.google.com/shopping-content/reference/rest/v2.1/products#productshipping) resource instead.',
})

export type ProductDeliveryTime = Schema.Schema.Type<typeof ProductDeliveryTimeSchema>

export const ProductStatusDestinationStatusSchema = Schema.Struct({
  approvedCountries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of country codes (ISO 3166-1 alpha-2) where the offer is approved.',
    }),
  ),
  destination: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the destination' }),
  ),
  disapprovedCountries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of country codes (ISO 3166-1 alpha-2) where the offer is disapproved.',
    }),
  ),
  pendingCountries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of country codes (ISO 3166-1 alpha-2) where the offer is pending approval.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Destination approval status in `targetCountry` of the offer.',
    }),
  ),
})

export type ProductStatusDestinationStatus = Schema.Schema.Type<
  typeof ProductStatusDestinationStatusSchema
>

export const ProductStatusItemLevelIssueSchema = Schema.Struct({
  applicableCountries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of country codes (ISO 3166-1 alpha-2) where issue applies to the offer.',
    }),
  ),
  attributeName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The attribute's name, if the issue is caused by a single attribute.",
    }),
  ),
  code: Schema.optionalKey(Schema.String.annotate({ description: 'The error code of the issue.' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short issue description in English.' }),
  ),
  destination: Schema.optionalKey(
    Schema.String.annotate({ description: 'The destination the issue applies to.' }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({ description: 'A detailed issue description in English.' }),
  ),
  documentation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of a web page to help with resolving this issue.',
    }),
  ),
  resolution: Schema.optionalKey(
    Schema.String.annotate({ description: 'Whether the issue can be resolved by the merchant.' }),
  ),
  servability: Schema.optionalKey(
    Schema.String.annotate({ description: 'How this issue affects serving of the offer.' }),
  ),
})

export type ProductStatusItemLevelIssue = Schema.Schema.Type<
  typeof ProductStatusItemLevelIssueSchema
>

export const ProductStatusSchema = Schema.Struct({
  creationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date on which the item has been created, in ISO 8601 format.',
    }),
  ),
  destinationStatuses: Schema.optionalKey(
    Schema.Array(ProductStatusDestinationStatusSchema).annotate({
      description: 'The intended destinations for the product.',
    }),
  ),
  googleExpirationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date on which the item expires in Google Shopping, in ISO 8601 format.',
    }),
  ),
  itemLevelIssues: Schema.optionalKey(
    Schema.Array(ProductStatusItemLevelIssueSchema).annotate({
      description: 'A list of all issues associated with the product.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#productStatus`"',
    }),
  ),
  lastUpdateDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date on which the item has been last updated, in ISO 8601 format.',
    }),
  ),
  link: Schema.optionalKey(Schema.String.annotate({ description: 'The link to the product.' })),
  productId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the product for which status is reported.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the product.' })),
}).annotate({
  description:
    'The status of a product, that is, information about a product computed asynchronously.',
})

export type ProductStatus = Schema.Schema.Type<typeof ProductStatusSchema>

export const ProductViewItemIssueItemIssueTypeSchema = Schema.Struct({
  canonicalAttribute: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Canonical attribute name for attribute-specific issues.',
    }),
  ),
}).annotate({ description: 'Type of the item issue.' })

export type ProductViewItemIssueItemIssueType = Schema.Schema.Type<
  typeof ProductViewItemIssueItemIssueTypeSchema
>

export const ProductViewItemIssueIssueSeverityPerDestinationSchema = Schema.Struct({
  demotedCountries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of demoted countries in the destination.',
    }),
  ),
  destination: Schema.optionalKey(Schema.String.annotate({ description: 'Issue destination.' })),
  disapprovedCountries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of disapproved countries in the destination.',
    }),
  ),
}).annotate({ description: 'Issue severity for all affected regions in a destination.' })

export type ProductViewItemIssueIssueSeverityPerDestination = Schema.Schema.Type<
  typeof ProductViewItemIssueIssueSeverityPerDestinationSchema
>

export const ProductViewItemIssueItemIssueSeveritySchema = Schema.Struct({
  aggregatedSeverity: Schema.optionalKey(
    Schema.Literals([
      'AGGREGATED_ISSUE_SEVERITY_UNSPECIFIED',
      'DISAPPROVED',
      'DEMOTED',
      'PENDING',
    ]).annotate({ description: 'Severity of an issue aggregated for destination.' }),
  ),
  severityPerDestination: Schema.optionalKey(
    Schema.Array(ProductViewItemIssueIssueSeverityPerDestinationSchema).annotate({
      description: 'Item issue severity for every destination.',
    }),
  ),
}).annotate({
  description: 'Severity of an issue per destination in a region, and aggregated severity.',
})

export type ProductViewItemIssueItemIssueSeverity = Schema.Schema.Type<
  typeof ProductViewItemIssueItemIssueSeveritySchema
>

export const ProductViewItemIssueSchema = Schema.Struct({
  issueType: Schema.optionalKey(
    ProductViewItemIssueItemIssueTypeSchema.annotate({ description: 'Item issue type.' }),
  ),
  resolution: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'MERCHANT_ACTION', 'PENDING_PROCESSING']).annotate({
      description: 'Item issue resolution.',
    }),
  ),
  severity: Schema.optionalKey(
    ProductViewItemIssueItemIssueSeveritySchema.annotate({ description: 'Item issue severity.' }),
  ),
}).annotate({ description: 'Item issue associated with the product.' })

export type ProductViewItemIssue = Schema.Schema.Type<typeof ProductViewItemIssueSchema>

export const ProductViewSchema = Schema.Struct({
  aggregatedDestinationStatus: Schema.optionalKey(
    Schema.Literals([
      'AGGREGATED_STATUS_UNSPECIFIED',
      'NOT_ELIGIBLE_OR_DISAPPROVED',
      'PENDING',
      'ELIGIBLE_LIMITED',
      'ELIGIBLE',
    ]).annotate({ description: 'Aggregated destination status.' }),
  ),
  availability: Schema.optionalKey(
    Schema.String.annotate({ description: 'Availability of the product.' }),
  ),
  brand: Schema.optionalKey(Schema.String.annotate({ description: 'Brand of the product.' })),
  categoryL1: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "First level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
    }),
  ),
  categoryL2: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Second level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
    }),
  ),
  categoryL3: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Third level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
    }),
  ),
  categoryL4: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Fourth level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
    }),
  ),
  categoryL5: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Fifth level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
    }),
  ),
  channel: Schema.optionalKey(
    Schema.Literals(['CHANNEL_UNSPECIFIED', 'LOCAL', 'ONLINE']).annotate({
      description: 'Channel of the product (online versus local).',
    }),
  ),
  condition: Schema.optionalKey(
    Schema.String.annotate({ description: 'Condition of the product.' }),
  ),
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time the merchant created the product in timestamp seconds.',
    }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Product price currency code (for example, ISO 4217). Absent if product price is not available.',
    }),
  ),
  expirationDate: Schema.optionalKey(
    DateSchema.annotate({
      description: 'Expiration date for the product. Specified on insertion.',
    }),
  ),
  gtin: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'GTIN of the product.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The REST ID of the product, in the form of channel:contentLanguage:targetCountry:offerId. Content API methods that operate on products take this as their productId parameter. Should always be included in the SELECT clause.',
    }),
  ),
  itemGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Item group ID provided by the merchant for grouping variants together.',
    }),
  ),
  itemIssues: Schema.optionalKey(
    Schema.Array(ProductViewItemIssueSchema).annotate({
      description: 'List of item issues for the product.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Language code of the product in BCP 47 format.' }),
  ),
  offerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Merchant-provided id of the product.' }),
  ),
  priceMicros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Product price specified as micros (1 millionth of a standard unit, 1 USD = 1000000 micros) in the product currency. Absent in case the information about the price of the product is not available.',
    }),
  ),
  productTypeL1: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "First level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
    }),
  ),
  productTypeL2: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Second level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
    }),
  ),
  productTypeL3: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Third level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
    }),
  ),
  productTypeL4: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Fourth level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
    }),
  ),
  productTypeL5: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Fifth level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
    }),
  ),
  shippingLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'The normalized shipping label specified in the feed' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the product.' })),
}).annotate({
  description:
    "Product fields. Values are only set for fields requested explicitly in the request's search query.",
})

export type ProductView = Schema.Schema.Type<typeof ProductViewSchema>

export const ProductsCustomBatchRequestEntrySchema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'An entry ID, unique within the batch request.',
    }),
  ),
  feedId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Content API Supplemental Feed ID. If present then product insertion or deletion applies to a supplemental feed instead of primary Content API feed.',
    }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the managing account.' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The method of the batch entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" - "`update`" ',
    }),
  ),
  product: Schema.optionalKey(
    ProductSchema.annotate({
      description:
        "The product to insert or update. Only required if the method is `insert` or `update`. If the `update` method is used with `updateMask` only to delete a field, then this isn't required. For example, setting `salePrice` on the `updateMask` and not providing a `product` will result in an existing sale price on the product specified by `productId` being deleted.",
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the product to get or mutate. Only defined if the method is `get`, `delete`, or `update`.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The comma-separated list of product attributes to be updated. Example: `"title,salePrice"`. Attributes specified in the update mask without a value specified in the body will be deleted from the product. *You must specify the update mask to delete attributes.* Only top-level product attributes can be updated. If not defined, product attributes with set values will be updated and other attributes will stay unchanged. Only defined if the method is `update`.',
    }),
  ),
}).annotate({ description: 'A batch entry encoding a single non-batch products request.' })

export type ProductsCustomBatchRequestEntry = Schema.Schema.Type<
  typeof ProductsCustomBatchRequestEntrySchema
>

export const ProductsCustomBatchRequestSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(ProductsCustomBatchRequestEntrySchema).annotate({
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export type ProductsCustomBatchRequest = Schema.Schema.Type<typeof ProductsCustomBatchRequestSchema>

export const ProductsCustomBatchResponseEntrySchema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The ID of the request entry this entry responds to.',
    }),
  ),
  errors: Schema.optionalKey(
    ErrorsSchema.annotate({
      description:
        'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#productsCustomBatchResponseEntry`"',
    }),
  ),
  product: Schema.optionalKey(
    ProductSchema.annotate({
      description:
        'The inserted product. Only defined if the method is `insert` and if the request was successful.',
    }),
  ),
}).annotate({ description: 'A batch entry encoding a single non-batch products response.' })

export type ProductsCustomBatchResponseEntry = Schema.Schema.Type<
  typeof ProductsCustomBatchResponseEntrySchema
>

export const ProductsCustomBatchResponseSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(ProductsCustomBatchResponseEntrySchema).annotate({
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#productsCustomBatchResponse`".',
    }),
  ),
})

export type ProductsCustomBatchResponse = Schema.Schema.Type<
  typeof ProductsCustomBatchResponseSchema
>

export const ProductsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#productsListResponse`".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token for the retrieval of the next page of products.',
    }),
  ),
  resources: Schema.optionalKey(Schema.Array(ProductSchema)),
})

export type ProductsListResponse = Schema.Schema.Type<typeof ProductsListResponseSchema>

export const ProductstatusesCustomBatchRequestEntrySchema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'An entry ID, unique within the batch request.',
    }),
  ),
  destinations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'If set, only issues for the specified destinations are returned, otherwise only issues for the Shopping destination.',
    }),
  ),
  includeAttributes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deprecated: Setting this field has no effect and attributes are never included.',
    }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the managing account.' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The method of the batch entry. Acceptable values are: - "`get`" ',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the product whose status to get.' }),
  ),
}).annotate({ description: 'A batch entry encoding a single non-batch productstatuses request.' })

export type ProductstatusesCustomBatchRequestEntry = Schema.Schema.Type<
  typeof ProductstatusesCustomBatchRequestEntrySchema
>

export const ProductstatusesCustomBatchRequestSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(ProductstatusesCustomBatchRequestEntrySchema).annotate({
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export type ProductstatusesCustomBatchRequest = Schema.Schema.Type<
  typeof ProductstatusesCustomBatchRequestSchema
>

export const ProductstatusesCustomBatchResponseEntrySchema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The ID of the request entry this entry responds to.',
    }),
  ),
  errors: Schema.optionalKey(
    ErrorsSchema.annotate({
      description:
        'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#productstatusesCustomBatchResponseEntry`"',
    }),
  ),
  productStatus: Schema.optionalKey(
    ProductStatusSchema.annotate({
      description: 'The requested product status. Only defined if the request was successful.',
    }),
  ),
}).annotate({ description: 'A batch entry encoding a single non-batch productstatuses response.' })

export type ProductstatusesCustomBatchResponseEntry = Schema.Schema.Type<
  typeof ProductstatusesCustomBatchResponseEntrySchema
>

export const ProductstatusesCustomBatchResponseSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(ProductstatusesCustomBatchResponseEntrySchema).annotate({
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#productstatusesCustomBatchResponse`".',
    }),
  ),
})

export type ProductstatusesCustomBatchResponse = Schema.Schema.Type<
  typeof ProductstatusesCustomBatchResponseSchema
>

export const ProductstatusesListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#productstatusesListResponse`".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token for the retrieval of the next page of products statuses.',
    }),
  ),
  resources: Schema.optionalKey(Schema.Array(ProductStatusSchema)),
})

export type ProductstatusesListResponse = Schema.Schema.Type<
  typeof ProductstatusesListResponseSchema
>

export const TimePeriodSchema = Schema.Struct({
  endTime: Schema.optionalKey(Schema.String.annotate({ description: 'The ending timestamp.' })),
  startTime: Schema.optionalKey(Schema.String.annotate({ description: 'The starting timestamp.' })),
}).annotate({ description: 'A message that represents a time period.' })

export type TimePeriod = Schema.Schema.Type<typeof TimePeriodSchema>

export const PromotionPromotionStatusDestinationStatusSchema = Schema.Struct({
  destination: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the destination.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'IN_REVIEW',
      'REJECTED',
      'LIVE',
      'STOPPED',
      'EXPIRED',
      'PENDING',
    ]).annotate({ description: 'The status for the specified destination.' }),
  ),
}).annotate({ description: 'The destination status of the promotion.' })

export type PromotionPromotionStatusDestinationStatus = Schema.Schema.Type<
  typeof PromotionPromotionStatusDestinationStatusSchema
>

export const PromotionPromotionStatusPromotionIssueSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String.annotate({ description: 'Code of the issue.' })),
  detail: Schema.optionalKey(Schema.String.annotate({ description: 'Explanation of the issue.' })),
}).annotate({ description: 'The issue associated with the promotion.' })

export type PromotionPromotionStatusPromotionIssue = Schema.Schema.Type<
  typeof PromotionPromotionStatusPromotionIssueSchema
>

export const PromotionPromotionStatusSchema = Schema.Struct({
  creationDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date on which the promotion has been created in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
    }),
  ),
  destinationStatuses: Schema.optionalKey(
    Schema.Array(PromotionPromotionStatusDestinationStatusSchema).annotate({
      description: 'The intended destinations for the promotion.',
    }),
  ),
  lastUpdateDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date on which the promotion status has been last updated in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
    }),
  ),
  promotionIssue: Schema.optionalKey(
    Schema.Array(PromotionPromotionStatusPromotionIssueSchema).annotate({
      description: 'A list of issues associated with the promotion.',
    }),
  ),
}).annotate({ description: 'The status of the promotion.' })

export type PromotionPromotionStatus = Schema.Schema.Type<typeof PromotionPromotionStatusSchema>

export const PromotionSchema = Schema.Struct({
  brand: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Product filter by brand for the promotion.',
    }),
  ),
  brandExclusion: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Product filter by brand exclusion for the promotion.',
    }),
  ),
  contentLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The content language used as part of the unique identifier. `en` content language is available for all target countries. `fr` content language is available for `CA` and `FR` target countries. `de` content language is available for `DE` target country. `nl` content language is available for `NL` target country. `it` content language is available for `IT` target country. `pt` content language is available for `BR` target country. `ja` content language is available for `JP` target country. `ko` content language is available for `KR` target country.',
    }),
  ),
  couponValueType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Required. Coupon value type for the promotion.' }),
  ),
  freeGiftDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'Free gift description for the promotion.' }),
  ),
  freeGiftItemId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Free gift item ID for the promotion.' }),
  ),
  freeGiftValue: Schema.optionalKey(
    PriceAmountSchema.annotate({ description: 'Free gift value for the promotion.' }),
  ),
  genericRedemptionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Generic redemption code for the promotion. To be used with the `offerType` field.',
    }),
  ),
  getThisQuantityDiscounted: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of items discounted in the promotion.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Output only. The REST promotion ID to uniquely identify the promotion. Content API methods that operate on promotions take this as their `promotionId` parameter. The REST ID for a promotion is of the form channel:contentLanguage:targetCountry:promotionId The `channel` field has a value of `"online"`, `"in_store"`, or `"online_in_store"`.',
      readOnly: true,
    }),
  ),
  itemGroupId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Product filter by item group ID for the promotion.',
    }),
  ),
  itemGroupIdExclusion: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Product filter by item group ID exclusion for the promotion.',
    }),
  ),
  itemId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Product filter by item ID for the promotion.',
    }),
  ),
  itemIdExclusion: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Product filter by item ID exclusion for the promotion.',
    }),
  ),
  limitQuantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum purchase quantity for the promotion.',
    }),
  ),
  limitValue: Schema.optionalKey(
    PriceAmountSchema.annotate({ description: 'Maximum purchase value for the promotion.' }),
  ),
  longTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Long title for the promotion.' }),
  ),
  minimumPurchaseAmount: Schema.optionalKey(
    PriceAmountSchema.annotate({ description: 'Minimum purchase amount for the promotion.' }),
  ),
  minimumPurchaseQuantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Minimum purchase quantity for the promotion.',
    }),
  ),
  moneyBudget: Schema.optionalKey(
    PriceAmountSchema.annotate({ description: 'Cost cap for the promotion.' }),
  ),
  moneyOffAmount: Schema.optionalKey(
    PriceAmountSchema.annotate({ description: 'The money off amount offered in the promotion.' }),
  ),
  offerType: Schema.optionalKey(
    Schema.Literals(['OFFER_TYPE_UNSPECIFIED', 'NO_CODE', 'GENERIC_CODE']).annotate({
      description: 'Required. Type of the promotion.',
    }),
  ),
  orderLimit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Order limit for the promotion.',
    }),
  ),
  percentOff: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The percentage discount offered in the promotion.',
    }),
  ),
  productApplicability: Schema.optionalKey(
    Schema.Literals([
      'PRODUCT_APPLICABILITY_UNSPECIFIED',
      'ALL_PRODUCTS',
      'SPECIFIC_PRODUCTS',
    ]).annotate({
      description:
        'Required. Applicability of the promotion to either all products or only specific products.',
    }),
  ),
  productType: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Product filter by product type for the promotion.',
    }),
  ),
  productTypeExclusion: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Product filter by product type exclusion for the promotion.',
    }),
  ),
  promotionDestinationIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Destination ID for the promotion.' }),
  ),
  promotionDisplayDates: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'String representation of the promotion display dates. Deprecated. Use `promotion_display_time_period` instead.',
    }),
  ),
  promotionDisplayTimePeriod: Schema.optionalKey(
    TimePeriodSchema.annotate({
      description: "`TimePeriod` representation of the promotion's display dates.",
    }),
  ),
  promotionEffectiveDates: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'String representation of the promotion effective dates. Deprecated. Use `promotion_effective_time_period` instead.',
    }),
  ),
  promotionEffectiveTimePeriod: Schema.optionalKey(
    TimePeriodSchema.annotate({
      description: "Required. `TimePeriod` representation of the promotion's effective dates.",
    }),
  ),
  promotionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The user provided promotion ID to uniquely identify the promotion.',
    }),
  ),
  promotionStatus: Schema.optionalKey(
    PromotionPromotionStatusSchema.annotate({
      description: 'Output only. The current status of the promotion.',
      readOnly: true,
    }),
  ),
  promotionUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "URL to the page on the merchant's site where the promotion shows. Local Inventory ads promotions throw an error if no promo url is included. URL is used to confirm that the promotion is valid and can be redeemed.",
    }),
  ),
  redemptionChannel: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['REDEMPTION_CHANNEL_UNSPECIFIED', 'IN_STORE', 'ONLINE']),
    ).annotate({
      description:
        'Required. Redemption channel for the promotion. At least one channel is required.',
    }),
  ),
  shippingServiceNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Shipping service names for the promotion.',
    }),
  ),
  storeApplicability: Schema.optionalKey(
    Schema.Literals(['STORE_APPLICABILITY_UNSPECIFIED', 'ALL_STORES', 'SPECIFIC_STORES']).annotate({
      description:
        'Whether the promotion applies to all stores, or only specified stores. Local Inventory ads promotions throw an error if no store applicability is included. An INVALID_ARGUMENT error is thrown if store_applicability is set to ALL_STORES and store_code or score_code_exclusion is set to a value.',
    }),
  ),
  storeCode: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Store codes to include for the promotion.',
    }),
  ),
  storeCodeExclusion: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Store codes to exclude for the promotion.',
    }),
  ),
  targetCountry: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The target country used as part of the unique identifier. Can be `AU`, `CA`, `DE`, `FR`, `GB`, `IN`, `US`, `BR`, `ES`, `NL`, `JP`, `IT` or `KR`.',
    }),
  ),
}).annotate({
  description:
    'Represents a promotion. See the following articles for more details. * [Promotions feed specification](https://support.google.com/merchants/answer/2906014) * [Local promotions feed specification](https://support.google.com/merchants/answer/10146130) * [Promotions on Buy on Google product data specification](https://support.google.com/merchants/answer/9173673)',
})

export type Promotion = Schema.Schema.Type<typeof PromotionSchema>

export const PubsubNotificationSettingsSchema = Schema.Struct({
  cloudTopicName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cloud pub/sub topic to which notifications are sent (read-only).',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#pubsubNotificationSettings`"',
    }),
  ),
  registeredEvents: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of event types. Acceptable values are: - "`orderPendingShipment`" ',
    }),
  ),
}).annotate({
  description:
    'Settings for Pub/Sub notifications, all methods require that the caller is a direct user of the merchant center account.',
})

export type PubsubNotificationSettings = Schema.Schema.Type<typeof PubsubNotificationSettingsSchema>

export const ValueSchema = Schema.Struct({
  carrierRateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of a carrier rate referring to a carrier rate defined in the same rate group. Can only be set if all other fields are not set.',
    }),
  ),
  flatRate: Schema.optionalKey(
    PriceSchema.annotate({
      description: 'A flat rate. Can only be set if all other fields are not set.',
    }),
  ),
  noShipping: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, then the product can't ship. Must be true when set, can only be set if all other fields are not set.",
    }),
  ),
  pricePercentage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A percentage of the price represented as a number in decimal notation (for example, `"5.4"`). Can only be set if all other fields are not set.',
    }),
  ),
  subtableName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of a subtable. Can only be set in table cells (not for single values), and only if all other fields are not set.',
    }),
  ),
}).annotate({
  description:
    "The single value of a rate group or the value of a rate group table's cell. Exactly one of `noShipping`, `flatRate`, `pricePercentage`, `carrierRateName`, `subtableName` must be set.",
})

export type Value = Schema.Schema.Type<typeof ValueSchema>

export const RowSchema = Schema.Struct({
  cells: Schema.optionalKey(
    Schema.Array(ValueSchema).annotate({
      description:
        'The list of cells that constitute the row. Must have the same length as `columnHeaders` for two-dimensional tables, a length of 1 for one-dimensional tables. Required.',
    }),
  ),
})

export type Row = Schema.Schema.Type<typeof RowSchema>

export const TableSchema = Schema.Struct({
  columnHeaders: Schema.optionalKey(
    HeadersSchema.annotate({
      description:
        "Headers of the table's columns. Optional: if not set then the table has only one dimension.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the table. Required for subtables, ignored for the main table.',
    }),
  ),
  rowHeaders: Schema.optionalKey(
    HeadersSchema.annotate({ description: "Headers of the table's rows. Required." }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(RowSchema).annotate({
      description:
        'The list of rows that constitute the table. Must have the same length as `rowHeaders`. Required.',
    }),
  ),
})

export type Table = Schema.Schema.Type<typeof TableSchema>

export const RateGroupSchema = Schema.Struct({
  applicableShippingLabels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of shipping labels defining the products to which this rate group applies to. This is a disjunction: only one of the labels has to match for the rate group to apply. May only be empty for the last rate group of a service. Required.',
    }),
  ),
  carrierRates: Schema.optionalKey(
    Schema.Array(CarrierRateSchema).annotate({
      description:
        'A list of carrier rates that can be referred to by `mainTable` or `singleValue`.',
    }),
  ),
  mainTable: Schema.optionalKey(
    TableSchema.annotate({
      description:
        'A table defining the rate group, when `singleValue` is not expressive enough. Can only be set if `singleValue` is not set.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the rate group. Optional. If set has to be unique within shipping service.',
    }),
  ),
  singleValue: Schema.optionalKey(
    ValueSchema.annotate({
      description:
        'The value of the rate group (for example, flat rate $10). Can only be set if `mainTable` and `subtables` are not set.',
    }),
  ),
  subtables: Schema.optionalKey(
    Schema.Array(TableSchema).annotate({
      description:
        'A list of subtables referred to by `mainTable`. Can only be set if `mainTable` is set.',
    }),
  ),
})

export type RateGroup = Schema.Schema.Type<typeof RateGroupSchema>

export const RegionalInventorySchema = Schema.Struct({
  availability: Schema.optionalKey(
    Schema.String.annotate({ description: 'The availability of the product.' }),
  ),
  customAttributes: Schema.optionalKey(
    Schema.Array(CustomAttributeSchema).annotate({
      description:
        'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#regionalInventory`".',
    }),
  ),
  price: Schema.optionalKey(PriceSchema.annotate({ description: 'The price of the product.' })),
  regionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID uniquely identifying each region.' }),
  ),
  salePrice: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'The sale price of the product. Mandatory if `sale_price_effective_date` is defined.',
    }),
  ),
  salePriceEffectiveDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A date range represented by a pair of ISO 8601 dates separated by a space, comma, or slash. Both dates might be specified as 'null' if undecided.",
    }),
  ),
}).annotate({
  description:
    'Regional inventory resource. contains the regional name and all attributes which are overridden for the specified region.',
})

export type RegionalInventory = Schema.Schema.Type<typeof RegionalInventorySchema>

export const RegionalinventoryCustomBatchRequestEntrySchema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'An entry ID, unique within the batch request.',
    }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the managing account.' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Method of the batch request entry. Acceptable values are: - "`insert`" ',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the product for which to update price and availability.',
    }),
  ),
  regionalInventory: Schema.optionalKey(
    RegionalInventorySchema.annotate({ description: 'Price and availability of the product.' }),
  ),
}).annotate({
  description: 'A batch entry encoding a single non-batch regional inventory request.',
})

export type RegionalinventoryCustomBatchRequestEntry = Schema.Schema.Type<
  typeof RegionalinventoryCustomBatchRequestEntrySchema
>

export const RegionalinventoryCustomBatchRequestSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(RegionalinventoryCustomBatchRequestEntrySchema).annotate({
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export type RegionalinventoryCustomBatchRequest = Schema.Schema.Type<
  typeof RegionalinventoryCustomBatchRequestSchema
>

export const RegionalinventoryCustomBatchResponseEntrySchema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The ID of the request entry this entry responds to.',
    }),
  ),
  errors: Schema.optionalKey(
    ErrorsSchema.annotate({
      description:
        'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#regionalinventoryCustomBatchResponseEntry`".',
    }),
  ),
  regionalInventory: Schema.optionalKey(
    RegionalInventorySchema.annotate({ description: 'Price and availability of the product.' }),
  ),
}).annotate({
  description: 'A batch entry encoding a single non-batch regional inventory response.',
})

export type RegionalinventoryCustomBatchResponseEntry = Schema.Schema.Type<
  typeof RegionalinventoryCustomBatchResponseEntrySchema
>

export const RegionalinventoryCustomBatchResponseSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(RegionalinventoryCustomBatchResponseEntrySchema).annotate({
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#regionalinventoryCustomBatchResponse`".',
    }),
  ),
})

export type RegionalinventoryCustomBatchResponse = Schema.Schema.Type<
  typeof RegionalinventoryCustomBatchResponseSchema
>

export const ReportInteractionRequestSchema = Schema.Struct({
  interactionType: Schema.optionalKey(
    Schema.Literals(['INTERACTION_TYPE_UNSPECIFIED', 'INTERACTION_CLICK']).annotate({
      description:
        'Required. Type of the interaction that is reported, for example INTERACTION_CLICK.',
    }),
  ),
  responseToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Token of the response when recommendation was returned.',
    }),
  ),
  subtype: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Subtype of the recommendations this interaction happened on. This field must be set only to the value that is returned by {@link `RecommendationsService.GenerateRecommendations`} call.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Type of the recommendations on which this interaction happened. This field must be set only to the value that is returned by {@link `GenerateRecommendationsResponse`} call.',
    }),
  ),
}).annotate({ description: 'Request to report interactions on a recommendation.' })

export type ReportInteractionRequest = Schema.Schema.Type<typeof ReportInteractionRequestSchema>

export const SegmentsSchema = Schema.Struct({
  brand: Schema.optionalKey(Schema.String.annotate({ description: 'Brand of the product.' })),
  categoryL1: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[Product category (1st level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
    }),
  ),
  categoryL2: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[Product category (2nd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
    }),
  ),
  categoryL3: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[Product category (3rd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
    }),
  ),
  categoryL4: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[Product category (4th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
    }),
  ),
  categoryL5: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[Product category (5th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
    }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Currency in which price metrics are represented, for example, if you select `ordered_item_sales_micros`, the returned value will be represented by this currency.',
    }),
  ),
  customLabel0: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom label 0 for custom grouping of products.' }),
  ),
  customLabel1: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom label 1 for custom grouping of products.' }),
  ),
  customLabel2: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom label 2 for custom grouping of products.' }),
  ),
  customLabel3: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom label 3 for custom grouping of products.' }),
  ),
  customLabel4: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom label 4 for custom grouping of products.' }),
  ),
  customerCountryCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Code of the country where the customer is located at the time of the event. Represented in the ISO 3166 format. If the customer country cannot be determined, a special 'ZZ' code is returned.",
    }),
  ),
  date: Schema.optionalKey(
    DateSchema.annotate({ description: 'Date in the merchant timezone to which metrics apply.' }),
  ),
  offerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Merchant-provided id of the product.' }),
  ),
  productTypeL1: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[Product type (1st level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
    }),
  ),
  productTypeL2: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[Product type (2nd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
    }),
  ),
  productTypeL3: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[Product type (3rd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
    }),
  ),
  productTypeL4: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[Product type (4th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
    }),
  ),
  productTypeL5: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[Product type (5th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
    }),
  ),
  program: Schema.optionalKey(
    Schema.Literals([
      'PROGRAM_UNSPECIFIED',
      'SHOPPING_ADS',
      'FREE_PRODUCT_LISTING',
      'FREE_LOCAL_PRODUCT_LISTING',
      'BUY_ON_GOOGLE_LISTING',
    ]).annotate({
      description: 'Program to which metrics apply, for example, Free Product Listing.',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the product.' })),
  week: Schema.optionalKey(
    DateSchema.annotate({
      description: 'First day of the week (Monday) of the metrics date in the merchant timezone.',
    }),
  ),
}).annotate({
  description:
    "Dimensions according to which metrics are segmented in the response. Values of product dimensions, such as `offer_id`, reflect the state of a product at the time of the corresponding event, for example, impression or order. Segment fields cannot be selected in queries without also selecting at least one metric field. Values are only set for dimensions requested explicitly in the request's search query.",
})

export type Segments = Schema.Schema.Type<typeof SegmentsSchema>

export const ReportRowSchema = Schema.Struct({
  bestSellers: Schema.optionalKey(
    BestSellersSchema.annotate({
      description:
        'Best sellers fields requested by the merchant in the query. Field values are only set if the merchant queries `BestSellersProductClusterView` or `BestSellersBrandView`.',
    }),
  ),
  brand: Schema.optionalKey(
    BrandSchema.annotate({
      description:
        'Brand fields requested by the merchant in the query. Field values are only set if the merchant queries `BestSellersBrandView`.',
    }),
  ),
  metrics: Schema.optionalKey(
    MetricsSchema.annotate({
      description:
        'Metrics requested by the merchant in the query. Metric values are only set for metrics requested explicitly in the query.',
    }),
  ),
  priceCompetitiveness: Schema.optionalKey(
    PriceCompetitivenessSchema.annotate({
      description:
        'Price competitiveness fields requested by the merchant in the query. Field values are only set if the merchant queries `PriceCompetitivenessProductView`.',
    }),
  ),
  priceInsights: Schema.optionalKey(
    PriceInsightsSchema.annotate({
      description:
        'Price insights fields requested by the merchant in the query. Field values are only set if the merchant queries `PriceInsightsProductView`.',
    }),
  ),
  productCluster: Schema.optionalKey(
    ProductClusterSchema.annotate({
      description:
        'Product cluster fields requested by the merchant in the query. Field values are only set if the merchant queries `BestSellersProductClusterView`.',
    }),
  ),
  productView: Schema.optionalKey(
    ProductViewSchema.annotate({
      description:
        'Product fields requested by the merchant in the query. Field values are only set if the merchant queries `ProductView`.',
    }),
  ),
  segments: Schema.optionalKey(
    SegmentsSchema.annotate({
      description:
        'Segmentation dimensions requested by the merchant in the query. Dimension values are only set for dimensions requested explicitly in the query.',
    }),
  ),
}).annotate({ description: 'Result row returned from the search query.' })

export type ReportRow = Schema.Schema.Type<typeof ReportRowSchema>

export const RequestPhoneVerificationRequestSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Language code [IETF BCP 47 syntax](https://tools.ietf.org/html/bcp47) (for example, en-US). Language code is used to provide localized `SMS` and `PHONE_CALL`. Default language used is en-US if not provided.',
    }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Phone number to be verified.' }),
  ),
  phoneRegionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Two letter country code for the phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes.',
    }),
  ),
  phoneVerificationMethod: Schema.optionalKey(
    Schema.Literals(['PHONE_VERIFICATION_METHOD_UNSPECIFIED', 'SMS', 'PHONE_CALL']).annotate({
      description: 'Verification method to receive verification code.',
    }),
  ),
}).annotate({ description: 'Request message for the RequestPhoneVerification method.' })

export type RequestPhoneVerificationRequest = Schema.Schema.Type<
  typeof RequestPhoneVerificationRequestSchema
>

export const RequestPhoneVerificationResponseSchema = Schema.Struct({
  verificationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The verification ID to use in subsequent calls to `verifyphonenumber`.',
    }),
  ),
}).annotate({ description: 'Response message for the RequestPhoneVerification method.' })

export type RequestPhoneVerificationResponse = Schema.Schema.Type<
  typeof RequestPhoneVerificationResponseSchema
>

export const RequestReviewBuyOnGoogleProgramRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for the RequestReviewProgram method.',
})

export type RequestReviewBuyOnGoogleProgramRequest = Schema.Schema.Type<
  typeof RequestReviewBuyOnGoogleProgramRequestSchema
>

export const RequestReviewFreeListingsRequestSchema = Schema.Struct({
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
    }),
  ),
}).annotate({ description: 'Request message for the RequestReviewFreeListings Program method.' })

export type RequestReviewFreeListingsRequest = Schema.Schema.Type<
  typeof RequestReviewFreeListingsRequestSchema
>

export const RequestReviewShoppingAdsRequestSchema = Schema.Struct({
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
    }),
  ),
}).annotate({ description: 'Request message for the RequestReviewShoppingAds program method.' })

export type RequestReviewShoppingAdsRequest = Schema.Schema.Type<
  typeof RequestReviewShoppingAdsRequestSchema
>

export const ReturnAddressAddressSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'CLDR country code (for example, "US").' }),
  ),
  locality: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Postal code or ZIP (for example, "94043").' }),
  ),
  recipientName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the recipient to address returns to.' }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
    }),
  ),
  streetAddress: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Street-level part of the address. May be up to two lines, each line specified as an array element.',
    }),
  ),
})

export type ReturnAddressAddress = Schema.Schema.Type<typeof ReturnAddressAddressSchema>

export const ReturnAddressSchema = Schema.Struct({
  address: Schema.optionalKey(
    ReturnAddressAddressSchema.annotate({ description: 'Required. The address.' }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The country of sale where the return address is applicable.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnAddress`"',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The user-defined label of the return address. For the default address, use the label "default".',
    }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: "Required. The merchant's contact phone number regarding the return.",
    }),
  ),
  returnAddressId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Return address ID generated by Google.' }),
  ),
}).annotate({ description: 'Return address resource.' })

export type ReturnAddress = Schema.Schema.Type<typeof ReturnAddressSchema>

export const ReturnPolicyPolicySchema = Schema.Struct({
  lastReturnDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Last day for returning the items. In ISO 8601 format. When specifying the return window like this, set the policy type to "lastReturnDate". Use this for seasonal overrides only.',
    }),
  ),
  numberOfDays: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of days items can be returned after delivery, where one day is defined to be 24 hours after the delivery timestamp. When specifying the return window like this, set the policy type to "numberOfDaysAfterDelivery". Acceptable values are 30, 45, 60, 90, 100, 180, 270 and 365 for the default policy. Additional policies further allow 14, 15, 21 and 28 days, but note that for most items a minimum of 30 days is required for returns. Exceptions may be made for electronics. A policy of less than 30 days can only be applied to those items.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Policy type. Use "lastReturnDate" for seasonal overrides only. Note that for most items a minimum of 30 days is required for returns. Exceptions may be made for electronics or non-returnable items such as food, perishables, and living things. A policy of less than 30 days can only be applied to those items. Acceptable values are: - "`lastReturnDate`" - "`lifetimeReturns`" - "`noReturns`" - "`numberOfDaysAfterDelivery`" ',
    }),
  ),
})

export type ReturnPolicyPolicy = Schema.Schema.Type<typeof ReturnPolicyPolicySchema>

export const ReturnPolicySeasonalOverrideSchema = Schema.Struct({
  endDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Last day on which the override applies. In ISO 8601 format.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The name of the seasonal override as shown in Merchant Center.',
    }),
  ),
  policy: Schema.optionalKey(
    ReturnPolicyPolicySchema.annotate({
      description: 'Required. The policy which is in effect during that time.',
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. First day on which the override applies. In ISO 8601 format.',
    }),
  ),
})

export type ReturnPolicySeasonalOverride = Schema.Schema.Type<
  typeof ReturnPolicySeasonalOverrideSchema
>

export const ReturnPolicySchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The country of sale where the return policy is applicable.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnPolicy`"',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The user-defined label of the return policy. For the default policy, use the label "default".',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The name of the policy as shown in Merchant Center.',
    }),
  ),
  nonFreeReturnReasons: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Return reasons that will incur return fees.',
    }),
  ),
  policy: Schema.optionalKey(
    ReturnPolicyPolicySchema.annotate({ description: 'Required. The policy.' }),
  ),
  returnPolicyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Return policy ID generated by Google.' }),
  ),
  returnShippingFee: Schema.optionalKey(
    PriceSchema.annotate({
      description: 'The return shipping fee that will apply to non free return reasons.',
    }),
  ),
  seasonalOverrides: Schema.optionalKey(
    Schema.Array(ReturnPolicySeasonalOverrideSchema).annotate({
      description: 'An optional list of seasonal overrides.',
    }),
  ),
}).annotate({ description: 'Return policy resource.' })

export type ReturnPolicy = Schema.Schema.Type<typeof ReturnPolicySchema>

export const ReturnShippingLabelSchema = Schema.Struct({
  carrier: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the carrier.' })),
  labelUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL for the return shipping label in PDF format' }),
  ),
  trackingId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tracking id of this return label.' }),
  ),
}).annotate({ description: 'Return shipping label for a Buy on Google merchant-managed return.' })

export type ReturnShippingLabel = Schema.Schema.Type<typeof ReturnShippingLabelSchema>

export const ReturnaddressCustomBatchRequestEntrySchema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'An entry ID, unique within the batch request.',
    }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Merchant Center account ID.' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Method of the batch request entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" ',
    }),
  ),
  returnAddress: Schema.optionalKey(
    ReturnAddressSchema.annotate({
      description:
        'The return address to submit. This should be set only if the method is `insert`.',
    }),
  ),
  returnAddressId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The return address ID. This should be set only if the method is `delete` or `get`.',
    }),
  ),
})

export type ReturnaddressCustomBatchRequestEntry = Schema.Schema.Type<
  typeof ReturnaddressCustomBatchRequestEntrySchema
>

export const ReturnaddressCustomBatchRequestSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(ReturnaddressCustomBatchRequestEntrySchema).annotate({
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export type ReturnaddressCustomBatchRequest = Schema.Schema.Type<
  typeof ReturnaddressCustomBatchRequestSchema
>

export const ReturnaddressCustomBatchResponseEntrySchema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The ID of the request entry to which this entry responds.',
    }),
  ),
  errors: Schema.optionalKey(
    ErrorsSchema.annotate({
      description: 'A list of errors defined if, and only if, the request failed.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnaddressCustomBatchResponseEntry`"',
    }),
  ),
  returnAddress: Schema.optionalKey(
    ReturnAddressSchema.annotate({ description: 'The retrieved return address.' }),
  ),
})

export type ReturnaddressCustomBatchResponseEntry = Schema.Schema.Type<
  typeof ReturnaddressCustomBatchResponseEntrySchema
>

export const ReturnaddressCustomBatchResponseSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(ReturnaddressCustomBatchResponseEntrySchema).annotate({
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnaddressCustomBatchResponse`".',
    }),
  ),
})

export type ReturnaddressCustomBatchResponse = Schema.Schema.Type<
  typeof ReturnaddressCustomBatchResponseSchema
>

export const ReturnaddressListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnaddressListResponse`".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token for the retrieval of the next page of addresses.',
    }),
  ),
  resources: Schema.optionalKey(Schema.Array(ReturnAddressSchema)),
})

export type ReturnaddressListResponse = Schema.Schema.Type<typeof ReturnaddressListResponseSchema>

export const ReturnpolicyCustomBatchRequestEntrySchema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'An entry ID, unique within the batch request.',
    }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Merchant Center account ID.' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Method of the batch request entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" ',
    }),
  ),
  returnPolicy: Schema.optionalKey(
    ReturnPolicySchema.annotate({
      description:
        'The return policy to submit. This should be set only if the method is `insert`.',
    }),
  ),
  returnPolicyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The return policy ID. This should be set only if the method is `delete` or `get`.',
    }),
  ),
})

export type ReturnpolicyCustomBatchRequestEntry = Schema.Schema.Type<
  typeof ReturnpolicyCustomBatchRequestEntrySchema
>

export const ReturnpolicyCustomBatchRequestSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(ReturnpolicyCustomBatchRequestEntrySchema).annotate({
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export type ReturnpolicyCustomBatchRequest = Schema.Schema.Type<
  typeof ReturnpolicyCustomBatchRequestSchema
>

export const ReturnpolicyCustomBatchResponseEntrySchema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The ID of the request entry to which this entry responds.',
    }),
  ),
  errors: Schema.optionalKey(
    ErrorsSchema.annotate({
      description: 'A list of errors defined if, and only if, the request failed.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnpolicyCustomBatchResponseEntry`"',
    }),
  ),
  returnPolicy: Schema.optionalKey(
    ReturnPolicySchema.annotate({ description: 'The retrieved return policy.' }),
  ),
})

export type ReturnpolicyCustomBatchResponseEntry = Schema.Schema.Type<
  typeof ReturnpolicyCustomBatchResponseEntrySchema
>

export const ReturnpolicyCustomBatchResponseSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(ReturnpolicyCustomBatchResponseEntrySchema).annotate({
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnpolicyCustomBatchResponse`".',
    }),
  ),
})

export type ReturnpolicyCustomBatchResponse = Schema.Schema.Type<
  typeof ReturnpolicyCustomBatchResponseSchema
>

export const ReturnpolicyListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnpolicyListResponse`".',
    }),
  ),
  resources: Schema.optionalKey(Schema.Array(ReturnPolicySchema)),
})

export type ReturnpolicyListResponse = Schema.Schema.Type<typeof ReturnpolicyListResponseSchema>

export const SearchRequestSchema = Schema.Struct({
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of ReportRows to retrieve in a single page. Defaults to the maximum of 1000. Values above 1000 are coerced to 1000.',
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token of the page to retrieve. If not specified, the first page of results is returned. In order to request the next page of results, the value obtained from `next_page_token` in the previous response should be used.',
    }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Query that defines performance metrics to retrieve and dimensions according to which the metrics are to be segmented. For details on how to construct your query, see the [Query Language guide](https://developers.google.com/shopping-content/guides/reports/query-language/overview).',
    }),
  ),
}).annotate({ description: 'Request message for the ReportService.Search method.' })

export type SearchRequest = Schema.Schema.Type<typeof SearchRequestSchema>

export const SearchResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token which can be sent as `page_token` to retrieve the next page. If omitted, there are no subsequent pages.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(ReportRowSchema).annotate({ description: 'Rows that matched the search query.' }),
  ),
}).annotate({ description: 'Response message for the ReportService.Search method.' })

export type SearchResponse = Schema.Schema.Type<typeof SearchResponseSchema>

export const ServiceSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean exposing the active status of the shipping service. Required.',
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The CLDR code of the currency to which this service applies. Must match that of the prices in rate groups.',
    }),
  ),
  deliveryCountry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The CLDR territory code of the country to which the service applies. Required.',
    }),
  ),
  deliveryTime: Schema.optionalKey(
    DeliveryTimeSchema.annotate({
      description:
        'Time spent in various aspects from order to the delivery of the product. Required.',
    }),
  ),
  eligibility: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Eligibility for this service. Acceptable values are: - "`All scenarios`" - "`All scenarios except Shopping Actions`" - "`Shopping Actions`" ',
    }),
  ),
  minimumOrderValue: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Minimum order value for this service. If set, indicates that customers will have to spend at least this amount. All prices within a service must have the same currency. Cannot be set together with minimum_order_value_table.',
    }),
  ),
  minimumOrderValueTable: Schema.optionalKey(
    MinimumOrderValueTableSchema.annotate({
      description:
        'Table of per store minimum order values for the pickup fulfillment type. Cannot be set together with minimum_order_value.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Free-form name of the service. Must be unique within target account. Required.',
    }),
  ),
  pickupService: Schema.optionalKey(
    PickupCarrierServiceSchema.annotate({
      description:
        'The carrier-service pair delivering items to collection points. The list of supported pickup services can be retrieved through the `getSupportedPickupServices` method. Required if and only if the service delivery type is `pickup`.',
    }),
  ),
  rateGroups: Schema.optionalKey(
    Schema.Array(RateGroupSchema).annotate({
      description:
        'Shipping rate group definitions. Only the last one is allowed to have an empty `applicableShippingLabels`, which means "everything else". The other `applicableShippingLabels` must not overlap.',
    }),
  ),
  shipmentType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of locations this service ships orders to. Acceptable values are: - "`delivery`" - "`pickup`" ',
    }),
  ),
})

export type Service = Schema.Schema.Type<typeof ServiceSchema>

export const SettlementReportSchema = Schema.Struct({
  endDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The end date on which all transactions are included in the report, in ISO 8601 format.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#settlementReport`"',
    }),
  ),
  previousBalance: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'The residual amount from the previous invoice. This is set only if the previous invoices are not paid because of negative balance.',
    }),
  ),
  settlementId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the settlement report.' }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The start date on which all transactions are included in the report, in ISO 8601 format.',
    }),
  ),
  transferAmount: Schema.optionalKey(
    PriceSchema.annotate({ description: 'The money due to the merchant.' }),
  ),
  transferDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date on which transfer for this payment was initiated by Google, in ISO 8601 format.',
    }),
  ),
  transferIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of bank identifiers used for the transfer. For example, Trace ID for Federal Automated Clearing House (ACH). This may also be known as the Wire ID.',
    }),
  ),
}).annotate({
  description:
    ' Settlement reports detail order-level and item-level credits and debits between you and Google.',
})

export type SettlementReport = Schema.Schema.Type<typeof SettlementReportSchema>

export const SettlementTransactionAmountCommissionSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The category of the commission. Acceptable values are: - "`animalsAndPetSupplies`" - "`dogCatFoodAndCatLitter`" - "`apparelAndAccessories`" - "`shoesHandbagsAndSunglasses`" - "`costumesAndAccessories`" - "`jewelry`" - "`watches`" - "`hobbiesArtsAndCrafts`" - "`homeAndGarden`" - "`entertainmentCollectibles`" - "`collectibleCoins`" - "`sportsCollectibles`" - "`sportingGoods`" - "`toysAndGames`" - "`musicalInstruments`" - "`giftCards`" - "`babyAndToddler`" - "`babyFoodWipesAndDiapers`" - "`businessAndIndustrial`" - "`camerasOpticsAndPhotography`" - "`consumerElectronics`" - "`electronicsAccessories`" - "`personalComputers`" - "`videoGameConsoles`" - "`foodAndGrocery`" - "`beverages`" - "`tobaccoProducts`" - "`furniture`" - "`hardware`" - "`buildingMaterials`" - "`tools`" - "`healthAndPersonalCare`" - "`beauty`" - "`householdSupplies`" - "`kitchenAndDining`" - "`majorAppliances`" - "`luggageAndBags`" - "`media`" - "`officeSupplies`" - "`softwareAndVideoGames`" - "`vehiclePartsAndAccessories`" - "`vehicleTiresAndWheels`" - "`vehicles`" - "`everythingElse`" ',
    }),
  ),
  rate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Rate of the commission in percentage.' }),
  ),
})

export type SettlementTransactionAmountCommission = Schema.Schema.Type<
  typeof SettlementTransactionAmountCommissionSchema
>

export const SettlementTransactionAmountSchema = Schema.Struct({
  commission: Schema.optionalKey(SettlementTransactionAmountCommissionSchema),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description of the event. Acceptable values are: - "`taxWithhold`" - "`principal`" - "`principalAdjustment`" - "`shippingFee`" - "`merchantRemittedSalesTax`" - "`googleRemittedSalesTax`" - "`merchantCoupon`" - "`merchantCouponTax`" - "`merchantRemittedDisposalTax`" - "`googleRemittedDisposalTax`" - "`merchantRemittedRedemptionFee`" - "`googleRemittedRedemptionFee`" - "`eeeEcoFee`" - "`furnitureEcoFee`" - "`copyPrivateFee`" - "`eeeEcoFeeCommission`" - "`furnitureEcoFeeCommission`" - "`copyPrivateFeeCommission`" - "`principalRefund`" - "`principalRefundTax`" - "`itemCommission`" - "`adjustmentCommission`" - "`shippingFeeCommission`" - "`commissionRefund`" - "`damaged`" - "`damagedOrDefectiveItem`" - "`expiredItem`" - "`faultyItem`" - "`incorrectItemReceived`" - "`itemMissing`" - "`qualityNotExpected`" - "`receivedTooLate`" - "`storePackageMissing`" - "`transitPackageMissing`" - "`unsuccessfulDeliveryUndeliverable`" - "`wrongChargeInStore`" - "`wrongItem`" - "`returns`" - "`undeliverable`" - "`issueRelatedRefundAndReplacementAmountDescription`" - "`refundFromMerchant`" - "`returnLabelShippingFee`" - "`lumpSumCorrection`" - "`pspFee`" - "`principalRefundDoesNotFit`" - "`principalRefundOrderedWrongItem`" - "`principalRefundQualityNotExpected`" - "`principalRefundBetterPriceFound`" - "`principalRefundNoLongerNeeded`" - "`principalRefundChangedMind`" - "`principalRefundReceivedTooLate`" - "`principalRefundIncorrectItemReceived`" - "`principalRefundDamagedOrDefectiveItem`" - "`principalRefundDidNotMatchDescription`" - "`principalRefundExpiredItem`" ',
    }),
  ),
  transactionAmount: Schema.optionalKey(
    PriceSchema.annotate({ description: 'The amount that contributes to the line item price.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the amount. Acceptable values are: - "`itemPrice`" - "`orderPrice`" - "`refund`" - "`earlyRefund`" - "`courtesyRefund`" - "`returnRefund`" - "`returnLabelShippingFeeAmount`" - "`lumpSumCorrectionAmount`" ',
    }),
  ),
})

export type SettlementTransactionAmount = Schema.Schema.Type<
  typeof SettlementTransactionAmountSchema
>

export const SettlementTransactionIdentifiersSchema = Schema.Struct({
  adjustmentId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the adjustments, if it's available.",
    }),
  ),
  merchantOrderId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The merchant provided order ID.' }),
  ),
  orderItemId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identifier of the item.' }),
  ),
  settlementEntryId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID of the settlement transaction entry.' }),
  ),
  shipmentIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The shipment ids for the item.' }),
  ),
  transactionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Google transaction ID.' }),
  ),
})

export type SettlementTransactionIdentifiers = Schema.Schema.Type<
  typeof SettlementTransactionIdentifiersSchema
>

export const SettlementTransactionTransactionSchema = Schema.Struct({
  postDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time on which the event occurred in ISO 8601 format.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the transaction that occurred. Acceptable values are: - "`order`" - "`reversal`" - "`orderRefund`" - "`reversalRefund`" - "`issueRelatedRefundAndReplacement`" - "`returnLabelShippingFeeTransaction`" - "`reversalIssueRelatedRefundAndReplacement`" - "`reversalReturnLabelShippingFeeTransaction`" - "`lumpSumCorrectionTransaction`" ',
    }),
  ),
})

export type SettlementTransactionTransaction = Schema.Schema.Type<
  typeof SettlementTransactionTransactionSchema
>

export const SettlementTransactionSchema = Schema.Struct({
  amount: Schema.optionalKey(
    SettlementTransactionAmountSchema.annotate({ description: 'The amount for the transaction.' }),
  ),
  identifiers: Schema.optionalKey(
    SettlementTransactionIdentifiersSchema.annotate({
      description: 'Identifiers of the transaction.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#settlementTransaction`"',
    }),
  ),
  transaction: Schema.optionalKey(
    SettlementTransactionTransactionSchema.annotate({ description: 'Details of the transaction.' }),
  ),
}).annotate({
  description: 'Settlement transactions give a detailed breakdown of the settlement report.',
})

export type SettlementTransaction = Schema.Schema.Type<typeof SettlementTransactionSchema>

export const SettlementreportsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#settlementreportsListResponse`".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token for the retrieval of the next page of returns.',
    }),
  ),
  resources: Schema.optionalKey(Schema.Array(SettlementReportSchema)),
})

export type SettlementreportsListResponse = Schema.Schema.Type<
  typeof SettlementreportsListResponseSchema
>

export const SettlementtransactionsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#settlementtransactionsListResponse`".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token for the retrieval of the next page of returns.',
    }),
  ),
  resources: Schema.optionalKey(Schema.Array(SettlementTransactionSchema)),
})

export type SettlementtransactionsListResponse = Schema.Schema.Type<
  typeof SettlementtransactionsListResponseSchema
>

export const WarehouseCutoffTimeSchema = Schema.Struct({
  hour: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. Hour (24-hour clock) of the cutoff time until which an order has to be placed to be processed in the same day by the warehouse. Hour is based on the timezone of warehouse.',
    }),
  ),
  minute: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. Minute of the cutoff time until which an order has to be placed to be processed in the same day by the warehouse. Minute is based on the timezone of warehouse.',
    }),
  ),
})

export type WarehouseCutoffTime = Schema.Schema.Type<typeof WarehouseCutoffTimeSchema>

export const WarehouseSchema = Schema.Struct({
  businessDayConfig: Schema.optionalKey(
    BusinessDayConfigSchema.annotate({
      description:
        'Business days of the warehouse. If not set, will be Monday to Friday by default.',
    }),
  ),
  cutoffTime: Schema.optionalKey(
    WarehouseCutoffTimeSchema.annotate({
      description:
        'Required. The latest time of day that an order can be accepted and begin processing. Later orders will be processed in the next day. The time is based on the warehouse postal code.',
    }),
  ),
  handlingDays: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The number of days it takes for this warehouse to pack up and ship an item. This is on the warehouse level, but can be overridden on the offer level based on the attributes of an item.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The name of the warehouse. Must be unique within account.',
    }),
  ),
  shippingAddress: Schema.optionalKey(
    AddressSchema.annotate({ description: 'Required. Shipping address of the warehouse.' }),
  ),
}).annotate({ description: 'A fulfillment warehouse, which stores and handles inventory.' })

export type Warehouse = Schema.Schema.Type<typeof WarehouseSchema>

export const ShippingSettingsSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the account to which these account shipping settings belong. Ignored upon update, always present in get request responses.',
    }),
  ),
  postalCodeGroups: Schema.optionalKey(
    Schema.Array(PostalCodeGroupSchema).annotate({
      description: 'A list of postal code groups that can be referred to in `services`. Optional.',
    }),
  ),
  services: Schema.optionalKey(
    Schema.Array(ServiceSchema).annotate({
      description: "The target account's list of services. Optional.",
    }),
  ),
  warehouses: Schema.optionalKey(
    Schema.Array(WarehouseSchema).annotate({
      description: 'Optional. A list of warehouses which can be referred to in `services`.',
    }),
  ),
}).annotate({
  description:
    "The merchant account's shipping settings. All methods except getsupportedcarriers and getsupportedholidays require the admin role.",
})

export type ShippingSettings = Schema.Schema.Type<typeof ShippingSettingsSchema>

export const ShippingsettingsCustomBatchRequestEntrySchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the account for which to get/update account shipping settings.',
    }),
  ),
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'An entry ID, unique within the batch request.',
    }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the managing account.' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The method of the batch entry. Acceptable values are: - "`get`" - "`update`" ',
    }),
  ),
  shippingSettings: Schema.optionalKey(
    ShippingSettingsSchema.annotate({
      description:
        'The account shipping settings to update. Only defined if the method is `update`.',
    }),
  ),
}).annotate({ description: 'A batch entry encoding a single non-batch shippingsettings request.' })

export type ShippingsettingsCustomBatchRequestEntry = Schema.Schema.Type<
  typeof ShippingsettingsCustomBatchRequestEntrySchema
>

export const ShippingsettingsCustomBatchRequestSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(ShippingsettingsCustomBatchRequestEntrySchema).annotate({
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export type ShippingsettingsCustomBatchRequest = Schema.Schema.Type<
  typeof ShippingsettingsCustomBatchRequestSchema
>

export const ShippingsettingsCustomBatchResponseEntrySchema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The ID of the request entry to which this entry responds.',
    }),
  ),
  errors: Schema.optionalKey(
    ErrorsSchema.annotate({
      description:
        'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsCustomBatchResponseEntry`"',
    }),
  ),
  shippingSettings: Schema.optionalKey(
    ShippingSettingsSchema.annotate({
      description: 'The retrieved or updated account shipping settings.',
    }),
  ),
}).annotate({
  description: 'A batch entry encoding a single non-batch shipping settings response.',
})

export type ShippingsettingsCustomBatchResponseEntry = Schema.Schema.Type<
  typeof ShippingsettingsCustomBatchResponseEntrySchema
>

export const ShippingsettingsCustomBatchResponseSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(ShippingsettingsCustomBatchResponseEntrySchema).annotate({
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsCustomBatchResponse`".',
    }),
  ),
})

export type ShippingsettingsCustomBatchResponse = Schema.Schema.Type<
  typeof ShippingsettingsCustomBatchResponseSchema
>

export const ShippingsettingsGetSupportedCarriersResponseSchema = Schema.Struct({
  carriers: Schema.optionalKey(
    Schema.Array(CarriersCarrierSchema).annotate({
      description: 'A list of supported carriers. May be empty.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsGetSupportedCarriersResponse`".',
    }),
  ),
})

export type ShippingsettingsGetSupportedCarriersResponse = Schema.Schema.Type<
  typeof ShippingsettingsGetSupportedCarriersResponseSchema
>

export const ShippingsettingsGetSupportedHolidaysResponseSchema = Schema.Struct({
  holidays: Schema.optionalKey(
    Schema.Array(HolidaysHolidaySchema).annotate({
      description: 'A list of holidays applicable for delivery guarantees. May be empty.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsGetSupportedHolidaysResponse`".',
    }),
  ),
})

export type ShippingsettingsGetSupportedHolidaysResponse = Schema.Schema.Type<
  typeof ShippingsettingsGetSupportedHolidaysResponseSchema
>

export const ShippingsettingsGetSupportedPickupServicesResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsGetSupportedPickupServicesResponse`".',
    }),
  ),
  pickupServices: Schema.optionalKey(
    Schema.Array(PickupServicesPickupServiceSchema).annotate({
      description: 'A list of supported pickup services. May be empty.',
    }),
  ),
})

export type ShippingsettingsGetSupportedPickupServicesResponse = Schema.Schema.Type<
  typeof ShippingsettingsGetSupportedPickupServicesResponseSchema
>

export const ShippingsettingsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsListResponse`".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token for the retrieval of the next page of shipping settings.',
    }),
  ),
  resources: Schema.optionalKey(Schema.Array(ShippingSettingsSchema)),
})

export type ShippingsettingsListResponse = Schema.Schema.Type<
  typeof ShippingsettingsListResponseSchema
>

export const ShoppingAdsProgramStatusReviewIneligibilityReasonDetailsSchema = Schema.Struct({
  cooldownTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This timestamp represents end of cooldown period for review ineligbility reason `IN_COOLDOWN_PERIOD`.',
    }),
  ),
}).annotate({ description: 'Additional details for review ineligibility reasons.' })

export type ShoppingAdsProgramStatusReviewIneligibilityReasonDetails = Schema.Schema.Type<
  typeof ShoppingAdsProgramStatusReviewIneligibilityReasonDetailsSchema
>

export const ShoppingAdsProgramStatusRegionStatusSchema = Schema.Struct({
  disapprovalDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date by which eligibilityStatus will go from `WARNING` to `DISAPPROVED`. Only visible when your eligibilityStatus is WARNING. In [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DD`.',
    }),
  ),
  eligibilityStatus: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'APPROVED',
      'DISAPPROVED',
      'WARNING',
      'UNDER_REVIEW',
      'PENDING_REVIEW',
      'ONBOARDING',
    ]).annotate({ description: 'Eligibility status of the Shopping Ads program.' }),
  ),
  onboardingIssues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Issues that must be fixed to be eligible for review.',
    }),
  ),
  regionCodes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) codes for all the regions with the same `eligibilityStatus` and `reviewEligibility`.',
    }),
  ),
  reviewEligibilityStatus: Schema.optionalKey(
    Schema.Literals(['REVIEW_ELIGIBILITY_UNSPECIFIED', 'ELIGIBLE', 'INELIGIBLE']).annotate({
      description:
        'If a program is eligible for review in a specific region. Only visible if `eligibilityStatus` is `DISAPPROVED`.',
    }),
  ),
  reviewIneligibilityReason: Schema.optionalKey(
    Schema.Literals([
      'REVIEW_INELIGIBILITY_REASON_UNSPECIFIED',
      'ONBOARDING_ISSUES',
      'NOT_ENOUGH_OFFERS',
      'IN_COOLDOWN_PERIOD',
      'ALREADY_UNDER_REVIEW',
      'NO_REVIEW_REQUIRED',
      'WILL_BE_REVIEWED_AUTOMATICALLY',
      'IS_RETIRED',
      'ALREADY_REVIEWED',
    ]).annotate({
      description: 'Review ineligibility reason if account is not eligible for review.',
    }),
  ),
  reviewIneligibilityReasonDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reason a program in a specific region isn’t eligible for review. Only visible if `reviewEligibilityStatus` is `INELIGIBLE`.',
    }),
  ),
  reviewIneligibilityReasonDetails: Schema.optionalKey(
    ShoppingAdsProgramStatusReviewIneligibilityReasonDetailsSchema.annotate({
      description:
        'Additional information for ineligibility. If `reviewIneligibilityReason` is `IN_COOLDOWN_PERIOD`, a timestamp for the end of the cooldown period is provided.',
    }),
  ),
  reviewIssues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Issues evaluated in the review process. Fix all issues before requesting a review.',
    }),
  ),
}).annotate({ description: 'Status of program and region.' })

export type ShoppingAdsProgramStatusRegionStatus = Schema.Schema.Type<
  typeof ShoppingAdsProgramStatusRegionStatusSchema
>

export const ShoppingAdsProgramStatusSchema = Schema.Struct({
  globalState: Schema.optionalKey(
    Schema.Literals([
      'PROGRAM_STATE_UNSPECIFIED',
      'NOT_ENABLED',
      'NO_OFFERS_UPLOADED',
      'ENABLED',
    ]).annotate({
      description: 'State of the program. `ENABLED` if there are offers for at least one region.',
    }),
  ),
  regionStatuses: Schema.optionalKey(
    Schema.Array(ShoppingAdsProgramStatusRegionStatusSchema).annotate({
      description:
        'Status of the program in each region. Regions with the same status and review eligibility are grouped together in `regionCodes`.',
    }),
  ),
}).annotate({ description: 'Response message for GetShoppingAdsProgramStatus.' })

export type ShoppingAdsProgramStatus = Schema.Schema.Type<typeof ShoppingAdsProgramStatusSchema>

export const UndeleteConversionSourceRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for the UndeleteConversionSource method.',
})

export type UndeleteConversionSourceRequest = Schema.Schema.Type<
  typeof UndeleteConversionSourceRequestSchema
>

export const VerifyPhoneNumberRequestSchema = Schema.Struct({
  phoneVerificationMethod: Schema.optionalKey(
    Schema.Literals(['PHONE_VERIFICATION_METHOD_UNSPECIFIED', 'SMS', 'PHONE_CALL']).annotate({
      description: 'Verification method used to receive verification code.',
    }),
  ),
  verificationCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The verification code that was sent to the phone number for validation.',
    }),
  ),
  verificationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The verification ID returned by `requestphoneverification`.',
    }),
  ),
}).annotate({ description: 'Request message for the VerifyPhoneNumber method.' })

export type VerifyPhoneNumberRequest = Schema.Schema.Type<typeof VerifyPhoneNumberRequestSchema>

export const VerifyPhoneNumberResponseSchema = Schema.Struct({
  verifiedPhoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Verified phone number if verification is successful. This phone number can only be replaced by another verified phone number.',
    }),
  ),
}).annotate({ description: 'Response message for the VerifyPhoneNumber method.' })

export type VerifyPhoneNumberResponse = Schema.Schema.Type<typeof VerifyPhoneNumberResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountsAuthInfoResponseSchema),
})

export const postAccountsBatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountsCustomBatchRequestSchema),
  response: Schema.toStandardSchemaV1(AccountsCustomBatchResponseSchema),
})

export const postAccountsAccountIdCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountCredentialsSchema),
  response: Schema.toStandardSchemaV1(AccountCredentialsSchema),
})

export const getAccountsAccountIdLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAccountLabelsResponseSchema),
})

export const postAccountsAccountIdLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountLabelSchema),
  response: Schema.toStandardSchemaV1(AccountLabelSchema),
})

export const deleteAccountsAccountIdLabelsLabelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, labelId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchAccountsAccountIdLabelsLabelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, labelId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountLabelSchema),
  response: Schema.toStandardSchemaV1(AccountLabelSchema),
})

export const getAccountsAccountIdReturncarrierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAccountReturnCarrierResponseSchema),
})

export const postAccountsAccountIdReturncarrierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountReturnCarrierSchema),
  response: Schema.toStandardSchemaV1(AccountReturnCarrierSchema),
})

export const deleteAccountsAccountIdReturncarrierCarrierAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, carrierAccountId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchAccountsAccountIdReturncarrierCarrierAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, carrierAccountId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountReturnCarrierSchema),
  response: Schema.toStandardSchemaV1(AccountReturnCarrierSchema),
})

export const postAccountstatusesBatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountstatusesCustomBatchRequestSchema),
  response: Schema.toStandardSchemaV1(AccountstatusesCustomBatchResponseSchema),
})

export const postAccounttaxBatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccounttaxCustomBatchRequestSchema),
  response: Schema.toStandardSchemaV1(AccounttaxCustomBatchResponseSchema),
})

export const postDatafeedsBatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DatafeedsCustomBatchRequestSchema),
  response: Schema.toStandardSchemaV1(DatafeedsCustomBatchResponseSchema),
})

export const postDatafeedstatusesBatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DatafeedstatusesCustomBatchRequestSchema),
  response: Schema.toStandardSchemaV1(DatafeedstatusesCustomBatchResponseSchema),
})

export const postLiasettingsBatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LiasettingsCustomBatchRequestSchema),
  response: Schema.toStandardSchemaV1(LiasettingsCustomBatchResponseSchema),
})

export const getLiasettingsPosdataprovidersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LiasettingsListPosDataProvidersResponseSchema),
})

export const postLocalinventoryBatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LocalinventoryCustomBatchRequestSchema),
  response: Schema.toStandardSchemaV1(LocalinventoryCustomBatchResponseSchema),
})

export const postPosBatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PosCustomBatchRequestSchema),
  response: Schema.toStandardSchemaV1(PosCustomBatchResponseSchema),
})

export const postProductsBatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProductsCustomBatchRequestSchema),
  response: Schema.toStandardSchemaV1(ProductsCustomBatchResponseSchema),
})

export const postProductstatusesBatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProductstatusesCustomBatchRequestSchema),
  response: Schema.toStandardSchemaV1(ProductstatusesCustomBatchResponseSchema),
})

export const postRegionalinventoryBatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RegionalinventoryCustomBatchRequestSchema),
  response: Schema.toStandardSchemaV1(RegionalinventoryCustomBatchResponseSchema),
})

export const postReturnaddressBatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReturnaddressCustomBatchRequestSchema),
  response: Schema.toStandardSchemaV1(ReturnaddressCustomBatchResponseSchema),
})

export const postReturnpolicyBatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReturnpolicyCustomBatchRequestSchema),
  response: Schema.toStandardSchemaV1(ReturnpolicyCustomBatchResponseSchema),
})

export const postShippingsettingsBatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ShippingsettingsCustomBatchRequestSchema),
  response: Schema.toStandardSchemaV1(ShippingsettingsCustomBatchResponseSchema),
})

export const getCssGroupIdCssesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ cssGroupId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCssesResponseSchema),
})

export const getCssGroupIdCssesCssDomainIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ cssGroupId: Schema.String, cssDomainId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CssSchema),
})

export const postCssGroupIdCssesCssDomainIdUpdatelabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ cssGroupId: Schema.String, cssDomainId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LabelIdsSchema),
  response: Schema.toStandardSchemaV1(CssSchema),
})

export const getMerchantIdAccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      label: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      name: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['MERCHANT', 'CSS'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountsListResponseSchema),
})

export const postMerchantIdAccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountSchema),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const getMerchantIdAccountsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, accountId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['MERCHANT', 'CSS'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const putMerchantIdAccountsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, accountId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountSchema),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const deleteMerchantIdAccountsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, accountId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const postMerchantIdAccountsAccountIdClaimwebsiteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, accountId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      overwrite: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountsClaimWebsiteResponseSchema),
})

export const postMerchantIdAccountsAccountIdLinkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, accountId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountsLinkRequestSchema),
  response: Schema.toStandardSchemaV1(AccountsLinkResponseSchema),
})

export const getMerchantIdAccountsAccountIdListlinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, accountId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountsListLinksResponseSchema),
})

export const postMerchantIdAccountsAccountIdRequestphoneverificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, accountId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RequestPhoneVerificationRequestSchema),
  response: Schema.toStandardSchemaV1(RequestPhoneVerificationResponseSchema),
})

export const postMerchantIdAccountsAccountIdUpdatelabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, accountId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountsUpdateLabelsRequestSchema),
  response: Schema.toStandardSchemaV1(AccountsUpdateLabelsResponseSchema),
})

export const postMerchantIdAccountsAccountIdVerifyphonenumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, accountId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(VerifyPhoneNumberRequestSchema),
  response: Schema.toStandardSchemaV1(VerifyPhoneNumberResponseSchema),
})

export const getMerchantIdAccountstatusesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      destinations: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      name: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountstatusesListResponseSchema),
})

export const getMerchantIdAccountstatusesAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, accountId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      destinations: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountStatusSchema),
})

export const getMerchantIdAccounttaxHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccounttaxListResponseSchema),
})

export const getMerchantIdAccounttaxAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, accountId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountTaxSchema),
})

export const putMerchantIdAccounttaxAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, accountId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountTaxSchema),
  response: Schema.toStandardSchemaV1(AccountTaxSchema),
})

export const getMerchantIdBuyongoogleprogramsRegionCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, regionCode: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuyOnGoogleProgramStatusSchema),
})

export const patchMerchantIdBuyongoogleprogramsRegionCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, regionCode: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BuyOnGoogleProgramStatusSchema),
  response: Schema.toStandardSchemaV1(BuyOnGoogleProgramStatusSchema),
})

export const postMerchantIdBuyongoogleprogramsRegionCodeActivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, regionCode: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ActivateBuyOnGoogleProgramRequestSchema),
})

export const postMerchantIdBuyongoogleprogramsRegionCodeOnboardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, regionCode: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OnboardBuyOnGoogleProgramRequestSchema),
})

export const postMerchantIdBuyongoogleprogramsRegionCodePauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, regionCode: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PauseBuyOnGoogleProgramRequestSchema),
})

export const postMerchantIdBuyongoogleprogramsRegionCodeRequestreviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, regionCode: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RequestReviewBuyOnGoogleProgramRequestSchema),
})

export const getMerchantIdCollectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCollectionsResponseSchema),
})

export const postMerchantIdCollectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CollectionSchema),
  response: Schema.toStandardSchemaV1(CollectionSchema),
})

export const getMerchantIdCollectionsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, collectionId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionSchema),
})

export const deleteMerchantIdCollectionsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, collectionId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMerchantIdCollectionstatusesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCollectionStatusesResponseSchema),
})

export const getMerchantIdCollectionstatusesCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, collectionId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionStatusSchema),
})

export const getMerchantIdConversionsourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      showDeleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListConversionSourcesResponseSchema),
})

export const postMerchantIdConversionsourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ConversionSourceSchema),
  response: Schema.toStandardSchemaV1(ConversionSourceSchema),
})

export const getMerchantIdConversionsourcesConversionSourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, conversionSourceId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConversionSourceSchema),
})

export const deleteMerchantIdConversionsourcesConversionSourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, conversionSourceId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchMerchantIdConversionsourcesConversionSourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, conversionSourceId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ConversionSourceSchema),
  response: Schema.toStandardSchemaV1(ConversionSourceSchema),
})

export const postMerchantIdConversionsourcesConversionSourceIdUndeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, conversionSourceId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UndeleteConversionSourceRequestSchema),
})

export const getMerchantIdDatafeedsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatafeedsListResponseSchema),
})

export const postMerchantIdDatafeedsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DatafeedSchema),
  response: Schema.toStandardSchemaV1(DatafeedSchema),
})

export const getMerchantIdDatafeedsDatafeedIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, datafeedId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatafeedSchema),
})

export const putMerchantIdDatafeedsDatafeedIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, datafeedId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DatafeedSchema),
  response: Schema.toStandardSchemaV1(DatafeedSchema),
})

export const deleteMerchantIdDatafeedsDatafeedIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, datafeedId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postMerchantIdDatafeedsDatafeedIdFetchNowHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, datafeedId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatafeedsFetchNowResponseSchema),
})

export const getMerchantIdDatafeedstatusesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatafeedstatusesListResponseSchema),
})

export const getMerchantIdDatafeedstatusesDatafeedIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, datafeedId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      country: Schema.optionalKey(Schema.String),
      feedLabel: Schema.optionalKey(Schema.String),
      language: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatafeedStatusSchema),
})

export const getMerchantIdFreelistingsprogramHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FreeListingsProgramStatusSchema),
})

export const postMerchantIdFreelistingsprogramRequestreviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RequestReviewFreeListingsRequestSchema),
})

export const getMerchantIdLiasettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LiasettingsListResponseSchema),
})

export const getMerchantIdLiasettingsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, accountId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LiaSettingsSchema),
})

export const putMerchantIdLiasettingsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, accountId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LiaSettingsSchema),
  response: Schema.toStandardSchemaV1(LiaSettingsSchema),
})

export const getMerchantIdLiasettingsAccountIdAccessiblegmbaccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, accountId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LiasettingsGetAccessibleGmbAccountsResponseSchema),
})

export const postMerchantIdLiasettingsAccountIdRequestgmbaccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, accountId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      gmbEmail: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(LiasettingsRequestGmbAccessResponseSchema),
})

export const postMerchantIdLiasettingsAccountIdRequestinventoryverificationCountryHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        merchantId: Schema.String,
        accountId: Schema.String,
        country: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(LiasettingsRequestInventoryVerificationResponseSchema),
  })

export const postMerchantIdLiasettingsAccountIdSetinventoryverificationcontactHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ merchantId: Schema.String, accountId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        country: Schema.String,
        language: Schema.String,
        contactName: Schema.String,
        contactEmail: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(LiasettingsSetInventoryVerificationContactResponseSchema),
  })

export const postMerchantIdLiasettingsAccountIdSetposdataproviderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, accountId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      country: Schema.String,
      posDataProviderId: Schema.optionalKey(Schema.String),
      posExternalAccountId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LiasettingsSetPosDataProviderResponseSchema),
})

export const postMerchantIdOrderinvoicesOrderIdCreateChargeInvoiceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrderinvoicesCreateChargeInvoiceRequestSchema),
  response: Schema.toStandardSchemaV1(OrderinvoicesCreateChargeInvoiceResponseSchema),
})

export const postMerchantIdOrderinvoicesOrderIdCreateRefundInvoiceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrderinvoicesCreateRefundInvoiceRequestSchema),
  response: Schema.toStandardSchemaV1(OrderinvoicesCreateRefundInvoiceResponseSchema),
})

export const getMerchantIdOrderreportsDisbursementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      disbursementEndDate: Schema.optionalKey(Schema.String),
      disbursementStartDate: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrderreportsListDisbursementsResponseSchema),
})

export const getMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ merchantId: Schema.String, disbursementId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        maxResults: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        pageToken: Schema.optionalKey(Schema.String),
        transactionEndDate: Schema.optionalKey(Schema.String),
        transactionStartDate: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(OrderreportsListTransactionsResponseSchema),
  })

export const getMerchantIdOrderreturnsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      acknowledged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      createdEndDate: Schema.optionalKey(Schema.String),
      createdStartDate: Schema.optionalKey(Schema.String),
      googleOrderIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      orderBy: Schema.optionalKey(
        Schema.Literals(['RETURN_CREATION_TIME_DESC', 'RETURN_CREATION_TIME_ASC']),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      shipmentStates: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['NEW', 'SHIPPED', 'COMPLETED', 'UNDELIVERABLE', 'PENDING']),
            ),
          ),
        ),
      ),
      shipmentStatus: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['NEW', 'IN_PROGRESS', 'PROCESSED']))),
        ),
      ),
      shipmentTrackingNumbers: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      shipmentTypes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['BY_MAIL', 'RETURNLESS', 'CONTACT_CUSTOMER_SUPPORT'])),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrderreturnsListResponseSchema),
})

export const postMerchantIdOrderreturnsCreateOrderReturnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrderreturnsCreateOrderReturnRequestSchema),
  response: Schema.toStandardSchemaV1(OrderreturnsCreateOrderReturnResponseSchema),
})

export const getMerchantIdOrderreturnsReturnIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, returnId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MerchantOrderReturnSchema),
})

export const postMerchantIdOrderreturnsReturnIdAcknowledgeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, returnId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrderreturnsAcknowledgeRequestSchema),
  response: Schema.toStandardSchemaV1(OrderreturnsAcknowledgeResponseSchema),
})

export const postMerchantIdOrderreturnsReturnIdLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, returnId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReturnShippingLabelSchema),
  response: Schema.toStandardSchemaV1(ReturnShippingLabelSchema),
})

export const postMerchantIdOrderreturnsReturnIdProcessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, returnId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrderreturnsProcessRequestSchema),
  response: Schema.toStandardSchemaV1(OrderreturnsProcessResponseSchema),
})

export const getMerchantIdOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      acknowledged: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      orderBy: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
      placedDateEnd: Schema.optionalKey(Schema.String),
      placedDateStart: Schema.optionalKey(Schema.String),
      statuses: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrdersListResponseSchema),
})

export const getMerchantIdOrdersOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrderSchema),
})

export const postMerchantIdOrdersOrderIdAcknowledgeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrdersAcknowledgeRequestSchema),
  response: Schema.toStandardSchemaV1(OrdersAcknowledgeResponseSchema),
})

export const postMerchantIdOrdersOrderIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrdersCancelRequestSchema),
  response: Schema.toStandardSchemaV1(OrdersCancelResponseSchema),
})

export const postMerchantIdOrdersOrderIdCancelLineItemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrdersCancelLineItemRequestSchema),
  response: Schema.toStandardSchemaV1(OrdersCancelLineItemResponseSchema),
})

export const postMerchantIdOrdersOrderIdCaptureOrderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CaptureOrderRequestSchema),
  response: Schema.toStandardSchemaV1(CaptureOrderResponseSchema),
})

export const postMerchantIdOrdersOrderIdInStoreRefundLineItemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrdersInStoreRefundLineItemRequestSchema),
  response: Schema.toStandardSchemaV1(OrdersInStoreRefundLineItemResponseSchema),
})

export const postMerchantIdOrdersOrderIdRefunditemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrdersRefundItemRequestSchema),
  response: Schema.toStandardSchemaV1(OrdersRefundItemResponseSchema),
})

export const postMerchantIdOrdersOrderIdRefundorderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrdersRefundOrderRequestSchema),
  response: Schema.toStandardSchemaV1(OrdersRefundOrderResponseSchema),
})

export const postMerchantIdOrdersOrderIdRejectReturnLineItemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrdersRejectReturnLineItemRequestSchema),
  response: Schema.toStandardSchemaV1(OrdersRejectReturnLineItemResponseSchema),
})

export const postMerchantIdOrdersOrderIdReturnRefundLineItemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrdersReturnRefundLineItemRequestSchema),
  response: Schema.toStandardSchemaV1(OrdersReturnRefundLineItemResponseSchema),
})

export const postMerchantIdOrdersOrderIdSetLineItemMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrdersSetLineItemMetadataRequestSchema),
  response: Schema.toStandardSchemaV1(OrdersSetLineItemMetadataResponseSchema),
})

export const postMerchantIdOrdersOrderIdShipLineItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrdersShipLineItemsRequestSchema),
  response: Schema.toStandardSchemaV1(OrdersShipLineItemsResponseSchema),
})

export const postMerchantIdOrdersOrderIdTestreturnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrdersCreateTestReturnRequestSchema),
  response: Schema.toStandardSchemaV1(OrdersCreateTestReturnResponseSchema),
})

export const postMerchantIdOrdersOrderIdUpdateLineItemShippingDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrdersUpdateLineItemShippingDetailsRequestSchema),
  response: Schema.toStandardSchemaV1(OrdersUpdateLineItemShippingDetailsResponseSchema),
})

export const postMerchantIdOrdersOrderIdUpdateMerchantOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrdersUpdateMerchantOrderIdRequestSchema),
  response: Schema.toStandardSchemaV1(OrdersUpdateMerchantOrderIdResponseSchema),
})

export const postMerchantIdOrdersOrderIdUpdateShipmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrdersUpdateShipmentRequestSchema),
  response: Schema.toStandardSchemaV1(OrdersUpdateShipmentResponseSchema),
})

export const getMerchantIdOrdersbymerchantidMerchantOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, merchantOrderId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrdersGetByMerchantOrderIdResponseSchema),
})

export const postMerchantIdOrdertrackingsignalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrderTrackingSignalSchema),
  response: Schema.toStandardSchemaV1(OrderTrackingSignalSchema),
})

export const postMerchantIdPosTargetMerchantIdInventoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, targetMerchantId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PosInventoryRequestSchema),
  response: Schema.toStandardSchemaV1(PosInventoryResponseSchema),
})

export const postMerchantIdPosTargetMerchantIdSaleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, targetMerchantId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PosSaleRequestSchema),
  response: Schema.toStandardSchemaV1(PosSaleResponseSchema),
})

export const getMerchantIdPosTargetMerchantIdStoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, targetMerchantId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PosListResponseSchema),
})

export const postMerchantIdPosTargetMerchantIdStoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, targetMerchantId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PosStoreSchema),
  response: Schema.toStandardSchemaV1(PosStoreSchema),
})

export const getMerchantIdPosTargetMerchantIdStoreStoreCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      merchantId: Schema.String,
      targetMerchantId: Schema.String,
      storeCode: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PosStoreSchema),
})

export const deleteMerchantIdPosTargetMerchantIdStoreStoreCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      merchantId: Schema.String,
      targetMerchantId: Schema.String,
      storeCode: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postMerchantIdProductdeliverytimeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProductDeliveryTimeSchema),
  response: Schema.toStandardSchemaV1(ProductDeliveryTimeSchema),
})

export const getMerchantIdProductdeliverytimeProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, productId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProductDeliveryTimeSchema),
})

export const deleteMerchantIdProductdeliverytimeProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, productId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMerchantIdProductsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProductsListResponseSchema),
})

export const postMerchantIdProductsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      feedId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProductSchema),
  response: Schema.toStandardSchemaV1(ProductSchema),
})

export const getMerchantIdProductsProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, productId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProductSchema),
})

export const deleteMerchantIdProductsProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, productId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      feedId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchMerchantIdProductsProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, productId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProductSchema),
  response: Schema.toStandardSchemaV1(ProductSchema),
})

export const postMerchantIdProductsProductIdLocalinventoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, productId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LocalInventorySchema),
  response: Schema.toStandardSchemaV1(LocalInventorySchema),
})

export const postMerchantIdProductsProductIdRegionalinventoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, productId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RegionalInventorySchema),
  response: Schema.toStandardSchemaV1(RegionalInventorySchema),
})

export const getMerchantIdProductstatusesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      destinations: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProductstatusesListResponseSchema),
})

export const getMerchantIdProductstatusesProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, productId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      destinations: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProductStatusSchema),
})

export const getMerchantIdProductstatusesProductIdRepricingreportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, productId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      endDate: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      ruleId: Schema.optionalKey(Schema.String),
      startDate: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListRepricingProductReportsResponseSchema),
})

export const postMerchantIdPromotionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PromotionSchema),
  response: Schema.toStandardSchemaV1(PromotionSchema),
})

export const getMerchantIdPromotionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PromotionSchema),
})

export const getMerchantIdPubsubnotificationsettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PubsubNotificationSettingsSchema),
})

export const putMerchantIdPubsubnotificationsettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PubsubNotificationSettingsSchema),
  response: Schema.toStandardSchemaV1(PubsubNotificationSettingsSchema),
})

export const getMerchantIdQuotasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListMethodQuotasResponseSchema),
})

export const getMerchantIdRecommendationsGenerateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      allowedTag: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      languageCode: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GenerateRecommendationsResponseSchema),
})

export const postMerchantIdRecommendationsReportInteractionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportInteractionRequestSchema),
})

export const getMerchantIdRegionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListRegionsResponseSchema),
})

export const postMerchantIdRegionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      regionId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RegionSchema),
  response: Schema.toStandardSchemaV1(RegionSchema),
})

export const getMerchantIdRegionsRegionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, regionId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RegionSchema),
})

export const deleteMerchantIdRegionsRegionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, regionId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchMerchantIdRegionsRegionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, regionId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RegionSchema),
  response: Schema.toStandardSchemaV1(RegionSchema),
})

export const postMerchantIdReportsSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SearchRequestSchema),
  response: Schema.toStandardSchemaV1(SearchResponseSchema),
})

export const getMerchantIdRepricingrulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      countryCode: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListRepricingRulesResponseSchema),
})

export const postMerchantIdRepricingrulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      ruleId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RepricingRuleSchema),
  response: Schema.toStandardSchemaV1(RepricingRuleSchema),
})

export const getMerchantIdRepricingrulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, ruleId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RepricingRuleSchema),
})

export const deleteMerchantIdRepricingrulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, ruleId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchMerchantIdRepricingrulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, ruleId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RepricingRuleSchema),
  response: Schema.toStandardSchemaV1(RepricingRuleSchema),
})

export const getMerchantIdRepricingrulesRuleIdRepricingreportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, ruleId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      endDate: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      startDate: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListRepricingRuleReportsResponseSchema),
})

export const getMerchantIdReturnaddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      country: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReturnaddressListResponseSchema),
})

export const postMerchantIdReturnaddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReturnAddressSchema),
  response: Schema.toStandardSchemaV1(ReturnAddressSchema),
})

export const getMerchantIdReturnaddressReturnAddressIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, returnAddressId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReturnAddressSchema),
})

export const deleteMerchantIdReturnaddressReturnAddressIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, returnAddressId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMerchantIdReturnpolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReturnpolicyListResponseSchema),
})

export const postMerchantIdReturnpolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReturnPolicySchema),
  response: Schema.toStandardSchemaV1(ReturnPolicySchema),
})

export const getMerchantIdReturnpolicyReturnPolicyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, returnPolicyId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReturnPolicySchema),
})

export const deleteMerchantIdReturnpolicyReturnPolicyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, returnPolicyId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getMerchantIdReturnpolicyonlineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListReturnPolicyOnlineResponseSchema),
})

export const postMerchantIdReturnpolicyonlineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReturnPolicyOnlineSchema),
  response: Schema.toStandardSchemaV1(ReturnPolicyOnlineSchema),
})

export const getMerchantIdReturnpolicyonlineReturnPolicyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, returnPolicyId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReturnPolicyOnlineSchema),
})

export const deleteMerchantIdReturnpolicyonlineReturnPolicyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, returnPolicyId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchMerchantIdReturnpolicyonlineReturnPolicyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, returnPolicyId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReturnPolicyOnlineSchema),
  response: Schema.toStandardSchemaV1(ReturnPolicyOnlineSchema),
})

export const getMerchantIdSettlementreportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      transferEndDate: Schema.optionalKey(Schema.String),
      transferStartDate: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SettlementreportsListResponseSchema),
})

export const getMerchantIdSettlementreportsSettlementIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, settlementId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SettlementReportSchema),
})

export const getMerchantIdSettlementreportsSettlementIdTransactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, settlementId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      transactionIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SettlementtransactionsListResponseSchema),
})

export const getMerchantIdShippingsettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ShippingsettingsListResponseSchema),
})

export const getMerchantIdShippingsettingsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, accountId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ShippingSettingsSchema),
})

export const putMerchantIdShippingsettingsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, accountId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ShippingSettingsSchema),
  response: Schema.toStandardSchemaV1(ShippingSettingsSchema),
})

export const getMerchantIdShoppingadsprogramHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ShoppingAdsProgramStatusSchema),
})

export const postMerchantIdShoppingadsprogramRequestreviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RequestReviewShoppingAdsRequestSchema),
})

export const getMerchantIdSupportedCarriersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ShippingsettingsGetSupportedCarriersResponseSchema),
})

export const getMerchantIdSupportedHolidaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ShippingsettingsGetSupportedHolidaysResponseSchema),
})

export const getMerchantIdSupportedPickupServicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ShippingsettingsGetSupportedPickupServicesResponseSchema),
})

export const postMerchantIdTestordersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrdersCreateTestOrderRequestSchema),
  response: Schema.toStandardSchemaV1(OrdersCreateTestOrderResponseSchema),
})

export const postMerchantIdTestordersOrderIdAdvanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrdersAdvanceTestOrderResponseSchema),
})

export const postMerchantIdTestordersOrderIdCancelByCustomerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrdersCancelTestOrderByCustomerRequestSchema),
  response: Schema.toStandardSchemaV1(OrdersCancelTestOrderByCustomerResponseSchema),
})

export const getMerchantIdTestordertemplatesTemplateNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      merchantId: Schema.String,
      templateName: Schema.Literals([
        'TEMPLATE1',
        'TEMPLATE2',
        'TEMPLATE1A',
        'TEMPLATE1B',
        'TEMPLATE3',
        'TEMPLATE4',
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      country: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrdersGetTestOrderTemplateResponseSchema),
})
