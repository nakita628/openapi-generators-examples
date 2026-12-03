import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountAdsLinkSchema = z.object({
  adsId: z.string().meta({ description: 'Customer ID of the Ads account.' }).exactOptional(),
  status: z
    .string()
    .meta({
      description:
        'Status of the link between this Merchant Center account and the Ads account. Upon retrieval, it represents the actual status of the link and can be either `active` if it was approved in Google Ads or `pending` if it\'s pending approval. Upon insertion, it represents the *intended* status of the link. Re-uploading a link with status `active` when it\'s still pending or with status `pending` when it\'s already active will have no effect: the status will remain unchanged. Re-uploading a link with deprecated status `inactive` is equivalent to not submitting the link at all and will delete the link if it was active or cancel the link request if it was pending. Acceptable values are: - "`active`" - "`pending`" ',
    })
    .exactOptional(),
})

export type AccountAdsLink = z.infer<typeof AccountAdsLinkSchema>

export const AccountImageImprovementsSettingsSchema = z
  .object({
    allowAutomaticImageImprovements: z
      .boolean()
      .meta({ description: 'Enables automatic image improvements.' })
      .exactOptional(),
  })
  .meta({ description: 'Settings for the Automatic Image Improvements.' })

export type AccountImageImprovementsSettings = z.infer<
  typeof AccountImageImprovementsSettingsSchema
>

export const AccountImageImprovementsSchema = z
  .object({
    accountImageImprovementsSettings: AccountImageImprovementsSettingsSchema.meta({
      description:
        'Determines how the images should be automatically updated. If this field is not present, then the settings will be deleted. If there are no settings for subaccount, they are inherited from aggregator.',
    }).exactOptional(),
    effectiveAllowAutomaticImageImprovements: z
      .boolean()
      .meta({
        description:
          'Output only. The effective value of allow_automatic_image_improvements. If account_image_improvements_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "This improvement will attempt to automatically correct submitted images if they don't meet the [image requirements](https://support.google.com/merchants/answer/6324350), for example, removing overlays. If successful, the image will be replaced and approved. This improvement is only applied to images of disapproved offers. For more information see: [Automatic image improvements](https://support.google.com/merchants/answer/9242973)",
  })

export type AccountImageImprovements = z.infer<typeof AccountImageImprovementsSchema>

export const AccountItemUpdatesSettingsSchema = z
  .object({
    allowAvailabilityUpdates: z
      .boolean()
      .meta({
        description:
          "If availability updates are enabled, any previous availability values get overwritten if Google finds an out-of-stock annotation on the offer's page. If additionally `allow_availability_updates` field is set to true, values get overwritten if Google finds an in-stock annotation on the offer’s page.",
      })
      .exactOptional(),
    allowConditionUpdates: z
      .boolean()
      .meta({
        description:
          'If condition updates are enabled, Google always updates item condition with the condition detected from the details of your product.',
      })
      .exactOptional(),
    allowPriceUpdates: z
      .boolean()
      .meta({
        description:
          'If price updates are enabled, Google always updates the active price with the crawled information.',
      })
      .exactOptional(),
    allowStrictAvailabilityUpdates: z
      .boolean()
      .meta({
        description:
          "If allow_availability_updates is enabled, items are automatically updated in all your Shopping target countries. By default, availability updates will only be applied to items that are 'out of stock' on your website but 'in stock' on Shopping. Set this to true to also update items that are 'in stock' on your website, but 'out of stock' on Google Shopping. In order for this field to have an effect, you must also allow availability updates.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings for the Automatic Item Updates.' })

export type AccountItemUpdatesSettings = z.infer<typeof AccountItemUpdatesSettingsSchema>

export const AccountItemUpdatesSchema = z
  .object({
    accountItemUpdatesSettings: AccountItemUpdatesSettingsSchema.meta({
      description:
        'Determines which attributes of the items should be automatically updated. If this field is not present, then the settings will be deleted. If there are no settings for subaccount, they are inherited from aggregator.',
    }).exactOptional(),
    effectiveAllowAvailabilityUpdates: z
      .boolean()
      .meta({
        description:
          'Output only. The effective value of allow_availability_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
        readOnly: true,
      })
      .exactOptional(),
    effectiveAllowConditionUpdates: z
      .boolean()
      .meta({
        description:
          'Output only. The effective value of allow_condition_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
        readOnly: true,
      })
      .exactOptional(),
    effectiveAllowPriceUpdates: z
      .boolean()
      .meta({
        description:
          'Output only. The effective value of allow_price_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
        readOnly: true,
      })
      .exactOptional(),
    effectiveAllowStrictAvailabilityUpdates: z
      .boolean()
      .meta({
        description:
          'Output only. The effective value of allow_strict_availability_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Turning on [item updates](https://support.google.com/merchants/answer/3246284) allows Google to automatically update items for you. When item updates are on, Google uses the structured data markup on the website and advanced data extractors to update the price and availability of the items. When the item updates are off, items with mismatched data aren't shown.",
  })

export type AccountItemUpdates = z.infer<typeof AccountItemUpdatesSchema>

export const AccountShippingImprovementsSchema = z
  .object({
    allowShippingImprovements: z
      .boolean()
      .meta({ description: 'Enables automatic shipping improvements.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Not available for MCAs [accounts](https://support.google.com/merchants/answer/188487). By turning on [automatic shipping improvements](https://support.google.com/merchants/answer/10027038), you are allowing Google to improve the accuracy of your delivery times shown to shoppers using Google. More accurate delivery times, especially when faster, typically lead to better conversion rates. Google will improve your estimated delivery times based on various factors: * Delivery address of an order * Current handling time and shipping time settings * Estimated weekdays or business days * Parcel tracking data',
  })

export type AccountShippingImprovements = z.infer<typeof AccountShippingImprovementsSchema>

export const AccountAutomaticImprovementsSchema = z
  .object({
    imageImprovements: AccountImageImprovementsSchema.meta({
      description:
        "This improvement will attempt to automatically correct submitted images if they don't meet the [image requirements](https://support.google.com/merchants/answer/6324350), for example, removing overlays. If successful, the image will be replaced and approved. This improvement is only applied to images of disapproved offers. For more information see: [Automatic image improvements](https://support.google.com/merchants/answer/9242973) This field is only updated (cleared) if provided.",
    }).exactOptional(),
    itemUpdates: AccountItemUpdatesSchema.meta({
      description:
        "Turning on [item updates](https://support.google.com/merchants/answer/3246284) allows Google to automatically update items for you. When item updates are on, Google uses the structured data markup on the website and advanced data extractors to update the price and availability of the items. When the item updates are off, items with mismatched data aren't shown. This field is only updated (cleared) if provided.",
    }).exactOptional(),
    shippingImprovements: AccountShippingImprovementsSchema.meta({
      description:
        'Not available for MCAs [accounts](https://support.google.com/merchants/answer/188487). By turning on [automatic shipping improvements](https://support.google.com/merchants/answer/10027038), you are allowing Google to improve the accuracy of your delivery times shown to shoppers using Google. More accurate delivery times, especially when faster, typically lead to better conversion rates. Google will improve your estimated delivery times based on various factors: - Delivery address of an order - Current handling time and shipping time settings - Estimated weekdays or business days - Parcel tracking data This field is only updated (cleared) if provided.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The automatic improvements of the account can be used to automatically update items, improve images and shipping.',
  })

export type AccountAutomaticImprovements = z.infer<typeof AccountAutomaticImprovementsSchema>

export const AccountAddressSchema = z.object({
  country: z
    .string()
    .meta({
      description:
        'CLDR country code (for example, "US"). All MCA sub-accounts inherit the country of their parent MCA by default, however the country can be updated for individual sub-accounts.',
    })
    .exactOptional(),
  locality: z
    .string()
    .meta({
      description:
        'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
    })
    .exactOptional(),
  postalCode: z
    .string()
    .meta({ description: 'Postal code or ZIP (for example, "94043").' })
    .exactOptional(),
  region: z
    .string()
    .meta({
      description:
        'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
    })
    .exactOptional(),
  streetAddress: z
    .string()
    .meta({ description: 'Street-level part of the address. Use `\\n` to add a second line.' })
    .exactOptional(),
})

export type AccountAddress = z.infer<typeof AccountAddressSchema>

export const AccountCustomerServiceSchema = z.object({
  email: z.string().meta({ description: 'Customer service email.' }).exactOptional(),
  phoneNumber: z.string().meta({ description: 'Customer service phone number.' }).exactOptional(),
  url: z.string().meta({ description: 'Customer service URL.' }).exactOptional(),
})

export type AccountCustomerService = z.infer<typeof AccountCustomerServiceSchema>

export const AccountBusinessInformationSchema = z.object({
  address: AccountAddressSchema.meta({
    description: 'The address of the business. Use `\\n` to add a second address line.',
  }).exactOptional(),
  customerService: AccountCustomerServiceSchema.meta({
    description: 'The customer service information of the business.',
  }).exactOptional(),
  koreanBusinessRegistrationNumber: z
    .string()
    .meta({
      description:
        'The 10-digit [Korean business registration number](https://support.google.com/merchants/answer/9037766) separated with dashes in the format: XXX-XX-XXXXX. This field will only be updated if explicitly set.',
    })
    .exactOptional(),
  phoneNumber: z
    .string()
    .meta({
      description:
        'The phone number of the business in [E.164](https://en.wikipedia.org/wiki/E.164) format. This can only be updated if a verified phone number is not already set. To replace a verified phone number use the `Accounts.requestphoneverification` and `Accounts.verifyphonenumber`.',
    })
    .exactOptional(),
  phoneVerificationStatus: z
    .string()
    .meta({
      description:
        'Verification status of the phone number of the business. This status is read only and can be updated only by successful phone verification. Acceptable values are: - "`verified`" - "`unverified`" ',
    })
    .exactOptional(),
})

export type AccountBusinessInformation = z.infer<typeof AccountBusinessInformationSchema>

export const AccountConversionSettingsSchema = z
  .object({
    freeListingsAutoTaggingEnabled: z
      .boolean()
      .meta({
        description:
          'When enabled, free listing URLs have a parameter to enable conversion tracking for products owned by the current merchant account. See [auto-tagging](https://support.google.com/merchants/answer/11127659).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings for conversion tracking.' })

export type AccountConversionSettings = z.infer<typeof AccountConversionSettingsSchema>

export const AccountGoogleMyBusinessLinkSchema = z.object({
  gmbAccountId: z
    .string()
    .meta({
      description:
        'The ID of the Business Profile. If this is provided, then `gmbEmail` is ignored. The value of this field should match the `accountId` used by the Business Profile API.',
    })
    .exactOptional(),
  gmbEmail: z
    .string()
    .meta({
      description:
        'The Business Profile email address of a specific account within a Business Profile. A sample account within a Business Profile could be a business account with set of locations, managed under the Business Profile.',
    })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description:
        'Status of the link between this Merchant Center account and the Business Profile. Acceptable values are: - "`active`" - "`pending`" ',
    })
    .exactOptional(),
})

export type AccountGoogleMyBusinessLink = z.infer<typeof AccountGoogleMyBusinessLinkSchema>

export const AccountUserSchema = z.object({
  admin: z.boolean().meta({ description: 'Whether user is an admin.' }).exactOptional(),
  emailAddress: z.string().meta({ description: "User's email address." }).exactOptional(),
  orderManager: z
    .boolean()
    .meta({ description: 'Whether user is an order manager.' })
    .exactOptional(),
  paymentsAnalyst: z
    .boolean()
    .meta({ description: 'Whether user can access payment statements.' })
    .exactOptional(),
  paymentsManager: z
    .boolean()
    .meta({ description: 'Whether user can manage payment settings.' })
    .exactOptional(),
  reportingManager: z
    .boolean()
    .meta({ description: 'Whether user is a reporting manager.' })
    .exactOptional(),
})

export type AccountUser = z.infer<typeof AccountUserSchema>

export const AccountYouTubeChannelLinkSchema = z.object({
  channelId: z.string().meta({ description: 'Channel ID.' }).exactOptional(),
  status: z
    .string()
    .meta({
      description:
        "Status of the link between this Merchant Center account and the YouTube channel. Upon retrieval, it represents the actual status of the link and can be either `active` if it was approved in YT Creator Studio or `pending` if it's pending approval. Upon insertion, it represents the *intended* status of the link. Re-uploading a link with status `active` when it's still pending or with status `pending` when it's already active will have no effect: the status will remain unchanged. Re-uploading a link with deprecated status `inactive` is equivalent to not submitting the link at all and will delete the link if it was active or cancel the link request if it was pending.",
    })
    .exactOptional(),
})

export type AccountYouTubeChannelLink = z.infer<typeof AccountYouTubeChannelLinkSchema>

export const AccountSchema = z
  .object({
    accountManagement: z
      .string()
      .meta({
        description:
          'Output only. How the account is managed. Acceptable values are: - "`manual`" - "`automatic`" ',
        readOnly: true,
      })
      .exactOptional(),
    adsLinks: z
      .array(AccountAdsLinkSchema)
      .meta({
        description:
          'Linked Ads accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the Ads interface or through the Google Ads API. To delete an active link, or to cancel a link request, remove it from the list.',
      })
      .exactOptional(),
    adultContent: z
      .boolean()
      .meta({ description: 'Indicates whether the merchant sells adult content.' })
      .exactOptional(),
    automaticImprovements: AccountAutomaticImprovementsSchema.meta({
      description:
        'The automatic improvements of the account can be used to automatically update items, improve images and shipping. Each section inside AutomaticImprovements is updated separately.',
    }).exactOptional(),
    automaticLabelIds: z
      .array(z.string())
      .meta({
        description:
          'Automatically created label IDs that are assigned to the account by CSS Center.',
      })
      .exactOptional(),
    businessInformation: AccountBusinessInformationSchema.meta({
      description: 'The business information of the account.',
    }).exactOptional(),
    conversionSettings: AccountConversionSettingsSchema.meta({
      description: 'Settings for conversion tracking.',
    }).exactOptional(),
    cssId: z.string().meta({ description: 'ID of CSS the account belongs to.' }).exactOptional(),
    googleMyBusinessLink: AccountGoogleMyBusinessLinkSchema.meta({
      description:
        'The Business Profile which is linked or in the process of being linked with the Merchant Center account.',
    }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'Required. 64-bit Merchant Center account ID.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#account`".',
      })
      .exactOptional(),
    labelIds: z
      .array(z.string())
      .meta({ description: 'Manually created label IDs that are assigned to the account by CSS.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Required. Display name for the account.' })
      .exactOptional(),
    sellerId: z
      .string()
      .meta({ description: 'Client-specific, locally-unique, internal ID for the child account.' })
      .exactOptional(),
    users: z
      .array(AccountUserSchema)
      .meta({
        description:
          'Users with access to the account. Every account (except for subaccounts) must have at least one admin user.',
      })
      .exactOptional(),
    websiteUrl: z.string().meta({ description: "The merchant's website." }).exactOptional(),
    youtubeChannelLinks: z
      .array(AccountYouTubeChannelLinkSchema)
      .meta({
        description:
          'Linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Account data. After the creation of a new account it may take a few minutes before it's fully operational. The methods delete, insert, and update require the admin role.",
  })

export type Account = z.infer<typeof AccountSchema>

export const AccountCredentialsSchema = z
  .object({
    accessToken: z.string().meta({ description: 'An OAuth access token.' }).exactOptional(),
    expiresIn: z
      .string()
      .meta({
        description:
          'The amount of time, in seconds, after which the access token is no longer valid.',
      })
      .exactOptional(),
    purpose: z
      .enum([
        'ACCOUNT_CREDENTIALS_PURPOSE_UNSPECIFIED',
        'SHOPIFY_ORDER_MANAGEMENT',
        'SHOPIFY_INTEGRATION',
      ])
      .meta({ description: 'Indicates to Google how Google should use these OAuth tokens.' })
      .exactOptional(),
  })
  .meta({
    description: "Credentials allowing Google to call a partner's API on behalf of a merchant.",
  })

export type AccountCredentials = z.infer<typeof AccountCredentialsSchema>

export const AccountIdentifierSchema = z.object({
  aggregatorId: z
    .string()
    .meta({
      description:
        'The aggregator ID, set for aggregators and subaccounts (in that case, it represents the aggregator of the subaccount).',
    })
    .exactOptional(),
  merchantId: z
    .string()
    .meta({ description: 'The merchant account ID, set for individual accounts and subaccounts.' })
    .exactOptional(),
})

export type AccountIdentifier = z.infer<typeof AccountIdentifierSchema>

export const AccountLabelSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'Immutable. The ID of account this label belongs to.' })
      .exactOptional(),
    description: z.string().meta({ description: 'The description of this label.' }).exactOptional(),
    labelId: z
      .string()
      .meta({ description: 'Output only. The ID of the label.', readOnly: true })
      .exactOptional(),
    labelType: z
      .enum(['LABEL_TYPE_UNSPECIFIED', 'MANUAL', 'AUTOMATIC'])
      .meta({ description: 'Output only. The type of this label.', readOnly: true })
      .exactOptional(),
    name: z.string().meta({ description: 'The display name of this label.' }).exactOptional(),
  })
  .meta({ description: 'Label assigned by CSS domain or CSS group to one of its sub-accounts.' })

export type AccountLabel = z.infer<typeof AccountLabelSchema>

export const AccountReturnCarrierSchema = z
  .object({
    carrierAccountId: z
      .string()
      .meta({
        description:
          'Output only. Immutable. The Google-provided unique carrier ID, used to update the resource.',
        readOnly: true,
      })
      .exactOptional(),
    carrierAccountName: z
      .string()
      .meta({ description: 'Name of the carrier account.' })
      .exactOptional(),
    carrierAccountNumber: z
      .string()
      .meta({ description: 'Number of the carrier account.' })
      .exactOptional(),
    carrierCode: z
      .enum(['CARRIER_CODE_UNSPECIFIED', 'FEDEX', 'UPS'])
      .meta({ description: 'The carrier code enum. Accepts the values FEDEX or UPS.' })
      .exactOptional(),
  })
  .meta({
    description:
      ' The return carrier information. This service is designed for merchants enrolled in the Buy on Google program. ',
  })

export type AccountReturnCarrier = z.infer<typeof AccountReturnCarrierSchema>

export const AccountStatusAccountLevelIssueSchema = z.object({
  country: z
    .string()
    .meta({ description: 'Country for which this issue is reported.' })
    .exactOptional(),
  destination: z
    .string()
    .meta({
      description:
        'The destination the issue applies to. If this field is empty then the issue applies to all available destinations.',
    })
    .exactOptional(),
  detail: z.string().meta({ description: 'Additional details about the issue.' }).exactOptional(),
  documentation: z
    .string()
    .meta({ description: 'The URL of a web page to help resolving this issue.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Issue identifier.' }).exactOptional(),
  severity: z
    .string()
    .meta({
      description:
        'Severity of the issue. Acceptable values are: - "`critical`" - "`error`" - "`suggestion`" ',
    })
    .exactOptional(),
  title: z.string().meta({ description: 'Short description of the issue.' }).exactOptional(),
})

export type AccountStatusAccountLevelIssue = z.infer<typeof AccountStatusAccountLevelIssueSchema>

export const AccountStatusItemLevelIssueSchema = z.object({
  attributeName: z
    .string()
    .meta({ description: "The attribute's name, if the issue is caused by a single attribute." })
    .exactOptional(),
  code: z.string().meta({ description: 'The error code of the issue.' }).exactOptional(),
  description: z
    .string()
    .meta({ description: 'A short issue description in English.' })
    .exactOptional(),
  detail: z
    .string()
    .meta({ description: 'A detailed issue description in English.' })
    .exactOptional(),
  documentation: z
    .string()
    .meta({ description: 'The URL of a web page to help with resolving this issue.' })
    .exactOptional(),
  numItems: z.string().meta({ description: 'Number of items with this issue.' }).exactOptional(),
  resolution: z
    .string()
    .meta({ description: 'Whether the issue can be resolved by the merchant.' })
    .exactOptional(),
  servability: z
    .string()
    .meta({ description: 'How this issue affects serving of the offer.' })
    .exactOptional(),
})

export type AccountStatusItemLevelIssue = z.infer<typeof AccountStatusItemLevelIssueSchema>

export const AccountStatusStatisticsSchema = z.object({
  active: z.string().meta({ description: 'Number of active offers.' }).exactOptional(),
  disapproved: z.string().meta({ description: 'Number of disapproved offers.' }).exactOptional(),
  expiring: z.string().meta({ description: 'Number of expiring offers.' }).exactOptional(),
  pending: z.string().meta({ description: 'Number of pending offers.' }).exactOptional(),
})

export type AccountStatusStatistics = z.infer<typeof AccountStatusStatisticsSchema>

export const AccountStatusProductsSchema = z.object({
  channel: z
    .string()
    .meta({
      description:
        'The channel the data applies to. Acceptable values are: - "`local`" - "`online`" ',
    })
    .exactOptional(),
  country: z.string().meta({ description: 'The country the data applies to.' }).exactOptional(),
  destination: z
    .string()
    .meta({ description: 'The destination the data applies to.' })
    .exactOptional(),
  itemLevelIssues: z
    .array(AccountStatusItemLevelIssueSchema)
    .meta({ description: 'List of item-level issues.' })
    .exactOptional(),
  statistics: AccountStatusStatisticsSchema.meta({
    description: 'Aggregated product statistics.',
  }).exactOptional(),
})

export type AccountStatusProducts = z.infer<typeof AccountStatusProductsSchema>

export const AccountStatusSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'The ID of the account for which the status is reported.' })
      .exactOptional(),
    accountLevelIssues: z
      .array(AccountStatusAccountLevelIssueSchema)
      .meta({ description: 'A list of account level issues.' })
      .exactOptional(),
    accountManagement: z
      .string()
      .meta({
        description:
          'How the account is managed. Acceptable values are: - "`manual`" - "`automatic`" ',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountStatus`"',
      })
      .exactOptional(),
    products: z
      .array(AccountStatusProductsSchema)
      .meta({
        description:
          'List of product-related data by channel, destination, and country. Data in this field may be delayed by up to 30 minutes.',
      })
      .exactOptional(),
    websiteClaimed: z
      .boolean()
      .meta({ description: "Whether the account's website is claimed or not." })
      .exactOptional(),
  })
  .meta({
    description:
      'The status of an account, that is, information about its products, which is computed offline and not returned immediately at insertion time.',
  })

export type AccountStatus = z.infer<typeof AccountStatusSchema>

export const AccountTaxTaxRuleSchema = z
  .object({
    country: z
      .string()
      .meta({ description: 'Country code in which tax is applicable.' })
      .exactOptional(),
    locationId: z
      .string()
      .meta({
        description:
          'Required. State (or province) is which the tax is applicable, described by its location ID (also called criteria ID).',
      })
      .exactOptional(),
    ratePercent: z
      .string()
      .meta({
        description:
          'Explicit tax rate in percent, represented as a floating point number without the percentage character. Must not be negative.',
      })
      .exactOptional(),
    shippingTaxed: z
      .boolean()
      .meta({ description: 'If true, shipping charges are also taxed.' })
      .exactOptional(),
    useGlobalRate: z
      .boolean()
      .meta({
        description:
          'Whether the tax rate is taken from a global tax table or specified explicitly.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Tax calculation rule to apply in a state or province (US only).' })

export type AccountTaxTaxRule = z.infer<typeof AccountTaxTaxRuleSchema>

export const AccountTaxSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description: 'Required. The ID of the account to which these account tax settings belong.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountTax`".',
      })
      .exactOptional(),
    rules: z
      .array(AccountTaxTaxRuleSchema)
      .meta({
        description:
          'Tax rules. Updating the tax rules will enable "US" taxes (not reversible). Defining no rules is equivalent to not charging tax at all.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The tax settings of a merchant account. All methods require the admin role.',
  })

export type AccountTax = z.infer<typeof AccountTaxSchema>

export const AccountsAuthInfoResponseSchema = z.object({
  accountIdentifiers: z
    .array(AccountIdentifierSchema)
    .meta({
      description:
        'The account identifiers corresponding to the authenticated user. - For an individual account: only the merchant ID is defined - For an aggregator: only the aggregator ID is defined - For a subaccount of an MCA: both the merchant ID and the aggregator ID are defined. ',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsAuthInfoResponse`".',
    })
    .exactOptional(),
})

export type AccountsAuthInfoResponse = z.infer<typeof AccountsAuthInfoResponseSchema>

export const AccountsClaimWebsiteResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsClaimWebsiteResponse`".',
    })
    .exactOptional(),
})

export type AccountsClaimWebsiteResponse = z.infer<typeof AccountsClaimWebsiteResponseSchema>

export const AccountsCustomBatchRequestEntryLinkRequestSchema = z.object({
  action: z
    .string()
    .meta({
      description:
        'Action to perform for this link. The `"request"` action is only available to select merchants. Acceptable values are: - "`approve`" - "`remove`" - "`request`" ',
    })
    .exactOptional(),
  linkType: z
    .string()
    .meta({
      description:
        'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" - "`paymentServiceProvider`" ',
    })
    .exactOptional(),
  linkedAccountId: z
    .string()
    .meta({ description: 'The ID of the linked account.' })
    .exactOptional(),
  services: z
    .array(z.string())
    .meta({
      description:
        'Provided services. Acceptable values are: - "`shoppingAdsProductManagement`" - "`shoppingActionsProductManagement`" - "`shoppingActionsOrderManagement`" - "`paymentProcessing`" ',
    })
    .exactOptional(),
})

export type AccountsCustomBatchRequestEntryLinkRequest = z.infer<
  typeof AccountsCustomBatchRequestEntryLinkRequestSchema
>

export const AccountsCustomBatchRequestEntrySchema = z
  .object({
    account: AccountSchema.meta({
      description:
        'The account to create or update. Only defined if the method is `insert` or `update`.',
    }).exactOptional(),
    accountId: z
      .string()
      .meta({
        description: 'The ID of the targeted account. Only defined if the method is not `insert`.',
      })
      .exactOptional(),
    batchId: z
      .uint32()
      .meta({ description: 'An entry ID, unique within the batch request.' })
      .exactOptional(),
    force: z
      .boolean()
      .meta({
        description:
          'Whether the account should be deleted if the account has offers. Only applicable if the method is `delete`.',
      })
      .exactOptional(),
    labelIds: z
      .array(z.string())
      .meta({ description: "Label IDs for the 'updatelabels' request." })
      .exactOptional(),
    linkRequest: AccountsCustomBatchRequestEntryLinkRequestSchema.meta({
      description: 'Details about the `link` request.',
    }).exactOptional(),
    merchantId: z.string().meta({ description: 'The ID of the managing account.' }).exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'The method of the batch entry. Acceptable values are: - "`claimWebsite`" - "`delete`" - "`get`" - "`insert`" - "`link`" - "`update`" ',
      })
      .exactOptional(),
    overwrite: z
      .boolean()
      .meta({
        description:
          'Only applicable if the method is `claimwebsite`. Indicates whether or not to take the claim from another account in case there is a conflict.',
      })
      .exactOptional(),
    view: z
      .string()
      .meta({
        description: "Controls which fields are visible. Only applicable if the method is 'get'.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A batch entry encoding a single non-batch accounts request.' })

export type AccountsCustomBatchRequestEntry = z.infer<typeof AccountsCustomBatchRequestEntrySchema>

export const AccountsCustomBatchRequestSchema = z.object({
  entries: z
    .array(AccountsCustomBatchRequestEntrySchema)
    .meta({ description: 'The request entries to be processed in the batch.' })
    .exactOptional(),
})

export type AccountsCustomBatchRequest = z.infer<typeof AccountsCustomBatchRequestSchema>

export const ErrorSchema = z
  .object({
    domain: z.string().meta({ description: 'The domain of the error.' }).exactOptional(),
    message: z.string().meta({ description: 'A description of the error.' }).exactOptional(),
    reason: z.string().meta({ description: 'The error code.' }).exactOptional(),
  })
  .meta({ description: 'An error returned by the API.' })

export type Error = z.infer<typeof ErrorSchema>

export const ErrorsSchema = z
  .object({
    code: z
      .uint32()
      .meta({ description: 'The HTTP status of the first error in `errors`.' })
      .exactOptional(),
    errors: z.array(ErrorSchema).meta({ description: 'A list of errors.' }).exactOptional(),
    message: z
      .string()
      .meta({ description: 'The message of the first error in `errors`.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of errors returned by a failed batch entry.' })

export type Errors = z.infer<typeof ErrorsSchema>

export const AccountsCustomBatchResponseEntrySchema = z
  .object({
    account: AccountSchema.meta({
      description:
        'The retrieved, created, or updated account. Not defined if the method was `delete`, `claimwebsite` or `link`.',
    }).exactOptional(),
    batchId: z
      .uint32()
      .meta({ description: 'The ID of the request entry this entry responds to.' })
      .exactOptional(),
    errors: ErrorsSchema.meta({
      description:
        'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountsCustomBatchResponseEntry`"',
      })
      .exactOptional(),
  })
  .meta({ description: 'A batch entry encoding a single non-batch accounts response.' })

export type AccountsCustomBatchResponseEntry = z.infer<
  typeof AccountsCustomBatchResponseEntrySchema
>

export const AccountsCustomBatchResponseSchema = z.object({
  entries: z
    .array(AccountsCustomBatchResponseEntrySchema)
    .meta({ description: 'The result of the execution of the batch requests.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsCustomBatchResponse`".',
    })
    .exactOptional(),
})

export type AccountsCustomBatchResponse = z.infer<typeof AccountsCustomBatchResponseSchema>

export const ECommercePlatformLinkInfoSchema = z
  .object({
    externalAccountId: z
      .string()
      .meta({
        description: 'The id used by the third party service provider to identify the merchant.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional information required for E_COMMERCE_PLATFORM link type.' })

export type ECommercePlatformLinkInfo = z.infer<typeof ECommercePlatformLinkInfoSchema>

export const PaymentServiceProviderLinkInfoSchema = z
  .object({
    externalAccountBusinessCountry: z
      .string()
      .meta({
        description:
          'The business country of the merchant account as identified by the third party service provider.',
      })
      .exactOptional(),
    externalAccountId: z
      .string()
      .meta({
        description: 'The id used by the third party service provider to identify the merchant.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional information required for PAYMENT_SERVICE_PROVIDER link type.' })

export type PaymentServiceProviderLinkInfo = z.infer<typeof PaymentServiceProviderLinkInfoSchema>

export const AccountsLinkRequestSchema = z.object({
  action: z
    .string()
    .meta({
      description:
        'Action to perform for this link. The `"request"` action is only available to select merchants. Acceptable values are: - "`approve`" - "`remove`" - "`request`" ',
    })
    .exactOptional(),
  eCommercePlatformLinkInfo: ECommercePlatformLinkInfoSchema.meta({
    description: 'Additional information required for `eCommercePlatform` link type.',
  }).exactOptional(),
  linkType: z
    .string()
    .meta({
      description:
        'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" - "`paymentServiceProvider`" ',
    })
    .exactOptional(),
  linkedAccountId: z
    .string()
    .meta({ description: 'The ID of the linked account.' })
    .exactOptional(),
  paymentServiceProviderLinkInfo: PaymentServiceProviderLinkInfoSchema.meta({
    description: 'Additional information required for `paymentServiceProvider` link type.',
  }).exactOptional(),
  services: z
    .array(z.string())
    .meta({
      description:
        ' Acceptable values are: - "`shoppingAdsProductManagement`" - "`shoppingActionsProductManagement`" - "`shoppingActionsOrderManagement`" - "`paymentProcessing`" ',
    })
    .exactOptional(),
})

export type AccountsLinkRequest = z.infer<typeof AccountsLinkRequestSchema>

export const AccountsLinkResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsLinkResponse`".',
    })
    .exactOptional(),
})

export type AccountsLinkResponse = z.infer<typeof AccountsLinkResponseSchema>

export const LinkServiceSchema = z.object({
  service: z
    .string()
    .meta({
      description:
        'Service provided to or by the linked account. Acceptable values are: - "`shoppingActionsOrderManagement`" - "`shoppingActionsProductManagement`" - "`shoppingAdsProductManagement`" - "`paymentProcessing`" ',
    })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description:
        'Status of the link Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
    })
    .exactOptional(),
})

export type LinkService = z.infer<typeof LinkServiceSchema>

export const LinkedAccountSchema = z.object({
  linkedAccountId: z
    .string()
    .meta({ description: 'The ID of the linked account.' })
    .exactOptional(),
  services: z
    .array(LinkServiceSchema)
    .meta({ description: 'List of provided services.' })
    .exactOptional(),
})

export type LinkedAccount = z.infer<typeof LinkedAccountSchema>

export const AccountsListLinksResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsListLinksResponse`".',
    })
    .exactOptional(),
  links: z
    .array(LinkedAccountSchema)
    .meta({ description: 'The list of available links.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of links.' })
    .exactOptional(),
})

export type AccountsListLinksResponse = z.infer<typeof AccountsListLinksResponseSchema>

export const AccountsListResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsListResponse`".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of accounts.' })
    .exactOptional(),
  resources: z.array(AccountSchema).exactOptional(),
})

export type AccountsListResponse = z.infer<typeof AccountsListResponseSchema>

export const AccountsUpdateLabelsRequestSchema = z.object({
  labelIds: z
    .array(z.string())
    .meta({ description: 'The IDs of labels that should be assigned to the account.' })
    .exactOptional(),
})

export type AccountsUpdateLabelsRequest = z.infer<typeof AccountsUpdateLabelsRequestSchema>

export const AccountsUpdateLabelsResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsUpdateLabelsResponse`".',
    })
    .exactOptional(),
})

export type AccountsUpdateLabelsResponse = z.infer<typeof AccountsUpdateLabelsResponseSchema>

export const AccountstatusesCustomBatchRequestEntrySchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'The ID of the (sub-)account whose status to get.' })
      .exactOptional(),
    batchId: z
      .uint32()
      .meta({ description: 'An entry ID, unique within the batch request.' })
      .exactOptional(),
    destinations: z
      .array(z.string())
      .meta({
        description:
          'If set, only issues for the specified destinations are returned, otherwise only issues for the Shopping destination.',
      })
      .exactOptional(),
    merchantId: z.string().meta({ description: 'The ID of the managing account.' }).exactOptional(),
    method: z
      .string()
      .meta({ description: 'The method of the batch entry. Acceptable values are: - "`get`" ' })
      .exactOptional(),
  })
  .meta({ description: 'A batch entry encoding a single non-batch accountstatuses request.' })

export type AccountstatusesCustomBatchRequestEntry = z.infer<
  typeof AccountstatusesCustomBatchRequestEntrySchema
>

export const AccountstatusesCustomBatchRequestSchema = z.object({
  entries: z
    .array(AccountstatusesCustomBatchRequestEntrySchema)
    .meta({ description: 'The request entries to be processed in the batch.' })
    .exactOptional(),
})

export type AccountstatusesCustomBatchRequest = z.infer<
  typeof AccountstatusesCustomBatchRequestSchema
>

export const AccountstatusesCustomBatchResponseEntrySchema = z
  .object({
    accountStatus: AccountStatusSchema.meta({
      description:
        'The requested account status. Defined if and only if the request was successful.',
    }).exactOptional(),
    batchId: z
      .uint32()
      .meta({ description: 'The ID of the request entry this entry responds to.' })
      .exactOptional(),
    errors: ErrorsSchema.meta({
      description:
        'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
    }).exactOptional(),
  })
  .meta({ description: 'A batch entry encoding a single non-batch accountstatuses response.' })

export type AccountstatusesCustomBatchResponseEntry = z.infer<
  typeof AccountstatusesCustomBatchResponseEntrySchema
>

export const AccountstatusesCustomBatchResponseSchema = z.object({
  entries: z
    .array(AccountstatusesCustomBatchResponseEntrySchema)
    .meta({ description: 'The result of the execution of the batch requests.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountstatusesCustomBatchResponse`".',
    })
    .exactOptional(),
})

export type AccountstatusesCustomBatchResponse = z.infer<
  typeof AccountstatusesCustomBatchResponseSchema
>

export const AccountstatusesListResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountstatusesListResponse`".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of account statuses.' })
    .exactOptional(),
  resources: z.array(AccountStatusSchema).exactOptional(),
})

export type AccountstatusesListResponse = z.infer<typeof AccountstatusesListResponseSchema>

export const AccounttaxCustomBatchRequestEntrySchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'The ID of the account for which to get/update account tax settings.' })
      .exactOptional(),
    accountTax: AccountTaxSchema.meta({
      description: 'The account tax settings to update. Only defined if the method is `update`.',
    }).exactOptional(),
    batchId: z
      .uint32()
      .meta({ description: 'An entry ID, unique within the batch request.' })
      .exactOptional(),
    merchantId: z.string().meta({ description: 'The ID of the managing account.' }).exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'The method of the batch entry. Acceptable values are: - "`get`" - "`update`" ',
      })
      .exactOptional(),
  })
  .meta({ description: 'A batch entry encoding a single non-batch accounttax request.' })

export type AccounttaxCustomBatchRequestEntry = z.infer<
  typeof AccounttaxCustomBatchRequestEntrySchema
>

export const AccounttaxCustomBatchRequestSchema = z.object({
  entries: z
    .array(AccounttaxCustomBatchRequestEntrySchema)
    .meta({ description: 'The request entries to be processed in the batch.' })
    .exactOptional(),
})

export type AccounttaxCustomBatchRequest = z.infer<typeof AccounttaxCustomBatchRequestSchema>

export const AccounttaxCustomBatchResponseEntrySchema = z
  .object({
    accountTax: AccountTaxSchema.meta({
      description: 'The retrieved or updated account tax settings.',
    }).exactOptional(),
    batchId: z
      .uint32()
      .meta({ description: 'The ID of the request entry this entry responds to.' })
      .exactOptional(),
    errors: ErrorsSchema.meta({
      description:
        'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accounttaxCustomBatchResponseEntry`"',
      })
      .exactOptional(),
  })
  .meta({ description: 'A batch entry encoding a single non-batch accounttax response.' })

export type AccounttaxCustomBatchResponseEntry = z.infer<
  typeof AccounttaxCustomBatchResponseEntrySchema
>

export const AccounttaxCustomBatchResponseSchema = z.object({
  entries: z
    .array(AccounttaxCustomBatchResponseEntrySchema)
    .meta({ description: 'The result of the execution of the batch requests.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accounttaxCustomBatchResponse`".',
    })
    .exactOptional(),
})

export type AccounttaxCustomBatchResponse = z.infer<typeof AccounttaxCustomBatchResponseSchema>

export const AccounttaxListResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accounttaxListResponse`".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of account tax settings.' })
    .exactOptional(),
  resources: z.array(AccountTaxSchema).exactOptional(),
})

export type AccounttaxListResponse = z.infer<typeof AccounttaxListResponseSchema>

export const ActivateBuyOnGoogleProgramRequestSchema = z
  .object({})
  .meta({ description: 'Request message for the ActivateProgram method.' })

export type ActivateBuyOnGoogleProgramRequest = z.infer<
  typeof ActivateBuyOnGoogleProgramRequestSchema
>

export const AddressSchema = z.object({
  administrativeArea: z
    .string()
    .meta({
      description:
        'Required. Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
    })
    .exactOptional(),
  city: z
    .string()
    .meta({
      description:
        'Required. City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
    })
    .exactOptional(),
  country: z
    .string()
    .meta({
      description:
        'Required. [CLDR country code](https://github.com/unicode-org/cldr/blob/latest/common/main/en.xml) (for example, "US").',
    })
    .exactOptional(),
  postalCode: z
    .string()
    .meta({ description: 'Required. Postal code or ZIP (for example, "94043").' })
    .exactOptional(),
  streetAddress: z
    .string()
    .meta({ description: 'Street-level part of the address. Use `\\n` to add a second line.' })
    .exactOptional(),
})

export type Address = z.infer<typeof AddressSchema>

export const PriceSchema = z.object({
  currency: z.string().meta({ description: 'The currency of the price.' }).exactOptional(),
  value: z.string().meta({ description: 'The price represented as a number.' }).exactOptional(),
})

export type Price = z.infer<typeof PriceSchema>

export const AmountSchema = z.object({
  priceAmount: PriceSchema.meta({
    description: '[required] The pre-tax or post-tax price depending on the location of the order.',
  }).exactOptional(),
  taxAmount: PriceSchema.meta({ description: '[required] Tax value.' }).exactOptional(),
})

export type Amount = z.infer<typeof AmountSchema>

export const AttributionSettingsConversionTypeSchema = z
  .object({
    includeInReporting: z
      .boolean()
      .meta({
        description:
          'Output only. Option indicating if the type should be included in Merchant Center reporting.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: "Output only. Conversion event name, as it'll be reported by the client.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Message representing a types of conversion events' })

export type AttributionSettingsConversionType = z.infer<
  typeof AttributionSettingsConversionTypeSchema
>

export const AttributionSettingsSchema = z
  .object({
    attributionLookbackWindowInDays: z
      .int32()
      .meta({
        description:
          'Required. Lookback windows (in days) used for attribution in this source. Supported values are 7, 30, 60, 90.',
      })
      .exactOptional(),
    attributionModel: z
      .enum([
        'ATTRIBUTION_MODEL_UNSPECIFIED',
        'CROSS_CHANNEL_LAST_CLICK',
        'ADS_PREFERRED_LAST_CLICK',
        'CROSS_CHANNEL_DATA_DRIVEN',
        'CROSS_CHANNEL_FIRST_CLICK',
        'CROSS_CHANNEL_LINEAR',
        'CROSS_CHANNEL_POSITION_BASED',
        'CROSS_CHANNEL_TIME_DECAY',
      ])
      .meta({ description: 'Required. Attribution model.' })
      .exactOptional(),
    conversionType: z
      .array(AttributionSettingsConversionTypeSchema)
      .meta({
        description:
          'Immutable. Unordered list. List of different conversion types a conversion event can be classified as. A standard "purchase" type will be automatically created if this list is empty at creation time.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents attribution settings for conversion sources receiving pre-attribution data.',
  })

export type AttributionSettings = z.infer<typeof AttributionSettingsSchema>

export const DateSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  })

export type Date = z.infer<typeof DateSchema>

export const BestSellersSchema = z
  .object({
    categoryId: z
      .string()
      .meta({
        description:
          "Google product category ID to calculate the ranking for, represented in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436). If a `WHERE` condition on `best_sellers.category_id` is not specified in the query, rankings for all top-level categories are returned.",
      })
      .exactOptional(),
    countryCode: z
      .string()
      .meta({
        description:
          'Country where the ranking is calculated. A `WHERE` condition on `best_sellers.country_code` is required in the query.',
      })
      .exactOptional(),
    previousRank: z
      .string()
      .meta({ description: 'Popularity rank in the previous week or month.' })
      .exactOptional(),
    previousRelativeDemand: z
      .enum(['RELATIVE_DEMAND_UNSPECIFIED', 'VERY_LOW', 'LOW', 'MEDIUM', 'HIGH', 'VERY_HIGH'])
      .meta({
        description:
          'Estimated demand in relation to the item with the highest popularity rank in the same category and country in the previous week or month.',
      })
      .exactOptional(),
    rank: z
      .string()
      .meta({
        description:
          'Popularity on Shopping ads and free listings, in the selected category and country, based on the estimated number of units sold.',
      })
      .exactOptional(),
    relativeDemand: z
      .enum(['RELATIVE_DEMAND_UNSPECIFIED', 'VERY_LOW', 'LOW', 'MEDIUM', 'HIGH', 'VERY_HIGH'])
      .meta({
        description:
          'Estimated demand in relation to the item with the highest popularity rank in the same category and country.',
      })
      .exactOptional(),
    relativeDemandChange: z
      .enum(['RELATIVE_DEMAND_CHANGE_TYPE_UNSPECIFIED', 'SINKER', 'FLAT', 'RISER'])
      .meta({
        description: 'Change in the estimated demand. Whether it rose, sank or remained flat.',
      })
      .exactOptional(),
    reportDate: DateSchema.meta({
      description:
        'Report date. The value of this field can only be one of the following: * The first day of the week (Monday) for weekly reports. * The first day of the month for monthly reports. If a `WHERE` condition on `best_sellers.report_date` is not specified in the query, the latest available weekly or monthly report is returned.',
    }).exactOptional(),
    reportGranularity: z
      .enum(['REPORT_GRANULARITY_UNSPECIFIED', 'WEEKLY', 'MONTHLY'])
      .meta({
        description:
          'Granularity of the report. The ranking can be done over a week or a month timeframe. A `WHERE` condition on `best_sellers.report_granularity` is required in the query.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Fields related to the [Best sellers reports](https://support.google.com/merchants/answer/9488679).',
  })

export type BestSellers = z.infer<typeof BestSellersSchema>

export const BrandSchema = z
  .object({ name: z.string().meta({ description: 'Name of the brand.' }).exactOptional() })
  .meta({
    description:
      "Brand fields. Values are only set for fields requested explicitly in the request's search query.",
  })

export type Brand = z.infer<typeof BrandSchema>

export const BusinessDayConfigSchema = z.object({
  businessDays: z
    .array(z.string())
    .meta({ description: 'Regular business days, such as \'"monday"\'. May not be empty.' })
    .exactOptional(),
})

export type BusinessDayConfig = z.infer<typeof BusinessDayConfigSchema>

export const BuyOnGoogleProgramStatusSchema = z
  .object({
    businessModel: z
      .array(
        z.enum(['BUSINESS_MODEL_UNSPECIFIED', 'MANUFACTURER', 'IMPORTER', 'RESELLER', 'OTHER']),
      )
      .meta({ description: 'The business models in which merchant participates.' })
      .exactOptional(),
    customerServicePendingEmail: z
      .string()
      .meta({
        description:
          'The customer service pending email. After verification this field becomes empty.',
      })
      .exactOptional(),
    customerServicePendingPhoneNumber: z
      .string()
      .meta({
        description:
          'The pending phone number specified for BuyOnGoogle program. It might be different than account level phone number. In order to update this field the customer_service_pending_phone_region_code must also be set. After verification this field becomes empty.',
      })
      .exactOptional(),
    customerServicePendingPhoneRegionCode: z
      .string()
      .meta({
        description:
          'Two letter country code for the pending phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes. In order to update this field the customer_service_pending_phone_number must also be set. After verification this field becomes empty.',
      })
      .exactOptional(),
    customerServiceVerifiedEmail: z
      .string()
      .meta({ description: 'Output only. The customer service verified email.', readOnly: true })
      .exactOptional(),
    customerServiceVerifiedPhoneNumber: z
      .string()
      .meta({
        description:
          'Output only. The verified phone number specified for BuyOnGoogle program. It might be different than account level phone number.',
        readOnly: true,
      })
      .exactOptional(),
    customerServiceVerifiedPhoneRegionCode: z
      .string()
      .meta({
        description:
          'Output only. Two letter country code for the verified phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes.',
        readOnly: true,
      })
      .exactOptional(),
    onlineSalesChannel: z
      .enum(['ONLINE_SALES_CHANNEL_UNSPECIFIED', 'GOOGLE_EXCLUSIVE', 'GOOGLE_AND_OTHER_WEBSITES'])
      .meta({ description: 'The channels through which the merchant is selling.' })
      .exactOptional(),
    participationStage: z
      .enum([
        'PROGRAM_PARTICIPATION_STAGE_UNSPECIFIED',
        'NOT_ELIGIBLE',
        'ELIGIBLE',
        'ONBOARDING',
        'ELIGIBLE_FOR_REVIEW',
        'PENDING_REVIEW',
        'REVIEW_DISAPPROVED',
        'ACTIVE',
        'PAUSED',
      ])
      .meta({
        description: 'Output only. The current participation stage for the program.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the GetProgramStatus method.' })

export type BuyOnGoogleProgramStatus = z.infer<typeof BuyOnGoogleProgramStatusSchema>

export const CaptureOrderRequestSchema = z
  .object({})
  .meta({ description: 'Request message for the CaptureOrder method.' })

export type CaptureOrderRequest = z.infer<typeof CaptureOrderRequestSchema>

export const CaptureOrderResponseSchema = z
  .object({
    executionStatus: z
      .enum(['EXECUTION_STATUS_UNSPECIFIED', 'EXECUTED', 'DUPLICATE'])
      .meta({
        description:
          'The status of the execution. Only defined if the request was successful. Acceptable values are: * "duplicate" * "executed"',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the CaptureOrder method.' })

export type CaptureOrderResponse = z.infer<typeof CaptureOrderResponseSchema>

export const CarrierRateSchema = z.object({
  carrierName: z
    .string()
    .meta({
      description:
        'Carrier service, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved through the `getSupportedCarriers` method. Required.',
    })
    .exactOptional(),
  carrierService: z
    .string()
    .meta({
      description:
        'Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved through the `getSupportedCarriers` method. Required.',
    })
    .exactOptional(),
  flatAdjustment: PriceSchema.meta({
    description:
      'Additive shipping rate modifier. Can be negative. For example `{ "value": "1", "currency" : "USD" }` adds $1 to the rate, `{ "value": "-3", "currency" : "USD" }` removes $3 from the rate. Optional.',
  }).exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of the carrier rate. Must be unique per rate group. Required.' })
    .exactOptional(),
  originPostalCode: z
    .string()
    .meta({ description: 'Shipping origin for this carrier rate. Required.' })
    .exactOptional(),
  percentageAdjustment: z
    .string()
    .meta({
      description:
        'Multiplicative shipping rate modifier as a number in decimal notation. Can be negative. For example `"5.4"` increases the rate by 5.4%, `"-3"` decreases the rate by 3%. Optional.',
    })
    .exactOptional(),
})

export type CarrierRate = z.infer<typeof CarrierRateSchema>

export const CarriersCarrierSchema = z.object({
  country: z
    .string()
    .meta({
      description: 'The CLDR country code of the carrier (for example, "US"). Always present.',
    })
    .exactOptional(),
  eddServices: z
    .array(z.string())
    .meta({
      description:
        'A list of services supported for EDD (Estimated Delivery Date) calculation. This is the list of valid values for WarehouseBasedDeliveryTime.carrierService.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the carrier (for example, `"UPS"`). Always present.' })
    .exactOptional(),
  services: z
    .array(z.string())
    .meta({
      description:
        'A list of supported services (for example, `"ground"`) for that carrier. Contains at least one service. This is the list of valid values for CarrierRate.carrierService.',
    })
    .exactOptional(),
})

export type CarriersCarrier = z.infer<typeof CarriersCarrierSchema>

export const CollectionFeaturedProductSchema = z
  .object({
    offerId: z
      .string()
      .meta({ description: 'The unique identifier for the product item.' })
      .exactOptional(),
    x: z
      .float32()
      .meta({
        description: 'Required. X-coordinate of the product callout on the Shoppable Image.',
      })
      .exactOptional(),
    y: z
      .float32()
      .meta({
        description: 'Required. Y-coordinate of the product callout on the Shoppable Image.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The message for FeaturedProduct. [FeaturedProduct](https://support.google.com/merchants/answer/9703736)',
  })

export type CollectionFeaturedProduct = z.infer<typeof CollectionFeaturedProductSchema>

export const CollectionSchema = z
  .object({
    customLabel0: z
      .string()
      .meta({
        description:
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns. [Custom label](https://support.google.com/merchants/answer/9674217)',
      })
      .exactOptional(),
    customLabel1: z
      .string()
      .meta({
        description:
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
      })
      .exactOptional(),
    customLabel2: z
      .string()
      .meta({
        description:
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
      })
      .exactOptional(),
    customLabel3: z
      .string()
      .meta({
        description:
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
      })
      .exactOptional(),
    customLabel4: z
      .string()
      .meta({
        description:
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
      })
      .exactOptional(),
    featuredProduct: z
      .array(CollectionFeaturedProductSchema)
      .meta({
        description:
          'This identifies one or more products associated with the collection. Used as a lookup to the corresponding product ID in your product feeds. Provide a maximum of 100 featuredProduct (for collections). Provide up to 10 featuredProduct (for Shoppable Images only) with ID and X and Y coordinates. [featured_product attribute](https://support.google.com/merchants/answer/9703736)',
      })
      .exactOptional(),
    headline: z
      .array(z.string())
      .meta({
        description:
          "Your collection's name. [headline attribute](https://support.google.com/merchants/answer/9673580)",
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Required. The REST ID of the collection. Content API methods that operate on collections take this as their collectionId parameter. The REST ID for a collection is of the form collectionId. [id attribute](https://support.google.com/merchants/answer/9649290)',
      })
      .exactOptional(),
    imageLink: z
      .array(z.string())
      .meta({
        description:
          'The URL of a collection’s image. [image_link attribute](https://support.google.com/merchants/answer/9703236)',
      })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'The language of a collection and the language of any featured products linked to the collection. [language attribute](https://support.google.com/merchants/answer/9673781)',
      })
      .exactOptional(),
    link: z
      .string()
      .meta({
        description:
          "A collection’s landing page. URL directly linking to your collection's page on your website. [link attribute](https://support.google.com/merchants/answer/9673983)",
      })
      .exactOptional(),
    mobileLink: z
      .string()
      .meta({
        description:
          'A collection’s mobile-optimized landing page when you have a different URL for mobile and desktop traffic. [mobile_link attribute](https://support.google.com/merchants/answer/9646123)',
      })
      .exactOptional(),
    productCountry: z
      .string()
      .meta({
        description:
          '[product_country attribute](https://support.google.com/merchants/answer/9674155)',
      })
      .exactOptional(),
  })
  .meta({ description: 'The collection message.' })

export type Collection = z.infer<typeof CollectionSchema>

export const CollectionStatusItemLevelIssueSchema = z
  .object({
    applicableCountries: z
      .array(z.string())
      .meta({ description: 'Country codes (ISO 3166-1 alpha-2) where issue applies to the offer.' })
      .exactOptional(),
    attributeName: z
      .string()
      .meta({ description: "The attribute's name, if the issue is caused by a single attribute." })
      .exactOptional(),
    code: z.string().meta({ description: 'The error code of the issue.' }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'A short issue description in English.' })
      .exactOptional(),
    destination: z
      .string()
      .meta({ description: 'The destination the issue applies to.' })
      .exactOptional(),
    detail: z
      .string()
      .meta({ description: 'A detailed issue description in English.' })
      .exactOptional(),
    documentation: z
      .string()
      .meta({ description: 'The URL of a web page to help with resolving this issue.' })
      .exactOptional(),
    resolution: z
      .string()
      .meta({ description: 'Whether the issue can be resolved by the merchant.' })
      .exactOptional(),
    servability: z
      .string()
      .meta({ description: 'How this issue affects the serving of the collection.' })
      .exactOptional(),
  })
  .meta({ description: 'Issue associated with the collection.' })

export type CollectionStatusItemLevelIssue = z.infer<typeof CollectionStatusItemLevelIssueSchema>

export const CollectionStatusDestinationStatusSchema = z
  .object({
    approvedCountries: z
      .array(z.string())
      .meta({ description: 'Country codes (ISO 3166-1 alpha-2) where the collection is approved.' })
      .exactOptional(),
    destination: z.string().meta({ description: 'The name of the destination' }).exactOptional(),
    disapprovedCountries: z
      .array(z.string())
      .meta({
        description: 'Country codes (ISO 3166-1 alpha-2) where the collection is disapproved.',
      })
      .exactOptional(),
    pendingCountries: z
      .array(z.string())
      .meta({
        description: 'Country codes (ISO 3166-1 alpha-2) where the collection is pending approval.',
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status for the specified destination in the collections target country.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Destination status message.' })

export type CollectionStatusDestinationStatus = z.infer<
  typeof CollectionStatusDestinationStatusSchema
>

export const CollectionStatusSchema = z
  .object({
    collectionLevelIssuses: z
      .array(CollectionStatusItemLevelIssueSchema)
      .meta({ description: 'A list of all issues associated with the collection.' })
      .exactOptional(),
    creationDate: z
      .string()
      .meta({
        description:
          'Date on which the collection has been created in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
      })
      .exactOptional(),
    destinationStatuses: z
      .array(CollectionStatusDestinationStatusSchema)
      .meta({ description: 'The intended destinations for the collection.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Required. The ID of the collection for which status is reported.' })
      .exactOptional(),
    lastUpdateDate: z
      .string()
      .meta({
        description:
          'Date on which the collection has been last updated in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
      })
      .exactOptional(),
  })
  .meta({ description: 'The collectionstatus message.' })

export type CollectionStatus = z.infer<typeof CollectionStatusSchema>

export const GoogleAnalyticsLinkSchema = z
  .object({
    attributionSettings: AttributionSettingsSchema.meta({
      description: 'Output only. Attribution settings for the linked Google Analytics property.',
      readOnly: true,
    }).exactOptional(),
    propertyId: z
      .string()
      .meta({
        description:
          'Required. Immutable. ID of the Google Analytics property the merchant is linked to.',
      })
      .exactOptional(),
    propertyName: z
      .string()
      .meta({
        description:
          'Output only. Name of the Google Analytics property the merchant is linked to.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      '"Google Analytics Link" sources can be used to get conversion data from an existing Google Analytics property into the linked Merchant Center account.',
  })

export type GoogleAnalyticsLink = z.infer<typeof GoogleAnalyticsLinkSchema>

export const MerchantCenterDestinationSchema = z
  .object({
    attributionSettings: AttributionSettingsSchema.meta({
      description: 'Required. Attribution settings being used for the Merchant Center Destination.',
    }).exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description:
          'Required. Three-letter currency code (ISO 4217). The currency code defines in which currency the conversions sent to this destination will be reported in Merchant Center.',
      })
      .exactOptional(),
    destinationId: z
      .string()
      .meta({ description: 'Output only. Merchant Center Destination ID.', readOnly: true })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. Merchant-specified display name for the destination. This is the name that identifies the conversion source within the Merchant Center UI. Limited to 64 characters.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      '"Merchant Center Destination" sources can be used to send conversion events from a website using a Google tag directly to a Merchant Center account where the source is created.',
  })

export type MerchantCenterDestination = z.infer<typeof MerchantCenterDestinationSchema>

export const ConversionSourceSchema = z
  .object({
    conversionSourceId: z
      .string()
      .meta({
        description:
          'Output only. Generated by the Content API upon creation of a new `ConversionSource`. Format: [a-z]{4}:.+ The four characters before the colon represent the type of conversio source. Content after the colon represents the ID of the conversion source within that type. The ID of two different conversion sources might be the same across different types. The following type prefixes are supported: - galk: For GoogleAnalyticsLink sources. - mcdn: For MerchantCenterDestination sources.',
        readOnly: true,
      })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Output only. The time when an archived conversion source becomes permanently deleted and is no longer available to undelete.',
        readOnly: true,
      })
      .exactOptional(),
    googleAnalyticsLink: GoogleAnalyticsLinkSchema.meta({
      description: 'Immutable. Conversion Source of type "Link to Google Analytics Property".',
    }).exactOptional(),
    merchantCenterDestination: MerchantCenterDestinationSchema.meta({
      description: 'Conversion Source of type "Merchant Center Tag Destination".',
    }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'ARCHIVED', 'PENDING'])
      .meta({
        description:
          "Output only. Current state of this conversion source. Can't be edited through the API.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a conversion source owned by a Merchant account. A merchant account can have up to 200 conversion sources.',
  })

export type ConversionSource = z.infer<typeof ConversionSourceSchema>

export const CssSchema = z
  .object({
    cssDomainId: z
      .string()
      .meta({ description: 'Output only. Immutable. The CSS domain ID.', readOnly: true })
      .exactOptional(),
    cssGroupId: z
      .string()
      .meta({
        description:
          'Output only. Immutable. The ID of the CSS group this CSS domain is affiliated with. Only populated for CSS group users.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          "Output only. Immutable. The CSS domain's display name, used when space is constrained.",
        readOnly: true,
      })
      .exactOptional(),
    fullName: z
      .string()
      .meta({ description: "Output only. Immutable. The CSS domain's full name.", readOnly: true })
      .exactOptional(),
    homepageUri: z
      .string()
      .meta({ description: "Output only. Immutable. The CSS domain's homepage.", readOnly: true })
      .exactOptional(),
    labelIds: z
      .array(z.string())
      .meta({
        description:
          'A list of label IDs that are assigned to this CSS domain by its CSS group. Only populated for CSS group users.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about CSS domain.' })

export type Css = z.infer<typeof CssSchema>

type CustomAttributeType = { groupValues?: CustomAttributeType[]; name?: string; value?: string }

export const CustomAttributeSchema: z.ZodType<CustomAttributeType> = z.object({
  groupValues: z
    .array(z.lazy(() => CustomAttributeSchema))
    .meta({
      description:
        'Subattributes within this attribute group. Exactly one of value or groupValues must be provided.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'The name of the attribute. Underscores will be replaced by spaces upon insertion.',
    })
    .exactOptional(),
  value: z.string().meta({ description: 'The value of the attribute.' }).exactOptional(),
})

export type CustomAttribute = z.infer<typeof CustomAttributeSchema>

export const CustomerReturnReasonSchema = z.object({
  description: z.string().meta({ description: 'Description of the reason.' }).exactOptional(),
  reasonCode: z
    .string()
    .meta({
      description:
        'Code of the return reason. Acceptable values are: - "`betterPriceFound`" - "`changedMind`" - "`damagedOrDefectiveItem`" - "`didNotMatchDescription`" - "`doesNotFit`" - "`expiredItem`" - "`incorrectItemReceived`" - "`noLongerNeeded`" - "`notSpecified`" - "`orderedWrongItem`" - "`other`" - "`qualityNotExpected`" - "`receivedTooLate`" - "`undeliverable`" ',
    })
    .exactOptional(),
})

export type CustomerReturnReason = z.infer<typeof CustomerReturnReasonSchema>

export const CutoffTimeSchema = z.object({
  hour: z
    .uint32()
    .meta({
      description:
        'Hour of the cutoff time until which an order has to be placed to be processed in the same day. Required.',
    })
    .exactOptional(),
  minute: z
    .uint32()
    .meta({
      description:
        'Minute of the cutoff time until which an order has to be placed to be processed in the same day. Required.',
    })
    .exactOptional(),
  timezone: z
    .string()
    .meta({
      description:
        'Timezone identifier for the cutoff time (for example, "Europe/Zurich"). List of identifiers. Required.',
    })
    .exactOptional(),
})

export type CutoffTime = z.infer<typeof CutoffTimeSchema>

export const DatafeedFetchScheduleSchema = z
  .object({
    dayOfMonth: z
      .uint32()
      .meta({ description: 'The day of the month the feed file should be fetched (1-31).' })
      .exactOptional(),
    fetchUrl: z
      .string()
      .meta({
        description:
          'The URL where the feed file can be fetched. Google Merchant Center will support automatic scheduled uploads using the HTTP, HTTPS, FTP, or SFTP protocols, so the value will need to be a valid link using one of those four protocols.',
      })
      .exactOptional(),
    hour: z
      .uint32()
      .meta({ description: 'The hour of the day the feed file should be fetched (0-23).' })
      .exactOptional(),
    minuteOfHour: z
      .uint32()
      .meta({
        description: 'The minute of the hour the feed file should be fetched (0-59). Read-only.',
      })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'An optional password for fetch_url.' })
      .exactOptional(),
    paused: z
      .boolean()
      .meta({ description: 'Whether the scheduled fetch is paused or not.' })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          'Time zone used for schedule. UTC by default. For example, "America/Los_Angeles".',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'An optional user name for fetch_url.' })
      .exactOptional(),
    weekday: z
      .string()
      .meta({
        description:
          'The day of the week the feed file should be fetched. Acceptable values are: - "`monday`" - "`tuesday`" - "`wednesday`" - "`thursday`" - "`friday`" - "`saturday`" - "`sunday`" ',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The required fields vary based on the frequency of fetching. For a monthly fetch schedule, day_of_month and hour are required. For a weekly fetch schedule, weekday and hour are required. For a daily fetch schedule, only hour is required.',
  })

export type DatafeedFetchSchedule = z.infer<typeof DatafeedFetchScheduleSchema>

export const DatafeedFormatSchema = z.object({
  columnDelimiter: z
    .string()
    .meta({
      description:
        'Delimiter for the separation of values in a delimiter-separated values feed. If not specified, the delimiter will be auto-detected. Ignored for non-DSV data feeds. Acceptable values are: - "`pipe`" - "`tab`" - "`tilde`" ',
    })
    .exactOptional(),
  fileEncoding: z
    .string()
    .meta({
      description:
        'Character encoding scheme of the data feed. If not specified, the encoding will be auto-detected. Acceptable values are: - "`latin-1`" - "`utf-16be`" - "`utf-16le`" - "`utf-8`" - "`windows-1252`" ',
    })
    .exactOptional(),
  quotingMode: z
    .string()
    .meta({
      description:
        'Specifies how double quotes are interpreted. If not specified, the mode will be auto-detected. Ignored for non-DSV data feeds. Acceptable values are: - "`normal character`" - "`value quoting`" ',
    })
    .exactOptional(),
})

export type DatafeedFormat = z.infer<typeof DatafeedFormatSchema>

export const DatafeedTargetSchema = z.object({
  country: z
    .string()
    .meta({
      description:
        'Deprecated. Use `feedLabel` instead. The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
    })
    .exactOptional(),
  excludedDestinations: z
    .array(z.string())
    .meta({
      description:
        'The list of destinations to exclude for this target (corresponds to cleared check boxes in Merchant Center). Products that are excluded from all destinations for more than 7 days are automatically deleted.',
    })
    .exactOptional(),
  feedLabel: z
    .string()
    .meta({
      description:
        'Feed label for the DatafeedTarget. Either `country` or `feedLabel` is required. If both `feedLabel` and `country` is specified, the values must match. Must be less than or equal to 20 uppercase letters (A-Z), numbers (0-9), and dashes (-).',
    })
    .exactOptional(),
  includedDestinations: z
    .array(z.string())
    .meta({
      description:
        'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`.',
    })
    .exactOptional(),
  language: z
    .string()
    .meta({
      description:
        'The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targets[].country`.',
    })
    .exactOptional(),
  targetCountries: z
    .array(z.string())
    .meta({
      description:
        'The countries where the items may be displayed. Represented as a CLDR territory code. Will be ignored for "product inventory" feeds.',
    })
    .exactOptional(),
})

export type DatafeedTarget = z.infer<typeof DatafeedTargetSchema>

export const DatafeedSchema = z
  .object({
    attributeLanguage: z
      .string()
      .meta({
        description:
          'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
      })
      .exactOptional(),
    contentType: z
      .string()
      .meta({
        description:
          'Required. The type of data feed. For product inventory feeds, only feeds for local stores, not online stores, are supported. Acceptable values are: - "`local products`" - "`product inventory`" - "`products`" ',
      })
      .exactOptional(),
    fetchSchedule: DatafeedFetchScheduleSchema.meta({
      description: 'Fetch schedule for the feed file.',
    }).exactOptional(),
    fileName: z
      .string()
      .meta({
        description: 'Required. The filename of the feed. All feeds must have a unique file name.',
      })
      .exactOptional(),
    format: DatafeedFormatSchema.meta({ description: 'Format of the feed file.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'Required for update. The ID of the data feed.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#datafeed`"',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Required for insert. A descriptive name of the data feed.' })
      .exactOptional(),
    targets: z
      .array(DatafeedTargetSchema)
      .meta({
        description: 'The targets this feed should apply to (country, language, destinations).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Datafeed configuration data.' })

export type Datafeed = z.infer<typeof DatafeedSchema>

export const DatafeedStatusExampleSchema = z
  .object({
    itemId: z.string().meta({ description: 'The ID of the example item.' }).exactOptional(),
    lineNumber: z
      .string()
      .meta({ description: 'Line number in the data feed where the example is found.' })
      .exactOptional(),
    value: z.string().meta({ description: 'The problematic value.' }).exactOptional(),
  })
  .meta({ description: 'An example occurrence for a particular error.' })

export type DatafeedStatusExample = z.infer<typeof DatafeedStatusExampleSchema>

export const DatafeedStatusErrorSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The code of the error, for example, "validation/invalid_value".' })
      .exactOptional(),
    count: z
      .string()
      .meta({ description: 'The number of occurrences of the error in the feed.' })
      .exactOptional(),
    examples: z
      .array(DatafeedStatusExampleSchema)
      .meta({ description: 'A list of example occurrences of the error, grouped by product.' })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'The error message, for example, "Invalid price".' })
      .exactOptional(),
  })
  .meta({ description: 'An error occurring in the feed, like "invalid price".' })

export type DatafeedStatusError = z.infer<typeof DatafeedStatusErrorSchema>

export const DatafeedStatusSchema = z
  .object({
    country: z
      .string()
      .meta({
        description:
          'The country for which the status is reported, represented as a CLDR territory code.',
      })
      .exactOptional(),
    datafeedId: z
      .string()
      .meta({ description: 'The ID of the feed for which the status is reported.' })
      .exactOptional(),
    errors: z
      .array(DatafeedStatusErrorSchema)
      .meta({ description: 'The list of errors occurring in the feed.' })
      .exactOptional(),
    feedLabel: z
      .string()
      .meta({ description: 'The feed label status is reported for.' })
      .exactOptional(),
    itemsTotal: z
      .string()
      .meta({ description: 'The number of items in the feed that were processed.' })
      .exactOptional(),
    itemsValid: z
      .string()
      .meta({ description: 'The number of items in the feed that were valid.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedStatus`"',
      })
      .exactOptional(),
    language: z
      .string()
      .meta({ description: 'The two-letter ISO 639-1 language for which the status is reported.' })
      .exactOptional(),
    lastUploadDate: z
      .string()
      .meta({ description: 'The last date at which the feed was uploaded.' })
      .exactOptional(),
    processingStatus: z
      .string()
      .meta({
        description:
          'The processing status of the feed. Acceptable values are: - "`"`failure`": The feed could not be processed or all items had errors.`" - "`in progress`": The feed is being processed. - "`none`": The feed has not yet been processed. For example, a feed that has never been uploaded will have this processing status. - "`success`": The feed was processed successfully, though some items might have had errors. ',
      })
      .exactOptional(),
    warnings: z
      .array(DatafeedStatusErrorSchema)
      .meta({ description: 'The list of errors occurring in the feed.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The status of a datafeed, that is, the result of the last retrieval of the datafeed computed asynchronously when the feed processing is finished.',
  })

export type DatafeedStatus = z.infer<typeof DatafeedStatusSchema>

export const DatafeedsCustomBatchRequestEntrySchema = z
  .object({
    batchId: z
      .uint32()
      .meta({ description: 'An entry ID, unique within the batch request.' })
      .exactOptional(),
    datafeed: DatafeedSchema.meta({ description: 'The data feed to insert.' }).exactOptional(),
    datafeedId: z
      .string()
      .meta({ description: 'The ID of the data feed to get, delete or fetch.' })
      .exactOptional(),
    merchantId: z.string().meta({ description: 'The ID of the managing account.' }).exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'The method of the batch entry. Acceptable values are: - "`delete`" - "`fetchNow`" - "`get`" - "`insert`" - "`update`" ',
      })
      .exactOptional(),
  })
  .meta({ description: 'A batch entry encoding a single non-batch datafeeds request.' })

export type DatafeedsCustomBatchRequestEntry = z.infer<
  typeof DatafeedsCustomBatchRequestEntrySchema
>

export const DatafeedsCustomBatchRequestSchema = z.object({
  entries: z
    .array(DatafeedsCustomBatchRequestEntrySchema)
    .meta({ description: 'The request entries to be processed in the batch.' })
    .exactOptional(),
})

export type DatafeedsCustomBatchRequest = z.infer<typeof DatafeedsCustomBatchRequestSchema>

export const DatafeedsCustomBatchResponseEntrySchema = z
  .object({
    batchId: z
      .uint32()
      .meta({ description: 'The ID of the request entry this entry responds to.' })
      .exactOptional(),
    datafeed: DatafeedSchema.meta({
      description: 'The requested data feed. Defined if and only if the request was successful.',
    }).exactOptional(),
    errors: ErrorsSchema.meta({
      description:
        'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
    }).exactOptional(),
  })
  .meta({ description: 'A batch entry encoding a single non-batch datafeeds response.' })

export type DatafeedsCustomBatchResponseEntry = z.infer<
  typeof DatafeedsCustomBatchResponseEntrySchema
>

export const DatafeedsCustomBatchResponseSchema = z.object({
  entries: z
    .array(DatafeedsCustomBatchResponseEntrySchema)
    .meta({ description: 'The result of the execution of the batch requests.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedsCustomBatchResponse`".',
    })
    .exactOptional(),
})

export type DatafeedsCustomBatchResponse = z.infer<typeof DatafeedsCustomBatchResponseSchema>

export const DatafeedsFetchNowResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedsFetchNowResponse`".',
    })
    .exactOptional(),
})

export type DatafeedsFetchNowResponse = z.infer<typeof DatafeedsFetchNowResponseSchema>

export const DatafeedsListResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedsListResponse`".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of datafeeds.' })
    .exactOptional(),
  resources: z.array(DatafeedSchema).exactOptional(),
})

export type DatafeedsListResponse = z.infer<typeof DatafeedsListResponseSchema>

export const DatafeedstatusesCustomBatchRequestEntrySchema = z
  .object({
    batchId: z
      .uint32()
      .meta({ description: 'An entry ID, unique within the batch request.' })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description:
          'Deprecated. Use `feedLabel` instead. The country to get the datafeed status for. If this parameter is provided, then `language` must also be provided. Note that for multi-target datafeeds this parameter is required.',
      })
      .exactOptional(),
    datafeedId: z.string().meta({ description: 'The ID of the data feed to get.' }).exactOptional(),
    feedLabel: z
      .string()
      .meta({
        description:
          'The feed label to get the datafeed status for. If this parameter is provided, then `language` must also be provided. Note that for multi-target datafeeds this parameter is required.',
      })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'The language to get the datafeed status for. If this parameter is provided then `country` must also be provided. Note that for multi-target datafeeds this parameter is required.',
      })
      .exactOptional(),
    merchantId: z.string().meta({ description: 'The ID of the managing account.' }).exactOptional(),
    method: z
      .string()
      .meta({ description: 'The method of the batch entry. Acceptable values are: - "`get`" ' })
      .exactOptional(),
  })
  .meta({ description: 'A batch entry encoding a single non-batch datafeedstatuses request.' })

export type DatafeedstatusesCustomBatchRequestEntry = z.infer<
  typeof DatafeedstatusesCustomBatchRequestEntrySchema
>

export const DatafeedstatusesCustomBatchRequestSchema = z.object({
  entries: z
    .array(DatafeedstatusesCustomBatchRequestEntrySchema)
    .meta({ description: 'The request entries to be processed in the batch.' })
    .exactOptional(),
})

export type DatafeedstatusesCustomBatchRequest = z.infer<
  typeof DatafeedstatusesCustomBatchRequestSchema
>

export const DatafeedstatusesCustomBatchResponseEntrySchema = z
  .object({
    batchId: z
      .uint32()
      .meta({ description: 'The ID of the request entry this entry responds to.' })
      .exactOptional(),
    datafeedStatus: DatafeedStatusSchema.meta({
      description:
        'The requested data feed status. Defined if and only if the request was successful.',
    }).exactOptional(),
    errors: ErrorsSchema.meta({
      description:
        'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
    }).exactOptional(),
  })
  .meta({ description: 'A batch entry encoding a single non-batch datafeedstatuses response.' })

export type DatafeedstatusesCustomBatchResponseEntry = z.infer<
  typeof DatafeedstatusesCustomBatchResponseEntrySchema
>

export const DatafeedstatusesCustomBatchResponseSchema = z.object({
  entries: z
    .array(DatafeedstatusesCustomBatchResponseEntrySchema)
    .meta({ description: 'The result of the execution of the batch requests.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedstatusesCustomBatchResponse`".',
    })
    .exactOptional(),
})

export type DatafeedstatusesCustomBatchResponse = z.infer<
  typeof DatafeedstatusesCustomBatchResponseSchema
>

export const DatafeedstatusesListResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedstatusesListResponse`".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of datafeed statuses.' })
    .exactOptional(),
  resources: z.array(DatafeedStatusSchema).exactOptional(),
})

export type DatafeedstatusesListResponse = z.infer<typeof DatafeedstatusesListResponseSchema>

export const TimeZoneSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'IANA Time Zone Database time zone, e.g. "America/New_York".' })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  })

export type TimeZone = z.infer<typeof TimeZoneSchema>

export const DateTimeSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
      })
      .exactOptional(),
    hours: z
      .int32()
      .meta({
        description:
          'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      })
      .exactOptional(),
    minutes: z
      .int32()
      .meta({
        description: 'Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.',
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
      })
      .exactOptional(),
    nanos: z
      .int32()
      .meta({
        description:
          'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
      })
      .exactOptional(),
    seconds: z
      .int32()
      .meta({
        description:
          'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
      })
      .exactOptional(),
    timeZone: TimeZoneSchema.meta({ description: 'Time zone.' }).exactOptional(),
    utcOffset: z
      .string()
      .meta({
        description:
          'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
  })

export type DateTime = z.infer<typeof DateTimeSchema>

export const DeliveryAreaPostalCodeRangeSchema = z
  .object({
    firstPostalCode: z
      .string()
      .meta({
        description:
          'Required. A postal code or a pattern of the form prefix* denoting the inclusive lower bound of the range defining the area. Examples values: `"94108"`, `"9410*"`, `"9*"`.',
      })
      .exactOptional(),
    lastPostalCode: z
      .string()
      .meta({
        description:
          'A postal code or a pattern of the form prefix* denoting the inclusive upper bound of the range defining the area (for example [070* - 078*] results in the range [07000 - 07899]). It must have the same length as `firstPostalCode`: if `firstPostalCode` is a postal code then `lastPostalCode` must be a postal code too; if firstPostalCode is a pattern then `lastPostalCode` must be a pattern with the same prefix length. Ignored if not set, then the area is defined as being all the postal codes matching `firstPostalCode`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A range of postal codes that defines the delivery area. Only set `firstPostalCode` when specifying a single postal code.',
  })

export type DeliveryAreaPostalCodeRange = z.infer<typeof DeliveryAreaPostalCodeRangeSchema>

export const DeliveryAreaSchema = z
  .object({
    countryCode: z
      .string()
      .meta({
        description:
          'Required. The country that the product can be delivered to. Submit a [unicode CLDR region](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) such as `US` or `CH`.',
      })
      .exactOptional(),
    postalCodeRange: DeliveryAreaPostalCodeRangeSchema.meta({
      description:
        'A postal code, postal code range or postal code prefix that defines this area. Limited to US and AUS.',
    }).exactOptional(),
    regionCode: z
      .string()
      .meta({
        description:
          'A state, territory, or prefecture. This is supported for the United States, Australia, and Japan. Provide a subdivision code from the ISO 3166-2 code tables ([US](https://en.wikipedia.org/wiki/ISO_3166-2:US), [AU](https://en.wikipedia.org/wiki/ISO_3166-2:AU), or [JP](https://en.wikipedia.org/wiki/ISO_3166-2:JP)) without country prefix (for example, `"NY"`, `"NSW"`, `"03"`).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A delivery area for the product. Only one of `countryCode` or `postalCodeRange` must be set.',
  })

export type DeliveryArea = z.infer<typeof DeliveryAreaSchema>

export const HolidayCutoffSchema = z.object({
  deadlineDate: z
    .string()
    .meta({
      description:
        'Date of the order deadline, in ISO 8601 format. For example, "2016-11-29" for 29th November 2016. Required.',
    })
    .exactOptional(),
  deadlineHour: z
    .uint32()
    .meta({
      description:
        'Hour of the day on the deadline date until which the order has to be placed to qualify for the delivery guarantee. Possible values are: 0 (midnight), 1, ..., 12 (noon), 13, ..., 23. Required.',
    })
    .exactOptional(),
  deadlineTimezone: z
    .string()
    .meta({
      description:
        'Timezone identifier for the deadline hour (for example, "Europe/Zurich"). List of identifiers. Required.',
    })
    .exactOptional(),
  holidayId: z
    .string()
    .meta({ description: 'Unique identifier for the holiday. Required.' })
    .exactOptional(),
  visibleFromDate: z
    .string()
    .meta({
      description:
        'Date on which the deadline will become visible to consumers in ISO 8601 format. For example, "2016-10-31" for 31st October 2016. Required.',
    })
    .exactOptional(),
})

export type HolidayCutoff = z.infer<typeof HolidayCutoffSchema>

export const TransitTableTransitTimeRowTransitTimeValueSchema = z.object({
  maxTransitTimeInDays: z
    .uint32()
    .meta({ description: 'Must be greater than or equal to `minTransitTimeInDays`.' })
    .exactOptional(),
  minTransitTimeInDays: z
    .uint32()
    .meta({
      description:
        'Transit time range (min-max) in business days. 0 means same day delivery, 1 means next day delivery.',
    })
    .exactOptional(),
})

export type TransitTableTransitTimeRowTransitTimeValue = z.infer<
  typeof TransitTableTransitTimeRowTransitTimeValueSchema
>

export const TransitTableTransitTimeRowSchema = z.object({
  values: z.array(TransitTableTransitTimeRowTransitTimeValueSchema).exactOptional(),
})

export type TransitTableTransitTimeRow = z.infer<typeof TransitTableTransitTimeRowSchema>

export const TransitTableSchema = z.object({
  postalCodeGroupNames: z
    .array(z.string())
    .meta({
      description:
        'A list of postal group names. The last value can be `"all other locations"`. Example: `["zone 1", "zone 2", "all other locations"]`. The referred postal code groups must match the delivery country of the service.',
    })
    .exactOptional(),
  rows: z.array(TransitTableTransitTimeRowSchema).exactOptional(),
  transitTimeLabels: z
    .array(z.string())
    .meta({
      description:
        'A list of transit time labels. The last value can be `"all other labels"`. Example: `["food", "electronics", "all other labels"]`.',
    })
    .exactOptional(),
})

export type TransitTable = z.infer<typeof TransitTableSchema>

export const WarehouseBasedDeliveryTimeSchema = z.object({
  carrier: z
    .string()
    .meta({
      description:
        'Required. Carrier, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved through the `listSupportedCarriers` method.',
    })
    .exactOptional(),
  carrierService: z
    .string()
    .meta({
      description:
        'Required. Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved through the `listSupportedCarriers` method. The name of the service must be in the eddSupportedServices list.',
    })
    .exactOptional(),
  originAdministrativeArea: z
    .string()
    .meta({ description: "Shipping origin's state." })
    .exactOptional(),
  originCity: z.string().meta({ description: "Shipping origin's city." }).exactOptional(),
  originCountry: z
    .string()
    .meta({
      description:
        "Shipping origin's country represented as a [CLDR territory code](https://github.com/unicode-org/cldr/blob/latest/common/main/en.xml).",
    })
    .exactOptional(),
  originPostalCode: z.string().meta({ description: 'Shipping origin.' }).exactOptional(),
  originStreetAddress: z
    .string()
    .meta({ description: "Shipping origin's street address." })
    .exactOptional(),
  warehouseName: z
    .string()
    .meta({
      description:
        'The name of the warehouse. Warehouse name need to be matched with name. If warehouseName is set, the below fields will be ignored. The warehouse info will be read from warehouse.',
    })
    .exactOptional(),
})

export type WarehouseBasedDeliveryTime = z.infer<typeof WarehouseBasedDeliveryTimeSchema>

export const DeliveryTimeSchema = z.object({
  cutoffTime: CutoffTimeSchema.meta({
    description:
      'Business days cutoff time definition. If not configured the cutoff time will be defaulted to 8AM PST.',
  }).exactOptional(),
  handlingBusinessDayConfig: BusinessDayConfigSchema.meta({
    description:
      'The business days during which orders can be handled. If not provided, Monday to Friday business days will be assumed.',
  }).exactOptional(),
  holidayCutoffs: z
    .array(HolidayCutoffSchema)
    .meta({
      description:
        'Holiday cutoff definitions. If configured, they specify order cutoff times for holiday-specific shipping.',
    })
    .exactOptional(),
  maxHandlingTimeInDays: z
    .uint32()
    .meta({
      description:
        'Maximum number of business days spent before an order is shipped. 0 means same day shipped, 1 means next day shipped. Must be greater than or equal to `minHandlingTimeInDays`.',
    })
    .exactOptional(),
  maxTransitTimeInDays: z
    .uint32()
    .meta({
      description:
        'Maximum number of business days that are spent in transit. 0 means same day delivery, 1 means next day delivery. Must be greater than or equal to `minTransitTimeInDays`.',
    })
    .exactOptional(),
  minHandlingTimeInDays: z
    .uint32()
    .meta({
      description:
        'Minimum number of business days spent before an order is shipped. 0 means same day shipped, 1 means next day shipped.',
    })
    .exactOptional(),
  minTransitTimeInDays: z
    .uint32()
    .meta({
      description:
        'Minimum number of business days that are spent in transit. 0 means same day delivery, 1 means next day delivery. Either `{min,max}TransitTimeInDays` or `transitTimeTable` must be set, but not both.',
    })
    .exactOptional(),
  transitBusinessDayConfig: BusinessDayConfigSchema.meta({
    description:
      'The business days during which orders can be in-transit. If not provided, Monday to Friday business days will be assumed.',
  }).exactOptional(),
  transitTimeTable: TransitTableSchema.meta({
    description:
      'Transit time table, number of business days spent in transit based on row and column dimensions. Either `{min,max}TransitTimeInDays` or `transitTimeTable` can be set, but not both.',
  }).exactOptional(),
  warehouseBasedDeliveryTimes: z
    .array(WarehouseBasedDeliveryTimeSchema)
    .meta({
      description:
        'Indicates that the delivery time should be calculated per warehouse (shipping origin location) based on the settings of the selected carrier. When set, no other transit time related field in DeliveryTime should be set.',
    })
    .exactOptional(),
})

export type DeliveryTime = z.infer<typeof DeliveryTimeSchema>

export const FreeListingsProgramStatusReviewIneligibilityReasonDetailsSchema = z
  .object({
    cooldownTime: z
      .string()
      .meta({
        description:
          'This timestamp represents end of cooldown period for review ineligbility reason `IN_COOLDOWN_PERIOD`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional details for review ineligibility reasons.' })

export type FreeListingsProgramStatusReviewIneligibilityReasonDetails = z.infer<
  typeof FreeListingsProgramStatusReviewIneligibilityReasonDetailsSchema
>

export const FreeListingsProgramStatusRegionStatusSchema = z
  .object({
    disapprovalDate: z
      .string()
      .meta({
        description:
          'Date by which eligibilityStatus will go from `WARNING` to `DISAPPROVED`. Only visible when your eligibilityStatus is WARNING. In [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DD`.',
      })
      .exactOptional(),
    eligibilityStatus: z
      .enum([
        'STATE_UNSPECIFIED',
        'APPROVED',
        'DISAPPROVED',
        'WARNING',
        'UNDER_REVIEW',
        'PENDING_REVIEW',
        'ONBOARDING',
      ])
      .meta({ description: 'Eligibility status of the standard free listing program.' })
      .exactOptional(),
    onboardingIssues: z
      .array(z.string())
      .meta({ description: 'Issues that must be fixed to be eligible for review.' })
      .exactOptional(),
    regionCodes: z
      .array(z.string())
      .meta({
        description:
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) codes for all the regions with the same `eligibilityStatus` and `reviewEligibility`.',
      })
      .exactOptional(),
    reviewEligibilityStatus: z
      .enum(['REVIEW_ELIGIBILITY_UNSPECIFIED', 'ELIGIBLE', 'INELIGIBLE'])
      .meta({
        description:
          'If a program is eligible for review in a specific region. Only visible if `eligibilityStatus` is `DISAPPROVED`.',
      })
      .exactOptional(),
    reviewIneligibilityReason: z
      .enum([
        'REVIEW_INELIGIBILITY_REASON_UNSPECIFIED',
        'ONBOARDING_ISSUES',
        'NOT_ENOUGH_OFFERS',
        'IN_COOLDOWN_PERIOD',
        'ALREADY_UNDER_REVIEW',
        'NO_REVIEW_REQUIRED',
        'WILL_BE_REVIEWED_AUTOMATICALLY',
        'IS_RETIRED',
        'ALREADY_REVIEWED',
      ])
      .meta({ description: 'Review ineligibility reason if account is not eligible for review.' })
      .exactOptional(),
    reviewIneligibilityReasonDescription: z
      .string()
      .meta({
        description:
          'Reason a program in a specific region isn’t eligible for review. Only visible if `reviewEligibilityStatus` is `INELIGIBLE`.',
      })
      .exactOptional(),
    reviewIneligibilityReasonDetails:
      FreeListingsProgramStatusReviewIneligibilityReasonDetailsSchema.meta({
        description:
          'Additional information for ineligibility. If `reviewIneligibilityReason` is `IN_COOLDOWN_PERIOD`, a timestamp for the end of the cooldown period is provided.',
      }).exactOptional(),
    reviewIssues: z
      .array(z.string())
      .meta({
        description:
          'Issues evaluated in the review process. Fix all issues before requesting a review.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Status of program and region.' })

export type FreeListingsProgramStatusRegionStatus = z.infer<
  typeof FreeListingsProgramStatusRegionStatusSchema
>

export const FreeListingsProgramStatusSchema = z
  .object({
    globalState: z
      .enum(['PROGRAM_STATE_UNSPECIFIED', 'NOT_ENABLED', 'NO_OFFERS_UPLOADED', 'ENABLED'])
      .meta({
        description: 'State of the program. `ENABLED` if there are offers for at least one region.',
      })
      .exactOptional(),
    regionStatuses: z
      .array(FreeListingsProgramStatusRegionStatusSchema)
      .meta({
        description:
          'Status of the program in each region. Regions with the same status and review eligibility are grouped together in `regionCodes`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for GetFreeListingsProgramStatus.' })

export type FreeListingsProgramStatus = z.infer<typeof FreeListingsProgramStatusSchema>

export const RecommendationCallToActionSchema = z
  .object({
    intent: z
      .string()
      .meta({
        description:
          'Output only. Intent of the action. This value describes the intent (for example, `OPEN_CREATE_EMAIL_CAMPAIGN_FLOW`) and can vary from recommendation to recommendation. This value can change over time for the same recommendation. Currently available intent values: - OPEN_CREATE_EMAIL_CAMPAIGN_FLOW: Opens a user journey where they can create a marketing email campaign. (No default URL) - OPEN_CREATE_COLLECTION_TAB: Opens a user journey where they can [create a collection](https://support.google.com/merchants/answer/9703228) for their Merchant account. (No default URL)',
        readOnly: true,
      })
      .exactOptional(),
    localizedText: z
      .string()
      .meta({ description: 'Output only. Localized text of the CTA. Optional.', readOnly: true })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'Optional. URL of the CTA. This field will only be set for some recommendations where there is a suggested landing URL. Otherwise it will be set to an empty string. We recommend developers to use their own custom landing page according to the description of the intent field above when this uri field is empty.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Call to action (CTA) that explains how a merchant can implement this recommendation',
  })

export type RecommendationCallToAction = z.infer<typeof RecommendationCallToActionSchema>

export const RecommendationDescriptionSchema = z
  .object({
    text: z
      .string()
      .meta({ description: 'Output only. Text of the description.', readOnly: true })
      .exactOptional(),
    type: z
      .enum(['DESCRIPTION_TYPE_UNSPECIFIED', 'SHORT', 'LONG'])
      .meta({ description: 'Output only. Type of the description.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Google-provided description for the recommendation.' })

export type RecommendationDescription = z.infer<typeof RecommendationDescriptionSchema>

export const RecommendationCreativeSchema = z
  .object({
    type: z
      .enum(['CREATIVE_TYPE_UNSPECIFIED', 'VIDEO', 'PHOTO'])
      .meta({ description: 'Type of the creative.' })
      .exactOptional(),
    uri: z.string().meta({ description: 'URL of the creative.' }).exactOptional(),
  })
  .meta({
    description:
      'Creative is a multimedia attachment to recommendation that can be used on the frontend.',
  })

export type RecommendationCreative = z.infer<typeof RecommendationCreativeSchema>

export const RecommendationSchema = z
  .object({
    additionalCallToAction: z
      .array(RecommendationCallToActionSchema)
      .meta({ description: 'Output only. CTAs of this recommendation. Repeated.', readOnly: true })
      .exactOptional(),
    additionalDescriptions: z
      .array(RecommendationDescriptionSchema)
      .meta({
        description:
          'Output only. List of additional localized descriptions for a recommendation. Localication uses the `languageCode` field in `GenerateRecommendations` requests. Not all description types are guaranteed to be present and we recommend to rely on default description.',
        readOnly: true,
      })
      .exactOptional(),
    creative: z
      .array(RecommendationCreativeSchema)
      .meta({
        description: 'Output only. Any creatives attached to the recommendation. Repeated.',
        readOnly: true,
      })
      .exactOptional(),
    defaultCallToAction: RecommendationCallToActionSchema.meta({
      description: 'Optional. Default CTA of the recommendation.',
    }).exactOptional(),
    defaultDescription: z
      .string()
      .meta({
        description:
          'Optional. Localized recommendation description. The localization the {@link `GenerateRecommendationsRequest.language_code`} field in {@link `GenerateRecommendationsRequest`} requests.',
      })
      .exactOptional(),
    numericalImpact: z
      .int32()
      .meta({
        description:
          "Optional. A numerical score of the impact from the recommendation's description. For example, a recommendation might suggest an upward trend in sales for a certain product. Higher number means larger impact.",
      })
      .exactOptional(),
    paid: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates whether a user needs to pay when they complete the user journey suggested by the recommendation.',
      })
      .exactOptional(),
    recommendationName: z
      .string()
      .meta({
        description:
          'Optional. Localized recommendation name. The localization uses the {@link `GenerateRecommendationsRequest.language_code`} field in {@link `GenerateRecommendationsRequest`} requests.',
      })
      .exactOptional(),
    subType: z
      .string()
      .meta({
        description:
          'Optional. Subtype of the recommendations. Only applicable when multiple recommendations can be generated per type, and is used as an identifier of recommendation under the same recommendation type.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Optional. Localized Recommendation Title. Localization uses the {@link `GenerateRecommendationsRequest.language_code`} field in {@link `GenerateRecommendationsRequest`} requests.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Output only. Type of the recommendation. List of currently available recommendation types: - OPPORTUNITY_CREATE_NEW_COLLECTION - OPPORTUNITY_CREATE_EMAIL_CAMPAIGN',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Recommendations are suggested ways to improve your merchant account's performance. For example, to engage with a feature, or start using a new Google product.",
  })

export type Recommendation = z.infer<typeof RecommendationSchema>

export const GenerateRecommendationsResponseSchema = z
  .object({
    recommendations: z
      .array(RecommendationSchema)
      .meta({ description: 'Recommendations generated for a request.' })
      .exactOptional(),
    responseToken: z
      .string()
      .meta({
        description:
          "Output only. Response token is a string created for each `GenerateRecommendationsResponse`. This token doesn't expire, and is globally unique. This token must be used when reporting interactions for recommendations.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Response containing generated recommendations.' })

export type GenerateRecommendationsResponse = z.infer<typeof GenerateRecommendationsResponseSchema>

export const GmbAccountsGmbAccountSchema = z.object({
  email: z
    .string()
    .meta({ description: 'The email which identifies the Business Profile.' })
    .exactOptional(),
  listingCount: z
    .string()
    .meta({ description: 'Number of listings under this account.' })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the Business Profile.' }).exactOptional(),
  type: z
    .string()
    .meta({ description: 'The type of the Business Profile (User or Business).' })
    .exactOptional(),
})

export type GmbAccountsGmbAccount = z.infer<typeof GmbAccountsGmbAccountSchema>

export const GmbAccountsSchema = z.object({
  accountId: z
    .string()
    .meta({ description: 'The ID of the Merchant Center account.' })
    .exactOptional(),
  gmbAccounts: z
    .array(GmbAccountsGmbAccountSchema)
    .meta({ description: 'A list of Business Profiles which are available to the merchant.' })
    .exactOptional(),
})

export type GmbAccounts = z.infer<typeof GmbAccountsSchema>

export const LocationIdSetSchema = z.object({
  locationIds: z
    .array(z.string())
    .meta({
      description:
        'A non-empty list of location IDs. They must all be of the same location type (for example, state).',
    })
    .exactOptional(),
})

export type LocationIdSet = z.infer<typeof LocationIdSetSchema>

export const WeightSchema = z.object({
  unit: z
    .string()
    .meta({ description: 'Required. The weight unit. Acceptable values are: - "`kg`" - "`lb`" ' })
    .exactOptional(),
  value: z
    .string()
    .meta({
      description:
        'Required. The weight represented as a number. The weight can have a maximum precision of four decimal places.',
    })
    .exactOptional(),
})

export type Weight = z.infer<typeof WeightSchema>

export const HeadersSchema = z
  .object({
    locations: z
      .array(LocationIdSetSchema)
      .meta({
        description:
          'A list of location ID sets. Must be non-empty. Can only be set if all other fields are not set.',
      })
      .exactOptional(),
    numberOfItems: z
      .array(z.string())
      .meta({
        description:
          'A list of inclusive number of items upper bounds. The last value can be `"infinity"`. For example `["10", "50", "infinity"]` represents the headers "<= 10 items", "<= 50 items", and "> 50 items". Must be non-empty. Can only be set if all other fields are not set.',
      })
      .exactOptional(),
    postalCodeGroupNames: z
      .array(z.string())
      .meta({
        description:
          'A list of postal group names. The last value can be `"all other locations"`. Example: `["zone 1", "zone 2", "all other locations"]`. The referred postal code groups must match the delivery country of the service. Must be non-empty. Can only be set if all other fields are not set.',
      })
      .exactOptional(),
    prices: z
      .array(PriceSchema)
      .meta({
        description:
          'A list of inclusive order price upper bounds. The last price\'s value can be `"infinity"`. For example `[{"value": "10", "currency": "USD"}, {"value": "500", "currency": "USD"}, {"value": "infinity", "currency": "USD"}]` represents the headers "<= $10", "<= $500", and "> $500". All prices within a service must have the same currency. Must be non-empty. Can only be set if all other fields are not set.',
      })
      .exactOptional(),
    weights: z
      .array(WeightSchema)
      .meta({
        description:
          'A list of inclusive order weight upper bounds. The last weight\'s value can be `"infinity"`. For example `[{"value": "10", "unit": "kg"}, {"value": "50", "unit": "kg"}, {"value": "infinity", "unit": "kg"}]` represents the headers "<= 10kg", "<= 50kg", and "> 50kg". All weights within a service must have the same unit. Must be non-empty. Can only be set if all other fields are not set.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A non-empty list of row or column headers for a table. Exactly one of `prices`, `weights`, `numItems`, `postalCodeGroupNames`, or `location` must be set.',
  })

export type Headers = z.infer<typeof HeadersSchema>

export const HolidaysHolidaySchema = z.object({
  countryCode: z
    .string()
    .meta({
      description:
        'The CLDR territory code of the country in which the holiday is available. For example, "US", "DE", "GB". A holiday cutoff can only be configured in a shipping settings service with matching delivery country. Always present.',
    })
    .exactOptional(),
  date: z
    .string()
    .meta({
      description:
        'Date of the holiday, in ISO 8601 format. For example, "2016-12-25" for Christmas 2016. Always present.',
    })
    .exactOptional(),
  deliveryGuaranteeDate: z
    .string()
    .meta({
      description:
        'Date on which the order has to arrive at the customer\'s, in ISO 8601 format. For example, "2016-12-24" for 24th December 2016. Always present.',
    })
    .exactOptional(),
  deliveryGuaranteeHour: z
    .string()
    .meta({
      description:
        "Hour of the day in the delivery location's timezone on the guaranteed delivery date by which the order has to arrive at the customer's. Possible values are: 0 (midnight), 1, ..., 12 (noon), 13, ..., 23. Always present.",
    })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'Unique identifier for the holiday to be used when configuring holiday cutoffs. Always present.',
    })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'The holiday type. Always present. Acceptable values are: - "`Christmas`" - "`Easter`" - "`Father\'s Day`" - "`Halloween`" - "`Independence Day (USA)`" - "`Mother\'s Day`" - "`Thanksgiving`" - "`Valentine\'s Day`" ',
    })
    .exactOptional(),
})

export type HolidaysHoliday = z.infer<typeof HolidaysHolidaySchema>

export const InapplicabilityDetailsSchema = z
  .object({
    inapplicableCount: z
      .string()
      .meta({ description: 'Count of this inapplicable reason code.' })
      .exactOptional(),
    inapplicableReason: z
      .enum([
        'INAPPLICABLE_REASON_UNSPECIFIED',
        'CANNOT_BEAT_BUYBOX_WINNER',
        'ALREADY_WINNING_BUYBOX',
        'TRIUMPHED_OVER_BY_SAME_TYPE_RULE',
        'TRIUMPHED_OVER_BY_OTHER_RULE_ON_OFFER',
        'RESTRICTIONS_NOT_MET',
        'UNCATEGORIZED',
        'INVALID_AUTO_PRICE_MIN',
        'INVALID_FLOOR_CONFIG',
      ])
      .meta({ description: 'Reason code this rule was not applicable.' })
      .exactOptional(),
  })
  .meta({ description: 'Map of inapplicability details.' })

export type InapplicabilityDetails = z.infer<typeof InapplicabilityDetailsSchema>

export const InstallmentSchema = z.object({
  amount: PriceSchema.meta({
    description: 'The amount the buyer has to pay per month.',
  }).exactOptional(),
  months: z
    .string()
    .meta({ description: 'The number of installments the buyer has to pay.' })
    .exactOptional(),
})

export type Installment = z.infer<typeof InstallmentSchema>

export const InvoiceSummaryAdditionalChargeSummarySchema = z.object({
  totalAmount: AmountSchema.meta({
    description: '[required] Total additional charge for this type.',
  }).exactOptional(),
  type: z
    .string()
    .meta({
      description:
        '[required] Type of the additional charge. Acceptable values are: - "`shipping`" ',
    })
    .exactOptional(),
})

export type InvoiceSummaryAdditionalChargeSummary = z.infer<
  typeof InvoiceSummaryAdditionalChargeSummarySchema
>

export const InvoiceSummarySchema = z.object({
  additionalChargeSummaries: z
    .array(InvoiceSummaryAdditionalChargeSummarySchema)
    .meta({ description: 'Summary of the total amounts of the additional charges.' })
    .exactOptional(),
  productTotal: AmountSchema.meta({
    description: '[required] Total price for the product.',
  }).exactOptional(),
})

export type InvoiceSummary = z.infer<typeof InvoiceSummarySchema>

export const LabelIdsSchema = z
  .object({
    labelIds: z.array(z.string()).meta({ description: 'The list of label IDs.' }).exactOptional(),
  })
  .meta({ description: 'The IDs of labels that should be assigned to the CSS domain.' })

export type LabelIds = z.infer<typeof LabelIdsSchema>

export const LiaAboutPageSettingsSchema = z.object({
  status: z
    .string()
    .meta({
      description:
        'The status of the verification process for the About page. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
    })
    .exactOptional(),
  url: z.string().meta({ description: 'The URL for the About page.' }).exactOptional(),
})

export type LiaAboutPageSettings = z.infer<typeof LiaAboutPageSettingsSchema>

export const LiaInventorySettingsSchema = z.object({
  inventoryVerificationContactEmail: z
    .string()
    .meta({ description: 'The email of the contact for the inventory verification process.' })
    .exactOptional(),
  inventoryVerificationContactName: z
    .string()
    .meta({ description: 'The name of the contact for the inventory verification process.' })
    .exactOptional(),
  inventoryVerificationContactStatus: z
    .string()
    .meta({
      description:
        'The status of the verification contact. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
    })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description:
        'The status of the inventory verification process. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
    })
    .exactOptional(),
})

export type LiaInventorySettings = z.infer<typeof LiaInventorySettingsSchema>

export const LiaOnDisplayToOrderSettingsSchema = z.object({
  shippingCostPolicyUrl: z
    .string()
    .meta({ description: 'Shipping cost and policy URL.' })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description:
        'The status of the ?On display to order? feature. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
    })
    .exactOptional(),
})

export type LiaOnDisplayToOrderSettings = z.infer<typeof LiaOnDisplayToOrderSettingsSchema>

export const LiaPosDataProviderSchema = z.object({
  posDataProviderId: z
    .string()
    .meta({ description: 'The ID of the POS data provider.' })
    .exactOptional(),
  posExternalAccountId: z
    .string()
    .meta({
      description: 'The account ID by which this merchant is known to the POS data provider.',
    })
    .exactOptional(),
})

export type LiaPosDataProvider = z.infer<typeof LiaPosDataProviderSchema>

export const LiaCountrySettingsSchema = z.object({
  about: LiaAboutPageSettingsSchema.meta({
    description: 'The settings for the About page.',
  }).exactOptional(),
  country: z
    .string()
    .meta({ description: 'Required. CLDR country code (for example, "US").' })
    .exactOptional(),
  hostedLocalStorefrontActive: z
    .boolean()
    .meta({ description: 'The status of the "Merchant hosted local storefront" feature.' })
    .exactOptional(),
  inventory: LiaInventorySettingsSchema.meta({
    description: 'LIA inventory verification settings.',
  }).exactOptional(),
  onDisplayToOrder: LiaOnDisplayToOrderSettingsSchema.meta({
    description: 'LIA "On Display To Order" settings.',
  }).exactOptional(),
  posDataProvider: LiaPosDataProviderSchema.meta({
    description: 'The POS data provider linked with this country.',
  }).exactOptional(),
  storePickupActive: z
    .boolean()
    .meta({ description: 'The status of the "Store pickup" feature.' })
    .exactOptional(),
})

export type LiaCountrySettings = z.infer<typeof LiaCountrySettingsSchema>

export const LiaSettingsSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'The ID of the account to which these LIA settings belong. Ignored upon update, always present in get request responses.',
      })
      .exactOptional(),
    countrySettings: z
      .array(LiaCountrySettingsSchema)
      .meta({ description: 'The LIA settings for each country.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#liaSettings`"',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Local Inventory ads (LIA) settings. All methods except listposdataproviders require the admin role.',
  })

export type LiaSettings = z.infer<typeof LiaSettingsSchema>

export const LiasettingsCustomBatchRequestEntrySchema = z.object({
  accountId: z
    .string()
    .meta({ description: 'The ID of the account for which to get/update account LIA settings.' })
    .exactOptional(),
  batchId: z
    .uint32()
    .meta({ description: 'An entry ID, unique within the batch request.' })
    .exactOptional(),
  contactEmail: z
    .string()
    .meta({
      description:
        'Inventory validation contact email. Required only for SetInventoryValidationContact.',
    })
    .exactOptional(),
  contactName: z
    .string()
    .meta({
      description:
        'Inventory validation contact name. Required only for SetInventoryValidationContact.',
    })
    .exactOptional(),
  country: z
    .string()
    .meta({ description: 'The country code. Required only for RequestInventoryVerification.' })
    .exactOptional(),
  gmbEmail: z
    .string()
    .meta({ description: 'The Business Profile. Required only for RequestGmbAccess.' })
    .exactOptional(),
  liaSettings: LiaSettingsSchema.meta({
    description: 'The account Lia settings to update. Only defined if the method is `update`.',
  }).exactOptional(),
  merchantId: z.string().meta({ description: 'The ID of the managing account.' }).exactOptional(),
  method: z
    .string()
    .meta({
      description:
        'The method of the batch entry. Acceptable values are: - "`get`" - "`getAccessibleGmbAccounts`" - "`requestGmbAccess`" - "`requestInventoryVerification`" - "`setInventoryVerificationContact`" - "`update`" ',
    })
    .exactOptional(),
  posDataProviderId: z
    .string()
    .meta({ description: 'The ID of POS data provider. Required only for SetPosProvider.' })
    .exactOptional(),
  posExternalAccountId: z
    .string()
    .meta({ description: 'The account ID by which this merchant is known to the POS provider.' })
    .exactOptional(),
})

export type LiasettingsCustomBatchRequestEntry = z.infer<
  typeof LiasettingsCustomBatchRequestEntrySchema
>

export const LiasettingsCustomBatchRequestSchema = z.object({
  entries: z
    .array(LiasettingsCustomBatchRequestEntrySchema)
    .meta({ description: 'The request entries to be processed in the batch.' })
    .exactOptional(),
})

export type LiasettingsCustomBatchRequest = z.infer<typeof LiasettingsCustomBatchRequestSchema>

export const PosDataProvidersPosDataProviderSchema = z.object({
  displayName: z
    .string()
    .meta({ description: 'The display name of Pos data Provider.' })
    .exactOptional(),
  fullName: z
    .string()
    .meta({ description: 'The full name of this POS data Provider.' })
    .exactOptional(),
  providerId: z.string().meta({ description: 'The ID of the account.' }).exactOptional(),
})

export type PosDataProvidersPosDataProvider = z.infer<typeof PosDataProvidersPosDataProviderSchema>

export const PosDataProvidersSchema = z.object({
  country: z.string().meta({ description: 'Country code.' }).exactOptional(),
  posDataProviders: z
    .array(PosDataProvidersPosDataProviderSchema)
    .meta({ description: 'A list of POS data providers.' })
    .exactOptional(),
})

export type PosDataProviders = z.infer<typeof PosDataProvidersSchema>

export const LiasettingsCustomBatchResponseEntrySchema = z.object({
  batchId: z
    .uint32()
    .meta({ description: 'The ID of the request entry to which this entry responds.' })
    .exactOptional(),
  errors: ErrorsSchema.meta({
    description: 'A list of errors defined if, and only if, the request failed.',
  }).exactOptional(),
  gmbAccounts: GmbAccountsSchema.meta({
    description: 'The list of accessible Business Profiles.',
  }).exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsCustomBatchResponseEntry`"',
    })
    .exactOptional(),
  liaSettings: LiaSettingsSchema.meta({
    description: 'The retrieved or updated Lia settings.',
  }).exactOptional(),
  posDataProviders: z
    .array(PosDataProvidersSchema)
    .meta({ description: 'The list of POS data providers.' })
    .exactOptional(),
})

export type LiasettingsCustomBatchResponseEntry = z.infer<
  typeof LiasettingsCustomBatchResponseEntrySchema
>

export const LiasettingsCustomBatchResponseSchema = z.object({
  entries: z
    .array(LiasettingsCustomBatchResponseEntrySchema)
    .meta({ description: 'The result of the execution of the batch requests.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsCustomBatchResponse`".',
    })
    .exactOptional(),
})

export type LiasettingsCustomBatchResponse = z.infer<typeof LiasettingsCustomBatchResponseSchema>

export const LiasettingsGetAccessibleGmbAccountsResponseSchema = z.object({
  accountId: z
    .string()
    .meta({ description: 'The ID of the Merchant Center account.' })
    .exactOptional(),
  gmbAccounts: z
    .array(GmbAccountsGmbAccountSchema)
    .meta({ description: 'A list of Business Profiles which are available to the merchant.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsGetAccessibleGmbAccountsResponse`".',
    })
    .exactOptional(),
})

export type LiasettingsGetAccessibleGmbAccountsResponse = z.infer<
  typeof LiasettingsGetAccessibleGmbAccountsResponseSchema
>

export const LiasettingsListPosDataProvidersResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsListPosDataProvidersResponse`".',
    })
    .exactOptional(),
  posDataProviders: z
    .array(PosDataProvidersSchema)
    .meta({ description: 'The list of POS data providers for each eligible country' })
    .exactOptional(),
})

export type LiasettingsListPosDataProvidersResponse = z.infer<
  typeof LiasettingsListPosDataProvidersResponseSchema
>

export const LiasettingsListResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsListResponse`".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of LIA settings.' })
    .exactOptional(),
  resources: z.array(LiaSettingsSchema).exactOptional(),
})

export type LiasettingsListResponse = z.infer<typeof LiasettingsListResponseSchema>

export const LiasettingsRequestGmbAccessResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsRequestGmbAccessResponse`".',
    })
    .exactOptional(),
})

export type LiasettingsRequestGmbAccessResponse = z.infer<
  typeof LiasettingsRequestGmbAccessResponseSchema
>

export const LiasettingsRequestInventoryVerificationResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsRequestInventoryVerificationResponse`".',
    })
    .exactOptional(),
})

export type LiasettingsRequestInventoryVerificationResponse = z.infer<
  typeof LiasettingsRequestInventoryVerificationResponseSchema
>

export const LiasettingsSetInventoryVerificationContactResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsSetInventoryVerificationContactResponse`".',
    })
    .exactOptional(),
})

export type LiasettingsSetInventoryVerificationContactResponse = z.infer<
  typeof LiasettingsSetInventoryVerificationContactResponseSchema
>

export const LiasettingsSetPosDataProviderResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsSetPosDataProviderResponse`".',
    })
    .exactOptional(),
})

export type LiasettingsSetPosDataProviderResponse = z.infer<
  typeof LiasettingsSetPosDataProviderResponseSchema
>

export const ListAccountLabelsResponseSchema = z
  .object({
    accountLabels: z
      .array(AccountLabelSchema)
      .meta({ description: 'The labels from the specified account.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the `ListAccountLabels` method.' })

export type ListAccountLabelsResponse = z.infer<typeof ListAccountLabelsResponseSchema>

export const ListAccountReturnCarrierResponseSchema = z
  .object({
    accountReturnCarriers: z
      .array(AccountReturnCarrierSchema)
      .meta({ description: 'List of all available account return carriers for the merchant.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for listing account return carriers.' })

export type ListAccountReturnCarrierResponse = z.infer<
  typeof ListAccountReturnCarrierResponseSchema
>

export const ListCollectionStatusesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    resources: z
      .array(CollectionStatusSchema)
      .meta({ description: 'The collectionstatuses listed.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the ListCollectionStatuses method.' })

export type ListCollectionStatusesResponse = z.infer<typeof ListCollectionStatusesResponseSchema>

export const ListCollectionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    resources: z
      .array(CollectionSchema)
      .meta({ description: 'The collections listed.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the ListCollections method.' })

export type ListCollectionsResponse = z.infer<typeof ListCollectionsResponseSchema>

export const ListConversionSourcesResponseSchema = z
  .object({
    conversionSources: z
      .array(ConversionSourceSchema)
      .meta({ description: 'List of conversion sources.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Token to be used to fetch the next results page.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the ListConversionSources method.' })

export type ListConversionSourcesResponse = z.infer<typeof ListConversionSourcesResponseSchema>

export const ListCssesResponseSchema = z
  .object({
    csses: z
      .array(CssSchema)
      .meta({ description: 'The CSS domains affiliated with the specified CSS group.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for the `ListCsses` method' })

export type ListCssesResponse = z.infer<typeof ListCssesResponseSchema>

export const MethodQuotaSchema = z
  .object({
    method: z
      .string()
      .meta({
        description:
          'The method name, for example `products.list`. Method name does not contain version because quota can be shared between different API versions of the same method.',
      })
      .exactOptional(),
    quotaLimit: z
      .string()
      .meta({
        description:
          'The current quota limit per day, meaning the maximum number of calls for the method.',
      })
      .exactOptional(),
    quotaUsage: z
      .string()
      .meta({
        description:
          'The current quota usage, meaning the number of calls already made to the method.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The quota information per method in the Content API. Includes only methods with current usage greater than zero for your account.',
  })

export type MethodQuota = z.infer<typeof MethodQuotaSchema>

export const ListMethodQuotasResponseSchema = z
  .object({
    methodQuotas: z
      .array(MethodQuotaSchema)
      .meta({ description: 'The current quota usage and limits per each method.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the ListMethodQuotas method.' })

export type ListMethodQuotasResponse = z.infer<typeof ListMethodQuotasResponseSchema>

export const RegionGeoTargetAreaSchema = z
  .object({
    geotargetCriteriaIds: z
      .array(z.string())
      .meta({
        description:
          'Required. A non-empty list of [location IDs](https://developers.google.com/adwords/api/docs/appendix/geotargeting). They must all be of the same location type (e.g., state).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of geotargets that defines the region area.' })

export type RegionGeoTargetArea = z.infer<typeof RegionGeoTargetAreaSchema>

export const RegionPostalCodeAreaPostalCodeRangeSchema = z
  .object({
    begin: z
      .string()
      .meta({
        description:
          'Required. A postal code or a pattern of the form prefix* denoting the inclusive lower bound of the range defining the area. Examples values: "94108", "9410*", "9*".',
      })
      .exactOptional(),
    end: z
      .string()
      .meta({
        description:
          'Optional. A postal code or a pattern of the form prefix* denoting the inclusive upper bound of the range defining the area. It must have the same length as postalCodeRangeBegin: if postalCodeRangeBegin is a postal code then postalCodeRangeEnd must be a postal code too; if postalCodeRangeBegin is a pattern then postalCodeRangeEnd must be a pattern with the same prefix length. Optional: if not set, then the area is defined as being all the postal codes matching postalCodeRangeBegin.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A range of postal codes that defines the region area.' })

export type RegionPostalCodeAreaPostalCodeRange = z.infer<
  typeof RegionPostalCodeAreaPostalCodeRangeSchema
>

export const RegionPostalCodeAreaSchema = z
  .object({
    postalCodes: z
      .array(RegionPostalCodeAreaPostalCodeRangeSchema)
      .meta({ description: 'Required. A range of postal codes.' })
      .exactOptional(),
    regionCode: z
      .string()
      .meta({
        description:
          'Required. CLDR territory code or the country the postal code group applies to.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A list of postal codes that defines the region area. Note: All regions defined using postal codes are accessible via the account's `ShippingSettings.postalCodeGroups` resource.",
  })

export type RegionPostalCodeArea = z.infer<typeof RegionPostalCodeAreaSchema>

export const RegionSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The display name of the region.' })
      .exactOptional(),
    geotargetArea: RegionGeoTargetAreaSchema.meta({
      description: 'A list of geotargets that defines the region area.',
    }).exactOptional(),
    merchantId: z
      .string()
      .meta({
        description: 'Output only. Immutable. Merchant that owns the region.',
        readOnly: true,
      })
      .exactOptional(),
    postalCodeArea: RegionPostalCodeAreaSchema.meta({
      description: 'A list of postal codes that defines the region area.',
    }).exactOptional(),
    regionId: z
      .string()
      .meta({
        description: 'Output only. Immutable. The ID uniquely identifying each region.',
        readOnly: true,
      })
      .exactOptional(),
    regionalInventoryEligible: z
      .boolean()
      .meta({
        description:
          'Output only. Indicates if the region is eligible to use in the Regional Inventory configuration.',
        readOnly: true,
      })
      .exactOptional(),
    shippingEligible: z
      .boolean()
      .meta({
        description:
          'Output only. Indicates if the region is eligible to use in the Shipping Services configuration.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a geographic region that you can use as a target with both the `RegionalInventory` and `ShippingSettings` services. You can define regions as collections of either postal codes or, in some countries, using predefined geotargets.',
  })

export type Region = z.infer<typeof RegionSchema>

export const ListRegionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    regions: z
      .array(RegionSchema)
      .meta({ description: 'The regions from the specified merchant.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the `ListRegions` method.' })

export type ListRegionsResponse = z.infer<typeof ListRegionsResponseSchema>

export const RepricingProductReportBuyboxWinningProductStatsSchema = z
  .object({
    buyboxWinsCount: z
      .int32()
      .meta({
        description:
          'Number of times this product won the buybox with these rules during this time period.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Stats specific to buybox winning rules for product report.' })

export type RepricingProductReportBuyboxWinningProductStats = z.infer<
  typeof RepricingProductReportBuyboxWinningProductStatsSchema
>

export const PriceAmountSchema = z
  .object({
    currency: z.string().meta({ description: 'The currency of the price.' }).exactOptional(),
    value: z.string().meta({ description: 'The price represented as a number.' }).exactOptional(),
  })
  .meta({ description: 'The price represented as a number and currency.' })

export type PriceAmount = z.infer<typeof PriceAmountSchema>

export const RepricingProductReportSchema = z
  .object({
    applicationCount: z
      .string()
      .meta({
        description:
          'Total count of Repricer applications. This value captures how many times the rule of this type was applied to this product during this reporting period.',
      })
      .exactOptional(),
    buyboxWinningProductStats: RepricingProductReportBuyboxWinningProductStatsSchema.meta({
      description: 'Stats specific to buybox winning rules for product report (deprecated).',
    }).exactOptional(),
    date: DateSchema.meta({
      description:
        "Date of the stats in this report. The report starts and ends according to the merchant's timezone.",
    }).exactOptional(),
    highWatermark: PriceAmountSchema.meta({
      description: 'Maximum displayed price after repriced during this reporting period.',
    }).exactOptional(),
    inapplicabilityDetails: z
      .array(InapplicabilityDetailsSchema)
      .meta({
        description:
          'List of all reasons the rule did not apply to the product during the specified reporting period.',
      })
      .exactOptional(),
    lowWatermark: PriceAmountSchema.meta({
      description: 'Minimum displayed price after repriced during this reporting period.',
    }).exactOptional(),
    orderItemCount: z
      .int32()
      .meta({
        description:
          'Total unit count of impacted products ordered while the rule was active on the date of the report. This count includes all orders that were started while the rule was active, even if the rule was no longer active when the order was completed.',
      })
      .exactOptional(),
    ruleIds: z
      .array(z.string())
      .meta({ description: 'Ids of the Repricing rule for this report.' })
      .exactOptional(),
    totalGmv: PriceAmountSchema.meta({
      description:
        'Total GMV generated by impacted products while the rule was active on the date of the report. This value includes all orders that were started while the rule was active, even if the rule was no longer active when the order was completed.',
    }).exactOptional(),
    type: z
      .enum([
        'REPRICING_RULE_TYPE_UNSPECIFIED',
        'TYPE_STATS_BASED',
        'TYPE_COGS_BASED',
        'TYPE_SALES_VOLUME_BASED',
        'TYPE_COMPETITIVE_PRICE',
      ])
      .meta({ description: 'Type of the rule.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Resource that represents a daily Repricing product report. Each report contains stats for a single type of Repricing rule for a single product on a given day. If there are multiple rules of the same type for the product on that day, the report lists all the rules by rule ids, combines the stats, and paginates the results by date. To retrieve the stats of a particular rule, provide the rule_id in the request.',
  })

export type RepricingProductReport = z.infer<typeof RepricingProductReportSchema>

export const ListRepricingProductReportsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token for retrieving the next page. Its absence means there is no subsequent page.',
      })
      .exactOptional(),
    repricingProductReports: z
      .array(RepricingProductReportSchema)
      .meta({ description: 'Periodic reports for the given Repricing product.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the ListRepricingProductReports method.' })

export type ListRepricingProductReportsResponse = z.infer<
  typeof ListRepricingProductReportsResponseSchema
>

export const RepricingRuleReportBuyboxWinningRuleStatsSchema = z
  .object({
    buyboxWonProductCount: z
      .int32()
      .meta({
        description:
          'Number of unique products that won the buybox with this rule during this period of time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Stats specific to buybox winning rules for rule report.' })

export type RepricingRuleReportBuyboxWinningRuleStats = z.infer<
  typeof RepricingRuleReportBuyboxWinningRuleStatsSchema
>

export const RepricingRuleReportSchema = z
  .object({
    buyboxWinningRuleStats: RepricingRuleReportBuyboxWinningRuleStatsSchema.meta({
      description: 'Stats specific to buybox winning rules for rule report (deprecated).',
    }).exactOptional(),
    date: DateSchema.meta({
      description:
        "Date of the stats in this report. The report starts and ends according to the merchant's timezone.",
    }).exactOptional(),
    impactedProducts: z
      .array(z.string())
      .meta({
        description:
          'List of product ids that are impacted by this rule during this reporting period. Out of stock products and products not searched for by customers are examples of non-impacted products.',
      })
      .exactOptional(),
    inapplicabilityDetails: z
      .array(InapplicabilityDetailsSchema)
      .meta({
        description:
          'List of all reasons the rule did not apply to the inapplicable products during the specified reporting period.',
      })
      .exactOptional(),
    inapplicableProducts: z
      .array(z.string())
      .meta({
        description:
          'List of product ids that are inapplicable to this rule during this reporting period. To get the inapplicable reason for a specific product, see RepricingProductReport.',
      })
      .exactOptional(),
    orderItemCount: z
      .int32()
      .meta({
        description:
          'Total unit count of impacted products ordered while the rule was active on the date of the report. This count includes all orders that were started while the rule was active, even if the rule was no longer active when the order was completed.',
      })
      .exactOptional(),
    ruleId: z
      .string()
      .meta({ description: 'Id of the Repricing rule for this report.' })
      .exactOptional(),
    totalGmv: PriceAmountSchema.meta({
      description:
        'Total GMV generated by impacted products while the rule was active on the date of the report. This value includes all orders that were started while the rule was active, even if the rule was no longer active when the order was completed.',
    }).exactOptional(),
    type: z
      .enum([
        'REPRICING_RULE_TYPE_UNSPECIFIED',
        'TYPE_STATS_BASED',
        'TYPE_COGS_BASED',
        'TYPE_SALES_VOLUME_BASED',
        'TYPE_COMPETITIVE_PRICE',
      ])
      .meta({ description: 'Type of the rule.' })
      .exactOptional(),
  })
  .meta({ description: 'Resource that represents a daily Repricing rule report. Next ID: 11' })

export type RepricingRuleReport = z.infer<typeof RepricingRuleReportSchema>

export const ListRepricingRuleReportsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token for retrieving the next page. Its absence means there is no subsequent page.',
      })
      .exactOptional(),
    repricingRuleReports: z
      .array(RepricingRuleReportSchema)
      .meta({ description: 'Daily reports for the given Repricing rule.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the ListRepricingRuleReports method.' })

export type ListRepricingRuleReportsResponse = z.infer<
  typeof ListRepricingRuleReportsResponseSchema
>

export const RepricingRuleCostOfGoodsSaleRuleSchema = z
  .object({
    percentageDelta: z
      .int32()
      .meta({
        description:
          'The percent change against the COGS. Ex: 20 would mean to set the adjusted price 1.2X of the COGS data.',
      })
      .exactOptional(),
    priceDelta: z
      .string()
      .meta({ description: 'The price delta against the COGS. E.g. 2 means $2 more of the COGS.' })
      .exactOptional(),
  })
  .meta({
    description: 'A repricing rule that changes the sale price based on cost of goods sale.',
  })

export type RepricingRuleCostOfGoodsSaleRule = z.infer<
  typeof RepricingRuleCostOfGoodsSaleRuleSchema
>

export const RepricingRuleEffectiveTimeFixedTimePeriodSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description: 'The end time (exclusive) of the period. It can only be hour granularity.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description: 'The start time (inclusive) of the period. It can only be hour granularity.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Definition of a fixed time period.' })

export type RepricingRuleEffectiveTimeFixedTimePeriod = z.infer<
  typeof RepricingRuleEffectiveTimeFixedTimePeriodSchema
>

export const RepricingRuleEffectiveTimeSchema = z.object({
  fixedTimePeriods: z
    .array(RepricingRuleEffectiveTimeFixedTimePeriodSchema)
    .meta({
      description:
        'A list of fixed time periods combined with OR. The maximum number of entries is limited to 5.',
    })
    .exactOptional(),
})

export type RepricingRuleEffectiveTime = z.infer<typeof RepricingRuleEffectiveTimeSchema>

export const RepricingRuleEligibleOfferMatcherStringMatcherSchema = z
  .object({
    strAttributes: z
      .array(z.string())
      .meta({
        description:
          'String attributes, as long as such attribute of an offer is one of the string attribute values, the offer is considered as passing the matcher. The string matcher checks an offer for inclusivity in the string attributes, not equality. Only literal string matching is supported, no regex.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Matcher by string attributes.' })

export type RepricingRuleEligibleOfferMatcherStringMatcher = z.infer<
  typeof RepricingRuleEligibleOfferMatcherStringMatcherSchema
>

export const RepricingRuleEligibleOfferMatcherSchema = z
  .object({
    brandMatcher: RepricingRuleEligibleOfferMatcherStringMatcherSchema.meta({
      description: 'Filter by the brand.',
    }).exactOptional(),
    itemGroupIdMatcher: RepricingRuleEligibleOfferMatcherStringMatcherSchema.meta({
      description: 'Filter by the item group id.',
    }).exactOptional(),
    matcherOption: z
      .enum([
        'MATCHER_OPTION_UNSPECIFIED',
        'MATCHER_OPTION_CUSTOM_FILTER',
        'MATCHER_OPTION_USE_FEED_ATTRIBUTE',
        'MATCHER_OPTION_ALL_PRODUCTS',
      ])
      .meta({
        description:
          'Determines whether to use the custom matchers or the product feed attribute "repricing_rule_id" to specify offer-rule mapping.',
      })
      .exactOptional(),
    offerIdMatcher: RepricingRuleEligibleOfferMatcherStringMatcherSchema.meta({
      description: 'Filter by the offer id.',
    }).exactOptional(),
    skipWhenOnPromotion: z
      .boolean()
      .meta({
        description: "When true, the rule won't be applied to offers with active promotions.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Matcher that specifies eligible offers. When the USE_FEED_ATTRIBUTE option is selected, only the repricing_rule_id attribute on the product feed is used to specify offer-rule mapping. When the CUSTOM_FILTER option is selected, only the *_matcher fields are used to filter the offers for offer-rule mapping. If the CUSTOM_FILTER option is selected, an offer needs to satisfy each custom filter matcher to be eligible for a rule. Size limit: the sum of the number of entries in all the matchers should not exceed 20. For example, there can be 15 product ids and 5 brands, but not 10 product ids and 11 brands.',
  })

export type RepricingRuleEligibleOfferMatcher = z.infer<
  typeof RepricingRuleEligibleOfferMatcherSchema
>

export const RepricingRuleRestrictionBoundarySchema = z
  .object({
    percentageDelta: z
      .int32()
      .meta({
        description:
          'The percentage delta relative to the offer selling price. This field is signed. It must be negative in floor. When it is used in floor, it should be > -100. For example, if an offer is selling at $10 and this field is -30 in floor, the repricing rule only applies if the calculated new price is >= $7.',
      })
      .exactOptional(),
    priceDelta: z
      .string()
      .meta({
        description:
          'The price micros relative to the offer selling price. This field is signed. It must be negative in floor. For example, if an offer is selling at $10 and this field is -$2 in floor, the repricing rule only applies if the calculated new price is >= $8.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Definition of a boundary.' })

export type RepricingRuleRestrictionBoundary = z.infer<
  typeof RepricingRuleRestrictionBoundarySchema
>

export const RepricingRuleRestrictionSchema = z
  .object({
    floor: RepricingRuleRestrictionBoundarySchema.meta({
      description:
        'The inclusive floor lower bound. The repricing rule only applies when new price >= floor.',
    }).exactOptional(),
    useAutoPricingMinPrice: z
      .boolean()
      .meta({
        description:
          'If true, use the AUTO_PRICING_MIN_PRICE offer attribute as the lower bound of the rule. If use_auto_pricing_min_price is true, then only offers with `AUTO_PRICING_MIN_PRICE` existing on the offer will get Repricer treatment, even if a floor value is set on the rule. Also, if use_auto_pricing_min_price is true, the floor restriction will be ignored.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Definition of a rule restriction. At least one of the following needs to be true: (1) use_auto_pricing_min_price is true (2) floor.price_delta exists (3) floor.percentage_delta exists If floor.price_delta and floor.percentage_delta are both set on a rule, the highest value will be chosen by the Repricer. In other words, for a product with a price of $50, if the `floor.percentage_delta` is "-10" and the floor.price_delta is "-12", the offer price will only be lowered $5 (10% lower than the original offer price).',
  })

export type RepricingRuleRestriction = z.infer<typeof RepricingRuleRestrictionSchema>

export const RepricingRuleStatsBasedRuleSchema = z
  .object({
    percentageDelta: z
      .int32()
      .meta({
        description:
          'The percent change against the price target. Valid from 0 to 100 inclusively.',
      })
      .exactOptional(),
    priceDelta: z
      .string()
      .meta({
        description:
          'The price delta against the above price target. A positive value means the price should be adjusted to be above statistical measure, and a negative value means below. Currency code must not be included.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Definition of stats based rule.' })

export type RepricingRuleStatsBasedRule = z.infer<typeof RepricingRuleStatsBasedRuleSchema>

export const RepricingRuleSchema = z
  .object({
    cogsBasedRule: RepricingRuleCostOfGoodsSaleRuleSchema.meta({
      description:
        'The rule definition for TYPE_COGS_BASED. Required when the rule type is TYPE_COGS_BASED.',
    }).exactOptional(),
    countryCode: z
      .string()
      .meta({
        description:
          'Required. Immutable. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) (e.g. "US").',
      })
      .exactOptional(),
    effectiveTimePeriod: RepricingRuleEffectiveTimeSchema.meta({
      description: 'Required. Time period when the rule should take effect.',
    }).exactOptional(),
    eligibleOfferMatcher: RepricingRuleEligibleOfferMatcherSchema.meta({
      description: 'Required. Match criteria for the eligible offers.',
    }).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Required. Immutable. The two-letter ISO 639-1 language code associated with the repricing rule.',
      })
      .exactOptional(),
    merchantId: z
      .string()
      .meta({
        description: 'Output only. Immutable. Merchant that owns the repricing rule.',
        readOnly: true,
      })
      .exactOptional(),
    paused: z
      .boolean()
      .meta({
        description:
          'Represents whether a rule is paused. A paused rule will behave like a non-paused rule within CRUD operations, with the major difference that a paused rule will not be evaluated and will have no effect on offers.',
      })
      .exactOptional(),
    restriction: RepricingRuleRestrictionSchema.meta({
      description: 'Required. Restriction of the rule appliance.',
    }).exactOptional(),
    ruleId: z
      .string()
      .meta({
        description: 'Output only. Immutable. The ID to uniquely identify each repricing rule.',
        readOnly: true,
      })
      .exactOptional(),
    statsBasedRule: RepricingRuleStatsBasedRuleSchema.meta({
      description:
        'The rule definition for TYPE_STATS_BASED. Required when the rule type is TYPE_STATS_BASED.',
    }).exactOptional(),
    title: z.string().meta({ description: 'The title for the rule.' }).exactOptional(),
    type: z
      .enum([
        'REPRICING_RULE_TYPE_UNSPECIFIED',
        'TYPE_STATS_BASED',
        'TYPE_COGS_BASED',
        'TYPE_SALES_VOLUME_BASED',
        'TYPE_COMPETITIVE_PRICE',
      ])
      .meta({ description: 'Required. Immutable. The type of the rule.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a repricing rule. A repricing rule is used by shopping serving to adjust transactable offer prices if conditions are met.',
  })

export type RepricingRule = z.infer<typeof RepricingRuleSchema>

export const ListRepricingRulesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    repricingRules: z
      .array(RepricingRuleSchema)
      .meta({ description: 'The rules from the specified merchant.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the `ListRepricingRules` method.' })

export type ListRepricingRulesResponse = z.infer<typeof ListRepricingRulesResponseSchema>

export const ReturnPolicyOnlinePolicySchema = z
  .object({
    days: z
      .string()
      .meta({
        description:
          'The number of days items can be returned after delivery, where one day is defined to be 24 hours after the delivery timestamp. Required for `numberOfDaysAfterDelivery` returns.',
      })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'NUMBER_OF_DAYS_AFTER_DELIVERY', 'NO_RETURNS', 'LIFETIME_RETURNS'])
      .meta({ description: 'Policy type.' })
      .exactOptional(),
  })
  .meta({ description: 'The available policies.' })

export type ReturnPolicyOnlinePolicy = z.infer<typeof ReturnPolicyOnlinePolicySchema>

export const ReturnPolicyOnlineRestockingFeeSchema = z
  .object({
    fixedFee: PriceAmountSchema.meta({ description: 'Fixed restocking fee.' }).exactOptional(),
    microPercent: z
      .int32()
      .meta({
        description:
          'Percent of total price in micros. 15,000,000 means 15% of the total price would be charged.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The restocking fee. This can either be a fixed fee or a micro percent.' })

export type ReturnPolicyOnlineRestockingFee = z.infer<typeof ReturnPolicyOnlineRestockingFeeSchema>

export const ReturnPolicyOnlineReturnShippingFeeSchema = z
  .object({
    fixedFee: PriceAmountSchema.meta({
      description:
        'Fixed return shipping fee amount. This value is only applicable when type is FIXED. We will treat the return shipping fee as free if type is FIXED and this value is not set.',
    }).exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'FIXED', 'CUSTOMER_PAYING_ACTUAL_FEE'])
      .meta({ description: 'Type of return shipping fee.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The return shipping fee. This can either be a fixed fee or a boolean to indicate that the customer pays the actual shipping cost.',
  })

export type ReturnPolicyOnlineReturnShippingFee = z.infer<
  typeof ReturnPolicyOnlineReturnShippingFeeSchema
>

export const ReturnPolicyOnlineReturnReasonCategoryInfoSchema = z
  .object({
    returnLabelSource: z
      .enum([
        'RETURN_LABEL_SOURCE_UNSPECIFIED',
        'DOWNLOAD_AND_PRINT',
        'IN_THE_BOX',
        'CUSTOMER_RESPONSIBILITY',
      ])
      .meta({ description: 'The corresponding return label source.' })
      .exactOptional(),
    returnReasonCategory: z
      .enum(['RETURN_REASON_CATEGORY_UNSPECIFIED', 'BUYER_REMORSE', 'ITEM_DEFECT'])
      .meta({ description: 'The return reason category.' })
      .exactOptional(),
    returnShippingFee: ReturnPolicyOnlineReturnShippingFeeSchema.meta({
      description:
        "The corresponding return shipping fee. This is only applicable when returnLabelSource is not the customer's responsibility.",
    }).exactOptional(),
  })
  .meta({ description: 'The return reason category info wrapper.' })

export type ReturnPolicyOnlineReturnReasonCategoryInfo = z.infer<
  typeof ReturnPolicyOnlineReturnReasonCategoryInfoSchema
>

export const ReturnPolicyOnlineSchema = z
  .object({
    countries: z
      .array(z.string())
      .meta({
        description:
          'The countries of sale where the return policy is applicable. The values must be a valid 2 letter ISO 3166 code, e.g. "US".',
      })
      .exactOptional(),
    itemConditions: z
      .array(z.enum(['ITEM_CONDITION_UNSPECIFIED', 'NEW', 'USED']))
      .meta({
        description:
          'The item conditions that are accepted for returns. This is required to not be empty unless the type of return policy is noReturns.',
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description:
          "The unique user-defined label of the return policy. The same label cannot be used in different return policies for the same country. Policies with the label 'default' will apply to all products, unless a product specifies a return_policy_label attribute.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the policy as shown in Merchant Center.' })
      .exactOptional(),
    policy: ReturnPolicyOnlinePolicySchema.meta({
      description: 'The return policy.',
    }).exactOptional(),
    restockingFee: ReturnPolicyOnlineRestockingFeeSchema.meta({
      description:
        'The restocking fee that applies to all return reason categories. This would be treated as a free restocking fee if the value is not set.',
    }).exactOptional(),
    returnMethods: z
      .array(z.enum(['RETURN_METHOD_UNSPECIFIED', 'BY_MAIL', 'IN_STORE', 'AT_A_KIOSK']))
      .meta({
        description:
          'The return methods of how customers can return an item. This value is required to not be empty unless the type of return policy is noReturns.',
      })
      .exactOptional(),
    returnPolicyId: z
      .string()
      .meta({ description: 'Output only. Return policy ID generated by Google.', readOnly: true })
      .exactOptional(),
    returnPolicyUri: z
      .string()
      .meta({
        description:
          'The return policy uri. This can used by Google to do a sanity check for the policy.',
      })
      .exactOptional(),
    returnReasonCategoryInfo: z
      .array(ReturnPolicyOnlineReturnReasonCategoryInfoSchema)
      .meta({
        description:
          'The return reason category information. This required to not be empty unless the type of return policy is noReturns.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Return policy online object. This is currently used to represent return policies for ads and free listings programs.',
  })

export type ReturnPolicyOnline = z.infer<typeof ReturnPolicyOnlineSchema>

export const ListReturnPolicyOnlineResponseSchema = z
  .object({
    returnPolicies: z
      .array(ReturnPolicyOnlineSchema)
      .meta({ description: 'The retrieved return policies.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the `ListReturnPolicyOnline` method.' })

export type ListReturnPolicyOnlineResponse = z.infer<typeof ListReturnPolicyOnlineResponseSchema>

export const LocalInventorySchema = z
  .object({
    availability: z
      .string()
      .meta({
        description:
          'Availability of the product. For accepted attribute values, see the local product inventory feed specification.',
      })
      .exactOptional(),
    customAttributes: z
      .array(CustomAttributeSchema)
      .meta({
        description:
          'A list of custom (merchant-provided) attributes. Can also be used to submit any attribute of the feed specification in its generic form, for example, `{ "name": "size type", "value": "regular" }`.',
      })
      .exactOptional(),
    instoreProductLocation: z
      .string()
      .meta({ description: 'In-store product location.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#localInventory`"',
      })
      .exactOptional(),
    pickupMethod: z
      .string()
      .meta({
        description:
          'Supported pickup method for this offer. Unless the value is "not supported", this field must be submitted together with `pickupSla`. For accepted attribute values, see the local product inventory feed specification.',
      })
      .exactOptional(),
    pickupSla: z
      .string()
      .meta({
        description:
          'Expected date that an order will be ready for pickup relative to the order date. Must be submitted together with `pickupMethod`. For accepted attribute values, see the local product inventory feed specification.',
      })
      .exactOptional(),
    price: PriceSchema.meta({ description: 'Price of the product.' }).exactOptional(),
    quantity: z
      .uint32()
      .meta({ description: 'Quantity of the product. Must be nonnegative.' })
      .exactOptional(),
    salePrice: PriceSchema.meta({
      description:
        'Sale price of the product. Mandatory if `sale_price_effective_date` is defined.',
    }).exactOptional(),
    salePriceEffectiveDate: z
      .string()
      .meta({
        description:
          "A date range represented by a pair of ISO 8601 dates separated by a space, comma, or slash. Both dates may be specified as 'null' if undecided.",
      })
      .exactOptional(),
    storeCode: z
      .string()
      .meta({ description: 'Required. Store code of this local inventory resource.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Local inventory resource. For accepted attribute values, see the local product inventory feed specification.',
  })

export type LocalInventory = z.infer<typeof LocalInventorySchema>

export const LocalinventoryCustomBatchRequestEntrySchema = z
  .object({
    batchId: z
      .uint32()
      .meta({ description: 'An entry ID, unique within the batch request.' })
      .exactOptional(),
    localInventory: LocalInventorySchema.meta({
      description: 'Local inventory of the product.',
    }).exactOptional(),
    merchantId: z.string().meta({ description: 'The ID of the managing account.' }).exactOptional(),
    method: z
      .string()
      .meta({
        description: 'Method of the batch request entry. Acceptable values are: - "`insert`" ',
      })
      .exactOptional(),
    productId: z
      .string()
      .meta({ description: 'The ID of the product for which to update local inventory.' })
      .exactOptional(),
  })
  .meta({ description: 'Batch entry encoding a single local inventory update request.' })

export type LocalinventoryCustomBatchRequestEntry = z.infer<
  typeof LocalinventoryCustomBatchRequestEntrySchema
>

export const LocalinventoryCustomBatchRequestSchema = z.object({
  entries: z
    .array(LocalinventoryCustomBatchRequestEntrySchema)
    .meta({ description: 'The request entries to be processed in the batch.' })
    .exactOptional(),
})

export type LocalinventoryCustomBatchRequest = z.infer<
  typeof LocalinventoryCustomBatchRequestSchema
>

export const LocalinventoryCustomBatchResponseEntrySchema = z
  .object({
    batchId: z
      .uint32()
      .meta({ description: 'The ID of the request entry this entry responds to.' })
      .exactOptional(),
    errors: ErrorsSchema.meta({
      description:
        'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#localinventoryCustomBatchResponseEntry`"',
      })
      .exactOptional(),
  })
  .meta({ description: 'Batch entry encoding a single local inventory update response.' })

export type LocalinventoryCustomBatchResponseEntry = z.infer<
  typeof LocalinventoryCustomBatchResponseEntrySchema
>

export const LocalinventoryCustomBatchResponseSchema = z.object({
  entries: z
    .array(LocalinventoryCustomBatchResponseEntrySchema)
    .meta({ description: 'The result of the execution of the batch requests.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#localinventoryCustomBatchResponse`".',
    })
    .exactOptional(),
})

export type LocalinventoryCustomBatchResponse = z.infer<
  typeof LocalinventoryCustomBatchResponseSchema
>

export const LoyaltyPointsSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'Name of loyalty points program. It is recommended to limit the name to 12 full-width characters or 24 Roman characters.',
    })
    .exactOptional(),
  pointsValue: z
    .string()
    .meta({ description: "The retailer's loyalty points in absolute value." })
    .exactOptional(),
  ratio: z
    .number()
    .meta({
      description:
        'The ratio of a point when converted to currency. Google assumes currency based on Merchant Center settings. If ratio is left out, it defaults to 1.0.',
    })
    .exactOptional(),
})

export type LoyaltyPoints = z.infer<typeof LoyaltyPointsSchema>

export const MerchantRejectionReasonSchema = z.object({
  description: z.string().meta({ description: 'Description of the reason.' }).exactOptional(),
  reasonCode: z.string().meta({ description: 'Code of the rejection reason.' }).exactOptional(),
})

export type MerchantRejectionReason = z.infer<typeof MerchantRejectionReasonSchema>

export const RefundReasonSchema = z.object({
  description: z.string().meta({ description: 'Description of the reason.' }).exactOptional(),
  reasonCode: z
    .string()
    .meta({
      description:
        'Code of the refund reason. Acceptable values are: - "`adjustment`" - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`customerSupportRequested`" - "`deliveredLateByCarrier`" - "`deliveredTooLate`" - "`expiredItem`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`feeAdjustment`" - "`invalidCoupon`" - "`lateShipmentCredit`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceAdjustment`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`promoReallocation`" - "`qualityNotAsExpected`" - "`returnRefundAbuse`" - "`shippingCostAdjustment`" - "`shippingPriceError`" - "`taxAdjustment`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    })
    .exactOptional(),
})

export type RefundReason = z.infer<typeof RefundReasonSchema>

export const OrderLineItemProductFeeSchema = z.object({
  amount: PriceSchema.meta({ description: 'Amount of the fee.' }).exactOptional(),
  name: z.string().meta({ description: 'Name of the fee.' }).exactOptional(),
})

export type OrderLineItemProductFee = z.infer<typeof OrderLineItemProductFeeSchema>

export const OrderLineItemProductVariantAttributeSchema = z.object({
  dimension: z.string().meta({ description: 'The dimension of the variant.' }).exactOptional(),
  value: z.string().meta({ description: 'The value for the dimension.' }).exactOptional(),
})

export type OrderLineItemProductVariantAttribute = z.infer<
  typeof OrderLineItemProductVariantAttributeSchema
>

export const OrderLineItemProductSchema = z.object({
  brand: z.string().meta({ description: 'Brand of the item.' }).exactOptional(),
  condition: z
    .string()
    .meta({
      description:
        'Condition or state of the item. Acceptable values are: - "`new`" - "`refurbished`" - "`used`" ',
    })
    .exactOptional(),
  contentLanguage: z
    .string()
    .meta({ description: 'The two-letter ISO 639-1 language code for the item.' })
    .exactOptional(),
  fees: z
    .array(OrderLineItemProductFeeSchema)
    .meta({ description: 'Associated fees at order creation time.' })
    .exactOptional(),
  gtin: z
    .string()
    .meta({ description: 'Global Trade Item Number (GTIN) of the item.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The REST ID of the product.' }).exactOptional(),
  imageLink: z.string().meta({ description: 'URL of an image of the item.' }).exactOptional(),
  itemGroupId: z
    .string()
    .meta({ description: 'Shared identifier for all variants of the same product.' })
    .exactOptional(),
  mpn: z
    .string()
    .meta({ description: 'Manufacturer Part Number (MPN) of the item.' })
    .exactOptional(),
  offerId: z.string().meta({ description: 'An identifier of the item.' }).exactOptional(),
  price: PriceSchema.meta({ description: 'Price of the item.' }).exactOptional(),
  shownImage: z
    .string()
    .meta({ description: 'URL to the cached image shown to the user when order was placed.' })
    .exactOptional(),
  targetCountry: z
    .string()
    .meta({ description: 'The CLDR territory code of the target country of the product.' })
    .exactOptional(),
  title: z.string().meta({ description: 'The title of the product.' }).exactOptional(),
  variantAttributes: z
    .array(OrderLineItemProductVariantAttributeSchema)
    .meta({
      description:
        'Variant attributes for the item. These are dimensions of the product, such as color, gender, material, pattern, and size. You can find a comprehensive list of variant attributes here.',
    })
    .exactOptional(),
})

export type OrderLineItemProduct = z.infer<typeof OrderLineItemProductSchema>

export const MonetaryAmountSchema = z.object({
  priceAmount: PriceSchema.meta({
    description:
      'The pre-tax or post-tax price depends on the location of the order. - For countries (for example, "US". where price attribute excludes tax, this field corresponds to the pre-tax value. - For coutries (for example, "France") where price attribute includes tax, this field corresponds to the post-tax value .',
  }).exactOptional(),
  taxAmount: PriceSchema.meta({
    description:
      'Tax value, present only for countries where price attribute excludes tax (for example, "US". No tax is referenced as 0 value with the corresponding `currency`.',
  }).exactOptional(),
})

export type MonetaryAmount = z.infer<typeof MonetaryAmountSchema>

export const MerchantOrderReturnItemSchema = z.object({
  customerReturnReason: CustomerReturnReasonSchema.meta({
    description: 'The reason that the customer chooses to return an item.',
  }).exactOptional(),
  itemId: z
    .string()
    .meta({
      description:
        'Product level item ID. If the returned items are of the same product, they will have the same ID.',
    })
    .exactOptional(),
  merchantRejectionReason: MerchantRejectionReasonSchema.meta({
    description: 'The reason that the merchant chose to reject an item return.',
  }).exactOptional(),
  merchantReturnReason: RefundReasonSchema.meta({
    description: 'The reason that merchant chooses to accept a return item.',
  }).exactOptional(),
  product: OrderLineItemProductSchema.meta({
    description: 'Product data from the time of the order placement.',
  }).exactOptional(),
  refundableAmount: MonetaryAmountSchema.meta({
    description: 'Maximum amount that can be refunded for this return item.',
  }).exactOptional(),
  returnItemId: z
    .string()
    .meta({
      description:
        'Unit level ID for the return item. Different units of the same product will have different IDs.',
    })
    .exactOptional(),
  returnShipmentIds: z
    .array(z.string())
    .meta({ description: 'IDs of the return shipments that this return item belongs to.' })
    .exactOptional(),
  shipmentGroupId: z
    .string()
    .meta({
      description:
        'ID of the original shipment group. Provided for shipments with invoice support.',
    })
    .exactOptional(),
  shipmentUnitId: z
    .string()
    .meta({
      description:
        'ID of the shipment unit assigned by the merchant. Provided for shipments with invoice support.',
    })
    .exactOptional(),
  state: z
    .string()
    .meta({
      description:
        'State of the item. Acceptable values are: - "`canceled`" - "`new`" - "`received`" - "`refunded`" - "`rejected`" ',
    })
    .exactOptional(),
})

export type MerchantOrderReturnItem = z.infer<typeof MerchantOrderReturnItemSchema>

export const ReturnPricingInfoSchema = z.object({
  chargeReturnShippingFee: z
    .boolean()
    .meta({
      description:
        "Default option for whether merchant should charge the customer for return shipping costs, based on customer selected return reason and merchant's return policy for the items being returned.",
    })
    .exactOptional(),
  maxReturnShippingFee: MonetaryAmountSchema.meta({
    description:
      "Maximum return shipping costs that may be charged to the customer depending on merchant's assessment of the return reason and the merchant's return policy for the items being returned.",
  }).exactOptional(),
  refundableItemsTotalAmount: MonetaryAmountSchema.meta({
    description:
      'Total amount that can be refunded for the items in this return. It represents the total amount received by the merchant for the items, after applying merchant coupons.',
  }).exactOptional(),
  refundableShippingAmount: MonetaryAmountSchema.meta({
    description: 'Maximum amount that can be refunded for the original shipping fee.',
  }).exactOptional(),
  totalRefundedAmount: MonetaryAmountSchema.meta({
    description:
      'Total amount already refunded by the merchant. It includes all types of refunds (items, shipping, etc.) Not provided if no refund has been applied yet.',
  }).exactOptional(),
})

export type ReturnPricingInfo = z.infer<typeof ReturnPricingInfoSchema>

export const ShipmentTrackingInfoSchema = z.object({
  carrier: z
    .string()
    .meta({
      description:
        'The shipping carrier that handles the package. Acceptable values are: - "`boxtal`" - "`bpost`" - "`chronopost`" - "`colisPrive`" - "`colissimo`" - "`cxt`" - "`deliv`" - "`dhl`" - "`dpd`" - "`dynamex`" - "`eCourier`" - "`easypost`" - "`efw`" - "`fedex`" - "`fedexSmartpost`" - "`geodis`" - "`gls`" - "`googleCourier`" - "`gsx`" - "`jdLogistics`" - "`laPoste`" - "`lasership`" - "`manual`" - "`mpx`" - "`onTrac`" - "`other`" - "`tnt`" - "`uds`" - "`ups`" - "`usps`" ',
    })
    .exactOptional(),
  trackingNumber: z
    .string()
    .meta({ description: 'The tracking number for the package.' })
    .exactOptional(),
})

export type ShipmentTrackingInfo = z.infer<typeof ShipmentTrackingInfoSchema>

export const ReturnShipmentSchema = z.object({
  creationDate: z
    .string()
    .meta({ description: 'The date of creation of the shipment, in ISO 8601 format.' })
    .exactOptional(),
  deliveryDate: z
    .string()
    .meta({ description: 'The date of delivery of the shipment, in ISO 8601 format.' })
    .exactOptional(),
  returnMethodType: z
    .string()
    .meta({
      description:
        'Type of the return method. Acceptable values are: - "`byMail`" - "`contactCustomerSupport`" - "`returnless`" - "`inStore`" ',
    })
    .exactOptional(),
  shipmentId: z.string().meta({ description: 'Shipment ID generated by Google.' }).exactOptional(),
  shipmentTrackingInfos: z
    .array(ShipmentTrackingInfoSchema)
    .meta({
      description:
        'Tracking information of the shipment. One return shipment might be handled by several shipping carriers sequentially.',
    })
    .exactOptional(),
  shippingDate: z
    .string()
    .meta({ description: 'The date of shipping of the shipment, in ISO 8601 format.' })
    .exactOptional(),
  state: z
    .string()
    .meta({
      description:
        'State of the shipment. Acceptable values are: - "`completed`" - "`new`" - "`shipped`" - "`undeliverable`" - "`pending`" ',
    })
    .exactOptional(),
})

export type ReturnShipment = z.infer<typeof ReturnShipmentSchema>

export const MerchantOrderReturnSchema = z
  .object({
    creationDate: z
      .string()
      .meta({ description: 'The date of creation of the return, in ISO 8601 format.' })
      .exactOptional(),
    merchantOrderId: z.string().meta({ description: 'Merchant defined order ID.' }).exactOptional(),
    orderId: z.string().meta({ description: 'Google order ID.' }).exactOptional(),
    orderReturnId: z
      .string()
      .meta({ description: 'Order return ID generated by Google.' })
      .exactOptional(),
    returnItems: z
      .array(MerchantOrderReturnItemSchema)
      .meta({ description: 'Items of the return.' })
      .exactOptional(),
    returnPricingInfo: ReturnPricingInfoSchema.meta({
      description: 'Information about shipping costs.',
    }).exactOptional(),
    returnShipments: z
      .array(ReturnShipmentSchema)
      .meta({ description: 'Shipments of the return.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Order return. Production access (all methods) requires the order manager role. Sandbox access does not.',
  })

export type MerchantOrderReturn = z.infer<typeof MerchantOrderReturnSchema>

export const MetricsSchema = z
  .object({
    aos: z
      .number()
      .meta({
        description:
          'Average order size - the average number of items in an order. **This metric cannot be segmented by product dimensions and customer_country_code.**',
      })
      .exactOptional(),
    aovMicros: z
      .number()
      .meta({
        description:
          "Average order value in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) - the average value (total price of items) of all placed orders. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by product dimensions and customer_country_code.**",
      })
      .exactOptional(),
    clicks: z.string().meta({ description: 'Number of clicks.' }).exactOptional(),
    conversionRate: z
      .number()
      .meta({
        description:
          'Number of conversions divided by the number of clicks, reported on the impression date. The metric is currently available only for the FREE_PRODUCT_LISTING program.',
      })
      .exactOptional(),
    conversionValueMicros: z
      .string()
      .meta({
        description:
          "Value of conversions in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) attributed to the product, reported on the conversion date. The metric is currently available only for the FREE_PRODUCT_LISTING program. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response.",
      })
      .exactOptional(),
    conversions: z
      .number()
      .meta({
        description:
          'Number of conversions attributed to the product, reported on the conversion date. Depending on the attribution model, a conversion might be distributed across multiple clicks, where each click gets its own credit assigned. This metric is a sum of all such credits. The metric is currently available only for the FREE_PRODUCT_LISTING program.',
      })
      .exactOptional(),
    ctr: z
      .number()
      .meta({
        description:
          "Click-through rate - the number of clicks merchant's products receive (clicks) divided by the number of times the products are shown (impressions).",
      })
      .exactOptional(),
    daysToShip: z
      .number()
      .meta({
        description:
          'Average number of days between an order being placed and the order being fully shipped, reported on the last shipment date. **This metric cannot be segmented by product dimensions and customer_country_code.**',
      })
      .exactOptional(),
    impressions: z
      .string()
      .meta({ description: "Number of times merchant's products are shown." })
      .exactOptional(),
    itemDaysToShip: z
      .number()
      .meta({
        description:
          'Average number of days between an item being ordered and the item being **This metric cannot be segmented by customer_country_code.**',
      })
      .exactOptional(),
    itemFillRate: z
      .number()
      .meta({
        description:
          'Percentage of shipped items in relation to all finalized items (shipped or rejected by the merchant; unshipped items are not taken into account), reported on the order date. Item fill rate is lowered by merchant rejections. **This metric cannot be segmented by customer_country_code.**',
      })
      .exactOptional(),
    orderedItemSalesMicros: z
      .string()
      .meta({
        description:
          "Total price of ordered items in micros (1 millionth of a standard unit, 1 USD = 1000000 micros). Excludes shipping, taxes (US only), and customer cancellations that happened within 30 minutes of placing the order. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
      })
      .exactOptional(),
    orderedItems: z
      .string()
      .meta({
        description:
          'Number of ordered items. Excludes customer cancellations that happened within 30 minutes of placing the order. **This metric cannot be segmented by customer_country_code.**',
      })
      .exactOptional(),
    orders: z
      .string()
      .meta({
        description:
          'Number of placed orders. Excludes customer cancellations that happened within 30 minutes of placing the order. **This metric cannot be segmented by product dimensions and customer_country_code.**',
      })
      .exactOptional(),
    rejectedItems: z
      .string()
      .meta({
        description:
          'Number of ordered items canceled by the merchant, reported on the order date. **This metric cannot be segmented by customer_country_code.**',
      })
      .exactOptional(),
    returnRate: z
      .number()
      .meta({
        description:
          "Total price of returned items divided by the total price of shipped items, reported on the order date. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
      })
      .exactOptional(),
    returnedItems: z
      .string()
      .meta({
        description:
          'Number of ordered items sent back for return, reported on the date when the merchant accepted the return. **This metric cannot be segmented by customer_country_code.**',
      })
      .exactOptional(),
    returnsMicros: z
      .string()
      .meta({
        description:
          "Total price of ordered items sent back for return in micros (1 millionth of a standard unit, 1 USD = 1000000 micros), reported on the date when the merchant accepted the return. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
      })
      .exactOptional(),
    shippedItemSalesMicros: z
      .string()
      .meta({
        description:
          "Total price of shipped items in micros (1 millionth of a standard unit, 1 USD = 1000000 micros), reported on the order date. Excludes shipping and taxes (US only). The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
      })
      .exactOptional(),
    shippedItems: z
      .string()
      .meta({
        description:
          'Number of shipped items, reported on the shipment date. **This metric cannot be segmented by customer_country_code.**',
      })
      .exactOptional(),
    shippedOrders: z
      .string()
      .meta({
        description:
          'Number of fully shipped orders, reported on the last shipment date. **This metric cannot be segmented by product dimensions and customer_country_code.**',
      })
      .exactOptional(),
    unshippedItems: z
      .number()
      .meta({
        description:
          'Number of ordered items not shipped up until the end of the queried day. If a multi-day period is specified in the search query, the returned value is the average number of unshipped items over the days in the queried period. **This metric cannot be segmented by customer_country_code.**',
      })
      .exactOptional(),
    unshippedOrders: z
      .number()
      .meta({
        description:
          'Number of orders not shipped or partially shipped up until the end of the queried day. If a multi-day period is specified in the search query, the returned value is the average number of unshipped orders over the days in the queried period. **This metric cannot be segmented by product dimensions and customer_country_code.**',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Performance metrics. Values are only set for metrics requested explicitly in the request's search query.",
  })

export type Metrics = z.infer<typeof MetricsSchema>

export const MinimumOrderValueTableStoreCodeSetWithMovSchema = z
  .object({
    storeCodes: z
      .array(z.string())
      .meta({ description: 'A list of unique store codes or empty for the catch all.' })
      .exactOptional(),
    value: PriceSchema.meta({
      description: 'The minimum order value for the given stores.',
    }).exactOptional(),
  })
  .meta({
    description:
      "A list of store code sets sharing the same minimum order value. At least two sets are required and the last one must be empty, which signifies 'MOV for all other stores'. Each store code can only appear once across all the sets. All prices within a service must have the same currency.",
  })

export type MinimumOrderValueTableStoreCodeSetWithMov = z.infer<
  typeof MinimumOrderValueTableStoreCodeSetWithMovSchema
>

export const MinimumOrderValueTableSchema = z.object({
  storeCodeSetWithMovs: z.array(MinimumOrderValueTableStoreCodeSetWithMovSchema).exactOptional(),
})

export type MinimumOrderValueTable = z.infer<typeof MinimumOrderValueTableSchema>

export const OnboardBuyOnGoogleProgramRequestSchema = z
  .object({
    customerServiceEmail: z
      .string()
      .meta({ description: 'The customer service email.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for the OnboardProgram method.' })

export type OnboardBuyOnGoogleProgramRequest = z.infer<
  typeof OnboardBuyOnGoogleProgramRequestSchema
>

export const OrderOrderAnnotationSchema = z.object({
  key: z
    .string()
    .meta({ description: 'Key for additional google provided (as key-value pairs) annotation.' })
    .exactOptional(),
  value: z
    .string()
    .meta({ description: 'Value for additional google provided (as key-value pairs) annotation.' })
    .exactOptional(),
})

export type OrderOrderAnnotation = z.infer<typeof OrderOrderAnnotationSchema>

export const OrderAddressSchema = z.object({
  country: z
    .string()
    .meta({ description: 'CLDR country code (for example, "US").' })
    .exactOptional(),
  fullAddress: z
    .array(z.string())
    .meta({
      description:
        'Strings representing the lines of the printed label for mailing the order, for example: John Smith 1600 Amphitheatre Parkway Mountain View, CA, 94043 United States ',
    })
    .exactOptional(),
  isPostOfficeBox: z
    .boolean()
    .meta({ description: 'Whether the address is a post office box.' })
    .exactOptional(),
  locality: z
    .string()
    .meta({
      description:
        'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
    })
    .exactOptional(),
  postalCode: z
    .string()
    .meta({ description: 'Postal Code or ZIP (for example, "94043").' })
    .exactOptional(),
  recipientName: z.string().meta({ description: 'Name of the recipient.' }).exactOptional(),
  region: z
    .string()
    .meta({
      description:
        'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
    })
    .exactOptional(),
  streetAddress: z
    .array(z.string())
    .meta({ description: 'Street-level part of the address. Use `\\n` to add a second line.' })
    .exactOptional(),
})

export type OrderAddress = z.infer<typeof OrderAddressSchema>

export const OrderCustomerLoyaltyInfoSchema = z.object({
  loyaltyNumber: z
    .string()
    .meta({ description: 'The loyalty card/membership number.' })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of card/membership holder, this field will be populated when' })
    .exactOptional(),
})

export type OrderCustomerLoyaltyInfo = z.infer<typeof OrderCustomerLoyaltyInfoSchema>

export const OrderCustomerMarketingRightsInfoSchema = z.object({
  explicitMarketingPreference: z
    .string()
    .meta({
      description:
        'Last known customer selection regarding marketing preferences. In certain cases this selection might not be known, so this field would be empty. If a customer selected `granted` in their most recent order, they can be subscribed to marketing emails. Customers who have chosen `denied` must not be subscribed, or must be unsubscribed if already opted-in. Acceptable values are: - "`denied`" - "`granted`" ',
    })
    .exactOptional(),
  lastUpdatedTimestamp: z
    .string()
    .meta({
      description:
        "Timestamp when last time marketing preference was updated. Could be empty, if user wasn't offered a selection yet.",
    })
    .exactOptional(),
  marketingEmailAddress: z
    .string()
    .meta({
      description:
        "Email address that can be used for marketing purposes. The field may be empty even if `explicitMarketingPreference` is 'granted'. This happens when retrieving an old order from the customer who deleted their account.",
    })
    .exactOptional(),
})

export type OrderCustomerMarketingRightsInfo = z.infer<
  typeof OrderCustomerMarketingRightsInfoSchema
>

export const OrderCustomerSchema = z.object({
  fullName: z.string().meta({ description: 'Full name of the customer.' }).exactOptional(),
  invoiceReceivingEmail: z
    .string()
    .meta({
      description:
        'Email address for the merchant to send value-added tax or invoice documentation of the order. Only the last document sent is made available to the customer. For more information, see About automated VAT invoicing for Buy on Google.',
    })
    .exactOptional(),
  loyaltyInfo: OrderCustomerLoyaltyInfoSchema.meta({
    description: 'Loyalty program information.',
  }).exactOptional(),
  marketingRightsInfo: OrderCustomerMarketingRightsInfoSchema.meta({
    description:
      "Customer's marketing preferences. Contains the marketing opt-in information that is current at the time that the merchant call. User preference selections can change from one order to the next so preferences must be checked with every order.",
  }).exactOptional(),
})

export type OrderCustomer = z.infer<typeof OrderCustomerSchema>

export const OrderDeliveryDetailsSchema = z.object({
  address: OrderAddressSchema.meta({ description: 'The delivery address' }).exactOptional(),
  phoneNumber: z
    .string()
    .meta({ description: 'The phone number of the person receiving the delivery.' })
    .exactOptional(),
})

export type OrderDeliveryDetails = z.infer<typeof OrderDeliveryDetailsSchema>

export const OrderLineItemAdjustmentSchema = z.object({
  priceAdjustment: PriceSchema.meta({
    description: 'Adjustment for total price of the line item.',
  }).exactOptional(),
  taxAdjustment: PriceSchema.meta({
    description: 'Adjustment for total tax of the line item.',
  }).exactOptional(),
  type: z
    .string()
    .meta({ description: 'Type of this adjustment. Acceptable values are: - "`promotion`" ' })
    .exactOptional(),
})

export type OrderLineItemAdjustment = z.infer<typeof OrderLineItemAdjustmentSchema>

export const OrderMerchantProvidedAnnotationSchema = z.object({
  key: z
    .string()
    .meta({
      description:
        'Key for additional merchant provided (as key-value pairs) annotation about the line item.',
    })
    .exactOptional(),
  value: z
    .string()
    .meta({
      description:
        'Value for additional merchant provided (as key-value pairs) annotation about the line item.',
    })
    .exactOptional(),
})

export type OrderMerchantProvidedAnnotation = z.infer<typeof OrderMerchantProvidedAnnotationSchema>

export const OrderCancellationSchema = z.object({
  actor: z
    .string()
    .meta({
      description:
        'The actor that created the cancellation. Acceptable values are: - "`customer`" - "`googleBot`" - "`googleCustomerService`" - "`googlePayments`" - "`googleSabre`" - "`merchant`" ',
    })
    .exactOptional(),
  creationDate: z
    .string()
    .meta({ description: 'Date on which the cancellation has been created, in ISO 8601 format.' })
    .exactOptional(),
  quantity: z.uint32().meta({ description: 'The quantity that was canceled.' }).exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        'The reason for the cancellation. Orders that are canceled with a noInventory reason will lead to the removal of the product from Buy on Google until you make an update to that product. This won\'t affect your Shopping ads. Acceptable values are: - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`customerCanceled`" - "`customerInitiatedCancel`" - "`customerSupportRequested`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceError`" - "`returnRefundAbuse`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
    })
    .exactOptional(),
  reasonText: z.string().meta({ description: 'The explanation of the reason.' }).exactOptional(),
})

export type OrderCancellation = z.infer<typeof OrderCancellationSchema>

export const OrderLineItemReturnInfoSchema = z.object({
  daysToReturn: z
    .int32()
    .meta({ description: 'Required. How many days later the item can be returned.' })
    .exactOptional(),
  isReturnable: z
    .boolean()
    .meta({ description: 'Required. Whether the item is returnable.' })
    .exactOptional(),
  policyUrl: z
    .string()
    .meta({ description: 'Required. URL of the item return policy.' })
    .exactOptional(),
})

export type OrderLineItemReturnInfo = z.infer<typeof OrderLineItemReturnInfoSchema>

export const OrderReturnSchema = z.object({
  actor: z
    .string()
    .meta({
      description:
        'The actor that created the refund. Acceptable values are: - "`customer`" - "`googleBot`" - "`googleCustomerService`" - "`googlePayments`" - "`googleSabre`" - "`merchant`" ',
    })
    .exactOptional(),
  creationDate: z
    .string()
    .meta({ description: 'Date on which the item has been created, in ISO 8601 format.' })
    .exactOptional(),
  quantity: z.uint32().meta({ description: 'Quantity that is returned.' }).exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    })
    .exactOptional(),
  reasonText: z.string().meta({ description: 'The explanation of the reason.' }).exactOptional(),
})

export type OrderReturn = z.infer<typeof OrderReturnSchema>

export const OrderLineItemShippingDetailsMethodSchema = z.object({
  carrier: z
    .string()
    .meta({
      description:
        'The carrier for the shipping. Optional. See `shipments[].carrier` for a list of acceptable values.',
    })
    .exactOptional(),
  maxDaysInTransit: z
    .uint32()
    .meta({ description: 'Required. Maximum transit time.' })
    .exactOptional(),
  methodName: z
    .string()
    .meta({ description: 'Required. The name of the shipping method.' })
    .exactOptional(),
  minDaysInTransit: z
    .uint32()
    .meta({ description: 'Required. Minimum transit time.' })
    .exactOptional(),
})

export type OrderLineItemShippingDetailsMethod = z.infer<
  typeof OrderLineItemShippingDetailsMethodSchema
>

export const OrderLineItemShippingDetailsSchema = z.object({
  deliverByDate: z
    .string()
    .meta({ description: 'Required. The delivery by date, in ISO 8601 format.' })
    .exactOptional(),
  method: OrderLineItemShippingDetailsMethodSchema.meta({
    description: 'Required. Details of the shipping method.',
  }).exactOptional(),
  pickupPromiseInMinutes: z
    .uint32()
    .meta({
      description:
        'The promised time in minutes in which the order will be ready for pickup. This only applies to buy-online-pickup-in-store same-day order.',
    })
    .exactOptional(),
  shipByDate: z
    .string()
    .meta({ description: 'Required. The ship by date, in ISO 8601 format.' })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'Type of shipment. Indicates whether `deliveryDetails` or `pickupDetails` is applicable for this shipment. Acceptable values are: - "`delivery`" - "`pickup`" ',
    })
    .exactOptional(),
})

export type OrderLineItemShippingDetails = z.infer<typeof OrderLineItemShippingDetailsSchema>

export const OrderLineItemSchema = z.object({
  adjustments: z
    .array(OrderLineItemAdjustmentSchema)
    .meta({ description: 'Price and tax adjustments applied on the line item.' })
    .exactOptional(),
  annotations: z
    .array(OrderMerchantProvidedAnnotationSchema)
    .meta({ description: 'Annotations that are attached to the line item.' })
    .exactOptional(),
  cancellations: z
    .array(OrderCancellationSchema)
    .meta({ description: 'Cancellations of the line item.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of the line item.' }).exactOptional(),
  price: PriceSchema.meta({
    description:
      'Total price for the line item. For example, if two items for $10 are purchased, the total price will be $20.',
  }).exactOptional(),
  product: OrderLineItemProductSchema.meta({
    description:
      'Product data as seen by customer from the time of the order placement. Note that certain attributes values (for example, title or gtin) might be reformatted and no longer match values submitted through product feed.',
  }).exactOptional(),
  quantityCanceled: z.uint32().meta({ description: 'Number of items canceled.' }).exactOptional(),
  quantityDelivered: z.uint32().meta({ description: 'Number of items delivered.' }).exactOptional(),
  quantityOrdered: z.uint32().meta({ description: 'Number of items ordered.' }).exactOptional(),
  quantityPending: z.uint32().meta({ description: 'Number of items pending.' }).exactOptional(),
  quantityReadyForPickup: z
    .uint32()
    .meta({ description: 'Number of items ready for pickup.' })
    .exactOptional(),
  quantityReturned: z.uint32().meta({ description: 'Number of items returned.' }).exactOptional(),
  quantityShipped: z.uint32().meta({ description: 'Number of items shipped.' }).exactOptional(),
  quantityUndeliverable: z
    .uint32()
    .meta({ description: 'Number of items undeliverable.' })
    .exactOptional(),
  returnInfo: OrderLineItemReturnInfoSchema.meta({
    description: 'Details of the return policy for the line item.',
  }).exactOptional(),
  returns: z
    .array(OrderReturnSchema)
    .meta({ description: 'Returns of the line item.' })
    .exactOptional(),
  shippingDetails: OrderLineItemShippingDetailsSchema.meta({
    description: 'Details of the requested shipping for the line item.',
  }).exactOptional(),
  tax: PriceSchema.meta({
    description:
      'Total tax amount for the line item. For example, if two items are purchased, and each have a cost tax of $2, the total tax amount will be $4.',
  }).exactOptional(),
})

export type OrderLineItem = z.infer<typeof OrderLineItemSchema>

export const OrderPickupDetailsCollectorSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Name of the person picking up the shipment.' })
    .exactOptional(),
  phoneNumber: z
    .string()
    .meta({ description: 'Phone number of the person picking up the shipment.' })
    .exactOptional(),
})

export type OrderPickupDetailsCollector = z.infer<typeof OrderPickupDetailsCollectorSchema>

export const OrderPickupDetailsSchema = z.object({
  address: OrderAddressSchema.meta({
    description:
      'Address of the pickup location where the shipment should be sent. Note that `recipientName` in the address is the name of the business at the pickup location.',
  }).exactOptional(),
  collectors: z
    .array(OrderPickupDetailsCollectorSchema)
    .meta({ description: 'Collectors authorized to pick up shipment from the pickup location.' })
    .exactOptional(),
  locationId: z.string().meta({ description: 'ID of the pickup location.' }).exactOptional(),
  pickupType: z
    .string()
    .meta({
      description:
        'The pickup type of this order. Acceptable values are: - "`merchantStore`" - "`merchantStoreCurbside`" - "`merchantStoreLocker`" - "`thirdPartyPickupPoint`" - "`thirdPartyLocker`" ',
    })
    .exactOptional(),
})

export type OrderPickupDetails = z.infer<typeof OrderPickupDetailsSchema>

export const OrderPromotionItemSchema = z.object({
  lineItemId: z
    .string()
    .meta({
      description: 'The line item ID of a product. Do not provide for `orders.createtestorder`.',
    })
    .exactOptional(),
  offerId: z
    .string()
    .meta({ description: 'Required. Offer ID of a product. Only for `orders.createtestorder`.' })
    .exactOptional(),
  productId: z.string().meta({ description: '`orders.createtestorder`.' }).exactOptional(),
  quantity: z
    .int32()
    .meta({
      description:
        'The quantity of the associated product. Do not provide for `orders.createtestorder`.',
    })
    .exactOptional(),
})

export type OrderPromotionItem = z.infer<typeof OrderPromotionItemSchema>

export const OrderPromotionSchema = z.object({
  applicableItems: z
    .array(OrderPromotionItemSchema)
    .meta({
      description:
        'Items that this promotion may be applied to. If empty, there are no restrictions on applicable items and quantity. This field will also be empty for shipping promotions because shipping is not tied to any specific item.',
    })
    .exactOptional(),
  appliedItems: z
    .array(OrderPromotionItemSchema)
    .meta({
      description:
        'Items that this promotion have been applied to. Do not provide for `orders.createtestorder`. This field will be empty for shipping promotions because shipping is not tied to any specific item.',
    })
    .exactOptional(),
  endTime: z
    .string()
    .meta({
      description:
        'Promotion end time in ISO 8601 format. Date, time, and offset required, for example, "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z".',
    })
    .exactOptional(),
  funder: z
    .string()
    .meta({
      description:
        'Required. The party funding the promotion. Only `merchant` is supported for `orders.createtestorder`. Acceptable values are: - "`google`" - "`merchant`" ',
    })
    .exactOptional(),
  merchantPromotionId: z
    .string()
    .meta({
      description:
        "Required. This field is used to identify promotions within merchants' own systems.",
    })
    .exactOptional(),
  priceValue: PriceSchema.meta({
    description:
      'Estimated discount applied to price. Amount is pre-tax or post-tax depending on location of order.',
  }).exactOptional(),
  shortTitle: z
    .string()
    .meta({
      description:
        'A short title of the promotion to be shown on the checkout page. Do not provide for `orders.createtestorder`.',
    })
    .exactOptional(),
  startTime: z
    .string()
    .meta({
      description:
        'Promotion start time in ISO 8601 format. Date, time, and offset required, for example, "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z".',
    })
    .exactOptional(),
  subtype: z
    .string()
    .meta({
      description:
        'Required. The category of the promotion. Only `moneyOff` is supported for `orders.createtestorder`. Acceptable values are: - "`buyMGetMoneyOff`" - "`buyMGetNMoneyOff`" - "`buyMGetNPercentOff`" - "`buyMGetPercentOff`" - "`freeGift`" - "`freeGiftWithItemId`" - "`freeGiftWithValue`" - "`freeShippingOvernight`" - "`freeShippingStandard`" - "`freeShippingTwoDay`" - "`moneyOff`" - "`percentOff`" - "`rewardPoints`" - "`salePrice`" ',
    })
    .exactOptional(),
  taxValue: PriceSchema.meta({
    description:
      'Estimated discount applied to tax (if allowed by law). Do not provide for `orders.createtestorder`.',
  }).exactOptional(),
  title: z.string().meta({ description: 'Required. The title of the promotion.' }).exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'Required. The scope of the promotion. Only `product` is supported for `orders.createtestorder`. Acceptable values are: - "`product`" - "`shipping`" ',
    })
    .exactOptional(),
})

export type OrderPromotion = z.infer<typeof OrderPromotionSchema>

export const OrderRefundSchema = z.object({
  actor: z
    .string()
    .meta({
      description:
        'The actor that created the refund. Acceptable values are: - "`customer`" - "`googleBot`" - "`googleCustomerService`" - "`googlePayments`" - "`googleSabre`" - "`merchant`" ',
    })
    .exactOptional(),
  amount: PriceSchema.meta({ description: 'The amount that is refunded.' }).exactOptional(),
  creationDate: z
    .string()
    .meta({ description: 'Date on which the item has been created, in ISO 8601 format.' })
    .exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        'The reason for the refund. Acceptable values are: - "`adjustment`" - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`customerSupportRequested`" - "`deliveredLateByCarrier`" - "`deliveredTooLate`" - "`expiredItem`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`feeAdjustment`" - "`invalidCoupon`" - "`lateShipmentCredit`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceAdjustment`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`promoReallocation`" - "`qualityNotAsExpected`" - "`returnRefundAbuse`" - "`shippingCostAdjustment`" - "`shippingPriceError`" - "`taxAdjustment`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    })
    .exactOptional(),
  reasonText: z.string().meta({ description: 'The explanation of the reason.' }).exactOptional(),
})

export type OrderRefund = z.infer<typeof OrderRefundSchema>

export const OrderShipmentLineItemShipmentSchema = z.object({
  lineItemId: z
    .string()
    .meta({
      description:
        'The ID of the line item that is shipped. This value is assigned by Google when an order is created. Either lineItemId or productId is required.',
    })
    .exactOptional(),
  productId: z
    .string()
    .meta({
      description:
        'The ID of the product to ship. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    })
    .exactOptional(),
  quantity: z.uint32().meta({ description: 'The quantity that is shipped.' }).exactOptional(),
})

export type OrderShipmentLineItemShipment = z.infer<typeof OrderShipmentLineItemShipmentSchema>

export const OrderShipmentScheduledDeliveryDetailsSchema = z.object({
  carrierPhoneNumber: z
    .string()
    .meta({
      description:
        'The phone number of the carrier fulfilling the delivery. The phone number is formatted as the international notation in ITU-T Recommendation E.123 (for example, "+41 44 668 1800").',
    })
    .exactOptional(),
  scheduledDate: z
    .string()
    .meta({ description: 'The date a shipment is scheduled for delivery, in ISO 8601 format.' })
    .exactOptional(),
})

export type OrderShipmentScheduledDeliveryDetails = z.infer<
  typeof OrderShipmentScheduledDeliveryDetailsSchema
>

export const OrderShipmentSchema = z.object({
  carrier: z
    .string()
    .meta({
      description:
        'The carrier handling the shipment. For supported carriers, Google includes the carrier name and tracking URL in emails to customers. For select supported carriers, Google also automatically updates the shipment status based on the provided shipment ID. *Note:* You can also use unsupported carriers, but emails to customers won\'t include the carrier name or tracking URL, and there will be no automatic order status updates. Supported carriers for "US" are: - "`ups`" (United Parcel Service) *automatic status updates* - "`usps`" (United States Postal Service) *automatic status updates* - "`fedex`" (FedEx) *automatic status updates * - "`dhl`" (DHL eCommerce) *automatic status updates* (US only) - "`ontrac`" (OnTrac) *automatic status updates * - "`dhl express`" (DHL Express) - "`deliv`" (Deliv) - "`dynamex`" (TForce) - "`lasership`" (LaserShip) - "`mpx`" (Military Parcel Xpress) - "`uds`" (United Delivery Service) - "`efw`" (Estes Forwarding Worldwide) - "`jd logistics`" (JD Logistics) - "`yunexpress`" (YunExpress) - "`china post`" (China Post) - "`china ems`" (China Post Express Mail Service) - "`singapore post`" (Singapore Post) - "`pos malaysia`" (Pos Malaysia) - "`postnl`" (PostNL) - "`ptt`" (PTT Turkish Post) - "`eub`" (ePacket) - "`chukou1`" (Chukou1 Logistics) - "`bestex`" (Best Express) - "`canada post`" (Canada Post) - "`purolator`" (Purolator) - "`canpar`" (Canpar) - "`india post`" (India Post) - "`blue dart`" (Blue Dart) - "`delhivery`" (Delhivery) - "`dtdc`" (DTDC) - "`tpc india`" (TPC India) - "`lso`" (Lone Star Overnight) - "`tww`" (Team Worldwide) - "`deliver-it`" (Deliver-IT) - "`cdl last mile`" (CDL Last Mile) Supported carriers for FR are: - "`la poste`" (La Poste) *automatic status updates * - "`colissimo`" (Colissimo by La Poste) *automatic status updates* - "`ups`" (United Parcel Service) *automatic status updates * - "`chronopost`" (Chronopost by La Poste) - "`gls`" (General Logistics Systems France) - "`dpd`" (DPD Group by GeoPost) - "`bpost`" (Belgian Post Group) - "`colis prive`" (Colis Privé) - "`boxtal`" (Boxtal) - "`geodis`" (GEODIS) - "`tnt`" (TNT) - "`db schenker`" (DB Schenker) - "`aramex`" (Aramex) ',
    })
    .exactOptional(),
  creationDate: z
    .string()
    .meta({ description: 'Date on which the shipment has been created, in ISO 8601 format.' })
    .exactOptional(),
  deliveryDate: z
    .string()
    .meta({
      description:
        'Date on which the shipment has been delivered, in ISO 8601 format. Present only if `status` is `delivered`',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of the shipment.' }).exactOptional(),
  lineItems: z
    .array(OrderShipmentLineItemShipmentSchema)
    .meta({ description: 'The line items that are shipped.' })
    .exactOptional(),
  scheduledDeliveryDetails: OrderShipmentScheduledDeliveryDetailsSchema.meta({
    description: 'Delivery details of the shipment if scheduling is needed.',
  }).exactOptional(),
  shipmentGroupId: z
    .string()
    .meta({
      description: 'The shipment group ID of the shipment. This is set in shiplineitems request.',
    })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description:
        'The status of the shipment. Acceptable values are: - "`delivered`" - "`readyForPickup`" - "`shipped`" - "`undeliverable`" ',
    })
    .exactOptional(),
  trackingId: z.string().meta({ description: 'The tracking ID for the shipment.' }).exactOptional(),
})

export type OrderShipment = z.infer<typeof OrderShipmentSchema>

export const OrderSchema = z
  .object({
    acknowledged: z
      .boolean()
      .meta({ description: 'Whether the order was acknowledged.' })
      .exactOptional(),
    annotations: z
      .array(OrderOrderAnnotationSchema)
      .meta({ description: 'List of key-value pairs that are attached to a given order.' })
      .exactOptional(),
    billingAddress: OrderAddressSchema.meta({
      description: 'The billing address.',
    }).exactOptional(),
    customer: OrderCustomerSchema.meta({
      description: 'The details of the customer who placed the order.',
    }).exactOptional(),
    deliveryDetails: OrderDeliveryDetailsSchema.meta({
      description: 'Delivery details for shipments of type `delivery`.',
    }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The REST ID of the order. Globally unique.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#order`"',
      })
      .exactOptional(),
    lineItems: z
      .array(OrderLineItemSchema)
      .meta({ description: 'Line items that are ordered.' })
      .exactOptional(),
    merchantId: z.string().exactOptional(),
    merchantOrderId: z
      .string()
      .meta({ description: 'Merchant-provided ID of the order.' })
      .exactOptional(),
    netPriceAmount: PriceSchema.meta({
      description:
        'The net amount for the order (price part). For example, if an order was originally for $100 and a refund was issued for $20, the net amount will be $80.',
    }).exactOptional(),
    netTaxAmount: PriceSchema.meta({
      description:
        'The net amount for the order (tax part). Note that in certain cases due to taxable base adjustment `netTaxAmount` might not match to a sum of tax field across all lineItems and refunds.',
    }).exactOptional(),
    paymentStatus: z
      .string()
      .meta({
        description:
          'The status of the payment. Acceptable values are: - "`paymentCaptured`" - "`paymentRejected`" - "`paymentSecured`" - "`pendingAuthorization`" ',
      })
      .exactOptional(),
    pickupDetails: OrderPickupDetailsSchema.meta({
      description: 'Pickup details for shipments of type `pickup`.',
    }).exactOptional(),
    placedDate: z
      .string()
      .meta({ description: 'The date when the order was placed, in ISO 8601 format.' })
      .exactOptional(),
    promotions: z
      .array(OrderPromotionSchema)
      .meta({
        description:
          'Promotions associated with the order. To determine which promotions apply to which products, check the `Promotions[].appliedItems[].lineItemId` field against the `LineItems[].id` field for each promotion. If a promotion is applied to more than 1 offerId, divide the discount value by the number of affected offers to determine how much discount to apply to each offerId. Examples: 1. To calculate price paid by the customer for a single line item including the discount: For each promotion, subtract the `LineItems[].adjustments[].priceAdjustment.value` amount from the `LineItems[].Price.value`. 2. To calculate price paid by the customer for a single line item including the discount in case of multiple quantity: For each promotion, divide the `LineItems[].adjustments[].priceAdjustment.value` by the quantity of products then subtract the resulting value from the `LineItems[].Product.Price.value` for each quantity item. Only 1 promotion can be applied to an offerId in a given order. To refund an item which had a promotion applied to it, make sure to refund the amount after first subtracting the promotion discount from the item price. More details about the program are here.',
      })
      .exactOptional(),
    refunds: z
      .array(OrderRefundSchema)
      .meta({ description: 'Refunds for the order.' })
      .exactOptional(),
    shipments: z
      .array(OrderShipmentSchema)
      .meta({ description: 'Shipments of the order.' })
      .exactOptional(),
    shippingCost: PriceSchema.meta({
      description: 'The total cost of shipping for all items.',
    }).exactOptional(),
    shippingCostTax: PriceSchema.meta({
      description: 'The tax for the total shipping cost.',
    }).exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the order. Acceptable values are: - "`canceled`" - "`delivered`" - "`inProgress`" - "`partiallyDelivered`" - "`partiallyReturned`" - "`partiallyShipped`" - "`pendingShipment`" - "`returned`" - "`shipped`" ',
      })
      .exactOptional(),
    taxCollector: z
      .string()
      .meta({
        description:
          'The party responsible for collecting and remitting taxes. Acceptable values are: - "`marketplaceFacilitator`" - "`merchant`" ',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Order. Production access (all methods) requires the order manager role. Sandbox access does not.',
  })

export type Order = z.infer<typeof OrderSchema>

export const OrderReportDisbursementSchema = z
  .object({
    disbursementAmount: PriceSchema.meta({
      description: 'The disbursement amount.',
    }).exactOptional(),
    disbursementCreationDate: z
      .string()
      .meta({ description: 'The disbursement date, in ISO 8601 format.' })
      .exactOptional(),
    disbursementDate: z
      .string()
      .meta({ description: 'The date the disbursement was initiated, in ISO 8601 format.' })
      .exactOptional(),
    disbursementId: z.string().meta({ description: 'The ID of the disbursement.' }).exactOptional(),
    merchantId: z.string().meta({ description: 'The ID of the managing account.' }).exactOptional(),
  })
  .meta({ description: 'Order disbursement. All methods require the payment analyst role.' })

export type OrderReportDisbursement = z.infer<typeof OrderReportDisbursementSchema>

export const ProductAmountSchema = z.object({
  priceAmount: PriceSchema.meta({
    description: 'The pre-tax or post-tax price depending on the location of the order.',
  }).exactOptional(),
  remittedTaxAmount: PriceSchema.meta({ description: 'Remitted tax value.' }).exactOptional(),
  taxAmount: PriceSchema.meta({ description: 'Tax value.' }).exactOptional(),
})

export type ProductAmount = z.infer<typeof ProductAmountSchema>

export const OrderReportTransactionSchema = z.object({
  disbursementAmount: PriceSchema.meta({ description: 'The disbursement amount.' }).exactOptional(),
  disbursementCreationDate: z
    .string()
    .meta({ description: 'The date the disbursement was created, in ISO 8601 format.' })
    .exactOptional(),
  disbursementDate: z
    .string()
    .meta({ description: 'The date the disbursement was initiated, in ISO 8601 format.' })
    .exactOptional(),
  disbursementId: z.string().meta({ description: 'The ID of the disbursement.' }).exactOptional(),
  merchantId: z.string().meta({ description: 'The ID of the managing account.' }).exactOptional(),
  merchantOrderId: z
    .string()
    .meta({ description: 'Merchant-provided ID of the order.' })
    .exactOptional(),
  orderId: z.string().meta({ description: 'The ID of the order.' }).exactOptional(),
  productAmount: ProductAmountSchema.meta({
    description: 'Total amount for the items.',
  }).exactOptional(),
  transactionDate: z
    .string()
    .meta({ description: 'The date of the transaction, in ISO 8601 format.' })
    .exactOptional(),
})

export type OrderReportTransaction = z.infer<typeof OrderReportTransactionSchema>

export const OrderTrackingSignalLineItemDetailsSchema = z
  .object({
    brand: z.string().meta({ description: 'Brand of the product.' }).exactOptional(),
    gtin: z.string().meta({ description: 'The Global Trade Item Number.' }).exactOptional(),
    lineItemId: z
      .string()
      .meta({ description: 'Required. The ID for this line item.' })
      .exactOptional(),
    mpn: z.string().meta({ description: 'The manufacturer part number.' }).exactOptional(),
    productDescription: z
      .string()
      .meta({
        description:
          'Plain text description of this product (deprecated: Please use product_title instead).',
      })
      .exactOptional(),
    productId: z
      .string()
      .meta({
        description:
          'Required. The Content API REST ID of the product, in the form channel:contentLanguage:targetCountry:offerId.',
      })
      .exactOptional(),
    productTitle: z
      .string()
      .meta({ description: 'Plain text title of this product.' })
      .exactOptional(),
    quantity: z
      .string()
      .meta({ description: 'The quantity of the line item in the order.' })
      .exactOptional(),
    sku: z
      .string()
      .meta({ description: 'Merchant SKU for this item (deprecated).' })
      .exactOptional(),
    upc: z
      .string()
      .meta({
        description: 'Universal product code for this item (deprecated: Please use GTIN instead).',
      })
      .exactOptional(),
  })
  .meta({ description: 'The line items of the order.' })

export type OrderTrackingSignalLineItemDetails = z.infer<
  typeof OrderTrackingSignalLineItemDetailsSchema
>

export const OrderTrackingSignalShipmentLineItemMappingSchema = z
  .object({
    lineItemId: z.string().meta({ description: 'Required. The line item ID.' }).exactOptional(),
    quantity: z
      .string()
      .meta({ description: 'The line item quantity in the shipment.' })
      .exactOptional(),
    shipmentId: z
      .string()
      .meta({
        description:
          'Required. The shipment ID. This field will be hashed in returned OrderTrackingSignal creation response.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents how many items are in the shipment for the given shipment_id and line_item_id.',
  })

export type OrderTrackingSignalShipmentLineItemMapping = z.infer<
  typeof OrderTrackingSignalShipmentLineItemMappingSchema
>

export const OrderTrackingSignalShippingInfoSchema = z
  .object({
    actualDeliveryTime: DateTimeSchema.meta({
      description:
        'The time when the shipment was actually delivered. Include the year and timezone string, if available. This field is required, if one of the following fields is absent: tracking_id or carrier_name.',
    }).exactOptional(),
    carrierName: z
      .string()
      .meta({
        description:
          'The name of the shipping carrier for the delivery. This field is required if one of the following fields is absent: earliest_delivery_promise_time, latest_delivery_promise_time, and actual_delivery_time.',
      })
      .exactOptional(),
    carrierServiceName: z
      .string()
      .meta({ description: 'The service type for fulfillment, e.g., GROUND, FIRST_CLASS, etc.' })
      .exactOptional(),
    earliestDeliveryPromiseTime: DateTimeSchema.meta({
      description:
        'The earliest delivery promised time. Include the year and timezone string, if available. This field is required, if one of the following fields is absent: tracking_id or carrier_name.',
    }).exactOptional(),
    latestDeliveryPromiseTime: DateTimeSchema.meta({
      description:
        'The latest delivery promised time. Include the year and timezone string, if available. This field is required, if one of the following fields is absent: tracking_id or carrier_name.',
    }).exactOptional(),
    originPostalCode: z
      .string()
      .meta({
        description:
          'The origin postal code, as a continuous string without spaces or dashes, e.g. "95016". This field will be anonymized in returned OrderTrackingSignal creation response.',
      })
      .exactOptional(),
    originRegionCode: z
      .string()
      .meta({
        description:
          'The [CLDR territory code] (http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) for the shipping origin.',
      })
      .exactOptional(),
    shipmentId: z
      .string()
      .meta({
        description:
          'Required. The shipment ID. This field will be hashed in returned OrderTrackingSignal creation response.',
      })
      .exactOptional(),
    shippedTime: DateTimeSchema.meta({
      description:
        'The time when the shipment was shipped. Include the year and timezone string, if available.',
    }).exactOptional(),
    shippingStatus: z
      .enum(['SHIPPING_STATE_UNSPECIFIED', 'SHIPPED', 'DELIVERED'])
      .meta({ description: 'The status of the shipment.' })
      .exactOptional(),
    trackingId: z
      .string()
      .meta({
        description:
          'The tracking ID of the shipment. This field is required if one of the following fields is absent: earliest_delivery_promise_time, latest_delivery_promise_time, and actual_delivery_time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The shipping information for the order.' })

export type OrderTrackingSignalShippingInfo = z.infer<typeof OrderTrackingSignalShippingInfoSchema>

export const OrderTrackingSignalSchema = z
  .object({
    customerShippingFee: PriceAmountSchema.meta({
      description:
        'The shipping fee of the order; this value should be set to zero in the case of free shipping.',
    }).exactOptional(),
    deliveryPostalCode: z
      .string()
      .meta({
        description:
          'Required. The delivery postal code, as a continuous string without spaces or dashes, e.g. "95016". This field will be anonymized in returned OrderTrackingSignal creation response.',
      })
      .exactOptional(),
    deliveryRegionCode: z
      .string()
      .meta({
        description:
          'Required. The [CLDR territory code] (http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) for the shipping destination.',
      })
      .exactOptional(),
    lineItems: z
      .array(OrderTrackingSignalLineItemDetailsSchema)
      .meta({ description: 'Information about line items in the order.' })
      .exactOptional(),
    merchantId: z
      .string()
      .meta({
        description:
          "The Google merchant ID of this order tracking signal. This value is optional. If left unset, the caller's merchant ID is used. You must request access in order to provide data on behalf of another merchant. For more information, see [Submitting Order Tracking Signals](/shopping-content/guides/order-tracking-signals).",
      })
      .exactOptional(),
    orderCreatedTime: DateTimeSchema.meta({
      description:
        'Required. The time when the order was created on the merchant side. Include the year and timezone string, if available.',
    }).exactOptional(),
    orderId: z
      .string()
      .meta({
        description:
          'Required. The ID of the order on the merchant side. This field will be hashed in returned OrderTrackingSignal creation response.',
      })
      .exactOptional(),
    orderTrackingSignalId: z
      .string()
      .meta({
        description: 'Output only. The ID that uniquely identifies this order tracking signal.',
        readOnly: true,
      })
      .exactOptional(),
    shipmentLineItemMapping: z
      .array(OrderTrackingSignalShipmentLineItemMappingSchema)
      .meta({ description: 'The mapping of the line items to the shipment information.' })
      .exactOptional(),
    shippingInfo: z
      .array(OrderTrackingSignalShippingInfoSchema)
      .meta({ description: 'The shipping information for the order.' })
      .exactOptional(),
  })
  .meta({
    description: 'Represents a merchant trade from which signals are extracted, e.g. shipping.',
  })

export type OrderTrackingSignal = z.infer<typeof OrderTrackingSignalSchema>

export const UnitInvoiceAdditionalChargeSchema = z.object({
  additionalChargeAmount: AmountSchema.meta({
    description:
      '[required] Amount of the additional charge per unit. *Note:* Invoicing works on a per unit bases. The `additionalChargeAmount` is the amount charged per unit, and will be multiplied by the number of entries in `shipmentUnitID`.',
  }).exactOptional(),
  type: z
    .string()
    .meta({
      description:
        '[required] Type of the additional charge. Acceptable values are: - "`shipping`" ',
    })
    .exactOptional(),
})

export type UnitInvoiceAdditionalCharge = z.infer<typeof UnitInvoiceAdditionalChargeSchema>

export const UnitInvoiceTaxLineSchema = z.object({
  taxAmount: PriceSchema.meta({
    description: '[required] Tax amount for the tax type.',
  }).exactOptional(),
  taxName: z
    .string()
    .meta({
      description:
        'Optional name of the tax type. This should only be provided if `taxType` is `otherFeeTax`.',
    })
    .exactOptional(),
  taxType: z
    .string()
    .meta({
      description:
        '[required] Type of the tax. Acceptable values are: - "`otherFee`" - "`otherFeeTax`" - "`sales`" ',
    })
    .exactOptional(),
})

export type UnitInvoiceTaxLine = z.infer<typeof UnitInvoiceTaxLineSchema>

export const UnitInvoiceSchema = z.object({
  additionalCharges: z
    .array(UnitInvoiceAdditionalChargeSchema)
    .meta({ description: 'Additional charges for a unit, for example, shipping costs.' })
    .exactOptional(),
  unitPrice: PriceSchema.meta({
    description:
      '[required] Pre-tax or post-tax price of one unit depending on the locality of the order. *Note:* Invoicing works on a per unit basis. The `unitPrice` is the price of a single unit, and will be multiplied by the number of entries in `shipmentUnitId`.',
  }).exactOptional(),
  unitPriceTaxes: z
    .array(UnitInvoiceTaxLineSchema)
    .meta({ description: 'Tax amounts to apply to the unit price.' })
    .exactOptional(),
})

export type UnitInvoice = z.infer<typeof UnitInvoiceSchema>

export const ShipmentInvoiceLineItemInvoiceSchema = z.object({
  lineItemId: z
    .string()
    .meta({ description: 'ID of the line item. Either lineItemId or productId must be set.' })
    .exactOptional(),
  productId: z
    .string()
    .meta({
      description:
        'ID of the product. This is the REST ID used in the products service. Either lineItemId or productId must be set.',
    })
    .exactOptional(),
  shipmentUnitIds: z
    .array(z.string())
    .meta({
      description:
        '[required] The shipment unit ID is assigned by the merchant and defines individual quantities within a line item. The same ID can be assigned to units that are the same while units that differ must be assigned a different ID (for example: free or promotional units).',
    })
    .exactOptional(),
  unitInvoice: UnitInvoiceSchema.meta({
    description: '[required] Invoice details for a single unit.',
  }).exactOptional(),
})

export type ShipmentInvoiceLineItemInvoice = z.infer<typeof ShipmentInvoiceLineItemInvoiceSchema>

export const OrderinvoicesCreateChargeInvoiceRequestSchema = z.object({
  invoiceId: z.string().meta({ description: '[required] The ID of the invoice.' }).exactOptional(),
  invoiceSummary: InvoiceSummarySchema.meta({
    description: '[required] Invoice summary.',
  }).exactOptional(),
  lineItemInvoices: z
    .array(ShipmentInvoiceLineItemInvoiceSchema)
    .meta({ description: '[required] Invoice details per line item.' })
    .exactOptional(),
  operationId: z
    .string()
    .meta({
      description:
        '[required] The ID of the operation, unique across all operations for a given order.',
    })
    .exactOptional(),
  shipmentGroupId: z
    .string()
    .meta({
      description:
        '[required] ID of the shipment group. It is assigned by the merchant in the `shipLineItems` method and is used to group multiple line items that have the same kind of shipping charges.',
    })
    .exactOptional(),
})

export type OrderinvoicesCreateChargeInvoiceRequest = z.infer<
  typeof OrderinvoicesCreateChargeInvoiceRequestSchema
>

export const OrderinvoicesCreateChargeInvoiceResponseSchema = z.object({
  executionStatus: z
    .string()
    .meta({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderinvoicesCreateChargeInvoiceResponse`".',
    })
    .exactOptional(),
})

export type OrderinvoicesCreateChargeInvoiceResponse = z.infer<
  typeof OrderinvoicesCreateChargeInvoiceResponseSchema
>

export const OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema = z.object({
  description: z
    .string()
    .meta({ description: 'Optional description of the refund reason.' })
    .exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        '[required] Reason for the refund. Acceptable values are: - "`adjustment`" - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`customerSupportRequested`" - "`deliveredLateByCarrier`" - "`deliveredTooLate`" - "`expiredItem`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`feeAdjustment`" - "`invalidCoupon`" - "`lateShipmentCredit`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceAdjustment`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`promoReallocation`" - "`qualityNotAsExpected`" - "`returnRefundAbuse`" - "`shippingCostAdjustment`" - "`shippingPriceError`" - "`taxAdjustment`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    })
    .exactOptional(),
})

export type OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOption = z.infer<
  typeof OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema
>

export const OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema = z.object({
  description: z
    .string()
    .meta({ description: 'Optional description of the return reason.' })
    .exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        '[required] Reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    })
    .exactOptional(),
})

export type OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOption = z.infer<
  typeof OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema
>

export const ShipmentInvoiceSchema = z.object({
  invoiceSummary: InvoiceSummarySchema.meta({
    description: '[required] Invoice summary.',
  }).exactOptional(),
  lineItemInvoices: z
    .array(ShipmentInvoiceLineItemInvoiceSchema)
    .meta({ description: '[required] Invoice details per line item.' })
    .exactOptional(),
  shipmentGroupId: z
    .string()
    .meta({
      description:
        '[required] ID of the shipment group. It is assigned by the merchant in the `shipLineItems` method and is used to group multiple line items that have the same kind of shipping charges.',
    })
    .exactOptional(),
})

export type ShipmentInvoice = z.infer<typeof ShipmentInvoiceSchema>

export const OrderinvoicesCreateRefundInvoiceRequestSchema = z.object({
  invoiceId: z.string().meta({ description: '[required] The ID of the invoice.' }).exactOptional(),
  operationId: z
    .string()
    .meta({
      description:
        '[required] The ID of the operation, unique across all operations for a given order.',
    })
    .exactOptional(),
  refundOnlyOption: OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema.meta({
    description:
      'Option to create a refund-only invoice. Exactly one of `refundOnlyOption` or `returnOption` must be provided.',
  }).exactOptional(),
  returnOption: OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema.meta({
    description:
      'Option to create an invoice for a refund and mark all items within the invoice as returned. Exactly one of `refundOnlyOption` or `returnOption` must be provided.',
  }).exactOptional(),
  shipmentInvoices: z
    .array(ShipmentInvoiceSchema)
    .meta({ description: 'Invoice details for different shipment groups.' })
    .exactOptional(),
})

export type OrderinvoicesCreateRefundInvoiceRequest = z.infer<
  typeof OrderinvoicesCreateRefundInvoiceRequestSchema
>

export const OrderinvoicesCreateRefundInvoiceResponseSchema = z.object({
  executionStatus: z
    .string()
    .meta({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderinvoicesCreateRefundInvoiceResponse`".',
    })
    .exactOptional(),
})

export type OrderinvoicesCreateRefundInvoiceResponse = z.infer<
  typeof OrderinvoicesCreateRefundInvoiceResponseSchema
>

export const OrderreportsListDisbursementsResponseSchema = z.object({
  disbursements: z
    .array(OrderReportDisbursementSchema)
    .meta({ description: 'The list of disbursements.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreportsListDisbursementsResponse`".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of disbursements.' })
    .exactOptional(),
})

export type OrderreportsListDisbursementsResponse = z.infer<
  typeof OrderreportsListDisbursementsResponseSchema
>

export const OrderreportsListTransactionsResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreportsListTransactionsResponse`".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of transactions.' })
    .exactOptional(),
  transactions: z
    .array(OrderReportTransactionSchema)
    .meta({ description: 'The list of transactions.' })
    .exactOptional(),
})

export type OrderreportsListTransactionsResponse = z.infer<
  typeof OrderreportsListTransactionsResponseSchema
>

export const OrderreturnsAcknowledgeRequestSchema = z.object({
  operationId: z
    .string()
    .meta({
      description:
        '[required] The ID of the operation, unique across all operations for a given order return.',
    })
    .exactOptional(),
})

export type OrderreturnsAcknowledgeRequest = z.infer<typeof OrderreturnsAcknowledgeRequestSchema>

export const OrderreturnsAcknowledgeResponseSchema = z.object({
  executionStatus: z
    .string()
    .meta({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsAcknowledgeResponse`".',
    })
    .exactOptional(),
})

export type OrderreturnsAcknowledgeResponse = z.infer<typeof OrderreturnsAcknowledgeResponseSchema>

export const OrderreturnsLineItemSchema = z.object({
  lineItemId: z
    .string()
    .meta({
      description:
        'The ID of the line item. This value is assigned by Google when an order is created. Either lineItemId or productId is required.',
    })
    .exactOptional(),
  productId: z
    .string()
    .meta({
      description:
        'The ID of the product to cancel. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    })
    .exactOptional(),
  quantity: z.uint32().meta({ description: 'The quantity of this line item.' }).exactOptional(),
})

export type OrderreturnsLineItem = z.infer<typeof OrderreturnsLineItemSchema>

export const OrderreturnsCreateOrderReturnRequestSchema = z.object({
  lineItems: z
    .array(OrderreturnsLineItemSchema)
    .meta({ description: 'The list of line items to return.' })
    .exactOptional(),
  operationId: z
    .string()
    .meta({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    })
    .exactOptional(),
  orderId: z.string().meta({ description: 'The ID of the order.' }).exactOptional(),
  returnMethodType: z
    .string()
    .meta({ description: 'The way of the package being returned.' })
    .exactOptional(),
})

export type OrderreturnsCreateOrderReturnRequest = z.infer<
  typeof OrderreturnsCreateOrderReturnRequestSchema
>

export const OrderreturnsCreateOrderReturnResponseSchema = z.object({
  executionStatus: z
    .string()
    .meta({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsCreateOrderReturnResponse`".',
    })
    .exactOptional(),
  orderReturn: MerchantOrderReturnSchema.meta({
    description: 'Created order return.',
  }).exactOptional(),
})

export type OrderreturnsCreateOrderReturnResponse = z.infer<
  typeof OrderreturnsCreateOrderReturnResponseSchema
>

export const OrderreturnsListResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsListResponse`".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of returns.' })
    .exactOptional(),
  resources: z.array(MerchantOrderReturnSchema).exactOptional(),
})

export type OrderreturnsListResponse = z.infer<typeof OrderreturnsListResponseSchema>

export const OrderreturnsPartialRefundSchema = z.object({
  priceAmount: PriceSchema.meta({
    description:
      'The pre-tax or post-tax amount to be refunded, depending on the location of the order.',
  }).exactOptional(),
  taxAmount: PriceSchema.meta({
    description:
      'Tax amount to be refunded. Note: This has different meaning depending on the location of the order.',
  }).exactOptional(),
})

export type OrderreturnsPartialRefund = z.infer<typeof OrderreturnsPartialRefundSchema>

export const OrderreturnsRefundOperationSchema = z.object({
  fullRefund: z
    .boolean()
    .meta({
      description:
        'If true, the item will be fully refunded. Allowed only when payment_type is FOP. Merchant can choose this refund option to indicate the full remaining amount of corresponding object to be refunded to the customer through FOP.',
    })
    .exactOptional(),
  partialRefund: OrderreturnsPartialRefundSchema.meta({
    description:
      'If this is set, the item will be partially refunded. Merchant can choose this refund option to specify the customized amount that to be refunded to the customer.',
  }).exactOptional(),
  paymentType: z
    .string()
    .meta({
      description: 'The payment way of issuing refund. Default value is ORIGINAL_FOP if not set.',
    })
    .exactOptional(),
  reasonText: z.string().meta({ description: 'The explanation of the reason.' }).exactOptional(),
  returnRefundReason: z
    .string()
    .meta({ description: 'Code of the refund reason.' })
    .exactOptional(),
})

export type OrderreturnsRefundOperation = z.infer<typeof OrderreturnsRefundOperationSchema>

export const OrderreturnsRejectOperationSchema = z.object({
  reason: z.string().meta({ description: 'The reason for the return.' }).exactOptional(),
  reasonText: z.string().meta({ description: 'The explanation of the reason.' }).exactOptional(),
})

export type OrderreturnsRejectOperation = z.infer<typeof OrderreturnsRejectOperationSchema>

export const OrderreturnsReturnItemSchema = z.object({
  refund: OrderreturnsRefundOperationSchema.meta({
    description: 'Refunds the item.',
  }).exactOptional(),
  reject: OrderreturnsRejectOperationSchema.meta({
    description: 'Rejects the item.',
  }).exactOptional(),
  returnItemId: z
    .string()
    .meta({
      description:
        'Unit level ID for the return item. Different units of the same product will have different IDs.',
    })
    .exactOptional(),
})

export type OrderreturnsReturnItem = z.infer<typeof OrderreturnsReturnItemSchema>

export const OrderreturnsProcessRequestSchema = z.object({
  fullChargeReturnShippingCost: z
    .boolean()
    .meta({ description: 'Option to charge the customer return shipping cost.' })
    .exactOptional(),
  operationId: z
    .string()
    .meta({
      description:
        '[required] The ID of the operation, unique across all operations for a given order return.',
    })
    .exactOptional(),
  refundShippingFee: OrderreturnsRefundOperationSchema.meta({
    description: 'Refunds for original shipping fee.',
  }).exactOptional(),
  returnItems: z
    .array(OrderreturnsReturnItemSchema)
    .meta({ description: 'The list of items to return.' })
    .exactOptional(),
})

export type OrderreturnsProcessRequest = z.infer<typeof OrderreturnsProcessRequestSchema>

export const OrderreturnsProcessResponseSchema = z.object({
  executionStatus: z
    .string()
    .meta({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsProcessResponse`".',
    })
    .exactOptional(),
})

export type OrderreturnsProcessResponse = z.infer<typeof OrderreturnsProcessResponseSchema>

export const OrdersAcknowledgeRequestSchema = z.object({
  operationId: z
    .string()
    .meta({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    })
    .exactOptional(),
})

export type OrdersAcknowledgeRequest = z.infer<typeof OrdersAcknowledgeRequestSchema>

export const OrdersAcknowledgeResponseSchema = z.object({
  executionStatus: z
    .string()
    .meta({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersAcknowledgeResponse`".',
    })
    .exactOptional(),
})

export type OrdersAcknowledgeResponse = z.infer<typeof OrdersAcknowledgeResponseSchema>

export const OrdersAdvanceTestOrderResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersAdvanceTestOrderResponse`".',
    })
    .exactOptional(),
})

export type OrdersAdvanceTestOrderResponse = z.infer<typeof OrdersAdvanceTestOrderResponseSchema>

export const OrdersCancelLineItemRequestSchema = z.object({
  lineItemId: z
    .string()
    .meta({
      description: 'The ID of the line item to cancel. Either lineItemId or productId is required.',
    })
    .exactOptional(),
  operationId: z
    .string()
    .meta({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    })
    .exactOptional(),
  productId: z
    .string()
    .meta({
      description:
        'The ID of the product to cancel. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    })
    .exactOptional(),
  quantity: z.uint32().meta({ description: 'The quantity to cancel.' }).exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
    })
    .exactOptional(),
  reasonText: z.string().meta({ description: 'The explanation of the reason.' }).exactOptional(),
})

export type OrdersCancelLineItemRequest = z.infer<typeof OrdersCancelLineItemRequestSchema>

export const OrdersCancelLineItemResponseSchema = z.object({
  executionStatus: z
    .string()
    .meta({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCancelLineItemResponse`".',
    })
    .exactOptional(),
})

export type OrdersCancelLineItemResponse = z.infer<typeof OrdersCancelLineItemResponseSchema>

export const OrdersCancelRequestSchema = z.object({
  operationId: z
    .string()
    .meta({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    })
    .exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
    })
    .exactOptional(),
  reasonText: z.string().meta({ description: 'The explanation of the reason.' }).exactOptional(),
})

export type OrdersCancelRequest = z.infer<typeof OrdersCancelRequestSchema>

export const OrdersCancelResponseSchema = z.object({
  executionStatus: z
    .string()
    .meta({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCancelResponse`".',
    })
    .exactOptional(),
})

export type OrdersCancelResponse = z.infer<typeof OrdersCancelResponseSchema>

export const OrdersCancelTestOrderByCustomerRequestSchema = z.object({
  reason: z
    .string()
    .meta({
      description:
        'The reason for the cancellation. Acceptable values are: - "`changedMind`" - "`orderedWrongItem`" - "`other`" ',
    })
    .exactOptional(),
})

export type OrdersCancelTestOrderByCustomerRequest = z.infer<
  typeof OrdersCancelTestOrderByCustomerRequestSchema
>

export const OrdersCancelTestOrderByCustomerResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCancelTestOrderByCustomerResponse`".',
    })
    .exactOptional(),
})

export type OrdersCancelTestOrderByCustomerResponse = z.infer<
  typeof OrdersCancelTestOrderByCustomerResponseSchema
>

export const TestOrderAddressSchema = z.object({
  country: z
    .string()
    .meta({ description: 'CLDR country code (for example, "US").' })
    .exactOptional(),
  fullAddress: z
    .array(z.string())
    .meta({
      description:
        'Strings representing the lines of the printed label for mailing the order, for example: John Smith 1600 Amphitheatre Parkway Mountain View, CA, 94043 United States ',
    })
    .exactOptional(),
  isPostOfficeBox: z
    .boolean()
    .meta({ description: 'Whether the address is a post office box.' })
    .exactOptional(),
  locality: z
    .string()
    .meta({
      description:
        'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
    })
    .exactOptional(),
  postalCode: z
    .string()
    .meta({ description: 'Postal Code or ZIP (for example, "94043").' })
    .exactOptional(),
  recipientName: z.string().meta({ description: 'Name of the recipient.' }).exactOptional(),
  region: z
    .string()
    .meta({
      description:
        'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
    })
    .exactOptional(),
  streetAddress: z
    .array(z.string())
    .meta({ description: 'Street-level part of the address. Use `\\n` to add a second line.' })
    .exactOptional(),
})

export type TestOrderAddress = z.infer<typeof TestOrderAddressSchema>

export const TestOrderDeliveryDetailsSchema = z.object({
  address: TestOrderAddressSchema.meta({ description: 'The delivery address' }).exactOptional(),
  isScheduledDelivery: z
    .boolean()
    .meta({ description: 'Whether the order is scheduled delivery order.' })
    .exactOptional(),
  phoneNumber: z
    .string()
    .meta({ description: 'The phone number of the person receiving the delivery.' })
    .exactOptional(),
})

export type TestOrderDeliveryDetails = z.infer<typeof TestOrderDeliveryDetailsSchema>

export const TestOrderLineItemProductSchema = z.object({
  brand: z.string().meta({ description: 'Required. Brand of the item.' }).exactOptional(),
  condition: z
    .string()
    .meta({
      description: 'Required. Condition or state of the item. Acceptable values are: - "`new`" ',
    })
    .exactOptional(),
  contentLanguage: z
    .string()
    .meta({
      description:
        'Required. The two-letter ISO 639-1 language code for the item. Acceptable values are: - "`en`" - "`fr`" ',
    })
    .exactOptional(),
  fees: z
    .array(OrderLineItemProductFeeSchema)
    .meta({ description: 'Fees for the item. Optional.' })
    .exactOptional(),
  gtin: z
    .string()
    .meta({ description: 'Global Trade Item Number (GTIN) of the item. Optional.' })
    .exactOptional(),
  imageLink: z
    .string()
    .meta({ description: 'Required. URL of an image of the item.' })
    .exactOptional(),
  itemGroupId: z
    .string()
    .meta({ description: 'Shared identifier for all variants of the same product. Optional.' })
    .exactOptional(),
  mpn: z
    .string()
    .meta({ description: 'Manufacturer Part Number (MPN) of the item. Optional.' })
    .exactOptional(),
  offerId: z.string().meta({ description: 'Required. An identifier of the item.' }).exactOptional(),
  price: PriceSchema.meta({
    description:
      'Required. The price for the product. Tax is automatically calculated for orders where marketplace facilitator tax laws are applicable. Otherwise, tax settings from Merchant Center are applied.',
  }).exactOptional(),
  targetCountry: z
    .string()
    .meta({
      description: 'Required. The CLDR territory code of the target country of the product.',
    })
    .exactOptional(),
  title: z.string().meta({ description: 'Required. The title of the product.' }).exactOptional(),
  variantAttributes: z
    .array(OrderLineItemProductVariantAttributeSchema)
    .meta({ description: 'Variant attributes for the item. Optional.' })
    .exactOptional(),
})

export type TestOrderLineItemProduct = z.infer<typeof TestOrderLineItemProductSchema>

export const TestOrderLineItemSchema = z.object({
  product: TestOrderLineItemProductSchema.meta({
    description: 'Required. Product data from the time of the order placement.',
  }).exactOptional(),
  quantityOrdered: z
    .uint32()
    .meta({ description: 'Required. Number of items ordered.' })
    .exactOptional(),
  returnInfo: OrderLineItemReturnInfoSchema.meta({
    description: 'Required. Details of the return policy for the line item.',
  }).exactOptional(),
  shippingDetails: OrderLineItemShippingDetailsSchema.meta({
    description: 'Required. Details of the requested shipping for the line item.',
  }).exactOptional(),
})

export type TestOrderLineItem = z.infer<typeof TestOrderLineItemSchema>

export const TestOrderPickupDetailsPickupPersonSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Required. Full name of the pickup person.' })
    .exactOptional(),
  phoneNumber: z
    .string()
    .meta({ description: 'Required. The phone number of the person picking up the items.' })
    .exactOptional(),
})

export type TestOrderPickupDetailsPickupPerson = z.infer<
  typeof TestOrderPickupDetailsPickupPersonSchema
>

export const TestOrderPickupDetailsSchema = z.object({
  locationCode: z
    .string()
    .meta({ description: 'Required. Code of the location defined by provider or merchant.' })
    .exactOptional(),
  pickupLocationAddress: TestOrderAddressSchema.meta({
    description: 'Required. Pickup location address.',
  }).exactOptional(),
  pickupLocationType: z
    .string()
    .meta({
      description:
        'Pickup location type. Acceptable values are: - "`locker`" - "`store`" - "`curbside`" ',
    })
    .exactOptional(),
  pickupPersons: z
    .array(TestOrderPickupDetailsPickupPersonSchema)
    .meta({ description: 'Required. all pickup persons set by users.' })
    .exactOptional(),
})

export type TestOrderPickupDetails = z.infer<typeof TestOrderPickupDetailsSchema>

export const TestOrderSchema = z.object({
  deliveryDetails: TestOrderDeliveryDetailsSchema.meta({
    description: 'Overrides the predefined delivery details if provided.',
  }).exactOptional(),
  enableOrderinvoices: z
    .boolean()
    .meta({ description: 'Whether the orderinvoices service should support this order.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#testOrder`"',
    })
    .exactOptional(),
  lineItems: z
    .array(TestOrderLineItemSchema)
    .meta({
      description:
        'Required. Line items that are ordered. At least one line item must be provided.',
    })
    .exactOptional(),
  notificationMode: z.string().meta({ description: 'Restricted. Do not use.' }).exactOptional(),
  pickupDetails: TestOrderPickupDetailsSchema.meta({
    description: 'Overrides the predefined pickup details if provided.',
  }).exactOptional(),
  predefinedBillingAddress: z
    .string()
    .meta({
      description:
        'Required. The billing address. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
    })
    .exactOptional(),
  predefinedDeliveryAddress: z
    .string()
    .meta({
      description:
        'Required. Identifier of one of the predefined delivery addresses for the delivery. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
    })
    .exactOptional(),
  predefinedEmail: z
    .string()
    .meta({
      description:
        'Required. Email address of the customer. Acceptable values are: - "`pog.dwight.schrute@gmail.com`" - "`pog.jim.halpert@gmail.com`" - "`penpog.pam.beesly@gmail.comding`" ',
    })
    .exactOptional(),
  predefinedPickupDetails: z
    .string()
    .meta({
      description:
        'Identifier of one of the predefined pickup details. Required for orders containing line items with shipping type `pickup`. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
    })
    .exactOptional(),
  promotions: z
    .array(OrderPromotionSchema)
    .meta({ description: 'Promotions associated with the order.' })
    .exactOptional(),
  shippingCost: PriceSchema.meta({
    description:
      'Required. The price of shipping for all items. Shipping tax is automatically calculated for orders where marketplace facilitator tax laws are applicable. Otherwise, tax settings from Merchant Center are applied. Note that shipping is not taxed in certain states.',
  }).exactOptional(),
  shippingOption: z
    .string()
    .meta({
      description:
        'Required. The requested shipping option. Acceptable values are: - "`economy`" - "`expedited`" - "`oneDay`" - "`sameDay`" - "`standard`" - "`twoDay`" ',
    })
    .exactOptional(),
})

export type TestOrder = z.infer<typeof TestOrderSchema>

export const OrdersCreateTestOrderRequestSchema = z.object({
  country: z
    .string()
    .meta({
      description:
        'The CLDR territory code of the country of the test order to create. Affects the currency and addresses of orders created through `template_name`, or the addresses of orders created through `test_order`. Acceptable values are: - "`US`" - "`FR`" Defaults to "`US`".',
    })
    .exactOptional(),
  templateName: z
    .string()
    .meta({
      description:
        'The test order template to use. Specify as an alternative to `testOrder` as a shortcut for retrieving a template and then creating an order using that template. Acceptable values are: - "`template1`" - "`template1a`" - "`template1b`" - "`template2`" - "`template3`" ',
    })
    .exactOptional(),
  testOrder: TestOrderSchema.meta({ description: 'The test order to create.' }).exactOptional(),
})

export type OrdersCreateTestOrderRequest = z.infer<typeof OrdersCreateTestOrderRequestSchema>

export const OrdersCreateTestOrderResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCreateTestOrderResponse`".',
    })
    .exactOptional(),
  orderId: z
    .string()
    .meta({ description: 'The ID of the newly created test order.' })
    .exactOptional(),
})

export type OrdersCreateTestOrderResponse = z.infer<typeof OrdersCreateTestOrderResponseSchema>

export const OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema = z.object({
  lineItemId: z
    .string()
    .meta({ description: 'The ID of the line item to return.' })
    .exactOptional(),
  quantity: z.uint32().meta({ description: 'Quantity that is returned.' }).exactOptional(),
})

export type OrdersCustomBatchRequestEntryCreateTestReturnReturnItem = z.infer<
  typeof OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema
>

export const OrdersCreateTestReturnRequestSchema = z.object({
  items: z
    .array(OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema)
    .meta({ description: 'Returned items.' })
    .exactOptional(),
})

export type OrdersCreateTestReturnRequest = z.infer<typeof OrdersCreateTestReturnRequestSchema>

export const OrdersCreateTestReturnResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCreateTestReturnResponse`".',
    })
    .exactOptional(),
  returnId: z
    .string()
    .meta({ description: 'The ID of the newly created test order return.' })
    .exactOptional(),
})

export type OrdersCreateTestReturnResponse = z.infer<typeof OrdersCreateTestReturnResponseSchema>

export const OrdersCustomBatchRequestEntryRefundItemItemSchema = z.object({
  amount: MonetaryAmountSchema.meta({
    description:
      'The total amount that is refunded. (for example, refunding $5 each for 2 products should be done by setting quantity to 2 and amount to 10$) In case of multiple refunds, this should be the amount you currently want to refund to the customer.',
  }).exactOptional(),
  fullRefund: z
    .boolean()
    .meta({
      description:
        "If true, the full item will be refunded. If this is true, amount shouldn't be provided and will be ignored.",
    })
    .exactOptional(),
  lineItemId: z
    .string()
    .meta({ description: 'The ID of the line item. Either lineItemId or productId is required.' })
    .exactOptional(),
  productId: z
    .string()
    .meta({
      description:
        'The ID of the product. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    })
    .exactOptional(),
  quantity: z
    .int32()
    .meta({ description: 'The number of products that are refunded.' })
    .exactOptional(),
})

export type OrdersCustomBatchRequestEntryRefundItemItem = z.infer<
  typeof OrdersCustomBatchRequestEntryRefundItemItemSchema
>

export const OrdersCustomBatchRequestEntryRefundItemShippingSchema = z.object({
  amount: PriceSchema.meta({
    description:
      'The amount that is refunded. If this is not the first refund for the shipment, this should be the newly refunded amount.',
  }).exactOptional(),
  fullRefund: z
    .boolean()
    .meta({
      description:
        "If set to true, all shipping costs for the order will be refunded. If this is true, amount shouldn't be provided and will be ignored. If set to false, submit the amount of the partial shipping refund, excluding the shipping tax. The shipping tax is calculated and handled on Google's side.",
    })
    .exactOptional(),
})

export type OrdersCustomBatchRequestEntryRefundItemShipping = z.infer<
  typeof OrdersCustomBatchRequestEntryRefundItemShippingSchema
>

export const OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema = z.object({
  carrier: z
    .string()
    .meta({
      description:
        'The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
    })
    .exactOptional(),
  shipmentId: z
    .string()
    .meta({
      description:
        'Required. The ID of the shipment. This is assigned by the merchant and is unique to each shipment.',
    })
    .exactOptional(),
  trackingId: z.string().meta({ description: 'The tracking ID for the shipment.' }).exactOptional(),
})

export type OrdersCustomBatchRequestEntryShipLineItemsShipmentInfo = z.infer<
  typeof OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema
>

export const OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema = z
  .object({
    carrierPhoneNumber: z
      .string()
      .meta({
        description:
          'The phone number of the carrier fulfilling the delivery. The phone number should be formatted as the international notation in',
      })
      .exactOptional(),
    scheduledDate: z
      .string()
      .meta({ description: 'The date a shipment is scheduled for delivery, in ISO 8601 format.' })
      .exactOptional(),
  })
  .meta({ description: 'ScheduledDeliveryDetails used to update the scheduled delivery order.' })

export type OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetails = z.infer<
  typeof OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema
>

export const OrdersGetByMerchantOrderIdResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersGetByMerchantOrderIdResponse`".',
    })
    .exactOptional(),
  order: OrderSchema.meta({ description: 'The requested order.' }).exactOptional(),
})

export type OrdersGetByMerchantOrderIdResponse = z.infer<
  typeof OrdersGetByMerchantOrderIdResponseSchema
>

export const OrdersGetTestOrderTemplateResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersGetTestOrderTemplateResponse`".',
    })
    .exactOptional(),
  template: TestOrderSchema.meta({
    description: 'The requested test order template.',
  }).exactOptional(),
})

export type OrdersGetTestOrderTemplateResponse = z.infer<
  typeof OrdersGetTestOrderTemplateResponseSchema
>

export const OrdersInStoreRefundLineItemRequestSchema = z.object({
  lineItemId: z
    .string()
    .meta({
      description: 'The ID of the line item to return. Either lineItemId or productId is required.',
    })
    .exactOptional(),
  operationId: z
    .string()
    .meta({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    })
    .exactOptional(),
  priceAmount: PriceSchema.meta({
    description:
      'The amount to be refunded. This may be pre-tax or post-tax depending on the location of the order. Required.',
  }).exactOptional(),
  productId: z
    .string()
    .meta({
      description:
        'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    })
    .exactOptional(),
  quantity: z.uint32().meta({ description: 'The quantity to return and refund.' }).exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    })
    .exactOptional(),
  reasonText: z.string().meta({ description: 'The explanation of the reason.' }).exactOptional(),
  taxAmount: PriceSchema.meta({
    description: 'The amount of tax to be refunded. Required.',
  }).exactOptional(),
})

export type OrdersInStoreRefundLineItemRequest = z.infer<
  typeof OrdersInStoreRefundLineItemRequestSchema
>

export const OrdersInStoreRefundLineItemResponseSchema = z.object({
  executionStatus: z
    .string()
    .meta({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersInStoreRefundLineItemResponse`".',
    })
    .exactOptional(),
})

export type OrdersInStoreRefundLineItemResponse = z.infer<
  typeof OrdersInStoreRefundLineItemResponseSchema
>

export const OrdersListResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersListResponse`".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of orders.' })
    .exactOptional(),
  resources: z.array(OrderSchema).exactOptional(),
})

export type OrdersListResponse = z.infer<typeof OrdersListResponseSchema>

export const OrdersRefundItemRequestSchema = z.object({
  items: z
    .array(OrdersCustomBatchRequestEntryRefundItemItemSchema)
    .meta({
      description:
        'The items that are refunded. Either Item or Shipping must be provided in the request.',
    })
    .exactOptional(),
  operationId: z
    .string()
    .meta({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    })
    .exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        'The reason for the refund. Acceptable values are: - "`shippingCostAdjustment`" - "`priceAdjustment`" - "`taxAdjustment`" - "`feeAdjustment`" - "`courtesyAdjustment`" - "`adjustment`" - "`customerCancelled`" - "`noInventory`" - "`productNotAsDescribed`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" - "`lateShipmentCredit`" - "`deliveredLateByCarrier`" - "`productArrivedDamaged`" ',
    })
    .exactOptional(),
  reasonText: z.string().meta({ description: 'The explanation of the reason.' }).exactOptional(),
  shipping: OrdersCustomBatchRequestEntryRefundItemShippingSchema.meta({
    description:
      'The refund on shipping. Optional, but either Item or Shipping must be provided in the request.',
  }).exactOptional(),
})

export type OrdersRefundItemRequest = z.infer<typeof OrdersRefundItemRequestSchema>

export const OrdersRefundItemResponseSchema = z.object({
  executionStatus: z
    .string()
    .meta({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersRefundItemResponse`".',
    })
    .exactOptional(),
})

export type OrdersRefundItemResponse = z.infer<typeof OrdersRefundItemResponseSchema>

export const OrdersRefundOrderRequestSchema = z.object({
  amount: MonetaryAmountSchema.meta({
    description:
      'The amount that is refunded. If this is not the first refund for the order, this should be the newly refunded amount.',
  }).exactOptional(),
  fullRefund: z
    .boolean()
    .meta({
      description:
        "If true, the full order will be refunded, including shipping. If this is true, amount shouldn't be provided and will be ignored.",
    })
    .exactOptional(),
  operationId: z
    .string()
    .meta({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    })
    .exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        'The reason for the refund. Acceptable values are: - "`courtesyAdjustment`" - "`other`" ',
    })
    .exactOptional(),
  reasonText: z.string().meta({ description: 'The explanation of the reason.' }).exactOptional(),
})

export type OrdersRefundOrderRequest = z.infer<typeof OrdersRefundOrderRequestSchema>

export const OrdersRefundOrderResponseSchema = z.object({
  executionStatus: z
    .string()
    .meta({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersRefundOrderResponse`".',
    })
    .exactOptional(),
})

export type OrdersRefundOrderResponse = z.infer<typeof OrdersRefundOrderResponseSchema>

export const OrdersRejectReturnLineItemRequestSchema = z.object({
  lineItemId: z
    .string()
    .meta({
      description: 'The ID of the line item to return. Either lineItemId or productId is required.',
    })
    .exactOptional(),
  operationId: z
    .string()
    .meta({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    })
    .exactOptional(),
  productId: z
    .string()
    .meta({
      description:
        'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    })
    .exactOptional(),
  quantity: z.uint32().meta({ description: 'The quantity to return and refund.' }).exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        'The reason for the return. Acceptable values are: - "`damagedOrUsed`" - "`missingComponent`" - "`notEligible`" - "`other`" - "`outOfReturnWindow`" ',
    })
    .exactOptional(),
  reasonText: z.string().meta({ description: 'The explanation of the reason.' }).exactOptional(),
})

export type OrdersRejectReturnLineItemRequest = z.infer<
  typeof OrdersRejectReturnLineItemRequestSchema
>

export const OrdersRejectReturnLineItemResponseSchema = z.object({
  executionStatus: z
    .string()
    .meta({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersRejectReturnLineItemResponse`".',
    })
    .exactOptional(),
})

export type OrdersRejectReturnLineItemResponse = z.infer<
  typeof OrdersRejectReturnLineItemResponseSchema
>

export const OrdersReturnRefundLineItemRequestSchema = z.object({
  lineItemId: z
    .string()
    .meta({
      description: 'The ID of the line item to return. Either lineItemId or productId is required.',
    })
    .exactOptional(),
  operationId: z
    .string()
    .meta({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    })
    .exactOptional(),
  priceAmount: PriceSchema.meta({
    description:
      'The amount to be refunded. This may be pre-tax or post-tax depending on the location of the order. If omitted, refundless return is assumed.',
  }).exactOptional(),
  productId: z
    .string()
    .meta({
      description:
        'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    })
    .exactOptional(),
  quantity: z
    .uint32()
    .meta({ description: 'The quantity to return and refund. Quantity is required.' })
    .exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    })
    .exactOptional(),
  reasonText: z.string().meta({ description: 'The explanation of the reason.' }).exactOptional(),
  taxAmount: PriceSchema.meta({
    description:
      'The amount of tax to be refunded. Optional, but if filled, then priceAmount must be set. Calculated automatically if not provided.',
  }).exactOptional(),
})

export type OrdersReturnRefundLineItemRequest = z.infer<
  typeof OrdersReturnRefundLineItemRequestSchema
>

export const OrdersReturnRefundLineItemResponseSchema = z.object({
  executionStatus: z
    .string()
    .meta({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersReturnRefundLineItemResponse`".',
    })
    .exactOptional(),
})

export type OrdersReturnRefundLineItemResponse = z.infer<
  typeof OrdersReturnRefundLineItemResponseSchema
>

export const OrdersSetLineItemMetadataRequestSchema = z.object({
  annotations: z.array(OrderMerchantProvidedAnnotationSchema).exactOptional(),
  lineItemId: z
    .string()
    .meta({
      description:
        'The ID of the line item to set metadata. Either lineItemId or productId is required.',
    })
    .exactOptional(),
  operationId: z
    .string()
    .meta({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    })
    .exactOptional(),
  productId: z
    .string()
    .meta({
      description:
        'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    })
    .exactOptional(),
})

export type OrdersSetLineItemMetadataRequest = z.infer<
  typeof OrdersSetLineItemMetadataRequestSchema
>

export const OrdersSetLineItemMetadataResponseSchema = z.object({
  executionStatus: z
    .string()
    .meta({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersSetLineItemMetadataResponse`".',
    })
    .exactOptional(),
})

export type OrdersSetLineItemMetadataResponse = z.infer<
  typeof OrdersSetLineItemMetadataResponseSchema
>

export const OrdersShipLineItemsRequestSchema = z.object({
  lineItems: z
    .array(OrderShipmentLineItemShipmentSchema)
    .meta({ description: 'Line items to ship.' })
    .exactOptional(),
  operationId: z
    .string()
    .meta({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    })
    .exactOptional(),
  shipmentGroupId: z
    .string()
    .meta({
      description:
        'ID of the shipment group. Required for orders that use the orderinvoices service.',
    })
    .exactOptional(),
  shipmentInfos: z
    .array(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema)
    .meta({
      description:
        'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
    })
    .exactOptional(),
})

export type OrdersShipLineItemsRequest = z.infer<typeof OrdersShipLineItemsRequestSchema>

export const OrdersShipLineItemsResponseSchema = z.object({
  executionStatus: z
    .string()
    .meta({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersShipLineItemsResponse`".',
    })
    .exactOptional(),
})

export type OrdersShipLineItemsResponse = z.infer<typeof OrdersShipLineItemsResponseSchema>

export const OrdersUpdateLineItemShippingDetailsRequestSchema = z.object({
  deliverByDate: z
    .string()
    .meta({
      description:
        "Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can't be a date in the past.",
    })
    .exactOptional(),
  lineItemId: z
    .string()
    .meta({
      description:
        'The ID of the line item to set metadata. Either lineItemId or productId is required.',
    })
    .exactOptional(),
  operationId: z
    .string()
    .meta({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    })
    .exactOptional(),
  productId: z
    .string()
    .meta({
      description:
        'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    })
    .exactOptional(),
  shipByDate: z
    .string()
    .meta({
      description:
        "Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can't be a date in the past.",
    })
    .exactOptional(),
})

export type OrdersUpdateLineItemShippingDetailsRequest = z.infer<
  typeof OrdersUpdateLineItemShippingDetailsRequestSchema
>

export const OrdersUpdateLineItemShippingDetailsResponseSchema = z.object({
  executionStatus: z
    .string()
    .meta({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersUpdateLineItemShippingDetailsResponse`".',
    })
    .exactOptional(),
})

export type OrdersUpdateLineItemShippingDetailsResponse = z.infer<
  typeof OrdersUpdateLineItemShippingDetailsResponseSchema
>

export const OrdersUpdateMerchantOrderIdRequestSchema = z.object({
  merchantOrderId: z
    .string()
    .meta({
      description:
        'The merchant order id to be assigned to the order. Must be unique per merchant.',
    })
    .exactOptional(),
  operationId: z
    .string()
    .meta({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    })
    .exactOptional(),
})

export type OrdersUpdateMerchantOrderIdRequest = z.infer<
  typeof OrdersUpdateMerchantOrderIdRequestSchema
>

export const OrdersUpdateMerchantOrderIdResponseSchema = z.object({
  executionStatus: z
    .string()
    .meta({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersUpdateMerchantOrderIdResponse`".',
    })
    .exactOptional(),
})

export type OrdersUpdateMerchantOrderIdResponse = z.infer<
  typeof OrdersUpdateMerchantOrderIdResponseSchema
>

export const OrdersUpdateShipmentRequestSchema = z.object({
  carrier: z
    .string()
    .meta({
      description:
        'The carrier handling the shipment. Not updated if missing. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
    })
    .exactOptional(),
  deliveryDate: z
    .string()
    .meta({
      description:
        'Date on which the shipment has been delivered, in ISO 8601 format. Optional and can be provided only if `status` is `delivered`.',
    })
    .exactOptional(),
  lastPickupDate: z
    .string()
    .meta({
      description:
        'Date after which the pickup will expire, in ISO 8601 format. Required only when order is buy-online-pickup-in-store(BOPIS) and `status` is `ready for pickup`.',
    })
    .exactOptional(),
  operationId: z
    .string()
    .meta({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    })
    .exactOptional(),
  readyPickupDate: z
    .string()
    .meta({
      description:
        'Date on which the shipment has been ready for pickup, in ISO 8601 format. Optional and can be provided only if `status` is `ready for pickup`.',
    })
    .exactOptional(),
  scheduledDeliveryDetails:
    OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema.meta({
      description: 'Delivery details of the shipment if scheduling is needed.',
    }).exactOptional(),
  shipmentId: z.string().meta({ description: 'The ID of the shipment.' }).exactOptional(),
  status: z
    .string()
    .meta({
      description:
        'New status for the shipment. Not updated if missing. Acceptable values are: - "`delivered`" - "`undeliverable`" - "`readyForPickup`" ',
    })
    .exactOptional(),
  trackingId: z
    .string()
    .meta({ description: 'The tracking ID for the shipment. Not updated if missing.' })
    .exactOptional(),
  undeliveredDate: z
    .string()
    .meta({
      description:
        'Date on which the shipment has been undeliverable, in ISO 8601 format. Optional and can be provided only if `status` is `undeliverable`.',
    })
    .exactOptional(),
})

export type OrdersUpdateShipmentRequest = z.infer<typeof OrdersUpdateShipmentRequestSchema>

export const OrdersUpdateShipmentResponseSchema = z.object({
  executionStatus: z
    .string()
    .meta({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersUpdateShipmentResponse`".',
    })
    .exactOptional(),
})

export type OrdersUpdateShipmentResponse = z.infer<typeof OrdersUpdateShipmentResponseSchema>

export const PauseBuyOnGoogleProgramRequestSchema = z
  .object({})
  .meta({ description: 'Request message for the PauseProgram method.' })

export type PauseBuyOnGoogleProgramRequest = z.infer<typeof PauseBuyOnGoogleProgramRequestSchema>

export const PickupCarrierServiceSchema = z.object({
  carrierName: z
    .string()
    .meta({ description: 'The name of the pickup carrier (for example, `"UPS"`). Required.' })
    .exactOptional(),
  serviceName: z
    .string()
    .meta({
      description: 'The name of the pickup service (for example, `"Access point"`). Required.',
    })
    .exactOptional(),
})

export type PickupCarrierService = z.infer<typeof PickupCarrierServiceSchema>

export const PickupServicesPickupServiceSchema = z.object({
  carrierName: z
    .string()
    .meta({ description: 'The name of the carrier (for example, `"UPS"`). Always present.' })
    .exactOptional(),
  country: z
    .string()
    .meta({
      description: 'The CLDR country code of the carrier (for example, "US"). Always present.',
    })
    .exactOptional(),
  serviceName: z
    .string()
    .meta({
      description:
        'The name of the pickup service (for example, `"Access point"`). Always present.',
    })
    .exactOptional(),
})

export type PickupServicesPickupService = z.infer<typeof PickupServicesPickupServiceSchema>

export const PosInventorySchema = z
  .object({
    contentLanguage: z
      .string()
      .meta({ description: 'Required. The two-letter ISO 639-1 language code for the item.' })
      .exactOptional(),
    gtin: z.string().meta({ description: 'Global Trade Item Number.' }).exactOptional(),
    itemId: z
      .string()
      .meta({ description: 'Required. A unique identifier for the item.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#posInventory`"',
      })
      .exactOptional(),
    price: PriceSchema.meta({
      description: 'Required. The current price of the item.',
    }).exactOptional(),
    quantity: z
      .string()
      .meta({ description: 'Required. The available quantity of the item.' })
      .exactOptional(),
    storeCode: z
      .string()
      .meta({
        description:
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
      })
      .exactOptional(),
    targetCountry: z
      .string()
      .meta({ description: 'Required. The CLDR territory code for the item.' })
      .exactOptional(),
    timestamp: z
      .string()
      .meta({ description: 'Required. The inventory timestamp, in ISO 8601 format.' })
      .exactOptional(),
  })
  .meta({ description: 'The absolute quantity of an item available at the given store.' })

export type PosInventory = z.infer<typeof PosInventorySchema>

export const PosSaleSchema = z
  .object({
    contentLanguage: z
      .string()
      .meta({ description: 'Required. The two-letter ISO 639-1 language code for the item.' })
      .exactOptional(),
    gtin: z.string().meta({ description: 'Global Trade Item Number.' }).exactOptional(),
    itemId: z
      .string()
      .meta({ description: 'Required. A unique identifier for the item.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#posSale`"',
      })
      .exactOptional(),
    price: PriceSchema.meta({ description: 'Required. The price of the item.' }).exactOptional(),
    quantity: z
      .string()
      .meta({
        description:
          'Required. The relative change of the available quantity. Negative for items returned.',
      })
      .exactOptional(),
    saleId: z
      .string()
      .meta({ description: 'A unique ID to group items from the same sale event.' })
      .exactOptional(),
    storeCode: z
      .string()
      .meta({
        description:
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
      })
      .exactOptional(),
    targetCountry: z
      .string()
      .meta({ description: 'Required. The CLDR territory code for the item.' })
      .exactOptional(),
    timestamp: z
      .string()
      .meta({ description: 'Required. The inventory timestamp, in ISO 8601 format.' })
      .exactOptional(),
  })
  .meta({ description: 'The change of the available quantity of an item at the given store.' })

export type PosSale = z.infer<typeof PosSaleSchema>

export const PosStoreSchema = z
  .object({
    gcidCategory: z
      .array(z.string())
      .meta({ description: 'The business type of the store.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#posStore`"',
      })
      .exactOptional(),
    phoneNumber: z.string().meta({ description: 'The store phone number.' }).exactOptional(),
    placeId: z
      .string()
      .meta({ description: 'The Google Place Id of the store location.' })
      .exactOptional(),
    storeAddress: z
      .string()
      .meta({ description: 'Required. The street address of the store.' })
      .exactOptional(),
    storeCode: z
      .string()
      .meta({ description: 'Required. A store identifier that is unique for the given merchant.' })
      .exactOptional(),
    storeName: z.string().meta({ description: 'The merchant or store name.' }).exactOptional(),
    websiteUrl: z
      .string()
      .meta({ description: 'The website url for the store or merchant.' })
      .exactOptional(),
  })
  .meta({ description: 'Store resource.' })

export type PosStore = z.infer<typeof PosStoreSchema>

export const PosCustomBatchRequestEntrySchema = z.object({
  batchId: z
    .uint32()
    .meta({ description: 'An entry ID, unique within the batch request.' })
    .exactOptional(),
  inventory: PosInventorySchema.meta({
    description: 'The inventory to submit. This should be set only if the method is `inventory`.',
  }).exactOptional(),
  merchantId: z.string().meta({ description: 'The ID of the POS data provider.' }).exactOptional(),
  method: z
    .string()
    .meta({
      description:
        'The method of the batch entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" - "`inventory`" - "`sale`" ',
    })
    .exactOptional(),
  sale: PosSaleSchema.meta({
    description: 'The sale information to submit. This should be set only if the method is `sale`.',
  }).exactOptional(),
  store: PosStoreSchema.meta({
    description:
      'The store information to submit. This should be set only if the method is `insert`.',
  }).exactOptional(),
  storeCode: z
    .string()
    .meta({
      description: 'The store code. This should be set only if the method is `delete` or `get`.',
    })
    .exactOptional(),
  targetMerchantId: z
    .string()
    .meta({ description: 'The ID of the account for which to get/submit data.' })
    .exactOptional(),
})

export type PosCustomBatchRequestEntry = z.infer<typeof PosCustomBatchRequestEntrySchema>

export const PosCustomBatchRequestSchema = z.object({
  entries: z
    .array(PosCustomBatchRequestEntrySchema)
    .meta({ description: 'The request entries to be processed in the batch.' })
    .exactOptional(),
})

export type PosCustomBatchRequest = z.infer<typeof PosCustomBatchRequestSchema>

export const PosCustomBatchResponseEntrySchema = z.object({
  batchId: z
    .uint32()
    .meta({ description: 'The ID of the request entry to which this entry responds.' })
    .exactOptional(),
  errors: ErrorsSchema.meta({
    description: 'A list of errors defined if, and only if, the request failed.',
  }).exactOptional(),
  inventory: PosInventorySchema.meta({
    description: 'The updated inventory information.',
  }).exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#posCustomBatchResponseEntry`"',
    })
    .exactOptional(),
  sale: PosSaleSchema.meta({ description: 'The updated sale information.' }).exactOptional(),
  store: PosStoreSchema.meta({
    description: 'The retrieved or updated store information.',
  }).exactOptional(),
})

export type PosCustomBatchResponseEntry = z.infer<typeof PosCustomBatchResponseEntrySchema>

export const PosCustomBatchResponseSchema = z.object({
  entries: z
    .array(PosCustomBatchResponseEntrySchema)
    .meta({ description: 'The result of the execution of the batch requests.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#posCustomBatchResponse`".',
    })
    .exactOptional(),
})

export type PosCustomBatchResponse = z.infer<typeof PosCustomBatchResponseSchema>

export const PosInventoryRequestSchema = z.object({
  contentLanguage: z
    .string()
    .meta({ description: 'Required. The two-letter ISO 639-1 language code for the item.' })
    .exactOptional(),
  gtin: z.string().meta({ description: 'Global Trade Item Number.' }).exactOptional(),
  itemId: z
    .string()
    .meta({ description: 'Required. A unique identifier for the item.' })
    .exactOptional(),
  price: PriceSchema.meta({
    description: 'Required. The current price of the item.',
  }).exactOptional(),
  quantity: z
    .string()
    .meta({ description: 'Required. The available quantity of the item.' })
    .exactOptional(),
  storeCode: z
    .string()
    .meta({
      description:
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
    })
    .exactOptional(),
  targetCountry: z
    .string()
    .meta({ description: 'Required. The CLDR territory code for the item.' })
    .exactOptional(),
  timestamp: z
    .string()
    .meta({ description: 'Required. The inventory timestamp, in ISO 8601 format.' })
    .exactOptional(),
})

export type PosInventoryRequest = z.infer<typeof PosInventoryRequestSchema>

export const PosInventoryResponseSchema = z.object({
  contentLanguage: z
    .string()
    .meta({ description: 'Required. The two-letter ISO 639-1 language code for the item.' })
    .exactOptional(),
  gtin: z.string().meta({ description: 'Global Trade Item Number.' }).exactOptional(),
  itemId: z
    .string()
    .meta({ description: 'Required. A unique identifier for the item.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#posInventoryResponse`".',
    })
    .exactOptional(),
  price: PriceSchema.meta({
    description: 'Required. The current price of the item.',
  }).exactOptional(),
  quantity: z
    .string()
    .meta({ description: 'Required. The available quantity of the item.' })
    .exactOptional(),
  storeCode: z
    .string()
    .meta({
      description:
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
    })
    .exactOptional(),
  targetCountry: z
    .string()
    .meta({ description: 'Required. The CLDR territory code for the item.' })
    .exactOptional(),
  timestamp: z
    .string()
    .meta({ description: 'Required. The inventory timestamp, in ISO 8601 format.' })
    .exactOptional(),
})

export type PosInventoryResponse = z.infer<typeof PosInventoryResponseSchema>

export const PosListResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#posListResponse`".',
    })
    .exactOptional(),
  resources: z.array(PosStoreSchema).exactOptional(),
})

export type PosListResponse = z.infer<typeof PosListResponseSchema>

export const PosSaleRequestSchema = z.object({
  contentLanguage: z
    .string()
    .meta({ description: 'Required. The two-letter ISO 639-1 language code for the item.' })
    .exactOptional(),
  gtin: z.string().meta({ description: 'Global Trade Item Number.' }).exactOptional(),
  itemId: z
    .string()
    .meta({ description: 'Required. A unique identifier for the item.' })
    .exactOptional(),
  price: PriceSchema.meta({ description: 'Required. The price of the item.' }).exactOptional(),
  quantity: z
    .string()
    .meta({
      description:
        'Required. The relative change of the available quantity. Negative for items returned.',
    })
    .exactOptional(),
  saleId: z
    .string()
    .meta({ description: 'A unique ID to group items from the same sale event.' })
    .exactOptional(),
  storeCode: z
    .string()
    .meta({
      description:
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
    })
    .exactOptional(),
  targetCountry: z
    .string()
    .meta({ description: 'Required. The CLDR territory code for the item.' })
    .exactOptional(),
  timestamp: z
    .string()
    .meta({ description: 'Required. The inventory timestamp, in ISO 8601 format.' })
    .exactOptional(),
})

export type PosSaleRequest = z.infer<typeof PosSaleRequestSchema>

export const PosSaleResponseSchema = z.object({
  contentLanguage: z
    .string()
    .meta({ description: 'Required. The two-letter ISO 639-1 language code for the item.' })
    .exactOptional(),
  gtin: z.string().meta({ description: 'Global Trade Item Number.' }).exactOptional(),
  itemId: z
    .string()
    .meta({ description: 'Required. A unique identifier for the item.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#posSaleResponse`".',
    })
    .exactOptional(),
  price: PriceSchema.meta({ description: 'Required. The price of the item.' }).exactOptional(),
  quantity: z
    .string()
    .meta({
      description:
        'Required. The relative change of the available quantity. Negative for items returned.',
    })
    .exactOptional(),
  saleId: z
    .string()
    .meta({ description: 'A unique ID to group items from the same sale event.' })
    .exactOptional(),
  storeCode: z
    .string()
    .meta({
      description:
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
    })
    .exactOptional(),
  targetCountry: z
    .string()
    .meta({ description: 'Required. The CLDR territory code for the item.' })
    .exactOptional(),
  timestamp: z
    .string()
    .meta({ description: 'Required. The inventory timestamp, in ISO 8601 format.' })
    .exactOptional(),
})

export type PosSaleResponse = z.infer<typeof PosSaleResponseSchema>

export const PostalCodeRangeSchema = z.object({
  postalCodeRangeBegin: z
    .string()
    .meta({
      description:
        'A postal code or a pattern of the form `prefix*` denoting the inclusive lower bound of the range defining the area. Examples values: `"94108"`, `"9410*"`, `"9*"`. Required.',
    })
    .exactOptional(),
  postalCodeRangeEnd: z
    .string()
    .meta({
      description:
        'A postal code or a pattern of the form `prefix*` denoting the inclusive upper bound of the range defining the area. It must have the same length as `postalCodeRangeBegin`: if `postalCodeRangeBegin` is a postal code then `postalCodeRangeEnd` must be a postal code too; if `postalCodeRangeBegin` is a pattern then `postalCodeRangeEnd` must be a pattern with the same prefix length. Optional: if not set, then the area is defined as being all the postal codes matching `postalCodeRangeBegin`.',
    })
    .exactOptional(),
})

export type PostalCodeRange = z.infer<typeof PostalCodeRangeSchema>

export const PostalCodeGroupSchema = z.object({
  country: z
    .string()
    .meta({
      description:
        'The CLDR territory code of the country the postal code group applies to. Required.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the postal code group, referred to in headers. Required.' })
    .exactOptional(),
  postalCodeRanges: z
    .array(PostalCodeRangeSchema)
    .meta({ description: 'A range of postal codes. Required.' })
    .exactOptional(),
})

export type PostalCodeGroup = z.infer<typeof PostalCodeGroupSchema>

export const PriceCompetitivenessSchema = z
  .object({
    benchmarkPriceCurrencyCode: z
      .string()
      .meta({ description: 'The price benchmark currency (ISO 4217 code).' })
      .exactOptional(),
    benchmarkPriceMicros: z
      .string()
      .meta({
        description:
          "The latest available price benchmark in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) for the product's catalog in the benchmark country.",
      })
      .exactOptional(),
    countryCode: z
      .string()
      .meta({ description: 'The country of the price benchmark (ISO 3166 code).' })
      .exactOptional(),
  })
  .meta({
    description:
      'Price competitiveness fields requested by the merchant in the query. Field values are only set if the merchant queries `PriceCompetitivenessProductView`. https://support.google.com/merchants/answer/9626903',
  })

export type PriceCompetitiveness = z.infer<typeof PriceCompetitivenessSchema>

export const PriceInsightsSchema = z
  .object({
    predictedClicksChangeFraction: z
      .number()
      .meta({
        description:
          'The predicted change in clicks as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in clicks.',
      })
      .exactOptional(),
    predictedConversionsChangeFraction: z
      .number()
      .meta({
        description:
          'The predicted change in conversions as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in conversions).',
      })
      .exactOptional(),
    predictedGrossProfitChangeFraction: z
      .number()
      .meta({
        description:
          'The predicted change in gross profit as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in gross profit.',
      })
      .exactOptional(),
    predictedImpressionsChangeFraction: z
      .number()
      .meta({
        description:
          'The predicted change in impressions as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in impressions.',
      })
      .exactOptional(),
    predictedMonthlyGrossProfitChangeCurrencyCode: z
      .string()
      .meta({ description: 'The predicted monthly gross profit change currency (ISO 4217 code).' })
      .exactOptional(),
    predictedMonthlyGrossProfitChangeMicros: z
      .string()
      .meta({
        description:
          'The predicted change in gross profit in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) after introducing the suggested price for a month compared to current active price.',
      })
      .exactOptional(),
    suggestedPriceCurrencyCode: z
      .string()
      .meta({ description: 'The suggested price currency (ISO 4217 code).' })
      .exactOptional(),
    suggestedPriceMicros: z
      .string()
      .meta({
        description:
          'The latest suggested price in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) for the product.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Price insights fields requested by the merchant in the query. Field values are only set if the merchant queries `PriceInsightsProductView`. https://support.google.com/merchants/answer/11916926',
  })

export type PriceInsights = z.infer<typeof PriceInsightsSchema>

export const ProductProductDetailSchema = z.object({
  attributeName: z
    .string()
    .meta({ description: 'The name of the product detail.' })
    .exactOptional(),
  attributeValue: z
    .string()
    .meta({ description: 'The value of the product detail.' })
    .exactOptional(),
  sectionName: z
    .string()
    .meta({ description: 'The section header used to group a set of product details.' })
    .exactOptional(),
})

export type ProductProductDetail = z.infer<typeof ProductProductDetailSchema>

export const ProductDimensionSchema = z.object({
  unit: z
    .string()
    .meta({ description: 'Required. The length units. Acceptable values are: - "`in`" - "`cm`" ' })
    .exactOptional(),
  value: z
    .number()
    .meta({
      description:
        'Required. The length value represented as a number. The value can have a maximum precision of four decimal places.',
    })
    .exactOptional(),
})

export type ProductDimension = z.infer<typeof ProductDimensionSchema>

export const ProductWeightSchema = z.object({
  unit: z
    .string()
    .meta({
      description:
        'Required. The weight unit. Acceptable values are: - "`g`" - "`kg`" - "`oz`" - "`lb`" ',
    })
    .exactOptional(),
  value: z
    .number()
    .meta({
      description:
        'Required. The weight represented as a number. The weight can have a maximum precision of four decimal places.',
    })
    .exactOptional(),
})

export type ProductWeight = z.infer<typeof ProductWeightSchema>

export const ProductShippingSchema = z.object({
  country: z
    .string()
    .meta({ description: 'The CLDR territory code of the country to which an item will ship.' })
    .exactOptional(),
  locationGroupName: z
    .string()
    .meta({
      description:
        'The location where the shipping is applicable, represented by a location group name.',
    })
    .exactOptional(),
  locationId: z
    .string()
    .meta({
      description:
        'The numeric ID of a location that the shipping rate applies to as defined in the Google Ads API.',
    })
    .exactOptional(),
  maxHandlingTime: z
    .string()
    .meta({
      description:
        "Maximum handling time (inclusive) between when the order is received and shipped in business days. 0 means that the order is shipped on the same day as it's received if it happens before the cut-off time. Both maxHandlingTime and maxTransitTime are required if providing shipping speeds.",
    })
    .exactOptional(),
  maxTransitTime: z
    .string()
    .meta({
      description:
        "Maximum transit time (inclusive) between when the order has shipped and when it's delivered in business days. 0 means that the order is delivered on the same day as it ships. Both maxHandlingTime and maxTransitTime are required if providing shipping speeds.",
    })
    .exactOptional(),
  minHandlingTime: z
    .string()
    .meta({
      description:
        "Minimum handling time (inclusive) between when the order is received and shipped in business days. 0 means that the order is shipped on the same day as it's received if it happens before the cut-off time. minHandlingTime can only be present together with maxHandlingTime; but it's not required if maxHandlingTime is present.",
    })
    .exactOptional(),
  minTransitTime: z
    .string()
    .meta({
      description:
        "Minimum transit time (inclusive) between when the order has shipped and when it's delivered in business days. 0 means that the order is delivered on the same day as it ships. minTransitTime can only be present together with maxTransitTime; but it's not required if maxTransitTime is present.",
    })
    .exactOptional(),
  postalCode: z
    .string()
    .meta({
      description:
        'The postal code range that the shipping rate applies to, represented by a postal code, a postal code prefix followed by a * wildcard, a range between two postal codes or two postal code prefixes of equal length.',
    })
    .exactOptional(),
  price: PriceSchema.meta({
    description: 'Fixed shipping price, represented as a number.',
  }).exactOptional(),
  region: z
    .string()
    .meta({ description: 'The geographic region to which a shipping rate applies.' })
    .exactOptional(),
  service: z
    .string()
    .meta({ description: 'A free-form description of the service class or delivery speed.' })
    .exactOptional(),
})

export type ProductShipping = z.infer<typeof ProductShippingSchema>

export const ProductShippingDimensionSchema = z.object({
  unit: z.string().meta({ description: 'The unit of value.' }).exactOptional(),
  value: z
    .number()
    .meta({
      description: 'The dimension of the product used to calculate the shipping cost of the item.',
    })
    .exactOptional(),
})

export type ProductShippingDimension = z.infer<typeof ProductShippingDimensionSchema>

export const ProductShippingWeightSchema = z.object({
  unit: z.string().meta({ description: 'The unit of value.' }).exactOptional(),
  value: z
    .number()
    .meta({
      description: 'The weight of the product used to calculate the shipping cost of the item.',
    })
    .exactOptional(),
})

export type ProductShippingWeight = z.infer<typeof ProductShippingWeightSchema>

export const ProductSubscriptionCostSchema = z.object({
  amount: PriceSchema.meta({
    description: 'The amount the buyer has to pay per subscription period.',
  }).exactOptional(),
  period: z.string().meta({ description: 'The type of subscription period.' }).exactOptional(),
  periodLength: z
    .string()
    .meta({ description: 'The number of subscription periods the buyer has to pay.' })
    .exactOptional(),
})

export type ProductSubscriptionCost = z.infer<typeof ProductSubscriptionCostSchema>

export const ProductTaxSchema = z.object({
  country: z
    .string()
    .meta({
      description:
        'The country within which the item is taxed, specified as a CLDR territory code.',
    })
    .exactOptional(),
  locationId: z
    .string()
    .meta({
      description:
        'The numeric ID of a location that the tax rate applies to as defined in the Google Ads API.',
    })
    .exactOptional(),
  postalCode: z
    .string()
    .meta({
      description:
        'The postal code range that the tax rate applies to, represented by a ZIP code, a ZIP code prefix using * wildcard, a range between two ZIP codes or two ZIP code prefixes of equal length. Examples: 94114, 94*, 94002-95460, 94*-95*.',
    })
    .exactOptional(),
  rate: z
    .number()
    .meta({ description: 'The percentage of tax rate that applies to the item price.' })
    .exactOptional(),
  region: z
    .string()
    .meta({ description: 'The geographic region to which the tax rate applies.' })
    .exactOptional(),
  taxShip: z
    .boolean()
    .meta({ description: 'Should be set to true if tax is charged on shipping.' })
    .exactOptional(),
})

export type ProductTax = z.infer<typeof ProductTaxSchema>

export const ProductUnitPricingBaseMeasureSchema = z.object({
  unit: z.string().meta({ description: 'The unit of the denominator.' }).exactOptional(),
  value: z.string().meta({ description: 'The denominator of the unit price.' }).exactOptional(),
})

export type ProductUnitPricingBaseMeasure = z.infer<typeof ProductUnitPricingBaseMeasureSchema>

export const ProductUnitPricingMeasureSchema = z.object({
  unit: z.string().meta({ description: 'The unit of the measure.' }).exactOptional(),
  value: z.number().meta({ description: 'The measure of an item.' }).exactOptional(),
})

export type ProductUnitPricingMeasure = z.infer<typeof ProductUnitPricingMeasureSchema>

export const ProductSchema = z
  .object({
    additionalImageLinks: z
      .array(z.string())
      .meta({ description: 'Additional URLs of images of the item.' })
      .exactOptional(),
    additionalSizeType: z
      .string()
      .meta({
        description:
          'Additional cut of the item. Used together with size_type to represent combined size types for apparel items.',
      })
      .exactOptional(),
    adsGrouping: z
      .string()
      .meta({
        description:
          'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
      })
      .exactOptional(),
    adsLabels: z
      .array(z.string())
      .meta({ description: 'Similar to ads_grouping, but only works on CPC.' })
      .exactOptional(),
    adsRedirect: z
      .string()
      .meta({
        description:
          'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
      })
      .exactOptional(),
    adult: z
      .boolean()
      .meta({ description: 'Should be set to true if the item is targeted towards adults.' })
      .exactOptional(),
    ageGroup: z.string().meta({ description: 'Target age group of the item.' }).exactOptional(),
    availability: z
      .string()
      .meta({ description: 'Availability status of the item.' })
      .exactOptional(),
    availabilityDate: z
      .string()
      .meta({
        description:
          'The day a pre-ordered product becomes available for delivery, in ISO 8601 format.',
      })
      .exactOptional(),
    brand: z.string().meta({ description: 'Brand of the item.' }).exactOptional(),
    canonicalLink: z
      .string()
      .meta({ description: "URL for the canonical version of your item's landing page." })
      .exactOptional(),
    channel: z
      .string()
      .meta({
        description:
          'Required. The item\'s channel (online or local). Acceptable values are: - "`local`" - "`online`" ',
      })
      .exactOptional(),
    color: z.string().meta({ description: 'Color of the item.' }).exactOptional(),
    condition: z.string().meta({ description: 'Condition or state of the item.' }).exactOptional(),
    contentLanguage: z
      .string()
      .meta({ description: 'Required. The two-letter ISO 639-1 language code for the item.' })
      .exactOptional(),
    costOfGoodsSold: PriceSchema.meta({
      description: 'Cost of goods sold. Used for gross profit reporting.',
    }).exactOptional(),
    customAttributes: z
      .array(CustomAttributeSchema)
      .meta({
        description:
          'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (for example, `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
      })
      .exactOptional(),
    customLabel0: z
      .string()
      .meta({ description: 'Custom label 0 for custom grouping of items in a Shopping campaign.' })
      .exactOptional(),
    customLabel1: z
      .string()
      .meta({ description: 'Custom label 1 for custom grouping of items in a Shopping campaign.' })
      .exactOptional(),
    customLabel2: z
      .string()
      .meta({ description: 'Custom label 2 for custom grouping of items in a Shopping campaign.' })
      .exactOptional(),
    customLabel3: z
      .string()
      .meta({ description: 'Custom label 3 for custom grouping of items in a Shopping campaign.' })
      .exactOptional(),
    customLabel4: z
      .string()
      .meta({ description: 'Custom label 4 for custom grouping of items in a Shopping campaign.' })
      .exactOptional(),
    description: z.string().meta({ description: 'Description of the item.' }).exactOptional(),
    displayAdsId: z
      .string()
      .meta({ description: 'An identifier for an item for dynamic remarketing campaigns.' })
      .exactOptional(),
    displayAdsLink: z
      .string()
      .meta({
        description: "URL directly to your item's landing page for dynamic remarketing campaigns.",
      })
      .exactOptional(),
    displayAdsSimilarIds: z
      .array(z.string())
      .meta({ description: 'Advertiser-specified recommendations.' })
      .exactOptional(),
    displayAdsTitle: z
      .string()
      .meta({ description: 'Title of an item for dynamic remarketing campaigns.' })
      .exactOptional(),
    displayAdsValue: z
      .number()
      .meta({ description: 'Offer margin for dynamic remarketing campaigns.' })
      .exactOptional(),
    energyEfficiencyClass: z
      .string()
      .meta({ description: 'The energy efficiency class as defined in EU directive 2010/30/EU.' })
      .exactOptional(),
    excludedDestinations: z
      .array(z.string())
      .meta({
        description:
          'The list of destinations to exclude for this target (corresponds to cleared check boxes in Merchant Center). Products that are excluded from all destinations for more than 7 days are automatically deleted.',
      })
      .exactOptional(),
    expirationDate: z
      .string()
      .meta({
        description:
          'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
      })
      .exactOptional(),
    externalSellerId: z
      .string()
      .meta({
        description:
          "Required for multi-seller accounts. Use this attribute if you're a marketplace uploading products for various sellers to your multi-seller account.",
      })
      .exactOptional(),
    feedLabel: z
      .string()
      .meta({
        description:
          'Feed label for the item. Either `targetCountry` or `feedLabel` is required. Must be less than or equal to 20 uppercase letters (A-Z), numbers (0-9), and dashes (-).',
      })
      .exactOptional(),
    gender: z.string().meta({ description: 'Target gender of the item.' }).exactOptional(),
    googleProductCategory: z
      .string()
      .meta({
        description:
          "Google's category of the item (see [Google product taxonomy](https://support.google.com/merchants/answer/1705911)). When querying products, this field will contain the user provided value. There is currently no way to get back the auto assigned google product categories through the API.",
      })
      .exactOptional(),
    gtin: z
      .string()
      .meta({ description: 'Global Trade Item Number (GTIN) of the item.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product has one of the 2 forms channel:contentLanguage: targetCountry: offerId or channel:contentLanguage:feedLabel: offerId.',
      })
      .exactOptional(),
    identifierExists: z
      .boolean()
      .meta({
        description:
          'False when the item does not have unique product identifiers appropriate to its category, such as GTIN, MPN, and brand. Required according to the Unique Product Identifier Rules for all target countries except for Canada.',
      })
      .exactOptional(),
    imageLink: z.string().meta({ description: 'URL of an image of the item.' }).exactOptional(),
    includedDestinations: z
      .array(z.string())
      .meta({
        description:
          'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`.',
      })
      .exactOptional(),
    installment: InstallmentSchema.meta({
      description: 'Number and amount of installments to pay for an item.',
    }).exactOptional(),
    isBundle: z
      .boolean()
      .meta({
        description:
          'Whether the item is a merchant-defined bundle. A bundle is a custom grouping of different products sold by a merchant for a single price.',
      })
      .exactOptional(),
    itemGroupId: z
      .string()
      .meta({ description: 'Shared identifier for all variants of the same product.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#product`"',
      })
      .exactOptional(),
    lifestyleImageLinks: z
      .array(z.string())
      .meta({
        description:
          'Additional URLs of lifestyle images of the item. Used to explicitly identify images that showcase your item in a real-world context. See the Help Center article for more information.',
      })
      .exactOptional(),
    link: z
      .string()
      .meta({ description: "URL directly linking to your item's page on your website." })
      .exactOptional(),
    linkTemplate: z
      .string()
      .meta({ description: 'URL template for merchant hosted local storefront.' })
      .exactOptional(),
    loyaltyPoints: LoyaltyPointsSchema.meta({
      description: 'Loyalty points that users receive after purchasing the item. Japan only.',
    }).exactOptional(),
    material: z
      .string()
      .meta({ description: 'The material of which the item is made.' })
      .exactOptional(),
    maxEnergyEfficiencyClass: z
      .string()
      .meta({ description: 'The energy efficiency class as defined in EU directive 2010/30/EU.' })
      .exactOptional(),
    maxHandlingTime: z
      .string()
      .meta({ description: 'Maximal product handling time (in business days).' })
      .exactOptional(),
    minEnergyEfficiencyClass: z
      .string()
      .meta({ description: 'The energy efficiency class as defined in EU directive 2010/30/EU.' })
      .exactOptional(),
    minHandlingTime: z
      .string()
      .meta({ description: 'Minimal product handling time (in business days).' })
      .exactOptional(),
    mobileLink: z
      .string()
      .meta({ description: "URL for the mobile-optimized version of your item's landing page." })
      .exactOptional(),
    mobileLinkTemplate: z
      .string()
      .meta({
        description:
          'URL template for merchant hosted local storefront optimized for mobile devices.',
      })
      .exactOptional(),
    mpn: z
      .string()
      .meta({ description: 'Manufacturer Part Number (MPN) of the item.' })
      .exactOptional(),
    multipack: z
      .string()
      .meta({ description: 'The number of identical products in a merchant-defined multipack.' })
      .exactOptional(),
    offerId: z
      .string()
      .meta({
        description:
          'Required. A unique identifier for the item. Leading and trailing whitespaces are stripped and multiple whitespaces are replaced by a single whitespace upon submission. Only valid unicode characters are accepted. See the products feed specification for details. *Note:* Content API methods that operate on products take the REST ID of the product, *not* this identifier.',
      })
      .exactOptional(),
    pattern: z
      .string()
      .meta({ description: "The item's pattern (for example, polka dots)." })
      .exactOptional(),
    pause: z
      .string()
      .meta({
        description:
          'Publication of this item should be temporarily paused. Acceptable values are: - "`ads`" ',
      })
      .exactOptional(),
    pickupMethod: z
      .string()
      .meta({
        description:
          'The pick up option for the item. Acceptable values are: - "`buy`" - "`reserve`" - "`ship to store`" - "`not supported`" ',
      })
      .exactOptional(),
    pickupSla: z
      .string()
      .meta({
        description:
          'Item store pickup timeline. Acceptable values are: - "`same day`" - "`next day`" - "`2-day`" - "`3-day`" - "`4-day`" - "`5-day`" - "`6-day`" - "`7-day`" - "`multi-week`" ',
      })
      .exactOptional(),
    price: PriceSchema.meta({ description: 'Price of the item.' }).exactOptional(),
    productDetails: z
      .array(ProductProductDetailSchema)
      .meta({ description: 'Technical specification or additional product details.' })
      .exactOptional(),
    productHeight: ProductDimensionSchema.meta({
      description:
        'The height of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
    }).exactOptional(),
    productHighlights: z
      .array(z.string())
      .meta({ description: 'Bullet points describing the most relevant highlights of a product.' })
      .exactOptional(),
    productLength: ProductDimensionSchema.meta({
      description:
        'The length of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
    }).exactOptional(),
    productTypes: z
      .array(z.string())
      .meta({ description: 'Categories of the item (formatted as in product data specification).' })
      .exactOptional(),
    productWeight: ProductWeightSchema.meta({
      description:
        'The weight of the product in the units provided. The value must be between 0 (exclusive) and 2000 (inclusive).',
    }).exactOptional(),
    productWidth: ProductDimensionSchema.meta({
      description:
        'The width of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
    }).exactOptional(),
    promotionIds: z
      .array(z.string())
      .meta({ description: 'The unique ID of a promotion.' })
      .exactOptional(),
    salePrice: PriceSchema.meta({
      description: 'Advertised sale price of the item.',
    }).exactOptional(),
    salePriceEffectiveDate: z
      .string()
      .meta({
        description:
          'Date range during which the item is on sale (see product data specification ).',
      })
      .exactOptional(),
    sellOnGoogleQuantity: z
      .string()
      .meta({
        description:
          'The quantity of the product that is available for selling on Google. Supported only for online products.',
      })
      .exactOptional(),
    shipping: z
      .array(ProductShippingSchema)
      .meta({ description: 'Shipping rules.' })
      .exactOptional(),
    shippingHeight: ProductShippingDimensionSchema.meta({
      description: 'Height of the item for shipping.',
    }).exactOptional(),
    shippingLabel: z
      .string()
      .meta({
        description:
          'The shipping label of the product, used to group product in account-level shipping rules.',
      })
      .exactOptional(),
    shippingLength: ProductShippingDimensionSchema.meta({
      description: 'Length of the item for shipping.',
    }).exactOptional(),
    shippingWeight: ProductShippingWeightSchema.meta({
      description: 'Weight of the item for shipping.',
    }).exactOptional(),
    shippingWidth: ProductShippingDimensionSchema.meta({
      description: 'Width of the item for shipping.',
    }).exactOptional(),
    shoppingAdsExcludedCountries: z
      .array(z.string())
      .meta({
        description:
          'List of country codes (ISO 3166-1 alpha-2) to exclude the offer from Shopping Ads destination. Countries from this list are removed from countries configured in MC feed settings.',
      })
      .exactOptional(),
    sizeSystem: z
      .string()
      .meta({
        description: 'System in which the size is specified. Recommended for apparel items.',
      })
      .exactOptional(),
    sizeType: z
      .string()
      .meta({ description: 'The cut of the item. Recommended for apparel items.' })
      .exactOptional(),
    sizes: z
      .array(z.string())
      .meta({
        description:
          'Size of the item. Only one value is allowed. For variants with different sizes, insert a separate product for each size with the same `itemGroupId` value (see size definition).',
      })
      .exactOptional(),
    source: z
      .string()
      .meta({
        description:
          'The source of the offer, that is, how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
      })
      .exactOptional(),
    subscriptionCost: ProductSubscriptionCostSchema.meta({
      description:
        'Number of periods (months or years) and amount of payment per period for an item with an associated subscription contract.',
    }).exactOptional(),
    targetCountry: z
      .string()
      .meta({ description: "Required. The CLDR territory code for the item's country of sale." })
      .exactOptional(),
    taxCategory: z
      .string()
      .meta({
        description:
          'The tax category of the product, used to configure detailed tax nexus in account-level tax settings.',
      })
      .exactOptional(),
    taxes: z.array(ProductTaxSchema).meta({ description: 'Tax information.' }).exactOptional(),
    title: z.string().meta({ description: 'Title of the item.' }).exactOptional(),
    transitTimeLabel: z
      .string()
      .meta({
        description:
          'The transit time label of the product, used to group product in account-level transit time tables.',
      })
      .exactOptional(),
    unitPricingBaseMeasure: ProductUnitPricingBaseMeasureSchema.meta({
      description: 'The preference of the denominator of the unit price.',
    }).exactOptional(),
    unitPricingMeasure: ProductUnitPricingMeasureSchema.meta({
      description: 'The measure and dimension of an item.',
    }).exactOptional(),
  })
  .meta({
    description:
      ' Required product attributes are primarily defined by the product data specification. See the Product Data Specification Help Center article for information. Product data. After inserting, updating, or deleting a product, it may take several minutes before changes take effect.',
  })

export type Product = z.infer<typeof ProductSchema>

export const ProductClusterSchema = z
  .object({
    brand: z.string().meta({ description: 'Brand of the product cluster.' }).exactOptional(),
    brandInventoryStatus: z
      .enum(['INVENTORY_STATUS_UNSPECIFIED', 'IN_STOCK', 'OUT_OF_STOCK', 'NOT_IN_INVENTORY'])
      .meta({
        description:
          "Tells if there is at least one product of the brand currently `IN_STOCK` in your product feed across multiple countries, all products are `OUT_OF_STOCK` in your product feed, or `NOT_IN_INVENTORY`. The field doesn't take the Best Sellers report country filter into account.",
      })
      .exactOptional(),
    categoryL1: z
      .string()
      .meta({
        description:
          "Product category (1st level) of the product cluster, represented in Google's product taxonomy.",
      })
      .exactOptional(),
    categoryL2: z
      .string()
      .meta({
        description:
          "Product category (2nd level) of the product cluster, represented in Google's product taxonomy.",
      })
      .exactOptional(),
    categoryL3: z
      .string()
      .meta({
        description:
          "Product category (3rd level) of the product cluster, represented in Google's product taxonomy.",
      })
      .exactOptional(),
    categoryL4: z
      .string()
      .meta({
        description:
          "Product category (4th level) of the product cluster, represented in Google's product taxonomy.",
      })
      .exactOptional(),
    categoryL5: z
      .string()
      .meta({
        description:
          "Product category (5th level) of the product cluster, represented in Google's product taxonomy.",
      })
      .exactOptional(),
    inventoryStatus: z
      .enum(['INVENTORY_STATUS_UNSPECIFIED', 'IN_STOCK', 'OUT_OF_STOCK', 'NOT_IN_INVENTORY'])
      .meta({
        description:
          "Tells whether the product cluster is `IN_STOCK` in your product feed across multiple countries, `OUT_OF_STOCK` in your product feed, or `NOT_IN_INVENTORY` at all. The field doesn't take the Best Sellers report country filter into account.",
      })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of the product cluster.' }).exactOptional(),
    variantGtins: z
      .array(z.string())
      .meta({ description: 'GTINs of example variants of the product cluster.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Product cluster fields. A product cluster is a grouping for different offers that represent the same product. Values are only set for fields requested explicitly in the request's search query.",
  })

export type ProductCluster = z.infer<typeof ProductClusterSchema>

export const ProductDeliveryTimeAreaDeliveryTimeDeliveryTimeSchema = z
  .object({
    maxHandlingTimeDays: z
      .int32()
      .meta({
        description:
          'Required. The maximum number of business days (inclusive) between when an order is placed and when the product ships. If a product ships in the same day, set this value to 0.',
      })
      .exactOptional(),
    maxTransitTimeDays: z
      .int32()
      .meta({
        description:
          'Required. The maximum number of business days (inclusive) between when the product ships and when the product is delivered.',
      })
      .exactOptional(),
    minHandlingTimeDays: z
      .int32()
      .meta({
        description:
          'Required. The minimum number of business days (inclusive) between when an order is placed and when the product ships. If a product ships in the same day, set this value to 0.',
      })
      .exactOptional(),
    minTransitTimeDays: z
      .int32()
      .meta({
        description:
          'Required. The minimum number of business days (inclusive) between when the product ships and when the product is delivered.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A delivery time for this product.' })

export type ProductDeliveryTimeAreaDeliveryTimeDeliveryTime = z.infer<
  typeof ProductDeliveryTimeAreaDeliveryTimeDeliveryTimeSchema
>

export const ProductDeliveryTimeAreaDeliveryTimeSchema = z
  .object({
    deliveryArea: DeliveryAreaSchema.meta({
      description: 'Required. The delivery area associated with `deliveryTime` for this product.',
    }).exactOptional(),
    deliveryTime: ProductDeliveryTimeAreaDeliveryTimeDeliveryTimeSchema.meta({
      description: 'Required. The delivery time associated with `deliveryArea` for this product.',
    }).exactOptional(),
  })
  .meta({
    description: 'A pairing of `DeliveryArea` associated with a `DeliveryTime` for this product.',
  })

export type ProductDeliveryTimeAreaDeliveryTime = z.infer<
  typeof ProductDeliveryTimeAreaDeliveryTimeSchema
>

export const ProductIdSchema = z
  .object({
    productId: z
      .string()
      .meta({
        description:
          'The Content API ID of the product, in the form `channel:contentLanguage:targetCountry:offerId`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Content API ID of the product.' })

export type ProductId = z.infer<typeof ProductIdSchema>

export const ProductDeliveryTimeSchema = z
  .object({
    areaDeliveryTimes: z
      .array(ProductDeliveryTimeAreaDeliveryTimeSchema)
      .meta({
        description:
          'Required. A set of associations between `DeliveryArea` and `DeliveryTime` entries. The total number of `areaDeliveryTimes` can be at most 100.',
      })
      .exactOptional(),
    productId: ProductIdSchema.meta({
      description: 'Required. The `id` of the product.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The estimated days to deliver a product after an order is placed. Only authorized shipping signals partners working with a merchant can use this resource. Merchants should use the [`products`](https://developers.google.com/shopping-content/reference/rest/v2.1/products#productshipping) resource instead.',
  })

export type ProductDeliveryTime = z.infer<typeof ProductDeliveryTimeSchema>

export const ProductStatusDestinationStatusSchema = z.object({
  approvedCountries: z
    .array(z.string())
    .meta({
      description: 'List of country codes (ISO 3166-1 alpha-2) where the offer is approved.',
    })
    .exactOptional(),
  destination: z.string().meta({ description: 'The name of the destination' }).exactOptional(),
  disapprovedCountries: z
    .array(z.string())
    .meta({
      description: 'List of country codes (ISO 3166-1 alpha-2) where the offer is disapproved.',
    })
    .exactOptional(),
  pendingCountries: z
    .array(z.string())
    .meta({
      description:
        'List of country codes (ISO 3166-1 alpha-2) where the offer is pending approval.',
    })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'Destination approval status in `targetCountry` of the offer.' })
    .exactOptional(),
})

export type ProductStatusDestinationStatus = z.infer<typeof ProductStatusDestinationStatusSchema>

export const ProductStatusItemLevelIssueSchema = z.object({
  applicableCountries: z
    .array(z.string())
    .meta({
      description: 'List of country codes (ISO 3166-1 alpha-2) where issue applies to the offer.',
    })
    .exactOptional(),
  attributeName: z
    .string()
    .meta({ description: "The attribute's name, if the issue is caused by a single attribute." })
    .exactOptional(),
  code: z.string().meta({ description: 'The error code of the issue.' }).exactOptional(),
  description: z
    .string()
    .meta({ description: 'A short issue description in English.' })
    .exactOptional(),
  destination: z
    .string()
    .meta({ description: 'The destination the issue applies to.' })
    .exactOptional(),
  detail: z
    .string()
    .meta({ description: 'A detailed issue description in English.' })
    .exactOptional(),
  documentation: z
    .string()
    .meta({ description: 'The URL of a web page to help with resolving this issue.' })
    .exactOptional(),
  resolution: z
    .string()
    .meta({ description: 'Whether the issue can be resolved by the merchant.' })
    .exactOptional(),
  servability: z
    .string()
    .meta({ description: 'How this issue affects serving of the offer.' })
    .exactOptional(),
})

export type ProductStatusItemLevelIssue = z.infer<typeof ProductStatusItemLevelIssueSchema>

export const ProductStatusSchema = z
  .object({
    creationDate: z
      .string()
      .meta({ description: 'Date on which the item has been created, in ISO 8601 format.' })
      .exactOptional(),
    destinationStatuses: z
      .array(ProductStatusDestinationStatusSchema)
      .meta({ description: 'The intended destinations for the product.' })
      .exactOptional(),
    googleExpirationDate: z
      .string()
      .meta({
        description: 'Date on which the item expires in Google Shopping, in ISO 8601 format.',
      })
      .exactOptional(),
    itemLevelIssues: z
      .array(ProductStatusItemLevelIssueSchema)
      .meta({ description: 'A list of all issues associated with the product.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#productStatus`"',
      })
      .exactOptional(),
    lastUpdateDate: z
      .string()
      .meta({ description: 'Date on which the item has been last updated, in ISO 8601 format.' })
      .exactOptional(),
    link: z.string().meta({ description: 'The link to the product.' }).exactOptional(),
    productId: z
      .string()
      .meta({ description: 'The ID of the product for which status is reported.' })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the product.' }).exactOptional(),
  })
  .meta({
    description:
      'The status of a product, that is, information about a product computed asynchronously.',
  })

export type ProductStatus = z.infer<typeof ProductStatusSchema>

export const ProductViewItemIssueItemIssueTypeSchema = z
  .object({
    canonicalAttribute: z
      .string()
      .meta({ description: 'Canonical attribute name for attribute-specific issues.' })
      .exactOptional(),
  })
  .meta({ description: 'Type of the item issue.' })

export type ProductViewItemIssueItemIssueType = z.infer<
  typeof ProductViewItemIssueItemIssueTypeSchema
>

export const ProductViewItemIssueIssueSeverityPerDestinationSchema = z
  .object({
    demotedCountries: z
      .array(z.string())
      .meta({ description: 'List of demoted countries in the destination.' })
      .exactOptional(),
    destination: z.string().meta({ description: 'Issue destination.' }).exactOptional(),
    disapprovedCountries: z
      .array(z.string())
      .meta({ description: 'List of disapproved countries in the destination.' })
      .exactOptional(),
  })
  .meta({ description: 'Issue severity for all affected regions in a destination.' })

export type ProductViewItemIssueIssueSeverityPerDestination = z.infer<
  typeof ProductViewItemIssueIssueSeverityPerDestinationSchema
>

export const ProductViewItemIssueItemIssueSeveritySchema = z
  .object({
    aggregatedSeverity: z
      .enum(['AGGREGATED_ISSUE_SEVERITY_UNSPECIFIED', 'DISAPPROVED', 'DEMOTED', 'PENDING'])
      .meta({ description: 'Severity of an issue aggregated for destination.' })
      .exactOptional(),
    severityPerDestination: z
      .array(ProductViewItemIssueIssueSeverityPerDestinationSchema)
      .meta({ description: 'Item issue severity for every destination.' })
      .exactOptional(),
  })
  .meta({
    description: 'Severity of an issue per destination in a region, and aggregated severity.',
  })

export type ProductViewItemIssueItemIssueSeverity = z.infer<
  typeof ProductViewItemIssueItemIssueSeveritySchema
>

export const ProductViewItemIssueSchema = z
  .object({
    issueType: ProductViewItemIssueItemIssueTypeSchema.meta({
      description: 'Item issue type.',
    }).exactOptional(),
    resolution: z
      .enum(['UNKNOWN', 'MERCHANT_ACTION', 'PENDING_PROCESSING'])
      .meta({ description: 'Item issue resolution.' })
      .exactOptional(),
    severity: ProductViewItemIssueItemIssueSeveritySchema.meta({
      description: 'Item issue severity.',
    }).exactOptional(),
  })
  .meta({ description: 'Item issue associated with the product.' })

export type ProductViewItemIssue = z.infer<typeof ProductViewItemIssueSchema>

export const ProductViewSchema = z
  .object({
    aggregatedDestinationStatus: z
      .enum([
        'AGGREGATED_STATUS_UNSPECIFIED',
        'NOT_ELIGIBLE_OR_DISAPPROVED',
        'PENDING',
        'ELIGIBLE_LIMITED',
        'ELIGIBLE',
      ])
      .meta({ description: 'Aggregated destination status.' })
      .exactOptional(),
    availability: z.string().meta({ description: 'Availability of the product.' }).exactOptional(),
    brand: z.string().meta({ description: 'Brand of the product.' }).exactOptional(),
    categoryL1: z
      .string()
      .meta({
        description:
          "First level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
      })
      .exactOptional(),
    categoryL2: z
      .string()
      .meta({
        description:
          "Second level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
      })
      .exactOptional(),
    categoryL3: z
      .string()
      .meta({
        description:
          "Third level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
      })
      .exactOptional(),
    categoryL4: z
      .string()
      .meta({
        description:
          "Fourth level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
      })
      .exactOptional(),
    categoryL5: z
      .string()
      .meta({
        description:
          "Fifth level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
      })
      .exactOptional(),
    channel: z
      .enum(['CHANNEL_UNSPECIFIED', 'LOCAL', 'ONLINE'])
      .meta({ description: 'Channel of the product (online versus local).' })
      .exactOptional(),
    condition: z.string().meta({ description: 'Condition of the product.' }).exactOptional(),
    creationTime: z
      .string()
      .meta({ description: 'The time the merchant created the product in timestamp seconds.' })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description:
          'Product price currency code (for example, ISO 4217). Absent if product price is not available.',
      })
      .exactOptional(),
    expirationDate: DateSchema.meta({
      description: 'Expiration date for the product. Specified on insertion.',
    }).exactOptional(),
    gtin: z.array(z.string()).meta({ description: 'GTIN of the product.' }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The REST ID of the product, in the form of channel:contentLanguage:targetCountry:offerId. Content API methods that operate on products take this as their productId parameter. Should always be included in the SELECT clause.',
      })
      .exactOptional(),
    itemGroupId: z
      .string()
      .meta({
        description: 'Item group ID provided by the merchant for grouping variants together.',
      })
      .exactOptional(),
    itemIssues: z
      .array(ProductViewItemIssueSchema)
      .meta({ description: 'List of item issues for the product.' })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({ description: 'Language code of the product in BCP 47 format.' })
      .exactOptional(),
    offerId: z
      .string()
      .meta({ description: 'Merchant-provided id of the product.' })
      .exactOptional(),
    priceMicros: z
      .string()
      .meta({
        description:
          'Product price specified as micros (1 millionth of a standard unit, 1 USD = 1000000 micros) in the product currency. Absent in case the information about the price of the product is not available.',
      })
      .exactOptional(),
    productTypeL1: z
      .string()
      .meta({
        description:
          "First level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
      })
      .exactOptional(),
    productTypeL2: z
      .string()
      .meta({
        description:
          "Second level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
      })
      .exactOptional(),
    productTypeL3: z
      .string()
      .meta({
        description:
          "Third level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
      })
      .exactOptional(),
    productTypeL4: z
      .string()
      .meta({
        description:
          "Fourth level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
      })
      .exactOptional(),
    productTypeL5: z
      .string()
      .meta({
        description:
          "Fifth level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
      })
      .exactOptional(),
    shippingLabel: z
      .string()
      .meta({ description: 'The normalized shipping label specified in the feed' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of the product.' }).exactOptional(),
  })
  .meta({
    description:
      "Product fields. Values are only set for fields requested explicitly in the request's search query.",
  })

export type ProductView = z.infer<typeof ProductViewSchema>

export const ProductsCustomBatchRequestEntrySchema = z
  .object({
    batchId: z
      .uint32()
      .meta({ description: 'An entry ID, unique within the batch request.' })
      .exactOptional(),
    feedId: z
      .string()
      .meta({
        description:
          'The Content API Supplemental Feed ID. If present then product insertion or deletion applies to a supplemental feed instead of primary Content API feed.',
      })
      .exactOptional(),
    merchantId: z.string().meta({ description: 'The ID of the managing account.' }).exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'The method of the batch entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" - "`update`" ',
      })
      .exactOptional(),
    product: ProductSchema.meta({
      description:
        "The product to insert or update. Only required if the method is `insert` or `update`. If the `update` method is used with `updateMask` only to delete a field, then this isn't required. For example, setting `salePrice` on the `updateMask` and not providing a `product` will result in an existing sale price on the product specified by `productId` being deleted.",
    }).exactOptional(),
    productId: z
      .string()
      .meta({
        description:
          'The ID of the product to get or mutate. Only defined if the method is `get`, `delete`, or `update`.',
      })
      .exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'The comma-separated list of product attributes to be updated. Example: `"title,salePrice"`. Attributes specified in the update mask without a value specified in the body will be deleted from the product. *You must specify the update mask to delete attributes.* Only top-level product attributes can be updated. If not defined, product attributes with set values will be updated and other attributes will stay unchanged. Only defined if the method is `update`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A batch entry encoding a single non-batch products request.' })

export type ProductsCustomBatchRequestEntry = z.infer<typeof ProductsCustomBatchRequestEntrySchema>

export const ProductsCustomBatchRequestSchema = z.object({
  entries: z
    .array(ProductsCustomBatchRequestEntrySchema)
    .meta({ description: 'The request entries to be processed in the batch.' })
    .exactOptional(),
})

export type ProductsCustomBatchRequest = z.infer<typeof ProductsCustomBatchRequestSchema>

export const ProductsCustomBatchResponseEntrySchema = z
  .object({
    batchId: z
      .uint32()
      .meta({ description: 'The ID of the request entry this entry responds to.' })
      .exactOptional(),
    errors: ErrorsSchema.meta({
      description:
        'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#productsCustomBatchResponseEntry`"',
      })
      .exactOptional(),
    product: ProductSchema.meta({
      description:
        'The inserted product. Only defined if the method is `insert` and if the request was successful.',
    }).exactOptional(),
  })
  .meta({ description: 'A batch entry encoding a single non-batch products response.' })

export type ProductsCustomBatchResponseEntry = z.infer<
  typeof ProductsCustomBatchResponseEntrySchema
>

export const ProductsCustomBatchResponseSchema = z.object({
  entries: z
    .array(ProductsCustomBatchResponseEntrySchema)
    .meta({ description: 'The result of the execution of the batch requests.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#productsCustomBatchResponse`".',
    })
    .exactOptional(),
})

export type ProductsCustomBatchResponse = z.infer<typeof ProductsCustomBatchResponseSchema>

export const ProductsListResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#productsListResponse`".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of products.' })
    .exactOptional(),
  resources: z.array(ProductSchema).exactOptional(),
})

export type ProductsListResponse = z.infer<typeof ProductsListResponseSchema>

export const ProductstatusesCustomBatchRequestEntrySchema = z
  .object({
    batchId: z
      .uint32()
      .meta({ description: 'An entry ID, unique within the batch request.' })
      .exactOptional(),
    destinations: z
      .array(z.string())
      .meta({
        description:
          'If set, only issues for the specified destinations are returned, otherwise only issues for the Shopping destination.',
      })
      .exactOptional(),
    includeAttributes: z
      .boolean()
      .meta({
        description:
          'Deprecated: Setting this field has no effect and attributes are never included.',
      })
      .exactOptional(),
    merchantId: z.string().meta({ description: 'The ID of the managing account.' }).exactOptional(),
    method: z
      .string()
      .meta({ description: 'The method of the batch entry. Acceptable values are: - "`get`" ' })
      .exactOptional(),
    productId: z
      .string()
      .meta({ description: 'The ID of the product whose status to get.' })
      .exactOptional(),
  })
  .meta({ description: 'A batch entry encoding a single non-batch productstatuses request.' })

export type ProductstatusesCustomBatchRequestEntry = z.infer<
  typeof ProductstatusesCustomBatchRequestEntrySchema
>

export const ProductstatusesCustomBatchRequestSchema = z.object({
  entries: z
    .array(ProductstatusesCustomBatchRequestEntrySchema)
    .meta({ description: 'The request entries to be processed in the batch.' })
    .exactOptional(),
})

export type ProductstatusesCustomBatchRequest = z.infer<
  typeof ProductstatusesCustomBatchRequestSchema
>

export const ProductstatusesCustomBatchResponseEntrySchema = z
  .object({
    batchId: z
      .uint32()
      .meta({ description: 'The ID of the request entry this entry responds to.' })
      .exactOptional(),
    errors: ErrorsSchema.meta({
      description:
        'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#productstatusesCustomBatchResponseEntry`"',
      })
      .exactOptional(),
    productStatus: ProductStatusSchema.meta({
      description: 'The requested product status. Only defined if the request was successful.',
    }).exactOptional(),
  })
  .meta({ description: 'A batch entry encoding a single non-batch productstatuses response.' })

export type ProductstatusesCustomBatchResponseEntry = z.infer<
  typeof ProductstatusesCustomBatchResponseEntrySchema
>

export const ProductstatusesCustomBatchResponseSchema = z.object({
  entries: z
    .array(ProductstatusesCustomBatchResponseEntrySchema)
    .meta({ description: 'The result of the execution of the batch requests.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#productstatusesCustomBatchResponse`".',
    })
    .exactOptional(),
})

export type ProductstatusesCustomBatchResponse = z.infer<
  typeof ProductstatusesCustomBatchResponseSchema
>

export const ProductstatusesListResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#productstatusesListResponse`".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of products statuses.' })
    .exactOptional(),
  resources: z.array(ProductStatusSchema).exactOptional(),
})

export type ProductstatusesListResponse = z.infer<typeof ProductstatusesListResponseSchema>

export const TimePeriodSchema = z
  .object({
    endTime: z.string().meta({ description: 'The ending timestamp.' }).exactOptional(),
    startTime: z.string().meta({ description: 'The starting timestamp.' }).exactOptional(),
  })
  .meta({ description: 'A message that represents a time period.' })

export type TimePeriod = z.infer<typeof TimePeriodSchema>

export const PromotionPromotionStatusDestinationStatusSchema = z
  .object({
    destination: z.string().meta({ description: 'The name of the destination.' }).exactOptional(),
    status: z
      .enum(['STATE_UNSPECIFIED', 'IN_REVIEW', 'REJECTED', 'LIVE', 'STOPPED', 'EXPIRED', 'PENDING'])
      .meta({ description: 'The status for the specified destination.' })
      .exactOptional(),
  })
  .meta({ description: 'The destination status of the promotion.' })

export type PromotionPromotionStatusDestinationStatus = z.infer<
  typeof PromotionPromotionStatusDestinationStatusSchema
>

export const PromotionPromotionStatusPromotionIssueSchema = z
  .object({
    code: z.string().meta({ description: 'Code of the issue.' }).exactOptional(),
    detail: z.string().meta({ description: 'Explanation of the issue.' }).exactOptional(),
  })
  .meta({ description: 'The issue associated with the promotion.' })

export type PromotionPromotionStatusPromotionIssue = z.infer<
  typeof PromotionPromotionStatusPromotionIssueSchema
>

export const PromotionPromotionStatusSchema = z
  .object({
    creationDate: z
      .string()
      .meta({
        description:
          'Date on which the promotion has been created in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
      })
      .exactOptional(),
    destinationStatuses: z
      .array(PromotionPromotionStatusDestinationStatusSchema)
      .meta({ description: 'The intended destinations for the promotion.' })
      .exactOptional(),
    lastUpdateDate: z
      .string()
      .meta({
        description:
          'Date on which the promotion status has been last updated in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
      })
      .exactOptional(),
    promotionIssue: z
      .array(PromotionPromotionStatusPromotionIssueSchema)
      .meta({ description: 'A list of issues associated with the promotion.' })
      .exactOptional(),
  })
  .meta({ description: 'The status of the promotion.' })

export type PromotionPromotionStatus = z.infer<typeof PromotionPromotionStatusSchema>

export const PromotionSchema = z
  .object({
    brand: z
      .array(z.string())
      .meta({ description: 'Product filter by brand for the promotion.' })
      .exactOptional(),
    brandExclusion: z
      .array(z.string())
      .meta({ description: 'Product filter by brand exclusion for the promotion.' })
      .exactOptional(),
    contentLanguage: z
      .string()
      .meta({
        description:
          'Required. The content language used as part of the unique identifier. `en` content language is available for all target countries. `fr` content language is available for `CA` and `FR` target countries. `de` content language is available for `DE` target country. `nl` content language is available for `NL` target country. `it` content language is available for `IT` target country. `pt` content language is available for `BR` target country. `ja` content language is available for `JP` target country. `ko` content language is available for `KR` target country.',
      })
      .exactOptional(),
    couponValueType: z
      .enum([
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
      ])
      .meta({ description: 'Required. Coupon value type for the promotion.' })
      .exactOptional(),
    freeGiftDescription: z
      .string()
      .meta({ description: 'Free gift description for the promotion.' })
      .exactOptional(),
    freeGiftItemId: z
      .string()
      .meta({ description: 'Free gift item ID for the promotion.' })
      .exactOptional(),
    freeGiftValue: PriceAmountSchema.meta({
      description: 'Free gift value for the promotion.',
    }).exactOptional(),
    genericRedemptionCode: z
      .string()
      .meta({
        description:
          'Generic redemption code for the promotion. To be used with the `offerType` field.',
      })
      .exactOptional(),
    getThisQuantityDiscounted: z
      .int32()
      .meta({ description: 'The number of items discounted in the promotion.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Required. Output only. The REST promotion ID to uniquely identify the promotion. Content API methods that operate on promotions take this as their `promotionId` parameter. The REST ID for a promotion is of the form channel:contentLanguage:targetCountry:promotionId The `channel` field has a value of `"online"`, `"in_store"`, or `"online_in_store"`.',
        readOnly: true,
      })
      .exactOptional(),
    itemGroupId: z
      .array(z.string())
      .meta({ description: 'Product filter by item group ID for the promotion.' })
      .exactOptional(),
    itemGroupIdExclusion: z
      .array(z.string())
      .meta({ description: 'Product filter by item group ID exclusion for the promotion.' })
      .exactOptional(),
    itemId: z
      .array(z.string())
      .meta({ description: 'Product filter by item ID for the promotion.' })
      .exactOptional(),
    itemIdExclusion: z
      .array(z.string())
      .meta({ description: 'Product filter by item ID exclusion for the promotion.' })
      .exactOptional(),
    limitQuantity: z
      .int32()
      .meta({ description: 'Maximum purchase quantity for the promotion.' })
      .exactOptional(),
    limitValue: PriceAmountSchema.meta({
      description: 'Maximum purchase value for the promotion.',
    }).exactOptional(),
    longTitle: z
      .string()
      .meta({ description: 'Required. Long title for the promotion.' })
      .exactOptional(),
    minimumPurchaseAmount: PriceAmountSchema.meta({
      description: 'Minimum purchase amount for the promotion.',
    }).exactOptional(),
    minimumPurchaseQuantity: z
      .int32()
      .meta({ description: 'Minimum purchase quantity for the promotion.' })
      .exactOptional(),
    moneyBudget: PriceAmountSchema.meta({
      description: 'Cost cap for the promotion.',
    }).exactOptional(),
    moneyOffAmount: PriceAmountSchema.meta({
      description: 'The money off amount offered in the promotion.',
    }).exactOptional(),
    offerType: z
      .enum(['OFFER_TYPE_UNSPECIFIED', 'NO_CODE', 'GENERIC_CODE'])
      .meta({ description: 'Required. Type of the promotion.' })
      .exactOptional(),
    orderLimit: z.int32().meta({ description: 'Order limit for the promotion.' }).exactOptional(),
    percentOff: z
      .int32()
      .meta({ description: 'The percentage discount offered in the promotion.' })
      .exactOptional(),
    productApplicability: z
      .enum(['PRODUCT_APPLICABILITY_UNSPECIFIED', 'ALL_PRODUCTS', 'SPECIFIC_PRODUCTS'])
      .meta({
        description:
          'Required. Applicability of the promotion to either all products or only specific products.',
      })
      .exactOptional(),
    productType: z
      .array(z.string())
      .meta({ description: 'Product filter by product type for the promotion.' })
      .exactOptional(),
    productTypeExclusion: z
      .array(z.string())
      .meta({ description: 'Product filter by product type exclusion for the promotion.' })
      .exactOptional(),
    promotionDestinationIds: z
      .array(z.string())
      .meta({ description: 'Destination ID for the promotion.' })
      .exactOptional(),
    promotionDisplayDates: z
      .string()
      .meta({
        description:
          'String representation of the promotion display dates. Deprecated. Use `promotion_display_time_period` instead.',
      })
      .exactOptional(),
    promotionDisplayTimePeriod: TimePeriodSchema.meta({
      description: "`TimePeriod` representation of the promotion's display dates.",
    }).exactOptional(),
    promotionEffectiveDates: z
      .string()
      .meta({
        description:
          'String representation of the promotion effective dates. Deprecated. Use `promotion_effective_time_period` instead.',
      })
      .exactOptional(),
    promotionEffectiveTimePeriod: TimePeriodSchema.meta({
      description: "Required. `TimePeriod` representation of the promotion's effective dates.",
    }).exactOptional(),
    promotionId: z
      .string()
      .meta({
        description: 'Required. The user provided promotion ID to uniquely identify the promotion.',
      })
      .exactOptional(),
    promotionStatus: PromotionPromotionStatusSchema.meta({
      description: 'Output only. The current status of the promotion.',
      readOnly: true,
    }).exactOptional(),
    promotionUrl: z
      .string()
      .meta({
        description:
          "URL to the page on the merchant's site where the promotion shows. Local Inventory ads promotions throw an error if no promo url is included. URL is used to confirm that the promotion is valid and can be redeemed.",
      })
      .exactOptional(),
    redemptionChannel: z
      .array(z.enum(['REDEMPTION_CHANNEL_UNSPECIFIED', 'IN_STORE', 'ONLINE']))
      .meta({
        description:
          'Required. Redemption channel for the promotion. At least one channel is required.',
      })
      .exactOptional(),
    shippingServiceNames: z
      .array(z.string())
      .meta({ description: 'Shipping service names for the promotion.' })
      .exactOptional(),
    storeApplicability: z
      .enum(['STORE_APPLICABILITY_UNSPECIFIED', 'ALL_STORES', 'SPECIFIC_STORES'])
      .meta({
        description:
          'Whether the promotion applies to all stores, or only specified stores. Local Inventory ads promotions throw an error if no store applicability is included. An INVALID_ARGUMENT error is thrown if store_applicability is set to ALL_STORES and store_code or score_code_exclusion is set to a value.',
      })
      .exactOptional(),
    storeCode: z
      .array(z.string())
      .meta({ description: 'Store codes to include for the promotion.' })
      .exactOptional(),
    storeCodeExclusion: z
      .array(z.string())
      .meta({ description: 'Store codes to exclude for the promotion.' })
      .exactOptional(),
    targetCountry: z
      .string()
      .meta({
        description:
          'Required. The target country used as part of the unique identifier. Can be `AU`, `CA`, `DE`, `FR`, `GB`, `IN`, `US`, `BR`, `ES`, `NL`, `JP`, `IT` or `KR`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a promotion. See the following articles for more details. * [Promotions feed specification](https://support.google.com/merchants/answer/2906014) * [Local promotions feed specification](https://support.google.com/merchants/answer/10146130) * [Promotions on Buy on Google product data specification](https://support.google.com/merchants/answer/9173673)',
  })

export type Promotion = z.infer<typeof PromotionSchema>

export const PubsubNotificationSettingsSchema = z
  .object({
    cloudTopicName: z
      .string()
      .meta({ description: 'Cloud pub/sub topic to which notifications are sent (read-only).' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#pubsubNotificationSettings`"',
      })
      .exactOptional(),
    registeredEvents: z
      .array(z.string())
      .meta({
        description: 'List of event types. Acceptable values are: - "`orderPendingShipment`" ',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Settings for Pub/Sub notifications, all methods require that the caller is a direct user of the merchant center account.',
  })

export type PubsubNotificationSettings = z.infer<typeof PubsubNotificationSettingsSchema>

export const ValueSchema = z
  .object({
    carrierRateName: z
      .string()
      .meta({
        description:
          'The name of a carrier rate referring to a carrier rate defined in the same rate group. Can only be set if all other fields are not set.',
      })
      .exactOptional(),
    flatRate: PriceSchema.meta({
      description: 'A flat rate. Can only be set if all other fields are not set.',
    }).exactOptional(),
    noShipping: z
      .boolean()
      .meta({
        description:
          "If true, then the product can't ship. Must be true when set, can only be set if all other fields are not set.",
      })
      .exactOptional(),
    pricePercentage: z
      .string()
      .meta({
        description:
          'A percentage of the price represented as a number in decimal notation (for example, `"5.4"`). Can only be set if all other fields are not set.',
      })
      .exactOptional(),
    subtableName: z
      .string()
      .meta({
        description:
          'The name of a subtable. Can only be set in table cells (not for single values), and only if all other fields are not set.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The single value of a rate group or the value of a rate group table's cell. Exactly one of `noShipping`, `flatRate`, `pricePercentage`, `carrierRateName`, `subtableName` must be set.",
  })

export type Value = z.infer<typeof ValueSchema>

export const RowSchema = z.object({
  cells: z
    .array(ValueSchema)
    .meta({
      description:
        'The list of cells that constitute the row. Must have the same length as `columnHeaders` for two-dimensional tables, a length of 1 for one-dimensional tables. Required.',
    })
    .exactOptional(),
})

export type Row = z.infer<typeof RowSchema>

export const TableSchema = z.object({
  columnHeaders: HeadersSchema.meta({
    description:
      "Headers of the table's columns. Optional: if not set then the table has only one dimension.",
  }).exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of the table. Required for subtables, ignored for the main table.' })
    .exactOptional(),
  rowHeaders: HeadersSchema.meta({
    description: "Headers of the table's rows. Required.",
  }).exactOptional(),
  rows: z
    .array(RowSchema)
    .meta({
      description:
        'The list of rows that constitute the table. Must have the same length as `rowHeaders`. Required.',
    })
    .exactOptional(),
})

export type Table = z.infer<typeof TableSchema>

export const RateGroupSchema = z.object({
  applicableShippingLabels: z
    .array(z.string())
    .meta({
      description:
        'A list of shipping labels defining the products to which this rate group applies to. This is a disjunction: only one of the labels has to match for the rate group to apply. May only be empty for the last rate group of a service. Required.',
    })
    .exactOptional(),
  carrierRates: z
    .array(CarrierRateSchema)
    .meta({
      description:
        'A list of carrier rates that can be referred to by `mainTable` or `singleValue`.',
    })
    .exactOptional(),
  mainTable: TableSchema.meta({
    description:
      'A table defining the rate group, when `singleValue` is not expressive enough. Can only be set if `singleValue` is not set.',
  }).exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Name of the rate group. Optional. If set has to be unique within shipping service.',
    })
    .exactOptional(),
  singleValue: ValueSchema.meta({
    description:
      'The value of the rate group (for example, flat rate $10). Can only be set if `mainTable` and `subtables` are not set.',
  }).exactOptional(),
  subtables: z
    .array(TableSchema)
    .meta({
      description:
        'A list of subtables referred to by `mainTable`. Can only be set if `mainTable` is set.',
    })
    .exactOptional(),
})

export type RateGroup = z.infer<typeof RateGroupSchema>

export const RegionalInventorySchema = z
  .object({
    availability: z
      .string()
      .meta({ description: 'The availability of the product.' })
      .exactOptional(),
    customAttributes: z
      .array(CustomAttributeSchema)
      .meta({
        description:
          'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#regionalInventory`".',
      })
      .exactOptional(),
    price: PriceSchema.meta({ description: 'The price of the product.' }).exactOptional(),
    regionId: z
      .string()
      .meta({ description: 'The ID uniquely identifying each region.' })
      .exactOptional(),
    salePrice: PriceSchema.meta({
      description:
        'The sale price of the product. Mandatory if `sale_price_effective_date` is defined.',
    }).exactOptional(),
    salePriceEffectiveDate: z
      .string()
      .meta({
        description:
          "A date range represented by a pair of ISO 8601 dates separated by a space, comma, or slash. Both dates might be specified as 'null' if undecided.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Regional inventory resource. contains the regional name and all attributes which are overridden for the specified region.',
  })

export type RegionalInventory = z.infer<typeof RegionalInventorySchema>

export const RegionalinventoryCustomBatchRequestEntrySchema = z
  .object({
    batchId: z
      .uint32()
      .meta({ description: 'An entry ID, unique within the batch request.' })
      .exactOptional(),
    merchantId: z.string().meta({ description: 'The ID of the managing account.' }).exactOptional(),
    method: z
      .string()
      .meta({
        description: 'Method of the batch request entry. Acceptable values are: - "`insert`" ',
      })
      .exactOptional(),
    productId: z
      .string()
      .meta({ description: 'The ID of the product for which to update price and availability.' })
      .exactOptional(),
    regionalInventory: RegionalInventorySchema.meta({
      description: 'Price and availability of the product.',
    }).exactOptional(),
  })
  .meta({ description: 'A batch entry encoding a single non-batch regional inventory request.' })

export type RegionalinventoryCustomBatchRequestEntry = z.infer<
  typeof RegionalinventoryCustomBatchRequestEntrySchema
>

export const RegionalinventoryCustomBatchRequestSchema = z.object({
  entries: z
    .array(RegionalinventoryCustomBatchRequestEntrySchema)
    .meta({ description: 'The request entries to be processed in the batch.' })
    .exactOptional(),
})

export type RegionalinventoryCustomBatchRequest = z.infer<
  typeof RegionalinventoryCustomBatchRequestSchema
>

export const RegionalinventoryCustomBatchResponseEntrySchema = z
  .object({
    batchId: z
      .uint32()
      .meta({ description: 'The ID of the request entry this entry responds to.' })
      .exactOptional(),
    errors: ErrorsSchema.meta({
      description:
        'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#regionalinventoryCustomBatchResponseEntry`".',
      })
      .exactOptional(),
    regionalInventory: RegionalInventorySchema.meta({
      description: 'Price and availability of the product.',
    }).exactOptional(),
  })
  .meta({ description: 'A batch entry encoding a single non-batch regional inventory response.' })

export type RegionalinventoryCustomBatchResponseEntry = z.infer<
  typeof RegionalinventoryCustomBatchResponseEntrySchema
>

export const RegionalinventoryCustomBatchResponseSchema = z.object({
  entries: z
    .array(RegionalinventoryCustomBatchResponseEntrySchema)
    .meta({ description: 'The result of the execution of the batch requests.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#regionalinventoryCustomBatchResponse`".',
    })
    .exactOptional(),
})

export type RegionalinventoryCustomBatchResponse = z.infer<
  typeof RegionalinventoryCustomBatchResponseSchema
>

export const ReportInteractionRequestSchema = z
  .object({
    interactionType: z
      .enum(['INTERACTION_TYPE_UNSPECIFIED', 'INTERACTION_CLICK'])
      .meta({
        description:
          'Required. Type of the interaction that is reported, for example INTERACTION_CLICK.',
      })
      .exactOptional(),
    responseToken: z
      .string()
      .meta({ description: 'Required. Token of the response when recommendation was returned.' })
      .exactOptional(),
    subtype: z
      .string()
      .meta({
        description:
          'Optional. Subtype of the recommendations this interaction happened on. This field must be set only to the value that is returned by {@link `RecommendationsService.GenerateRecommendations`} call.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Required. Type of the recommendations on which this interaction happened. This field must be set only to the value that is returned by {@link `GenerateRecommendationsResponse`} call.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to report interactions on a recommendation.' })

export type ReportInteractionRequest = z.infer<typeof ReportInteractionRequestSchema>

export const SegmentsSchema = z
  .object({
    brand: z.string().meta({ description: 'Brand of the product.' }).exactOptional(),
    categoryL1: z
      .string()
      .meta({
        description:
          "[Product category (1st level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
      })
      .exactOptional(),
    categoryL2: z
      .string()
      .meta({
        description:
          "[Product category (2nd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
      })
      .exactOptional(),
    categoryL3: z
      .string()
      .meta({
        description:
          "[Product category (3rd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
      })
      .exactOptional(),
    categoryL4: z
      .string()
      .meta({
        description:
          "[Product category (4th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
      })
      .exactOptional(),
    categoryL5: z
      .string()
      .meta({
        description:
          "[Product category (5th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
      })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description:
          'Currency in which price metrics are represented, for example, if you select `ordered_item_sales_micros`, the returned value will be represented by this currency.',
      })
      .exactOptional(),
    customLabel0: z
      .string()
      .meta({ description: 'Custom label 0 for custom grouping of products.' })
      .exactOptional(),
    customLabel1: z
      .string()
      .meta({ description: 'Custom label 1 for custom grouping of products.' })
      .exactOptional(),
    customLabel2: z
      .string()
      .meta({ description: 'Custom label 2 for custom grouping of products.' })
      .exactOptional(),
    customLabel3: z
      .string()
      .meta({ description: 'Custom label 3 for custom grouping of products.' })
      .exactOptional(),
    customLabel4: z
      .string()
      .meta({ description: 'Custom label 4 for custom grouping of products.' })
      .exactOptional(),
    customerCountryCode: z
      .string()
      .meta({
        description:
          "Code of the country where the customer is located at the time of the event. Represented in the ISO 3166 format. If the customer country cannot be determined, a special 'ZZ' code is returned.",
      })
      .exactOptional(),
    date: DateSchema.meta({
      description: 'Date in the merchant timezone to which metrics apply.',
    }).exactOptional(),
    offerId: z
      .string()
      .meta({ description: 'Merchant-provided id of the product.' })
      .exactOptional(),
    productTypeL1: z
      .string()
      .meta({
        description:
          "[Product type (1st level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
      })
      .exactOptional(),
    productTypeL2: z
      .string()
      .meta({
        description:
          "[Product type (2nd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
      })
      .exactOptional(),
    productTypeL3: z
      .string()
      .meta({
        description:
          "[Product type (3rd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
      })
      .exactOptional(),
    productTypeL4: z
      .string()
      .meta({
        description:
          "[Product type (4th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
      })
      .exactOptional(),
    productTypeL5: z
      .string()
      .meta({
        description:
          "[Product type (5th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
      })
      .exactOptional(),
    program: z
      .enum([
        'PROGRAM_UNSPECIFIED',
        'SHOPPING_ADS',
        'FREE_PRODUCT_LISTING',
        'FREE_LOCAL_PRODUCT_LISTING',
        'BUY_ON_GOOGLE_LISTING',
      ])
      .meta({ description: 'Program to which metrics apply, for example, Free Product Listing.' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of the product.' }).exactOptional(),
    week: DateSchema.meta({
      description: 'First day of the week (Monday) of the metrics date in the merchant timezone.',
    }).exactOptional(),
  })
  .meta({
    description:
      "Dimensions according to which metrics are segmented in the response. Values of product dimensions, such as `offer_id`, reflect the state of a product at the time of the corresponding event, for example, impression or order. Segment fields cannot be selected in queries without also selecting at least one metric field. Values are only set for dimensions requested explicitly in the request's search query.",
  })

export type Segments = z.infer<typeof SegmentsSchema>

export const ReportRowSchema = z
  .object({
    bestSellers: BestSellersSchema.meta({
      description:
        'Best sellers fields requested by the merchant in the query. Field values are only set if the merchant queries `BestSellersProductClusterView` or `BestSellersBrandView`.',
    }).exactOptional(),
    brand: BrandSchema.meta({
      description:
        'Brand fields requested by the merchant in the query. Field values are only set if the merchant queries `BestSellersBrandView`.',
    }).exactOptional(),
    metrics: MetricsSchema.meta({
      description:
        'Metrics requested by the merchant in the query. Metric values are only set for metrics requested explicitly in the query.',
    }).exactOptional(),
    priceCompetitiveness: PriceCompetitivenessSchema.meta({
      description:
        'Price competitiveness fields requested by the merchant in the query. Field values are only set if the merchant queries `PriceCompetitivenessProductView`.',
    }).exactOptional(),
    priceInsights: PriceInsightsSchema.meta({
      description:
        'Price insights fields requested by the merchant in the query. Field values are only set if the merchant queries `PriceInsightsProductView`.',
    }).exactOptional(),
    productCluster: ProductClusterSchema.meta({
      description:
        'Product cluster fields requested by the merchant in the query. Field values are only set if the merchant queries `BestSellersProductClusterView`.',
    }).exactOptional(),
    productView: ProductViewSchema.meta({
      description:
        'Product fields requested by the merchant in the query. Field values are only set if the merchant queries `ProductView`.',
    }).exactOptional(),
    segments: SegmentsSchema.meta({
      description:
        'Segmentation dimensions requested by the merchant in the query. Dimension values are only set for dimensions requested explicitly in the query.',
    }).exactOptional(),
  })
  .meta({ description: 'Result row returned from the search query.' })

export type ReportRow = z.infer<typeof ReportRowSchema>

export const RequestPhoneVerificationRequestSchema = z
  .object({
    languageCode: z
      .string()
      .meta({
        description:
          'Language code [IETF BCP 47 syntax](https://tools.ietf.org/html/bcp47) (for example, en-US). Language code is used to provide localized `SMS` and `PHONE_CALL`. Default language used is en-US if not provided.',
      })
      .exactOptional(),
    phoneNumber: z.string().meta({ description: 'Phone number to be verified.' }).exactOptional(),
    phoneRegionCode: z
      .string()
      .meta({
        description:
          'Required. Two letter country code for the phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes.',
      })
      .exactOptional(),
    phoneVerificationMethod: z
      .enum(['PHONE_VERIFICATION_METHOD_UNSPECIFIED', 'SMS', 'PHONE_CALL'])
      .meta({ description: 'Verification method to receive verification code.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for the RequestPhoneVerification method.' })

export type RequestPhoneVerificationRequest = z.infer<typeof RequestPhoneVerificationRequestSchema>

export const RequestPhoneVerificationResponseSchema = z
  .object({
    verificationId: z
      .string()
      .meta({
        description: 'The verification ID to use in subsequent calls to `verifyphonenumber`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the RequestPhoneVerification method.' })

export type RequestPhoneVerificationResponse = z.infer<
  typeof RequestPhoneVerificationResponseSchema
>

export const RequestReviewBuyOnGoogleProgramRequestSchema = z
  .object({})
  .meta({ description: 'Request message for the RequestReviewProgram method.' })

export type RequestReviewBuyOnGoogleProgramRequest = z.infer<
  typeof RequestReviewBuyOnGoogleProgramRequestSchema
>

export const RequestReviewFreeListingsRequestSchema = z
  .object({
    regionCode: z
      .string()
      .meta({
        description:
          'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for the RequestReviewFreeListings Program method.' })

export type RequestReviewFreeListingsRequest = z.infer<
  typeof RequestReviewFreeListingsRequestSchema
>

export const RequestReviewShoppingAdsRequestSchema = z
  .object({
    regionCode: z
      .string()
      .meta({
        description:
          'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for the RequestReviewShoppingAds program method.' })

export type RequestReviewShoppingAdsRequest = z.infer<typeof RequestReviewShoppingAdsRequestSchema>

export const ReturnAddressAddressSchema = z.object({
  country: z
    .string()
    .meta({ description: 'CLDR country code (for example, "US").' })
    .exactOptional(),
  locality: z
    .string()
    .meta({
      description:
        'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
    })
    .exactOptional(),
  postalCode: z
    .string()
    .meta({ description: 'Postal code or ZIP (for example, "94043").' })
    .exactOptional(),
  recipientName: z
    .string()
    .meta({ description: 'Name of the recipient to address returns to.' })
    .exactOptional(),
  region: z
    .string()
    .meta({
      description:
        'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
    })
    .exactOptional(),
  streetAddress: z
    .array(z.string())
    .meta({
      description:
        'Street-level part of the address. May be up to two lines, each line specified as an array element.',
    })
    .exactOptional(),
})

export type ReturnAddressAddress = z.infer<typeof ReturnAddressAddressSchema>

export const ReturnAddressSchema = z
  .object({
    address: ReturnAddressAddressSchema.meta({
      description: 'Required. The address.',
    }).exactOptional(),
    country: z
      .string()
      .meta({
        description: 'Required. The country of sale where the return address is applicable.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#returnAddress`"',
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description:
          'Required. The user-defined label of the return address. For the default address, use the label "default".',
      })
      .exactOptional(),
    phoneNumber: z
      .string()
      .meta({ description: "Required. The merchant's contact phone number regarding the return." })
      .exactOptional(),
    returnAddressId: z
      .string()
      .meta({ description: 'Return address ID generated by Google.' })
      .exactOptional(),
  })
  .meta({ description: 'Return address resource.' })

export type ReturnAddress = z.infer<typeof ReturnAddressSchema>

export const ReturnPolicyPolicySchema = z.object({
  lastReturnDate: z
    .string()
    .meta({
      description:
        'Required. Last day for returning the items. In ISO 8601 format. When specifying the return window like this, set the policy type to "lastReturnDate". Use this for seasonal overrides only.',
    })
    .exactOptional(),
  numberOfDays: z
    .string()
    .meta({
      description:
        'The number of days items can be returned after delivery, where one day is defined to be 24 hours after the delivery timestamp. When specifying the return window like this, set the policy type to "numberOfDaysAfterDelivery". Acceptable values are 30, 45, 60, 90, 100, 180, 270 and 365 for the default policy. Additional policies further allow 14, 15, 21 and 28 days, but note that for most items a minimum of 30 days is required for returns. Exceptions may be made for electronics. A policy of less than 30 days can only be applied to those items.',
    })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'Policy type. Use "lastReturnDate" for seasonal overrides only. Note that for most items a minimum of 30 days is required for returns. Exceptions may be made for electronics or non-returnable items such as food, perishables, and living things. A policy of less than 30 days can only be applied to those items. Acceptable values are: - "`lastReturnDate`" - "`lifetimeReturns`" - "`noReturns`" - "`numberOfDaysAfterDelivery`" ',
    })
    .exactOptional(),
})

export type ReturnPolicyPolicy = z.infer<typeof ReturnPolicyPolicySchema>

export const ReturnPolicySeasonalOverrideSchema = z.object({
  endDate: z
    .string()
    .meta({ description: 'Required. Last day on which the override applies. In ISO 8601 format.' })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description: 'Required. The name of the seasonal override as shown in Merchant Center.',
    })
    .exactOptional(),
  policy: ReturnPolicyPolicySchema.meta({
    description: 'Required. The policy which is in effect during that time.',
  }).exactOptional(),
  startDate: z
    .string()
    .meta({ description: 'Required. First day on which the override applies. In ISO 8601 format.' })
    .exactOptional(),
})

export type ReturnPolicySeasonalOverride = z.infer<typeof ReturnPolicySeasonalOverrideSchema>

export const ReturnPolicySchema = z
  .object({
    country: z
      .string()
      .meta({ description: 'Required. The country of sale where the return policy is applicable.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#returnPolicy`"',
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description:
          'Required. The user-defined label of the return policy. For the default policy, use the label "default".',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Required. The name of the policy as shown in Merchant Center.' })
      .exactOptional(),
    nonFreeReturnReasons: z
      .array(z.string())
      .meta({ description: 'Return reasons that will incur return fees.' })
      .exactOptional(),
    policy: ReturnPolicyPolicySchema.meta({ description: 'Required. The policy.' }).exactOptional(),
    returnPolicyId: z
      .string()
      .meta({ description: 'Return policy ID generated by Google.' })
      .exactOptional(),
    returnShippingFee: PriceSchema.meta({
      description: 'The return shipping fee that will apply to non free return reasons.',
    }).exactOptional(),
    seasonalOverrides: z
      .array(ReturnPolicySeasonalOverrideSchema)
      .meta({ description: 'An optional list of seasonal overrides.' })
      .exactOptional(),
  })
  .meta({ description: 'Return policy resource.' })

export type ReturnPolicy = z.infer<typeof ReturnPolicySchema>

export const ReturnShippingLabelSchema = z
  .object({
    carrier: z.string().meta({ description: 'Name of the carrier.' }).exactOptional(),
    labelUri: z
      .string()
      .meta({ description: 'The URL for the return shipping label in PDF format' })
      .exactOptional(),
    trackingId: z
      .string()
      .meta({ description: 'The tracking id of this return label.' })
      .exactOptional(),
  })
  .meta({ description: 'Return shipping label for a Buy on Google merchant-managed return.' })

export type ReturnShippingLabel = z.infer<typeof ReturnShippingLabelSchema>

export const ReturnaddressCustomBatchRequestEntrySchema = z.object({
  batchId: z
    .uint32()
    .meta({ description: 'An entry ID, unique within the batch request.' })
    .exactOptional(),
  merchantId: z.string().meta({ description: 'The Merchant Center account ID.' }).exactOptional(),
  method: z
    .string()
    .meta({
      description:
        'Method of the batch request entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" ',
    })
    .exactOptional(),
  returnAddress: ReturnAddressSchema.meta({
    description: 'The return address to submit. This should be set only if the method is `insert`.',
  }).exactOptional(),
  returnAddressId: z
    .string()
    .meta({
      description:
        'The return address ID. This should be set only if the method is `delete` or `get`.',
    })
    .exactOptional(),
})

export type ReturnaddressCustomBatchRequestEntry = z.infer<
  typeof ReturnaddressCustomBatchRequestEntrySchema
>

export const ReturnaddressCustomBatchRequestSchema = z.object({
  entries: z
    .array(ReturnaddressCustomBatchRequestEntrySchema)
    .meta({ description: 'The request entries to be processed in the batch.' })
    .exactOptional(),
})

export type ReturnaddressCustomBatchRequest = z.infer<typeof ReturnaddressCustomBatchRequestSchema>

export const ReturnaddressCustomBatchResponseEntrySchema = z.object({
  batchId: z
    .uint32()
    .meta({ description: 'The ID of the request entry to which this entry responds.' })
    .exactOptional(),
  errors: ErrorsSchema.meta({
    description: 'A list of errors defined if, and only if, the request failed.',
  }).exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnaddressCustomBatchResponseEntry`"',
    })
    .exactOptional(),
  returnAddress: ReturnAddressSchema.meta({
    description: 'The retrieved return address.',
  }).exactOptional(),
})

export type ReturnaddressCustomBatchResponseEntry = z.infer<
  typeof ReturnaddressCustomBatchResponseEntrySchema
>

export const ReturnaddressCustomBatchResponseSchema = z.object({
  entries: z
    .array(ReturnaddressCustomBatchResponseEntrySchema)
    .meta({ description: 'The result of the execution of the batch requests.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnaddressCustomBatchResponse`".',
    })
    .exactOptional(),
})

export type ReturnaddressCustomBatchResponse = z.infer<
  typeof ReturnaddressCustomBatchResponseSchema
>

export const ReturnaddressListResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnaddressListResponse`".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of addresses.' })
    .exactOptional(),
  resources: z.array(ReturnAddressSchema).exactOptional(),
})

export type ReturnaddressListResponse = z.infer<typeof ReturnaddressListResponseSchema>

export const ReturnpolicyCustomBatchRequestEntrySchema = z.object({
  batchId: z
    .uint32()
    .meta({ description: 'An entry ID, unique within the batch request.' })
    .exactOptional(),
  merchantId: z.string().meta({ description: 'The Merchant Center account ID.' }).exactOptional(),
  method: z
    .string()
    .meta({
      description:
        'Method of the batch request entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" ',
    })
    .exactOptional(),
  returnPolicy: ReturnPolicySchema.meta({
    description: 'The return policy to submit. This should be set only if the method is `insert`.',
  }).exactOptional(),
  returnPolicyId: z
    .string()
    .meta({
      description:
        'The return policy ID. This should be set only if the method is `delete` or `get`.',
    })
    .exactOptional(),
})

export type ReturnpolicyCustomBatchRequestEntry = z.infer<
  typeof ReturnpolicyCustomBatchRequestEntrySchema
>

export const ReturnpolicyCustomBatchRequestSchema = z.object({
  entries: z
    .array(ReturnpolicyCustomBatchRequestEntrySchema)
    .meta({ description: 'The request entries to be processed in the batch.' })
    .exactOptional(),
})

export type ReturnpolicyCustomBatchRequest = z.infer<typeof ReturnpolicyCustomBatchRequestSchema>

export const ReturnpolicyCustomBatchResponseEntrySchema = z.object({
  batchId: z
    .uint32()
    .meta({ description: 'The ID of the request entry to which this entry responds.' })
    .exactOptional(),
  errors: ErrorsSchema.meta({
    description: 'A list of errors defined if, and only if, the request failed.',
  }).exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnpolicyCustomBatchResponseEntry`"',
    })
    .exactOptional(),
  returnPolicy: ReturnPolicySchema.meta({
    description: 'The retrieved return policy.',
  }).exactOptional(),
})

export type ReturnpolicyCustomBatchResponseEntry = z.infer<
  typeof ReturnpolicyCustomBatchResponseEntrySchema
>

export const ReturnpolicyCustomBatchResponseSchema = z.object({
  entries: z
    .array(ReturnpolicyCustomBatchResponseEntrySchema)
    .meta({ description: 'The result of the execution of the batch requests.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnpolicyCustomBatchResponse`".',
    })
    .exactOptional(),
})

export type ReturnpolicyCustomBatchResponse = z.infer<typeof ReturnpolicyCustomBatchResponseSchema>

export const ReturnpolicyListResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnpolicyListResponse`".',
    })
    .exactOptional(),
  resources: z.array(ReturnPolicySchema).exactOptional(),
})

export type ReturnpolicyListResponse = z.infer<typeof ReturnpolicyListResponseSchema>

export const SearchRequestSchema = z
  .object({
    pageSize: z
      .int32()
      .meta({
        description:
          'Number of ReportRows to retrieve in a single page. Defaults to the maximum of 1000. Values above 1000 are coerced to 1000.',
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          'Token of the page to retrieve. If not specified, the first page of results is returned. In order to request the next page of results, the value obtained from `next_page_token` in the previous response should be used.',
      })
      .exactOptional(),
    query: z
      .string()
      .meta({
        description:
          'Required. Query that defines performance metrics to retrieve and dimensions according to which the metrics are to be segmented. For details on how to construct your query, see the [Query Language guide](https://developers.google.com/shopping-content/guides/reports/query-language/overview).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for the ReportService.Search method.' })

export type SearchRequest = z.infer<typeof SearchRequestSchema>

export const SearchResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token which can be sent as `page_token` to retrieve the next page. If omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    results: z
      .array(ReportRowSchema)
      .meta({ description: 'Rows that matched the search query.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the ReportService.Search method.' })

export type SearchResponse = z.infer<typeof SearchResponseSchema>

export const ServiceSchema = z.object({
  active: z
    .boolean()
    .meta({
      description: 'A boolean exposing the active status of the shipping service. Required.',
    })
    .exactOptional(),
  currency: z
    .string()
    .meta({
      description:
        'The CLDR code of the currency to which this service applies. Must match that of the prices in rate groups.',
    })
    .exactOptional(),
  deliveryCountry: z
    .string()
    .meta({
      description: 'The CLDR territory code of the country to which the service applies. Required.',
    })
    .exactOptional(),
  deliveryTime: DeliveryTimeSchema.meta({
    description:
      'Time spent in various aspects from order to the delivery of the product. Required.',
  }).exactOptional(),
  eligibility: z
    .string()
    .meta({
      description:
        'Eligibility for this service. Acceptable values are: - "`All scenarios`" - "`All scenarios except Shopping Actions`" - "`Shopping Actions`" ',
    })
    .exactOptional(),
  minimumOrderValue: PriceSchema.meta({
    description:
      'Minimum order value for this service. If set, indicates that customers will have to spend at least this amount. All prices within a service must have the same currency. Cannot be set together with minimum_order_value_table.',
  }).exactOptional(),
  minimumOrderValueTable: MinimumOrderValueTableSchema.meta({
    description:
      'Table of per store minimum order values for the pickup fulfillment type. Cannot be set together with minimum_order_value.',
  }).exactOptional(),
  name: z
    .string()
    .meta({
      description: 'Free-form name of the service. Must be unique within target account. Required.',
    })
    .exactOptional(),
  pickupService: PickupCarrierServiceSchema.meta({
    description:
      'The carrier-service pair delivering items to collection points. The list of supported pickup services can be retrieved through the `getSupportedPickupServices` method. Required if and only if the service delivery type is `pickup`.',
  }).exactOptional(),
  rateGroups: z
    .array(RateGroupSchema)
    .meta({
      description:
        'Shipping rate group definitions. Only the last one is allowed to have an empty `applicableShippingLabels`, which means "everything else". The other `applicableShippingLabels` must not overlap.',
    })
    .exactOptional(),
  shipmentType: z
    .string()
    .meta({
      description:
        'Type of locations this service ships orders to. Acceptable values are: - "`delivery`" - "`pickup`" ',
    })
    .exactOptional(),
})

export type Service = z.infer<typeof ServiceSchema>

export const SettlementReportSchema = z
  .object({
    endDate: z
      .string()
      .meta({
        description:
          'The end date on which all transactions are included in the report, in ISO 8601 format.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#settlementReport`"',
      })
      .exactOptional(),
    previousBalance: PriceSchema.meta({
      description:
        'The residual amount from the previous invoice. This is set only if the previous invoices are not paid because of negative balance.',
    }).exactOptional(),
    settlementId: z
      .string()
      .meta({ description: 'The ID of the settlement report.' })
      .exactOptional(),
    startDate: z
      .string()
      .meta({
        description:
          'The start date on which all transactions are included in the report, in ISO 8601 format.',
      })
      .exactOptional(),
    transferAmount: PriceSchema.meta({
      description: 'The money due to the merchant.',
    }).exactOptional(),
    transferDate: z
      .string()
      .meta({
        description:
          'Date on which transfer for this payment was initiated by Google, in ISO 8601 format.',
      })
      .exactOptional(),
    transferIds: z
      .array(z.string())
      .meta({
        description:
          'The list of bank identifiers used for the transfer. For example, Trace ID for Federal Automated Clearing House (ACH). This may also be known as the Wire ID.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      ' Settlement reports detail order-level and item-level credits and debits between you and Google.',
  })

export type SettlementReport = z.infer<typeof SettlementReportSchema>

export const SettlementTransactionAmountCommissionSchema = z.object({
  category: z
    .string()
    .meta({
      description:
        'The category of the commission. Acceptable values are: - "`animalsAndPetSupplies`" - "`dogCatFoodAndCatLitter`" - "`apparelAndAccessories`" - "`shoesHandbagsAndSunglasses`" - "`costumesAndAccessories`" - "`jewelry`" - "`watches`" - "`hobbiesArtsAndCrafts`" - "`homeAndGarden`" - "`entertainmentCollectibles`" - "`collectibleCoins`" - "`sportsCollectibles`" - "`sportingGoods`" - "`toysAndGames`" - "`musicalInstruments`" - "`giftCards`" - "`babyAndToddler`" - "`babyFoodWipesAndDiapers`" - "`businessAndIndustrial`" - "`camerasOpticsAndPhotography`" - "`consumerElectronics`" - "`electronicsAccessories`" - "`personalComputers`" - "`videoGameConsoles`" - "`foodAndGrocery`" - "`beverages`" - "`tobaccoProducts`" - "`furniture`" - "`hardware`" - "`buildingMaterials`" - "`tools`" - "`healthAndPersonalCare`" - "`beauty`" - "`householdSupplies`" - "`kitchenAndDining`" - "`majorAppliances`" - "`luggageAndBags`" - "`media`" - "`officeSupplies`" - "`softwareAndVideoGames`" - "`vehiclePartsAndAccessories`" - "`vehicleTiresAndWheels`" - "`vehicles`" - "`everythingElse`" ',
    })
    .exactOptional(),
  rate: z.string().meta({ description: 'Rate of the commission in percentage.' }).exactOptional(),
})

export type SettlementTransactionAmountCommission = z.infer<
  typeof SettlementTransactionAmountCommissionSchema
>

export const SettlementTransactionAmountSchema = z.object({
  commission: SettlementTransactionAmountCommissionSchema.exactOptional(),
  description: z
    .string()
    .meta({
      description:
        'The description of the event. Acceptable values are: - "`taxWithhold`" - "`principal`" - "`principalAdjustment`" - "`shippingFee`" - "`merchantRemittedSalesTax`" - "`googleRemittedSalesTax`" - "`merchantCoupon`" - "`merchantCouponTax`" - "`merchantRemittedDisposalTax`" - "`googleRemittedDisposalTax`" - "`merchantRemittedRedemptionFee`" - "`googleRemittedRedemptionFee`" - "`eeeEcoFee`" - "`furnitureEcoFee`" - "`copyPrivateFee`" - "`eeeEcoFeeCommission`" - "`furnitureEcoFeeCommission`" - "`copyPrivateFeeCommission`" - "`principalRefund`" - "`principalRefundTax`" - "`itemCommission`" - "`adjustmentCommission`" - "`shippingFeeCommission`" - "`commissionRefund`" - "`damaged`" - "`damagedOrDefectiveItem`" - "`expiredItem`" - "`faultyItem`" - "`incorrectItemReceived`" - "`itemMissing`" - "`qualityNotExpected`" - "`receivedTooLate`" - "`storePackageMissing`" - "`transitPackageMissing`" - "`unsuccessfulDeliveryUndeliverable`" - "`wrongChargeInStore`" - "`wrongItem`" - "`returns`" - "`undeliverable`" - "`issueRelatedRefundAndReplacementAmountDescription`" - "`refundFromMerchant`" - "`returnLabelShippingFee`" - "`lumpSumCorrection`" - "`pspFee`" - "`principalRefundDoesNotFit`" - "`principalRefundOrderedWrongItem`" - "`principalRefundQualityNotExpected`" - "`principalRefundBetterPriceFound`" - "`principalRefundNoLongerNeeded`" - "`principalRefundChangedMind`" - "`principalRefundReceivedTooLate`" - "`principalRefundIncorrectItemReceived`" - "`principalRefundDamagedOrDefectiveItem`" - "`principalRefundDidNotMatchDescription`" - "`principalRefundExpiredItem`" ',
    })
    .exactOptional(),
  transactionAmount: PriceSchema.meta({
    description: 'The amount that contributes to the line item price.',
  }).exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'The type of the amount. Acceptable values are: - "`itemPrice`" - "`orderPrice`" - "`refund`" - "`earlyRefund`" - "`courtesyRefund`" - "`returnRefund`" - "`returnLabelShippingFeeAmount`" - "`lumpSumCorrectionAmount`" ',
    })
    .exactOptional(),
})

export type SettlementTransactionAmount = z.infer<typeof SettlementTransactionAmountSchema>

export const SettlementTransactionIdentifiersSchema = z.object({
  adjustmentId: z
    .string()
    .meta({ description: "The identifier of the adjustments, if it's available." })
    .exactOptional(),
  merchantOrderId: z
    .string()
    .meta({ description: 'The merchant provided order ID.' })
    .exactOptional(),
  orderItemId: z.string().meta({ description: 'The identifier of the item.' }).exactOptional(),
  settlementEntryId: z
    .string()
    .meta({ description: 'The unique ID of the settlement transaction entry.' })
    .exactOptional(),
  shipmentIds: z
    .array(z.string())
    .meta({ description: 'The shipment ids for the item.' })
    .exactOptional(),
  transactionId: z.string().meta({ description: 'The Google transaction ID.' }).exactOptional(),
})

export type SettlementTransactionIdentifiers = z.infer<
  typeof SettlementTransactionIdentifiersSchema
>

export const SettlementTransactionTransactionSchema = z.object({
  postDate: z
    .string()
    .meta({ description: 'The time on which the event occurred in ISO 8601 format.' })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'The type of the transaction that occurred. Acceptable values are: - "`order`" - "`reversal`" - "`orderRefund`" - "`reversalRefund`" - "`issueRelatedRefundAndReplacement`" - "`returnLabelShippingFeeTransaction`" - "`reversalIssueRelatedRefundAndReplacement`" - "`reversalReturnLabelShippingFeeTransaction`" - "`lumpSumCorrectionTransaction`" ',
    })
    .exactOptional(),
})

export type SettlementTransactionTransaction = z.infer<
  typeof SettlementTransactionTransactionSchema
>

export const SettlementTransactionSchema = z
  .object({
    amount: SettlementTransactionAmountSchema.meta({
      description: 'The amount for the transaction.',
    }).exactOptional(),
    identifiers: SettlementTransactionIdentifiersSchema.meta({
      description: 'Identifiers of the transaction.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#settlementTransaction`"',
      })
      .exactOptional(),
    transaction: SettlementTransactionTransactionSchema.meta({
      description: 'Details of the transaction.',
    }).exactOptional(),
  })
  .meta({
    description: 'Settlement transactions give a detailed breakdown of the settlement report.',
  })

export type SettlementTransaction = z.infer<typeof SettlementTransactionSchema>

export const SettlementreportsListResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#settlementreportsListResponse`".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of returns.' })
    .exactOptional(),
  resources: z.array(SettlementReportSchema).exactOptional(),
})

export type SettlementreportsListResponse = z.infer<typeof SettlementreportsListResponseSchema>

export const SettlementtransactionsListResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#settlementtransactionsListResponse`".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of returns.' })
    .exactOptional(),
  resources: z.array(SettlementTransactionSchema).exactOptional(),
})

export type SettlementtransactionsListResponse = z.infer<
  typeof SettlementtransactionsListResponseSchema
>

export const WarehouseCutoffTimeSchema = z.object({
  hour: z
    .int32()
    .meta({
      description:
        'Required. Hour (24-hour clock) of the cutoff time until which an order has to be placed to be processed in the same day by the warehouse. Hour is based on the timezone of warehouse.',
    })
    .exactOptional(),
  minute: z
    .int32()
    .meta({
      description:
        'Required. Minute of the cutoff time until which an order has to be placed to be processed in the same day by the warehouse. Minute is based on the timezone of warehouse.',
    })
    .exactOptional(),
})

export type WarehouseCutoffTime = z.infer<typeof WarehouseCutoffTimeSchema>

export const WarehouseSchema = z
  .object({
    businessDayConfig: BusinessDayConfigSchema.meta({
      description:
        'Business days of the warehouse. If not set, will be Monday to Friday by default.',
    }).exactOptional(),
    cutoffTime: WarehouseCutoffTimeSchema.meta({
      description:
        'Required. The latest time of day that an order can be accepted and begin processing. Later orders will be processed in the next day. The time is based on the warehouse postal code.',
    }).exactOptional(),
    handlingDays: z
      .string()
      .meta({
        description:
          'Required. The number of days it takes for this warehouse to pack up and ship an item. This is on the warehouse level, but can be overridden on the offer level based on the attributes of an item.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Required. The name of the warehouse. Must be unique within account.' })
      .exactOptional(),
    shippingAddress: AddressSchema.meta({
      description: 'Required. Shipping address of the warehouse.',
    }).exactOptional(),
  })
  .meta({ description: 'A fulfillment warehouse, which stores and handles inventory.' })

export type Warehouse = z.infer<typeof WarehouseSchema>

export const ShippingSettingsSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description:
          'The ID of the account to which these account shipping settings belong. Ignored upon update, always present in get request responses.',
      })
      .exactOptional(),
    postalCodeGroups: z
      .array(PostalCodeGroupSchema)
      .meta({
        description:
          'A list of postal code groups that can be referred to in `services`. Optional.',
      })
      .exactOptional(),
    services: z
      .array(ServiceSchema)
      .meta({ description: "The target account's list of services. Optional." })
      .exactOptional(),
    warehouses: z
      .array(WarehouseSchema)
      .meta({
        description: 'Optional. A list of warehouses which can be referred to in `services`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The merchant account's shipping settings. All methods except getsupportedcarriers and getsupportedholidays require the admin role.",
  })

export type ShippingSettings = z.infer<typeof ShippingSettingsSchema>

export const ShippingsettingsCustomBatchRequestEntrySchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description: 'The ID of the account for which to get/update account shipping settings.',
      })
      .exactOptional(),
    batchId: z
      .uint32()
      .meta({ description: 'An entry ID, unique within the batch request.' })
      .exactOptional(),
    merchantId: z.string().meta({ description: 'The ID of the managing account.' }).exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'The method of the batch entry. Acceptable values are: - "`get`" - "`update`" ',
      })
      .exactOptional(),
    shippingSettings: ShippingSettingsSchema.meta({
      description:
        'The account shipping settings to update. Only defined if the method is `update`.',
    }).exactOptional(),
  })
  .meta({ description: 'A batch entry encoding a single non-batch shippingsettings request.' })

export type ShippingsettingsCustomBatchRequestEntry = z.infer<
  typeof ShippingsettingsCustomBatchRequestEntrySchema
>

export const ShippingsettingsCustomBatchRequestSchema = z.object({
  entries: z
    .array(ShippingsettingsCustomBatchRequestEntrySchema)
    .meta({ description: 'The request entries to be processed in the batch.' })
    .exactOptional(),
})

export type ShippingsettingsCustomBatchRequest = z.infer<
  typeof ShippingsettingsCustomBatchRequestSchema
>

export const ShippingsettingsCustomBatchResponseEntrySchema = z
  .object({
    batchId: z
      .uint32()
      .meta({ description: 'The ID of the request entry to which this entry responds.' })
      .exactOptional(),
    errors: ErrorsSchema.meta({
      description:
        'A list of errors for failed custombatch entries. *Note:* Schema errors fail the whole request.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsCustomBatchResponseEntry`"',
      })
      .exactOptional(),
    shippingSettings: ShippingSettingsSchema.meta({
      description: 'The retrieved or updated account shipping settings.',
    }).exactOptional(),
  })
  .meta({ description: 'A batch entry encoding a single non-batch shipping settings response.' })

export type ShippingsettingsCustomBatchResponseEntry = z.infer<
  typeof ShippingsettingsCustomBatchResponseEntrySchema
>

export const ShippingsettingsCustomBatchResponseSchema = z.object({
  entries: z
    .array(ShippingsettingsCustomBatchResponseEntrySchema)
    .meta({ description: 'The result of the execution of the batch requests.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsCustomBatchResponse`".',
    })
    .exactOptional(),
})

export type ShippingsettingsCustomBatchResponse = z.infer<
  typeof ShippingsettingsCustomBatchResponseSchema
>

export const ShippingsettingsGetSupportedCarriersResponseSchema = z.object({
  carriers: z
    .array(CarriersCarrierSchema)
    .meta({ description: 'A list of supported carriers. May be empty.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsGetSupportedCarriersResponse`".',
    })
    .exactOptional(),
})

export type ShippingsettingsGetSupportedCarriersResponse = z.infer<
  typeof ShippingsettingsGetSupportedCarriersResponseSchema
>

export const ShippingsettingsGetSupportedHolidaysResponseSchema = z.object({
  holidays: z
    .array(HolidaysHolidaySchema)
    .meta({ description: 'A list of holidays applicable for delivery guarantees. May be empty.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsGetSupportedHolidaysResponse`".',
    })
    .exactOptional(),
})

export type ShippingsettingsGetSupportedHolidaysResponse = z.infer<
  typeof ShippingsettingsGetSupportedHolidaysResponseSchema
>

export const ShippingsettingsGetSupportedPickupServicesResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsGetSupportedPickupServicesResponse`".',
    })
    .exactOptional(),
  pickupServices: z
    .array(PickupServicesPickupServiceSchema)
    .meta({ description: 'A list of supported pickup services. May be empty.' })
    .exactOptional(),
})

export type ShippingsettingsGetSupportedPickupServicesResponse = z.infer<
  typeof ShippingsettingsGetSupportedPickupServicesResponseSchema
>

export const ShippingsettingsListResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsListResponse`".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of shipping settings.' })
    .exactOptional(),
  resources: z.array(ShippingSettingsSchema).exactOptional(),
})

export type ShippingsettingsListResponse = z.infer<typeof ShippingsettingsListResponseSchema>

export const ShoppingAdsProgramStatusReviewIneligibilityReasonDetailsSchema = z
  .object({
    cooldownTime: z
      .string()
      .meta({
        description:
          'This timestamp represents end of cooldown period for review ineligbility reason `IN_COOLDOWN_PERIOD`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional details for review ineligibility reasons.' })

export type ShoppingAdsProgramStatusReviewIneligibilityReasonDetails = z.infer<
  typeof ShoppingAdsProgramStatusReviewIneligibilityReasonDetailsSchema
>

export const ShoppingAdsProgramStatusRegionStatusSchema = z
  .object({
    disapprovalDate: z
      .string()
      .meta({
        description:
          'Date by which eligibilityStatus will go from `WARNING` to `DISAPPROVED`. Only visible when your eligibilityStatus is WARNING. In [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DD`.',
      })
      .exactOptional(),
    eligibilityStatus: z
      .enum([
        'STATE_UNSPECIFIED',
        'APPROVED',
        'DISAPPROVED',
        'WARNING',
        'UNDER_REVIEW',
        'PENDING_REVIEW',
        'ONBOARDING',
      ])
      .meta({ description: 'Eligibility status of the Shopping Ads program.' })
      .exactOptional(),
    onboardingIssues: z
      .array(z.string())
      .meta({ description: 'Issues that must be fixed to be eligible for review.' })
      .exactOptional(),
    regionCodes: z
      .array(z.string())
      .meta({
        description:
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) codes for all the regions with the same `eligibilityStatus` and `reviewEligibility`.',
      })
      .exactOptional(),
    reviewEligibilityStatus: z
      .enum(['REVIEW_ELIGIBILITY_UNSPECIFIED', 'ELIGIBLE', 'INELIGIBLE'])
      .meta({
        description:
          'If a program is eligible for review in a specific region. Only visible if `eligibilityStatus` is `DISAPPROVED`.',
      })
      .exactOptional(),
    reviewIneligibilityReason: z
      .enum([
        'REVIEW_INELIGIBILITY_REASON_UNSPECIFIED',
        'ONBOARDING_ISSUES',
        'NOT_ENOUGH_OFFERS',
        'IN_COOLDOWN_PERIOD',
        'ALREADY_UNDER_REVIEW',
        'NO_REVIEW_REQUIRED',
        'WILL_BE_REVIEWED_AUTOMATICALLY',
        'IS_RETIRED',
        'ALREADY_REVIEWED',
      ])
      .meta({ description: 'Review ineligibility reason if account is not eligible for review.' })
      .exactOptional(),
    reviewIneligibilityReasonDescription: z
      .string()
      .meta({
        description:
          'Reason a program in a specific region isn’t eligible for review. Only visible if `reviewEligibilityStatus` is `INELIGIBLE`.',
      })
      .exactOptional(),
    reviewIneligibilityReasonDetails:
      ShoppingAdsProgramStatusReviewIneligibilityReasonDetailsSchema.meta({
        description:
          'Additional information for ineligibility. If `reviewIneligibilityReason` is `IN_COOLDOWN_PERIOD`, a timestamp for the end of the cooldown period is provided.',
      }).exactOptional(),
    reviewIssues: z
      .array(z.string())
      .meta({
        description:
          'Issues evaluated in the review process. Fix all issues before requesting a review.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Status of program and region.' })

export type ShoppingAdsProgramStatusRegionStatus = z.infer<
  typeof ShoppingAdsProgramStatusRegionStatusSchema
>

export const ShoppingAdsProgramStatusSchema = z
  .object({
    globalState: z
      .enum(['PROGRAM_STATE_UNSPECIFIED', 'NOT_ENABLED', 'NO_OFFERS_UPLOADED', 'ENABLED'])
      .meta({
        description: 'State of the program. `ENABLED` if there are offers for at least one region.',
      })
      .exactOptional(),
    regionStatuses: z
      .array(ShoppingAdsProgramStatusRegionStatusSchema)
      .meta({
        description:
          'Status of the program in each region. Regions with the same status and review eligibility are grouped together in `regionCodes`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for GetShoppingAdsProgramStatus.' })

export type ShoppingAdsProgramStatus = z.infer<typeof ShoppingAdsProgramStatusSchema>

export const UndeleteConversionSourceRequestSchema = z
  .object({})
  .meta({ description: 'Request message for the UndeleteConversionSource method.' })

export type UndeleteConversionSourceRequest = z.infer<typeof UndeleteConversionSourceRequestSchema>

export const VerifyPhoneNumberRequestSchema = z
  .object({
    phoneVerificationMethod: z
      .enum(['PHONE_VERIFICATION_METHOD_UNSPECIFIED', 'SMS', 'PHONE_CALL'])
      .meta({ description: 'Verification method used to receive verification code.' })
      .exactOptional(),
    verificationCode: z
      .string()
      .meta({
        description: 'The verification code that was sent to the phone number for validation.',
      })
      .exactOptional(),
    verificationId: z
      .string()
      .meta({ description: 'The verification ID returned by `requestphoneverification`.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for the VerifyPhoneNumber method.' })

export type VerifyPhoneNumberRequest = z.infer<typeof VerifyPhoneNumberRequestSchema>

export const VerifyPhoneNumberResponseSchema = z
  .object({
    verifiedPhoneNumber: z
      .string()
      .meta({
        description:
          'Verified phone number if verification is successful. This phone number can only be replaced by another verified phone number.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for the VerifyPhoneNumber method.' })

export type VerifyPhoneNumberResponse = z.infer<typeof VerifyPhoneNumberResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: AccountsAuthInfoResponseSchema,
})

export const postAccountsBatchHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AccountsCustomBatchRequestSchema,
  response: AccountsCustomBatchResponseSchema,
})

export const postAccountsAccountIdCredentialsHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AccountCredentialsSchema,
  response: AccountCredentialsSchema,
})

export const getAccountsAccountIdLabelsHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListAccountLabelsResponseSchema,
})

export const postAccountsAccountIdLabelsHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AccountLabelSchema,
  response: AccountLabelSchema,
})

export const deleteAccountsAccountIdLabelsLabelIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), labelId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const patchAccountsAccountIdLabelsLabelIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), labelId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AccountLabelSchema,
  response: AccountLabelSchema,
})

export const getAccountsAccountIdReturncarrierHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ListAccountReturnCarrierResponseSchema,
})

export const postAccountsAccountIdReturncarrierHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AccountReturnCarrierSchema,
  response: AccountReturnCarrierSchema,
})

export const deleteAccountsAccountIdReturncarrierCarrierAccountIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), carrierAccountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const patchAccountsAccountIdReturncarrierCarrierAccountIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), carrierAccountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AccountReturnCarrierSchema,
  response: AccountReturnCarrierSchema,
})

export const postAccountstatusesBatchHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AccountstatusesCustomBatchRequestSchema,
  response: AccountstatusesCustomBatchResponseSchema,
})

export const postAccounttaxBatchHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AccounttaxCustomBatchRequestSchema,
  response: AccounttaxCustomBatchResponseSchema,
})

export const postDatafeedsBatchHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DatafeedsCustomBatchRequestSchema,
  response: DatafeedsCustomBatchResponseSchema,
})

export const postDatafeedstatusesBatchHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DatafeedstatusesCustomBatchRequestSchema,
  response: DatafeedstatusesCustomBatchResponseSchema,
})

export const postLiasettingsBatchHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: LiasettingsCustomBatchRequestSchema,
  response: LiasettingsCustomBatchResponseSchema,
})

export const getLiasettingsPosdataprovidersHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: LiasettingsListPosDataProvidersResponseSchema,
})

export const postLocalinventoryBatchHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: LocalinventoryCustomBatchRequestSchema,
  response: LocalinventoryCustomBatchResponseSchema,
})

export const postPosBatchHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PosCustomBatchRequestSchema,
  response: PosCustomBatchResponseSchema,
})

export const postProductsBatchHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ProductsCustomBatchRequestSchema,
  response: ProductsCustomBatchResponseSchema,
})

export const postProductstatusesBatchHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ProductstatusesCustomBatchRequestSchema,
  response: ProductstatusesCustomBatchResponseSchema,
})

export const postRegionalinventoryBatchHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RegionalinventoryCustomBatchRequestSchema,
  response: RegionalinventoryCustomBatchResponseSchema,
})

export const postReturnaddressBatchHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ReturnaddressCustomBatchRequestSchema,
  response: ReturnaddressCustomBatchResponseSchema,
})

export const postReturnpolicyBatchHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ReturnpolicyCustomBatchRequestSchema,
  response: ReturnpolicyCustomBatchResponseSchema,
})

export const postShippingsettingsBatchHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ShippingsettingsCustomBatchRequestSchema,
  response: ShippingsettingsCustomBatchResponseSchema,
})

export const getCssGroupIdCssesHandler = defineHandler({
  param: z.object({ cssGroupId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCssesResponseSchema,
})

export const getCssGroupIdCssesCssDomainIdHandler = defineHandler({
  param: z.object({ cssGroupId: z.string(), cssDomainId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: CssSchema,
})

export const postCssGroupIdCssesCssDomainIdUpdatelabelsHandler = defineHandler({
  param: z.object({ cssGroupId: z.string(), cssDomainId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: LabelIdsSchema,
  response: CssSchema,
})

export const getMerchantIdAccountsHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    label: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z.enum(['MERCHANT', 'CSS']).exactOptional(),
  }),
  response: AccountsListResponseSchema,
})

export const postMerchantIdAccountsHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AccountSchema,
  response: AccountSchema,
})

export const getMerchantIdAccountsAccountIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    view: z.enum(['MERCHANT', 'CSS']).exactOptional(),
  }),
  response: AccountSchema,
})

export const putMerchantIdAccountsAccountIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AccountSchema,
  response: AccountSchema,
})

export const deleteMerchantIdAccountsAccountIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
})

export const postMerchantIdAccountsAccountIdClaimwebsiteHandler = defineHandler({
  param: z.object({ merchantId: z.string(), accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    overwrite: z.stringbool().exactOptional(),
  }),
  response: AccountsClaimWebsiteResponseSchema,
})

export const postMerchantIdAccountsAccountIdLinkHandler = defineHandler({
  param: z.object({ merchantId: z.string(), accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AccountsLinkRequestSchema,
  response: AccountsLinkResponseSchema,
})

export const getMerchantIdAccountsAccountIdListlinksHandler = defineHandler({
  param: z.object({ merchantId: z.string(), accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: AccountsListLinksResponseSchema,
})

export const postMerchantIdAccountsAccountIdRequestphoneverificationHandler = defineHandler({
  param: z.object({ merchantId: z.string(), accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RequestPhoneVerificationRequestSchema,
  response: RequestPhoneVerificationResponseSchema,
})

export const postMerchantIdAccountsAccountIdUpdatelabelsHandler = defineHandler({
  param: z.object({ merchantId: z.string(), accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AccountsUpdateLabelsRequestSchema,
  response: AccountsUpdateLabelsResponseSchema,
})

export const postMerchantIdAccountsAccountIdVerifyphonenumberHandler = defineHandler({
  param: z.object({ merchantId: z.string(), accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: VerifyPhoneNumberRequestSchema,
  response: VerifyPhoneNumberResponseSchema,
})

export const getMerchantIdAccountstatusesHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    destinations: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: AccountstatusesListResponseSchema,
})

export const getMerchantIdAccountstatusesAccountIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    destinations: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: AccountStatusSchema,
})

export const getMerchantIdAccounttaxHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: AccounttaxListResponseSchema,
})

export const getMerchantIdAccounttaxAccountIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: AccountTaxSchema,
})

export const putMerchantIdAccounttaxAccountIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AccountTaxSchema,
  response: AccountTaxSchema,
})

export const getMerchantIdBuyongoogleprogramsRegionCodeHandler = defineHandler({
  param: z.object({ merchantId: z.string(), regionCode: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: BuyOnGoogleProgramStatusSchema,
})

export const patchMerchantIdBuyongoogleprogramsRegionCodeHandler = defineHandler({
  param: z.object({ merchantId: z.string(), regionCode: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: BuyOnGoogleProgramStatusSchema,
  response: BuyOnGoogleProgramStatusSchema,
})

export const postMerchantIdBuyongoogleprogramsRegionCodeActivateHandler = defineHandler({
  param: z.object({ merchantId: z.string(), regionCode: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ActivateBuyOnGoogleProgramRequestSchema,
})

export const postMerchantIdBuyongoogleprogramsRegionCodeOnboardHandler = defineHandler({
  param: z.object({ merchantId: z.string(), regionCode: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OnboardBuyOnGoogleProgramRequestSchema,
})

export const postMerchantIdBuyongoogleprogramsRegionCodePauseHandler = defineHandler({
  param: z.object({ merchantId: z.string(), regionCode: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PauseBuyOnGoogleProgramRequestSchema,
})

export const postMerchantIdBuyongoogleprogramsRegionCodeRequestreviewHandler = defineHandler({
  param: z.object({ merchantId: z.string(), regionCode: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RequestReviewBuyOnGoogleProgramRequestSchema,
})

export const getMerchantIdCollectionsHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCollectionsResponseSchema,
})

export const postMerchantIdCollectionsHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CollectionSchema,
  response: CollectionSchema,
})

export const getMerchantIdCollectionsCollectionIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), collectionId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: CollectionSchema,
})

export const deleteMerchantIdCollectionsCollectionIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), collectionId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const getMerchantIdCollectionstatusesHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCollectionStatusesResponseSchema,
})

export const getMerchantIdCollectionstatusesCollectionIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), collectionId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: CollectionStatusSchema,
})

export const getMerchantIdConversionsourcesHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    showDeleted: z.stringbool().exactOptional(),
  }),
  response: ListConversionSourcesResponseSchema,
})

export const postMerchantIdConversionsourcesHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ConversionSourceSchema,
  response: ConversionSourceSchema,
})

export const getMerchantIdConversionsourcesConversionSourceIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), conversionSourceId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ConversionSourceSchema,
})

export const deleteMerchantIdConversionsourcesConversionSourceIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), conversionSourceId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const patchMerchantIdConversionsourcesConversionSourceIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), conversionSourceId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: ConversionSourceSchema,
  response: ConversionSourceSchema,
})

export const postMerchantIdConversionsourcesConversionSourceIdUndeleteHandler = defineHandler({
  param: z.object({ merchantId: z.string(), conversionSourceId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: UndeleteConversionSourceRequestSchema,
})

export const getMerchantIdDatafeedsHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: DatafeedsListResponseSchema,
})

export const postMerchantIdDatafeedsHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DatafeedSchema,
  response: DatafeedSchema,
})

export const getMerchantIdDatafeedsDatafeedIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), datafeedId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: DatafeedSchema,
})

export const putMerchantIdDatafeedsDatafeedIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), datafeedId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DatafeedSchema,
  response: DatafeedSchema,
})

export const deleteMerchantIdDatafeedsDatafeedIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), datafeedId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const postMerchantIdDatafeedsDatafeedIdFetchNowHandler = defineHandler({
  param: z.object({ merchantId: z.string(), datafeedId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: DatafeedsFetchNowResponseSchema,
})

export const getMerchantIdDatafeedstatusesHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: DatafeedstatusesListResponseSchema,
})

export const getMerchantIdDatafeedstatusesDatafeedIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), datafeedId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    country: z.string().exactOptional(),
    feedLabel: z.string().exactOptional(),
    language: z.string().exactOptional(),
  }),
  response: DatafeedStatusSchema,
})

export const getMerchantIdFreelistingsprogramHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: FreeListingsProgramStatusSchema,
})

export const postMerchantIdFreelistingsprogramRequestreviewHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RequestReviewFreeListingsRequestSchema,
})

export const getMerchantIdLiasettingsHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: LiasettingsListResponseSchema,
})

export const getMerchantIdLiasettingsAccountIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: LiaSettingsSchema,
})

export const putMerchantIdLiasettingsAccountIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: LiaSettingsSchema,
  response: LiaSettingsSchema,
})

export const getMerchantIdLiasettingsAccountIdAccessiblegmbaccountsHandler = defineHandler({
  param: z.object({ merchantId: z.string(), accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: LiasettingsGetAccessibleGmbAccountsResponseSchema,
})

export const postMerchantIdLiasettingsAccountIdRequestgmbaccessHandler = defineHandler({
  param: z.object({ merchantId: z.string(), accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    gmbEmail: z.string(),
  }),
  response: LiasettingsRequestGmbAccessResponseSchema,
})

export const postMerchantIdLiasettingsAccountIdRequestinventoryverificationCountryHandler =
  defineHandler({
    param: z.object({ merchantId: z.string(), accountId: z.string(), country: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    response: LiasettingsRequestInventoryVerificationResponseSchema,
  })

export const postMerchantIdLiasettingsAccountIdSetinventoryverificationcontactHandler =
  defineHandler({
    param: z.object({ merchantId: z.string(), accountId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      country: z.string(),
      language: z.string(),
      contactName: z.string(),
      contactEmail: z.string(),
    }),
    response: LiasettingsSetInventoryVerificationContactResponseSchema,
  })

export const postMerchantIdLiasettingsAccountIdSetposdataproviderHandler = defineHandler({
  param: z.object({ merchantId: z.string(), accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    country: z.string(),
    posDataProviderId: z.string().exactOptional(),
    posExternalAccountId: z.string().exactOptional(),
  }),
  response: LiasettingsSetPosDataProviderResponseSchema,
})

export const postMerchantIdOrderinvoicesOrderIdCreateChargeInvoiceHandler = defineHandler({
  param: z.object({ merchantId: z.string(), orderId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OrderinvoicesCreateChargeInvoiceRequestSchema,
  response: OrderinvoicesCreateChargeInvoiceResponseSchema,
})

export const postMerchantIdOrderinvoicesOrderIdCreateRefundInvoiceHandler = defineHandler({
  param: z.object({ merchantId: z.string(), orderId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OrderinvoicesCreateRefundInvoiceRequestSchema,
  response: OrderinvoicesCreateRefundInvoiceResponseSchema,
})

export const getMerchantIdOrderreportsDisbursementsHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    disbursementEndDate: z.string().exactOptional(),
    disbursementStartDate: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: OrderreportsListDisbursementsResponseSchema,
})

export const getMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsHandler =
  defineHandler({
    param: z.object({ merchantId: z.string(), disbursementId: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      transactionEndDate: z.string().exactOptional(),
      transactionStartDate: z.string().exactOptional(),
    }),
    response: OrderreportsListTransactionsResponseSchema,
  })

export const getMerchantIdOrderreturnsHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    acknowledged: z.stringbool().exactOptional(),
    createdEndDate: z.string().exactOptional(),
    createdStartDate: z.string().exactOptional(),
    googleOrderIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    orderBy: z.enum(['RETURN_CREATION_TIME_DESC', 'RETURN_CREATION_TIME_ASC']).exactOptional(),
    pageToken: z.string().exactOptional(),
    shipmentStates: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['NEW', 'SHIPPED', 'COMPLETED', 'UNDELIVERABLE', 'PENDING'])),
      )
      .exactOptional(),
    shipmentStatus: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['NEW', 'IN_PROGRESS', 'PROCESSED'])),
      )
      .exactOptional(),
    shipmentTrackingNumbers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    shipmentTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['BY_MAIL', 'RETURNLESS', 'CONTACT_CUSTOMER_SUPPORT'])),
      )
      .exactOptional(),
  }),
  response: OrderreturnsListResponseSchema,
})

export const postMerchantIdOrderreturnsCreateOrderReturnHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OrderreturnsCreateOrderReturnRequestSchema,
  response: OrderreturnsCreateOrderReturnResponseSchema,
})

export const getMerchantIdOrderreturnsReturnIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), returnId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: MerchantOrderReturnSchema,
})

export const postMerchantIdOrderreturnsReturnIdAcknowledgeHandler = defineHandler({
  param: z.object({ merchantId: z.string(), returnId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OrderreturnsAcknowledgeRequestSchema,
  response: OrderreturnsAcknowledgeResponseSchema,
})

export const postMerchantIdOrderreturnsReturnIdLabelsHandler = defineHandler({
  param: z.object({ merchantId: z.string(), returnId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ReturnShippingLabelSchema,
  response: ReturnShippingLabelSchema,
})

export const postMerchantIdOrderreturnsReturnIdProcessHandler = defineHandler({
  param: z.object({ merchantId: z.string(), returnId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OrderreturnsProcessRequestSchema,
  response: OrderreturnsProcessResponseSchema,
})

export const getMerchantIdOrdersHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    acknowledged: z.stringbool().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    orderBy: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
    placedDateEnd: z.string().exactOptional(),
    placedDateStart: z.string().exactOptional(),
    statuses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: OrdersListResponseSchema,
})

export const getMerchantIdOrdersOrderIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), orderId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OrderSchema,
})

export const postMerchantIdOrdersOrderIdAcknowledgeHandler = defineHandler({
  param: z.object({ merchantId: z.string(), orderId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OrdersAcknowledgeRequestSchema,
  response: OrdersAcknowledgeResponseSchema,
})

export const postMerchantIdOrdersOrderIdCancelHandler = defineHandler({
  param: z.object({ merchantId: z.string(), orderId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OrdersCancelRequestSchema,
  response: OrdersCancelResponseSchema,
})

export const postMerchantIdOrdersOrderIdCancelLineItemHandler = defineHandler({
  param: z.object({ merchantId: z.string(), orderId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OrdersCancelLineItemRequestSchema,
  response: OrdersCancelLineItemResponseSchema,
})

export const postMerchantIdOrdersOrderIdCaptureOrderHandler = defineHandler({
  param: z.object({ merchantId: z.string(), orderId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CaptureOrderRequestSchema,
  response: CaptureOrderResponseSchema,
})

export const postMerchantIdOrdersOrderIdInStoreRefundLineItemHandler = defineHandler({
  param: z.object({ merchantId: z.string(), orderId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OrdersInStoreRefundLineItemRequestSchema,
  response: OrdersInStoreRefundLineItemResponseSchema,
})

export const postMerchantIdOrdersOrderIdRefunditemHandler = defineHandler({
  param: z.object({ merchantId: z.string(), orderId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OrdersRefundItemRequestSchema,
  response: OrdersRefundItemResponseSchema,
})

export const postMerchantIdOrdersOrderIdRefundorderHandler = defineHandler({
  param: z.object({ merchantId: z.string(), orderId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OrdersRefundOrderRequestSchema,
  response: OrdersRefundOrderResponseSchema,
})

export const postMerchantIdOrdersOrderIdRejectReturnLineItemHandler = defineHandler({
  param: z.object({ merchantId: z.string(), orderId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OrdersRejectReturnLineItemRequestSchema,
  response: OrdersRejectReturnLineItemResponseSchema,
})

export const postMerchantIdOrdersOrderIdReturnRefundLineItemHandler = defineHandler({
  param: z.object({ merchantId: z.string(), orderId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OrdersReturnRefundLineItemRequestSchema,
  response: OrdersReturnRefundLineItemResponseSchema,
})

export const postMerchantIdOrdersOrderIdSetLineItemMetadataHandler = defineHandler({
  param: z.object({ merchantId: z.string(), orderId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OrdersSetLineItemMetadataRequestSchema,
  response: OrdersSetLineItemMetadataResponseSchema,
})

export const postMerchantIdOrdersOrderIdShipLineItemsHandler = defineHandler({
  param: z.object({ merchantId: z.string(), orderId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OrdersShipLineItemsRequestSchema,
  response: OrdersShipLineItemsResponseSchema,
})

export const postMerchantIdOrdersOrderIdTestreturnHandler = defineHandler({
  param: z.object({ merchantId: z.string(), orderId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OrdersCreateTestReturnRequestSchema,
  response: OrdersCreateTestReturnResponseSchema,
})

export const postMerchantIdOrdersOrderIdUpdateLineItemShippingDetailsHandler = defineHandler({
  param: z.object({ merchantId: z.string(), orderId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OrdersUpdateLineItemShippingDetailsRequestSchema,
  response: OrdersUpdateLineItemShippingDetailsResponseSchema,
})

export const postMerchantIdOrdersOrderIdUpdateMerchantOrderIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), orderId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OrdersUpdateMerchantOrderIdRequestSchema,
  response: OrdersUpdateMerchantOrderIdResponseSchema,
})

export const postMerchantIdOrdersOrderIdUpdateShipmentHandler = defineHandler({
  param: z.object({ merchantId: z.string(), orderId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OrdersUpdateShipmentRequestSchema,
  response: OrdersUpdateShipmentResponseSchema,
})

export const getMerchantIdOrdersbymerchantidMerchantOrderIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), merchantOrderId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OrdersGetByMerchantOrderIdResponseSchema,
})

export const postMerchantIdOrdertrackingsignalsHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OrderTrackingSignalSchema,
  response: OrderTrackingSignalSchema,
})

export const postMerchantIdPosTargetMerchantIdInventoryHandler = defineHandler({
  param: z.object({ merchantId: z.string(), targetMerchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PosInventoryRequestSchema,
  response: PosInventoryResponseSchema,
})

export const postMerchantIdPosTargetMerchantIdSaleHandler = defineHandler({
  param: z.object({ merchantId: z.string(), targetMerchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PosSaleRequestSchema,
  response: PosSaleResponseSchema,
})

export const getMerchantIdPosTargetMerchantIdStoreHandler = defineHandler({
  param: z.object({ merchantId: z.string(), targetMerchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: PosListResponseSchema,
})

export const postMerchantIdPosTargetMerchantIdStoreHandler = defineHandler({
  param: z.object({ merchantId: z.string(), targetMerchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PosStoreSchema,
  response: PosStoreSchema,
})

export const getMerchantIdPosTargetMerchantIdStoreStoreCodeHandler = defineHandler({
  param: z.object({ merchantId: z.string(), targetMerchantId: z.string(), storeCode: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: PosStoreSchema,
})

export const deleteMerchantIdPosTargetMerchantIdStoreStoreCodeHandler = defineHandler({
  param: z.object({ merchantId: z.string(), targetMerchantId: z.string(), storeCode: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const postMerchantIdProductdeliverytimeHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ProductDeliveryTimeSchema,
  response: ProductDeliveryTimeSchema,
})

export const getMerchantIdProductdeliverytimeProductIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), productId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ProductDeliveryTimeSchema,
})

export const deleteMerchantIdProductdeliverytimeProductIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), productId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const getMerchantIdProductsHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ProductsListResponseSchema,
})

export const postMerchantIdProductsHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    feedId: z.string().exactOptional(),
  }),
  json: ProductSchema,
  response: ProductSchema,
})

export const getMerchantIdProductsProductIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), productId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ProductSchema,
})

export const deleteMerchantIdProductsProductIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), productId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    feedId: z.string().exactOptional(),
  }),
})

export const patchMerchantIdProductsProductIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), productId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: ProductSchema,
  response: ProductSchema,
})

export const postMerchantIdProductsProductIdLocalinventoryHandler = defineHandler({
  param: z.object({ merchantId: z.string(), productId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: LocalInventorySchema,
  response: LocalInventorySchema,
})

export const postMerchantIdProductsProductIdRegionalinventoryHandler = defineHandler({
  param: z.object({ merchantId: z.string(), productId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RegionalInventorySchema,
  response: RegionalInventorySchema,
})

export const getMerchantIdProductstatusesHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    destinations: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ProductstatusesListResponseSchema,
})

export const getMerchantIdProductstatusesProductIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), productId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    destinations: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: ProductStatusSchema,
})

export const getMerchantIdProductstatusesProductIdRepricingreportsHandler = defineHandler({
  param: z.object({ merchantId: z.string(), productId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    ruleId: z.string().exactOptional(),
    startDate: z.string().exactOptional(),
  }),
  response: ListRepricingProductReportsResponseSchema,
})

export const postMerchantIdPromotionsHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PromotionSchema,
  response: PromotionSchema,
})

export const getMerchantIdPromotionsIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: PromotionSchema,
})

export const getMerchantIdPubsubnotificationsettingsHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: PubsubNotificationSettingsSchema,
})

export const putMerchantIdPubsubnotificationsettingsHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PubsubNotificationSettingsSchema,
  response: PubsubNotificationSettingsSchema,
})

export const getMerchantIdQuotasHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListMethodQuotasResponseSchema,
})

export const getMerchantIdRecommendationsGenerateHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    allowedTag: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    languageCode: z.string().exactOptional(),
  }),
  response: GenerateRecommendationsResponseSchema,
})

export const postMerchantIdRecommendationsReportInteractionHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ReportInteractionRequestSchema,
})

export const getMerchantIdRegionsHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListRegionsResponseSchema,
})

export const postMerchantIdRegionsHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    regionId: z.string().exactOptional(),
  }),
  json: RegionSchema,
  response: RegionSchema,
})

export const getMerchantIdRegionsRegionIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), regionId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: RegionSchema,
})

export const deleteMerchantIdRegionsRegionIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), regionId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const patchMerchantIdRegionsRegionIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), regionId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: RegionSchema,
  response: RegionSchema,
})

export const postMerchantIdReportsSearchHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SearchRequestSchema,
  response: SearchResponseSchema,
})

export const getMerchantIdRepricingrulesHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    countryCode: z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListRepricingRulesResponseSchema,
})

export const postMerchantIdRepricingrulesHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    ruleId: z.string().exactOptional(),
  }),
  json: RepricingRuleSchema,
  response: RepricingRuleSchema,
})

export const getMerchantIdRepricingrulesRuleIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), ruleId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: RepricingRuleSchema,
})

export const deleteMerchantIdRepricingrulesRuleIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), ruleId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const patchMerchantIdRepricingrulesRuleIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), ruleId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RepricingRuleSchema,
  response: RepricingRuleSchema,
})

export const getMerchantIdRepricingrulesRuleIdRepricingreportsHandler = defineHandler({
  param: z.object({ merchantId: z.string(), ruleId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    startDate: z.string().exactOptional(),
  }),
  response: ListRepricingRuleReportsResponseSchema,
})

export const getMerchantIdReturnaddressHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    country: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ReturnaddressListResponseSchema,
})

export const postMerchantIdReturnaddressHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ReturnAddressSchema,
  response: ReturnAddressSchema,
})

export const getMerchantIdReturnaddressReturnAddressIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), returnAddressId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ReturnAddressSchema,
})

export const deleteMerchantIdReturnaddressReturnAddressIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), returnAddressId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const getMerchantIdReturnpolicyHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ReturnpolicyListResponseSchema,
})

export const postMerchantIdReturnpolicyHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ReturnPolicySchema,
  response: ReturnPolicySchema,
})

export const getMerchantIdReturnpolicyReturnPolicyIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), returnPolicyId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ReturnPolicySchema,
})

export const deleteMerchantIdReturnpolicyReturnPolicyIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), returnPolicyId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const getMerchantIdReturnpolicyonlineHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ListReturnPolicyOnlineResponseSchema,
})

export const postMerchantIdReturnpolicyonlineHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ReturnPolicyOnlineSchema,
  response: ReturnPolicyOnlineSchema,
})

export const getMerchantIdReturnpolicyonlineReturnPolicyIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), returnPolicyId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ReturnPolicyOnlineSchema,
})

export const deleteMerchantIdReturnpolicyonlineReturnPolicyIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), returnPolicyId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const patchMerchantIdReturnpolicyonlineReturnPolicyIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), returnPolicyId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ReturnPolicyOnlineSchema,
  response: ReturnPolicyOnlineSchema,
})

export const getMerchantIdSettlementreportsHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    transferEndDate: z.string().exactOptional(),
    transferStartDate: z.string().exactOptional(),
  }),
  response: SettlementreportsListResponseSchema,
})

export const getMerchantIdSettlementreportsSettlementIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), settlementId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: SettlementReportSchema,
})

export const getMerchantIdSettlementreportsSettlementIdTransactionsHandler = defineHandler({
  param: z.object({ merchantId: z.string(), settlementId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    transactionIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: SettlementtransactionsListResponseSchema,
})

export const getMerchantIdShippingsettingsHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ShippingsettingsListResponseSchema,
})

export const getMerchantIdShippingsettingsAccountIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ShippingSettingsSchema,
})

export const putMerchantIdShippingsettingsAccountIdHandler = defineHandler({
  param: z.object({ merchantId: z.string(), accountId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ShippingSettingsSchema,
  response: ShippingSettingsSchema,
})

export const getMerchantIdShoppingadsprogramHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ShoppingAdsProgramStatusSchema,
})

export const postMerchantIdShoppingadsprogramRequestreviewHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RequestReviewShoppingAdsRequestSchema,
})

export const getMerchantIdSupportedCarriersHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ShippingsettingsGetSupportedCarriersResponseSchema,
})

export const getMerchantIdSupportedHolidaysHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ShippingsettingsGetSupportedHolidaysResponseSchema,
})

export const getMerchantIdSupportedPickupServicesHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ShippingsettingsGetSupportedPickupServicesResponseSchema,
})

export const postMerchantIdTestordersHandler = defineHandler({
  param: z.object({ merchantId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OrdersCreateTestOrderRequestSchema,
  response: OrdersCreateTestOrderResponseSchema,
})

export const postMerchantIdTestordersOrderIdAdvanceHandler = defineHandler({
  param: z.object({ merchantId: z.string(), orderId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OrdersAdvanceTestOrderResponseSchema,
})

export const postMerchantIdTestordersOrderIdCancelByCustomerHandler = defineHandler({
  param: z.object({ merchantId: z.string(), orderId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: OrdersCancelTestOrderByCustomerRequestSchema,
  response: OrdersCancelTestOrderByCustomerResponseSchema,
})

export const getMerchantIdTestordertemplatesTemplateNameHandler = defineHandler({
  param: z.object({
    merchantId: z.string(),
    templateName: z.enum([
      'TEMPLATE1',
      'TEMPLATE2',
      'TEMPLATE1A',
      'TEMPLATE1B',
      'TEMPLATE3',
      'TEMPLATE4',
    ]),
  }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    country: z.string().exactOptional(),
  }),
  response: OrdersGetTestOrderTemplateResponseSchema,
})
