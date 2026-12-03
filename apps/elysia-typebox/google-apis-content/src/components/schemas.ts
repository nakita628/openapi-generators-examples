import { t } from 'elysia'

export const AccountAdsLinkSchema = t.Object({
  adsId: t.Optional(t.String({ description: 'Customer ID of the Ads account.' })),
  status: t.Optional(
    t.String({
      description:
        'Status of the link between this Merchant Center account and the Ads account. Upon retrieval, it represents the actual status of the link and can be either `active` if it was approved in Google Ads or `pending` if it\'s pending approval. Upon insertion, it represents the *intended* status of the link. Re-uploading a link with status `active` when it\'s still pending or with status `pending` when it\'s already active will have no effect: the status will remain unchanged. Re-uploading a link with deprecated status `inactive` is equivalent to not submitting the link at all and will delete the link if it was active or cancel the link request if it was pending. Acceptable values are: - "`active`" - "`pending`" ',
    }),
  ),
})

export const AccountImageImprovementsSettingsSchema = t.Object(
  {
    allowAutomaticImageImprovements: t.Optional(
      t.Boolean({ description: 'Enables automatic image improvements.' }),
    ),
  },
  { description: 'Settings for the Automatic Image Improvements.' },
)

export const AccountImageImprovementsSchema = t.Object(
  {
    accountImageImprovementsSettings: t.Optional(AccountImageImprovementsSettingsSchema),
    effectiveAllowAutomaticImageImprovements: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. The effective value of allow_automatic_image_improvements. If account_image_improvements_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      "This improvement will attempt to automatically correct submitted images if they don't meet the [image requirements](https://support.google.com/merchants/answer/6324350), for example, removing overlays. If successful, the image will be replaced and approved. This improvement is only applied to images of disapproved offers. For more information see: [Automatic image improvements](https://support.google.com/merchants/answer/9242973)",
  },
)

export const AccountItemUpdatesSettingsSchema = t.Object(
  {
    allowAvailabilityUpdates: t.Optional(
      t.Boolean({
        description:
          "If availability updates are enabled, any previous availability values get overwritten if Google finds an out-of-stock annotation on the offer's page. If additionally `allow_availability_updates` field is set to true, values get overwritten if Google finds an in-stock annotation on the offer’s page.",
      }),
    ),
    allowConditionUpdates: t.Optional(
      t.Boolean({
        description:
          'If condition updates are enabled, Google always updates item condition with the condition detected from the details of your product.',
      }),
    ),
    allowPriceUpdates: t.Optional(
      t.Boolean({
        description:
          'If price updates are enabled, Google always updates the active price with the crawled information.',
      }),
    ),
    allowStrictAvailabilityUpdates: t.Optional(
      t.Boolean({
        description:
          "If allow_availability_updates is enabled, items are automatically updated in all your Shopping target countries. By default, availability updates will only be applied to items that are 'out of stock' on your website but 'in stock' on Shopping. Set this to true to also update items that are 'in stock' on your website, but 'out of stock' on Google Shopping. In order for this field to have an effect, you must also allow availability updates.",
      }),
    ),
  },
  { description: 'Settings for the Automatic Item Updates.' },
)

export const AccountItemUpdatesSchema = t.Object(
  {
    accountItemUpdatesSettings: t.Optional(AccountItemUpdatesSettingsSchema),
    effectiveAllowAvailabilityUpdates: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. The effective value of allow_availability_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
        readOnly: true,
      }),
    ),
    effectiveAllowConditionUpdates: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. The effective value of allow_condition_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
        readOnly: true,
      }),
    ),
    effectiveAllowPriceUpdates: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. The effective value of allow_price_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
        readOnly: true,
      }),
    ),
    effectiveAllowStrictAvailabilityUpdates: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. The effective value of allow_strict_availability_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      "Turning on [item updates](https://support.google.com/merchants/answer/3246284) allows Google to automatically update items for you. When item updates are on, Google uses the structured data markup on the website and advanced data extractors to update the price and availability of the items. When the item updates are off, items with mismatched data aren't shown.",
  },
)

export const AccountShippingImprovementsSchema = t.Object(
  {
    allowShippingImprovements: t.Optional(
      t.Boolean({ description: 'Enables automatic shipping improvements.' }),
    ),
  },
  {
    description:
      'Not available for MCAs [accounts](https://support.google.com/merchants/answer/188487). By turning on [automatic shipping improvements](https://support.google.com/merchants/answer/10027038), you are allowing Google to improve the accuracy of your delivery times shown to shoppers using Google. More accurate delivery times, especially when faster, typically lead to better conversion rates. Google will improve your estimated delivery times based on various factors: * Delivery address of an order * Current handling time and shipping time settings * Estimated weekdays or business days * Parcel tracking data',
  },
)

export const AccountAutomaticImprovementsSchema = t.Object(
  {
    imageImprovements: t.Optional(AccountImageImprovementsSchema),
    itemUpdates: t.Optional(AccountItemUpdatesSchema),
    shippingImprovements: t.Optional(AccountShippingImprovementsSchema),
  },
  {
    description:
      'The automatic improvements of the account can be used to automatically update items, improve images and shipping.',
  },
)

export const AccountAddressSchema = t.Object({
  country: t.Optional(
    t.String({
      description:
        'CLDR country code (for example, "US"). All MCA sub-accounts inherit the country of their parent MCA by default, however the country can be updated for individual sub-accounts.',
    }),
  ),
  locality: t.Optional(
    t.String({
      description:
        'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
    }),
  ),
  postalCode: t.Optional(t.String({ description: 'Postal code or ZIP (for example, "94043").' })),
  region: t.Optional(
    t.String({
      description:
        'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
    }),
  ),
  streetAddress: t.Optional(
    t.String({ description: 'Street-level part of the address. Use `\\n` to add a second line.' }),
  ),
})

export const AccountCustomerServiceSchema = t.Object({
  email: t.Optional(t.String({ description: 'Customer service email.' })),
  phoneNumber: t.Optional(t.String({ description: 'Customer service phone number.' })),
  url: t.Optional(t.String({ description: 'Customer service URL.' })),
})

export const AccountBusinessInformationSchema = t.Object({
  address: t.Optional(AccountAddressSchema),
  customerService: t.Optional(AccountCustomerServiceSchema),
  koreanBusinessRegistrationNumber: t.Optional(
    t.String({
      description:
        'The 10-digit [Korean business registration number](https://support.google.com/merchants/answer/9037766) separated with dashes in the format: XXX-XX-XXXXX. This field will only be updated if explicitly set.',
    }),
  ),
  phoneNumber: t.Optional(
    t.String({
      description:
        'The phone number of the business in [E.164](https://en.wikipedia.org/wiki/E.164) format. This can only be updated if a verified phone number is not already set. To replace a verified phone number use the `Accounts.requestphoneverification` and `Accounts.verifyphonenumber`.',
    }),
  ),
  phoneVerificationStatus: t.Optional(
    t.String({
      description:
        'Verification status of the phone number of the business. This status is read only and can be updated only by successful phone verification. Acceptable values are: - "`verified`" - "`unverified`" ',
    }),
  ),
})

export const AccountConversionSettingsSchema = t.Object(
  {
    freeListingsAutoTaggingEnabled: t.Optional(
      t.Boolean({
        description:
          'When enabled, free listing URLs have a parameter to enable conversion tracking for products owned by the current merchant account. See [auto-tagging](https://support.google.com/merchants/answer/11127659).',
      }),
    ),
  },
  { description: 'Settings for conversion tracking.' },
)

export const AccountGoogleMyBusinessLinkSchema = t.Object({
  gmbAccountId: t.Optional(
    t.String({
      description:
        'The ID of the Business Profile. If this is provided, then `gmbEmail` is ignored. The value of this field should match the `accountId` used by the Business Profile API.',
    }),
  ),
  gmbEmail: t.Optional(
    t.String({
      description:
        'The Business Profile email address of a specific account within a Business Profile. A sample account within a Business Profile could be a business account with set of locations, managed under the Business Profile.',
    }),
  ),
  status: t.Optional(
    t.String({
      description:
        'Status of the link between this Merchant Center account and the Business Profile. Acceptable values are: - "`active`" - "`pending`" ',
    }),
  ),
})

export const AccountUserSchema = t.Object({
  admin: t.Optional(t.Boolean({ description: 'Whether user is an admin.' })),
  emailAddress: t.Optional(t.String({ description: "User's email address." })),
  orderManager: t.Optional(t.Boolean({ description: 'Whether user is an order manager.' })),
  paymentsAnalyst: t.Optional(
    t.Boolean({ description: 'Whether user can access payment statements.' }),
  ),
  paymentsManager: t.Optional(
    t.Boolean({ description: 'Whether user can manage payment settings.' }),
  ),
  reportingManager: t.Optional(t.Boolean({ description: 'Whether user is a reporting manager.' })),
})

export const AccountYouTubeChannelLinkSchema = t.Object({
  channelId: t.Optional(t.String({ description: 'Channel ID.' })),
  status: t.Optional(
    t.String({
      description:
        "Status of the link between this Merchant Center account and the YouTube channel. Upon retrieval, it represents the actual status of the link and can be either `active` if it was approved in YT Creator Studio or `pending` if it's pending approval. Upon insertion, it represents the *intended* status of the link. Re-uploading a link with status `active` when it's still pending or with status `pending` when it's already active will have no effect: the status will remain unchanged. Re-uploading a link with deprecated status `inactive` is equivalent to not submitting the link at all and will delete the link if it was active or cancel the link request if it was pending.",
    }),
  ),
})

export const AccountSchema = t.Object(
  {
    accountManagement: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. How the account is managed. Acceptable values are: - "`manual`" - "`automatic`" ',
        readOnly: true,
      }),
    ),
    adsLinks: t.Optional(
      t.Array(AccountAdsLinkSchema, {
        description:
          'Linked Ads accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the Ads interface or through the Google Ads API. To delete an active link, or to cancel a link request, remove it from the list.',
      }),
    ),
    adultContent: t.Optional(
      t.Boolean({ description: 'Indicates whether the merchant sells adult content.' }),
    ),
    automaticImprovements: t.Optional(AccountAutomaticImprovementsSchema),
    automaticLabelIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Automatically created label IDs that are assigned to the account by CSS Center.',
      }),
    ),
    businessInformation: t.Optional(AccountBusinessInformationSchema),
    conversionSettings: t.Optional(AccountConversionSettingsSchema),
    cssId: t.Optional(t.String({ description: 'ID of CSS the account belongs to.' })),
    googleMyBusinessLink: t.Optional(AccountGoogleMyBusinessLinkSchema),
    id: t.Optional(t.String({ description: 'Required. 64-bit Merchant Center account ID.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#account`".',
      }),
    ),
    labelIds: t.Optional(
      t.Array(t.String(), {
        description: 'Manually created label IDs that are assigned to the account by CSS.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Required. Display name for the account.' })),
    sellerId: t.Optional(
      t.String({
        description: 'Client-specific, locally-unique, internal ID for the child account.',
      }),
    ),
    users: t.Optional(
      t.Array(AccountUserSchema, {
        description:
          'Users with access to the account. Every account (except for subaccounts) must have at least one admin user.',
      }),
    ),
    websiteUrl: t.Optional(t.String({ description: "The merchant's website." })),
    youtubeChannelLinks: t.Optional(
      t.Array(AccountYouTubeChannelLinkSchema, {
        description:
          'Linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
      }),
    ),
  },
  {
    description:
      "Account data. After the creation of a new account it may take a few minutes before it's fully operational. The methods delete, insert, and update require the admin role.",
  },
)

export const AccountCredentialsSchema = t.Object(
  {
    accessToken: t.Optional(t.String({ description: 'An OAuth access token.' })),
    expiresIn: t.Optional(
      t.String({
        description:
          'The amount of time, in seconds, after which the access token is no longer valid.',
      }),
    ),
    purpose: t.Optional(
      t.UnionEnum(
        [
          'ACCOUNT_CREDENTIALS_PURPOSE_UNSPECIFIED',
          'SHOPIFY_ORDER_MANAGEMENT',
          'SHOPIFY_INTEGRATION',
        ],
        {
          description: 'Indicates to Google how Google should use these OAuth tokens.',
          default: undefined,
        },
      ),
    ),
  },
  { description: "Credentials allowing Google to call a partner's API on behalf of a merchant." },
)

export const AccountIdentifierSchema = t.Object({
  aggregatorId: t.Optional(
    t.String({
      description:
        'The aggregator ID, set for aggregators and subaccounts (in that case, it represents the aggregator of the subaccount).',
    }),
  ),
  merchantId: t.Optional(
    t.String({
      description: 'The merchant account ID, set for individual accounts and subaccounts.',
    }),
  ),
})

export const AccountLabelSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({ description: 'Immutable. The ID of account this label belongs to.' }),
    ),
    description: t.Optional(t.String({ description: 'The description of this label.' })),
    labelId: t.ReadonlyOptional(
      t.String({ description: 'Output only. The ID of the label.', readOnly: true }),
    ),
    labelType: t.ReadonlyOptional(
      t.UnionEnum(['LABEL_TYPE_UNSPECIFIED', 'MANUAL', 'AUTOMATIC'], {
        description: 'Output only. The type of this label.',
        readOnly: true,
        default: undefined,
      }),
    ),
    name: t.Optional(t.String({ description: 'The display name of this label.' })),
  },
  { description: 'Label assigned by CSS domain or CSS group to one of its sub-accounts.' },
)

export const AccountReturnCarrierSchema = t.Object(
  {
    carrierAccountId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. The Google-provided unique carrier ID, used to update the resource.',
        readOnly: true,
      }),
    ),
    carrierAccountName: t.Optional(t.String({ description: 'Name of the carrier account.' })),
    carrierAccountNumber: t.Optional(t.String({ description: 'Number of the carrier account.' })),
    carrierCode: t.Optional(
      t.UnionEnum(['CARRIER_CODE_UNSPECIFIED', 'FEDEX', 'UPS'], {
        description: 'The carrier code enum. Accepts the values FEDEX or UPS.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      ' The return carrier information. This service is designed for merchants enrolled in the Buy on Google program. ',
  },
)

export const AccountStatusAccountLevelIssueSchema = t.Object({
  country: t.Optional(t.String({ description: 'Country for which this issue is reported.' })),
  destination: t.Optional(
    t.String({
      description:
        'The destination the issue applies to. If this field is empty then the issue applies to all available destinations.',
    }),
  ),
  detail: t.Optional(t.String({ description: 'Additional details about the issue.' })),
  documentation: t.Optional(
    t.String({ description: 'The URL of a web page to help resolving this issue.' }),
  ),
  id: t.Optional(t.String({ description: 'Issue identifier.' })),
  severity: t.Optional(
    t.String({
      description:
        'Severity of the issue. Acceptable values are: - "`critical`" - "`error`" - "`suggestion`" ',
    }),
  ),
  title: t.Optional(t.String({ description: 'Short description of the issue.' })),
})

export const AccountStatusItemLevelIssueSchema = t.Object({
  attributeName: t.Optional(
    t.String({
      description: "The attribute's name, if the issue is caused by a single attribute.",
    }),
  ),
  code: t.Optional(t.String({ description: 'The error code of the issue.' })),
  description: t.Optional(t.String({ description: 'A short issue description in English.' })),
  detail: t.Optional(t.String({ description: 'A detailed issue description in English.' })),
  documentation: t.Optional(
    t.String({ description: 'The URL of a web page to help with resolving this issue.' }),
  ),
  numItems: t.Optional(t.String({ description: 'Number of items with this issue.' })),
  resolution: t.Optional(
    t.String({ description: 'Whether the issue can be resolved by the merchant.' }),
  ),
  servability: t.Optional(
    t.String({ description: 'How this issue affects serving of the offer.' }),
  ),
})

export const AccountStatusStatisticsSchema = t.Object({
  active: t.Optional(t.String({ description: 'Number of active offers.' })),
  disapproved: t.Optional(t.String({ description: 'Number of disapproved offers.' })),
  expiring: t.Optional(t.String({ description: 'Number of expiring offers.' })),
  pending: t.Optional(t.String({ description: 'Number of pending offers.' })),
})

export const AccountStatusProductsSchema = t.Object({
  channel: t.Optional(
    t.String({
      description:
        'The channel the data applies to. Acceptable values are: - "`local`" - "`online`" ',
    }),
  ),
  country: t.Optional(t.String({ description: 'The country the data applies to.' })),
  destination: t.Optional(t.String({ description: 'The destination the data applies to.' })),
  itemLevelIssues: t.Optional(
    t.Array(AccountStatusItemLevelIssueSchema, { description: 'List of item-level issues.' }),
  ),
  statistics: t.Optional(AccountStatusStatisticsSchema),
})

export const AccountStatusSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({ description: 'The ID of the account for which the status is reported.' }),
    ),
    accountLevelIssues: t.Optional(
      t.Array(AccountStatusAccountLevelIssueSchema, {
        description: 'A list of account level issues.',
      }),
    ),
    accountManagement: t.Optional(
      t.String({
        description:
          'How the account is managed. Acceptable values are: - "`manual`" - "`automatic`" ',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountStatus`"',
      }),
    ),
    products: t.Optional(
      t.Array(AccountStatusProductsSchema, {
        description:
          'List of product-related data by channel, destination, and country. Data in this field may be delayed by up to 30 minutes.',
      }),
    ),
    websiteClaimed: t.Optional(
      t.Boolean({ description: "Whether the account's website is claimed or not." }),
    ),
  },
  {
    description:
      'The status of an account, that is, information about its products, which is computed offline and not returned immediately at insertion time.',
  },
)

export const AccountTaxTaxRuleSchema = t.Object(
  {
    country: t.Optional(t.String({ description: 'Country code in which tax is applicable.' })),
    locationId: t.Optional(
      t.String({
        description:
          'Required. State (or province) is which the tax is applicable, described by its location ID (also called criteria ID).',
      }),
    ),
    ratePercent: t.Optional(
      t.String({
        description:
          'Explicit tax rate in percent, represented as a floating point number without the percentage character. Must not be negative.',
      }),
    ),
    shippingTaxed: t.Optional(
      t.Boolean({ description: 'If true, shipping charges are also taxed.' }),
    ),
    useGlobalRate: t.Optional(
      t.Boolean({
        description:
          'Whether the tax rate is taken from a global tax table or specified explicitly.',
      }),
    ),
  },
  { description: 'Tax calculation rule to apply in a state or province (US only).' },
)

export const AccountTaxSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description: 'Required. The ID of the account to which these account tax settings belong.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountTax`".',
      }),
    ),
    rules: t.Optional(
      t.Array(AccountTaxTaxRuleSchema, {
        description:
          'Tax rules. Updating the tax rules will enable "US" taxes (not reversible). Defining no rules is equivalent to not charging tax at all.',
      }),
    ),
  },
  { description: 'The tax settings of a merchant account. All methods require the admin role.' },
)

export const AccountsAuthInfoResponseSchema = t.Object({
  accountIdentifiers: t.Optional(
    t.Array(AccountIdentifierSchema, {
      description:
        'The account identifiers corresponding to the authenticated user. - For an individual account: only the merchant ID is defined - For an aggregator: only the aggregator ID is defined - For a subaccount of an MCA: both the merchant ID and the aggregator ID are defined. ',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsAuthInfoResponse`".',
    }),
  ),
})

export const AccountsClaimWebsiteResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsClaimWebsiteResponse`".',
    }),
  ),
})

export const AccountsCustomBatchRequestEntryLinkRequestSchema = t.Object({
  action: t.Optional(
    t.String({
      description:
        'Action to perform for this link. The `"request"` action is only available to select merchants. Acceptable values are: - "`approve`" - "`remove`" - "`request`" ',
    }),
  ),
  linkType: t.Optional(
    t.String({
      description:
        'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" - "`paymentServiceProvider`" ',
    }),
  ),
  linkedAccountId: t.Optional(t.String({ description: 'The ID of the linked account.' })),
  services: t.Optional(
    t.Array(t.String(), {
      description:
        'Provided services. Acceptable values are: - "`shoppingAdsProductManagement`" - "`shoppingActionsProductManagement`" - "`shoppingActionsOrderManagement`" - "`paymentProcessing`" ',
    }),
  ),
})

export const AccountsCustomBatchRequestEntrySchema = t.Object(
  {
    account: t.Optional(AccountSchema),
    accountId: t.Optional(
      t.String({
        description: 'The ID of the targeted account. Only defined if the method is not `insert`.',
      }),
    ),
    batchId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'An entry ID, unique within the batch request.',
      }),
    ),
    force: t.Optional(
      t.Boolean({
        description:
          'Whether the account should be deleted if the account has offers. Only applicable if the method is `delete`.',
      }),
    ),
    labelIds: t.Optional(
      t.Array(t.String(), { description: "Label IDs for the 'updatelabels' request." }),
    ),
    linkRequest: t.Optional(AccountsCustomBatchRequestEntryLinkRequestSchema),
    merchantId: t.Optional(t.String({ description: 'The ID of the managing account.' })),
    method: t.Optional(
      t.String({
        description:
          'The method of the batch entry. Acceptable values are: - "`claimWebsite`" - "`delete`" - "`get`" - "`insert`" - "`link`" - "`update`" ',
      }),
    ),
    overwrite: t.Optional(
      t.Boolean({
        description:
          'Only applicable if the method is `claimwebsite`. Indicates whether or not to take the claim from another account in case there is a conflict.',
      }),
    ),
    view: t.Optional(
      t.String({
        description: "Controls which fields are visible. Only applicable if the method is 'get'.",
      }),
    ),
  },
  { description: 'A batch entry encoding a single non-batch accounts request.' },
)

export const AccountsCustomBatchRequestSchema = t.Object({
  entries: t.Optional(
    t.Array(AccountsCustomBatchRequestEntrySchema, {
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export const ErrorSchema = t.Object(
  {
    domain: t.Optional(t.String({ description: 'The domain of the error.' })),
    message: t.Optional(t.String({ description: 'A description of the error.' })),
    reason: t.Optional(t.String({ description: 'The error code.' })),
  },
  { description: 'An error returned by the API.' },
)

export const ErrorsSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The HTTP status of the first error in `errors`.',
      }),
    ),
    errors: t.Optional(t.Array(ErrorSchema, { description: 'A list of errors.' })),
    message: t.Optional(t.String({ description: 'The message of the first error in `errors`.' })),
  },
  { description: 'A list of errors returned by a failed batch entry.' },
)

export const AccountsCustomBatchResponseEntrySchema = t.Object(
  {
    account: t.Optional(AccountSchema),
    batchId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The ID of the request entry this entry responds to.',
      }),
    ),
    errors: t.Optional(ErrorsSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountsCustomBatchResponseEntry`"',
      }),
    ),
  },
  { description: 'A batch entry encoding a single non-batch accounts response.' },
)

export const AccountsCustomBatchResponseSchema = t.Object({
  entries: t.Optional(
    t.Array(AccountsCustomBatchResponseEntrySchema, {
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsCustomBatchResponse`".',
    }),
  ),
})

export const ECommercePlatformLinkInfoSchema = t.Object(
  {
    externalAccountId: t.Optional(
      t.String({
        description: 'The id used by the third party service provider to identify the merchant.',
      }),
    ),
  },
  { description: 'Additional information required for E_COMMERCE_PLATFORM link type.' },
)

export const PaymentServiceProviderLinkInfoSchema = t.Object(
  {
    externalAccountBusinessCountry: t.Optional(
      t.String({
        description:
          'The business country of the merchant account as identified by the third party service provider.',
      }),
    ),
    externalAccountId: t.Optional(
      t.String({
        description: 'The id used by the third party service provider to identify the merchant.',
      }),
    ),
  },
  { description: 'Additional information required for PAYMENT_SERVICE_PROVIDER link type.' },
)

export const AccountsLinkRequestSchema = t.Object({
  action: t.Optional(
    t.String({
      description:
        'Action to perform for this link. The `"request"` action is only available to select merchants. Acceptable values are: - "`approve`" - "`remove`" - "`request`" ',
    }),
  ),
  eCommercePlatformLinkInfo: t.Optional(ECommercePlatformLinkInfoSchema),
  linkType: t.Optional(
    t.String({
      description:
        'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" - "`paymentServiceProvider`" ',
    }),
  ),
  linkedAccountId: t.Optional(t.String({ description: 'The ID of the linked account.' })),
  paymentServiceProviderLinkInfo: t.Optional(PaymentServiceProviderLinkInfoSchema),
  services: t.Optional(
    t.Array(t.String(), {
      description:
        ' Acceptable values are: - "`shoppingAdsProductManagement`" - "`shoppingActionsProductManagement`" - "`shoppingActionsOrderManagement`" - "`paymentProcessing`" ',
    }),
  ),
})

export const AccountsLinkResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsLinkResponse`".',
    }),
  ),
})

export const LinkServiceSchema = t.Object({
  service: t.Optional(
    t.String({
      description:
        'Service provided to or by the linked account. Acceptable values are: - "`shoppingActionsOrderManagement`" - "`shoppingActionsProductManagement`" - "`shoppingAdsProductManagement`" - "`paymentProcessing`" ',
    }),
  ),
  status: t.Optional(
    t.String({
      description:
        'Status of the link Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
    }),
  ),
})

export const LinkedAccountSchema = t.Object({
  linkedAccountId: t.Optional(t.String({ description: 'The ID of the linked account.' })),
  services: t.Optional(t.Array(LinkServiceSchema, { description: 'List of provided services.' })),
})

export const AccountsListLinksResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsListLinksResponse`".',
    }),
  ),
  links: t.Optional(t.Array(LinkedAccountSchema, { description: 'The list of available links.' })),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of links.' }),
  ),
})

export const AccountsListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsListResponse`".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of accounts.' }),
  ),
  resources: t.Optional(t.Array(AccountSchema)),
})

export const AccountsUpdateLabelsRequestSchema = t.Object({
  labelIds: t.Optional(
    t.Array(t.String(), {
      description: 'The IDs of labels that should be assigned to the account.',
    }),
  ),
})

export const AccountsUpdateLabelsResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsUpdateLabelsResponse`".',
    }),
  ),
})

export const AccountstatusesCustomBatchRequestEntrySchema = t.Object(
  {
    accountId: t.Optional(
      t.String({ description: 'The ID of the (sub-)account whose status to get.' }),
    ),
    batchId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'An entry ID, unique within the batch request.',
      }),
    ),
    destinations: t.Optional(
      t.Array(t.String(), {
        description:
          'If set, only issues for the specified destinations are returned, otherwise only issues for the Shopping destination.',
      }),
    ),
    merchantId: t.Optional(t.String({ description: 'The ID of the managing account.' })),
    method: t.Optional(
      t.String({ description: 'The method of the batch entry. Acceptable values are: - "`get`" ' }),
    ),
  },
  { description: 'A batch entry encoding a single non-batch accountstatuses request.' },
)

export const AccountstatusesCustomBatchRequestSchema = t.Object({
  entries: t.Optional(
    t.Array(AccountstatusesCustomBatchRequestEntrySchema, {
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export const AccountstatusesCustomBatchResponseEntrySchema = t.Object(
  {
    accountStatus: t.Optional(AccountStatusSchema),
    batchId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The ID of the request entry this entry responds to.',
      }),
    ),
    errors: t.Optional(ErrorsSchema),
  },
  { description: 'A batch entry encoding a single non-batch accountstatuses response.' },
)

export const AccountstatusesCustomBatchResponseSchema = t.Object({
  entries: t.Optional(
    t.Array(AccountstatusesCustomBatchResponseEntrySchema, {
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountstatusesCustomBatchResponse`".',
    }),
  ),
})

export const AccountstatusesListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountstatusesListResponse`".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of account statuses.' }),
  ),
  resources: t.Optional(t.Array(AccountStatusSchema)),
})

export const AccounttaxCustomBatchRequestEntrySchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description: 'The ID of the account for which to get/update account tax settings.',
      }),
    ),
    accountTax: t.Optional(AccountTaxSchema),
    batchId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'An entry ID, unique within the batch request.',
      }),
    ),
    merchantId: t.Optional(t.String({ description: 'The ID of the managing account.' })),
    method: t.Optional(
      t.String({
        description:
          'The method of the batch entry. Acceptable values are: - "`get`" - "`update`" ',
      }),
    ),
  },
  { description: 'A batch entry encoding a single non-batch accounttax request.' },
)

export const AccounttaxCustomBatchRequestSchema = t.Object({
  entries: t.Optional(
    t.Array(AccounttaxCustomBatchRequestEntrySchema, {
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export const AccounttaxCustomBatchResponseEntrySchema = t.Object(
  {
    accountTax: t.Optional(AccountTaxSchema),
    batchId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The ID of the request entry this entry responds to.',
      }),
    ),
    errors: t.Optional(ErrorsSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accounttaxCustomBatchResponseEntry`"',
      }),
    ),
  },
  { description: 'A batch entry encoding a single non-batch accounttax response.' },
)

export const AccounttaxCustomBatchResponseSchema = t.Object({
  entries: t.Optional(
    t.Array(AccounttaxCustomBatchResponseEntrySchema, {
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accounttaxCustomBatchResponse`".',
    }),
  ),
})

export const AccounttaxListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accounttaxListResponse`".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description: 'The token for the retrieval of the next page of account tax settings.',
    }),
  ),
  resources: t.Optional(t.Array(AccountTaxSchema)),
})

export const ActivateBuyOnGoogleProgramRequestSchema = t.Object(
  {},
  { description: 'Request message for the ActivateProgram method.' },
)

export const AddressSchema = t.Object({
  administrativeArea: t.Optional(
    t.String({
      description:
        'Required. Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
    }),
  ),
  city: t.Optional(
    t.String({
      description:
        'Required. City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
    }),
  ),
  country: t.Optional(
    t.String({
      description:
        'Required. [CLDR country code](https://github.com/unicode-org/cldr/blob/latest/common/main/en.xml) (for example, "US").',
    }),
  ),
  postalCode: t.Optional(
    t.String({ description: 'Required. Postal code or ZIP (for example, "94043").' }),
  ),
  streetAddress: t.Optional(
    t.String({ description: 'Street-level part of the address. Use `\\n` to add a second line.' }),
  ),
})

export const PriceSchema = t.Object({
  currency: t.Optional(t.String({ description: 'The currency of the price.' })),
  value: t.Optional(t.String({ description: 'The price represented as a number.' })),
})

export const AmountSchema = t.Object({
  priceAmount: t.Optional(PriceSchema),
  taxAmount: t.Optional(PriceSchema),
})

export const AttributionSettingsConversionTypeSchema = t.Object(
  {
    includeInReporting: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Option indicating if the type should be included in Merchant Center reporting.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: "Output only. Conversion event name, as it'll be reported by the client.",
        readOnly: true,
      }),
    ),
  },
  { description: 'Message representing a types of conversion events' },
)

export const AttributionSettingsSchema = t.Object(
  {
    attributionLookbackWindowInDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. Lookback windows (in days) used for attribution in this source. Supported values are 7, 30, 60, 90.',
      }),
    ),
    attributionModel: t.Optional(
      t.UnionEnum(
        [
          'ATTRIBUTION_MODEL_UNSPECIFIED',
          'CROSS_CHANNEL_LAST_CLICK',
          'ADS_PREFERRED_LAST_CLICK',
          'CROSS_CHANNEL_DATA_DRIVEN',
          'CROSS_CHANNEL_FIRST_CLICK',
          'CROSS_CHANNEL_LINEAR',
          'CROSS_CHANNEL_POSITION_BASED',
          'CROSS_CHANNEL_TIME_DECAY',
        ],
        { description: 'Required. Attribution model.', default: undefined },
      ),
    ),
    conversionType: t.Optional(
      t.Array(AttributionSettingsConversionTypeSchema, {
        description:
          'Immutable. Unordered list. List of different conversion types a conversion event can be classified as. A standard "purchase" type will be automatically created if this list is empty at creation time.',
      }),
    ),
  },
  {
    description:
      'Represents attribution settings for conversion sources receiving pre-attribution data.',
  },
)

export const DateSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export const BestSellersSchema = t.Object(
  {
    categoryId: t.Optional(
      t.String({
        description:
          "Google product category ID to calculate the ranking for, represented in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436). If a `WHERE` condition on `best_sellers.category_id` is not specified in the query, rankings for all top-level categories are returned.",
      }),
    ),
    countryCode: t.Optional(
      t.String({
        description:
          'Country where the ranking is calculated. A `WHERE` condition on `best_sellers.country_code` is required in the query.',
      }),
    ),
    previousRank: t.Optional(
      t.String({ description: 'Popularity rank in the previous week or month.' }),
    ),
    previousRelativeDemand: t.Optional(
      t.UnionEnum(
        ['RELATIVE_DEMAND_UNSPECIFIED', 'VERY_LOW', 'LOW', 'MEDIUM', 'HIGH', 'VERY_HIGH'],
        {
          description:
            'Estimated demand in relation to the item with the highest popularity rank in the same category and country in the previous week or month.',
          default: undefined,
        },
      ),
    ),
    rank: t.Optional(
      t.String({
        description:
          'Popularity on Shopping ads and free listings, in the selected category and country, based on the estimated number of units sold.',
      }),
    ),
    relativeDemand: t.Optional(
      t.UnionEnum(
        ['RELATIVE_DEMAND_UNSPECIFIED', 'VERY_LOW', 'LOW', 'MEDIUM', 'HIGH', 'VERY_HIGH'],
        {
          description:
            'Estimated demand in relation to the item with the highest popularity rank in the same category and country.',
          default: undefined,
        },
      ),
    ),
    relativeDemandChange: t.Optional(
      t.UnionEnum(['RELATIVE_DEMAND_CHANGE_TYPE_UNSPECIFIED', 'SINKER', 'FLAT', 'RISER'], {
        description: 'Change in the estimated demand. Whether it rose, sank or remained flat.',
        default: undefined,
      }),
    ),
    reportDate: t.Optional(DateSchema),
    reportGranularity: t.Optional(
      t.UnionEnum(['REPORT_GRANULARITY_UNSPECIFIED', 'WEEKLY', 'MONTHLY'], {
        description:
          'Granularity of the report. The ranking can be done over a week or a month timeframe. A `WHERE` condition on `best_sellers.report_granularity` is required in the query.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Fields related to the [Best sellers reports](https://support.google.com/merchants/answer/9488679).',
  },
)

export const BrandSchema = t.Object(
  { name: t.Optional(t.String({ description: 'Name of the brand.' })) },
  {
    description:
      "Brand fields. Values are only set for fields requested explicitly in the request's search query.",
  },
)

export const BusinessDayConfigSchema = t.Object({
  businessDays: t.Optional(
    t.Array(t.String(), {
      description: 'Regular business days, such as \'"monday"\'. May not be empty.',
    }),
  ),
})

export const BuyOnGoogleProgramStatusSchema = t.Object(
  {
    businessModel: t.Optional(
      t.Array(
        t.UnionEnum(
          ['BUSINESS_MODEL_UNSPECIFIED', 'MANUFACTURER', 'IMPORTER', 'RESELLER', 'OTHER'],
          { default: undefined },
        ),
        { description: 'The business models in which merchant participates.' },
      ),
    ),
    customerServicePendingEmail: t.Optional(
      t.String({
        description:
          'The customer service pending email. After verification this field becomes empty.',
      }),
    ),
    customerServicePendingPhoneNumber: t.Optional(
      t.String({
        description:
          'The pending phone number specified for BuyOnGoogle program. It might be different than account level phone number. In order to update this field the customer_service_pending_phone_region_code must also be set. After verification this field becomes empty.',
      }),
    ),
    customerServicePendingPhoneRegionCode: t.Optional(
      t.String({
        description:
          'Two letter country code for the pending phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes. In order to update this field the customer_service_pending_phone_number must also be set. After verification this field becomes empty.',
      }),
    ),
    customerServiceVerifiedEmail: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The customer service verified email.',
        readOnly: true,
      }),
    ),
    customerServiceVerifiedPhoneNumber: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The verified phone number specified for BuyOnGoogle program. It might be different than account level phone number.',
        readOnly: true,
      }),
    ),
    customerServiceVerifiedPhoneRegionCode: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Two letter country code for the verified phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes.',
        readOnly: true,
      }),
    ),
    onlineSalesChannel: t.Optional(
      t.UnionEnum(
        ['ONLINE_SALES_CHANNEL_UNSPECIFIED', 'GOOGLE_EXCLUSIVE', 'GOOGLE_AND_OTHER_WEBSITES'],
        { description: 'The channels through which the merchant is selling.', default: undefined },
      ),
    ),
    participationStage: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'PROGRAM_PARTICIPATION_STAGE_UNSPECIFIED',
          'NOT_ELIGIBLE',
          'ELIGIBLE',
          'ONBOARDING',
          'ELIGIBLE_FOR_REVIEW',
          'PENDING_REVIEW',
          'REVIEW_DISAPPROVED',
          'ACTIVE',
          'PAUSED',
        ],
        {
          description: 'Output only. The current participation stage for the program.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Response message for the GetProgramStatus method.' },
)

export const CaptureOrderRequestSchema = t.Object(
  {},
  { description: 'Request message for the CaptureOrder method.' },
)

export const CaptureOrderResponseSchema = t.Object(
  {
    executionStatus: t.Optional(
      t.UnionEnum(['EXECUTION_STATUS_UNSPECIFIED', 'EXECUTED', 'DUPLICATE'], {
        description:
          'The status of the execution. Only defined if the request was successful. Acceptable values are: * "duplicate" * "executed"',
        default: undefined,
      }),
    ),
  },
  { description: 'Response message for the CaptureOrder method.' },
)

export const CarrierRateSchema = t.Object({
  carrierName: t.Optional(
    t.String({
      description:
        'Carrier service, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved through the `getSupportedCarriers` method. Required.',
    }),
  ),
  carrierService: t.Optional(
    t.String({
      description:
        'Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved through the `getSupportedCarriers` method. Required.',
    }),
  ),
  flatAdjustment: t.Optional(PriceSchema),
  name: t.Optional(
    t.String({ description: 'Name of the carrier rate. Must be unique per rate group. Required.' }),
  ),
  originPostalCode: t.Optional(
    t.String({ description: 'Shipping origin for this carrier rate. Required.' }),
  ),
  percentageAdjustment: t.Optional(
    t.String({
      description:
        'Multiplicative shipping rate modifier as a number in decimal notation. Can be negative. For example `"5.4"` increases the rate by 5.4%, `"-3"` decreases the rate by 3%. Optional.',
    }),
  ),
})

export const CarriersCarrierSchema = t.Object({
  country: t.Optional(
    t.String({
      description: 'The CLDR country code of the carrier (for example, "US"). Always present.',
    }),
  ),
  eddServices: t.Optional(
    t.Array(t.String(), {
      description:
        'A list of services supported for EDD (Estimated Delivery Date) calculation. This is the list of valid values for WarehouseBasedDeliveryTime.carrierService.',
    }),
  ),
  name: t.Optional(
    t.String({ description: 'The name of the carrier (for example, `"UPS"`). Always present.' }),
  ),
  services: t.Optional(
    t.Array(t.String(), {
      description:
        'A list of supported services (for example, `"ground"`) for that carrier. Contains at least one service. This is the list of valid values for CarrierRate.carrierService.',
    }),
  ),
})

export const CollectionFeaturedProductSchema = t.Object(
  {
    offerId: t.Optional(t.String({ description: 'The unique identifier for the product item.' })),
    x: t.Optional(
      t.Number({
        format: 'float',
        description: 'Required. X-coordinate of the product callout on the Shoppable Image.',
      }),
    ),
    y: t.Optional(
      t.Number({
        format: 'float',
        description: 'Required. Y-coordinate of the product callout on the Shoppable Image.',
      }),
    ),
  },
  {
    description:
      'The message for FeaturedProduct. [FeaturedProduct](https://support.google.com/merchants/answer/9703736)',
  },
)

export const CollectionSchema = t.Object(
  {
    customLabel0: t.Optional(
      t.String({
        description:
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns. [Custom label](https://support.google.com/merchants/answer/9674217)',
      }),
    ),
    customLabel1: t.Optional(
      t.String({
        description:
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
      }),
    ),
    customLabel2: t.Optional(
      t.String({
        description:
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
      }),
    ),
    customLabel3: t.Optional(
      t.String({
        description:
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
      }),
    ),
    customLabel4: t.Optional(
      t.String({
        description:
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
      }),
    ),
    featuredProduct: t.Optional(
      t.Array(CollectionFeaturedProductSchema, {
        description:
          'This identifies one or more products associated with the collection. Used as a lookup to the corresponding product ID in your product feeds. Provide a maximum of 100 featuredProduct (for collections). Provide up to 10 featuredProduct (for Shoppable Images only) with ID and X and Y coordinates. [featured_product attribute](https://support.google.com/merchants/answer/9703736)',
      }),
    ),
    headline: t.Optional(
      t.Array(t.String(), {
        description:
          "Your collection's name. [headline attribute](https://support.google.com/merchants/answer/9673580)",
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Required. The REST ID of the collection. Content API methods that operate on collections take this as their collectionId parameter. The REST ID for a collection is of the form collectionId. [id attribute](https://support.google.com/merchants/answer/9649290)',
      }),
    ),
    imageLink: t.Optional(
      t.Array(t.String(), {
        description:
          'The URL of a collection’s image. [image_link attribute](https://support.google.com/merchants/answer/9703236)',
      }),
    ),
    language: t.Optional(
      t.String({
        description:
          'The language of a collection and the language of any featured products linked to the collection. [language attribute](https://support.google.com/merchants/answer/9673781)',
      }),
    ),
    link: t.Optional(
      t.String({
        description:
          "A collection’s landing page. URL directly linking to your collection's page on your website. [link attribute](https://support.google.com/merchants/answer/9673983)",
      }),
    ),
    mobileLink: t.Optional(
      t.String({
        description:
          'A collection’s mobile-optimized landing page when you have a different URL for mobile and desktop traffic. [mobile_link attribute](https://support.google.com/merchants/answer/9646123)',
      }),
    ),
    productCountry: t.Optional(
      t.String({
        description:
          '[product_country attribute](https://support.google.com/merchants/answer/9674155)',
      }),
    ),
  },
  { description: 'The collection message.' },
)

export const CollectionStatusItemLevelIssueSchema = t.Object(
  {
    applicableCountries: t.Optional(
      t.Array(t.String(), {
        description: 'Country codes (ISO 3166-1 alpha-2) where issue applies to the offer.',
      }),
    ),
    attributeName: t.Optional(
      t.String({
        description: "The attribute's name, if the issue is caused by a single attribute.",
      }),
    ),
    code: t.Optional(t.String({ description: 'The error code of the issue.' })),
    description: t.Optional(t.String({ description: 'A short issue description in English.' })),
    destination: t.Optional(t.String({ description: 'The destination the issue applies to.' })),
    detail: t.Optional(t.String({ description: 'A detailed issue description in English.' })),
    documentation: t.Optional(
      t.String({ description: 'The URL of a web page to help with resolving this issue.' }),
    ),
    resolution: t.Optional(
      t.String({ description: 'Whether the issue can be resolved by the merchant.' }),
    ),
    servability: t.Optional(
      t.String({ description: 'How this issue affects the serving of the collection.' }),
    ),
  },
  { description: 'Issue associated with the collection.' },
)

export const CollectionStatusDestinationStatusSchema = t.Object(
  {
    approvedCountries: t.Optional(
      t.Array(t.String(), {
        description: 'Country codes (ISO 3166-1 alpha-2) where the collection is approved.',
      }),
    ),
    destination: t.Optional(t.String({ description: 'The name of the destination' })),
    disapprovedCountries: t.Optional(
      t.Array(t.String(), {
        description: 'Country codes (ISO 3166-1 alpha-2) where the collection is disapproved.',
      }),
    ),
    pendingCountries: t.Optional(
      t.Array(t.String(), {
        description: 'Country codes (ISO 3166-1 alpha-2) where the collection is pending approval.',
      }),
    ),
    status: t.Optional(
      t.String({
        description: 'The status for the specified destination in the collections target country.',
      }),
    ),
  },
  { description: 'Destination status message.' },
)

export const CollectionStatusSchema = t.Object(
  {
    collectionLevelIssuses: t.Optional(
      t.Array(CollectionStatusItemLevelIssueSchema, {
        description: 'A list of all issues associated with the collection.',
      }),
    ),
    creationDate: t.Optional(
      t.String({
        description:
          'Date on which the collection has been created in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
      }),
    ),
    destinationStatuses: t.Optional(
      t.Array(CollectionStatusDestinationStatusSchema, {
        description: 'The intended destinations for the collection.',
      }),
    ),
    id: t.Optional(
      t.String({ description: 'Required. The ID of the collection for which status is reported.' }),
    ),
    lastUpdateDate: t.Optional(
      t.String({
        description:
          'Date on which the collection has been last updated in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
      }),
    ),
  },
  { description: 'The collectionstatus message.' },
)

export const GoogleAnalyticsLinkSchema = t.Object(
  {
    attributionSettings: t.ReadonlyOptional(AttributionSettingsSchema),
    propertyId: t.Optional(
      t.String({
        description:
          'Required. Immutable. ID of the Google Analytics property the merchant is linked to.',
      }),
    ),
    propertyName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Name of the Google Analytics property the merchant is linked to.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      '"Google Analytics Link" sources can be used to get conversion data from an existing Google Analytics property into the linked Merchant Center account.',
  },
)

export const MerchantCenterDestinationSchema = t.Object(
  {
    attributionSettings: t.Optional(AttributionSettingsSchema),
    currencyCode: t.Optional(
      t.String({
        description:
          'Required. Three-letter currency code (ISO 4217). The currency code defines in which currency the conversions sent to this destination will be reported in Merchant Center.',
      }),
    ),
    destinationId: t.ReadonlyOptional(
      t.String({ description: 'Output only. Merchant Center Destination ID.', readOnly: true }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. Merchant-specified display name for the destination. This is the name that identifies the conversion source within the Merchant Center UI. Limited to 64 characters.',
      }),
    ),
  },
  {
    description:
      '"Merchant Center Destination" sources can be used to send conversion events from a website using a Google tag directly to a Merchant Center account where the source is created.',
  },
)

export const ConversionSourceSchema = t.Object(
  {
    conversionSourceId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Generated by the Content API upon creation of a new `ConversionSource`. Format: [a-z]{4}:.+ The four characters before the colon represent the type of conversio source. Content after the colon represents the ID of the conversion source within that type. The ID of two different conversion sources might be the same across different types. The following type prefixes are supported: - galk: For GoogleAnalyticsLink sources. - mcdn: For MerchantCenterDestination sources.',
        readOnly: true,
      }),
    ),
    expireTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time when an archived conversion source becomes permanently deleted and is no longer available to undelete.',
        readOnly: true,
      }),
    ),
    googleAnalyticsLink: t.Optional(GoogleAnalyticsLinkSchema),
    merchantCenterDestination: t.Optional(MerchantCenterDestinationSchema),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'ARCHIVED', 'PENDING'], {
        description:
          "Output only. Current state of this conversion source. Can't be edited through the API.",
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Represents a conversion source owned by a Merchant account. A merchant account can have up to 200 conversion sources.',
  },
)

export const CssSchema = t.Object(
  {
    cssDomainId: t.ReadonlyOptional(
      t.String({ description: 'Output only. Immutable. The CSS domain ID.', readOnly: true }),
    ),
    cssGroupId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. The ID of the CSS group this CSS domain is affiliated with. Only populated for CSS group users.',
        readOnly: true,
      }),
    ),
    displayName: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. Immutable. The CSS domain's display name, used when space is constrained.",
        readOnly: true,
      }),
    ),
    fullName: t.ReadonlyOptional(
      t.String({
        description: "Output only. Immutable. The CSS domain's full name.",
        readOnly: true,
      }),
    ),
    homepageUri: t.ReadonlyOptional(
      t.String({
        description: "Output only. Immutable. The CSS domain's homepage.",
        readOnly: true,
      }),
    ),
    labelIds: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of label IDs that are assigned to this CSS domain by its CSS group. Only populated for CSS group users.',
      }),
    ),
  },
  { description: 'Information about CSS domain.' },
)

export const CustomAttributeSchema = t.Recursive((Self) =>
  t.Object({
    groupValues: t.Optional(
      t.Array(Self, {
        description:
          'Subattributes within this attribute group. Exactly one of value or groupValues must be provided.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the attribute. Underscores will be replaced by spaces upon insertion.',
      }),
    ),
    value: t.Optional(t.String({ description: 'The value of the attribute.' })),
  }),
)

export const CustomerReturnReasonSchema = t.Object({
  description: t.Optional(t.String({ description: 'Description of the reason.' })),
  reasonCode: t.Optional(
    t.String({
      description:
        'Code of the return reason. Acceptable values are: - "`betterPriceFound`" - "`changedMind`" - "`damagedOrDefectiveItem`" - "`didNotMatchDescription`" - "`doesNotFit`" - "`expiredItem`" - "`incorrectItemReceived`" - "`noLongerNeeded`" - "`notSpecified`" - "`orderedWrongItem`" - "`other`" - "`qualityNotExpected`" - "`receivedTooLate`" - "`undeliverable`" ',
    }),
  ),
})

export const CutoffTimeSchema = t.Object({
  hour: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'Hour of the cutoff time until which an order has to be placed to be processed in the same day. Required.',
    }),
  ),
  minute: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'Minute of the cutoff time until which an order has to be placed to be processed in the same day. Required.',
    }),
  ),
  timezone: t.Optional(
    t.String({
      description:
        'Timezone identifier for the cutoff time (for example, "Europe/Zurich"). List of identifiers. Required.',
    }),
  ),
})

export const DatafeedFetchScheduleSchema = t.Object(
  {
    dayOfMonth: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The day of the month the feed file should be fetched (1-31).',
      }),
    ),
    fetchUrl: t.Optional(
      t.String({
        description:
          'The URL where the feed file can be fetched. Google Merchant Center will support automatic scheduled uploads using the HTTP, HTTPS, FTP, or SFTP protocols, so the value will need to be a valid link using one of those four protocols.',
      }),
    ),
    hour: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The hour of the day the feed file should be fetched (0-23).',
      }),
    ),
    minuteOfHour: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The minute of the hour the feed file should be fetched (0-59). Read-only.',
      }),
    ),
    password: t.Optional(t.String({ description: 'An optional password for fetch_url.' })),
    paused: t.Optional(t.Boolean({ description: 'Whether the scheduled fetch is paused or not.' })),
    timeZone: t.Optional(
      t.String({
        description:
          'Time zone used for schedule. UTC by default. For example, "America/Los_Angeles".',
      }),
    ),
    username: t.Optional(t.String({ description: 'An optional user name for fetch_url.' })),
    weekday: t.Optional(
      t.String({
        description:
          'The day of the week the feed file should be fetched. Acceptable values are: - "`monday`" - "`tuesday`" - "`wednesday`" - "`thursday`" - "`friday`" - "`saturday`" - "`sunday`" ',
      }),
    ),
  },
  {
    description:
      'The required fields vary based on the frequency of fetching. For a monthly fetch schedule, day_of_month and hour are required. For a weekly fetch schedule, weekday and hour are required. For a daily fetch schedule, only hour is required.',
  },
)

export const DatafeedFormatSchema = t.Object({
  columnDelimiter: t.Optional(
    t.String({
      description:
        'Delimiter for the separation of values in a delimiter-separated values feed. If not specified, the delimiter will be auto-detected. Ignored for non-DSV data feeds. Acceptable values are: - "`pipe`" - "`tab`" - "`tilde`" ',
    }),
  ),
  fileEncoding: t.Optional(
    t.String({
      description:
        'Character encoding scheme of the data feed. If not specified, the encoding will be auto-detected. Acceptable values are: - "`latin-1`" - "`utf-16be`" - "`utf-16le`" - "`utf-8`" - "`windows-1252`" ',
    }),
  ),
  quotingMode: t.Optional(
    t.String({
      description:
        'Specifies how double quotes are interpreted. If not specified, the mode will be auto-detected. Ignored for non-DSV data feeds. Acceptable values are: - "`normal character`" - "`value quoting`" ',
    }),
  ),
})

export const DatafeedTargetSchema = t.Object({
  country: t.Optional(
    t.String({
      description:
        'Deprecated. Use `feedLabel` instead. The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
    }),
  ),
  excludedDestinations: t.Optional(
    t.Array(t.String(), {
      description:
        'The list of destinations to exclude for this target (corresponds to cleared check boxes in Merchant Center). Products that are excluded from all destinations for more than 7 days are automatically deleted.',
    }),
  ),
  feedLabel: t.Optional(
    t.String({
      description:
        'Feed label for the DatafeedTarget. Either `country` or `feedLabel` is required. If both `feedLabel` and `country` is specified, the values must match. Must be less than or equal to 20 uppercase letters (A-Z), numbers (0-9), and dashes (-).',
    }),
  ),
  includedDestinations: t.Optional(
    t.Array(t.String(), {
      description:
        'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`.',
    }),
  ),
  language: t.Optional(
    t.String({
      description:
        'The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targets[].country`.',
    }),
  ),
  targetCountries: t.Optional(
    t.Array(t.String(), {
      description:
        'The countries where the items may be displayed. Represented as a CLDR territory code. Will be ignored for "product inventory" feeds.',
    }),
  ),
})

export const DatafeedSchema = t.Object(
  {
    attributeLanguage: t.Optional(
      t.String({
        description:
          'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
      }),
    ),
    contentType: t.Optional(
      t.String({
        description:
          'Required. The type of data feed. For product inventory feeds, only feeds for local stores, not online stores, are supported. Acceptable values are: - "`local products`" - "`product inventory`" - "`products`" ',
      }),
    ),
    fetchSchedule: t.Optional(DatafeedFetchScheduleSchema),
    fileName: t.Optional(
      t.String({
        description: 'Required. The filename of the feed. All feeds must have a unique file name.',
      }),
    ),
    format: t.Optional(DatafeedFormatSchema),
    id: t.Optional(t.String({ description: 'Required for update. The ID of the data feed.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#datafeed`"',
      }),
    ),
    name: t.Optional(
      t.String({ description: 'Required for insert. A descriptive name of the data feed.' }),
    ),
    targets: t.Optional(
      t.Array(DatafeedTargetSchema, {
        description: 'The targets this feed should apply to (country, language, destinations).',
      }),
    ),
  },
  { description: 'Datafeed configuration data.' },
)

export const DatafeedStatusExampleSchema = t.Object(
  {
    itemId: t.Optional(t.String({ description: 'The ID of the example item.' })),
    lineNumber: t.Optional(
      t.String({ description: 'Line number in the data feed where the example is found.' }),
    ),
    value: t.Optional(t.String({ description: 'The problematic value.' })),
  },
  { description: 'An example occurrence for a particular error.' },
)

export const DatafeedStatusErrorSchema = t.Object(
  {
    code: t.Optional(
      t.String({ description: 'The code of the error, for example, "validation/invalid_value".' }),
    ),
    count: t.Optional(
      t.String({ description: 'The number of occurrences of the error in the feed.' }),
    ),
    examples: t.Optional(
      t.Array(DatafeedStatusExampleSchema, {
        description: 'A list of example occurrences of the error, grouped by product.',
      }),
    ),
    message: t.Optional(
      t.String({ description: 'The error message, for example, "Invalid price".' }),
    ),
  },
  { description: 'An error occurring in the feed, like "invalid price".' },
)

export const DatafeedStatusSchema = t.Object(
  {
    country: t.Optional(
      t.String({
        description:
          'The country for which the status is reported, represented as a CLDR territory code.',
      }),
    ),
    datafeedId: t.Optional(
      t.String({ description: 'The ID of the feed for which the status is reported.' }),
    ),
    errors: t.Optional(
      t.Array(DatafeedStatusErrorSchema, {
        description: 'The list of errors occurring in the feed.',
      }),
    ),
    feedLabel: t.Optional(t.String({ description: 'The feed label status is reported for.' })),
    itemsTotal: t.Optional(
      t.String({ description: 'The number of items in the feed that were processed.' }),
    ),
    itemsValid: t.Optional(
      t.String({ description: 'The number of items in the feed that were valid.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedStatus`"',
      }),
    ),
    language: t.Optional(
      t.String({
        description: 'The two-letter ISO 639-1 language for which the status is reported.',
      }),
    ),
    lastUploadDate: t.Optional(
      t.String({ description: 'The last date at which the feed was uploaded.' }),
    ),
    processingStatus: t.Optional(
      t.String({
        description:
          'The processing status of the feed. Acceptable values are: - "`"`failure`": The feed could not be processed or all items had errors.`" - "`in progress`": The feed is being processed. - "`none`": The feed has not yet been processed. For example, a feed that has never been uploaded will have this processing status. - "`success`": The feed was processed successfully, though some items might have had errors. ',
      }),
    ),
    warnings: t.Optional(
      t.Array(DatafeedStatusErrorSchema, {
        description: 'The list of errors occurring in the feed.',
      }),
    ),
  },
  {
    description:
      'The status of a datafeed, that is, the result of the last retrieval of the datafeed computed asynchronously when the feed processing is finished.',
  },
)

export const DatafeedsCustomBatchRequestEntrySchema = t.Object(
  {
    batchId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'An entry ID, unique within the batch request.',
      }),
    ),
    datafeed: t.Optional(DatafeedSchema),
    datafeedId: t.Optional(
      t.String({ description: 'The ID of the data feed to get, delete or fetch.' }),
    ),
    merchantId: t.Optional(t.String({ description: 'The ID of the managing account.' })),
    method: t.Optional(
      t.String({
        description:
          'The method of the batch entry. Acceptable values are: - "`delete`" - "`fetchNow`" - "`get`" - "`insert`" - "`update`" ',
      }),
    ),
  },
  { description: 'A batch entry encoding a single non-batch datafeeds request.' },
)

export const DatafeedsCustomBatchRequestSchema = t.Object({
  entries: t.Optional(
    t.Array(DatafeedsCustomBatchRequestEntrySchema, {
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export const DatafeedsCustomBatchResponseEntrySchema = t.Object(
  {
    batchId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The ID of the request entry this entry responds to.',
      }),
    ),
    datafeed: t.Optional(DatafeedSchema),
    errors: t.Optional(ErrorsSchema),
  },
  { description: 'A batch entry encoding a single non-batch datafeeds response.' },
)

export const DatafeedsCustomBatchResponseSchema = t.Object({
  entries: t.Optional(
    t.Array(DatafeedsCustomBatchResponseEntrySchema, {
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedsCustomBatchResponse`".',
    }),
  ),
})

export const DatafeedsFetchNowResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedsFetchNowResponse`".',
    }),
  ),
})

export const DatafeedsListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedsListResponse`".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of datafeeds.' }),
  ),
  resources: t.Optional(t.Array(DatafeedSchema)),
})

export const DatafeedstatusesCustomBatchRequestEntrySchema = t.Object(
  {
    batchId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'An entry ID, unique within the batch request.',
      }),
    ),
    country: t.Optional(
      t.String({
        description:
          'Deprecated. Use `feedLabel` instead. The country to get the datafeed status for. If this parameter is provided, then `language` must also be provided. Note that for multi-target datafeeds this parameter is required.',
      }),
    ),
    datafeedId: t.Optional(t.String({ description: 'The ID of the data feed to get.' })),
    feedLabel: t.Optional(
      t.String({
        description:
          'The feed label to get the datafeed status for. If this parameter is provided, then `language` must also be provided. Note that for multi-target datafeeds this parameter is required.',
      }),
    ),
    language: t.Optional(
      t.String({
        description:
          'The language to get the datafeed status for. If this parameter is provided then `country` must also be provided. Note that for multi-target datafeeds this parameter is required.',
      }),
    ),
    merchantId: t.Optional(t.String({ description: 'The ID of the managing account.' })),
    method: t.Optional(
      t.String({ description: 'The method of the batch entry. Acceptable values are: - "`get`" ' }),
    ),
  },
  { description: 'A batch entry encoding a single non-batch datafeedstatuses request.' },
)

export const DatafeedstatusesCustomBatchRequestSchema = t.Object({
  entries: t.Optional(
    t.Array(DatafeedstatusesCustomBatchRequestEntrySchema, {
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export const DatafeedstatusesCustomBatchResponseEntrySchema = t.Object(
  {
    batchId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The ID of the request entry this entry responds to.',
      }),
    ),
    datafeedStatus: t.Optional(DatafeedStatusSchema),
    errors: t.Optional(ErrorsSchema),
  },
  { description: 'A batch entry encoding a single non-batch datafeedstatuses response.' },
)

export const DatafeedstatusesCustomBatchResponseSchema = t.Object({
  entries: t.Optional(
    t.Array(DatafeedstatusesCustomBatchResponseEntrySchema, {
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedstatusesCustomBatchResponse`".',
    }),
  ),
})

export const DatafeedstatusesListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedstatusesListResponse`".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of datafeed statuses.' }),
  ),
  resources: t.Optional(t.Array(DatafeedStatusSchema)),
})

export const TimeZoneSchema = t.Object(
  {
    id: t.Optional(
      t.String({ description: 'IANA Time Zone Database time zone, e.g. "America/New_York".' }),
    ),
    version: t.Optional(
      t.String({ description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".' }),
    ),
  },
  {
    description:
      'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  },
)

export const DateTimeSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
      }),
    ),
    hours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.',
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
      }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
      }),
    ),
    seconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
    timeZone: t.Optional(TimeZoneSchema),
    utcOffset: t.Optional(
      t.String({
        description:
          'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
      }),
    ),
  },
  {
    description:
      "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
  },
)

export const DeliveryAreaPostalCodeRangeSchema = t.Object(
  {
    firstPostalCode: t.Optional(
      t.String({
        description:
          'Required. A postal code or a pattern of the form prefix* denoting the inclusive lower bound of the range defining the area. Examples values: `"94108"`, `"9410*"`, `"9*"`.',
      }),
    ),
    lastPostalCode: t.Optional(
      t.String({
        description:
          'A postal code or a pattern of the form prefix* denoting the inclusive upper bound of the range defining the area (for example [070* - 078*] results in the range [07000 - 07899]). It must have the same length as `firstPostalCode`: if `firstPostalCode` is a postal code then `lastPostalCode` must be a postal code too; if firstPostalCode is a pattern then `lastPostalCode` must be a pattern with the same prefix length. Ignored if not set, then the area is defined as being all the postal codes matching `firstPostalCode`.',
      }),
    ),
  },
  {
    description:
      'A range of postal codes that defines the delivery area. Only set `firstPostalCode` when specifying a single postal code.',
  },
)

export const DeliveryAreaSchema = t.Object(
  {
    countryCode: t.Optional(
      t.String({
        description:
          'Required. The country that the product can be delivered to. Submit a [unicode CLDR region](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) such as `US` or `CH`.',
      }),
    ),
    postalCodeRange: t.Optional(DeliveryAreaPostalCodeRangeSchema),
    regionCode: t.Optional(
      t.String({
        description:
          'A state, territory, or prefecture. This is supported for the United States, Australia, and Japan. Provide a subdivision code from the ISO 3166-2 code tables ([US](https://en.wikipedia.org/wiki/ISO_3166-2:US), [AU](https://en.wikipedia.org/wiki/ISO_3166-2:AU), or [JP](https://en.wikipedia.org/wiki/ISO_3166-2:JP)) without country prefix (for example, `"NY"`, `"NSW"`, `"03"`).',
      }),
    ),
  },
  {
    description:
      'A delivery area for the product. Only one of `countryCode` or `postalCodeRange` must be set.',
  },
)

export const HolidayCutoffSchema = t.Object({
  deadlineDate: t.Optional(
    t.String({
      description:
        'Date of the order deadline, in ISO 8601 format. For example, "2016-11-29" for 29th November 2016. Required.',
    }),
  ),
  deadlineHour: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'Hour of the day on the deadline date until which the order has to be placed to qualify for the delivery guarantee. Possible values are: 0 (midnight), 1, ..., 12 (noon), 13, ..., 23. Required.',
    }),
  ),
  deadlineTimezone: t.Optional(
    t.String({
      description:
        'Timezone identifier for the deadline hour (for example, "Europe/Zurich"). List of identifiers. Required.',
    }),
  ),
  holidayId: t.Optional(t.String({ description: 'Unique identifier for the holiday. Required.' })),
  visibleFromDate: t.Optional(
    t.String({
      description:
        'Date on which the deadline will become visible to consumers in ISO 8601 format. For example, "2016-10-31" for 31st October 2016. Required.',
    }),
  ),
})

export const TransitTableTransitTimeRowTransitTimeValueSchema = t.Object({
  maxTransitTimeInDays: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Must be greater than or equal to `minTransitTimeInDays`.',
    }),
  ),
  minTransitTimeInDays: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'Transit time range (min-max) in business days. 0 means same day delivery, 1 means next day delivery.',
    }),
  ),
})

export const TransitTableTransitTimeRowSchema = t.Object({
  values: t.Optional(t.Array(TransitTableTransitTimeRowTransitTimeValueSchema)),
})

export const TransitTableSchema = t.Object({
  postalCodeGroupNames: t.Optional(
    t.Array(t.String(), {
      description:
        'A list of postal group names. The last value can be `"all other locations"`. Example: `["zone 1", "zone 2", "all other locations"]`. The referred postal code groups must match the delivery country of the service.',
    }),
  ),
  rows: t.Optional(t.Array(TransitTableTransitTimeRowSchema)),
  transitTimeLabels: t.Optional(
    t.Array(t.String(), {
      description:
        'A list of transit time labels. The last value can be `"all other labels"`. Example: `["food", "electronics", "all other labels"]`.',
    }),
  ),
})

export const WarehouseBasedDeliveryTimeSchema = t.Object({
  carrier: t.Optional(
    t.String({
      description:
        'Required. Carrier, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved through the `listSupportedCarriers` method.',
    }),
  ),
  carrierService: t.Optional(
    t.String({
      description:
        'Required. Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved through the `listSupportedCarriers` method. The name of the service must be in the eddSupportedServices list.',
    }),
  ),
  originAdministrativeArea: t.Optional(t.String({ description: "Shipping origin's state." })),
  originCity: t.Optional(t.String({ description: "Shipping origin's city." })),
  originCountry: t.Optional(
    t.String({
      description:
        "Shipping origin's country represented as a [CLDR territory code](https://github.com/unicode-org/cldr/blob/latest/common/main/en.xml).",
    }),
  ),
  originPostalCode: t.Optional(t.String({ description: 'Shipping origin.' })),
  originStreetAddress: t.Optional(t.String({ description: "Shipping origin's street address." })),
  warehouseName: t.Optional(
    t.String({
      description:
        'The name of the warehouse. Warehouse name need to be matched with name. If warehouseName is set, the below fields will be ignored. The warehouse info will be read from warehouse.',
    }),
  ),
})

export const DeliveryTimeSchema = t.Object({
  cutoffTime: t.Optional(CutoffTimeSchema),
  handlingBusinessDayConfig: t.Optional(BusinessDayConfigSchema),
  holidayCutoffs: t.Optional(
    t.Array(HolidayCutoffSchema, {
      description:
        'Holiday cutoff definitions. If configured, they specify order cutoff times for holiday-specific shipping.',
    }),
  ),
  maxHandlingTimeInDays: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'Maximum number of business days spent before an order is shipped. 0 means same day shipped, 1 means next day shipped. Must be greater than or equal to `minHandlingTimeInDays`.',
    }),
  ),
  maxTransitTimeInDays: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'Maximum number of business days that are spent in transit. 0 means same day delivery, 1 means next day delivery. Must be greater than or equal to `minTransitTimeInDays`.',
    }),
  ),
  minHandlingTimeInDays: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'Minimum number of business days spent before an order is shipped. 0 means same day shipped, 1 means next day shipped.',
    }),
  ),
  minTransitTimeInDays: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'Minimum number of business days that are spent in transit. 0 means same day delivery, 1 means next day delivery. Either `{min,max}TransitTimeInDays` or `transitTimeTable` must be set, but not both.',
    }),
  ),
  transitBusinessDayConfig: t.Optional(BusinessDayConfigSchema),
  transitTimeTable: t.Optional(TransitTableSchema),
  warehouseBasedDeliveryTimes: t.Optional(
    t.Array(WarehouseBasedDeliveryTimeSchema, {
      description:
        'Indicates that the delivery time should be calculated per warehouse (shipping origin location) based on the settings of the selected carrier. When set, no other transit time related field in DeliveryTime should be set.',
    }),
  ),
})

export const FreeListingsProgramStatusReviewIneligibilityReasonDetailsSchema = t.Object(
  {
    cooldownTime: t.Optional(
      t.String({
        description:
          'This timestamp represents end of cooldown period for review ineligbility reason `IN_COOLDOWN_PERIOD`.',
      }),
    ),
  },
  { description: 'Additional details for review ineligibility reasons.' },
)

export const FreeListingsProgramStatusRegionStatusSchema = t.Object(
  {
    disapprovalDate: t.Optional(
      t.String({
        description:
          'Date by which eligibilityStatus will go from `WARNING` to `DISAPPROVED`. Only visible when your eligibilityStatus is WARNING. In [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DD`.',
      }),
    ),
    eligibilityStatus: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'APPROVED',
          'DISAPPROVED',
          'WARNING',
          'UNDER_REVIEW',
          'PENDING_REVIEW',
          'ONBOARDING',
        ],
        {
          description: 'Eligibility status of the standard free listing program.',
          default: undefined,
        },
      ),
    ),
    onboardingIssues: t.Optional(
      t.Array(t.String(), { description: 'Issues that must be fixed to be eligible for review.' }),
    ),
    regionCodes: t.Optional(
      t.Array(t.String(), {
        description:
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) codes for all the regions with the same `eligibilityStatus` and `reviewEligibility`.',
      }),
    ),
    reviewEligibilityStatus: t.Optional(
      t.UnionEnum(['REVIEW_ELIGIBILITY_UNSPECIFIED', 'ELIGIBLE', 'INELIGIBLE'], {
        description:
          'If a program is eligible for review in a specific region. Only visible if `eligibilityStatus` is `DISAPPROVED`.',
        default: undefined,
      }),
    ),
    reviewIneligibilityReason: t.Optional(
      t.UnionEnum(
        [
          'REVIEW_INELIGIBILITY_REASON_UNSPECIFIED',
          'ONBOARDING_ISSUES',
          'NOT_ENOUGH_OFFERS',
          'IN_COOLDOWN_PERIOD',
          'ALREADY_UNDER_REVIEW',
          'NO_REVIEW_REQUIRED',
          'WILL_BE_REVIEWED_AUTOMATICALLY',
          'IS_RETIRED',
          'ALREADY_REVIEWED',
        ],
        {
          description: 'Review ineligibility reason if account is not eligible for review.',
          default: undefined,
        },
      ),
    ),
    reviewIneligibilityReasonDescription: t.Optional(
      t.String({
        description:
          'Reason a program in a specific region isn’t eligible for review. Only visible if `reviewEligibilityStatus` is `INELIGIBLE`.',
      }),
    ),
    reviewIneligibilityReasonDetails: t.Optional(
      FreeListingsProgramStatusReviewIneligibilityReasonDetailsSchema,
    ),
    reviewIssues: t.Optional(
      t.Array(t.String(), {
        description:
          'Issues evaluated in the review process. Fix all issues before requesting a review.',
      }),
    ),
  },
  { description: 'Status of program and region.' },
)

export const FreeListingsProgramStatusSchema = t.Object(
  {
    globalState: t.Optional(
      t.UnionEnum(['PROGRAM_STATE_UNSPECIFIED', 'NOT_ENABLED', 'NO_OFFERS_UPLOADED', 'ENABLED'], {
        description: 'State of the program. `ENABLED` if there are offers for at least one region.',
        default: undefined,
      }),
    ),
    regionStatuses: t.Optional(
      t.Array(FreeListingsProgramStatusRegionStatusSchema, {
        description:
          'Status of the program in each region. Regions with the same status and review eligibility are grouped together in `regionCodes`.',
      }),
    ),
  },
  { description: 'Response message for GetFreeListingsProgramStatus.' },
)

export const RecommendationCallToActionSchema = t.Object(
  {
    intent: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Intent of the action. This value describes the intent (for example, `OPEN_CREATE_EMAIL_CAMPAIGN_FLOW`) and can vary from recommendation to recommendation. This value can change over time for the same recommendation. Currently available intent values: - OPEN_CREATE_EMAIL_CAMPAIGN_FLOW: Opens a user journey where they can create a marketing email campaign. (No default URL) - OPEN_CREATE_COLLECTION_TAB: Opens a user journey where they can [create a collection](https://support.google.com/merchants/answer/9703228) for their Merchant account. (No default URL)',
        readOnly: true,
      }),
    ),
    localizedText: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Localized text of the CTA. Optional.',
        readOnly: true,
      }),
    ),
    uri: t.Optional(
      t.String({
        description:
          'Optional. URL of the CTA. This field will only be set for some recommendations where there is a suggested landing URL. Otherwise it will be set to an empty string. We recommend developers to use their own custom landing page according to the description of the intent field above when this uri field is empty.',
      }),
    ),
  },
  {
    description:
      'Call to action (CTA) that explains how a merchant can implement this recommendation',
  },
)

export const RecommendationDescriptionSchema = t.Object(
  {
    text: t.ReadonlyOptional(
      t.String({ description: 'Output only. Text of the description.', readOnly: true }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(['DESCRIPTION_TYPE_UNSPECIFIED', 'SHORT', 'LONG'], {
        description: 'Output only. Type of the description.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Google-provided description for the recommendation.' },
)

export const RecommendationCreativeSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['CREATIVE_TYPE_UNSPECIFIED', 'VIDEO', 'PHOTO'], {
        description: 'Type of the creative.',
        default: undefined,
      }),
    ),
    uri: t.Optional(t.String({ description: 'URL of the creative.' })),
  },
  {
    description:
      'Creative is a multimedia attachment to recommendation that can be used on the frontend.',
  },
)

export const RecommendationSchema = t.Object(
  {
    additionalCallToAction: t.ReadonlyOptional(
      t.Array(RecommendationCallToActionSchema, {
        description: 'Output only. CTAs of this recommendation. Repeated.',
        readOnly: true,
      }),
    ),
    additionalDescriptions: t.ReadonlyOptional(
      t.Array(RecommendationDescriptionSchema, {
        description:
          'Output only. List of additional localized descriptions for a recommendation. Localication uses the `languageCode` field in `GenerateRecommendations` requests. Not all description types are guaranteed to be present and we recommend to rely on default description.',
        readOnly: true,
      }),
    ),
    creative: t.ReadonlyOptional(
      t.Array(RecommendationCreativeSchema, {
        description: 'Output only. Any creatives attached to the recommendation. Repeated.',
        readOnly: true,
      }),
    ),
    defaultCallToAction: t.Optional(RecommendationCallToActionSchema),
    defaultDescription: t.Optional(
      t.String({
        description:
          'Optional. Localized recommendation description. The localization the {@link `GenerateRecommendationsRequest.language_code`} field in {@link `GenerateRecommendationsRequest`} requests.',
      }),
    ),
    numericalImpact: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Optional. A numerical score of the impact from the recommendation's description. For example, a recommendation might suggest an upward trend in sales for a certain product. Higher number means larger impact.",
      }),
    ),
    paid: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates whether a user needs to pay when they complete the user journey suggested by the recommendation.',
      }),
    ),
    recommendationName: t.Optional(
      t.String({
        description:
          'Optional. Localized recommendation name. The localization uses the {@link `GenerateRecommendationsRequest.language_code`} field in {@link `GenerateRecommendationsRequest`} requests.',
      }),
    ),
    subType: t.Optional(
      t.String({
        description:
          'Optional. Subtype of the recommendations. Only applicable when multiple recommendations can be generated per type, and is used as an identifier of recommendation under the same recommendation type.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Optional. Localized Recommendation Title. Localization uses the {@link `GenerateRecommendationsRequest.language_code`} field in {@link `GenerateRecommendationsRequest`} requests.',
      }),
    ),
    type: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Type of the recommendation. List of currently available recommendation types: - OPPORTUNITY_CREATE_NEW_COLLECTION - OPPORTUNITY_CREATE_EMAIL_CAMPAIGN',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      "Recommendations are suggested ways to improve your merchant account's performance. For example, to engage with a feature, or start using a new Google product.",
  },
)

export const GenerateRecommendationsResponseSchema = t.Object(
  {
    recommendations: t.Optional(
      t.Array(RecommendationSchema, { description: 'Recommendations generated for a request.' }),
    ),
    responseToken: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. Response token is a string created for each `GenerateRecommendationsResponse`. This token doesn't expire, and is globally unique. This token must be used when reporting interactions for recommendations.",
        readOnly: true,
      }),
    ),
  },
  { description: 'Response containing generated recommendations.' },
)

export const GmbAccountsGmbAccountSchema = t.Object({
  email: t.Optional(t.String({ description: 'The email which identifies the Business Profile.' })),
  listingCount: t.Optional(t.String({ description: 'Number of listings under this account.' })),
  name: t.Optional(t.String({ description: 'The name of the Business Profile.' })),
  type: t.Optional(
    t.String({ description: 'The type of the Business Profile (User or Business).' }),
  ),
})

export const GmbAccountsSchema = t.Object({
  accountId: t.Optional(t.String({ description: 'The ID of the Merchant Center account.' })),
  gmbAccounts: t.Optional(
    t.Array(GmbAccountsGmbAccountSchema, {
      description: 'A list of Business Profiles which are available to the merchant.',
    }),
  ),
})

export const LocationIdSetSchema = t.Object({
  locationIds: t.Optional(
    t.Array(t.String(), {
      description:
        'A non-empty list of location IDs. They must all be of the same location type (for example, state).',
    }),
  ),
})

export const WeightSchema = t.Object({
  unit: t.Optional(
    t.String({
      description: 'Required. The weight unit. Acceptable values are: - "`kg`" - "`lb`" ',
    }),
  ),
  value: t.Optional(
    t.String({
      description:
        'Required. The weight represented as a number. The weight can have a maximum precision of four decimal places.',
    }),
  ),
})

export const HeadersSchema = t.Object(
  {
    locations: t.Optional(
      t.Array(LocationIdSetSchema, {
        description:
          'A list of location ID sets. Must be non-empty. Can only be set if all other fields are not set.',
      }),
    ),
    numberOfItems: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of inclusive number of items upper bounds. The last value can be `"infinity"`. For example `["10", "50", "infinity"]` represents the headers "<= 10 items", "<= 50 items", and "> 50 items". Must be non-empty. Can only be set if all other fields are not set.',
      }),
    ),
    postalCodeGroupNames: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of postal group names. The last value can be `"all other locations"`. Example: `["zone 1", "zone 2", "all other locations"]`. The referred postal code groups must match the delivery country of the service. Must be non-empty. Can only be set if all other fields are not set.',
      }),
    ),
    prices: t.Optional(
      t.Array(PriceSchema, {
        description:
          'A list of inclusive order price upper bounds. The last price\'s value can be `"infinity"`. For example `[{"value": "10", "currency": "USD"}, {"value": "500", "currency": "USD"}, {"value": "infinity", "currency": "USD"}]` represents the headers "<= $10", "<= $500", and "> $500". All prices within a service must have the same currency. Must be non-empty. Can only be set if all other fields are not set.',
      }),
    ),
    weights: t.Optional(
      t.Array(WeightSchema, {
        description:
          'A list of inclusive order weight upper bounds. The last weight\'s value can be `"infinity"`. For example `[{"value": "10", "unit": "kg"}, {"value": "50", "unit": "kg"}, {"value": "infinity", "unit": "kg"}]` represents the headers "<= 10kg", "<= 50kg", and "> 50kg". All weights within a service must have the same unit. Must be non-empty. Can only be set if all other fields are not set.',
      }),
    ),
  },
  {
    description:
      'A non-empty list of row or column headers for a table. Exactly one of `prices`, `weights`, `numItems`, `postalCodeGroupNames`, or `location` must be set.',
  },
)

export const HolidaysHolidaySchema = t.Object({
  countryCode: t.Optional(
    t.String({
      description:
        'The CLDR territory code of the country in which the holiday is available. For example, "US", "DE", "GB". A holiday cutoff can only be configured in a shipping settings service with matching delivery country. Always present.',
    }),
  ),
  date: t.Optional(
    t.String({
      description:
        'Date of the holiday, in ISO 8601 format. For example, "2016-12-25" for Christmas 2016. Always present.',
    }),
  ),
  deliveryGuaranteeDate: t.Optional(
    t.String({
      description:
        'Date on which the order has to arrive at the customer\'s, in ISO 8601 format. For example, "2016-12-24" for 24th December 2016. Always present.',
    }),
  ),
  deliveryGuaranteeHour: t.Optional(
    t.String({
      description:
        "Hour of the day in the delivery location's timezone on the guaranteed delivery date by which the order has to arrive at the customer's. Possible values are: 0 (midnight), 1, ..., 12 (noon), 13, ..., 23. Always present.",
    }),
  ),
  id: t.Optional(
    t.String({
      description:
        'Unique identifier for the holiday to be used when configuring holiday cutoffs. Always present.',
    }),
  ),
  type: t.Optional(
    t.String({
      description:
        'The holiday type. Always present. Acceptable values are: - "`Christmas`" - "`Easter`" - "`Father\'s Day`" - "`Halloween`" - "`Independence Day (USA)`" - "`Mother\'s Day`" - "`Thanksgiving`" - "`Valentine\'s Day`" ',
    }),
  ),
})

export const InapplicabilityDetailsSchema = t.Object(
  {
    inapplicableCount: t.Optional(
      t.String({ description: 'Count of this inapplicable reason code.' }),
    ),
    inapplicableReason: t.Optional(
      t.UnionEnum(
        [
          'INAPPLICABLE_REASON_UNSPECIFIED',
          'CANNOT_BEAT_BUYBOX_WINNER',
          'ALREADY_WINNING_BUYBOX',
          'TRIUMPHED_OVER_BY_SAME_TYPE_RULE',
          'TRIUMPHED_OVER_BY_OTHER_RULE_ON_OFFER',
          'RESTRICTIONS_NOT_MET',
          'UNCATEGORIZED',
          'INVALID_AUTO_PRICE_MIN',
          'INVALID_FLOOR_CONFIG',
        ],
        { description: 'Reason code this rule was not applicable.', default: undefined },
      ),
    ),
  },
  { description: 'Map of inapplicability details.' },
)

export const InstallmentSchema = t.Object({
  amount: t.Optional(PriceSchema),
  months: t.Optional(t.String({ description: 'The number of installments the buyer has to pay.' })),
})

export const InvoiceSummaryAdditionalChargeSummarySchema = t.Object({
  totalAmount: t.Optional(AmountSchema),
  type: t.Optional(
    t.String({
      description:
        '[required] Type of the additional charge. Acceptable values are: - "`shipping`" ',
    }),
  ),
})

export const InvoiceSummarySchema = t.Object({
  additionalChargeSummaries: t.Optional(
    t.Array(InvoiceSummaryAdditionalChargeSummarySchema, {
      description: 'Summary of the total amounts of the additional charges.',
    }),
  ),
  productTotal: t.Optional(AmountSchema),
})

export const LabelIdsSchema = t.Object(
  { labelIds: t.Optional(t.Array(t.String(), { description: 'The list of label IDs.' })) },
  { description: 'The IDs of labels that should be assigned to the CSS domain.' },
)

export const LiaAboutPageSettingsSchema = t.Object({
  status: t.Optional(
    t.String({
      description:
        'The status of the verification process for the About page. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
    }),
  ),
  url: t.Optional(t.String({ description: 'The URL for the About page.' })),
})

export const LiaInventorySettingsSchema = t.Object({
  inventoryVerificationContactEmail: t.Optional(
    t.String({ description: 'The email of the contact for the inventory verification process.' }),
  ),
  inventoryVerificationContactName: t.Optional(
    t.String({ description: 'The name of the contact for the inventory verification process.' }),
  ),
  inventoryVerificationContactStatus: t.Optional(
    t.String({
      description:
        'The status of the verification contact. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
    }),
  ),
  status: t.Optional(
    t.String({
      description:
        'The status of the inventory verification process. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
    }),
  ),
})

export const LiaOnDisplayToOrderSettingsSchema = t.Object({
  shippingCostPolicyUrl: t.Optional(t.String({ description: 'Shipping cost and policy URL.' })),
  status: t.Optional(
    t.String({
      description:
        'The status of the ?On display to order? feature. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
    }),
  ),
})

export const LiaPosDataProviderSchema = t.Object({
  posDataProviderId: t.Optional(t.String({ description: 'The ID of the POS data provider.' })),
  posExternalAccountId: t.Optional(
    t.String({
      description: 'The account ID by which this merchant is known to the POS data provider.',
    }),
  ),
})

export const LiaCountrySettingsSchema = t.Object({
  about: t.Optional(LiaAboutPageSettingsSchema),
  country: t.Optional(
    t.String({ description: 'Required. CLDR country code (for example, "US").' }),
  ),
  hostedLocalStorefrontActive: t.Optional(
    t.Boolean({ description: 'The status of the "Merchant hosted local storefront" feature.' }),
  ),
  inventory: t.Optional(LiaInventorySettingsSchema),
  onDisplayToOrder: t.Optional(LiaOnDisplayToOrderSettingsSchema),
  posDataProvider: t.Optional(LiaPosDataProviderSchema),
  storePickupActive: t.Optional(
    t.Boolean({ description: 'The status of the "Store pickup" feature.' }),
  ),
})

export const LiaSettingsSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'The ID of the account to which these LIA settings belong. Ignored upon update, always present in get request responses.',
      }),
    ),
    countrySettings: t.Optional(
      t.Array(LiaCountrySettingsSchema, { description: 'The LIA settings for each country.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#liaSettings`"',
      }),
    ),
  },
  {
    description:
      'Local Inventory ads (LIA) settings. All methods except listposdataproviders require the admin role.',
  },
)

export const LiasettingsCustomBatchRequestEntrySchema = t.Object({
  accountId: t.Optional(
    t.String({
      description: 'The ID of the account for which to get/update account LIA settings.',
    }),
  ),
  batchId: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'An entry ID, unique within the batch request.',
    }),
  ),
  contactEmail: t.Optional(
    t.String({
      description:
        'Inventory validation contact email. Required only for SetInventoryValidationContact.',
    }),
  ),
  contactName: t.Optional(
    t.String({
      description:
        'Inventory validation contact name. Required only for SetInventoryValidationContact.',
    }),
  ),
  country: t.Optional(
    t.String({ description: 'The country code. Required only for RequestInventoryVerification.' }),
  ),
  gmbEmail: t.Optional(
    t.String({ description: 'The Business Profile. Required only for RequestGmbAccess.' }),
  ),
  liaSettings: t.Optional(LiaSettingsSchema),
  merchantId: t.Optional(t.String({ description: 'The ID of the managing account.' })),
  method: t.Optional(
    t.String({
      description:
        'The method of the batch entry. Acceptable values are: - "`get`" - "`getAccessibleGmbAccounts`" - "`requestGmbAccess`" - "`requestInventoryVerification`" - "`setInventoryVerificationContact`" - "`update`" ',
    }),
  ),
  posDataProviderId: t.Optional(
    t.String({ description: 'The ID of POS data provider. Required only for SetPosProvider.' }),
  ),
  posExternalAccountId: t.Optional(
    t.String({
      description: 'The account ID by which this merchant is known to the POS provider.',
    }),
  ),
})

export const LiasettingsCustomBatchRequestSchema = t.Object({
  entries: t.Optional(
    t.Array(LiasettingsCustomBatchRequestEntrySchema, {
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export const PosDataProvidersPosDataProviderSchema = t.Object({
  displayName: t.Optional(t.String({ description: 'The display name of Pos data Provider.' })),
  fullName: t.Optional(t.String({ description: 'The full name of this POS data Provider.' })),
  providerId: t.Optional(t.String({ description: 'The ID of the account.' })),
})

export const PosDataProvidersSchema = t.Object({
  country: t.Optional(t.String({ description: 'Country code.' })),
  posDataProviders: t.Optional(
    t.Array(PosDataProvidersPosDataProviderSchema, {
      description: 'A list of POS data providers.',
    }),
  ),
})

export const LiasettingsCustomBatchResponseEntrySchema = t.Object({
  batchId: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The ID of the request entry to which this entry responds.',
    }),
  ),
  errors: t.Optional(ErrorsSchema),
  gmbAccounts: t.Optional(GmbAccountsSchema),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsCustomBatchResponseEntry`"',
    }),
  ),
  liaSettings: t.Optional(LiaSettingsSchema),
  posDataProviders: t.Optional(
    t.Array(PosDataProvidersSchema, { description: 'The list of POS data providers.' }),
  ),
})

export const LiasettingsCustomBatchResponseSchema = t.Object({
  entries: t.Optional(
    t.Array(LiasettingsCustomBatchResponseEntrySchema, {
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsCustomBatchResponse`".',
    }),
  ),
})

export const LiasettingsGetAccessibleGmbAccountsResponseSchema = t.Object({
  accountId: t.Optional(t.String({ description: 'The ID of the Merchant Center account.' })),
  gmbAccounts: t.Optional(
    t.Array(GmbAccountsGmbAccountSchema, {
      description: 'A list of Business Profiles which are available to the merchant.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsGetAccessibleGmbAccountsResponse`".',
    }),
  ),
})

export const LiasettingsListPosDataProvidersResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsListPosDataProvidersResponse`".',
    }),
  ),
  posDataProviders: t.Optional(
    t.Array(PosDataProvidersSchema, {
      description: 'The list of POS data providers for each eligible country',
    }),
  ),
})

export const LiasettingsListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsListResponse`".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of LIA settings.' }),
  ),
  resources: t.Optional(t.Array(LiaSettingsSchema)),
})

export const LiasettingsRequestGmbAccessResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsRequestGmbAccessResponse`".',
    }),
  ),
})

export const LiasettingsRequestInventoryVerificationResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsRequestInventoryVerificationResponse`".',
    }),
  ),
})

export const LiasettingsSetInventoryVerificationContactResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsSetInventoryVerificationContactResponse`".',
    }),
  ),
})

export const LiasettingsSetPosDataProviderResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsSetPosDataProviderResponse`".',
    }),
  ),
})

export const ListAccountLabelsResponseSchema = t.Object(
  {
    accountLabels: t.Optional(
      t.Array(AccountLabelSchema, { description: 'The labels from the specified account.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response message for the `ListAccountLabels` method.' },
)

export const ListAccountReturnCarrierResponseSchema = t.Object(
  {
    accountReturnCarriers: t.Optional(
      t.Array(AccountReturnCarrierSchema, {
        description: 'List of all available account return carriers for the merchant.',
      }),
    ),
  },
  { description: 'Response for listing account return carriers.' },
)

export const ListCollectionStatusesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    resources: t.Optional(
      t.Array(CollectionStatusSchema, { description: 'The collectionstatuses listed.' }),
    ),
  },
  { description: 'Response message for the ListCollectionStatuses method.' },
)

export const ListCollectionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    resources: t.Optional(t.Array(CollectionSchema, { description: 'The collections listed.' })),
  },
  { description: 'Response message for the ListCollections method.' },
)

export const ListConversionSourcesResponseSchema = t.Object(
  {
    conversionSources: t.Optional(
      t.Array(ConversionSourceSchema, { description: 'List of conversion sources.' }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Token to be used to fetch the next results page.' }),
    ),
  },
  { description: 'Response message for the ListConversionSources method.' },
)

export const ListCssesResponseSchema = t.Object(
  {
    csses: t.Optional(
      t.Array(CssSchema, {
        description: 'The CSS domains affiliated with the specified CSS group.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'The response message for the `ListCsses` method' },
)

export const MethodQuotaSchema = t.Object(
  {
    method: t.Optional(
      t.String({
        description:
          'The method name, for example `products.list`. Method name does not contain version because quota can be shared between different API versions of the same method.',
      }),
    ),
    quotaLimit: t.Optional(
      t.String({
        description:
          'The current quota limit per day, meaning the maximum number of calls for the method.',
      }),
    ),
    quotaUsage: t.Optional(
      t.String({
        description:
          'The current quota usage, meaning the number of calls already made to the method.',
      }),
    ),
  },
  {
    description:
      'The quota information per method in the Content API. Includes only methods with current usage greater than zero for your account.',
  },
)

export const ListMethodQuotasResponseSchema = t.Object(
  {
    methodQuotas: t.Optional(
      t.Array(MethodQuotaSchema, {
        description: 'The current quota usage and limits per each method.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response message for the ListMethodQuotas method.' },
)

export const RegionGeoTargetAreaSchema = t.Object(
  {
    geotargetCriteriaIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. A non-empty list of [location IDs](https://developers.google.com/adwords/api/docs/appendix/geotargeting). They must all be of the same location type (e.g., state).',
      }),
    ),
  },
  { description: 'A list of geotargets that defines the region area.' },
)

export const RegionPostalCodeAreaPostalCodeRangeSchema = t.Object(
  {
    begin: t.Optional(
      t.String({
        description:
          'Required. A postal code or a pattern of the form prefix* denoting the inclusive lower bound of the range defining the area. Examples values: "94108", "9410*", "9*".',
      }),
    ),
    end: t.Optional(
      t.String({
        description:
          'Optional. A postal code or a pattern of the form prefix* denoting the inclusive upper bound of the range defining the area. It must have the same length as postalCodeRangeBegin: if postalCodeRangeBegin is a postal code then postalCodeRangeEnd must be a postal code too; if postalCodeRangeBegin is a pattern then postalCodeRangeEnd must be a pattern with the same prefix length. Optional: if not set, then the area is defined as being all the postal codes matching postalCodeRangeBegin.',
      }),
    ),
  },
  { description: 'A range of postal codes that defines the region area.' },
)

export const RegionPostalCodeAreaSchema = t.Object(
  {
    postalCodes: t.Optional(
      t.Array(RegionPostalCodeAreaPostalCodeRangeSchema, {
        description: 'Required. A range of postal codes.',
      }),
    ),
    regionCode: t.Optional(
      t.String({
        description:
          'Required. CLDR territory code or the country the postal code group applies to.',
      }),
    ),
  },
  {
    description:
      "A list of postal codes that defines the region area. Note: All regions defined using postal codes are accessible via the account's `ShippingSettings.postalCodeGroups` resource.",
  },
)

export const RegionSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'The display name of the region.' })),
    geotargetArea: t.Optional(RegionGeoTargetAreaSchema),
    merchantId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Immutable. Merchant that owns the region.',
        readOnly: true,
      }),
    ),
    postalCodeArea: t.Optional(RegionPostalCodeAreaSchema),
    regionId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Immutable. The ID uniquely identifying each region.',
        readOnly: true,
      }),
    ),
    regionalInventoryEligible: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Indicates if the region is eligible to use in the Regional Inventory configuration.',
        readOnly: true,
      }),
    ),
    shippingEligible: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Indicates if the region is eligible to use in the Shipping Services configuration.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Represents a geographic region that you can use as a target with both the `RegionalInventory` and `ShippingSettings` services. You can define regions as collections of either postal codes or, in some countries, using predefined geotargets.',
  },
)

export const ListRegionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    regions: t.Optional(
      t.Array(RegionSchema, { description: 'The regions from the specified merchant.' }),
    ),
  },
  { description: 'Response message for the `ListRegions` method.' },
)

export const RepricingProductReportBuyboxWinningProductStatsSchema = t.Object(
  {
    buyboxWinsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of times this product won the buybox with these rules during this time period.',
      }),
    ),
  },
  { description: 'Stats specific to buybox winning rules for product report.' },
)

export const PriceAmountSchema = t.Object(
  {
    currency: t.Optional(t.String({ description: 'The currency of the price.' })),
    value: t.Optional(t.String({ description: 'The price represented as a number.' })),
  },
  { description: 'The price represented as a number and currency.' },
)

export const RepricingProductReportSchema = t.Object(
  {
    applicationCount: t.Optional(
      t.String({
        description:
          'Total count of Repricer applications. This value captures how many times the rule of this type was applied to this product during this reporting period.',
      }),
    ),
    buyboxWinningProductStats: t.Optional(RepricingProductReportBuyboxWinningProductStatsSchema),
    date: t.Optional(DateSchema),
    highWatermark: t.Optional(PriceAmountSchema),
    inapplicabilityDetails: t.Optional(
      t.Array(InapplicabilityDetailsSchema, {
        description:
          'List of all reasons the rule did not apply to the product during the specified reporting period.',
      }),
    ),
    lowWatermark: t.Optional(PriceAmountSchema),
    orderItemCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Total unit count of impacted products ordered while the rule was active on the date of the report. This count includes all orders that were started while the rule was active, even if the rule was no longer active when the order was completed.',
      }),
    ),
    ruleIds: t.Optional(
      t.Array(t.String(), { description: 'Ids of the Repricing rule for this report.' }),
    ),
    totalGmv: t.Optional(PriceAmountSchema),
    type: t.Optional(
      t.UnionEnum(
        [
          'REPRICING_RULE_TYPE_UNSPECIFIED',
          'TYPE_STATS_BASED',
          'TYPE_COGS_BASED',
          'TYPE_SALES_VOLUME_BASED',
          'TYPE_COMPETITIVE_PRICE',
        ],
        { description: 'Type of the rule.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Resource that represents a daily Repricing product report. Each report contains stats for a single type of Repricing rule for a single product on a given day. If there are multiple rules of the same type for the product on that day, the report lists all the rules by rule ids, combines the stats, and paginates the results by date. To retrieve the stats of a particular rule, provide the rule_id in the request.',
  },
)

export const ListRepricingProductReportsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token for retrieving the next page. Its absence means there is no subsequent page.',
      }),
    ),
    repricingProductReports: t.Optional(
      t.Array(RepricingProductReportSchema, {
        description: 'Periodic reports for the given Repricing product.',
      }),
    ),
  },
  { description: 'Response message for the ListRepricingProductReports method.' },
)

export const RepricingRuleReportBuyboxWinningRuleStatsSchema = t.Object(
  {
    buyboxWonProductCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of unique products that won the buybox with this rule during this period of time.',
      }),
    ),
  },
  { description: 'Stats specific to buybox winning rules for rule report.' },
)

export const RepricingRuleReportSchema = t.Object(
  {
    buyboxWinningRuleStats: t.Optional(RepricingRuleReportBuyboxWinningRuleStatsSchema),
    date: t.Optional(DateSchema),
    impactedProducts: t.Optional(
      t.Array(t.String(), {
        description:
          'List of product ids that are impacted by this rule during this reporting period. Out of stock products and products not searched for by customers are examples of non-impacted products.',
      }),
    ),
    inapplicabilityDetails: t.Optional(
      t.Array(InapplicabilityDetailsSchema, {
        description:
          'List of all reasons the rule did not apply to the inapplicable products during the specified reporting period.',
      }),
    ),
    inapplicableProducts: t.Optional(
      t.Array(t.String(), {
        description:
          'List of product ids that are inapplicable to this rule during this reporting period. To get the inapplicable reason for a specific product, see RepricingProductReport.',
      }),
    ),
    orderItemCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Total unit count of impacted products ordered while the rule was active on the date of the report. This count includes all orders that were started while the rule was active, even if the rule was no longer active when the order was completed.',
      }),
    ),
    ruleId: t.Optional(t.String({ description: 'Id of the Repricing rule for this report.' })),
    totalGmv: t.Optional(PriceAmountSchema),
    type: t.Optional(
      t.UnionEnum(
        [
          'REPRICING_RULE_TYPE_UNSPECIFIED',
          'TYPE_STATS_BASED',
          'TYPE_COGS_BASED',
          'TYPE_SALES_VOLUME_BASED',
          'TYPE_COMPETITIVE_PRICE',
        ],
        { description: 'Type of the rule.', default: undefined },
      ),
    ),
  },
  { description: 'Resource that represents a daily Repricing rule report. Next ID: 11' },
)

export const ListRepricingRuleReportsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token for retrieving the next page. Its absence means there is no subsequent page.',
      }),
    ),
    repricingRuleReports: t.Optional(
      t.Array(RepricingRuleReportSchema, {
        description: 'Daily reports for the given Repricing rule.',
      }),
    ),
  },
  { description: 'Response message for the ListRepricingRuleReports method.' },
)

export const RepricingRuleCostOfGoodsSaleRuleSchema = t.Object(
  {
    percentageDelta: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The percent change against the COGS. Ex: 20 would mean to set the adjusted price 1.2X of the COGS data.',
      }),
    ),
    priceDelta: t.Optional(
      t.String({
        description: 'The price delta against the COGS. E.g. 2 means $2 more of the COGS.',
      }),
    ),
  },
  { description: 'A repricing rule that changes the sale price based on cost of goods sale.' },
)

export const RepricingRuleEffectiveTimeFixedTimePeriodSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description: 'The end time (exclusive) of the period. It can only be hour granularity.',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description: 'The start time (inclusive) of the period. It can only be hour granularity.',
      }),
    ),
  },
  { description: 'Definition of a fixed time period.' },
)

export const RepricingRuleEffectiveTimeSchema = t.Object({
  fixedTimePeriods: t.Optional(
    t.Array(RepricingRuleEffectiveTimeFixedTimePeriodSchema, {
      description:
        'A list of fixed time periods combined with OR. The maximum number of entries is limited to 5.',
    }),
  ),
})

export const RepricingRuleEligibleOfferMatcherStringMatcherSchema = t.Object(
  {
    strAttributes: t.Optional(
      t.Array(t.String(), {
        description:
          'String attributes, as long as such attribute of an offer is one of the string attribute values, the offer is considered as passing the matcher. The string matcher checks an offer for inclusivity in the string attributes, not equality. Only literal string matching is supported, no regex.',
      }),
    ),
  },
  { description: 'Matcher by string attributes.' },
)

export const RepricingRuleEligibleOfferMatcherSchema = t.Object(
  {
    brandMatcher: t.Optional(RepricingRuleEligibleOfferMatcherStringMatcherSchema),
    itemGroupIdMatcher: t.Optional(RepricingRuleEligibleOfferMatcherStringMatcherSchema),
    matcherOption: t.Optional(
      t.UnionEnum(
        [
          'MATCHER_OPTION_UNSPECIFIED',
          'MATCHER_OPTION_CUSTOM_FILTER',
          'MATCHER_OPTION_USE_FEED_ATTRIBUTE',
          'MATCHER_OPTION_ALL_PRODUCTS',
        ],
        {
          description:
            'Determines whether to use the custom matchers or the product feed attribute "repricing_rule_id" to specify offer-rule mapping.',
          default: undefined,
        },
      ),
    ),
    offerIdMatcher: t.Optional(RepricingRuleEligibleOfferMatcherStringMatcherSchema),
    skipWhenOnPromotion: t.Optional(
      t.Boolean({
        description: "When true, the rule won't be applied to offers with active promotions.",
      }),
    ),
  },
  {
    description:
      'Matcher that specifies eligible offers. When the USE_FEED_ATTRIBUTE option is selected, only the repricing_rule_id attribute on the product feed is used to specify offer-rule mapping. When the CUSTOM_FILTER option is selected, only the *_matcher fields are used to filter the offers for offer-rule mapping. If the CUSTOM_FILTER option is selected, an offer needs to satisfy each custom filter matcher to be eligible for a rule. Size limit: the sum of the number of entries in all the matchers should not exceed 20. For example, there can be 15 product ids and 5 brands, but not 10 product ids and 11 brands.',
  },
)

export const RepricingRuleRestrictionBoundarySchema = t.Object(
  {
    percentageDelta: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The percentage delta relative to the offer selling price. This field is signed. It must be negative in floor. When it is used in floor, it should be > -100. For example, if an offer is selling at $10 and this field is -30 in floor, the repricing rule only applies if the calculated new price is >= $7.',
      }),
    ),
    priceDelta: t.Optional(
      t.String({
        description:
          'The price micros relative to the offer selling price. This field is signed. It must be negative in floor. For example, if an offer is selling at $10 and this field is -$2 in floor, the repricing rule only applies if the calculated new price is >= $8.',
      }),
    ),
  },
  { description: 'Definition of a boundary.' },
)

export const RepricingRuleRestrictionSchema = t.Object(
  {
    floor: t.Optional(RepricingRuleRestrictionBoundarySchema),
    useAutoPricingMinPrice: t.Optional(
      t.Boolean({
        description:
          'If true, use the AUTO_PRICING_MIN_PRICE offer attribute as the lower bound of the rule. If use_auto_pricing_min_price is true, then only offers with `AUTO_PRICING_MIN_PRICE` existing on the offer will get Repricer treatment, even if a floor value is set on the rule. Also, if use_auto_pricing_min_price is true, the floor restriction will be ignored.',
      }),
    ),
  },
  {
    description:
      'Definition of a rule restriction. At least one of the following needs to be true: (1) use_auto_pricing_min_price is true (2) floor.price_delta exists (3) floor.percentage_delta exists If floor.price_delta and floor.percentage_delta are both set on a rule, the highest value will be chosen by the Repricer. In other words, for a product with a price of $50, if the `floor.percentage_delta` is "-10" and the floor.price_delta is "-12", the offer price will only be lowered $5 (10% lower than the original offer price).',
  },
)

export const RepricingRuleStatsBasedRuleSchema = t.Object(
  {
    percentageDelta: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The percent change against the price target. Valid from 0 to 100 inclusively.',
      }),
    ),
    priceDelta: t.Optional(
      t.String({
        description:
          'The price delta against the above price target. A positive value means the price should be adjusted to be above statistical measure, and a negative value means below. Currency code must not be included.',
      }),
    ),
  },
  { description: 'Definition of stats based rule.' },
)

export const RepricingRuleSchema = t.Object(
  {
    cogsBasedRule: t.Optional(RepricingRuleCostOfGoodsSaleRuleSchema),
    countryCode: t.Optional(
      t.String({
        description:
          'Required. Immutable. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) (e.g. "US").',
      }),
    ),
    effectiveTimePeriod: t.Optional(RepricingRuleEffectiveTimeSchema),
    eligibleOfferMatcher: t.Optional(RepricingRuleEligibleOfferMatcherSchema),
    languageCode: t.Optional(
      t.String({
        description:
          'Required. Immutable. The two-letter ISO 639-1 language code associated with the repricing rule.',
      }),
    ),
    merchantId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Immutable. Merchant that owns the repricing rule.',
        readOnly: true,
      }),
    ),
    paused: t.Optional(
      t.Boolean({
        description:
          'Represents whether a rule is paused. A paused rule will behave like a non-paused rule within CRUD operations, with the major difference that a paused rule will not be evaluated and will have no effect on offers.',
      }),
    ),
    restriction: t.Optional(RepricingRuleRestrictionSchema),
    ruleId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Immutable. The ID to uniquely identify each repricing rule.',
        readOnly: true,
      }),
    ),
    statsBasedRule: t.Optional(RepricingRuleStatsBasedRuleSchema),
    title: t.Optional(t.String({ description: 'The title for the rule.' })),
    type: t.Optional(
      t.UnionEnum(
        [
          'REPRICING_RULE_TYPE_UNSPECIFIED',
          'TYPE_STATS_BASED',
          'TYPE_COGS_BASED',
          'TYPE_SALES_VOLUME_BASED',
          'TYPE_COMPETITIVE_PRICE',
        ],
        { description: 'Required. Immutable. The type of the rule.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Represents a repricing rule. A repricing rule is used by shopping serving to adjust transactable offer prices if conditions are met.',
  },
)

export const ListRepricingRulesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    repricingRules: t.Optional(
      t.Array(RepricingRuleSchema, { description: 'The rules from the specified merchant.' }),
    ),
  },
  { description: 'Response message for the `ListRepricingRules` method.' },
)

export const ReturnPolicyOnlinePolicySchema = t.Object(
  {
    days: t.Optional(
      t.String({
        description:
          'The number of days items can be returned after delivery, where one day is defined to be 24 hours after the delivery timestamp. Required for `numberOfDaysAfterDelivery` returns.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        ['TYPE_UNSPECIFIED', 'NUMBER_OF_DAYS_AFTER_DELIVERY', 'NO_RETURNS', 'LIFETIME_RETURNS'],
        { description: 'Policy type.', default: undefined },
      ),
    ),
  },
  { description: 'The available policies.' },
)

export const ReturnPolicyOnlineRestockingFeeSchema = t.Object(
  {
    fixedFee: t.Optional(PriceAmountSchema),
    microPercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Percent of total price in micros. 15,000,000 means 15% of the total price would be charged.',
      }),
    ),
  },
  { description: 'The restocking fee. This can either be a fixed fee or a micro percent.' },
)

export const ReturnPolicyOnlineReturnShippingFeeSchema = t.Object(
  {
    fixedFee: t.Optional(PriceAmountSchema),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'FIXED', 'CUSTOMER_PAYING_ACTUAL_FEE'], {
        description: 'Type of return shipping fee.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'The return shipping fee. This can either be a fixed fee or a boolean to indicate that the customer pays the actual shipping cost.',
  },
)

export const ReturnPolicyOnlineReturnReasonCategoryInfoSchema = t.Object(
  {
    returnLabelSource: t.Optional(
      t.UnionEnum(
        [
          'RETURN_LABEL_SOURCE_UNSPECIFIED',
          'DOWNLOAD_AND_PRINT',
          'IN_THE_BOX',
          'CUSTOMER_RESPONSIBILITY',
        ],
        { description: 'The corresponding return label source.', default: undefined },
      ),
    ),
    returnReasonCategory: t.Optional(
      t.UnionEnum(['RETURN_REASON_CATEGORY_UNSPECIFIED', 'BUYER_REMORSE', 'ITEM_DEFECT'], {
        description: 'The return reason category.',
        default: undefined,
      }),
    ),
    returnShippingFee: t.Optional(ReturnPolicyOnlineReturnShippingFeeSchema),
  },
  { description: 'The return reason category info wrapper.' },
)

export const ReturnPolicyOnlineSchema = t.Object(
  {
    countries: t.Optional(
      t.Array(t.String(), {
        description:
          'The countries of sale where the return policy is applicable. The values must be a valid 2 letter ISO 3166 code, e.g. "US".',
      }),
    ),
    itemConditions: t.Optional(
      t.Array(t.UnionEnum(['ITEM_CONDITION_UNSPECIFIED', 'NEW', 'USED'], { default: undefined }), {
        description:
          'The item conditions that are accepted for returns. This is required to not be empty unless the type of return policy is noReturns.',
      }),
    ),
    label: t.Optional(
      t.String({
        description:
          "The unique user-defined label of the return policy. The same label cannot be used in different return policies for the same country. Policies with the label 'default' will apply to all products, unless a product specifies a return_policy_label attribute.",
      }),
    ),
    name: t.Optional(
      t.String({ description: 'The name of the policy as shown in Merchant Center.' }),
    ),
    policy: t.Optional(ReturnPolicyOnlinePolicySchema),
    restockingFee: t.Optional(ReturnPolicyOnlineRestockingFeeSchema),
    returnMethods: t.Optional(
      t.Array(
        t.UnionEnum(['RETURN_METHOD_UNSPECIFIED', 'BY_MAIL', 'IN_STORE', 'AT_A_KIOSK'], {
          default: undefined,
        }),
        {
          description:
            'The return methods of how customers can return an item. This value is required to not be empty unless the type of return policy is noReturns.',
        },
      ),
    ),
    returnPolicyId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Return policy ID generated by Google.',
        readOnly: true,
      }),
    ),
    returnPolicyUri: t.Optional(
      t.String({
        description:
          'The return policy uri. This can used by Google to do a sanity check for the policy.',
      }),
    ),
    returnReasonCategoryInfo: t.Optional(
      t.Array(ReturnPolicyOnlineReturnReasonCategoryInfoSchema, {
        description:
          'The return reason category information. This required to not be empty unless the type of return policy is noReturns.',
      }),
    ),
  },
  {
    description:
      'Return policy online object. This is currently used to represent return policies for ads and free listings programs.',
  },
)

export const ListReturnPolicyOnlineResponseSchema = t.Object(
  {
    returnPolicies: t.Optional(
      t.Array(ReturnPolicyOnlineSchema, { description: 'The retrieved return policies.' }),
    ),
  },
  { description: 'Response message for the `ListReturnPolicyOnline` method.' },
)

export const LocalInventorySchema = t.Object(
  {
    availability: t.Optional(
      t.String({
        description:
          'Availability of the product. For accepted attribute values, see the local product inventory feed specification.',
      }),
    ),
    customAttributes: t.Optional(
      t.Array(CustomAttributeSchema, {
        description:
          'A list of custom (merchant-provided) attributes. Can also be used to submit any attribute of the feed specification in its generic form, for example, `{ "name": "size type", "value": "regular" }`.',
      }),
    ),
    instoreProductLocation: t.Optional(t.String({ description: 'In-store product location.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#localInventory`"',
      }),
    ),
    pickupMethod: t.Optional(
      t.String({
        description:
          'Supported pickup method for this offer. Unless the value is "not supported", this field must be submitted together with `pickupSla`. For accepted attribute values, see the local product inventory feed specification.',
      }),
    ),
    pickupSla: t.Optional(
      t.String({
        description:
          'Expected date that an order will be ready for pickup relative to the order date. Must be submitted together with `pickupMethod`. For accepted attribute values, see the local product inventory feed specification.',
      }),
    ),
    price: t.Optional(PriceSchema),
    quantity: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'Quantity of the product. Must be nonnegative.',
      }),
    ),
    salePrice: t.Optional(PriceSchema),
    salePriceEffectiveDate: t.Optional(
      t.String({
        description:
          "A date range represented by a pair of ISO 8601 dates separated by a space, comma, or slash. Both dates may be specified as 'null' if undecided.",
      }),
    ),
    storeCode: t.Optional(
      t.String({ description: 'Required. Store code of this local inventory resource.' }),
    ),
  },
  {
    description:
      'Local inventory resource. For accepted attribute values, see the local product inventory feed specification.',
  },
)

export const LocalinventoryCustomBatchRequestEntrySchema = t.Object(
  {
    batchId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'An entry ID, unique within the batch request.',
      }),
    ),
    localInventory: t.Optional(LocalInventorySchema),
    merchantId: t.Optional(t.String({ description: 'The ID of the managing account.' })),
    method: t.Optional(
      t.String({
        description: 'Method of the batch request entry. Acceptable values are: - "`insert`" ',
      }),
    ),
    productId: t.Optional(
      t.String({ description: 'The ID of the product for which to update local inventory.' }),
    ),
  },
  { description: 'Batch entry encoding a single local inventory update request.' },
)

export const LocalinventoryCustomBatchRequestSchema = t.Object({
  entries: t.Optional(
    t.Array(LocalinventoryCustomBatchRequestEntrySchema, {
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export const LocalinventoryCustomBatchResponseEntrySchema = t.Object(
  {
    batchId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The ID of the request entry this entry responds to.',
      }),
    ),
    errors: t.Optional(ErrorsSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#localinventoryCustomBatchResponseEntry`"',
      }),
    ),
  },
  { description: 'Batch entry encoding a single local inventory update response.' },
)

export const LocalinventoryCustomBatchResponseSchema = t.Object({
  entries: t.Optional(
    t.Array(LocalinventoryCustomBatchResponseEntrySchema, {
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#localinventoryCustomBatchResponse`".',
    }),
  ),
})

export const LoyaltyPointsSchema = t.Object({
  name: t.Optional(
    t.String({
      description:
        'Name of loyalty points program. It is recommended to limit the name to 12 full-width characters or 24 Roman characters.',
    }),
  ),
  pointsValue: t.Optional(
    t.String({ description: "The retailer's loyalty points in absolute value." }),
  ),
  ratio: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The ratio of a point when converted to currency. Google assumes currency based on Merchant Center settings. If ratio is left out, it defaults to 1.0.',
    }),
  ),
})

export const MerchantRejectionReasonSchema = t.Object({
  description: t.Optional(t.String({ description: 'Description of the reason.' })),
  reasonCode: t.Optional(t.String({ description: 'Code of the rejection reason.' })),
})

export const RefundReasonSchema = t.Object({
  description: t.Optional(t.String({ description: 'Description of the reason.' })),
  reasonCode: t.Optional(
    t.String({
      description:
        'Code of the refund reason. Acceptable values are: - "`adjustment`" - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`customerSupportRequested`" - "`deliveredLateByCarrier`" - "`deliveredTooLate`" - "`expiredItem`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`feeAdjustment`" - "`invalidCoupon`" - "`lateShipmentCredit`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceAdjustment`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`promoReallocation`" - "`qualityNotAsExpected`" - "`returnRefundAbuse`" - "`shippingCostAdjustment`" - "`shippingPriceError`" - "`taxAdjustment`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    }),
  ),
})

export const OrderLineItemProductFeeSchema = t.Object({
  amount: t.Optional(PriceSchema),
  name: t.Optional(t.String({ description: 'Name of the fee.' })),
})

export const OrderLineItemProductVariantAttributeSchema = t.Object({
  dimension: t.Optional(t.String({ description: 'The dimension of the variant.' })),
  value: t.Optional(t.String({ description: 'The value for the dimension.' })),
})

export const OrderLineItemProductSchema = t.Object({
  brand: t.Optional(t.String({ description: 'Brand of the item.' })),
  condition: t.Optional(
    t.String({
      description:
        'Condition or state of the item. Acceptable values are: - "`new`" - "`refurbished`" - "`used`" ',
    }),
  ),
  contentLanguage: t.Optional(
    t.String({ description: 'The two-letter ISO 639-1 language code for the item.' }),
  ),
  fees: t.Optional(
    t.Array(OrderLineItemProductFeeSchema, {
      description: 'Associated fees at order creation time.',
    }),
  ),
  gtin: t.Optional(t.String({ description: 'Global Trade Item Number (GTIN) of the item.' })),
  id: t.Optional(t.String({ description: 'The REST ID of the product.' })),
  imageLink: t.Optional(t.String({ description: 'URL of an image of the item.' })),
  itemGroupId: t.Optional(
    t.String({ description: 'Shared identifier for all variants of the same product.' }),
  ),
  mpn: t.Optional(t.String({ description: 'Manufacturer Part Number (MPN) of the item.' })),
  offerId: t.Optional(t.String({ description: 'An identifier of the item.' })),
  price: t.Optional(PriceSchema),
  shownImage: t.Optional(
    t.String({ description: 'URL to the cached image shown to the user when order was placed.' }),
  ),
  targetCountry: t.Optional(
    t.String({ description: 'The CLDR territory code of the target country of the product.' }),
  ),
  title: t.Optional(t.String({ description: 'The title of the product.' })),
  variantAttributes: t.Optional(
    t.Array(OrderLineItemProductVariantAttributeSchema, {
      description:
        'Variant attributes for the item. These are dimensions of the product, such as color, gender, material, pattern, and size. You can find a comprehensive list of variant attributes here.',
    }),
  ),
})

export const MonetaryAmountSchema = t.Object({
  priceAmount: t.Optional(PriceSchema),
  taxAmount: t.Optional(PriceSchema),
})

export const MerchantOrderReturnItemSchema = t.Object({
  customerReturnReason: t.Optional(CustomerReturnReasonSchema),
  itemId: t.Optional(
    t.String({
      description:
        'Product level item ID. If the returned items are of the same product, they will have the same ID.',
    }),
  ),
  merchantRejectionReason: t.Optional(MerchantRejectionReasonSchema),
  merchantReturnReason: t.Optional(RefundReasonSchema),
  product: t.Optional(OrderLineItemProductSchema),
  refundableAmount: t.Optional(MonetaryAmountSchema),
  returnItemId: t.Optional(
    t.String({
      description:
        'Unit level ID for the return item. Different units of the same product will have different IDs.',
    }),
  ),
  returnShipmentIds: t.Optional(
    t.Array(t.String(), {
      description: 'IDs of the return shipments that this return item belongs to.',
    }),
  ),
  shipmentGroupId: t.Optional(
    t.String({
      description:
        'ID of the original shipment group. Provided for shipments with invoice support.',
    }),
  ),
  shipmentUnitId: t.Optional(
    t.String({
      description:
        'ID of the shipment unit assigned by the merchant. Provided for shipments with invoice support.',
    }),
  ),
  state: t.Optional(
    t.String({
      description:
        'State of the item. Acceptable values are: - "`canceled`" - "`new`" - "`received`" - "`refunded`" - "`rejected`" ',
    }),
  ),
})

export const ReturnPricingInfoSchema = t.Object({
  chargeReturnShippingFee: t.Optional(
    t.Boolean({
      description:
        "Default option for whether merchant should charge the customer for return shipping costs, based on customer selected return reason and merchant's return policy for the items being returned.",
    }),
  ),
  maxReturnShippingFee: t.Optional(MonetaryAmountSchema),
  refundableItemsTotalAmount: t.Optional(MonetaryAmountSchema),
  refundableShippingAmount: t.Optional(MonetaryAmountSchema),
  totalRefundedAmount: t.Optional(MonetaryAmountSchema),
})

export const ShipmentTrackingInfoSchema = t.Object({
  carrier: t.Optional(
    t.String({
      description:
        'The shipping carrier that handles the package. Acceptable values are: - "`boxtal`" - "`bpost`" - "`chronopost`" - "`colisPrive`" - "`colissimo`" - "`cxt`" - "`deliv`" - "`dhl`" - "`dpd`" - "`dynamex`" - "`eCourier`" - "`easypost`" - "`efw`" - "`fedex`" - "`fedexSmartpost`" - "`geodis`" - "`gls`" - "`googleCourier`" - "`gsx`" - "`jdLogistics`" - "`laPoste`" - "`lasership`" - "`manual`" - "`mpx`" - "`onTrac`" - "`other`" - "`tnt`" - "`uds`" - "`ups`" - "`usps`" ',
    }),
  ),
  trackingNumber: t.Optional(t.String({ description: 'The tracking number for the package.' })),
})

export const ReturnShipmentSchema = t.Object({
  creationDate: t.Optional(
    t.String({ description: 'The date of creation of the shipment, in ISO 8601 format.' }),
  ),
  deliveryDate: t.Optional(
    t.String({ description: 'The date of delivery of the shipment, in ISO 8601 format.' }),
  ),
  returnMethodType: t.Optional(
    t.String({
      description:
        'Type of the return method. Acceptable values are: - "`byMail`" - "`contactCustomerSupport`" - "`returnless`" - "`inStore`" ',
    }),
  ),
  shipmentId: t.Optional(t.String({ description: 'Shipment ID generated by Google.' })),
  shipmentTrackingInfos: t.Optional(
    t.Array(ShipmentTrackingInfoSchema, {
      description:
        'Tracking information of the shipment. One return shipment might be handled by several shipping carriers sequentially.',
    }),
  ),
  shippingDate: t.Optional(
    t.String({ description: 'The date of shipping of the shipment, in ISO 8601 format.' }),
  ),
  state: t.Optional(
    t.String({
      description:
        'State of the shipment. Acceptable values are: - "`completed`" - "`new`" - "`shipped`" - "`undeliverable`" - "`pending`" ',
    }),
  ),
})

export const MerchantOrderReturnSchema = t.Object(
  {
    creationDate: t.Optional(
      t.String({ description: 'The date of creation of the return, in ISO 8601 format.' }),
    ),
    merchantOrderId: t.Optional(t.String({ description: 'Merchant defined order ID.' })),
    orderId: t.Optional(t.String({ description: 'Google order ID.' })),
    orderReturnId: t.Optional(t.String({ description: 'Order return ID generated by Google.' })),
    returnItems: t.Optional(
      t.Array(MerchantOrderReturnItemSchema, { description: 'Items of the return.' }),
    ),
    returnPricingInfo: t.Optional(ReturnPricingInfoSchema),
    returnShipments: t.Optional(
      t.Array(ReturnShipmentSchema, { description: 'Shipments of the return.' }),
    ),
  },
  {
    description:
      'Order return. Production access (all methods) requires the order manager role. Sandbox access does not.',
  },
)

export const MetricsSchema = t.Object(
  {
    aos: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Average order size - the average number of items in an order. **This metric cannot be segmented by product dimensions and customer_country_code.**',
      }),
    ),
    aovMicros: t.Optional(
      t.Number({
        format: 'double',
        description:
          "Average order value in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) - the average value (total price of items) of all placed orders. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by product dimensions and customer_country_code.**",
      }),
    ),
    clicks: t.Optional(t.String({ description: 'Number of clicks.' })),
    conversionRate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Number of conversions divided by the number of clicks, reported on the impression date. The metric is currently available only for the FREE_PRODUCT_LISTING program.',
      }),
    ),
    conversionValueMicros: t.Optional(
      t.String({
        description:
          "Value of conversions in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) attributed to the product, reported on the conversion date. The metric is currently available only for the FREE_PRODUCT_LISTING program. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response.",
      }),
    ),
    conversions: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Number of conversions attributed to the product, reported on the conversion date. Depending on the attribution model, a conversion might be distributed across multiple clicks, where each click gets its own credit assigned. This metric is a sum of all such credits. The metric is currently available only for the FREE_PRODUCT_LISTING program.',
      }),
    ),
    ctr: t.Optional(
      t.Number({
        format: 'double',
        description:
          "Click-through rate - the number of clicks merchant's products receive (clicks) divided by the number of times the products are shown (impressions).",
      }),
    ),
    daysToShip: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Average number of days between an order being placed and the order being fully shipped, reported on the last shipment date. **This metric cannot be segmented by product dimensions and customer_country_code.**',
      }),
    ),
    impressions: t.Optional(
      t.String({ description: "Number of times merchant's products are shown." }),
    ),
    itemDaysToShip: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Average number of days between an item being ordered and the item being **This metric cannot be segmented by customer_country_code.**',
      }),
    ),
    itemFillRate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Percentage of shipped items in relation to all finalized items (shipped or rejected by the merchant; unshipped items are not taken into account), reported on the order date. Item fill rate is lowered by merchant rejections. **This metric cannot be segmented by customer_country_code.**',
      }),
    ),
    orderedItemSalesMicros: t.Optional(
      t.String({
        description:
          "Total price of ordered items in micros (1 millionth of a standard unit, 1 USD = 1000000 micros). Excludes shipping, taxes (US only), and customer cancellations that happened within 30 minutes of placing the order. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
      }),
    ),
    orderedItems: t.Optional(
      t.String({
        description:
          'Number of ordered items. Excludes customer cancellations that happened within 30 minutes of placing the order. **This metric cannot be segmented by customer_country_code.**',
      }),
    ),
    orders: t.Optional(
      t.String({
        description:
          'Number of placed orders. Excludes customer cancellations that happened within 30 minutes of placing the order. **This metric cannot be segmented by product dimensions and customer_country_code.**',
      }),
    ),
    rejectedItems: t.Optional(
      t.String({
        description:
          'Number of ordered items canceled by the merchant, reported on the order date. **This metric cannot be segmented by customer_country_code.**',
      }),
    ),
    returnRate: t.Optional(
      t.Number({
        format: 'double',
        description:
          "Total price of returned items divided by the total price of shipped items, reported on the order date. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
      }),
    ),
    returnedItems: t.Optional(
      t.String({
        description:
          'Number of ordered items sent back for return, reported on the date when the merchant accepted the return. **This metric cannot be segmented by customer_country_code.**',
      }),
    ),
    returnsMicros: t.Optional(
      t.String({
        description:
          "Total price of ordered items sent back for return in micros (1 millionth of a standard unit, 1 USD = 1000000 micros), reported on the date when the merchant accepted the return. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
      }),
    ),
    shippedItemSalesMicros: t.Optional(
      t.String({
        description:
          "Total price of shipped items in micros (1 millionth of a standard unit, 1 USD = 1000000 micros), reported on the order date. Excludes shipping and taxes (US only). The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
      }),
    ),
    shippedItems: t.Optional(
      t.String({
        description:
          'Number of shipped items, reported on the shipment date. **This metric cannot be segmented by customer_country_code.**',
      }),
    ),
    shippedOrders: t.Optional(
      t.String({
        description:
          'Number of fully shipped orders, reported on the last shipment date. **This metric cannot be segmented by product dimensions and customer_country_code.**',
      }),
    ),
    unshippedItems: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Number of ordered items not shipped up until the end of the queried day. If a multi-day period is specified in the search query, the returned value is the average number of unshipped items over the days in the queried period. **This metric cannot be segmented by customer_country_code.**',
      }),
    ),
    unshippedOrders: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Number of orders not shipped or partially shipped up until the end of the queried day. If a multi-day period is specified in the search query, the returned value is the average number of unshipped orders over the days in the queried period. **This metric cannot be segmented by product dimensions and customer_country_code.**',
      }),
    ),
  },
  {
    description:
      "Performance metrics. Values are only set for metrics requested explicitly in the request's search query.",
  },
)

export const MinimumOrderValueTableStoreCodeSetWithMovSchema = t.Object(
  {
    storeCodes: t.Optional(
      t.Array(t.String(), {
        description: 'A list of unique store codes or empty for the catch all.',
      }),
    ),
    value: t.Optional(PriceSchema),
  },
  {
    description:
      "A list of store code sets sharing the same minimum order value. At least two sets are required and the last one must be empty, which signifies 'MOV for all other stores'. Each store code can only appear once across all the sets. All prices within a service must have the same currency.",
  },
)

export const MinimumOrderValueTableSchema = t.Object({
  storeCodeSetWithMovs: t.Optional(t.Array(MinimumOrderValueTableStoreCodeSetWithMovSchema)),
})

export const OnboardBuyOnGoogleProgramRequestSchema = t.Object(
  { customerServiceEmail: t.Optional(t.String({ description: 'The customer service email.' })) },
  { description: 'Request message for the OnboardProgram method.' },
)

export const OrderOrderAnnotationSchema = t.Object({
  key: t.Optional(
    t.String({
      description: 'Key for additional google provided (as key-value pairs) annotation.',
    }),
  ),
  value: t.Optional(
    t.String({
      description: 'Value for additional google provided (as key-value pairs) annotation.',
    }),
  ),
})

export const OrderAddressSchema = t.Object({
  country: t.Optional(t.String({ description: 'CLDR country code (for example, "US").' })),
  fullAddress: t.Optional(
    t.Array(t.String(), {
      description:
        'Strings representing the lines of the printed label for mailing the order, for example: John Smith 1600 Amphitheatre Parkway Mountain View, CA, 94043 United States ',
    }),
  ),
  isPostOfficeBox: t.Optional(
    t.Boolean({ description: 'Whether the address is a post office box.' }),
  ),
  locality: t.Optional(
    t.String({
      description:
        'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
    }),
  ),
  postalCode: t.Optional(t.String({ description: 'Postal Code or ZIP (for example, "94043").' })),
  recipientName: t.Optional(t.String({ description: 'Name of the recipient.' })),
  region: t.Optional(
    t.String({
      description:
        'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
    }),
  ),
  streetAddress: t.Optional(
    t.Array(t.String(), {
      description: 'Street-level part of the address. Use `\\n` to add a second line.',
    }),
  ),
})

export const OrderCustomerLoyaltyInfoSchema = t.Object({
  loyaltyNumber: t.Optional(t.String({ description: 'The loyalty card/membership number.' })),
  name: t.Optional(
    t.String({ description: 'Name of card/membership holder, this field will be populated when' }),
  ),
})

export const OrderCustomerMarketingRightsInfoSchema = t.Object({
  explicitMarketingPreference: t.Optional(
    t.String({
      description:
        'Last known customer selection regarding marketing preferences. In certain cases this selection might not be known, so this field would be empty. If a customer selected `granted` in their most recent order, they can be subscribed to marketing emails. Customers who have chosen `denied` must not be subscribed, or must be unsubscribed if already opted-in. Acceptable values are: - "`denied`" - "`granted`" ',
    }),
  ),
  lastUpdatedTimestamp: t.Optional(
    t.String({
      description:
        "Timestamp when last time marketing preference was updated. Could be empty, if user wasn't offered a selection yet.",
    }),
  ),
  marketingEmailAddress: t.Optional(
    t.String({
      description:
        "Email address that can be used for marketing purposes. The field may be empty even if `explicitMarketingPreference` is 'granted'. This happens when retrieving an old order from the customer who deleted their account.",
    }),
  ),
})

export const OrderCustomerSchema = t.Object({
  fullName: t.Optional(t.String({ description: 'Full name of the customer.' })),
  invoiceReceivingEmail: t.Optional(
    t.String({
      description:
        'Email address for the merchant to send value-added tax or invoice documentation of the order. Only the last document sent is made available to the customer. For more information, see About automated VAT invoicing for Buy on Google.',
    }),
  ),
  loyaltyInfo: t.Optional(OrderCustomerLoyaltyInfoSchema),
  marketingRightsInfo: t.Optional(OrderCustomerMarketingRightsInfoSchema),
})

export const OrderDeliveryDetailsSchema = t.Object({
  address: t.Optional(OrderAddressSchema),
  phoneNumber: t.Optional(
    t.String({ description: 'The phone number of the person receiving the delivery.' }),
  ),
})

export const OrderLineItemAdjustmentSchema = t.Object({
  priceAdjustment: t.Optional(PriceSchema),
  taxAdjustment: t.Optional(PriceSchema),
  type: t.Optional(
    t.String({ description: 'Type of this adjustment. Acceptable values are: - "`promotion`" ' }),
  ),
})

export const OrderMerchantProvidedAnnotationSchema = t.Object({
  key: t.Optional(
    t.String({
      description:
        'Key for additional merchant provided (as key-value pairs) annotation about the line item.',
    }),
  ),
  value: t.Optional(
    t.String({
      description:
        'Value for additional merchant provided (as key-value pairs) annotation about the line item.',
    }),
  ),
})

export const OrderCancellationSchema = t.Object({
  actor: t.Optional(
    t.String({
      description:
        'The actor that created the cancellation. Acceptable values are: - "`customer`" - "`googleBot`" - "`googleCustomerService`" - "`googlePayments`" - "`googleSabre`" - "`merchant`" ',
    }),
  ),
  creationDate: t.Optional(
    t.String({
      description: 'Date on which the cancellation has been created, in ISO 8601 format.',
    }),
  ),
  quantity: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The quantity that was canceled.',
    }),
  ),
  reason: t.Optional(
    t.String({
      description:
        'The reason for the cancellation. Orders that are canceled with a noInventory reason will lead to the removal of the product from Buy on Google until you make an update to that product. This won\'t affect your Shopping ads. Acceptable values are: - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`customerCanceled`" - "`customerInitiatedCancel`" - "`customerSupportRequested`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceError`" - "`returnRefundAbuse`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
    }),
  ),
  reasonText: t.Optional(t.String({ description: 'The explanation of the reason.' })),
})

export const OrderLineItemReturnInfoSchema = t.Object({
  daysToReturn: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Required. How many days later the item can be returned.',
    }),
  ),
  isReturnable: t.Optional(t.Boolean({ description: 'Required. Whether the item is returnable.' })),
  policyUrl: t.Optional(t.String({ description: 'Required. URL of the item return policy.' })),
})

export const OrderReturnSchema = t.Object({
  actor: t.Optional(
    t.String({
      description:
        'The actor that created the refund. Acceptable values are: - "`customer`" - "`googleBot`" - "`googleCustomerService`" - "`googlePayments`" - "`googleSabre`" - "`merchant`" ',
    }),
  ),
  creationDate: t.Optional(
    t.String({ description: 'Date on which the item has been created, in ISO 8601 format.' }),
  ),
  quantity: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Quantity that is returned.',
    }),
  ),
  reason: t.Optional(
    t.String({
      description:
        'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    }),
  ),
  reasonText: t.Optional(t.String({ description: 'The explanation of the reason.' })),
})

export const OrderLineItemShippingDetailsMethodSchema = t.Object({
  carrier: t.Optional(
    t.String({
      description:
        'The carrier for the shipping. Optional. See `shipments[].carrier` for a list of acceptable values.',
    }),
  ),
  maxDaysInTransit: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Required. Maximum transit time.',
    }),
  ),
  methodName: t.Optional(t.String({ description: 'Required. The name of the shipping method.' })),
  minDaysInTransit: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Required. Minimum transit time.',
    }),
  ),
})

export const OrderLineItemShippingDetailsSchema = t.Object({
  deliverByDate: t.Optional(
    t.String({ description: 'Required. The delivery by date, in ISO 8601 format.' }),
  ),
  method: t.Optional(OrderLineItemShippingDetailsMethodSchema),
  pickupPromiseInMinutes: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The promised time in minutes in which the order will be ready for pickup. This only applies to buy-online-pickup-in-store same-day order.',
    }),
  ),
  shipByDate: t.Optional(
    t.String({ description: 'Required. The ship by date, in ISO 8601 format.' }),
  ),
  type: t.Optional(
    t.String({
      description:
        'Type of shipment. Indicates whether `deliveryDetails` or `pickupDetails` is applicable for this shipment. Acceptable values are: - "`delivery`" - "`pickup`" ',
    }),
  ),
})

export const OrderLineItemSchema = t.Object({
  adjustments: t.Optional(
    t.Array(OrderLineItemAdjustmentSchema, {
      description: 'Price and tax adjustments applied on the line item.',
    }),
  ),
  annotations: t.Optional(
    t.Array(OrderMerchantProvidedAnnotationSchema, {
      description: 'Annotations that are attached to the line item.',
    }),
  ),
  cancellations: t.Optional(
    t.Array(OrderCancellationSchema, { description: 'Cancellations of the line item.' }),
  ),
  id: t.Optional(t.String({ description: 'The ID of the line item.' })),
  price: t.Optional(PriceSchema),
  product: t.Optional(OrderLineItemProductSchema),
  quantityCanceled: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Number of items canceled.',
    }),
  ),
  quantityDelivered: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Number of items delivered.',
    }),
  ),
  quantityOrdered: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Number of items ordered.',
    }),
  ),
  quantityPending: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Number of items pending.',
    }),
  ),
  quantityReadyForPickup: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Number of items ready for pickup.',
    }),
  ),
  quantityReturned: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Number of items returned.',
    }),
  ),
  quantityShipped: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Number of items shipped.',
    }),
  ),
  quantityUndeliverable: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Number of items undeliverable.',
    }),
  ),
  returnInfo: t.Optional(OrderLineItemReturnInfoSchema),
  returns: t.Optional(t.Array(OrderReturnSchema, { description: 'Returns of the line item.' })),
  shippingDetails: t.Optional(OrderLineItemShippingDetailsSchema),
  tax: t.Optional(PriceSchema),
})

export const OrderPickupDetailsCollectorSchema = t.Object({
  name: t.Optional(t.String({ description: 'Name of the person picking up the shipment.' })),
  phoneNumber: t.Optional(
    t.String({ description: 'Phone number of the person picking up the shipment.' }),
  ),
})

export const OrderPickupDetailsSchema = t.Object({
  address: t.Optional(OrderAddressSchema),
  collectors: t.Optional(
    t.Array(OrderPickupDetailsCollectorSchema, {
      description: 'Collectors authorized to pick up shipment from the pickup location.',
    }),
  ),
  locationId: t.Optional(t.String({ description: 'ID of the pickup location.' })),
  pickupType: t.Optional(
    t.String({
      description:
        'The pickup type of this order. Acceptable values are: - "`merchantStore`" - "`merchantStoreCurbside`" - "`merchantStoreLocker`" - "`thirdPartyPickupPoint`" - "`thirdPartyLocker`" ',
    }),
  ),
})

export const OrderPromotionItemSchema = t.Object({
  lineItemId: t.Optional(
    t.String({
      description: 'The line item ID of a product. Do not provide for `orders.createtestorder`.',
    }),
  ),
  offerId: t.Optional(
    t.String({
      description: 'Required. Offer ID of a product. Only for `orders.createtestorder`.',
    }),
  ),
  productId: t.Optional(t.String({ description: '`orders.createtestorder`.' })),
  quantity: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The quantity of the associated product. Do not provide for `orders.createtestorder`.',
    }),
  ),
})

export const OrderPromotionSchema = t.Object({
  applicableItems: t.Optional(
    t.Array(OrderPromotionItemSchema, {
      description:
        'Items that this promotion may be applied to. If empty, there are no restrictions on applicable items and quantity. This field will also be empty for shipping promotions because shipping is not tied to any specific item.',
    }),
  ),
  appliedItems: t.Optional(
    t.Array(OrderPromotionItemSchema, {
      description:
        'Items that this promotion have been applied to. Do not provide for `orders.createtestorder`. This field will be empty for shipping promotions because shipping is not tied to any specific item.',
    }),
  ),
  endTime: t.Optional(
    t.String({
      description:
        'Promotion end time in ISO 8601 format. Date, time, and offset required, for example, "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z".',
    }),
  ),
  funder: t.Optional(
    t.String({
      description:
        'Required. The party funding the promotion. Only `merchant` is supported for `orders.createtestorder`. Acceptable values are: - "`google`" - "`merchant`" ',
    }),
  ),
  merchantPromotionId: t.Optional(
    t.String({
      description:
        "Required. This field is used to identify promotions within merchants' own systems.",
    }),
  ),
  priceValue: t.Optional(PriceSchema),
  shortTitle: t.Optional(
    t.String({
      description:
        'A short title of the promotion to be shown on the checkout page. Do not provide for `orders.createtestorder`.',
    }),
  ),
  startTime: t.Optional(
    t.String({
      description:
        'Promotion start time in ISO 8601 format. Date, time, and offset required, for example, "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z".',
    }),
  ),
  subtype: t.Optional(
    t.String({
      description:
        'Required. The category of the promotion. Only `moneyOff` is supported for `orders.createtestorder`. Acceptable values are: - "`buyMGetMoneyOff`" - "`buyMGetNMoneyOff`" - "`buyMGetNPercentOff`" - "`buyMGetPercentOff`" - "`freeGift`" - "`freeGiftWithItemId`" - "`freeGiftWithValue`" - "`freeShippingOvernight`" - "`freeShippingStandard`" - "`freeShippingTwoDay`" - "`moneyOff`" - "`percentOff`" - "`rewardPoints`" - "`salePrice`" ',
    }),
  ),
  taxValue: t.Optional(PriceSchema),
  title: t.Optional(t.String({ description: 'Required. The title of the promotion.' })),
  type: t.Optional(
    t.String({
      description:
        'Required. The scope of the promotion. Only `product` is supported for `orders.createtestorder`. Acceptable values are: - "`product`" - "`shipping`" ',
    }),
  ),
})

export const OrderRefundSchema = t.Object({
  actor: t.Optional(
    t.String({
      description:
        'The actor that created the refund. Acceptable values are: - "`customer`" - "`googleBot`" - "`googleCustomerService`" - "`googlePayments`" - "`googleSabre`" - "`merchant`" ',
    }),
  ),
  amount: t.Optional(PriceSchema),
  creationDate: t.Optional(
    t.String({ description: 'Date on which the item has been created, in ISO 8601 format.' }),
  ),
  reason: t.Optional(
    t.String({
      description:
        'The reason for the refund. Acceptable values are: - "`adjustment`" - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`customerSupportRequested`" - "`deliveredLateByCarrier`" - "`deliveredTooLate`" - "`expiredItem`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`feeAdjustment`" - "`invalidCoupon`" - "`lateShipmentCredit`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceAdjustment`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`promoReallocation`" - "`qualityNotAsExpected`" - "`returnRefundAbuse`" - "`shippingCostAdjustment`" - "`shippingPriceError`" - "`taxAdjustment`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    }),
  ),
  reasonText: t.Optional(t.String({ description: 'The explanation of the reason.' })),
})

export const OrderShipmentLineItemShipmentSchema = t.Object({
  lineItemId: t.Optional(
    t.String({
      description:
        'The ID of the line item that is shipped. This value is assigned by Google when an order is created. Either lineItemId or productId is required.',
    }),
  ),
  productId: t.Optional(
    t.String({
      description:
        'The ID of the product to ship. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    }),
  ),
  quantity: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The quantity that is shipped.',
    }),
  ),
})

export const OrderShipmentScheduledDeliveryDetailsSchema = t.Object({
  carrierPhoneNumber: t.Optional(
    t.String({
      description:
        'The phone number of the carrier fulfilling the delivery. The phone number is formatted as the international notation in ITU-T Recommendation E.123 (for example, "+41 44 668 1800").',
    }),
  ),
  scheduledDate: t.Optional(
    t.String({ description: 'The date a shipment is scheduled for delivery, in ISO 8601 format.' }),
  ),
})

export const OrderShipmentSchema = t.Object({
  carrier: t.Optional(
    t.String({
      description:
        'The carrier handling the shipment. For supported carriers, Google includes the carrier name and tracking URL in emails to customers. For select supported carriers, Google also automatically updates the shipment status based on the provided shipment ID. *Note:* You can also use unsupported carriers, but emails to customers won\'t include the carrier name or tracking URL, and there will be no automatic order status updates. Supported carriers for "US" are: - "`ups`" (United Parcel Service) *automatic status updates* - "`usps`" (United States Postal Service) *automatic status updates* - "`fedex`" (FedEx) *automatic status updates * - "`dhl`" (DHL eCommerce) *automatic status updates* (US only) - "`ontrac`" (OnTrac) *automatic status updates * - "`dhl express`" (DHL Express) - "`deliv`" (Deliv) - "`dynamex`" (TForce) - "`lasership`" (LaserShip) - "`mpx`" (Military Parcel Xpress) - "`uds`" (United Delivery Service) - "`efw`" (Estes Forwarding Worldwide) - "`jd logistics`" (JD Logistics) - "`yunexpress`" (YunExpress) - "`china post`" (China Post) - "`china ems`" (China Post Express Mail Service) - "`singapore post`" (Singapore Post) - "`pos malaysia`" (Pos Malaysia) - "`postnl`" (PostNL) - "`ptt`" (PTT Turkish Post) - "`eub`" (ePacket) - "`chukou1`" (Chukou1 Logistics) - "`bestex`" (Best Express) - "`canada post`" (Canada Post) - "`purolator`" (Purolator) - "`canpar`" (Canpar) - "`india post`" (India Post) - "`blue dart`" (Blue Dart) - "`delhivery`" (Delhivery) - "`dtdc`" (DTDC) - "`tpc india`" (TPC India) - "`lso`" (Lone Star Overnight) - "`tww`" (Team Worldwide) - "`deliver-it`" (Deliver-IT) - "`cdl last mile`" (CDL Last Mile) Supported carriers for FR are: - "`la poste`" (La Poste) *automatic status updates * - "`colissimo`" (Colissimo by La Poste) *automatic status updates* - "`ups`" (United Parcel Service) *automatic status updates * - "`chronopost`" (Chronopost by La Poste) - "`gls`" (General Logistics Systems France) - "`dpd`" (DPD Group by GeoPost) - "`bpost`" (Belgian Post Group) - "`colis prive`" (Colis Privé) - "`boxtal`" (Boxtal) - "`geodis`" (GEODIS) - "`tnt`" (TNT) - "`db schenker`" (DB Schenker) - "`aramex`" (Aramex) ',
    }),
  ),
  creationDate: t.Optional(
    t.String({ description: 'Date on which the shipment has been created, in ISO 8601 format.' }),
  ),
  deliveryDate: t.Optional(
    t.String({
      description:
        'Date on which the shipment has been delivered, in ISO 8601 format. Present only if `status` is `delivered`',
    }),
  ),
  id: t.Optional(t.String({ description: 'The ID of the shipment.' })),
  lineItems: t.Optional(
    t.Array(OrderShipmentLineItemShipmentSchema, {
      description: 'The line items that are shipped.',
    }),
  ),
  scheduledDeliveryDetails: t.Optional(OrderShipmentScheduledDeliveryDetailsSchema),
  shipmentGroupId: t.Optional(
    t.String({
      description: 'The shipment group ID of the shipment. This is set in shiplineitems request.',
    }),
  ),
  status: t.Optional(
    t.String({
      description:
        'The status of the shipment. Acceptable values are: - "`delivered`" - "`readyForPickup`" - "`shipped`" - "`undeliverable`" ',
    }),
  ),
  trackingId: t.Optional(t.String({ description: 'The tracking ID for the shipment.' })),
})

export const OrderSchema = t.Object(
  {
    acknowledged: t.Optional(t.Boolean({ description: 'Whether the order was acknowledged.' })),
    annotations: t.Optional(
      t.Array(OrderOrderAnnotationSchema, {
        description: 'List of key-value pairs that are attached to a given order.',
      }),
    ),
    billingAddress: t.Optional(OrderAddressSchema),
    customer: t.Optional(OrderCustomerSchema),
    deliveryDetails: t.Optional(OrderDeliveryDetailsSchema),
    id: t.Optional(t.String({ description: 'The REST ID of the order. Globally unique.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#order`"',
      }),
    ),
    lineItems: t.Optional(
      t.Array(OrderLineItemSchema, { description: 'Line items that are ordered.' }),
    ),
    merchantId: t.Optional(t.String()),
    merchantOrderId: t.Optional(t.String({ description: 'Merchant-provided ID of the order.' })),
    netPriceAmount: t.Optional(PriceSchema),
    netTaxAmount: t.Optional(PriceSchema),
    paymentStatus: t.Optional(
      t.String({
        description:
          'The status of the payment. Acceptable values are: - "`paymentCaptured`" - "`paymentRejected`" - "`paymentSecured`" - "`pendingAuthorization`" ',
      }),
    ),
    pickupDetails: t.Optional(OrderPickupDetailsSchema),
    placedDate: t.Optional(
      t.String({ description: 'The date when the order was placed, in ISO 8601 format.' }),
    ),
    promotions: t.Optional(
      t.Array(OrderPromotionSchema, {
        description:
          'Promotions associated with the order. To determine which promotions apply to which products, check the `Promotions[].appliedItems[].lineItemId` field against the `LineItems[].id` field for each promotion. If a promotion is applied to more than 1 offerId, divide the discount value by the number of affected offers to determine how much discount to apply to each offerId. Examples: 1. To calculate price paid by the customer for a single line item including the discount: For each promotion, subtract the `LineItems[].adjustments[].priceAdjustment.value` amount from the `LineItems[].Price.value`. 2. To calculate price paid by the customer for a single line item including the discount in case of multiple quantity: For each promotion, divide the `LineItems[].adjustments[].priceAdjustment.value` by the quantity of products then subtract the resulting value from the `LineItems[].Product.Price.value` for each quantity item. Only 1 promotion can be applied to an offerId in a given order. To refund an item which had a promotion applied to it, make sure to refund the amount after first subtracting the promotion discount from the item price. More details about the program are here.',
      }),
    ),
    refunds: t.Optional(t.Array(OrderRefundSchema, { description: 'Refunds for the order.' })),
    shipments: t.Optional(t.Array(OrderShipmentSchema, { description: 'Shipments of the order.' })),
    shippingCost: t.Optional(PriceSchema),
    shippingCostTax: t.Optional(PriceSchema),
    status: t.Optional(
      t.String({
        description:
          'The status of the order. Acceptable values are: - "`canceled`" - "`delivered`" - "`inProgress`" - "`partiallyDelivered`" - "`partiallyReturned`" - "`partiallyShipped`" - "`pendingShipment`" - "`returned`" - "`shipped`" ',
      }),
    ),
    taxCollector: t.Optional(
      t.String({
        description:
          'The party responsible for collecting and remitting taxes. Acceptable values are: - "`marketplaceFacilitator`" - "`merchant`" ',
      }),
    ),
  },
  {
    description:
      'Order. Production access (all methods) requires the order manager role. Sandbox access does not.',
  },
)

export const OrderReportDisbursementSchema = t.Object(
  {
    disbursementAmount: t.Optional(PriceSchema),
    disbursementCreationDate: t.Optional(
      t.String({ description: 'The disbursement date, in ISO 8601 format.' }),
    ),
    disbursementDate: t.Optional(
      t.String({ description: 'The date the disbursement was initiated, in ISO 8601 format.' }),
    ),
    disbursementId: t.Optional(t.String({ description: 'The ID of the disbursement.' })),
    merchantId: t.Optional(t.String({ description: 'The ID of the managing account.' })),
  },
  { description: 'Order disbursement. All methods require the payment analyst role.' },
)

export const ProductAmountSchema = t.Object({
  priceAmount: t.Optional(PriceSchema),
  remittedTaxAmount: t.Optional(PriceSchema),
  taxAmount: t.Optional(PriceSchema),
})

export const OrderReportTransactionSchema = t.Object({
  disbursementAmount: t.Optional(PriceSchema),
  disbursementCreationDate: t.Optional(
    t.String({ description: 'The date the disbursement was created, in ISO 8601 format.' }),
  ),
  disbursementDate: t.Optional(
    t.String({ description: 'The date the disbursement was initiated, in ISO 8601 format.' }),
  ),
  disbursementId: t.Optional(t.String({ description: 'The ID of the disbursement.' })),
  merchantId: t.Optional(t.String({ description: 'The ID of the managing account.' })),
  merchantOrderId: t.Optional(t.String({ description: 'Merchant-provided ID of the order.' })),
  orderId: t.Optional(t.String({ description: 'The ID of the order.' })),
  productAmount: t.Optional(ProductAmountSchema),
  transactionDate: t.Optional(
    t.String({ description: 'The date of the transaction, in ISO 8601 format.' }),
  ),
})

export const OrderTrackingSignalLineItemDetailsSchema = t.Object(
  {
    brand: t.Optional(t.String({ description: 'Brand of the product.' })),
    gtin: t.Optional(t.String({ description: 'The Global Trade Item Number.' })),
    lineItemId: t.Optional(t.String({ description: 'Required. The ID for this line item.' })),
    mpn: t.Optional(t.String({ description: 'The manufacturer part number.' })),
    productDescription: t.Optional(
      t.String({
        description:
          'Plain text description of this product (deprecated: Please use product_title instead).',
      }),
    ),
    productId: t.Optional(
      t.String({
        description:
          'Required. The Content API REST ID of the product, in the form channel:contentLanguage:targetCountry:offerId.',
      }),
    ),
    productTitle: t.Optional(t.String({ description: 'Plain text title of this product.' })),
    quantity: t.Optional(t.String({ description: 'The quantity of the line item in the order.' })),
    sku: t.Optional(t.String({ description: 'Merchant SKU for this item (deprecated).' })),
    upc: t.Optional(
      t.String({
        description: 'Universal product code for this item (deprecated: Please use GTIN instead).',
      }),
    ),
  },
  { description: 'The line items of the order.' },
)

export const OrderTrackingSignalShipmentLineItemMappingSchema = t.Object(
  {
    lineItemId: t.Optional(t.String({ description: 'Required. The line item ID.' })),
    quantity: t.Optional(t.String({ description: 'The line item quantity in the shipment.' })),
    shipmentId: t.Optional(
      t.String({
        description:
          'Required. The shipment ID. This field will be hashed in returned OrderTrackingSignal creation response.',
      }),
    ),
  },
  {
    description:
      'Represents how many items are in the shipment for the given shipment_id and line_item_id.',
  },
)

export const OrderTrackingSignalShippingInfoSchema = t.Object(
  {
    actualDeliveryTime: t.Optional(DateTimeSchema),
    carrierName: t.Optional(
      t.String({
        description:
          'The name of the shipping carrier for the delivery. This field is required if one of the following fields is absent: earliest_delivery_promise_time, latest_delivery_promise_time, and actual_delivery_time.',
      }),
    ),
    carrierServiceName: t.Optional(
      t.String({
        description: 'The service type for fulfillment, e.g., GROUND, FIRST_CLASS, etc.',
      }),
    ),
    earliestDeliveryPromiseTime: t.Optional(DateTimeSchema),
    latestDeliveryPromiseTime: t.Optional(DateTimeSchema),
    originPostalCode: t.Optional(
      t.String({
        description:
          'The origin postal code, as a continuous string without spaces or dashes, e.g. "95016". This field will be anonymized in returned OrderTrackingSignal creation response.',
      }),
    ),
    originRegionCode: t.Optional(
      t.String({
        description:
          'The [CLDR territory code] (http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) for the shipping origin.',
      }),
    ),
    shipmentId: t.Optional(
      t.String({
        description:
          'Required. The shipment ID. This field will be hashed in returned OrderTrackingSignal creation response.',
      }),
    ),
    shippedTime: t.Optional(DateTimeSchema),
    shippingStatus: t.Optional(
      t.UnionEnum(['SHIPPING_STATE_UNSPECIFIED', 'SHIPPED', 'DELIVERED'], {
        description: 'The status of the shipment.',
        default: undefined,
      }),
    ),
    trackingId: t.Optional(
      t.String({
        description:
          'The tracking ID of the shipment. This field is required if one of the following fields is absent: earliest_delivery_promise_time, latest_delivery_promise_time, and actual_delivery_time.',
      }),
    ),
  },
  { description: 'The shipping information for the order.' },
)

export const OrderTrackingSignalSchema = t.Object(
  {
    customerShippingFee: t.Optional(PriceAmountSchema),
    deliveryPostalCode: t.Optional(
      t.String({
        description:
          'Required. The delivery postal code, as a continuous string without spaces or dashes, e.g. "95016". This field will be anonymized in returned OrderTrackingSignal creation response.',
      }),
    ),
    deliveryRegionCode: t.Optional(
      t.String({
        description:
          'Required. The [CLDR territory code] (http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) for the shipping destination.',
      }),
    ),
    lineItems: t.Optional(
      t.Array(OrderTrackingSignalLineItemDetailsSchema, {
        description: 'Information about line items in the order.',
      }),
    ),
    merchantId: t.Optional(
      t.String({
        description:
          "The Google merchant ID of this order tracking signal. This value is optional. If left unset, the caller's merchant ID is used. You must request access in order to provide data on behalf of another merchant. For more information, see [Submitting Order Tracking Signals](/shopping-content/guides/order-tracking-signals).",
      }),
    ),
    orderCreatedTime: t.Optional(DateTimeSchema),
    orderId: t.Optional(
      t.String({
        description:
          'Required. The ID of the order on the merchant side. This field will be hashed in returned OrderTrackingSignal creation response.',
      }),
    ),
    orderTrackingSignalId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The ID that uniquely identifies this order tracking signal.',
        readOnly: true,
      }),
    ),
    shipmentLineItemMapping: t.Optional(
      t.Array(OrderTrackingSignalShipmentLineItemMappingSchema, {
        description: 'The mapping of the line items to the shipment information.',
      }),
    ),
    shippingInfo: t.Optional(
      t.Array(OrderTrackingSignalShippingInfoSchema, {
        description: 'The shipping information for the order.',
      }),
    ),
  },
  { description: 'Represents a merchant trade from which signals are extracted, e.g. shipping.' },
)

export const UnitInvoiceAdditionalChargeSchema = t.Object({
  additionalChargeAmount: t.Optional(AmountSchema),
  type: t.Optional(
    t.String({
      description:
        '[required] Type of the additional charge. Acceptable values are: - "`shipping`" ',
    }),
  ),
})

export const UnitInvoiceTaxLineSchema = t.Object({
  taxAmount: t.Optional(PriceSchema),
  taxName: t.Optional(
    t.String({
      description:
        'Optional name of the tax type. This should only be provided if `taxType` is `otherFeeTax`.',
    }),
  ),
  taxType: t.Optional(
    t.String({
      description:
        '[required] Type of the tax. Acceptable values are: - "`otherFee`" - "`otherFeeTax`" - "`sales`" ',
    }),
  ),
})

export const UnitInvoiceSchema = t.Object({
  additionalCharges: t.Optional(
    t.Array(UnitInvoiceAdditionalChargeSchema, {
      description: 'Additional charges for a unit, for example, shipping costs.',
    }),
  ),
  unitPrice: t.Optional(PriceSchema),
  unitPriceTaxes: t.Optional(
    t.Array(UnitInvoiceTaxLineSchema, { description: 'Tax amounts to apply to the unit price.' }),
  ),
})

export const ShipmentInvoiceLineItemInvoiceSchema = t.Object({
  lineItemId: t.Optional(
    t.String({ description: 'ID of the line item. Either lineItemId or productId must be set.' }),
  ),
  productId: t.Optional(
    t.String({
      description:
        'ID of the product. This is the REST ID used in the products service. Either lineItemId or productId must be set.',
    }),
  ),
  shipmentUnitIds: t.Optional(
    t.Array(t.String(), {
      description:
        '[required] The shipment unit ID is assigned by the merchant and defines individual quantities within a line item. The same ID can be assigned to units that are the same while units that differ must be assigned a different ID (for example: free or promotional units).',
    }),
  ),
  unitInvoice: t.Optional(UnitInvoiceSchema),
})

export const OrderinvoicesCreateChargeInvoiceRequestSchema = t.Object({
  invoiceId: t.Optional(t.String({ description: '[required] The ID of the invoice.' })),
  invoiceSummary: t.Optional(InvoiceSummarySchema),
  lineItemInvoices: t.Optional(
    t.Array(ShipmentInvoiceLineItemInvoiceSchema, {
      description: '[required] Invoice details per line item.',
    }),
  ),
  operationId: t.Optional(
    t.String({
      description:
        '[required] The ID of the operation, unique across all operations for a given order.',
    }),
  ),
  shipmentGroupId: t.Optional(
    t.String({
      description:
        '[required] ID of the shipment group. It is assigned by the merchant in the `shipLineItems` method and is used to group multiple line items that have the same kind of shipping charges.',
    }),
  ),
})

export const OrderinvoicesCreateChargeInvoiceResponseSchema = t.Object({
  executionStatus: t.Optional(
    t.String({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderinvoicesCreateChargeInvoiceResponse`".',
    }),
  ),
})

export const OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema = t.Object({
  description: t.Optional(t.String({ description: 'Optional description of the refund reason.' })),
  reason: t.Optional(
    t.String({
      description:
        '[required] Reason for the refund. Acceptable values are: - "`adjustment`" - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`customerSupportRequested`" - "`deliveredLateByCarrier`" - "`deliveredTooLate`" - "`expiredItem`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`feeAdjustment`" - "`invalidCoupon`" - "`lateShipmentCredit`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceAdjustment`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`promoReallocation`" - "`qualityNotAsExpected`" - "`returnRefundAbuse`" - "`shippingCostAdjustment`" - "`shippingPriceError`" - "`taxAdjustment`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    }),
  ),
})

export const OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema = t.Object({
  description: t.Optional(t.String({ description: 'Optional description of the return reason.' })),
  reason: t.Optional(
    t.String({
      description:
        '[required] Reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    }),
  ),
})

export const ShipmentInvoiceSchema = t.Object({
  invoiceSummary: t.Optional(InvoiceSummarySchema),
  lineItemInvoices: t.Optional(
    t.Array(ShipmentInvoiceLineItemInvoiceSchema, {
      description: '[required] Invoice details per line item.',
    }),
  ),
  shipmentGroupId: t.Optional(
    t.String({
      description:
        '[required] ID of the shipment group. It is assigned by the merchant in the `shipLineItems` method and is used to group multiple line items that have the same kind of shipping charges.',
    }),
  ),
})

export const OrderinvoicesCreateRefundInvoiceRequestSchema = t.Object({
  invoiceId: t.Optional(t.String({ description: '[required] The ID of the invoice.' })),
  operationId: t.Optional(
    t.String({
      description:
        '[required] The ID of the operation, unique across all operations for a given order.',
    }),
  ),
  refundOnlyOption: t.Optional(
    OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema,
  ),
  returnOption: t.Optional(
    OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema,
  ),
  shipmentInvoices: t.Optional(
    t.Array(ShipmentInvoiceSchema, {
      description: 'Invoice details for different shipment groups.',
    }),
  ),
})

export const OrderinvoicesCreateRefundInvoiceResponseSchema = t.Object({
  executionStatus: t.Optional(
    t.String({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderinvoicesCreateRefundInvoiceResponse`".',
    }),
  ),
})

export const OrderreportsListDisbursementsResponseSchema = t.Object({
  disbursements: t.Optional(
    t.Array(OrderReportDisbursementSchema, { description: 'The list of disbursements.' }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreportsListDisbursementsResponse`".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of disbursements.' }),
  ),
})

export const OrderreportsListTransactionsResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreportsListTransactionsResponse`".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of transactions.' }),
  ),
  transactions: t.Optional(
    t.Array(OrderReportTransactionSchema, { description: 'The list of transactions.' }),
  ),
})

export const OrderreturnsAcknowledgeRequestSchema = t.Object({
  operationId: t.Optional(
    t.String({
      description:
        '[required] The ID of the operation, unique across all operations for a given order return.',
    }),
  ),
})

export const OrderreturnsAcknowledgeResponseSchema = t.Object({
  executionStatus: t.Optional(
    t.String({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsAcknowledgeResponse`".',
    }),
  ),
})

export const OrderreturnsLineItemSchema = t.Object({
  lineItemId: t.Optional(
    t.String({
      description:
        'The ID of the line item. This value is assigned by Google when an order is created. Either lineItemId or productId is required.',
    }),
  ),
  productId: t.Optional(
    t.String({
      description:
        'The ID of the product to cancel. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    }),
  ),
  quantity: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The quantity of this line item.',
    }),
  ),
})

export const OrderreturnsCreateOrderReturnRequestSchema = t.Object({
  lineItems: t.Optional(
    t.Array(OrderreturnsLineItemSchema, { description: 'The list of line items to return.' }),
  ),
  operationId: t.Optional(
    t.String({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  orderId: t.Optional(t.String({ description: 'The ID of the order.' })),
  returnMethodType: t.Optional(t.String({ description: 'The way of the package being returned.' })),
})

export const OrderreturnsCreateOrderReturnResponseSchema = t.Object({
  executionStatus: t.Optional(
    t.String({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsCreateOrderReturnResponse`".',
    }),
  ),
  orderReturn: t.Optional(MerchantOrderReturnSchema),
})

export const OrderreturnsListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsListResponse`".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of returns.' }),
  ),
  resources: t.Optional(t.Array(MerchantOrderReturnSchema)),
})

export const OrderreturnsPartialRefundSchema = t.Object({
  priceAmount: t.Optional(PriceSchema),
  taxAmount: t.Optional(PriceSchema),
})

export const OrderreturnsRefundOperationSchema = t.Object({
  fullRefund: t.Optional(
    t.Boolean({
      description:
        'If true, the item will be fully refunded. Allowed only when payment_type is FOP. Merchant can choose this refund option to indicate the full remaining amount of corresponding object to be refunded to the customer through FOP.',
    }),
  ),
  partialRefund: t.Optional(OrderreturnsPartialRefundSchema),
  paymentType: t.Optional(
    t.String({
      description: 'The payment way of issuing refund. Default value is ORIGINAL_FOP if not set.',
    }),
  ),
  reasonText: t.Optional(t.String({ description: 'The explanation of the reason.' })),
  returnRefundReason: t.Optional(t.String({ description: 'Code of the refund reason.' })),
})

export const OrderreturnsRejectOperationSchema = t.Object({
  reason: t.Optional(t.String({ description: 'The reason for the return.' })),
  reasonText: t.Optional(t.String({ description: 'The explanation of the reason.' })),
})

export const OrderreturnsReturnItemSchema = t.Object({
  refund: t.Optional(OrderreturnsRefundOperationSchema),
  reject: t.Optional(OrderreturnsRejectOperationSchema),
  returnItemId: t.Optional(
    t.String({
      description:
        'Unit level ID for the return item. Different units of the same product will have different IDs.',
    }),
  ),
})

export const OrderreturnsProcessRequestSchema = t.Object({
  fullChargeReturnShippingCost: t.Optional(
    t.Boolean({ description: 'Option to charge the customer return shipping cost.' }),
  ),
  operationId: t.Optional(
    t.String({
      description:
        '[required] The ID of the operation, unique across all operations for a given order return.',
    }),
  ),
  refundShippingFee: t.Optional(OrderreturnsRefundOperationSchema),
  returnItems: t.Optional(
    t.Array(OrderreturnsReturnItemSchema, { description: 'The list of items to return.' }),
  ),
})

export const OrderreturnsProcessResponseSchema = t.Object({
  executionStatus: t.Optional(
    t.String({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsProcessResponse`".',
    }),
  ),
})

export const OrdersAcknowledgeRequestSchema = t.Object({
  operationId: t.Optional(
    t.String({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
})

export const OrdersAcknowledgeResponseSchema = t.Object({
  executionStatus: t.Optional(
    t.String({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersAcknowledgeResponse`".',
    }),
  ),
})

export const OrdersAdvanceTestOrderResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersAdvanceTestOrderResponse`".',
    }),
  ),
})

export const OrdersCancelLineItemRequestSchema = t.Object({
  lineItemId: t.Optional(
    t.String({
      description: 'The ID of the line item to cancel. Either lineItemId or productId is required.',
    }),
  ),
  operationId: t.Optional(
    t.String({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  productId: t.Optional(
    t.String({
      description:
        'The ID of the product to cancel. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    }),
  ),
  quantity: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The quantity to cancel.',
    }),
  ),
  reason: t.Optional(
    t.String({
      description:
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
    }),
  ),
  reasonText: t.Optional(t.String({ description: 'The explanation of the reason.' })),
})

export const OrdersCancelLineItemResponseSchema = t.Object({
  executionStatus: t.Optional(
    t.String({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCancelLineItemResponse`".',
    }),
  ),
})

export const OrdersCancelRequestSchema = t.Object({
  operationId: t.Optional(
    t.String({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  reason: t.Optional(
    t.String({
      description:
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
    }),
  ),
  reasonText: t.Optional(t.String({ description: 'The explanation of the reason.' })),
})

export const OrdersCancelResponseSchema = t.Object({
  executionStatus: t.Optional(
    t.String({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCancelResponse`".',
    }),
  ),
})

export const OrdersCancelTestOrderByCustomerRequestSchema = t.Object({
  reason: t.Optional(
    t.String({
      description:
        'The reason for the cancellation. Acceptable values are: - "`changedMind`" - "`orderedWrongItem`" - "`other`" ',
    }),
  ),
})

export const OrdersCancelTestOrderByCustomerResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCancelTestOrderByCustomerResponse`".',
    }),
  ),
})

export const TestOrderAddressSchema = t.Object({
  country: t.Optional(t.String({ description: 'CLDR country code (for example, "US").' })),
  fullAddress: t.Optional(
    t.Array(t.String(), {
      description:
        'Strings representing the lines of the printed label for mailing the order, for example: John Smith 1600 Amphitheatre Parkway Mountain View, CA, 94043 United States ',
    }),
  ),
  isPostOfficeBox: t.Optional(
    t.Boolean({ description: 'Whether the address is a post office box.' }),
  ),
  locality: t.Optional(
    t.String({
      description:
        'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
    }),
  ),
  postalCode: t.Optional(t.String({ description: 'Postal Code or ZIP (for example, "94043").' })),
  recipientName: t.Optional(t.String({ description: 'Name of the recipient.' })),
  region: t.Optional(
    t.String({
      description:
        'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
    }),
  ),
  streetAddress: t.Optional(
    t.Array(t.String(), {
      description: 'Street-level part of the address. Use `\\n` to add a second line.',
    }),
  ),
})

export const TestOrderDeliveryDetailsSchema = t.Object({
  address: t.Optional(TestOrderAddressSchema),
  isScheduledDelivery: t.Optional(
    t.Boolean({ description: 'Whether the order is scheduled delivery order.' }),
  ),
  phoneNumber: t.Optional(
    t.String({ description: 'The phone number of the person receiving the delivery.' }),
  ),
})

export const TestOrderLineItemProductSchema = t.Object({
  brand: t.Optional(t.String({ description: 'Required. Brand of the item.' })),
  condition: t.Optional(
    t.String({
      description: 'Required. Condition or state of the item. Acceptable values are: - "`new`" ',
    }),
  ),
  contentLanguage: t.Optional(
    t.String({
      description:
        'Required. The two-letter ISO 639-1 language code for the item. Acceptable values are: - "`en`" - "`fr`" ',
    }),
  ),
  fees: t.Optional(
    t.Array(OrderLineItemProductFeeSchema, { description: 'Fees for the item. Optional.' }),
  ),
  gtin: t.Optional(
    t.String({ description: 'Global Trade Item Number (GTIN) of the item. Optional.' }),
  ),
  imageLink: t.Optional(t.String({ description: 'Required. URL of an image of the item.' })),
  itemGroupId: t.Optional(
    t.String({ description: 'Shared identifier for all variants of the same product. Optional.' }),
  ),
  mpn: t.Optional(
    t.String({ description: 'Manufacturer Part Number (MPN) of the item. Optional.' }),
  ),
  offerId: t.Optional(t.String({ description: 'Required. An identifier of the item.' })),
  price: t.Optional(PriceSchema),
  targetCountry: t.Optional(
    t.String({
      description: 'Required. The CLDR territory code of the target country of the product.',
    }),
  ),
  title: t.Optional(t.String({ description: 'Required. The title of the product.' })),
  variantAttributes: t.Optional(
    t.Array(OrderLineItemProductVariantAttributeSchema, {
      description: 'Variant attributes for the item. Optional.',
    }),
  ),
})

export const TestOrderLineItemSchema = t.Object({
  product: t.Optional(TestOrderLineItemProductSchema),
  quantityOrdered: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Required. Number of items ordered.',
    }),
  ),
  returnInfo: t.Optional(OrderLineItemReturnInfoSchema),
  shippingDetails: t.Optional(OrderLineItemShippingDetailsSchema),
})

export const TestOrderPickupDetailsPickupPersonSchema = t.Object({
  name: t.Optional(t.String({ description: 'Required. Full name of the pickup person.' })),
  phoneNumber: t.Optional(
    t.String({ description: 'Required. The phone number of the person picking up the items.' }),
  ),
})

export const TestOrderPickupDetailsSchema = t.Object({
  locationCode: t.Optional(
    t.String({ description: 'Required. Code of the location defined by provider or merchant.' }),
  ),
  pickupLocationAddress: t.Optional(TestOrderAddressSchema),
  pickupLocationType: t.Optional(
    t.String({
      description:
        'Pickup location type. Acceptable values are: - "`locker`" - "`store`" - "`curbside`" ',
    }),
  ),
  pickupPersons: t.Optional(
    t.Array(TestOrderPickupDetailsPickupPersonSchema, {
      description: 'Required. all pickup persons set by users.',
    }),
  ),
})

export const TestOrderSchema = t.Object({
  deliveryDetails: t.Optional(TestOrderDeliveryDetailsSchema),
  enableOrderinvoices: t.Optional(
    t.Boolean({ description: 'Whether the orderinvoices service should support this order.' }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#testOrder`"',
    }),
  ),
  lineItems: t.Optional(
    t.Array(TestOrderLineItemSchema, {
      description:
        'Required. Line items that are ordered. At least one line item must be provided.',
    }),
  ),
  notificationMode: t.Optional(t.String({ description: 'Restricted. Do not use.' })),
  pickupDetails: t.Optional(TestOrderPickupDetailsSchema),
  predefinedBillingAddress: t.Optional(
    t.String({
      description:
        'Required. The billing address. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
    }),
  ),
  predefinedDeliveryAddress: t.Optional(
    t.String({
      description:
        'Required. Identifier of one of the predefined delivery addresses for the delivery. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
    }),
  ),
  predefinedEmail: t.Optional(
    t.String({
      description:
        'Required. Email address of the customer. Acceptable values are: - "`pog.dwight.schrute@gmail.com`" - "`pog.jim.halpert@gmail.com`" - "`penpog.pam.beesly@gmail.comding`" ',
    }),
  ),
  predefinedPickupDetails: t.Optional(
    t.String({
      description:
        'Identifier of one of the predefined pickup details. Required for orders containing line items with shipping type `pickup`. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
    }),
  ),
  promotions: t.Optional(
    t.Array(OrderPromotionSchema, { description: 'Promotions associated with the order.' }),
  ),
  shippingCost: t.Optional(PriceSchema),
  shippingOption: t.Optional(
    t.String({
      description:
        'Required. The requested shipping option. Acceptable values are: - "`economy`" - "`expedited`" - "`oneDay`" - "`sameDay`" - "`standard`" - "`twoDay`" ',
    }),
  ),
})

export const OrdersCreateTestOrderRequestSchema = t.Object({
  country: t.Optional(
    t.String({
      description:
        'The CLDR territory code of the country of the test order to create. Affects the currency and addresses of orders created through `template_name`, or the addresses of orders created through `test_order`. Acceptable values are: - "`US`" - "`FR`" Defaults to "`US`".',
    }),
  ),
  templateName: t.Optional(
    t.String({
      description:
        'The test order template to use. Specify as an alternative to `testOrder` as a shortcut for retrieving a template and then creating an order using that template. Acceptable values are: - "`template1`" - "`template1a`" - "`template1b`" - "`template2`" - "`template3`" ',
    }),
  ),
  testOrder: t.Optional(TestOrderSchema),
})

export const OrdersCreateTestOrderResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCreateTestOrderResponse`".',
    }),
  ),
  orderId: t.Optional(t.String({ description: 'The ID of the newly created test order.' })),
})

export const OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema = t.Object({
  lineItemId: t.Optional(t.String({ description: 'The ID of the line item to return.' })),
  quantity: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Quantity that is returned.',
    }),
  ),
})

export const OrdersCreateTestReturnRequestSchema = t.Object({
  items: t.Optional(
    t.Array(OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema, {
      description: 'Returned items.',
    }),
  ),
})

export const OrdersCreateTestReturnResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCreateTestReturnResponse`".',
    }),
  ),
  returnId: t.Optional(t.String({ description: 'The ID of the newly created test order return.' })),
})

export const OrdersCustomBatchRequestEntryRefundItemItemSchema = t.Object({
  amount: t.Optional(MonetaryAmountSchema),
  fullRefund: t.Optional(
    t.Boolean({
      description:
        "If true, the full item will be refunded. If this is true, amount shouldn't be provided and will be ignored.",
    }),
  ),
  lineItemId: t.Optional(
    t.String({
      description: 'The ID of the line item. Either lineItemId or productId is required.',
    }),
  ),
  productId: t.Optional(
    t.String({
      description:
        'The ID of the product. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    }),
  ),
  quantity: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of products that are refunded.',
    }),
  ),
})

export const OrdersCustomBatchRequestEntryRefundItemShippingSchema = t.Object({
  amount: t.Optional(PriceSchema),
  fullRefund: t.Optional(
    t.Boolean({
      description:
        "If set to true, all shipping costs for the order will be refunded. If this is true, amount shouldn't be provided and will be ignored. If set to false, submit the amount of the partial shipping refund, excluding the shipping tax. The shipping tax is calculated and handled on Google's side.",
    }),
  ),
})

export const OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema = t.Object({
  carrier: t.Optional(
    t.String({
      description:
        'The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
    }),
  ),
  shipmentId: t.Optional(
    t.String({
      description:
        'Required. The ID of the shipment. This is assigned by the merchant and is unique to each shipment.',
    }),
  ),
  trackingId: t.Optional(t.String({ description: 'The tracking ID for the shipment.' })),
})

export const OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema = t.Object(
  {
    carrierPhoneNumber: t.Optional(
      t.String({
        description:
          'The phone number of the carrier fulfilling the delivery. The phone number should be formatted as the international notation in',
      }),
    ),
    scheduledDate: t.Optional(
      t.String({
        description: 'The date a shipment is scheduled for delivery, in ISO 8601 format.',
      }),
    ),
  },
  { description: 'ScheduledDeliveryDetails used to update the scheduled delivery order.' },
)

export const OrdersGetByMerchantOrderIdResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersGetByMerchantOrderIdResponse`".',
    }),
  ),
  order: t.Optional(OrderSchema),
})

export const OrdersGetTestOrderTemplateResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersGetTestOrderTemplateResponse`".',
    }),
  ),
  template: t.Optional(TestOrderSchema),
})

export const OrdersInStoreRefundLineItemRequestSchema = t.Object({
  lineItemId: t.Optional(
    t.String({
      description: 'The ID of the line item to return. Either lineItemId or productId is required.',
    }),
  ),
  operationId: t.Optional(
    t.String({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  priceAmount: t.Optional(PriceSchema),
  productId: t.Optional(
    t.String({
      description:
        'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    }),
  ),
  quantity: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The quantity to return and refund.',
    }),
  ),
  reason: t.Optional(
    t.String({
      description:
        'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    }),
  ),
  reasonText: t.Optional(t.String({ description: 'The explanation of the reason.' })),
  taxAmount: t.Optional(PriceSchema),
})

export const OrdersInStoreRefundLineItemResponseSchema = t.Object({
  executionStatus: t.Optional(
    t.String({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersInStoreRefundLineItemResponse`".',
    }),
  ),
})

export const OrdersListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersListResponse`".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of orders.' }),
  ),
  resources: t.Optional(t.Array(OrderSchema)),
})

export const OrdersRefundItemRequestSchema = t.Object({
  items: t.Optional(
    t.Array(OrdersCustomBatchRequestEntryRefundItemItemSchema, {
      description:
        'The items that are refunded. Either Item or Shipping must be provided in the request.',
    }),
  ),
  operationId: t.Optional(
    t.String({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  reason: t.Optional(
    t.String({
      description:
        'The reason for the refund. Acceptable values are: - "`shippingCostAdjustment`" - "`priceAdjustment`" - "`taxAdjustment`" - "`feeAdjustment`" - "`courtesyAdjustment`" - "`adjustment`" - "`customerCancelled`" - "`noInventory`" - "`productNotAsDescribed`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" - "`lateShipmentCredit`" - "`deliveredLateByCarrier`" - "`productArrivedDamaged`" ',
    }),
  ),
  reasonText: t.Optional(t.String({ description: 'The explanation of the reason.' })),
  shipping: t.Optional(OrdersCustomBatchRequestEntryRefundItemShippingSchema),
})

export const OrdersRefundItemResponseSchema = t.Object({
  executionStatus: t.Optional(
    t.String({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersRefundItemResponse`".',
    }),
  ),
})

export const OrdersRefundOrderRequestSchema = t.Object({
  amount: t.Optional(MonetaryAmountSchema),
  fullRefund: t.Optional(
    t.Boolean({
      description:
        "If true, the full order will be refunded, including shipping. If this is true, amount shouldn't be provided and will be ignored.",
    }),
  ),
  operationId: t.Optional(
    t.String({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  reason: t.Optional(
    t.String({
      description:
        'The reason for the refund. Acceptable values are: - "`courtesyAdjustment`" - "`other`" ',
    }),
  ),
  reasonText: t.Optional(t.String({ description: 'The explanation of the reason.' })),
})

export const OrdersRefundOrderResponseSchema = t.Object({
  executionStatus: t.Optional(
    t.String({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersRefundOrderResponse`".',
    }),
  ),
})

export const OrdersRejectReturnLineItemRequestSchema = t.Object({
  lineItemId: t.Optional(
    t.String({
      description: 'The ID of the line item to return. Either lineItemId or productId is required.',
    }),
  ),
  operationId: t.Optional(
    t.String({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  productId: t.Optional(
    t.String({
      description:
        'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    }),
  ),
  quantity: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The quantity to return and refund.',
    }),
  ),
  reason: t.Optional(
    t.String({
      description:
        'The reason for the return. Acceptable values are: - "`damagedOrUsed`" - "`missingComponent`" - "`notEligible`" - "`other`" - "`outOfReturnWindow`" ',
    }),
  ),
  reasonText: t.Optional(t.String({ description: 'The explanation of the reason.' })),
})

export const OrdersRejectReturnLineItemResponseSchema = t.Object({
  executionStatus: t.Optional(
    t.String({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersRejectReturnLineItemResponse`".',
    }),
  ),
})

export const OrdersReturnRefundLineItemRequestSchema = t.Object({
  lineItemId: t.Optional(
    t.String({
      description: 'The ID of the line item to return. Either lineItemId or productId is required.',
    }),
  ),
  operationId: t.Optional(
    t.String({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  priceAmount: t.Optional(PriceSchema),
  productId: t.Optional(
    t.String({
      description:
        'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    }),
  ),
  quantity: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The quantity to return and refund. Quantity is required.',
    }),
  ),
  reason: t.Optional(
    t.String({
      description:
        'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    }),
  ),
  reasonText: t.Optional(t.String({ description: 'The explanation of the reason.' })),
  taxAmount: t.Optional(PriceSchema),
})

export const OrdersReturnRefundLineItemResponseSchema = t.Object({
  executionStatus: t.Optional(
    t.String({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersReturnRefundLineItemResponse`".',
    }),
  ),
})

export const OrdersSetLineItemMetadataRequestSchema = t.Object({
  annotations: t.Optional(t.Array(OrderMerchantProvidedAnnotationSchema)),
  lineItemId: t.Optional(
    t.String({
      description:
        'The ID of the line item to set metadata. Either lineItemId or productId is required.',
    }),
  ),
  operationId: t.Optional(
    t.String({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  productId: t.Optional(
    t.String({
      description:
        'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    }),
  ),
})

export const OrdersSetLineItemMetadataResponseSchema = t.Object({
  executionStatus: t.Optional(
    t.String({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersSetLineItemMetadataResponse`".',
    }),
  ),
})

export const OrdersShipLineItemsRequestSchema = t.Object({
  lineItems: t.Optional(
    t.Array(OrderShipmentLineItemShipmentSchema, { description: 'Line items to ship.' }),
  ),
  operationId: t.Optional(
    t.String({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  shipmentGroupId: t.Optional(
    t.String({
      description:
        'ID of the shipment group. Required for orders that use the orderinvoices service.',
    }),
  ),
  shipmentInfos: t.Optional(
    t.Array(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema, {
      description:
        'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
    }),
  ),
})

export const OrdersShipLineItemsResponseSchema = t.Object({
  executionStatus: t.Optional(
    t.String({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersShipLineItemsResponse`".',
    }),
  ),
})

export const OrdersUpdateLineItemShippingDetailsRequestSchema = t.Object({
  deliverByDate: t.Optional(
    t.String({
      description:
        "Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can't be a date in the past.",
    }),
  ),
  lineItemId: t.Optional(
    t.String({
      description:
        'The ID of the line item to set metadata. Either lineItemId or productId is required.',
    }),
  ),
  operationId: t.Optional(
    t.String({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  productId: t.Optional(
    t.String({
      description:
        'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    }),
  ),
  shipByDate: t.Optional(
    t.String({
      description:
        "Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can't be a date in the past.",
    }),
  ),
})

export const OrdersUpdateLineItemShippingDetailsResponseSchema = t.Object({
  executionStatus: t.Optional(
    t.String({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersUpdateLineItemShippingDetailsResponse`".',
    }),
  ),
})

export const OrdersUpdateMerchantOrderIdRequestSchema = t.Object({
  merchantOrderId: t.Optional(
    t.String({
      description:
        'The merchant order id to be assigned to the order. Must be unique per merchant.',
    }),
  ),
  operationId: t.Optional(
    t.String({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
})

export const OrdersUpdateMerchantOrderIdResponseSchema = t.Object({
  executionStatus: t.Optional(
    t.String({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersUpdateMerchantOrderIdResponse`".',
    }),
  ),
})

export const OrdersUpdateShipmentRequestSchema = t.Object({
  carrier: t.Optional(
    t.String({
      description:
        'The carrier handling the shipment. Not updated if missing. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
    }),
  ),
  deliveryDate: t.Optional(
    t.String({
      description:
        'Date on which the shipment has been delivered, in ISO 8601 format. Optional and can be provided only if `status` is `delivered`.',
    }),
  ),
  lastPickupDate: t.Optional(
    t.String({
      description:
        'Date after which the pickup will expire, in ISO 8601 format. Required only when order is buy-online-pickup-in-store(BOPIS) and `status` is `ready for pickup`.',
    }),
  ),
  operationId: t.Optional(
    t.String({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  readyPickupDate: t.Optional(
    t.String({
      description:
        'Date on which the shipment has been ready for pickup, in ISO 8601 format. Optional and can be provided only if `status` is `ready for pickup`.',
    }),
  ),
  scheduledDeliveryDetails: t.Optional(
    OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema,
  ),
  shipmentId: t.Optional(t.String({ description: 'The ID of the shipment.' })),
  status: t.Optional(
    t.String({
      description:
        'New status for the shipment. Not updated if missing. Acceptable values are: - "`delivered`" - "`undeliverable`" - "`readyForPickup`" ',
    }),
  ),
  trackingId: t.Optional(
    t.String({ description: 'The tracking ID for the shipment. Not updated if missing.' }),
  ),
  undeliveredDate: t.Optional(
    t.String({
      description:
        'Date on which the shipment has been undeliverable, in ISO 8601 format. Optional and can be provided only if `status` is `undeliverable`.',
    }),
  ),
})

export const OrdersUpdateShipmentResponseSchema = t.Object({
  executionStatus: t.Optional(
    t.String({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersUpdateShipmentResponse`".',
    }),
  ),
})

export const PauseBuyOnGoogleProgramRequestSchema = t.Object(
  {},
  { description: 'Request message for the PauseProgram method.' },
)

export const PickupCarrierServiceSchema = t.Object({
  carrierName: t.Optional(
    t.String({ description: 'The name of the pickup carrier (for example, `"UPS"`). Required.' }),
  ),
  serviceName: t.Optional(
    t.String({
      description: 'The name of the pickup service (for example, `"Access point"`). Required.',
    }),
  ),
})

export const PickupServicesPickupServiceSchema = t.Object({
  carrierName: t.Optional(
    t.String({ description: 'The name of the carrier (for example, `"UPS"`). Always present.' }),
  ),
  country: t.Optional(
    t.String({
      description: 'The CLDR country code of the carrier (for example, "US"). Always present.',
    }),
  ),
  serviceName: t.Optional(
    t.String({
      description:
        'The name of the pickup service (for example, `"Access point"`). Always present.',
    }),
  ),
})

export const PosInventorySchema = t.Object(
  {
    contentLanguage: t.Optional(
      t.String({ description: 'Required. The two-letter ISO 639-1 language code for the item.' }),
    ),
    gtin: t.Optional(t.String({ description: 'Global Trade Item Number.' })),
    itemId: t.Optional(t.String({ description: 'Required. A unique identifier for the item.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#posInventory`"',
      }),
    ),
    price: t.Optional(PriceSchema),
    quantity: t.Optional(
      t.String({ description: 'Required. The available quantity of the item.' }),
    ),
    storeCode: t.Optional(
      t.String({
        description:
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
      }),
    ),
    targetCountry: t.Optional(
      t.String({ description: 'Required. The CLDR territory code for the item.' }),
    ),
    timestamp: t.Optional(
      t.String({ description: 'Required. The inventory timestamp, in ISO 8601 format.' }),
    ),
  },
  { description: 'The absolute quantity of an item available at the given store.' },
)

export const PosSaleSchema = t.Object(
  {
    contentLanguage: t.Optional(
      t.String({ description: 'Required. The two-letter ISO 639-1 language code for the item.' }),
    ),
    gtin: t.Optional(t.String({ description: 'Global Trade Item Number.' })),
    itemId: t.Optional(t.String({ description: 'Required. A unique identifier for the item.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#posSale`"',
      }),
    ),
    price: t.Optional(PriceSchema),
    quantity: t.Optional(
      t.String({
        description:
          'Required. The relative change of the available quantity. Negative for items returned.',
      }),
    ),
    saleId: t.Optional(
      t.String({ description: 'A unique ID to group items from the same sale event.' }),
    ),
    storeCode: t.Optional(
      t.String({
        description:
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
      }),
    ),
    targetCountry: t.Optional(
      t.String({ description: 'Required. The CLDR territory code for the item.' }),
    ),
    timestamp: t.Optional(
      t.String({ description: 'Required. The inventory timestamp, in ISO 8601 format.' }),
    ),
  },
  { description: 'The change of the available quantity of an item at the given store.' },
)

export const PosStoreSchema = t.Object(
  {
    gcidCategory: t.Optional(
      t.Array(t.String(), { description: 'The business type of the store.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#posStore`"',
      }),
    ),
    phoneNumber: t.Optional(t.String({ description: 'The store phone number.' })),
    placeId: t.Optional(t.String({ description: 'The Google Place Id of the store location.' })),
    storeAddress: t.Optional(
      t.String({ description: 'Required. The street address of the store.' }),
    ),
    storeCode: t.Optional(
      t.String({
        description: 'Required. A store identifier that is unique for the given merchant.',
      }),
    ),
    storeName: t.Optional(t.String({ description: 'The merchant or store name.' })),
    websiteUrl: t.Optional(t.String({ description: 'The website url for the store or merchant.' })),
  },
  { description: 'Store resource.' },
)

export const PosCustomBatchRequestEntrySchema = t.Object({
  batchId: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'An entry ID, unique within the batch request.',
    }),
  ),
  inventory: t.Optional(PosInventorySchema),
  merchantId: t.Optional(t.String({ description: 'The ID of the POS data provider.' })),
  method: t.Optional(
    t.String({
      description:
        'The method of the batch entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" - "`inventory`" - "`sale`" ',
    }),
  ),
  sale: t.Optional(PosSaleSchema),
  store: t.Optional(PosStoreSchema),
  storeCode: t.Optional(
    t.String({
      description: 'The store code. This should be set only if the method is `delete` or `get`.',
    }),
  ),
  targetMerchantId: t.Optional(
    t.String({ description: 'The ID of the account for which to get/submit data.' }),
  ),
})

export const PosCustomBatchRequestSchema = t.Object({
  entries: t.Optional(
    t.Array(PosCustomBatchRequestEntrySchema, {
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export const PosCustomBatchResponseEntrySchema = t.Object({
  batchId: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The ID of the request entry to which this entry responds.',
    }),
  ),
  errors: t.Optional(ErrorsSchema),
  inventory: t.Optional(PosInventorySchema),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#posCustomBatchResponseEntry`"',
    }),
  ),
  sale: t.Optional(PosSaleSchema),
  store: t.Optional(PosStoreSchema),
})

export const PosCustomBatchResponseSchema = t.Object({
  entries: t.Optional(
    t.Array(PosCustomBatchResponseEntrySchema, {
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#posCustomBatchResponse`".',
    }),
  ),
})

export const PosInventoryRequestSchema = t.Object({
  contentLanguage: t.Optional(
    t.String({ description: 'Required. The two-letter ISO 639-1 language code for the item.' }),
  ),
  gtin: t.Optional(t.String({ description: 'Global Trade Item Number.' })),
  itemId: t.Optional(t.String({ description: 'Required. A unique identifier for the item.' })),
  price: t.Optional(PriceSchema),
  quantity: t.Optional(t.String({ description: 'Required. The available quantity of the item.' })),
  storeCode: t.Optional(
    t.String({
      description:
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
    }),
  ),
  targetCountry: t.Optional(
    t.String({ description: 'Required. The CLDR territory code for the item.' }),
  ),
  timestamp: t.Optional(
    t.String({ description: 'Required. The inventory timestamp, in ISO 8601 format.' }),
  ),
})

export const PosInventoryResponseSchema = t.Object({
  contentLanguage: t.Optional(
    t.String({ description: 'Required. The two-letter ISO 639-1 language code for the item.' }),
  ),
  gtin: t.Optional(t.String({ description: 'Global Trade Item Number.' })),
  itemId: t.Optional(t.String({ description: 'Required. A unique identifier for the item.' })),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#posInventoryResponse`".',
    }),
  ),
  price: t.Optional(PriceSchema),
  quantity: t.Optional(t.String({ description: 'Required. The available quantity of the item.' })),
  storeCode: t.Optional(
    t.String({
      description:
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
    }),
  ),
  targetCountry: t.Optional(
    t.String({ description: 'Required. The CLDR territory code for the item.' }),
  ),
  timestamp: t.Optional(
    t.String({ description: 'Required. The inventory timestamp, in ISO 8601 format.' }),
  ),
})

export const PosListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#posListResponse`".',
    }),
  ),
  resources: t.Optional(t.Array(PosStoreSchema)),
})

export const PosSaleRequestSchema = t.Object({
  contentLanguage: t.Optional(
    t.String({ description: 'Required. The two-letter ISO 639-1 language code for the item.' }),
  ),
  gtin: t.Optional(t.String({ description: 'Global Trade Item Number.' })),
  itemId: t.Optional(t.String({ description: 'Required. A unique identifier for the item.' })),
  price: t.Optional(PriceSchema),
  quantity: t.Optional(
    t.String({
      description:
        'Required. The relative change of the available quantity. Negative for items returned.',
    }),
  ),
  saleId: t.Optional(
    t.String({ description: 'A unique ID to group items from the same sale event.' }),
  ),
  storeCode: t.Optional(
    t.String({
      description:
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
    }),
  ),
  targetCountry: t.Optional(
    t.String({ description: 'Required. The CLDR territory code for the item.' }),
  ),
  timestamp: t.Optional(
    t.String({ description: 'Required. The inventory timestamp, in ISO 8601 format.' }),
  ),
})

export const PosSaleResponseSchema = t.Object({
  contentLanguage: t.Optional(
    t.String({ description: 'Required. The two-letter ISO 639-1 language code for the item.' }),
  ),
  gtin: t.Optional(t.String({ description: 'Global Trade Item Number.' })),
  itemId: t.Optional(t.String({ description: 'Required. A unique identifier for the item.' })),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#posSaleResponse`".',
    }),
  ),
  price: t.Optional(PriceSchema),
  quantity: t.Optional(
    t.String({
      description:
        'Required. The relative change of the available quantity. Negative for items returned.',
    }),
  ),
  saleId: t.Optional(
    t.String({ description: 'A unique ID to group items from the same sale event.' }),
  ),
  storeCode: t.Optional(
    t.String({
      description:
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
    }),
  ),
  targetCountry: t.Optional(
    t.String({ description: 'Required. The CLDR territory code for the item.' }),
  ),
  timestamp: t.Optional(
    t.String({ description: 'Required. The inventory timestamp, in ISO 8601 format.' }),
  ),
})

export const PostalCodeRangeSchema = t.Object({
  postalCodeRangeBegin: t.Optional(
    t.String({
      description:
        'A postal code or a pattern of the form `prefix*` denoting the inclusive lower bound of the range defining the area. Examples values: `"94108"`, `"9410*"`, `"9*"`. Required.',
    }),
  ),
  postalCodeRangeEnd: t.Optional(
    t.String({
      description:
        'A postal code or a pattern of the form `prefix*` denoting the inclusive upper bound of the range defining the area. It must have the same length as `postalCodeRangeBegin`: if `postalCodeRangeBegin` is a postal code then `postalCodeRangeEnd` must be a postal code too; if `postalCodeRangeBegin` is a pattern then `postalCodeRangeEnd` must be a pattern with the same prefix length. Optional: if not set, then the area is defined as being all the postal codes matching `postalCodeRangeBegin`.',
    }),
  ),
})

export const PostalCodeGroupSchema = t.Object({
  country: t.Optional(
    t.String({
      description:
        'The CLDR territory code of the country the postal code group applies to. Required.',
    }),
  ),
  name: t.Optional(
    t.String({
      description: 'The name of the postal code group, referred to in headers. Required.',
    }),
  ),
  postalCodeRanges: t.Optional(
    t.Array(PostalCodeRangeSchema, { description: 'A range of postal codes. Required.' }),
  ),
})

export const PriceCompetitivenessSchema = t.Object(
  {
    benchmarkPriceCurrencyCode: t.Optional(
      t.String({ description: 'The price benchmark currency (ISO 4217 code).' }),
    ),
    benchmarkPriceMicros: t.Optional(
      t.String({
        description:
          "The latest available price benchmark in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) for the product's catalog in the benchmark country.",
      }),
    ),
    countryCode: t.Optional(
      t.String({ description: 'The country of the price benchmark (ISO 3166 code).' }),
    ),
  },
  {
    description:
      'Price competitiveness fields requested by the merchant in the query. Field values are only set if the merchant queries `PriceCompetitivenessProductView`. https://support.google.com/merchants/answer/9626903',
  },
)

export const PriceInsightsSchema = t.Object(
  {
    predictedClicksChangeFraction: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The predicted change in clicks as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in clicks.',
      }),
    ),
    predictedConversionsChangeFraction: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The predicted change in conversions as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in conversions).',
      }),
    ),
    predictedGrossProfitChangeFraction: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The predicted change in gross profit as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in gross profit.',
      }),
    ),
    predictedImpressionsChangeFraction: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The predicted change in impressions as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in impressions.',
      }),
    ),
    predictedMonthlyGrossProfitChangeCurrencyCode: t.Optional(
      t.String({
        description: 'The predicted monthly gross profit change currency (ISO 4217 code).',
      }),
    ),
    predictedMonthlyGrossProfitChangeMicros: t.Optional(
      t.String({
        description:
          'The predicted change in gross profit in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) after introducing the suggested price for a month compared to current active price.',
      }),
    ),
    suggestedPriceCurrencyCode: t.Optional(
      t.String({ description: 'The suggested price currency (ISO 4217 code).' }),
    ),
    suggestedPriceMicros: t.Optional(
      t.String({
        description:
          'The latest suggested price in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) for the product.',
      }),
    ),
  },
  {
    description:
      'Price insights fields requested by the merchant in the query. Field values are only set if the merchant queries `PriceInsightsProductView`. https://support.google.com/merchants/answer/11916926',
  },
)

export const ProductProductDetailSchema = t.Object({
  attributeName: t.Optional(t.String({ description: 'The name of the product detail.' })),
  attributeValue: t.Optional(t.String({ description: 'The value of the product detail.' })),
  sectionName: t.Optional(
    t.String({ description: 'The section header used to group a set of product details.' }),
  ),
})

export const ProductDimensionSchema = t.Object({
  unit: t.Optional(
    t.String({
      description: 'Required. The length units. Acceptable values are: - "`in`" - "`cm`" ',
    }),
  ),
  value: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Required. The length value represented as a number. The value can have a maximum precision of four decimal places.',
    }),
  ),
})

export const ProductWeightSchema = t.Object({
  unit: t.Optional(
    t.String({
      description:
        'Required. The weight unit. Acceptable values are: - "`g`" - "`kg`" - "`oz`" - "`lb`" ',
    }),
  ),
  value: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Required. The weight represented as a number. The weight can have a maximum precision of four decimal places.',
    }),
  ),
})

export const ProductShippingSchema = t.Object({
  country: t.Optional(
    t.String({ description: 'The CLDR territory code of the country to which an item will ship.' }),
  ),
  locationGroupName: t.Optional(
    t.String({
      description:
        'The location where the shipping is applicable, represented by a location group name.',
    }),
  ),
  locationId: t.Optional(
    t.String({
      description:
        'The numeric ID of a location that the shipping rate applies to as defined in the Google Ads API.',
    }),
  ),
  maxHandlingTime: t.Optional(
    t.String({
      description:
        "Maximum handling time (inclusive) between when the order is received and shipped in business days. 0 means that the order is shipped on the same day as it's received if it happens before the cut-off time. Both maxHandlingTime and maxTransitTime are required if providing shipping speeds.",
    }),
  ),
  maxTransitTime: t.Optional(
    t.String({
      description:
        "Maximum transit time (inclusive) between when the order has shipped and when it's delivered in business days. 0 means that the order is delivered on the same day as it ships. Both maxHandlingTime and maxTransitTime are required if providing shipping speeds.",
    }),
  ),
  minHandlingTime: t.Optional(
    t.String({
      description:
        "Minimum handling time (inclusive) between when the order is received and shipped in business days. 0 means that the order is shipped on the same day as it's received if it happens before the cut-off time. minHandlingTime can only be present together with maxHandlingTime; but it's not required if maxHandlingTime is present.",
    }),
  ),
  minTransitTime: t.Optional(
    t.String({
      description:
        "Minimum transit time (inclusive) between when the order has shipped and when it's delivered in business days. 0 means that the order is delivered on the same day as it ships. minTransitTime can only be present together with maxTransitTime; but it's not required if maxTransitTime is present.",
    }),
  ),
  postalCode: t.Optional(
    t.String({
      description:
        'The postal code range that the shipping rate applies to, represented by a postal code, a postal code prefix followed by a * wildcard, a range between two postal codes or two postal code prefixes of equal length.',
    }),
  ),
  price: t.Optional(PriceSchema),
  region: t.Optional(
    t.String({ description: 'The geographic region to which a shipping rate applies.' }),
  ),
  service: t.Optional(
    t.String({ description: 'A free-form description of the service class or delivery speed.' }),
  ),
})

export const ProductShippingDimensionSchema = t.Object({
  unit: t.Optional(t.String({ description: 'The unit of value.' })),
  value: t.Optional(
    t.Number({
      format: 'double',
      description: 'The dimension of the product used to calculate the shipping cost of the item.',
    }),
  ),
})

export const ProductShippingWeightSchema = t.Object({
  unit: t.Optional(t.String({ description: 'The unit of value.' })),
  value: t.Optional(
    t.Number({
      format: 'double',
      description: 'The weight of the product used to calculate the shipping cost of the item.',
    }),
  ),
})

export const ProductSubscriptionCostSchema = t.Object({
  amount: t.Optional(PriceSchema),
  period: t.Optional(t.String({ description: 'The type of subscription period.' })),
  periodLength: t.Optional(
    t.String({ description: 'The number of subscription periods the buyer has to pay.' }),
  ),
})

export const ProductTaxSchema = t.Object({
  country: t.Optional(
    t.String({
      description:
        'The country within which the item is taxed, specified as a CLDR territory code.',
    }),
  ),
  locationId: t.Optional(
    t.String({
      description:
        'The numeric ID of a location that the tax rate applies to as defined in the Google Ads API.',
    }),
  ),
  postalCode: t.Optional(
    t.String({
      description:
        'The postal code range that the tax rate applies to, represented by a ZIP code, a ZIP code prefix using * wildcard, a range between two ZIP codes or two ZIP code prefixes of equal length. Examples: 94114, 94*, 94002-95460, 94*-95*.',
    }),
  ),
  rate: t.Optional(
    t.Number({
      format: 'double',
      description: 'The percentage of tax rate that applies to the item price.',
    }),
  ),
  region: t.Optional(
    t.String({ description: 'The geographic region to which the tax rate applies.' }),
  ),
  taxShip: t.Optional(
    t.Boolean({ description: 'Should be set to true if tax is charged on shipping.' }),
  ),
})

export const ProductUnitPricingBaseMeasureSchema = t.Object({
  unit: t.Optional(t.String({ description: 'The unit of the denominator.' })),
  value: t.Optional(t.String({ description: 'The denominator of the unit price.' })),
})

export const ProductUnitPricingMeasureSchema = t.Object({
  unit: t.Optional(t.String({ description: 'The unit of the measure.' })),
  value: t.Optional(t.Number({ format: 'double', description: 'The measure of an item.' })),
})

export const ProductSchema = t.Object(
  {
    additionalImageLinks: t.Optional(
      t.Array(t.String(), { description: 'Additional URLs of images of the item.' }),
    ),
    additionalSizeType: t.Optional(
      t.String({
        description:
          'Additional cut of the item. Used together with size_type to represent combined size types for apparel items.',
      }),
    ),
    adsGrouping: t.Optional(
      t.String({
        description:
          'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
      }),
    ),
    adsLabels: t.Optional(
      t.Array(t.String(), { description: 'Similar to ads_grouping, but only works on CPC.' }),
    ),
    adsRedirect: t.Optional(
      t.String({
        description:
          'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
      }),
    ),
    adult: t.Optional(
      t.Boolean({ description: 'Should be set to true if the item is targeted towards adults.' }),
    ),
    ageGroup: t.Optional(t.String({ description: 'Target age group of the item.' })),
    availability: t.Optional(t.String({ description: 'Availability status of the item.' })),
    availabilityDate: t.Optional(
      t.String({
        description:
          'The day a pre-ordered product becomes available for delivery, in ISO 8601 format.',
      }),
    ),
    brand: t.Optional(t.String({ description: 'Brand of the item.' })),
    canonicalLink: t.Optional(
      t.String({ description: "URL for the canonical version of your item's landing page." }),
    ),
    channel: t.Optional(
      t.String({
        description:
          'Required. The item\'s channel (online or local). Acceptable values are: - "`local`" - "`online`" ',
      }),
    ),
    color: t.Optional(t.String({ description: 'Color of the item.' })),
    condition: t.Optional(t.String({ description: 'Condition or state of the item.' })),
    contentLanguage: t.Optional(
      t.String({ description: 'Required. The two-letter ISO 639-1 language code for the item.' }),
    ),
    costOfGoodsSold: t.Optional(PriceSchema),
    customAttributes: t.Optional(
      t.Array(CustomAttributeSchema, {
        description:
          'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (for example, `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
      }),
    ),
    customLabel0: t.Optional(
      t.String({
        description: 'Custom label 0 for custom grouping of items in a Shopping campaign.',
      }),
    ),
    customLabel1: t.Optional(
      t.String({
        description: 'Custom label 1 for custom grouping of items in a Shopping campaign.',
      }),
    ),
    customLabel2: t.Optional(
      t.String({
        description: 'Custom label 2 for custom grouping of items in a Shopping campaign.',
      }),
    ),
    customLabel3: t.Optional(
      t.String({
        description: 'Custom label 3 for custom grouping of items in a Shopping campaign.',
      }),
    ),
    customLabel4: t.Optional(
      t.String({
        description: 'Custom label 4 for custom grouping of items in a Shopping campaign.',
      }),
    ),
    description: t.Optional(t.String({ description: 'Description of the item.' })),
    displayAdsId: t.Optional(
      t.String({ description: 'An identifier for an item for dynamic remarketing campaigns.' }),
    ),
    displayAdsLink: t.Optional(
      t.String({
        description: "URL directly to your item's landing page for dynamic remarketing campaigns.",
      }),
    ),
    displayAdsSimilarIds: t.Optional(
      t.Array(t.String(), { description: 'Advertiser-specified recommendations.' }),
    ),
    displayAdsTitle: t.Optional(
      t.String({ description: 'Title of an item for dynamic remarketing campaigns.' }),
    ),
    displayAdsValue: t.Optional(
      t.Number({
        format: 'double',
        description: 'Offer margin for dynamic remarketing campaigns.',
      }),
    ),
    energyEfficiencyClass: t.Optional(
      t.String({
        description: 'The energy efficiency class as defined in EU directive 2010/30/EU.',
      }),
    ),
    excludedDestinations: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of destinations to exclude for this target (corresponds to cleared check boxes in Merchant Center). Products that are excluded from all destinations for more than 7 days are automatically deleted.',
      }),
    ),
    expirationDate: t.Optional(
      t.String({
        description:
          'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
      }),
    ),
    externalSellerId: t.Optional(
      t.String({
        description:
          "Required for multi-seller accounts. Use this attribute if you're a marketplace uploading products for various sellers to your multi-seller account.",
      }),
    ),
    feedLabel: t.Optional(
      t.String({
        description:
          'Feed label for the item. Either `targetCountry` or `feedLabel` is required. Must be less than or equal to 20 uppercase letters (A-Z), numbers (0-9), and dashes (-).',
      }),
    ),
    gender: t.Optional(t.String({ description: 'Target gender of the item.' })),
    googleProductCategory: t.Optional(
      t.String({
        description:
          "Google's category of the item (see [Google product taxonomy](https://support.google.com/merchants/answer/1705911)). When querying products, this field will contain the user provided value. There is currently no way to get back the auto assigned google product categories through the API.",
      }),
    ),
    gtin: t.Optional(t.String({ description: 'Global Trade Item Number (GTIN) of the item.' })),
    id: t.Optional(
      t.String({
        description:
          'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product has one of the 2 forms channel:contentLanguage: targetCountry: offerId or channel:contentLanguage:feedLabel: offerId.',
      }),
    ),
    identifierExists: t.Optional(
      t.Boolean({
        description:
          'False when the item does not have unique product identifiers appropriate to its category, such as GTIN, MPN, and brand. Required according to the Unique Product Identifier Rules for all target countries except for Canada.',
      }),
    ),
    imageLink: t.Optional(t.String({ description: 'URL of an image of the item.' })),
    includedDestinations: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`.',
      }),
    ),
    installment: t.Optional(InstallmentSchema),
    isBundle: t.Optional(
      t.Boolean({
        description:
          'Whether the item is a merchant-defined bundle. A bundle is a custom grouping of different products sold by a merchant for a single price.',
      }),
    ),
    itemGroupId: t.Optional(
      t.String({ description: 'Shared identifier for all variants of the same product.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#product`"',
      }),
    ),
    lifestyleImageLinks: t.Optional(
      t.Array(t.String(), {
        description:
          'Additional URLs of lifestyle images of the item. Used to explicitly identify images that showcase your item in a real-world context. See the Help Center article for more information.',
      }),
    ),
    link: t.Optional(
      t.String({ description: "URL directly linking to your item's page on your website." }),
    ),
    linkTemplate: t.Optional(
      t.String({ description: 'URL template for merchant hosted local storefront.' }),
    ),
    loyaltyPoints: t.Optional(LoyaltyPointsSchema),
    material: t.Optional(t.String({ description: 'The material of which the item is made.' })),
    maxEnergyEfficiencyClass: t.Optional(
      t.String({
        description: 'The energy efficiency class as defined in EU directive 2010/30/EU.',
      }),
    ),
    maxHandlingTime: t.Optional(
      t.String({ description: 'Maximal product handling time (in business days).' }),
    ),
    minEnergyEfficiencyClass: t.Optional(
      t.String({
        description: 'The energy efficiency class as defined in EU directive 2010/30/EU.',
      }),
    ),
    minHandlingTime: t.Optional(
      t.String({ description: 'Minimal product handling time (in business days).' }),
    ),
    mobileLink: t.Optional(
      t.String({
        description: "URL for the mobile-optimized version of your item's landing page.",
      }),
    ),
    mobileLinkTemplate: t.Optional(
      t.String({
        description:
          'URL template for merchant hosted local storefront optimized for mobile devices.',
      }),
    ),
    mpn: t.Optional(t.String({ description: 'Manufacturer Part Number (MPN) of the item.' })),
    multipack: t.Optional(
      t.String({
        description: 'The number of identical products in a merchant-defined multipack.',
      }),
    ),
    offerId: t.Optional(
      t.String({
        description:
          'Required. A unique identifier for the item. Leading and trailing whitespaces are stripped and multiple whitespaces are replaced by a single whitespace upon submission. Only valid unicode characters are accepted. See the products feed specification for details. *Note:* Content API methods that operate on products take the REST ID of the product, *not* this identifier.',
      }),
    ),
    pattern: t.Optional(t.String({ description: "The item's pattern (for example, polka dots)." })),
    pause: t.Optional(
      t.String({
        description:
          'Publication of this item should be temporarily paused. Acceptable values are: - "`ads`" ',
      }),
    ),
    pickupMethod: t.Optional(
      t.String({
        description:
          'The pick up option for the item. Acceptable values are: - "`buy`" - "`reserve`" - "`ship to store`" - "`not supported`" ',
      }),
    ),
    pickupSla: t.Optional(
      t.String({
        description:
          'Item store pickup timeline. Acceptable values are: - "`same day`" - "`next day`" - "`2-day`" - "`3-day`" - "`4-day`" - "`5-day`" - "`6-day`" - "`7-day`" - "`multi-week`" ',
      }),
    ),
    price: t.Optional(PriceSchema),
    productDetails: t.Optional(
      t.Array(ProductProductDetailSchema, {
        description: 'Technical specification or additional product details.',
      }),
    ),
    productHeight: t.Optional(ProductDimensionSchema),
    productHighlights: t.Optional(
      t.Array(t.String(), {
        description: 'Bullet points describing the most relevant highlights of a product.',
      }),
    ),
    productLength: t.Optional(ProductDimensionSchema),
    productTypes: t.Optional(
      t.Array(t.String(), {
        description: 'Categories of the item (formatted as in product data specification).',
      }),
    ),
    productWeight: t.Optional(ProductWeightSchema),
    productWidth: t.Optional(ProductDimensionSchema),
    promotionIds: t.Optional(t.Array(t.String(), { description: 'The unique ID of a promotion.' })),
    salePrice: t.Optional(PriceSchema),
    salePriceEffectiveDate: t.Optional(
      t.String({
        description:
          'Date range during which the item is on sale (see product data specification ).',
      }),
    ),
    sellOnGoogleQuantity: t.Optional(
      t.String({
        description:
          'The quantity of the product that is available for selling on Google. Supported only for online products.',
      }),
    ),
    shipping: t.Optional(t.Array(ProductShippingSchema, { description: 'Shipping rules.' })),
    shippingHeight: t.Optional(ProductShippingDimensionSchema),
    shippingLabel: t.Optional(
      t.String({
        description:
          'The shipping label of the product, used to group product in account-level shipping rules.',
      }),
    ),
    shippingLength: t.Optional(ProductShippingDimensionSchema),
    shippingWeight: t.Optional(ProductShippingWeightSchema),
    shippingWidth: t.Optional(ProductShippingDimensionSchema),
    shoppingAdsExcludedCountries: t.Optional(
      t.Array(t.String(), {
        description:
          'List of country codes (ISO 3166-1 alpha-2) to exclude the offer from Shopping Ads destination. Countries from this list are removed from countries configured in MC feed settings.',
      }),
    ),
    sizeSystem: t.Optional(
      t.String({
        description: 'System in which the size is specified. Recommended for apparel items.',
      }),
    ),
    sizeType: t.Optional(
      t.String({ description: 'The cut of the item. Recommended for apparel items.' }),
    ),
    sizes: t.Optional(
      t.Array(t.String(), {
        description:
          'Size of the item. Only one value is allowed. For variants with different sizes, insert a separate product for each size with the same `itemGroupId` value (see size definition).',
      }),
    ),
    source: t.Optional(
      t.String({
        description:
          'The source of the offer, that is, how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
      }),
    ),
    subscriptionCost: t.Optional(ProductSubscriptionCostSchema),
    targetCountry: t.Optional(
      t.String({
        description: "Required. The CLDR territory code for the item's country of sale.",
      }),
    ),
    taxCategory: t.Optional(
      t.String({
        description:
          'The tax category of the product, used to configure detailed tax nexus in account-level tax settings.',
      }),
    ),
    taxes: t.Optional(t.Array(ProductTaxSchema, { description: 'Tax information.' })),
    title: t.Optional(t.String({ description: 'Title of the item.' })),
    transitTimeLabel: t.Optional(
      t.String({
        description:
          'The transit time label of the product, used to group product in account-level transit time tables.',
      }),
    ),
    unitPricingBaseMeasure: t.Optional(ProductUnitPricingBaseMeasureSchema),
    unitPricingMeasure: t.Optional(ProductUnitPricingMeasureSchema),
  },
  {
    description:
      ' Required product attributes are primarily defined by the product data specification. See the Product Data Specification Help Center article for information. Product data. After inserting, updating, or deleting a product, it may take several minutes before changes take effect.',
  },
)

export const ProductClusterSchema = t.Object(
  {
    brand: t.Optional(t.String({ description: 'Brand of the product cluster.' })),
    brandInventoryStatus: t.Optional(
      t.UnionEnum(
        ['INVENTORY_STATUS_UNSPECIFIED', 'IN_STOCK', 'OUT_OF_STOCK', 'NOT_IN_INVENTORY'],
        {
          description:
            "Tells if there is at least one product of the brand currently `IN_STOCK` in your product feed across multiple countries, all products are `OUT_OF_STOCK` in your product feed, or `NOT_IN_INVENTORY`. The field doesn't take the Best Sellers report country filter into account.",
          default: undefined,
        },
      ),
    ),
    categoryL1: t.Optional(
      t.String({
        description:
          "Product category (1st level) of the product cluster, represented in Google's product taxonomy.",
      }),
    ),
    categoryL2: t.Optional(
      t.String({
        description:
          "Product category (2nd level) of the product cluster, represented in Google's product taxonomy.",
      }),
    ),
    categoryL3: t.Optional(
      t.String({
        description:
          "Product category (3rd level) of the product cluster, represented in Google's product taxonomy.",
      }),
    ),
    categoryL4: t.Optional(
      t.String({
        description:
          "Product category (4th level) of the product cluster, represented in Google's product taxonomy.",
      }),
    ),
    categoryL5: t.Optional(
      t.String({
        description:
          "Product category (5th level) of the product cluster, represented in Google's product taxonomy.",
      }),
    ),
    inventoryStatus: t.Optional(
      t.UnionEnum(
        ['INVENTORY_STATUS_UNSPECIFIED', 'IN_STOCK', 'OUT_OF_STOCK', 'NOT_IN_INVENTORY'],
        {
          description:
            "Tells whether the product cluster is `IN_STOCK` in your product feed across multiple countries, `OUT_OF_STOCK` in your product feed, or `NOT_IN_INVENTORY` at all. The field doesn't take the Best Sellers report country filter into account.",
          default: undefined,
        },
      ),
    ),
    title: t.Optional(t.String({ description: 'Title of the product cluster.' })),
    variantGtins: t.Optional(
      t.Array(t.String(), { description: 'GTINs of example variants of the product cluster.' }),
    ),
  },
  {
    description:
      "Product cluster fields. A product cluster is a grouping for different offers that represent the same product. Values are only set for fields requested explicitly in the request's search query.",
  },
)

export const ProductDeliveryTimeAreaDeliveryTimeDeliveryTimeSchema = t.Object(
  {
    maxHandlingTimeDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. The maximum number of business days (inclusive) between when an order is placed and when the product ships. If a product ships in the same day, set this value to 0.',
      }),
    ),
    maxTransitTimeDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. The maximum number of business days (inclusive) between when the product ships and when the product is delivered.',
      }),
    ),
    minHandlingTimeDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. The minimum number of business days (inclusive) between when an order is placed and when the product ships. If a product ships in the same day, set this value to 0.',
      }),
    ),
    minTransitTimeDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. The minimum number of business days (inclusive) between when the product ships and when the product is delivered.',
      }),
    ),
  },
  { description: 'A delivery time for this product.' },
)

export const ProductDeliveryTimeAreaDeliveryTimeSchema = t.Object(
  {
    deliveryArea: t.Optional(DeliveryAreaSchema),
    deliveryTime: t.Optional(ProductDeliveryTimeAreaDeliveryTimeDeliveryTimeSchema),
  },
  { description: 'A pairing of `DeliveryArea` associated with a `DeliveryTime` for this product.' },
)

export const ProductIdSchema = t.Object(
  {
    productId: t.Optional(
      t.String({
        description:
          'The Content API ID of the product, in the form `channel:contentLanguage:targetCountry:offerId`.',
      }),
    ),
  },
  { description: 'The Content API ID of the product.' },
)

export const ProductDeliveryTimeSchema = t.Object(
  {
    areaDeliveryTimes: t.Optional(
      t.Array(ProductDeliveryTimeAreaDeliveryTimeSchema, {
        description:
          'Required. A set of associations between `DeliveryArea` and `DeliveryTime` entries. The total number of `areaDeliveryTimes` can be at most 100.',
      }),
    ),
    productId: t.Optional(ProductIdSchema),
  },
  {
    description:
      'The estimated days to deliver a product after an order is placed. Only authorized shipping signals partners working with a merchant can use this resource. Merchants should use the [`products`](https://developers.google.com/shopping-content/reference/rest/v2.1/products#productshipping) resource instead.',
  },
)

export const ProductStatusDestinationStatusSchema = t.Object({
  approvedCountries: t.Optional(
    t.Array(t.String(), {
      description: 'List of country codes (ISO 3166-1 alpha-2) where the offer is approved.',
    }),
  ),
  destination: t.Optional(t.String({ description: 'The name of the destination' })),
  disapprovedCountries: t.Optional(
    t.Array(t.String(), {
      description: 'List of country codes (ISO 3166-1 alpha-2) where the offer is disapproved.',
    }),
  ),
  pendingCountries: t.Optional(
    t.Array(t.String(), {
      description:
        'List of country codes (ISO 3166-1 alpha-2) where the offer is pending approval.',
    }),
  ),
  status: t.Optional(
    t.String({ description: 'Destination approval status in `targetCountry` of the offer.' }),
  ),
})

export const ProductStatusItemLevelIssueSchema = t.Object({
  applicableCountries: t.Optional(
    t.Array(t.String(), {
      description: 'List of country codes (ISO 3166-1 alpha-2) where issue applies to the offer.',
    }),
  ),
  attributeName: t.Optional(
    t.String({
      description: "The attribute's name, if the issue is caused by a single attribute.",
    }),
  ),
  code: t.Optional(t.String({ description: 'The error code of the issue.' })),
  description: t.Optional(t.String({ description: 'A short issue description in English.' })),
  destination: t.Optional(t.String({ description: 'The destination the issue applies to.' })),
  detail: t.Optional(t.String({ description: 'A detailed issue description in English.' })),
  documentation: t.Optional(
    t.String({ description: 'The URL of a web page to help with resolving this issue.' }),
  ),
  resolution: t.Optional(
    t.String({ description: 'Whether the issue can be resolved by the merchant.' }),
  ),
  servability: t.Optional(
    t.String({ description: 'How this issue affects serving of the offer.' }),
  ),
})

export const ProductStatusSchema = t.Object(
  {
    creationDate: t.Optional(
      t.String({ description: 'Date on which the item has been created, in ISO 8601 format.' }),
    ),
    destinationStatuses: t.Optional(
      t.Array(ProductStatusDestinationStatusSchema, {
        description: 'The intended destinations for the product.',
      }),
    ),
    googleExpirationDate: t.Optional(
      t.String({
        description: 'Date on which the item expires in Google Shopping, in ISO 8601 format.',
      }),
    ),
    itemLevelIssues: t.Optional(
      t.Array(ProductStatusItemLevelIssueSchema, {
        description: 'A list of all issues associated with the product.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#productStatus`"',
      }),
    ),
    lastUpdateDate: t.Optional(
      t.String({
        description: 'Date on which the item has been last updated, in ISO 8601 format.',
      }),
    ),
    link: t.Optional(t.String({ description: 'The link to the product.' })),
    productId: t.Optional(
      t.String({ description: 'The ID of the product for which status is reported.' }),
    ),
    title: t.Optional(t.String({ description: 'The title of the product.' })),
  },
  {
    description:
      'The status of a product, that is, information about a product computed asynchronously.',
  },
)

export const ProductViewItemIssueItemIssueTypeSchema = t.Object(
  {
    canonicalAttribute: t.Optional(
      t.String({ description: 'Canonical attribute name for attribute-specific issues.' }),
    ),
  },
  { description: 'Type of the item issue.' },
)

export const ProductViewItemIssueIssueSeverityPerDestinationSchema = t.Object(
  {
    demotedCountries: t.Optional(
      t.Array(t.String(), { description: 'List of demoted countries in the destination.' }),
    ),
    destination: t.Optional(t.String({ description: 'Issue destination.' })),
    disapprovedCountries: t.Optional(
      t.Array(t.String(), { description: 'List of disapproved countries in the destination.' }),
    ),
  },
  { description: 'Issue severity for all affected regions in a destination.' },
)

export const ProductViewItemIssueItemIssueSeveritySchema = t.Object(
  {
    aggregatedSeverity: t.Optional(
      t.UnionEnum(['AGGREGATED_ISSUE_SEVERITY_UNSPECIFIED', 'DISAPPROVED', 'DEMOTED', 'PENDING'], {
        description: 'Severity of an issue aggregated for destination.',
        default: undefined,
      }),
    ),
    severityPerDestination: t.Optional(
      t.Array(ProductViewItemIssueIssueSeverityPerDestinationSchema, {
        description: 'Item issue severity for every destination.',
      }),
    ),
  },
  { description: 'Severity of an issue per destination in a region, and aggregated severity.' },
)

export const ProductViewItemIssueSchema = t.Object(
  {
    issueType: t.Optional(ProductViewItemIssueItemIssueTypeSchema),
    resolution: t.Optional(
      t.UnionEnum(['UNKNOWN', 'MERCHANT_ACTION', 'PENDING_PROCESSING'], {
        description: 'Item issue resolution.',
        default: undefined,
      }),
    ),
    severity: t.Optional(ProductViewItemIssueItemIssueSeveritySchema),
  },
  { description: 'Item issue associated with the product.' },
)

export const ProductViewSchema = t.Object(
  {
    aggregatedDestinationStatus: t.Optional(
      t.UnionEnum(
        [
          'AGGREGATED_STATUS_UNSPECIFIED',
          'NOT_ELIGIBLE_OR_DISAPPROVED',
          'PENDING',
          'ELIGIBLE_LIMITED',
          'ELIGIBLE',
        ],
        { description: 'Aggregated destination status.', default: undefined },
      ),
    ),
    availability: t.Optional(t.String({ description: 'Availability of the product.' })),
    brand: t.Optional(t.String({ description: 'Brand of the product.' })),
    categoryL1: t.Optional(
      t.String({
        description:
          "First level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
      }),
    ),
    categoryL2: t.Optional(
      t.String({
        description:
          "Second level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
      }),
    ),
    categoryL3: t.Optional(
      t.String({
        description:
          "Third level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
      }),
    ),
    categoryL4: t.Optional(
      t.String({
        description:
          "Fourth level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
      }),
    ),
    categoryL5: t.Optional(
      t.String({
        description:
          "Fifth level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
      }),
    ),
    channel: t.Optional(
      t.UnionEnum(['CHANNEL_UNSPECIFIED', 'LOCAL', 'ONLINE'], {
        description: 'Channel of the product (online versus local).',
        default: undefined,
      }),
    ),
    condition: t.Optional(t.String({ description: 'Condition of the product.' })),
    creationTime: t.Optional(
      t.String({ description: 'The time the merchant created the product in timestamp seconds.' }),
    ),
    currencyCode: t.Optional(
      t.String({
        description:
          'Product price currency code (for example, ISO 4217). Absent if product price is not available.',
      }),
    ),
    expirationDate: t.Optional(DateSchema),
    gtin: t.Optional(t.Array(t.String(), { description: 'GTIN of the product.' })),
    id: t.Optional(
      t.String({
        description:
          'The REST ID of the product, in the form of channel:contentLanguage:targetCountry:offerId. Content API methods that operate on products take this as their productId parameter. Should always be included in the SELECT clause.',
      }),
    ),
    itemGroupId: t.Optional(
      t.String({
        description: 'Item group ID provided by the merchant for grouping variants together.',
      }),
    ),
    itemIssues: t.Optional(
      t.Array(ProductViewItemIssueSchema, { description: 'List of item issues for the product.' }),
    ),
    languageCode: t.Optional(
      t.String({ description: 'Language code of the product in BCP 47 format.' }),
    ),
    offerId: t.Optional(t.String({ description: 'Merchant-provided id of the product.' })),
    priceMicros: t.Optional(
      t.String({
        description:
          'Product price specified as micros (1 millionth of a standard unit, 1 USD = 1000000 micros) in the product currency. Absent in case the information about the price of the product is not available.',
      }),
    ),
    productTypeL1: t.Optional(
      t.String({
        description:
          "First level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
      }),
    ),
    productTypeL2: t.Optional(
      t.String({
        description:
          "Second level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
      }),
    ),
    productTypeL3: t.Optional(
      t.String({
        description:
          "Third level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
      }),
    ),
    productTypeL4: t.Optional(
      t.String({
        description:
          "Fourth level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
      }),
    ),
    productTypeL5: t.Optional(
      t.String({
        description:
          "Fifth level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
      }),
    ),
    shippingLabel: t.Optional(
      t.String({ description: 'The normalized shipping label specified in the feed' }),
    ),
    title: t.Optional(t.String({ description: 'Title of the product.' })),
  },
  {
    description:
      "Product fields. Values are only set for fields requested explicitly in the request's search query.",
  },
)

export const ProductsCustomBatchRequestEntrySchema = t.Object(
  {
    batchId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'An entry ID, unique within the batch request.',
      }),
    ),
    feedId: t.Optional(
      t.String({
        description:
          'The Content API Supplemental Feed ID. If present then product insertion or deletion applies to a supplemental feed instead of primary Content API feed.',
      }),
    ),
    merchantId: t.Optional(t.String({ description: 'The ID of the managing account.' })),
    method: t.Optional(
      t.String({
        description:
          'The method of the batch entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" - "`update`" ',
      }),
    ),
    product: t.Optional(ProductSchema),
    productId: t.Optional(
      t.String({
        description:
          'The ID of the product to get or mutate. Only defined if the method is `get`, `delete`, or `update`.',
      }),
    ),
    updateMask: t.Optional(
      t.String({
        description:
          'The comma-separated list of product attributes to be updated. Example: `"title,salePrice"`. Attributes specified in the update mask without a value specified in the body will be deleted from the product. *You must specify the update mask to delete attributes.* Only top-level product attributes can be updated. If not defined, product attributes with set values will be updated and other attributes will stay unchanged. Only defined if the method is `update`.',
      }),
    ),
  },
  { description: 'A batch entry encoding a single non-batch products request.' },
)

export const ProductsCustomBatchRequestSchema = t.Object({
  entries: t.Optional(
    t.Array(ProductsCustomBatchRequestEntrySchema, {
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export const ProductsCustomBatchResponseEntrySchema = t.Object(
  {
    batchId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The ID of the request entry this entry responds to.',
      }),
    ),
    errors: t.Optional(ErrorsSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#productsCustomBatchResponseEntry`"',
      }),
    ),
    product: t.Optional(ProductSchema),
  },
  { description: 'A batch entry encoding a single non-batch products response.' },
)

export const ProductsCustomBatchResponseSchema = t.Object({
  entries: t.Optional(
    t.Array(ProductsCustomBatchResponseEntrySchema, {
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#productsCustomBatchResponse`".',
    }),
  ),
})

export const ProductsListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#productsListResponse`".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of products.' }),
  ),
  resources: t.Optional(t.Array(ProductSchema)),
})

export const ProductstatusesCustomBatchRequestEntrySchema = t.Object(
  {
    batchId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'An entry ID, unique within the batch request.',
      }),
    ),
    destinations: t.Optional(
      t.Array(t.String(), {
        description:
          'If set, only issues for the specified destinations are returned, otherwise only issues for the Shopping destination.',
      }),
    ),
    includeAttributes: t.Optional(
      t.Boolean({
        description:
          'Deprecated: Setting this field has no effect and attributes are never included.',
      }),
    ),
    merchantId: t.Optional(t.String({ description: 'The ID of the managing account.' })),
    method: t.Optional(
      t.String({ description: 'The method of the batch entry. Acceptable values are: - "`get`" ' }),
    ),
    productId: t.Optional(t.String({ description: 'The ID of the product whose status to get.' })),
  },
  { description: 'A batch entry encoding a single non-batch productstatuses request.' },
)

export const ProductstatusesCustomBatchRequestSchema = t.Object({
  entries: t.Optional(
    t.Array(ProductstatusesCustomBatchRequestEntrySchema, {
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export const ProductstatusesCustomBatchResponseEntrySchema = t.Object(
  {
    batchId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The ID of the request entry this entry responds to.',
      }),
    ),
    errors: t.Optional(ErrorsSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#productstatusesCustomBatchResponseEntry`"',
      }),
    ),
    productStatus: t.Optional(ProductStatusSchema),
  },
  { description: 'A batch entry encoding a single non-batch productstatuses response.' },
)

export const ProductstatusesCustomBatchResponseSchema = t.Object({
  entries: t.Optional(
    t.Array(ProductstatusesCustomBatchResponseEntrySchema, {
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#productstatusesCustomBatchResponse`".',
    }),
  ),
})

export const ProductstatusesListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#productstatusesListResponse`".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of products statuses.' }),
  ),
  resources: t.Optional(t.Array(ProductStatusSchema)),
})

export const TimePeriodSchema = t.Object(
  {
    endTime: t.Optional(t.String({ description: 'The ending timestamp.' })),
    startTime: t.Optional(t.String({ description: 'The starting timestamp.' })),
  },
  { description: 'A message that represents a time period.' },
)

export const PromotionPromotionStatusDestinationStatusSchema = t.Object(
  {
    destination: t.Optional(t.String({ description: 'The name of the destination.' })),
    status: t.Optional(
      t.UnionEnum(
        ['STATE_UNSPECIFIED', 'IN_REVIEW', 'REJECTED', 'LIVE', 'STOPPED', 'EXPIRED', 'PENDING'],
        { description: 'The status for the specified destination.', default: undefined },
      ),
    ),
  },
  { description: 'The destination status of the promotion.' },
)

export const PromotionPromotionStatusPromotionIssueSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'Code of the issue.' })),
    detail: t.Optional(t.String({ description: 'Explanation of the issue.' })),
  },
  { description: 'The issue associated with the promotion.' },
)

export const PromotionPromotionStatusSchema = t.Object(
  {
    creationDate: t.Optional(
      t.String({
        description:
          'Date on which the promotion has been created in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
      }),
    ),
    destinationStatuses: t.Optional(
      t.Array(PromotionPromotionStatusDestinationStatusSchema, {
        description: 'The intended destinations for the promotion.',
      }),
    ),
    lastUpdateDate: t.Optional(
      t.String({
        description:
          'Date on which the promotion status has been last updated in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
      }),
    ),
    promotionIssue: t.Optional(
      t.Array(PromotionPromotionStatusPromotionIssueSchema, {
        description: 'A list of issues associated with the promotion.',
      }),
    ),
  },
  { description: 'The status of the promotion.' },
)

export const PromotionSchema = t.Object(
  {
    brand: t.Optional(
      t.Array(t.String(), { description: 'Product filter by brand for the promotion.' }),
    ),
    brandExclusion: t.Optional(
      t.Array(t.String(), { description: 'Product filter by brand exclusion for the promotion.' }),
    ),
    contentLanguage: t.Optional(
      t.String({
        description:
          'Required. The content language used as part of the unique identifier. `en` content language is available for all target countries. `fr` content language is available for `CA` and `FR` target countries. `de` content language is available for `DE` target country. `nl` content language is available for `NL` target country. `it` content language is available for `IT` target country. `pt` content language is available for `BR` target country. `ja` content language is available for `JP` target country. `ko` content language is available for `KR` target country.',
      }),
    ),
    couponValueType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Required. Coupon value type for the promotion.', default: undefined },
      ),
    ),
    freeGiftDescription: t.Optional(
      t.String({ description: 'Free gift description for the promotion.' }),
    ),
    freeGiftItemId: t.Optional(t.String({ description: 'Free gift item ID for the promotion.' })),
    freeGiftValue: t.Optional(PriceAmountSchema),
    genericRedemptionCode: t.Optional(
      t.String({
        description:
          'Generic redemption code for the promotion. To be used with the `offerType` field.',
      }),
    ),
    getThisQuantityDiscounted: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of items discounted in the promotion.',
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        description:
          'Required. Output only. The REST promotion ID to uniquely identify the promotion. Content API methods that operate on promotions take this as their `promotionId` parameter. The REST ID for a promotion is of the form channel:contentLanguage:targetCountry:promotionId The `channel` field has a value of `"online"`, `"in_store"`, or `"online_in_store"`.',
        readOnly: true,
      }),
    ),
    itemGroupId: t.Optional(
      t.Array(t.String(), { description: 'Product filter by item group ID for the promotion.' }),
    ),
    itemGroupIdExclusion: t.Optional(
      t.Array(t.String(), {
        description: 'Product filter by item group ID exclusion for the promotion.',
      }),
    ),
    itemId: t.Optional(
      t.Array(t.String(), { description: 'Product filter by item ID for the promotion.' }),
    ),
    itemIdExclusion: t.Optional(
      t.Array(t.String(), {
        description: 'Product filter by item ID exclusion for the promotion.',
      }),
    ),
    limitQuantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum purchase quantity for the promotion.',
      }),
    ),
    limitValue: t.Optional(PriceAmountSchema),
    longTitle: t.Optional(t.String({ description: 'Required. Long title for the promotion.' })),
    minimumPurchaseAmount: t.Optional(PriceAmountSchema),
    minimumPurchaseQuantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimum purchase quantity for the promotion.',
      }),
    ),
    moneyBudget: t.Optional(PriceAmountSchema),
    moneyOffAmount: t.Optional(PriceAmountSchema),
    offerType: t.Optional(
      t.UnionEnum(['OFFER_TYPE_UNSPECIFIED', 'NO_CODE', 'GENERIC_CODE'], {
        description: 'Required. Type of the promotion.',
        default: undefined,
      }),
    ),
    orderLimit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Order limit for the promotion.',
      }),
    ),
    percentOff: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The percentage discount offered in the promotion.',
      }),
    ),
    productApplicability: t.Optional(
      t.UnionEnum(['PRODUCT_APPLICABILITY_UNSPECIFIED', 'ALL_PRODUCTS', 'SPECIFIC_PRODUCTS'], {
        description:
          'Required. Applicability of the promotion to either all products or only specific products.',
        default: undefined,
      }),
    ),
    productType: t.Optional(
      t.Array(t.String(), { description: 'Product filter by product type for the promotion.' }),
    ),
    productTypeExclusion: t.Optional(
      t.Array(t.String(), {
        description: 'Product filter by product type exclusion for the promotion.',
      }),
    ),
    promotionDestinationIds: t.Optional(
      t.Array(t.String(), { description: 'Destination ID for the promotion.' }),
    ),
    promotionDisplayDates: t.Optional(
      t.String({
        description:
          'String representation of the promotion display dates. Deprecated. Use `promotion_display_time_period` instead.',
      }),
    ),
    promotionDisplayTimePeriod: t.Optional(TimePeriodSchema),
    promotionEffectiveDates: t.Optional(
      t.String({
        description:
          'String representation of the promotion effective dates. Deprecated. Use `promotion_effective_time_period` instead.',
      }),
    ),
    promotionEffectiveTimePeriod: t.Optional(TimePeriodSchema),
    promotionId: t.Optional(
      t.String({
        description: 'Required. The user provided promotion ID to uniquely identify the promotion.',
      }),
    ),
    promotionStatus: t.ReadonlyOptional(PromotionPromotionStatusSchema),
    promotionUrl: t.Optional(
      t.String({
        description:
          "URL to the page on the merchant's site where the promotion shows. Local Inventory ads promotions throw an error if no promo url is included. URL is used to confirm that the promotion is valid and can be redeemed.",
      }),
    ),
    redemptionChannel: t.Optional(
      t.Array(
        t.UnionEnum(['REDEMPTION_CHANNEL_UNSPECIFIED', 'IN_STORE', 'ONLINE'], {
          default: undefined,
        }),
        {
          description:
            'Required. Redemption channel for the promotion. At least one channel is required.',
        },
      ),
    ),
    shippingServiceNames: t.Optional(
      t.Array(t.String(), { description: 'Shipping service names for the promotion.' }),
    ),
    storeApplicability: t.Optional(
      t.UnionEnum(['STORE_APPLICABILITY_UNSPECIFIED', 'ALL_STORES', 'SPECIFIC_STORES'], {
        description:
          'Whether the promotion applies to all stores, or only specified stores. Local Inventory ads promotions throw an error if no store applicability is included. An INVALID_ARGUMENT error is thrown if store_applicability is set to ALL_STORES and store_code or score_code_exclusion is set to a value.',
        default: undefined,
      }),
    ),
    storeCode: t.Optional(
      t.Array(t.String(), { description: 'Store codes to include for the promotion.' }),
    ),
    storeCodeExclusion: t.Optional(
      t.Array(t.String(), { description: 'Store codes to exclude for the promotion.' }),
    ),
    targetCountry: t.Optional(
      t.String({
        description:
          'Required. The target country used as part of the unique identifier. Can be `AU`, `CA`, `DE`, `FR`, `GB`, `IN`, `US`, `BR`, `ES`, `NL`, `JP`, `IT` or `KR`.',
      }),
    ),
  },
  {
    description:
      'Represents a promotion. See the following articles for more details. * [Promotions feed specification](https://support.google.com/merchants/answer/2906014) * [Local promotions feed specification](https://support.google.com/merchants/answer/10146130) * [Promotions on Buy on Google product data specification](https://support.google.com/merchants/answer/9173673)',
  },
)

export const PubsubNotificationSettingsSchema = t.Object(
  {
    cloudTopicName: t.Optional(
      t.String({ description: 'Cloud pub/sub topic to which notifications are sent (read-only).' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#pubsubNotificationSettings`"',
      }),
    ),
    registeredEvents: t.Optional(
      t.Array(t.String(), {
        description: 'List of event types. Acceptable values are: - "`orderPendingShipment`" ',
      }),
    ),
  },
  {
    description:
      'Settings for Pub/Sub notifications, all methods require that the caller is a direct user of the merchant center account.',
  },
)

export const ValueSchema = t.Object(
  {
    carrierRateName: t.Optional(
      t.String({
        description:
          'The name of a carrier rate referring to a carrier rate defined in the same rate group. Can only be set if all other fields are not set.',
      }),
    ),
    flatRate: t.Optional(PriceSchema),
    noShipping: t.Optional(
      t.Boolean({
        description:
          "If true, then the product can't ship. Must be true when set, can only be set if all other fields are not set.",
      }),
    ),
    pricePercentage: t.Optional(
      t.String({
        description:
          'A percentage of the price represented as a number in decimal notation (for example, `"5.4"`). Can only be set if all other fields are not set.',
      }),
    ),
    subtableName: t.Optional(
      t.String({
        description:
          'The name of a subtable. Can only be set in table cells (not for single values), and only if all other fields are not set.',
      }),
    ),
  },
  {
    description:
      "The single value of a rate group or the value of a rate group table's cell. Exactly one of `noShipping`, `flatRate`, `pricePercentage`, `carrierRateName`, `subtableName` must be set.",
  },
)

export const RowSchema = t.Object({
  cells: t.Optional(
    t.Array(ValueSchema, {
      description:
        'The list of cells that constitute the row. Must have the same length as `columnHeaders` for two-dimensional tables, a length of 1 for one-dimensional tables. Required.',
    }),
  ),
})

export const TableSchema = t.Object({
  columnHeaders: t.Optional(HeadersSchema),
  name: t.Optional(
    t.String({
      description: 'Name of the table. Required for subtables, ignored for the main table.',
    }),
  ),
  rowHeaders: t.Optional(HeadersSchema),
  rows: t.Optional(
    t.Array(RowSchema, {
      description:
        'The list of rows that constitute the table. Must have the same length as `rowHeaders`. Required.',
    }),
  ),
})

export const RateGroupSchema = t.Object({
  applicableShippingLabels: t.Optional(
    t.Array(t.String(), {
      description:
        'A list of shipping labels defining the products to which this rate group applies to. This is a disjunction: only one of the labels has to match for the rate group to apply. May only be empty for the last rate group of a service. Required.',
    }),
  ),
  carrierRates: t.Optional(
    t.Array(CarrierRateSchema, {
      description:
        'A list of carrier rates that can be referred to by `mainTable` or `singleValue`.',
    }),
  ),
  mainTable: t.Optional(TableSchema),
  name: t.Optional(
    t.String({
      description:
        'Name of the rate group. Optional. If set has to be unique within shipping service.',
    }),
  ),
  singleValue: t.Optional(ValueSchema),
  subtables: t.Optional(
    t.Array(TableSchema, {
      description:
        'A list of subtables referred to by `mainTable`. Can only be set if `mainTable` is set.',
    }),
  ),
})

export const RegionalInventorySchema = t.Object(
  {
    availability: t.Optional(t.String({ description: 'The availability of the product.' })),
    customAttributes: t.Optional(
      t.Array(CustomAttributeSchema, {
        description:
          'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#regionalInventory`".',
      }),
    ),
    price: t.Optional(PriceSchema),
    regionId: t.Optional(t.String({ description: 'The ID uniquely identifying each region.' })),
    salePrice: t.Optional(PriceSchema),
    salePriceEffectiveDate: t.Optional(
      t.String({
        description:
          "A date range represented by a pair of ISO 8601 dates separated by a space, comma, or slash. Both dates might be specified as 'null' if undecided.",
      }),
    ),
  },
  {
    description:
      'Regional inventory resource. contains the regional name and all attributes which are overridden for the specified region.',
  },
)

export const RegionalinventoryCustomBatchRequestEntrySchema = t.Object(
  {
    batchId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'An entry ID, unique within the batch request.',
      }),
    ),
    merchantId: t.Optional(t.String({ description: 'The ID of the managing account.' })),
    method: t.Optional(
      t.String({
        description: 'Method of the batch request entry. Acceptable values are: - "`insert`" ',
      }),
    ),
    productId: t.Optional(
      t.String({
        description: 'The ID of the product for which to update price and availability.',
      }),
    ),
    regionalInventory: t.Optional(RegionalInventorySchema),
  },
  { description: 'A batch entry encoding a single non-batch regional inventory request.' },
)

export const RegionalinventoryCustomBatchRequestSchema = t.Object({
  entries: t.Optional(
    t.Array(RegionalinventoryCustomBatchRequestEntrySchema, {
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export const RegionalinventoryCustomBatchResponseEntrySchema = t.Object(
  {
    batchId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The ID of the request entry this entry responds to.',
      }),
    ),
    errors: t.Optional(ErrorsSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#regionalinventoryCustomBatchResponseEntry`".',
      }),
    ),
    regionalInventory: t.Optional(RegionalInventorySchema),
  },
  { description: 'A batch entry encoding a single non-batch regional inventory response.' },
)

export const RegionalinventoryCustomBatchResponseSchema = t.Object({
  entries: t.Optional(
    t.Array(RegionalinventoryCustomBatchResponseEntrySchema, {
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#regionalinventoryCustomBatchResponse`".',
    }),
  ),
})

export const ReportInteractionRequestSchema = t.Object(
  {
    interactionType: t.Optional(
      t.UnionEnum(['INTERACTION_TYPE_UNSPECIFIED', 'INTERACTION_CLICK'], {
        description:
          'Required. Type of the interaction that is reported, for example INTERACTION_CLICK.',
        default: undefined,
      }),
    ),
    responseToken: t.Optional(
      t.String({
        description: 'Required. Token of the response when recommendation was returned.',
      }),
    ),
    subtype: t.Optional(
      t.String({
        description:
          'Optional. Subtype of the recommendations this interaction happened on. This field must be set only to the value that is returned by {@link `RecommendationsService.GenerateRecommendations`} call.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Required. Type of the recommendations on which this interaction happened. This field must be set only to the value that is returned by {@link `GenerateRecommendationsResponse`} call.',
      }),
    ),
  },
  { description: 'Request to report interactions on a recommendation.' },
)

export const SegmentsSchema = t.Object(
  {
    brand: t.Optional(t.String({ description: 'Brand of the product.' })),
    categoryL1: t.Optional(
      t.String({
        description:
          "[Product category (1st level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
      }),
    ),
    categoryL2: t.Optional(
      t.String({
        description:
          "[Product category (2nd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
      }),
    ),
    categoryL3: t.Optional(
      t.String({
        description:
          "[Product category (3rd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
      }),
    ),
    categoryL4: t.Optional(
      t.String({
        description:
          "[Product category (4th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
      }),
    ),
    categoryL5: t.Optional(
      t.String({
        description:
          "[Product category (5th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
      }),
    ),
    currencyCode: t.Optional(
      t.String({
        description:
          'Currency in which price metrics are represented, for example, if you select `ordered_item_sales_micros`, the returned value will be represented by this currency.',
      }),
    ),
    customLabel0: t.Optional(
      t.String({ description: 'Custom label 0 for custom grouping of products.' }),
    ),
    customLabel1: t.Optional(
      t.String({ description: 'Custom label 1 for custom grouping of products.' }),
    ),
    customLabel2: t.Optional(
      t.String({ description: 'Custom label 2 for custom grouping of products.' }),
    ),
    customLabel3: t.Optional(
      t.String({ description: 'Custom label 3 for custom grouping of products.' }),
    ),
    customLabel4: t.Optional(
      t.String({ description: 'Custom label 4 for custom grouping of products.' }),
    ),
    customerCountryCode: t.Optional(
      t.String({
        description:
          "Code of the country where the customer is located at the time of the event. Represented in the ISO 3166 format. If the customer country cannot be determined, a special 'ZZ' code is returned.",
      }),
    ),
    date: t.Optional(DateSchema),
    offerId: t.Optional(t.String({ description: 'Merchant-provided id of the product.' })),
    productTypeL1: t.Optional(
      t.String({
        description:
          "[Product type (1st level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
      }),
    ),
    productTypeL2: t.Optional(
      t.String({
        description:
          "[Product type (2nd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
      }),
    ),
    productTypeL3: t.Optional(
      t.String({
        description:
          "[Product type (3rd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
      }),
    ),
    productTypeL4: t.Optional(
      t.String({
        description:
          "[Product type (4th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
      }),
    ),
    productTypeL5: t.Optional(
      t.String({
        description:
          "[Product type (5th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
      }),
    ),
    program: t.Optional(
      t.UnionEnum(
        [
          'PROGRAM_UNSPECIFIED',
          'SHOPPING_ADS',
          'FREE_PRODUCT_LISTING',
          'FREE_LOCAL_PRODUCT_LISTING',
          'BUY_ON_GOOGLE_LISTING',
        ],
        {
          description: 'Program to which metrics apply, for example, Free Product Listing.',
          default: undefined,
        },
      ),
    ),
    title: t.Optional(t.String({ description: 'Title of the product.' })),
    week: t.Optional(DateSchema),
  },
  {
    description:
      "Dimensions according to which metrics are segmented in the response. Values of product dimensions, such as `offer_id`, reflect the state of a product at the time of the corresponding event, for example, impression or order. Segment fields cannot be selected in queries without also selecting at least one metric field. Values are only set for dimensions requested explicitly in the request's search query.",
  },
)

export const ReportRowSchema = t.Object(
  {
    bestSellers: t.Optional(BestSellersSchema),
    brand: t.Optional(BrandSchema),
    metrics: t.Optional(MetricsSchema),
    priceCompetitiveness: t.Optional(PriceCompetitivenessSchema),
    priceInsights: t.Optional(PriceInsightsSchema),
    productCluster: t.Optional(ProductClusterSchema),
    productView: t.Optional(ProductViewSchema),
    segments: t.Optional(SegmentsSchema),
  },
  { description: 'Result row returned from the search query.' },
)

export const RequestPhoneVerificationRequestSchema = t.Object(
  {
    languageCode: t.Optional(
      t.String({
        description:
          'Language code [IETF BCP 47 syntax](https://tools.ietf.org/html/bcp47) (for example, en-US). Language code is used to provide localized `SMS` and `PHONE_CALL`. Default language used is en-US if not provided.',
      }),
    ),
    phoneNumber: t.Optional(t.String({ description: 'Phone number to be verified.' })),
    phoneRegionCode: t.Optional(
      t.String({
        description:
          'Required. Two letter country code for the phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes.',
      }),
    ),
    phoneVerificationMethod: t.Optional(
      t.UnionEnum(['PHONE_VERIFICATION_METHOD_UNSPECIFIED', 'SMS', 'PHONE_CALL'], {
        description: 'Verification method to receive verification code.',
        default: undefined,
      }),
    ),
  },
  { description: 'Request message for the RequestPhoneVerification method.' },
)

export const RequestPhoneVerificationResponseSchema = t.Object(
  {
    verificationId: t.Optional(
      t.String({
        description: 'The verification ID to use in subsequent calls to `verifyphonenumber`.',
      }),
    ),
  },
  { description: 'Response message for the RequestPhoneVerification method.' },
)

export const RequestReviewBuyOnGoogleProgramRequestSchema = t.Object(
  {},
  { description: 'Request message for the RequestReviewProgram method.' },
)

export const RequestReviewFreeListingsRequestSchema = t.Object(
  {
    regionCode: t.Optional(
      t.String({
        description:
          'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
      }),
    ),
  },
  { description: 'Request message for the RequestReviewFreeListings Program method.' },
)

export const RequestReviewShoppingAdsRequestSchema = t.Object(
  {
    regionCode: t.Optional(
      t.String({
        description:
          'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
      }),
    ),
  },
  { description: 'Request message for the RequestReviewShoppingAds program method.' },
)

export const ReturnAddressAddressSchema = t.Object({
  country: t.Optional(t.String({ description: 'CLDR country code (for example, "US").' })),
  locality: t.Optional(
    t.String({
      description:
        'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
    }),
  ),
  postalCode: t.Optional(t.String({ description: 'Postal code or ZIP (for example, "94043").' })),
  recipientName: t.Optional(
    t.String({ description: 'Name of the recipient to address returns to.' }),
  ),
  region: t.Optional(
    t.String({
      description:
        'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
    }),
  ),
  streetAddress: t.Optional(
    t.Array(t.String(), {
      description:
        'Street-level part of the address. May be up to two lines, each line specified as an array element.',
    }),
  ),
})

export const ReturnAddressSchema = t.Object(
  {
    address: t.Optional(ReturnAddressAddressSchema),
    country: t.Optional(
      t.String({
        description: 'Required. The country of sale where the return address is applicable.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#returnAddress`"',
      }),
    ),
    label: t.Optional(
      t.String({
        description:
          'Required. The user-defined label of the return address. For the default address, use the label "default".',
      }),
    ),
    phoneNumber: t.Optional(
      t.String({
        description: "Required. The merchant's contact phone number regarding the return.",
      }),
    ),
    returnAddressId: t.Optional(
      t.String({ description: 'Return address ID generated by Google.' }),
    ),
  },
  { description: 'Return address resource.' },
)

export const ReturnPolicyPolicySchema = t.Object({
  lastReturnDate: t.Optional(
    t.String({
      description:
        'Required. Last day for returning the items. In ISO 8601 format. When specifying the return window like this, set the policy type to "lastReturnDate". Use this for seasonal overrides only.',
    }),
  ),
  numberOfDays: t.Optional(
    t.String({
      description:
        'The number of days items can be returned after delivery, where one day is defined to be 24 hours after the delivery timestamp. When specifying the return window like this, set the policy type to "numberOfDaysAfterDelivery". Acceptable values are 30, 45, 60, 90, 100, 180, 270 and 365 for the default policy. Additional policies further allow 14, 15, 21 and 28 days, but note that for most items a minimum of 30 days is required for returns. Exceptions may be made for electronics. A policy of less than 30 days can only be applied to those items.',
    }),
  ),
  type: t.Optional(
    t.String({
      description:
        'Policy type. Use "lastReturnDate" for seasonal overrides only. Note that for most items a minimum of 30 days is required for returns. Exceptions may be made for electronics or non-returnable items such as food, perishables, and living things. A policy of less than 30 days can only be applied to those items. Acceptable values are: - "`lastReturnDate`" - "`lifetimeReturns`" - "`noReturns`" - "`numberOfDaysAfterDelivery`" ',
    }),
  ),
})

export const ReturnPolicySeasonalOverrideSchema = t.Object({
  endDate: t.Optional(
    t.String({
      description: 'Required. Last day on which the override applies. In ISO 8601 format.',
    }),
  ),
  name: t.Optional(
    t.String({
      description: 'Required. The name of the seasonal override as shown in Merchant Center.',
    }),
  ),
  policy: t.Optional(ReturnPolicyPolicySchema),
  startDate: t.Optional(
    t.String({
      description: 'Required. First day on which the override applies. In ISO 8601 format.',
    }),
  ),
})

export const ReturnPolicySchema = t.Object(
  {
    country: t.Optional(
      t.String({
        description: 'Required. The country of sale where the return policy is applicable.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#returnPolicy`"',
      }),
    ),
    label: t.Optional(
      t.String({
        description:
          'Required. The user-defined label of the return policy. For the default policy, use the label "default".',
      }),
    ),
    name: t.Optional(
      t.String({ description: 'Required. The name of the policy as shown in Merchant Center.' }),
    ),
    nonFreeReturnReasons: t.Optional(
      t.Array(t.String(), { description: 'Return reasons that will incur return fees.' }),
    ),
    policy: t.Optional(ReturnPolicyPolicySchema),
    returnPolicyId: t.Optional(t.String({ description: 'Return policy ID generated by Google.' })),
    returnShippingFee: t.Optional(PriceSchema),
    seasonalOverrides: t.Optional(
      t.Array(ReturnPolicySeasonalOverrideSchema, {
        description: 'An optional list of seasonal overrides.',
      }),
    ),
  },
  { description: 'Return policy resource.' },
)

export const ReturnShippingLabelSchema = t.Object(
  {
    carrier: t.Optional(t.String({ description: 'Name of the carrier.' })),
    labelUri: t.Optional(
      t.String({ description: 'The URL for the return shipping label in PDF format' }),
    ),
    trackingId: t.Optional(t.String({ description: 'The tracking id of this return label.' })),
  },
  { description: 'Return shipping label for a Buy on Google merchant-managed return.' },
)

export const ReturnaddressCustomBatchRequestEntrySchema = t.Object({
  batchId: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'An entry ID, unique within the batch request.',
    }),
  ),
  merchantId: t.Optional(t.String({ description: 'The Merchant Center account ID.' })),
  method: t.Optional(
    t.String({
      description:
        'Method of the batch request entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" ',
    }),
  ),
  returnAddress: t.Optional(ReturnAddressSchema),
  returnAddressId: t.Optional(
    t.String({
      description:
        'The return address ID. This should be set only if the method is `delete` or `get`.',
    }),
  ),
})

export const ReturnaddressCustomBatchRequestSchema = t.Object({
  entries: t.Optional(
    t.Array(ReturnaddressCustomBatchRequestEntrySchema, {
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export const ReturnaddressCustomBatchResponseEntrySchema = t.Object({
  batchId: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The ID of the request entry to which this entry responds.',
    }),
  ),
  errors: t.Optional(ErrorsSchema),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnaddressCustomBatchResponseEntry`"',
    }),
  ),
  returnAddress: t.Optional(ReturnAddressSchema),
})

export const ReturnaddressCustomBatchResponseSchema = t.Object({
  entries: t.Optional(
    t.Array(ReturnaddressCustomBatchResponseEntrySchema, {
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnaddressCustomBatchResponse`".',
    }),
  ),
})

export const ReturnaddressListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnaddressListResponse`".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of addresses.' }),
  ),
  resources: t.Optional(t.Array(ReturnAddressSchema)),
})

export const ReturnpolicyCustomBatchRequestEntrySchema = t.Object({
  batchId: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'An entry ID, unique within the batch request.',
    }),
  ),
  merchantId: t.Optional(t.String({ description: 'The Merchant Center account ID.' })),
  method: t.Optional(
    t.String({
      description:
        'Method of the batch request entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" ',
    }),
  ),
  returnPolicy: t.Optional(ReturnPolicySchema),
  returnPolicyId: t.Optional(
    t.String({
      description:
        'The return policy ID. This should be set only if the method is `delete` or `get`.',
    }),
  ),
})

export const ReturnpolicyCustomBatchRequestSchema = t.Object({
  entries: t.Optional(
    t.Array(ReturnpolicyCustomBatchRequestEntrySchema, {
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export const ReturnpolicyCustomBatchResponseEntrySchema = t.Object({
  batchId: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The ID of the request entry to which this entry responds.',
    }),
  ),
  errors: t.Optional(ErrorsSchema),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnpolicyCustomBatchResponseEntry`"',
    }),
  ),
  returnPolicy: t.Optional(ReturnPolicySchema),
})

export const ReturnpolicyCustomBatchResponseSchema = t.Object({
  entries: t.Optional(
    t.Array(ReturnpolicyCustomBatchResponseEntrySchema, {
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnpolicyCustomBatchResponse`".',
    }),
  ),
})

export const ReturnpolicyListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#returnpolicyListResponse`".',
    }),
  ),
  resources: t.Optional(t.Array(ReturnPolicySchema)),
})

export const SearchRequestSchema = t.Object(
  {
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of ReportRows to retrieve in a single page. Defaults to the maximum of 1000. Values above 1000 are coerced to 1000.',
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description:
          'Token of the page to retrieve. If not specified, the first page of results is returned. In order to request the next page of results, the value obtained from `next_page_token` in the previous response should be used.',
      }),
    ),
    query: t.Optional(
      t.String({
        description:
          'Required. Query that defines performance metrics to retrieve and dimensions according to which the metrics are to be segmented. For details on how to construct your query, see the [Query Language guide](https://developers.google.com/shopping-content/guides/reports/query-language/overview).',
      }),
    ),
  },
  { description: 'Request message for the ReportService.Search method.' },
)

export const SearchResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token which can be sent as `page_token` to retrieve the next page. If omitted, there are no subsequent pages.',
      }),
    ),
    results: t.Optional(
      t.Array(ReportRowSchema, { description: 'Rows that matched the search query.' }),
    ),
  },
  { description: 'Response message for the ReportService.Search method.' },
)

export const ServiceSchema = t.Object({
  active: t.Optional(
    t.Boolean({
      description: 'A boolean exposing the active status of the shipping service. Required.',
    }),
  ),
  currency: t.Optional(
    t.String({
      description:
        'The CLDR code of the currency to which this service applies. Must match that of the prices in rate groups.',
    }),
  ),
  deliveryCountry: t.Optional(
    t.String({
      description: 'The CLDR territory code of the country to which the service applies. Required.',
    }),
  ),
  deliveryTime: t.Optional(DeliveryTimeSchema),
  eligibility: t.Optional(
    t.String({
      description:
        'Eligibility for this service. Acceptable values are: - "`All scenarios`" - "`All scenarios except Shopping Actions`" - "`Shopping Actions`" ',
    }),
  ),
  minimumOrderValue: t.Optional(PriceSchema),
  minimumOrderValueTable: t.Optional(MinimumOrderValueTableSchema),
  name: t.Optional(
    t.String({
      description: 'Free-form name of the service. Must be unique within target account. Required.',
    }),
  ),
  pickupService: t.Optional(PickupCarrierServiceSchema),
  rateGroups: t.Optional(
    t.Array(RateGroupSchema, {
      description:
        'Shipping rate group definitions. Only the last one is allowed to have an empty `applicableShippingLabels`, which means "everything else". The other `applicableShippingLabels` must not overlap.',
    }),
  ),
  shipmentType: t.Optional(
    t.String({
      description:
        'Type of locations this service ships orders to. Acceptable values are: - "`delivery`" - "`pickup`" ',
    }),
  ),
})

export const SettlementReportSchema = t.Object(
  {
    endDate: t.Optional(
      t.String({
        description:
          'The end date on which all transactions are included in the report, in ISO 8601 format.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#settlementReport`"',
      }),
    ),
    previousBalance: t.Optional(PriceSchema),
    settlementId: t.Optional(t.String({ description: 'The ID of the settlement report.' })),
    startDate: t.Optional(
      t.String({
        description:
          'The start date on which all transactions are included in the report, in ISO 8601 format.',
      }),
    ),
    transferAmount: t.Optional(PriceSchema),
    transferDate: t.Optional(
      t.String({
        description:
          'Date on which transfer for this payment was initiated by Google, in ISO 8601 format.',
      }),
    ),
    transferIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of bank identifiers used for the transfer. For example, Trace ID for Federal Automated Clearing House (ACH). This may also be known as the Wire ID.',
      }),
    ),
  },
  {
    description:
      ' Settlement reports detail order-level and item-level credits and debits between you and Google.',
  },
)

export const SettlementTransactionAmountCommissionSchema = t.Object({
  category: t.Optional(
    t.String({
      description:
        'The category of the commission. Acceptable values are: - "`animalsAndPetSupplies`" - "`dogCatFoodAndCatLitter`" - "`apparelAndAccessories`" - "`shoesHandbagsAndSunglasses`" - "`costumesAndAccessories`" - "`jewelry`" - "`watches`" - "`hobbiesArtsAndCrafts`" - "`homeAndGarden`" - "`entertainmentCollectibles`" - "`collectibleCoins`" - "`sportsCollectibles`" - "`sportingGoods`" - "`toysAndGames`" - "`musicalInstruments`" - "`giftCards`" - "`babyAndToddler`" - "`babyFoodWipesAndDiapers`" - "`businessAndIndustrial`" - "`camerasOpticsAndPhotography`" - "`consumerElectronics`" - "`electronicsAccessories`" - "`personalComputers`" - "`videoGameConsoles`" - "`foodAndGrocery`" - "`beverages`" - "`tobaccoProducts`" - "`furniture`" - "`hardware`" - "`buildingMaterials`" - "`tools`" - "`healthAndPersonalCare`" - "`beauty`" - "`householdSupplies`" - "`kitchenAndDining`" - "`majorAppliances`" - "`luggageAndBags`" - "`media`" - "`officeSupplies`" - "`softwareAndVideoGames`" - "`vehiclePartsAndAccessories`" - "`vehicleTiresAndWheels`" - "`vehicles`" - "`everythingElse`" ',
    }),
  ),
  rate: t.Optional(t.String({ description: 'Rate of the commission in percentage.' })),
})

export const SettlementTransactionAmountSchema = t.Object({
  commission: t.Optional(SettlementTransactionAmountCommissionSchema),
  description: t.Optional(
    t.String({
      description:
        'The description of the event. Acceptable values are: - "`taxWithhold`" - "`principal`" - "`principalAdjustment`" - "`shippingFee`" - "`merchantRemittedSalesTax`" - "`googleRemittedSalesTax`" - "`merchantCoupon`" - "`merchantCouponTax`" - "`merchantRemittedDisposalTax`" - "`googleRemittedDisposalTax`" - "`merchantRemittedRedemptionFee`" - "`googleRemittedRedemptionFee`" - "`eeeEcoFee`" - "`furnitureEcoFee`" - "`copyPrivateFee`" - "`eeeEcoFeeCommission`" - "`furnitureEcoFeeCommission`" - "`copyPrivateFeeCommission`" - "`principalRefund`" - "`principalRefundTax`" - "`itemCommission`" - "`adjustmentCommission`" - "`shippingFeeCommission`" - "`commissionRefund`" - "`damaged`" - "`damagedOrDefectiveItem`" - "`expiredItem`" - "`faultyItem`" - "`incorrectItemReceived`" - "`itemMissing`" - "`qualityNotExpected`" - "`receivedTooLate`" - "`storePackageMissing`" - "`transitPackageMissing`" - "`unsuccessfulDeliveryUndeliverable`" - "`wrongChargeInStore`" - "`wrongItem`" - "`returns`" - "`undeliverable`" - "`issueRelatedRefundAndReplacementAmountDescription`" - "`refundFromMerchant`" - "`returnLabelShippingFee`" - "`lumpSumCorrection`" - "`pspFee`" - "`principalRefundDoesNotFit`" - "`principalRefundOrderedWrongItem`" - "`principalRefundQualityNotExpected`" - "`principalRefundBetterPriceFound`" - "`principalRefundNoLongerNeeded`" - "`principalRefundChangedMind`" - "`principalRefundReceivedTooLate`" - "`principalRefundIncorrectItemReceived`" - "`principalRefundDamagedOrDefectiveItem`" - "`principalRefundDidNotMatchDescription`" - "`principalRefundExpiredItem`" ',
    }),
  ),
  transactionAmount: t.Optional(PriceSchema),
  type: t.Optional(
    t.String({
      description:
        'The type of the amount. Acceptable values are: - "`itemPrice`" - "`orderPrice`" - "`refund`" - "`earlyRefund`" - "`courtesyRefund`" - "`returnRefund`" - "`returnLabelShippingFeeAmount`" - "`lumpSumCorrectionAmount`" ',
    }),
  ),
})

export const SettlementTransactionIdentifiersSchema = t.Object({
  adjustmentId: t.Optional(
    t.String({ description: "The identifier of the adjustments, if it's available." }),
  ),
  merchantOrderId: t.Optional(t.String({ description: 'The merchant provided order ID.' })),
  orderItemId: t.Optional(t.String({ description: 'The identifier of the item.' })),
  settlementEntryId: t.Optional(
    t.String({ description: 'The unique ID of the settlement transaction entry.' }),
  ),
  shipmentIds: t.Optional(t.Array(t.String(), { description: 'The shipment ids for the item.' })),
  transactionId: t.Optional(t.String({ description: 'The Google transaction ID.' })),
})

export const SettlementTransactionTransactionSchema = t.Object({
  postDate: t.Optional(
    t.String({ description: 'The time on which the event occurred in ISO 8601 format.' }),
  ),
  type: t.Optional(
    t.String({
      description:
        'The type of the transaction that occurred. Acceptable values are: - "`order`" - "`reversal`" - "`orderRefund`" - "`reversalRefund`" - "`issueRelatedRefundAndReplacement`" - "`returnLabelShippingFeeTransaction`" - "`reversalIssueRelatedRefundAndReplacement`" - "`reversalReturnLabelShippingFeeTransaction`" - "`lumpSumCorrectionTransaction`" ',
    }),
  ),
})

export const SettlementTransactionSchema = t.Object(
  {
    amount: t.Optional(SettlementTransactionAmountSchema),
    identifiers: t.Optional(SettlementTransactionIdentifiersSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#settlementTransaction`"',
      }),
    ),
    transaction: t.Optional(SettlementTransactionTransactionSchema),
  },
  { description: 'Settlement transactions give a detailed breakdown of the settlement report.' },
)

export const SettlementreportsListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#settlementreportsListResponse`".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of returns.' }),
  ),
  resources: t.Optional(t.Array(SettlementReportSchema)),
})

export const SettlementtransactionsListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#settlementtransactionsListResponse`".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of returns.' }),
  ),
  resources: t.Optional(t.Array(SettlementTransactionSchema)),
})

export const WarehouseCutoffTimeSchema = t.Object({
  hour: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Required. Hour (24-hour clock) of the cutoff time until which an order has to be placed to be processed in the same day by the warehouse. Hour is based on the timezone of warehouse.',
    }),
  ),
  minute: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Required. Minute of the cutoff time until which an order has to be placed to be processed in the same day by the warehouse. Minute is based on the timezone of warehouse.',
    }),
  ),
})

export const WarehouseSchema = t.Object(
  {
    businessDayConfig: t.Optional(BusinessDayConfigSchema),
    cutoffTime: t.Optional(WarehouseCutoffTimeSchema),
    handlingDays: t.Optional(
      t.String({
        description:
          'Required. The number of days it takes for this warehouse to pack up and ship an item. This is on the warehouse level, but can be overridden on the offer level based on the attributes of an item.',
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'Required. The name of the warehouse. Must be unique within account.',
      }),
    ),
    shippingAddress: t.Optional(AddressSchema),
  },
  { description: 'A fulfillment warehouse, which stores and handles inventory.' },
)

export const ShippingSettingsSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'The ID of the account to which these account shipping settings belong. Ignored upon update, always present in get request responses.',
      }),
    ),
    postalCodeGroups: t.Optional(
      t.Array(PostalCodeGroupSchema, {
        description:
          'A list of postal code groups that can be referred to in `services`. Optional.',
      }),
    ),
    services: t.Optional(
      t.Array(ServiceSchema, { description: "The target account's list of services. Optional." }),
    ),
    warehouses: t.Optional(
      t.Array(WarehouseSchema, {
        description: 'Optional. A list of warehouses which can be referred to in `services`.',
      }),
    ),
  },
  {
    description:
      "The merchant account's shipping settings. All methods except getsupportedcarriers and getsupportedholidays require the admin role.",
  },
)

export const ShippingsettingsCustomBatchRequestEntrySchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description: 'The ID of the account for which to get/update account shipping settings.',
      }),
    ),
    batchId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'An entry ID, unique within the batch request.',
      }),
    ),
    merchantId: t.Optional(t.String({ description: 'The ID of the managing account.' })),
    method: t.Optional(
      t.String({
        description:
          'The method of the batch entry. Acceptable values are: - "`get`" - "`update`" ',
      }),
    ),
    shippingSettings: t.Optional(ShippingSettingsSchema),
  },
  { description: 'A batch entry encoding a single non-batch shippingsettings request.' },
)

export const ShippingsettingsCustomBatchRequestSchema = t.Object({
  entries: t.Optional(
    t.Array(ShippingsettingsCustomBatchRequestEntrySchema, {
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export const ShippingsettingsCustomBatchResponseEntrySchema = t.Object(
  {
    batchId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The ID of the request entry to which this entry responds.',
      }),
    ),
    errors: t.Optional(ErrorsSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsCustomBatchResponseEntry`"',
      }),
    ),
    shippingSettings: t.Optional(ShippingSettingsSchema),
  },
  { description: 'A batch entry encoding a single non-batch shipping settings response.' },
)

export const ShippingsettingsCustomBatchResponseSchema = t.Object({
  entries: t.Optional(
    t.Array(ShippingsettingsCustomBatchResponseEntrySchema, {
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsCustomBatchResponse`".',
    }),
  ),
})

export const ShippingsettingsGetSupportedCarriersResponseSchema = t.Object({
  carriers: t.Optional(
    t.Array(CarriersCarrierSchema, { description: 'A list of supported carriers. May be empty.' }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsGetSupportedCarriersResponse`".',
    }),
  ),
})

export const ShippingsettingsGetSupportedHolidaysResponseSchema = t.Object({
  holidays: t.Optional(
    t.Array(HolidaysHolidaySchema, {
      description: 'A list of holidays applicable for delivery guarantees. May be empty.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsGetSupportedHolidaysResponse`".',
    }),
  ),
})

export const ShippingsettingsGetSupportedPickupServicesResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsGetSupportedPickupServicesResponse`".',
    }),
  ),
  pickupServices: t.Optional(
    t.Array(PickupServicesPickupServiceSchema, {
      description: 'A list of supported pickup services. May be empty.',
    }),
  ),
})

export const ShippingsettingsListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsListResponse`".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of shipping settings.' }),
  ),
  resources: t.Optional(t.Array(ShippingSettingsSchema)),
})

export const ShoppingAdsProgramStatusReviewIneligibilityReasonDetailsSchema = t.Object(
  {
    cooldownTime: t.Optional(
      t.String({
        description:
          'This timestamp represents end of cooldown period for review ineligbility reason `IN_COOLDOWN_PERIOD`.',
      }),
    ),
  },
  { description: 'Additional details for review ineligibility reasons.' },
)

export const ShoppingAdsProgramStatusRegionStatusSchema = t.Object(
  {
    disapprovalDate: t.Optional(
      t.String({
        description:
          'Date by which eligibilityStatus will go from `WARNING` to `DISAPPROVED`. Only visible when your eligibilityStatus is WARNING. In [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DD`.',
      }),
    ),
    eligibilityStatus: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'APPROVED',
          'DISAPPROVED',
          'WARNING',
          'UNDER_REVIEW',
          'PENDING_REVIEW',
          'ONBOARDING',
        ],
        { description: 'Eligibility status of the Shopping Ads program.', default: undefined },
      ),
    ),
    onboardingIssues: t.Optional(
      t.Array(t.String(), { description: 'Issues that must be fixed to be eligible for review.' }),
    ),
    regionCodes: t.Optional(
      t.Array(t.String(), {
        description:
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) codes for all the regions with the same `eligibilityStatus` and `reviewEligibility`.',
      }),
    ),
    reviewEligibilityStatus: t.Optional(
      t.UnionEnum(['REVIEW_ELIGIBILITY_UNSPECIFIED', 'ELIGIBLE', 'INELIGIBLE'], {
        description:
          'If a program is eligible for review in a specific region. Only visible if `eligibilityStatus` is `DISAPPROVED`.',
        default: undefined,
      }),
    ),
    reviewIneligibilityReason: t.Optional(
      t.UnionEnum(
        [
          'REVIEW_INELIGIBILITY_REASON_UNSPECIFIED',
          'ONBOARDING_ISSUES',
          'NOT_ENOUGH_OFFERS',
          'IN_COOLDOWN_PERIOD',
          'ALREADY_UNDER_REVIEW',
          'NO_REVIEW_REQUIRED',
          'WILL_BE_REVIEWED_AUTOMATICALLY',
          'IS_RETIRED',
          'ALREADY_REVIEWED',
        ],
        {
          description: 'Review ineligibility reason if account is not eligible for review.',
          default: undefined,
        },
      ),
    ),
    reviewIneligibilityReasonDescription: t.Optional(
      t.String({
        description:
          'Reason a program in a specific region isn’t eligible for review. Only visible if `reviewEligibilityStatus` is `INELIGIBLE`.',
      }),
    ),
    reviewIneligibilityReasonDetails: t.Optional(
      ShoppingAdsProgramStatusReviewIneligibilityReasonDetailsSchema,
    ),
    reviewIssues: t.Optional(
      t.Array(t.String(), {
        description:
          'Issues evaluated in the review process. Fix all issues before requesting a review.',
      }),
    ),
  },
  { description: 'Status of program and region.' },
)

export const ShoppingAdsProgramStatusSchema = t.Object(
  {
    globalState: t.Optional(
      t.UnionEnum(['PROGRAM_STATE_UNSPECIFIED', 'NOT_ENABLED', 'NO_OFFERS_UPLOADED', 'ENABLED'], {
        description: 'State of the program. `ENABLED` if there are offers for at least one region.',
        default: undefined,
      }),
    ),
    regionStatuses: t.Optional(
      t.Array(ShoppingAdsProgramStatusRegionStatusSchema, {
        description:
          'Status of the program in each region. Regions with the same status and review eligibility are grouped together in `regionCodes`.',
      }),
    ),
  },
  { description: 'Response message for GetShoppingAdsProgramStatus.' },
)

export const UndeleteConversionSourceRequestSchema = t.Object(
  {},
  { description: 'Request message for the UndeleteConversionSource method.' },
)

export const VerifyPhoneNumberRequestSchema = t.Object(
  {
    phoneVerificationMethod: t.Optional(
      t.UnionEnum(['PHONE_VERIFICATION_METHOD_UNSPECIFIED', 'SMS', 'PHONE_CALL'], {
        description: 'Verification method used to receive verification code.',
        default: undefined,
      }),
    ),
    verificationCode: t.Optional(
      t.String({
        description: 'The verification code that was sent to the phone number for validation.',
      }),
    ),
    verificationId: t.Optional(
      t.String({ description: 'The verification ID returned by `requestphoneverification`.' }),
    ),
  },
  { description: 'Request message for the VerifyPhoneNumber method.' },
)

export const VerifyPhoneNumberResponseSchema = t.Object(
  {
    verifiedPhoneNumber: t.Optional(
      t.String({
        description:
          'Verified phone number if verification is successful. This phone number can only be replaced by another verified phone number.',
      }),
    ),
  },
  { description: 'Response message for the VerifyPhoneNumber method.' },
)
