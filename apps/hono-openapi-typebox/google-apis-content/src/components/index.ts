import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AccountAdsLinkSchema = Type.Object(
  {
    adsId: Type.Optional(Type.String({ description: 'Customer ID of the Ads account.' })),
    status: Type.Optional(
      Type.String({
        description:
          'Status of the link between this Merchant Center account and the Ads account. Upon retrieval, it represents the actual status of the link and can be either `active` if it was approved in Google Ads or `pending` if it\'s pending approval. Upon insertion, it represents the *intended* status of the link. Re-uploading a link with status `active` when it\'s still pending or with status `pending` when it\'s already active will have no effect: the status will remain unchanged. Re-uploading a link with deprecated status `inactive` is equivalent to not submitting the link at all and will delete the link if it was active or cancel the link request if it was pending. Acceptable values are: - "`active`" - "`pending`" ',
      }),
    ),
  },
  { ref: 'AccountAdsLink' },
)

export type AccountAdsLink = Static<typeof AccountAdsLinkSchema>

export const AccountImageImprovementsSettingsSchema = Type.Object(
  {
    allowAutomaticImageImprovements: Type.Optional(
      Type.Boolean({ description: 'Enables automatic image improvements.' }),
    ),
  },
  {
    ref: 'AccountImageImprovementsSettings',
    description: 'Settings for the Automatic Image Improvements.',
  },
)

export type AccountImageImprovementsSettings = Static<typeof AccountImageImprovementsSettingsSchema>

export const AccountImageImprovementsSchema = Type.Object(
  {
    accountImageImprovementsSettings: Type.Optional(AccountImageImprovementsSettingsSchema),
    effectiveAllowAutomaticImageImprovements: Type.Optional(
      Type.Boolean({
        description:
          'Output only. The effective value of allow_automatic_image_improvements. If account_image_improvements_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'AccountImageImprovements',
    description:
      "This improvement will attempt to automatically correct submitted images if they don't meet the [image requirements](https://support.google.com/merchants/answer/6324350), for example, removing overlays. If successful, the image will be replaced and approved. This improvement is only applied to images of disapproved offers. For more information see: [Automatic image improvements](https://support.google.com/merchants/answer/9242973)",
  },
)

export type AccountImageImprovements = Static<typeof AccountImageImprovementsSchema>

export const AccountItemUpdatesSettingsSchema = Type.Object(
  {
    allowAvailabilityUpdates: Type.Optional(
      Type.Boolean({
        description:
          "If availability updates are enabled, any previous availability values get overwritten if Google finds an out-of-stock annotation on the offer's page. If additionally `allow_availability_updates` field is set to true, values get overwritten if Google finds an in-stock annotation on the offer’s page.",
      }),
    ),
    allowConditionUpdates: Type.Optional(
      Type.Boolean({
        description:
          'If condition updates are enabled, Google always updates item condition with the condition detected from the details of your product.',
      }),
    ),
    allowPriceUpdates: Type.Optional(
      Type.Boolean({
        description:
          'If price updates are enabled, Google always updates the active price with the crawled information.',
      }),
    ),
    allowStrictAvailabilityUpdates: Type.Optional(
      Type.Boolean({
        description:
          "If allow_availability_updates is enabled, items are automatically updated in all your Shopping target countries. By default, availability updates will only be applied to items that are 'out of stock' on your website but 'in stock' on Shopping. Set this to true to also update items that are 'in stock' on your website, but 'out of stock' on Google Shopping. In order for this field to have an effect, you must also allow availability updates.",
      }),
    ),
  },
  { ref: 'AccountItemUpdatesSettings', description: 'Settings for the Automatic Item Updates.' },
)

export type AccountItemUpdatesSettings = Static<typeof AccountItemUpdatesSettingsSchema>

export const AccountItemUpdatesSchema = Type.Object(
  {
    accountItemUpdatesSettings: Type.Optional(AccountItemUpdatesSettingsSchema),
    effectiveAllowAvailabilityUpdates: Type.Optional(
      Type.Boolean({
        description:
          'Output only. The effective value of allow_availability_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
        readOnly: true,
      }),
    ),
    effectiveAllowConditionUpdates: Type.Optional(
      Type.Boolean({
        description:
          'Output only. The effective value of allow_condition_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
        readOnly: true,
      }),
    ),
    effectiveAllowPriceUpdates: Type.Optional(
      Type.Boolean({
        description:
          'Output only. The effective value of allow_price_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
        readOnly: true,
      }),
    ),
    effectiveAllowStrictAvailabilityUpdates: Type.Optional(
      Type.Boolean({
        description:
          'Output only. The effective value of allow_strict_availability_updates. If account_item_updates_settings is present, then this value is the same. Otherwise, it represents the inherited value of the parent account. Read-only.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'AccountItemUpdates',
    description:
      "Turning on [item updates](https://support.google.com/merchants/answer/3246284) allows Google to automatically update items for you. When item updates are on, Google uses the structured data markup on the website and advanced data extractors to update the price and availability of the items. When the item updates are off, items with mismatched data aren't shown.",
  },
)

export type AccountItemUpdates = Static<typeof AccountItemUpdatesSchema>

export const AccountShippingImprovementsSchema = Type.Object(
  {
    allowShippingImprovements: Type.Optional(
      Type.Boolean({ description: 'Enables automatic shipping improvements.' }),
    ),
  },
  {
    ref: 'AccountShippingImprovements',
    description:
      'Not available for MCAs [accounts](https://support.google.com/merchants/answer/188487). By turning on [automatic shipping improvements](https://support.google.com/merchants/answer/10027038), you are allowing Google to improve the accuracy of your delivery times shown to shoppers using Google. More accurate delivery times, especially when faster, typically lead to better conversion rates. Google will improve your estimated delivery times based on various factors: * Delivery address of an order * Current handling time and shipping time settings * Estimated weekdays or business days * Parcel tracking data',
  },
)

export type AccountShippingImprovements = Static<typeof AccountShippingImprovementsSchema>

export const AccountAutomaticImprovementsSchema = Type.Object(
  {
    imageImprovements: Type.Optional(AccountImageImprovementsSchema),
    itemUpdates: Type.Optional(AccountItemUpdatesSchema),
    shippingImprovements: Type.Optional(AccountShippingImprovementsSchema),
  },
  {
    ref: 'AccountAutomaticImprovements',
    description:
      'The automatic improvements of the account can be used to automatically update items, improve images and shipping.',
  },
)

export type AccountAutomaticImprovements = Static<typeof AccountAutomaticImprovementsSchema>

export const AccountAddressSchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({
        description:
          'CLDR country code (for example, "US"). All MCA sub-accounts inherit the country of their parent MCA by default, however the country can be updated for individual sub-accounts.',
      }),
    ),
    locality: Type.Optional(
      Type.String({
        description:
          'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
      }),
    ),
    postalCode: Type.Optional(
      Type.String({ description: 'Postal code or ZIP (for example, "94043").' }),
    ),
    region: Type.Optional(
      Type.String({
        description:
          'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
      }),
    ),
    streetAddress: Type.Optional(
      Type.String({
        description: 'Street-level part of the address. Use `\\n` to add a second line.',
      }),
    ),
  },
  { ref: 'AccountAddress' },
)

export type AccountAddress = Static<typeof AccountAddressSchema>

export const AccountCustomerServiceSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: 'Customer service email.' })),
    phoneNumber: Type.Optional(Type.String({ description: 'Customer service phone number.' })),
    url: Type.Optional(Type.String({ description: 'Customer service URL.' })),
  },
  { ref: 'AccountCustomerService' },
)

export type AccountCustomerService = Static<typeof AccountCustomerServiceSchema>

export const AccountBusinessInformationSchema = Type.Object(
  {
    address: Type.Optional(AccountAddressSchema),
    customerService: Type.Optional(AccountCustomerServiceSchema),
    koreanBusinessRegistrationNumber: Type.Optional(
      Type.String({
        description:
          'The 10-digit [Korean business registration number](https://support.google.com/merchants/answer/9037766) separated with dashes in the format: XXX-XX-XXXXX. This field will only be updated if explicitly set.',
      }),
    ),
    phoneNumber: Type.Optional(
      Type.String({
        description:
          'The phone number of the business in [E.164](https://en.wikipedia.org/wiki/E.164) format. This can only be updated if a verified phone number is not already set. To replace a verified phone number use the `Accounts.requestphoneverification` and `Accounts.verifyphonenumber`.',
      }),
    ),
    phoneVerificationStatus: Type.Optional(
      Type.String({
        description:
          'Verification status of the phone number of the business. This status is read only and can be updated only by successful phone verification. Acceptable values are: - "`verified`" - "`unverified`" ',
      }),
    ),
  },
  { ref: 'AccountBusinessInformation' },
)

export type AccountBusinessInformation = Static<typeof AccountBusinessInformationSchema>

export const AccountConversionSettingsSchema = Type.Object(
  {
    freeListingsAutoTaggingEnabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, free listing URLs have a parameter to enable conversion tracking for products owned by the current merchant account. See [auto-tagging](https://support.google.com/merchants/answer/11127659).',
      }),
    ),
  },
  { ref: 'AccountConversionSettings', description: 'Settings for conversion tracking.' },
)

export type AccountConversionSettings = Static<typeof AccountConversionSettingsSchema>

export const AccountGoogleMyBusinessLinkSchema = Type.Object(
  {
    gmbAccountId: Type.Optional(
      Type.String({
        description:
          'The ID of the Business Profile. If this is provided, then `gmbEmail` is ignored. The value of this field should match the `accountId` used by the Business Profile API.',
      }),
    ),
    gmbEmail: Type.Optional(
      Type.String({
        description:
          'The Business Profile email address of a specific account within a Business Profile. A sample account within a Business Profile could be a business account with set of locations, managed under the Business Profile.',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'Status of the link between this Merchant Center account and the Business Profile. Acceptable values are: - "`active`" - "`pending`" ',
      }),
    ),
  },
  { ref: 'AccountGoogleMyBusinessLink' },
)

export type AccountGoogleMyBusinessLink = Static<typeof AccountGoogleMyBusinessLinkSchema>

export const AccountUserSchema = Type.Object(
  {
    admin: Type.Optional(Type.Boolean({ description: 'Whether user is an admin.' })),
    emailAddress: Type.Optional(Type.String({ description: "User's email address." })),
    orderManager: Type.Optional(Type.Boolean({ description: 'Whether user is an order manager.' })),
    paymentsAnalyst: Type.Optional(
      Type.Boolean({ description: 'Whether user can access payment statements.' }),
    ),
    paymentsManager: Type.Optional(
      Type.Boolean({ description: 'Whether user can manage payment settings.' }),
    ),
    reportingManager: Type.Optional(
      Type.Boolean({ description: 'Whether user is a reporting manager.' }),
    ),
  },
  { ref: 'AccountUser' },
)

export type AccountUser = Static<typeof AccountUserSchema>

export const AccountYouTubeChannelLinkSchema = Type.Object(
  {
    channelId: Type.Optional(Type.String({ description: 'Channel ID.' })),
    status: Type.Optional(
      Type.String({
        description:
          "Status of the link between this Merchant Center account and the YouTube channel. Upon retrieval, it represents the actual status of the link and can be either `active` if it was approved in YT Creator Studio or `pending` if it's pending approval. Upon insertion, it represents the *intended* status of the link. Re-uploading a link with status `active` when it's still pending or with status `pending` when it's already active will have no effect: the status will remain unchanged. Re-uploading a link with deprecated status `inactive` is equivalent to not submitting the link at all and will delete the link if it was active or cancel the link request if it was pending.",
      }),
    ),
  },
  { ref: 'AccountYouTubeChannelLink' },
)

export type AccountYouTubeChannelLink = Static<typeof AccountYouTubeChannelLinkSchema>

export const AccountSchema = Type.Object(
  {
    accountManagement: Type.Optional(
      Type.String({
        description:
          'Output only. How the account is managed. Acceptable values are: - "`manual`" - "`automatic`" ',
        readOnly: true,
      }),
    ),
    adsLinks: Type.Optional(
      Type.Array(AccountAdsLinkSchema, {
        description:
          'Linked Ads accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the Ads interface or through the Google Ads API. To delete an active link, or to cancel a link request, remove it from the list.',
      }),
    ),
    adultContent: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the merchant sells adult content.' }),
    ),
    automaticImprovements: Type.Optional(AccountAutomaticImprovementsSchema),
    automaticLabelIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Automatically created label IDs that are assigned to the account by CSS Center.',
      }),
    ),
    businessInformation: Type.Optional(AccountBusinessInformationSchema),
    conversionSettings: Type.Optional(AccountConversionSettingsSchema),
    cssId: Type.Optional(Type.String({ description: 'ID of CSS the account belongs to.' })),
    googleMyBusinessLink: Type.Optional(AccountGoogleMyBusinessLinkSchema),
    id: Type.Optional(Type.String({ description: 'Required. 64-bit Merchant Center account ID.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#account`".',
      }),
    ),
    labelIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Manually created label IDs that are assigned to the account by CSS.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Required. Display name for the account.' })),
    sellerId: Type.Optional(
      Type.String({
        description: 'Client-specific, locally-unique, internal ID for the child account.',
      }),
    ),
    users: Type.Optional(
      Type.Array(AccountUserSchema, {
        description:
          'Users with access to the account. Every account (except for subaccounts) must have at least one admin user.',
      }),
    ),
    websiteUrl: Type.Optional(Type.String({ description: "The merchant's website." })),
    youtubeChannelLinks: Type.Optional(
      Type.Array(AccountYouTubeChannelLinkSchema, {
        description:
          'Linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
      }),
    ),
  },
  {
    ref: 'Account',
    description:
      "Account data. After the creation of a new account it may take a few minutes before it's fully operational. The methods delete, insert, and update require the admin role.",
  },
)

export type Account = Static<typeof AccountSchema>

export const AccountCredentialsSchema = Type.Object(
  {
    accessToken: Type.Optional(Type.String({ description: 'An OAuth access token.' })),
    expiresIn: Type.Optional(
      Type.String({
        description:
          'The amount of time, in seconds, after which the access token is no longer valid.',
      }),
    ),
    purpose: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCOUNT_CREDENTIALS_PURPOSE_UNSPECIFIED'),
          Type.Literal('SHOPIFY_ORDER_MANAGEMENT'),
          Type.Literal('SHOPIFY_INTEGRATION'),
        ],
        { description: 'Indicates to Google how Google should use these OAuth tokens.' },
      ),
    ),
  },
  {
    ref: 'AccountCredentials',
    description: "Credentials allowing Google to call a partner's API on behalf of a merchant.",
  },
)

export type AccountCredentials = Static<typeof AccountCredentialsSchema>

export const AccountIdentifierSchema = Type.Object(
  {
    aggregatorId: Type.Optional(
      Type.String({
        description:
          'The aggregator ID, set for aggregators and subaccounts (in that case, it represents the aggregator of the subaccount).',
      }),
    ),
    merchantId: Type.Optional(
      Type.String({
        description: 'The merchant account ID, set for individual accounts and subaccounts.',
      }),
    ),
  },
  { ref: 'AccountIdentifier' },
)

export type AccountIdentifier = Static<typeof AccountIdentifierSchema>

export const AccountLabelSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'Immutable. The ID of account this label belongs to.' }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of this label.' })),
    labelId: Type.Optional(
      Type.String({ description: 'Output only. The ID of the label.', readOnly: true }),
    ),
    labelType: Type.Optional(
      Type.Union(
        [Type.Literal('LABEL_TYPE_UNSPECIFIED'), Type.Literal('MANUAL'), Type.Literal('AUTOMATIC')],
        { description: 'Output only. The type of this label.', readOnly: true },
      ),
    ),
    name: Type.Optional(Type.String({ description: 'The display name of this label.' })),
  },
  {
    ref: 'AccountLabel',
    description: 'Label assigned by CSS domain or CSS group to one of its sub-accounts.',
  },
)

export type AccountLabel = Static<typeof AccountLabelSchema>

export const AccountReturnCarrierSchema = Type.Object(
  {
    carrierAccountId: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. The Google-provided unique carrier ID, used to update the resource.',
        readOnly: true,
      }),
    ),
    carrierAccountName: Type.Optional(Type.String({ description: 'Name of the carrier account.' })),
    carrierAccountNumber: Type.Optional(
      Type.String({ description: 'Number of the carrier account.' }),
    ),
    carrierCode: Type.Optional(
      Type.Union(
        [Type.Literal('CARRIER_CODE_UNSPECIFIED'), Type.Literal('FEDEX'), Type.Literal('UPS')],
        { description: 'The carrier code enum. Accepts the values FEDEX or UPS.' },
      ),
    ),
  },
  {
    ref: 'AccountReturnCarrier',
    description:
      ' The return carrier information. This service is designed for merchants enrolled in the Buy on Google program. ',
  },
)

export type AccountReturnCarrier = Static<typeof AccountReturnCarrierSchema>

export const AccountStatusAccountLevelIssueSchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({ description: 'Country for which this issue is reported.' }),
    ),
    destination: Type.Optional(
      Type.String({
        description:
          'The destination the issue applies to. If this field is empty then the issue applies to all available destinations.',
      }),
    ),
    detail: Type.Optional(Type.String({ description: 'Additional details about the issue.' })),
    documentation: Type.Optional(
      Type.String({ description: 'The URL of a web page to help resolving this issue.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Issue identifier.' })),
    severity: Type.Optional(
      Type.String({
        description:
          'Severity of the issue. Acceptable values are: - "`critical`" - "`error`" - "`suggestion`" ',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'Short description of the issue.' })),
  },
  { ref: 'AccountStatusAccountLevelIssue' },
)

export type AccountStatusAccountLevelIssue = Static<typeof AccountStatusAccountLevelIssueSchema>

export const AccountStatusItemLevelIssueSchema = Type.Object(
  {
    attributeName: Type.Optional(
      Type.String({
        description: "The attribute's name, if the issue is caused by a single attribute.",
      }),
    ),
    code: Type.Optional(Type.String({ description: 'The error code of the issue.' })),
    description: Type.Optional(
      Type.String({ description: 'A short issue description in English.' }),
    ),
    detail: Type.Optional(Type.String({ description: 'A detailed issue description in English.' })),
    documentation: Type.Optional(
      Type.String({ description: 'The URL of a web page to help with resolving this issue.' }),
    ),
    numItems: Type.Optional(Type.String({ description: 'Number of items with this issue.' })),
    resolution: Type.Optional(
      Type.String({ description: 'Whether the issue can be resolved by the merchant.' }),
    ),
    servability: Type.Optional(
      Type.String({ description: 'How this issue affects serving of the offer.' }),
    ),
  },
  { ref: 'AccountStatusItemLevelIssue' },
)

export type AccountStatusItemLevelIssue = Static<typeof AccountStatusItemLevelIssueSchema>

export const AccountStatusStatisticsSchema = Type.Object(
  {
    active: Type.Optional(Type.String({ description: 'Number of active offers.' })),
    disapproved: Type.Optional(Type.String({ description: 'Number of disapproved offers.' })),
    expiring: Type.Optional(Type.String({ description: 'Number of expiring offers.' })),
    pending: Type.Optional(Type.String({ description: 'Number of pending offers.' })),
  },
  { ref: 'AccountStatusStatistics' },
)

export type AccountStatusStatistics = Static<typeof AccountStatusStatisticsSchema>

export const AccountStatusProductsSchema = Type.Object(
  {
    channel: Type.Optional(
      Type.String({
        description:
          'The channel the data applies to. Acceptable values are: - "`local`" - "`online`" ',
      }),
    ),
    country: Type.Optional(Type.String({ description: 'The country the data applies to.' })),
    destination: Type.Optional(
      Type.String({ description: 'The destination the data applies to.' }),
    ),
    itemLevelIssues: Type.Optional(
      Type.Array(AccountStatusItemLevelIssueSchema, { description: 'List of item-level issues.' }),
    ),
    statistics: Type.Optional(AccountStatusStatisticsSchema),
  },
  { ref: 'AccountStatusProducts' },
)

export type AccountStatusProducts = Static<typeof AccountStatusProductsSchema>

export const AccountStatusSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'The ID of the account for which the status is reported.' }),
    ),
    accountLevelIssues: Type.Optional(
      Type.Array(AccountStatusAccountLevelIssueSchema, {
        description: 'A list of account level issues.',
      }),
    ),
    accountManagement: Type.Optional(
      Type.String({
        description:
          'How the account is managed. Acceptable values are: - "`manual`" - "`automatic`" ',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountStatus`"',
      }),
    ),
    products: Type.Optional(
      Type.Array(AccountStatusProductsSchema, {
        description:
          'List of product-related data by channel, destination, and country. Data in this field may be delayed by up to 30 minutes.',
      }),
    ),
    websiteClaimed: Type.Optional(
      Type.Boolean({ description: "Whether the account's website is claimed or not." }),
    ),
  },
  {
    ref: 'AccountStatus',
    description:
      'The status of an account, that is, information about its products, which is computed offline and not returned immediately at insertion time.',
  },
)

export type AccountStatus = Static<typeof AccountStatusSchema>

export const AccountTaxTaxRuleSchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({ description: 'Country code in which tax is applicable.' }),
    ),
    locationId: Type.Optional(
      Type.String({
        description:
          'Required. State (or province) is which the tax is applicable, described by its location ID (also called criteria ID).',
      }),
    ),
    ratePercent: Type.Optional(
      Type.String({
        description:
          'Explicit tax rate in percent, represented as a floating point number without the percentage character. Must not be negative.',
      }),
    ),
    shippingTaxed: Type.Optional(
      Type.Boolean({ description: 'If true, shipping charges are also taxed.' }),
    ),
    useGlobalRate: Type.Optional(
      Type.Boolean({
        description:
          'Whether the tax rate is taken from a global tax table or specified explicitly.',
      }),
    ),
  },
  {
    ref: 'AccountTaxTaxRule',
    description: 'Tax calculation rule to apply in a state or province (US only).',
  },
)

export type AccountTaxTaxRule = Static<typeof AccountTaxTaxRuleSchema>

export const AccountTaxSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description: 'Required. The ID of the account to which these account tax settings belong.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountTax`".',
      }),
    ),
    rules: Type.Optional(
      Type.Array(AccountTaxTaxRuleSchema, {
        description:
          'Tax rules. Updating the tax rules will enable "US" taxes (not reversible). Defining no rules is equivalent to not charging tax at all.',
      }),
    ),
  },
  {
    ref: 'AccountTax',
    description: 'The tax settings of a merchant account. All methods require the admin role.',
  },
)

export type AccountTax = Static<typeof AccountTaxSchema>

export const AccountsAuthInfoResponseSchema = Type.Object(
  {
    accountIdentifiers: Type.Optional(
      Type.Array(AccountIdentifierSchema, {
        description:
          'The account identifiers corresponding to the authenticated user. - For an individual account: only the merchant ID is defined - For an aggregator: only the aggregator ID is defined - For a subaccount of an MCA: both the merchant ID and the aggregator ID are defined. ',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountsAuthInfoResponse`".',
      }),
    ),
  },
  { ref: 'AccountsAuthInfoResponse' },
)

export type AccountsAuthInfoResponse = Static<typeof AccountsAuthInfoResponseSchema>

export const AccountsClaimWebsiteResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountsClaimWebsiteResponse`".',
      }),
    ),
  },
  { ref: 'AccountsClaimWebsiteResponse' },
)

export type AccountsClaimWebsiteResponse = Static<typeof AccountsClaimWebsiteResponseSchema>

export const AccountsCustomBatchRequestEntryLinkRequestSchema = Type.Object(
  {
    action: Type.Optional(
      Type.String({
        description:
          'Action to perform for this link. The `"request"` action is only available to select merchants. Acceptable values are: - "`approve`" - "`remove`" - "`request`" ',
      }),
    ),
    linkType: Type.Optional(
      Type.String({
        description:
          'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" - "`paymentServiceProvider`" ',
      }),
    ),
    linkedAccountId: Type.Optional(Type.String({ description: 'The ID of the linked account.' })),
    services: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Provided services. Acceptable values are: - "`shoppingAdsProductManagement`" - "`shoppingActionsProductManagement`" - "`shoppingActionsOrderManagement`" - "`paymentProcessing`" ',
      }),
    ),
  },
  { ref: 'AccountsCustomBatchRequestEntryLinkRequest' },
)

export type AccountsCustomBatchRequestEntryLinkRequest = Static<
  typeof AccountsCustomBatchRequestEntryLinkRequestSchema
>

export const AccountsCustomBatchRequestEntrySchema = Type.Object(
  {
    account: Type.Optional(AccountSchema),
    accountId: Type.Optional(
      Type.String({
        description: 'The ID of the targeted account. Only defined if the method is not `insert`.',
      }),
    ),
    batchId: Type.Optional(
      Type.Integer({ description: 'An entry ID, unique within the batch request.' }),
    ),
    force: Type.Optional(
      Type.Boolean({
        description:
          'Whether the account should be deleted if the account has offers. Only applicable if the method is `delete`.',
      }),
    ),
    labelIds: Type.Optional(
      Type.Array(Type.String(), { description: "Label IDs for the 'updatelabels' request." }),
    ),
    linkRequest: Type.Optional(AccountsCustomBatchRequestEntryLinkRequestSchema),
    merchantId: Type.Optional(Type.String({ description: 'The ID of the managing account.' })),
    method: Type.Optional(
      Type.String({
        description:
          'The method of the batch entry. Acceptable values are: - "`claimWebsite`" - "`delete`" - "`get`" - "`insert`" - "`link`" - "`update`" ',
      }),
    ),
    overwrite: Type.Optional(
      Type.Boolean({
        description:
          'Only applicable if the method is `claimwebsite`. Indicates whether or not to take the claim from another account in case there is a conflict.',
      }),
    ),
    view: Type.Optional(
      Type.String({
        description: "Controls which fields are visible. Only applicable if the method is 'get'.",
      }),
    ),
  },
  {
    ref: 'AccountsCustomBatchRequestEntry',
    description: 'A batch entry encoding a single non-batch accounts request.',
  },
)

export type AccountsCustomBatchRequestEntry = Static<typeof AccountsCustomBatchRequestEntrySchema>

export const AccountsCustomBatchRequestSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(AccountsCustomBatchRequestEntrySchema, {
        description: 'The request entries to be processed in the batch.',
      }),
    ),
  },
  { ref: 'AccountsCustomBatchRequest' },
)

export type AccountsCustomBatchRequest = Static<typeof AccountsCustomBatchRequestSchema>

export const ErrorSchema = Type.Object(
  {
    domain: Type.Optional(Type.String({ description: 'The domain of the error.' })),
    message: Type.Optional(Type.String({ description: 'A description of the error.' })),
    reason: Type.Optional(Type.String({ description: 'The error code.' })),
  },
  { ref: 'Error', description: 'An error returned by the API.' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorsSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({ description: 'The HTTP status of the first error in `errors`.' }),
    ),
    errors: Type.Optional(Type.Array(ErrorSchema, { description: 'A list of errors.' })),
    message: Type.Optional(
      Type.String({ description: 'The message of the first error in `errors`.' }),
    ),
  },
  { ref: 'Errors', description: 'A list of errors returned by a failed batch entry.' },
)

export type Errors = Static<typeof ErrorsSchema>

export const AccountsCustomBatchResponseEntrySchema = Type.Object(
  {
    account: Type.Optional(AccountSchema),
    batchId: Type.Optional(
      Type.Integer({ description: 'The ID of the request entry this entry responds to.' }),
    ),
    errors: Type.Optional(ErrorsSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountsCustomBatchResponseEntry`"',
      }),
    ),
  },
  {
    ref: 'AccountsCustomBatchResponseEntry',
    description: 'A batch entry encoding a single non-batch accounts response.',
  },
)

export type AccountsCustomBatchResponseEntry = Static<typeof AccountsCustomBatchResponseEntrySchema>

export const AccountsCustomBatchResponseSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(AccountsCustomBatchResponseEntrySchema, {
        description: 'The result of the execution of the batch requests.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountsCustomBatchResponse`".',
      }),
    ),
  },
  { ref: 'AccountsCustomBatchResponse' },
)

export type AccountsCustomBatchResponse = Static<typeof AccountsCustomBatchResponseSchema>

export const ECommercePlatformLinkInfoSchema = Type.Object(
  {
    externalAccountId: Type.Optional(
      Type.String({
        description: 'The id used by the third party service provider to identify the merchant.',
      }),
    ),
  },
  {
    ref: 'ECommercePlatformLinkInfo',
    description: 'Additional information required for E_COMMERCE_PLATFORM link type.',
  },
)

export type ECommercePlatformLinkInfo = Static<typeof ECommercePlatformLinkInfoSchema>

export const PaymentServiceProviderLinkInfoSchema = Type.Object(
  {
    externalAccountBusinessCountry: Type.Optional(
      Type.String({
        description:
          'The business country of the merchant account as identified by the third party service provider.',
      }),
    ),
    externalAccountId: Type.Optional(
      Type.String({
        description: 'The id used by the third party service provider to identify the merchant.',
      }),
    ),
  },
  {
    ref: 'PaymentServiceProviderLinkInfo',
    description: 'Additional information required for PAYMENT_SERVICE_PROVIDER link type.',
  },
)

export type PaymentServiceProviderLinkInfo = Static<typeof PaymentServiceProviderLinkInfoSchema>

export const AccountsLinkRequestSchema = Type.Object(
  {
    action: Type.Optional(
      Type.String({
        description:
          'Action to perform for this link. The `"request"` action is only available to select merchants. Acceptable values are: - "`approve`" - "`remove`" - "`request`" ',
      }),
    ),
    eCommercePlatformLinkInfo: Type.Optional(ECommercePlatformLinkInfoSchema),
    linkType: Type.Optional(
      Type.String({
        description:
          'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" - "`paymentServiceProvider`" ',
      }),
    ),
    linkedAccountId: Type.Optional(Type.String({ description: 'The ID of the linked account.' })),
    paymentServiceProviderLinkInfo: Type.Optional(PaymentServiceProviderLinkInfoSchema),
    services: Type.Optional(
      Type.Array(Type.String(), {
        description:
          ' Acceptable values are: - "`shoppingAdsProductManagement`" - "`shoppingActionsProductManagement`" - "`shoppingActionsOrderManagement`" - "`paymentProcessing`" ',
      }),
    ),
  },
  { ref: 'AccountsLinkRequest' },
)

export type AccountsLinkRequest = Static<typeof AccountsLinkRequestSchema>

export const AccountsLinkResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountsLinkResponse`".',
      }),
    ),
  },
  { ref: 'AccountsLinkResponse' },
)

export type AccountsLinkResponse = Static<typeof AccountsLinkResponseSchema>

export const LinkServiceSchema = Type.Object(
  {
    service: Type.Optional(
      Type.String({
        description:
          'Service provided to or by the linked account. Acceptable values are: - "`shoppingActionsOrderManagement`" - "`shoppingActionsProductManagement`" - "`shoppingAdsProductManagement`" - "`paymentProcessing`" ',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'Status of the link Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
      }),
    ),
  },
  { ref: 'LinkService' },
)

export type LinkService = Static<typeof LinkServiceSchema>

export const LinkedAccountSchema = Type.Object(
  {
    linkedAccountId: Type.Optional(Type.String({ description: 'The ID of the linked account.' })),
    services: Type.Optional(
      Type.Array(LinkServiceSchema, { description: 'List of provided services.' }),
    ),
  },
  { ref: 'LinkedAccount' },
)

export type LinkedAccount = Static<typeof LinkedAccountSchema>

export const AccountsListLinksResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountsListLinksResponse`".',
      }),
    ),
    links: Type.Optional(
      Type.Array(LinkedAccountSchema, { description: 'The list of available links.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The token for the retrieval of the next page of links.' }),
    ),
  },
  { ref: 'AccountsListLinksResponse' },
)

export type AccountsListLinksResponse = Static<typeof AccountsListLinksResponseSchema>

export const AccountsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountsListResponse`".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The token for the retrieval of the next page of accounts.' }),
    ),
    resources: Type.Optional(Type.Array(AccountSchema)),
  },
  { ref: 'AccountsListResponse' },
)

export type AccountsListResponse = Static<typeof AccountsListResponseSchema>

export const AccountsUpdateLabelsRequestSchema = Type.Object(
  {
    labelIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The IDs of labels that should be assigned to the account.',
      }),
    ),
  },
  { ref: 'AccountsUpdateLabelsRequest' },
)

export type AccountsUpdateLabelsRequest = Static<typeof AccountsUpdateLabelsRequestSchema>

export const AccountsUpdateLabelsResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountsUpdateLabelsResponse`".',
      }),
    ),
  },
  { ref: 'AccountsUpdateLabelsResponse' },
)

export type AccountsUpdateLabelsResponse = Static<typeof AccountsUpdateLabelsResponseSchema>

export const AccountstatusesCustomBatchRequestEntrySchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'The ID of the (sub-)account whose status to get.' }),
    ),
    batchId: Type.Optional(
      Type.Integer({ description: 'An entry ID, unique within the batch request.' }),
    ),
    destinations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'If set, only issues for the specified destinations are returned, otherwise only issues for the Shopping destination.',
      }),
    ),
    merchantId: Type.Optional(Type.String({ description: 'The ID of the managing account.' })),
    method: Type.Optional(
      Type.String({
        description: 'The method of the batch entry. Acceptable values are: - "`get`" ',
      }),
    ),
  },
  {
    ref: 'AccountstatusesCustomBatchRequestEntry',
    description: 'A batch entry encoding a single non-batch accountstatuses request.',
  },
)

export type AccountstatusesCustomBatchRequestEntry = Static<
  typeof AccountstatusesCustomBatchRequestEntrySchema
>

export const AccountstatusesCustomBatchRequestSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(AccountstatusesCustomBatchRequestEntrySchema, {
        description: 'The request entries to be processed in the batch.',
      }),
    ),
  },
  { ref: 'AccountstatusesCustomBatchRequest' },
)

export type AccountstatusesCustomBatchRequest = Static<
  typeof AccountstatusesCustomBatchRequestSchema
>

export const AccountstatusesCustomBatchResponseEntrySchema = Type.Object(
  {
    accountStatus: Type.Optional(AccountStatusSchema),
    batchId: Type.Optional(
      Type.Integer({ description: 'The ID of the request entry this entry responds to.' }),
    ),
    errors: Type.Optional(ErrorsSchema),
  },
  {
    ref: 'AccountstatusesCustomBatchResponseEntry',
    description: 'A batch entry encoding a single non-batch accountstatuses response.',
  },
)

export type AccountstatusesCustomBatchResponseEntry = Static<
  typeof AccountstatusesCustomBatchResponseEntrySchema
>

export const AccountstatusesCustomBatchResponseSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(AccountstatusesCustomBatchResponseEntrySchema, {
        description: 'The result of the execution of the batch requests.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountstatusesCustomBatchResponse`".',
      }),
    ),
  },
  { ref: 'AccountstatusesCustomBatchResponse' },
)

export type AccountstatusesCustomBatchResponse = Static<
  typeof AccountstatusesCustomBatchResponseSchema
>

export const AccountstatusesListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountstatusesListResponse`".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'The token for the retrieval of the next page of account statuses.',
      }),
    ),
    resources: Type.Optional(Type.Array(AccountStatusSchema)),
  },
  { ref: 'AccountstatusesListResponse' },
)

export type AccountstatusesListResponse = Static<typeof AccountstatusesListResponseSchema>

export const AccounttaxCustomBatchRequestEntrySchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description: 'The ID of the account for which to get/update account tax settings.',
      }),
    ),
    accountTax: Type.Optional(AccountTaxSchema),
    batchId: Type.Optional(
      Type.Integer({ description: 'An entry ID, unique within the batch request.' }),
    ),
    merchantId: Type.Optional(Type.String({ description: 'The ID of the managing account.' })),
    method: Type.Optional(
      Type.String({
        description:
          'The method of the batch entry. Acceptable values are: - "`get`" - "`update`" ',
      }),
    ),
  },
  {
    ref: 'AccounttaxCustomBatchRequestEntry',
    description: 'A batch entry encoding a single non-batch accounttax request.',
  },
)

export type AccounttaxCustomBatchRequestEntry = Static<
  typeof AccounttaxCustomBatchRequestEntrySchema
>

export const AccounttaxCustomBatchRequestSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(AccounttaxCustomBatchRequestEntrySchema, {
        description: 'The request entries to be processed in the batch.',
      }),
    ),
  },
  { ref: 'AccounttaxCustomBatchRequest' },
)

export type AccounttaxCustomBatchRequest = Static<typeof AccounttaxCustomBatchRequestSchema>

export const AccounttaxCustomBatchResponseEntrySchema = Type.Object(
  {
    accountTax: Type.Optional(AccountTaxSchema),
    batchId: Type.Optional(
      Type.Integer({ description: 'The ID of the request entry this entry responds to.' }),
    ),
    errors: Type.Optional(ErrorsSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accounttaxCustomBatchResponseEntry`"',
      }),
    ),
  },
  {
    ref: 'AccounttaxCustomBatchResponseEntry',
    description: 'A batch entry encoding a single non-batch accounttax response.',
  },
)

export type AccounttaxCustomBatchResponseEntry = Static<
  typeof AccounttaxCustomBatchResponseEntrySchema
>

export const AccounttaxCustomBatchResponseSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(AccounttaxCustomBatchResponseEntrySchema, {
        description: 'The result of the execution of the batch requests.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accounttaxCustomBatchResponse`".',
      }),
    ),
  },
  { ref: 'AccounttaxCustomBatchResponse' },
)

export type AccounttaxCustomBatchResponse = Static<typeof AccounttaxCustomBatchResponseSchema>

export const AccounttaxListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accounttaxListResponse`".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'The token for the retrieval of the next page of account tax settings.',
      }),
    ),
    resources: Type.Optional(Type.Array(AccountTaxSchema)),
  },
  { ref: 'AccounttaxListResponse' },
)

export type AccounttaxListResponse = Static<typeof AccounttaxListResponseSchema>

export const ActivateBuyOnGoogleProgramRequestSchema = Type.Object(
  {},
  {
    ref: 'ActivateBuyOnGoogleProgramRequest',
    description: 'Request message for the ActivateProgram method.',
  },
)

export type ActivateBuyOnGoogleProgramRequest = Static<
  typeof ActivateBuyOnGoogleProgramRequestSchema
>

export const AddressSchema = Type.Object(
  {
    administrativeArea: Type.Optional(
      Type.String({
        description:
          'Required. Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
      }),
    ),
    city: Type.Optional(
      Type.String({
        description:
          'Required. City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
      }),
    ),
    country: Type.Optional(
      Type.String({
        description:
          'Required. [CLDR country code](https://github.com/unicode-org/cldr/blob/latest/common/main/en.xml) (for example, "US").',
      }),
    ),
    postalCode: Type.Optional(
      Type.String({ description: 'Required. Postal code or ZIP (for example, "94043").' }),
    ),
    streetAddress: Type.Optional(
      Type.String({
        description: 'Street-level part of the address. Use `\\n` to add a second line.',
      }),
    ),
  },
  { ref: 'Address' },
)

export type Address = Static<typeof AddressSchema>

export const PriceSchema = Type.Object(
  {
    currency: Type.Optional(Type.String({ description: 'The currency of the price.' })),
    value: Type.Optional(Type.String({ description: 'The price represented as a number.' })),
  },
  { ref: 'Price' },
)

export type Price = Static<typeof PriceSchema>

export const AmountSchema = Type.Object(
  { priceAmount: Type.Optional(PriceSchema), taxAmount: Type.Optional(PriceSchema) },
  { ref: 'Amount' },
)

export type Amount = Static<typeof AmountSchema>

export const AttributionSettingsConversionTypeSchema = Type.Object(
  {
    includeInReporting: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Option indicating if the type should be included in Merchant Center reporting.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: "Output only. Conversion event name, as it'll be reported by the client.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'AttributionSettingsConversionType',
    description: 'Message representing a types of conversion events',
  },
)

export type AttributionSettingsConversionType = Static<
  typeof AttributionSettingsConversionTypeSchema
>

export const AttributionSettingsSchema = Type.Object(
  {
    attributionLookbackWindowInDays: Type.Optional(
      Type.Integer({
        description:
          'Required. Lookback windows (in days) used for attribution in this source. Supported values are 7, 30, 60, 90.',
      }),
    ),
    attributionModel: Type.Optional(
      Type.Union(
        [
          Type.Literal('ATTRIBUTION_MODEL_UNSPECIFIED'),
          Type.Literal('CROSS_CHANNEL_LAST_CLICK'),
          Type.Literal('ADS_PREFERRED_LAST_CLICK'),
          Type.Literal('CROSS_CHANNEL_DATA_DRIVEN'),
          Type.Literal('CROSS_CHANNEL_FIRST_CLICK'),
          Type.Literal('CROSS_CHANNEL_LINEAR'),
          Type.Literal('CROSS_CHANNEL_POSITION_BASED'),
          Type.Literal('CROSS_CHANNEL_TIME_DECAY'),
        ],
        { description: 'Required. Attribution model.' },
      ),
    ),
    conversionType: Type.Optional(
      Type.Array(AttributionSettingsConversionTypeSchema, {
        description:
          'Immutable. Unordered list. List of different conversion types a conversion event can be classified as. A standard "purchase" type will be automatically created if this list is empty at creation time.',
      }),
    ),
  },
  {
    ref: 'AttributionSettings',
    description:
      'Represents attribution settings for conversion sources receiving pre-attribution data.',
  },
)

export type AttributionSettings = Static<typeof AttributionSettingsSchema>

export const DateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'Date',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type Date = Static<typeof DateSchema>

export const BestSellersSchema = Type.Object(
  {
    categoryId: Type.Optional(
      Type.String({
        description:
          "Google product category ID to calculate the ranking for, represented in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436). If a `WHERE` condition on `best_sellers.category_id` is not specified in the query, rankings for all top-level categories are returned.",
      }),
    ),
    countryCode: Type.Optional(
      Type.String({
        description:
          'Country where the ranking is calculated. A `WHERE` condition on `best_sellers.country_code` is required in the query.',
      }),
    ),
    previousRank: Type.Optional(
      Type.String({ description: 'Popularity rank in the previous week or month.' }),
    ),
    previousRelativeDemand: Type.Optional(
      Type.Union(
        [
          Type.Literal('RELATIVE_DEMAND_UNSPECIFIED'),
          Type.Literal('VERY_LOW'),
          Type.Literal('LOW'),
          Type.Literal('MEDIUM'),
          Type.Literal('HIGH'),
          Type.Literal('VERY_HIGH'),
        ],
        {
          description:
            'Estimated demand in relation to the item with the highest popularity rank in the same category and country in the previous week or month.',
        },
      ),
    ),
    rank: Type.Optional(
      Type.String({
        description:
          'Popularity on Shopping ads and free listings, in the selected category and country, based on the estimated number of units sold.',
      }),
    ),
    relativeDemand: Type.Optional(
      Type.Union(
        [
          Type.Literal('RELATIVE_DEMAND_UNSPECIFIED'),
          Type.Literal('VERY_LOW'),
          Type.Literal('LOW'),
          Type.Literal('MEDIUM'),
          Type.Literal('HIGH'),
          Type.Literal('VERY_HIGH'),
        ],
        {
          description:
            'Estimated demand in relation to the item with the highest popularity rank in the same category and country.',
        },
      ),
    ),
    relativeDemandChange: Type.Optional(
      Type.Union(
        [
          Type.Literal('RELATIVE_DEMAND_CHANGE_TYPE_UNSPECIFIED'),
          Type.Literal('SINKER'),
          Type.Literal('FLAT'),
          Type.Literal('RISER'),
        ],
        { description: 'Change in the estimated demand. Whether it rose, sank or remained flat.' },
      ),
    ),
    reportDate: Type.Optional(DateSchema),
    reportGranularity: Type.Optional(
      Type.Union(
        [
          Type.Literal('REPORT_GRANULARITY_UNSPECIFIED'),
          Type.Literal('WEEKLY'),
          Type.Literal('MONTHLY'),
        ],
        {
          description:
            'Granularity of the report. The ranking can be done over a week or a month timeframe. A `WHERE` condition on `best_sellers.report_granularity` is required in the query.',
        },
      ),
    ),
  },
  {
    ref: 'BestSellers',
    description:
      'Fields related to the [Best sellers reports](https://support.google.com/merchants/answer/9488679).',
  },
)

export type BestSellers = Static<typeof BestSellersSchema>

export const BrandSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'Name of the brand.' })) },
  {
    ref: 'Brand',
    description:
      "Brand fields. Values are only set for fields requested explicitly in the request's search query.",
  },
)

export type Brand = Static<typeof BrandSchema>

export const BusinessDayConfigSchema = Type.Object(
  {
    businessDays: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Regular business days, such as \'"monday"\'. May not be empty.',
      }),
    ),
  },
  { ref: 'BusinessDayConfig' },
)

export type BusinessDayConfig = Static<typeof BusinessDayConfigSchema>

export const BuyOnGoogleProgramStatusSchema = Type.Object(
  {
    businessModel: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('BUSINESS_MODEL_UNSPECIFIED'),
          Type.Literal('MANUFACTURER'),
          Type.Literal('IMPORTER'),
          Type.Literal('RESELLER'),
          Type.Literal('OTHER'),
        ]),
        { description: 'The business models in which merchant participates.' },
      ),
    ),
    customerServicePendingEmail: Type.Optional(
      Type.String({
        description:
          'The customer service pending email. After verification this field becomes empty.',
      }),
    ),
    customerServicePendingPhoneNumber: Type.Optional(
      Type.String({
        description:
          'The pending phone number specified for BuyOnGoogle program. It might be different than account level phone number. In order to update this field the customer_service_pending_phone_region_code must also be set. After verification this field becomes empty.',
      }),
    ),
    customerServicePendingPhoneRegionCode: Type.Optional(
      Type.String({
        description:
          'Two letter country code for the pending phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes. In order to update this field the customer_service_pending_phone_number must also be set. After verification this field becomes empty.',
      }),
    ),
    customerServiceVerifiedEmail: Type.Optional(
      Type.String({
        description: 'Output only. The customer service verified email.',
        readOnly: true,
      }),
    ),
    customerServiceVerifiedPhoneNumber: Type.Optional(
      Type.String({
        description:
          'Output only. The verified phone number specified for BuyOnGoogle program. It might be different than account level phone number.',
        readOnly: true,
      }),
    ),
    customerServiceVerifiedPhoneRegionCode: Type.Optional(
      Type.String({
        description:
          'Output only. Two letter country code for the verified phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes.',
        readOnly: true,
      }),
    ),
    onlineSalesChannel: Type.Optional(
      Type.Union(
        [
          Type.Literal('ONLINE_SALES_CHANNEL_UNSPECIFIED'),
          Type.Literal('GOOGLE_EXCLUSIVE'),
          Type.Literal('GOOGLE_AND_OTHER_WEBSITES'),
        ],
        { description: 'The channels through which the merchant is selling.' },
      ),
    ),
    participationStage: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROGRAM_PARTICIPATION_STAGE_UNSPECIFIED'),
          Type.Literal('NOT_ELIGIBLE'),
          Type.Literal('ELIGIBLE'),
          Type.Literal('ONBOARDING'),
          Type.Literal('ELIGIBLE_FOR_REVIEW'),
          Type.Literal('PENDING_REVIEW'),
          Type.Literal('REVIEW_DISAPPROVED'),
          Type.Literal('ACTIVE'),
          Type.Literal('PAUSED'),
        ],
        {
          description: 'Output only. The current participation stage for the program.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'BuyOnGoogleProgramStatus',
    description: 'Response message for the GetProgramStatus method.',
  },
)

export type BuyOnGoogleProgramStatus = Static<typeof BuyOnGoogleProgramStatusSchema>

export const CaptureOrderRequestSchema = Type.Object(
  {},
  { ref: 'CaptureOrderRequest', description: 'Request message for the CaptureOrder method.' },
)

export type CaptureOrderRequest = Static<typeof CaptureOrderRequestSchema>

export const CaptureOrderResponseSchema = Type.Object(
  {
    executionStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXECUTION_STATUS_UNSPECIFIED'),
          Type.Literal('EXECUTED'),
          Type.Literal('DUPLICATE'),
        ],
        {
          description:
            'The status of the execution. Only defined if the request was successful. Acceptable values are: * "duplicate" * "executed"',
        },
      ),
    ),
  },
  { ref: 'CaptureOrderResponse', description: 'Response message for the CaptureOrder method.' },
)

export type CaptureOrderResponse = Static<typeof CaptureOrderResponseSchema>

export const CarrierRateSchema = Type.Object(
  {
    carrierName: Type.Optional(
      Type.String({
        description:
          'Carrier service, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved through the `getSupportedCarriers` method. Required.',
      }),
    ),
    carrierService: Type.Optional(
      Type.String({
        description:
          'Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved through the `getSupportedCarriers` method. Required.',
      }),
    ),
    flatAdjustment: Type.Optional(PriceSchema),
    name: Type.Optional(
      Type.String({
        description: 'Name of the carrier rate. Must be unique per rate group. Required.',
      }),
    ),
    originPostalCode: Type.Optional(
      Type.String({ description: 'Shipping origin for this carrier rate. Required.' }),
    ),
    percentageAdjustment: Type.Optional(
      Type.String({
        description:
          'Multiplicative shipping rate modifier as a number in decimal notation. Can be negative. For example `"5.4"` increases the rate by 5.4%, `"-3"` decreases the rate by 3%. Optional.',
      }),
    ),
  },
  { ref: 'CarrierRate' },
)

export type CarrierRate = Static<typeof CarrierRateSchema>

export const CarriersCarrierSchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({
        description: 'The CLDR country code of the carrier (for example, "US"). Always present.',
      }),
    ),
    eddServices: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of services supported for EDD (Estimated Delivery Date) calculation. This is the list of valid values for WarehouseBasedDeliveryTime.carrierService.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the carrier (for example, `"UPS"`). Always present.',
      }),
    ),
    services: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of supported services (for example, `"ground"`) for that carrier. Contains at least one service. This is the list of valid values for CarrierRate.carrierService.',
      }),
    ),
  },
  { ref: 'CarriersCarrier' },
)

export type CarriersCarrier = Static<typeof CarriersCarrierSchema>

export const CollectionFeaturedProductSchema = Type.Object(
  {
    offerId: Type.Optional(
      Type.String({ description: 'The unique identifier for the product item.' }),
    ),
    x: Type.Optional(
      Type.Number({
        description: 'Required. X-coordinate of the product callout on the Shoppable Image.',
      }),
    ),
    y: Type.Optional(
      Type.Number({
        description: 'Required. Y-coordinate of the product callout on the Shoppable Image.',
      }),
    ),
  },
  {
    ref: 'CollectionFeaturedProduct',
    description:
      'The message for FeaturedProduct. [FeaturedProduct](https://support.google.com/merchants/answer/9703736)',
  },
)

export type CollectionFeaturedProduct = Static<typeof CollectionFeaturedProductSchema>

export const CollectionSchema = Type.Object(
  {
    customLabel0: Type.Optional(
      Type.String({
        description:
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns. [Custom label](https://support.google.com/merchants/answer/9674217)',
      }),
    ),
    customLabel1: Type.Optional(
      Type.String({
        description:
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
      }),
    ),
    customLabel2: Type.Optional(
      Type.String({
        description:
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
      }),
    ),
    customLabel3: Type.Optional(
      Type.String({
        description:
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
      }),
    ),
    customLabel4: Type.Optional(
      Type.String({
        description:
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
      }),
    ),
    featuredProduct: Type.Optional(
      Type.Array(CollectionFeaturedProductSchema, {
        description:
          'This identifies one or more products associated with the collection. Used as a lookup to the corresponding product ID in your product feeds. Provide a maximum of 100 featuredProduct (for collections). Provide up to 10 featuredProduct (for Shoppable Images only) with ID and X and Y coordinates. [featured_product attribute](https://support.google.com/merchants/answer/9703736)',
      }),
    ),
    headline: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Your collection's name. [headline attribute](https://support.google.com/merchants/answer/9673580)",
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Required. The REST ID of the collection. Content API methods that operate on collections take this as their collectionId parameter. The REST ID for a collection is of the form collectionId. [id attribute](https://support.google.com/merchants/answer/9649290)',
      }),
    ),
    imageLink: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The URL of a collection’s image. [image_link attribute](https://support.google.com/merchants/answer/9703236)',
      }),
    ),
    language: Type.Optional(
      Type.String({
        description:
          'The language of a collection and the language of any featured products linked to the collection. [language attribute](https://support.google.com/merchants/answer/9673781)',
      }),
    ),
    link: Type.Optional(
      Type.String({
        description:
          "A collection’s landing page. URL directly linking to your collection's page on your website. [link attribute](https://support.google.com/merchants/answer/9673983)",
      }),
    ),
    mobileLink: Type.Optional(
      Type.String({
        description:
          'A collection’s mobile-optimized landing page when you have a different URL for mobile and desktop traffic. [mobile_link attribute](https://support.google.com/merchants/answer/9646123)',
      }),
    ),
    productCountry: Type.Optional(
      Type.String({
        description:
          '[product_country attribute](https://support.google.com/merchants/answer/9674155)',
      }),
    ),
  },
  { ref: 'Collection', description: 'The collection message.' },
)

export type Collection = Static<typeof CollectionSchema>

export const CollectionStatusItemLevelIssueSchema = Type.Object(
  {
    applicableCountries: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Country codes (ISO 3166-1 alpha-2) where issue applies to the offer.',
      }),
    ),
    attributeName: Type.Optional(
      Type.String({
        description: "The attribute's name, if the issue is caused by a single attribute.",
      }),
    ),
    code: Type.Optional(Type.String({ description: 'The error code of the issue.' })),
    description: Type.Optional(
      Type.String({ description: 'A short issue description in English.' }),
    ),
    destination: Type.Optional(
      Type.String({ description: 'The destination the issue applies to.' }),
    ),
    detail: Type.Optional(Type.String({ description: 'A detailed issue description in English.' })),
    documentation: Type.Optional(
      Type.String({ description: 'The URL of a web page to help with resolving this issue.' }),
    ),
    resolution: Type.Optional(
      Type.String({ description: 'Whether the issue can be resolved by the merchant.' }),
    ),
    servability: Type.Optional(
      Type.String({ description: 'How this issue affects the serving of the collection.' }),
    ),
  },
  { ref: 'CollectionStatusItemLevelIssue', description: 'Issue associated with the collection.' },
)

export type CollectionStatusItemLevelIssue = Static<typeof CollectionStatusItemLevelIssueSchema>

export const CollectionStatusDestinationStatusSchema = Type.Object(
  {
    approvedCountries: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Country codes (ISO 3166-1 alpha-2) where the collection is approved.',
      }),
    ),
    destination: Type.Optional(Type.String({ description: 'The name of the destination' })),
    disapprovedCountries: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Country codes (ISO 3166-1 alpha-2) where the collection is disapproved.',
      }),
    ),
    pendingCountries: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Country codes (ISO 3166-1 alpha-2) where the collection is pending approval.',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status for the specified destination in the collections target country.',
      }),
    ),
  },
  { ref: 'CollectionStatusDestinationStatus', description: 'Destination status message.' },
)

export type CollectionStatusDestinationStatus = Static<
  typeof CollectionStatusDestinationStatusSchema
>

export const CollectionStatusSchema = Type.Object(
  {
    collectionLevelIssuses: Type.Optional(
      Type.Array(CollectionStatusItemLevelIssueSchema, {
        description: 'A list of all issues associated with the collection.',
      }),
    ),
    creationDate: Type.Optional(
      Type.String({
        description:
          'Date on which the collection has been created in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
      }),
    ),
    destinationStatuses: Type.Optional(
      Type.Array(CollectionStatusDestinationStatusSchema, {
        description: 'The intended destinations for the collection.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Required. The ID of the collection for which status is reported.',
      }),
    ),
    lastUpdateDate: Type.Optional(
      Type.String({
        description:
          'Date on which the collection has been last updated in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
      }),
    ),
  },
  { ref: 'CollectionStatus', description: 'The collectionstatus message.' },
)

export type CollectionStatus = Static<typeof CollectionStatusSchema>

export const GoogleAnalyticsLinkSchema = Type.Object(
  {
    attributionSettings: Type.Optional(AttributionSettingsSchema),
    propertyId: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. ID of the Google Analytics property the merchant is linked to.',
      }),
    ),
    propertyName: Type.Optional(
      Type.String({
        description:
          'Output only. Name of the Google Analytics property the merchant is linked to.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleAnalyticsLink',
    description:
      '"Google Analytics Link" sources can be used to get conversion data from an existing Google Analytics property into the linked Merchant Center account.',
  },
)

export type GoogleAnalyticsLink = Static<typeof GoogleAnalyticsLinkSchema>

export const MerchantCenterDestinationSchema = Type.Object(
  {
    attributionSettings: Type.Optional(AttributionSettingsSchema),
    currencyCode: Type.Optional(
      Type.String({
        description:
          'Required. Three-letter currency code (ISO 4217). The currency code defines in which currency the conversions sent to this destination will be reported in Merchant Center.',
      }),
    ),
    destinationId: Type.Optional(
      Type.String({ description: 'Output only. Merchant Center Destination ID.', readOnly: true }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. Merchant-specified display name for the destination. This is the name that identifies the conversion source within the Merchant Center UI. Limited to 64 characters.',
      }),
    ),
  },
  {
    ref: 'MerchantCenterDestination',
    description:
      '"Merchant Center Destination" sources can be used to send conversion events from a website using a Google tag directly to a Merchant Center account where the source is created.',
  },
)

export type MerchantCenterDestination = Static<typeof MerchantCenterDestinationSchema>

export const ConversionSourceSchema = Type.Object(
  {
    conversionSourceId: Type.Optional(
      Type.String({
        description:
          'Output only. Generated by the Content API upon creation of a new `ConversionSource`. Format: [a-z]{4}:.+ The four characters before the colon represent the type of conversio source. Content after the colon represents the ID of the conversion source within that type. The ID of two different conversion sources might be the same across different types. The following type prefixes are supported: - galk: For GoogleAnalyticsLink sources. - mcdn: For MerchantCenterDestination sources.',
        readOnly: true,
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when an archived conversion source becomes permanently deleted and is no longer available to undelete.',
        readOnly: true,
      }),
    ),
    googleAnalyticsLink: Type.Optional(GoogleAnalyticsLinkSchema),
    merchantCenterDestination: Type.Optional(MerchantCenterDestinationSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('ARCHIVED'),
          Type.Literal('PENDING'),
        ],
        {
          description:
            "Output only. Current state of this conversion source. Can't be edited through the API.",
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'ConversionSource',
    description:
      'Represents a conversion source owned by a Merchant account. A merchant account can have up to 200 conversion sources.',
  },
)

export type ConversionSource = Static<typeof ConversionSourceSchema>

export const CssSchema = Type.Object(
  {
    cssDomainId: Type.Optional(
      Type.String({ description: 'Output only. Immutable. The CSS domain ID.', readOnly: true }),
    ),
    cssGroupId: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. The ID of the CSS group this CSS domain is affiliated with. Only populated for CSS group users.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          "Output only. Immutable. The CSS domain's display name, used when space is constrained.",
        readOnly: true,
      }),
    ),
    fullName: Type.Optional(
      Type.String({
        description: "Output only. Immutable. The CSS domain's full name.",
        readOnly: true,
      }),
    ),
    homepageUri: Type.Optional(
      Type.String({
        description: "Output only. Immutable. The CSS domain's homepage.",
        readOnly: true,
      }),
    ),
    labelIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of label IDs that are assigned to this CSS domain by its CSS group. Only populated for CSS group users.',
      }),
    ),
  },
  { ref: 'Css', description: 'Information about CSS domain.' },
)

export type Css = Static<typeof CssSchema>

export const CustomAttributeSchema = Type.Cyclic(
  {
    CustomAttributeSchema: Type.Object({
      groupValues: Type.Optional(
        Type.Array(Type.Ref('CustomAttributeSchema'), {
          description:
            'Subattributes within this attribute group. Exactly one of value or groupValues must be provided.',
        }),
      ),
      name: Type.Optional(
        Type.String({
          description:
            'The name of the attribute. Underscores will be replaced by spaces upon insertion.',
        }),
      ),
      value: Type.Optional(Type.String({ description: 'The value of the attribute.' })),
    }),
  },
  'CustomAttributeSchema',
  { ref: 'CustomAttribute' },
)

export type CustomAttribute = Static<typeof CustomAttributeSchema>

export const CustomerReturnReasonSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Description of the reason.' })),
    reasonCode: Type.Optional(
      Type.String({
        description:
          'Code of the return reason. Acceptable values are: - "`betterPriceFound`" - "`changedMind`" - "`damagedOrDefectiveItem`" - "`didNotMatchDescription`" - "`doesNotFit`" - "`expiredItem`" - "`incorrectItemReceived`" - "`noLongerNeeded`" - "`notSpecified`" - "`orderedWrongItem`" - "`other`" - "`qualityNotExpected`" - "`receivedTooLate`" - "`undeliverable`" ',
      }),
    ),
  },
  { ref: 'CustomerReturnReason' },
)

export type CustomerReturnReason = Static<typeof CustomerReturnReasonSchema>

export const CutoffTimeSchema = Type.Object(
  {
    hour: Type.Optional(
      Type.Integer({
        description:
          'Hour of the cutoff time until which an order has to be placed to be processed in the same day. Required.',
      }),
    ),
    minute: Type.Optional(
      Type.Integer({
        description:
          'Minute of the cutoff time until which an order has to be placed to be processed in the same day. Required.',
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        description:
          'Timezone identifier for the cutoff time (for example, "Europe/Zurich"). List of identifiers. Required.',
      }),
    ),
  },
  { ref: 'CutoffTime' },
)

export type CutoffTime = Static<typeof CutoffTimeSchema>

export const DatafeedFetchScheduleSchema = Type.Object(
  {
    dayOfMonth: Type.Optional(
      Type.Integer({ description: 'The day of the month the feed file should be fetched (1-31).' }),
    ),
    fetchUrl: Type.Optional(
      Type.String({
        description:
          'The URL where the feed file can be fetched. Google Merchant Center will support automatic scheduled uploads using the HTTP, HTTPS, FTP, or SFTP protocols, so the value will need to be a valid link using one of those four protocols.',
      }),
    ),
    hour: Type.Optional(
      Type.Integer({ description: 'The hour of the day the feed file should be fetched (0-23).' }),
    ),
    minuteOfHour: Type.Optional(
      Type.Integer({
        description: 'The minute of the hour the feed file should be fetched (0-59). Read-only.',
      }),
    ),
    password: Type.Optional(Type.String({ description: 'An optional password for fetch_url.' })),
    paused: Type.Optional(
      Type.Boolean({ description: 'Whether the scheduled fetch is paused or not.' }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          'Time zone used for schedule. UTC by default. For example, "America/Los_Angeles".',
      }),
    ),
    username: Type.Optional(Type.String({ description: 'An optional user name for fetch_url.' })),
    weekday: Type.Optional(
      Type.String({
        description:
          'The day of the week the feed file should be fetched. Acceptable values are: - "`monday`" - "`tuesday`" - "`wednesday`" - "`thursday`" - "`friday`" - "`saturday`" - "`sunday`" ',
      }),
    ),
  },
  {
    ref: 'DatafeedFetchSchedule',
    description:
      'The required fields vary based on the frequency of fetching. For a monthly fetch schedule, day_of_month and hour are required. For a weekly fetch schedule, weekday and hour are required. For a daily fetch schedule, only hour is required.',
  },
)

export type DatafeedFetchSchedule = Static<typeof DatafeedFetchScheduleSchema>

export const DatafeedFormatSchema = Type.Object(
  {
    columnDelimiter: Type.Optional(
      Type.String({
        description:
          'Delimiter for the separation of values in a delimiter-separated values feed. If not specified, the delimiter will be auto-detected. Ignored for non-DSV data feeds. Acceptable values are: - "`pipe`" - "`tab`" - "`tilde`" ',
      }),
    ),
    fileEncoding: Type.Optional(
      Type.String({
        description:
          'Character encoding scheme of the data feed. If not specified, the encoding will be auto-detected. Acceptable values are: - "`latin-1`" - "`utf-16be`" - "`utf-16le`" - "`utf-8`" - "`windows-1252`" ',
      }),
    ),
    quotingMode: Type.Optional(
      Type.String({
        description:
          'Specifies how double quotes are interpreted. If not specified, the mode will be auto-detected. Ignored for non-DSV data feeds. Acceptable values are: - "`normal character`" - "`value quoting`" ',
      }),
    ),
  },
  { ref: 'DatafeedFormat' },
)

export type DatafeedFormat = Static<typeof DatafeedFormatSchema>

export const DatafeedTargetSchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({
        description:
          'Deprecated. Use `feedLabel` instead. The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
      }),
    ),
    excludedDestinations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of destinations to exclude for this target (corresponds to cleared check boxes in Merchant Center). Products that are excluded from all destinations for more than 7 days are automatically deleted.',
      }),
    ),
    feedLabel: Type.Optional(
      Type.String({
        description:
          'Feed label for the DatafeedTarget. Either `country` or `feedLabel` is required. If both `feedLabel` and `country` is specified, the values must match. Must be less than or equal to 20 uppercase letters (A-Z), numbers (0-9), and dashes (-).',
      }),
    ),
    includedDestinations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`.',
      }),
    ),
    language: Type.Optional(
      Type.String({
        description:
          'The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targets[].country`.',
      }),
    ),
    targetCountries: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The countries where the items may be displayed. Represented as a CLDR territory code. Will be ignored for "product inventory" feeds.',
      }),
    ),
  },
  { ref: 'DatafeedTarget' },
)

export type DatafeedTarget = Static<typeof DatafeedTargetSchema>

export const DatafeedSchema = Type.Object(
  {
    attributeLanguage: Type.Optional(
      Type.String({
        description:
          'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
      }),
    ),
    contentType: Type.Optional(
      Type.String({
        description:
          'Required. The type of data feed. For product inventory feeds, only feeds for local stores, not online stores, are supported. Acceptable values are: - "`local products`" - "`product inventory`" - "`products`" ',
      }),
    ),
    fetchSchedule: Type.Optional(DatafeedFetchScheduleSchema),
    fileName: Type.Optional(
      Type.String({
        description: 'Required. The filename of the feed. All feeds must have a unique file name.',
      }),
    ),
    format: Type.Optional(DatafeedFormatSchema),
    id: Type.Optional(
      Type.String({ description: 'Required for update. The ID of the data feed.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#datafeed`"',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Required for insert. A descriptive name of the data feed.' }),
    ),
    targets: Type.Optional(
      Type.Array(DatafeedTargetSchema, {
        description: 'The targets this feed should apply to (country, language, destinations).',
      }),
    ),
  },
  { ref: 'Datafeed', description: 'Datafeed configuration data.' },
)

export type Datafeed = Static<typeof DatafeedSchema>

export const DatafeedStatusExampleSchema = Type.Object(
  {
    itemId: Type.Optional(Type.String({ description: 'The ID of the example item.' })),
    lineNumber: Type.Optional(
      Type.String({ description: 'Line number in the data feed where the example is found.' }),
    ),
    value: Type.Optional(Type.String({ description: 'The problematic value.' })),
  },
  { ref: 'DatafeedStatusExample', description: 'An example occurrence for a particular error.' },
)

export type DatafeedStatusExample = Static<typeof DatafeedStatusExampleSchema>

export const DatafeedStatusErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The code of the error, for example, "validation/invalid_value".',
      }),
    ),
    count: Type.Optional(
      Type.String({ description: 'The number of occurrences of the error in the feed.' }),
    ),
    examples: Type.Optional(
      Type.Array(DatafeedStatusExampleSchema, {
        description: 'A list of example occurrences of the error, grouped by product.',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'The error message, for example, "Invalid price".' }),
    ),
  },
  {
    ref: 'DatafeedStatusError',
    description: 'An error occurring in the feed, like "invalid price".',
  },
)

export type DatafeedStatusError = Static<typeof DatafeedStatusErrorSchema>

export const DatafeedStatusSchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({
        description:
          'The country for which the status is reported, represented as a CLDR territory code.',
      }),
    ),
    datafeedId: Type.Optional(
      Type.String({ description: 'The ID of the feed for which the status is reported.' }),
    ),
    errors: Type.Optional(
      Type.Array(DatafeedStatusErrorSchema, {
        description: 'The list of errors occurring in the feed.',
      }),
    ),
    feedLabel: Type.Optional(
      Type.String({ description: 'The feed label status is reported for.' }),
    ),
    itemsTotal: Type.Optional(
      Type.String({ description: 'The number of items in the feed that were processed.' }),
    ),
    itemsValid: Type.Optional(
      Type.String({ description: 'The number of items in the feed that were valid.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedStatus`"',
      }),
    ),
    language: Type.Optional(
      Type.String({
        description: 'The two-letter ISO 639-1 language for which the status is reported.',
      }),
    ),
    lastUploadDate: Type.Optional(
      Type.String({ description: 'The last date at which the feed was uploaded.' }),
    ),
    processingStatus: Type.Optional(
      Type.String({
        description:
          'The processing status of the feed. Acceptable values are: - "`"`failure`": The feed could not be processed or all items had errors.`" - "`in progress`": The feed is being processed. - "`none`": The feed has not yet been processed. For example, a feed that has never been uploaded will have this processing status. - "`success`": The feed was processed successfully, though some items might have had errors. ',
      }),
    ),
    warnings: Type.Optional(
      Type.Array(DatafeedStatusErrorSchema, {
        description: 'The list of errors occurring in the feed.',
      }),
    ),
  },
  {
    ref: 'DatafeedStatus',
    description:
      'The status of a datafeed, that is, the result of the last retrieval of the datafeed computed asynchronously when the feed processing is finished.',
  },
)

export type DatafeedStatus = Static<typeof DatafeedStatusSchema>

export const DatafeedsCustomBatchRequestEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'An entry ID, unique within the batch request.' }),
    ),
    datafeed: Type.Optional(DatafeedSchema),
    datafeedId: Type.Optional(
      Type.String({ description: 'The ID of the data feed to get, delete or fetch.' }),
    ),
    merchantId: Type.Optional(Type.String({ description: 'The ID of the managing account.' })),
    method: Type.Optional(
      Type.String({
        description:
          'The method of the batch entry. Acceptable values are: - "`delete`" - "`fetchNow`" - "`get`" - "`insert`" - "`update`" ',
      }),
    ),
  },
  {
    ref: 'DatafeedsCustomBatchRequestEntry',
    description: 'A batch entry encoding a single non-batch datafeeds request.',
  },
)

export type DatafeedsCustomBatchRequestEntry = Static<typeof DatafeedsCustomBatchRequestEntrySchema>

export const DatafeedsCustomBatchRequestSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(DatafeedsCustomBatchRequestEntrySchema, {
        description: 'The request entries to be processed in the batch.',
      }),
    ),
  },
  { ref: 'DatafeedsCustomBatchRequest' },
)

export type DatafeedsCustomBatchRequest = Static<typeof DatafeedsCustomBatchRequestSchema>

export const DatafeedsCustomBatchResponseEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'The ID of the request entry this entry responds to.' }),
    ),
    datafeed: Type.Optional(DatafeedSchema),
    errors: Type.Optional(ErrorsSchema),
  },
  {
    ref: 'DatafeedsCustomBatchResponseEntry',
    description: 'A batch entry encoding a single non-batch datafeeds response.',
  },
)

export type DatafeedsCustomBatchResponseEntry = Static<
  typeof DatafeedsCustomBatchResponseEntrySchema
>

export const DatafeedsCustomBatchResponseSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(DatafeedsCustomBatchResponseEntrySchema, {
        description: 'The result of the execution of the batch requests.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedsCustomBatchResponse`".',
      }),
    ),
  },
  { ref: 'DatafeedsCustomBatchResponse' },
)

export type DatafeedsCustomBatchResponse = Static<typeof DatafeedsCustomBatchResponseSchema>

export const DatafeedsFetchNowResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedsFetchNowResponse`".',
      }),
    ),
  },
  { ref: 'DatafeedsFetchNowResponse' },
)

export type DatafeedsFetchNowResponse = Static<typeof DatafeedsFetchNowResponseSchema>

export const DatafeedsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedsListResponse`".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The token for the retrieval of the next page of datafeeds.' }),
    ),
    resources: Type.Optional(Type.Array(DatafeedSchema)),
  },
  { ref: 'DatafeedsListResponse' },
)

export type DatafeedsListResponse = Static<typeof DatafeedsListResponseSchema>

export const DatafeedstatusesCustomBatchRequestEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'An entry ID, unique within the batch request.' }),
    ),
    country: Type.Optional(
      Type.String({
        description:
          'Deprecated. Use `feedLabel` instead. The country to get the datafeed status for. If this parameter is provided, then `language` must also be provided. Note that for multi-target datafeeds this parameter is required.',
      }),
    ),
    datafeedId: Type.Optional(Type.String({ description: 'The ID of the data feed to get.' })),
    feedLabel: Type.Optional(
      Type.String({
        description:
          'The feed label to get the datafeed status for. If this parameter is provided, then `language` must also be provided. Note that for multi-target datafeeds this parameter is required.',
      }),
    ),
    language: Type.Optional(
      Type.String({
        description:
          'The language to get the datafeed status for. If this parameter is provided then `country` must also be provided. Note that for multi-target datafeeds this parameter is required.',
      }),
    ),
    merchantId: Type.Optional(Type.String({ description: 'The ID of the managing account.' })),
    method: Type.Optional(
      Type.String({
        description: 'The method of the batch entry. Acceptable values are: - "`get`" ',
      }),
    ),
  },
  {
    ref: 'DatafeedstatusesCustomBatchRequestEntry',
    description: 'A batch entry encoding a single non-batch datafeedstatuses request.',
  },
)

export type DatafeedstatusesCustomBatchRequestEntry = Static<
  typeof DatafeedstatusesCustomBatchRequestEntrySchema
>

export const DatafeedstatusesCustomBatchRequestSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(DatafeedstatusesCustomBatchRequestEntrySchema, {
        description: 'The request entries to be processed in the batch.',
      }),
    ),
  },
  { ref: 'DatafeedstatusesCustomBatchRequest' },
)

export type DatafeedstatusesCustomBatchRequest = Static<
  typeof DatafeedstatusesCustomBatchRequestSchema
>

export const DatafeedstatusesCustomBatchResponseEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'The ID of the request entry this entry responds to.' }),
    ),
    datafeedStatus: Type.Optional(DatafeedStatusSchema),
    errors: Type.Optional(ErrorsSchema),
  },
  {
    ref: 'DatafeedstatusesCustomBatchResponseEntry',
    description: 'A batch entry encoding a single non-batch datafeedstatuses response.',
  },
)

export type DatafeedstatusesCustomBatchResponseEntry = Static<
  typeof DatafeedstatusesCustomBatchResponseEntrySchema
>

export const DatafeedstatusesCustomBatchResponseSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(DatafeedstatusesCustomBatchResponseEntrySchema, {
        description: 'The result of the execution of the batch requests.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedstatusesCustomBatchResponse`".',
      }),
    ),
  },
  { ref: 'DatafeedstatusesCustomBatchResponse' },
)

export type DatafeedstatusesCustomBatchResponse = Static<
  typeof DatafeedstatusesCustomBatchResponseSchema
>

export const DatafeedstatusesListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#datafeedstatusesListResponse`".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'The token for the retrieval of the next page of datafeed statuses.',
      }),
    ),
    resources: Type.Optional(Type.Array(DatafeedStatusSchema)),
  },
  { ref: 'DatafeedstatusesListResponse' },
)

export type DatafeedstatusesListResponse = Static<typeof DatafeedstatusesListResponseSchema>

export const TimeZoneSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'IANA Time Zone Database time zone, e.g. "America/New_York".' }),
    ),
    version: Type.Optional(
      Type.String({
        description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".',
      }),
    ),
  },
  {
    ref: 'TimeZone',
    description:
      'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  },
)

export type TimeZone = Static<typeof TimeZoneSchema>

export const DateTimeSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
      }),
    ),
    hours: Type.Optional(
      Type.Integer({
        description:
          'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: Type.Optional(
      Type.Integer({
        description: 'Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.',
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
      }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description:
          'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
      }),
    ),
    seconds: Type.Optional(
      Type.Integer({
        description:
          'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
    timeZone: Type.Optional(TimeZoneSchema),
    utcOffset: Type.Optional(
      Type.String({
        description:
          'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
      }),
    ),
  },
  {
    ref: 'DateTime',
    description:
      "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
  },
)

export type DateTime = Static<typeof DateTimeSchema>

export const DeliveryAreaPostalCodeRangeSchema = Type.Object(
  {
    firstPostalCode: Type.Optional(
      Type.String({
        description:
          'Required. A postal code or a pattern of the form prefix* denoting the inclusive lower bound of the range defining the area. Examples values: `"94108"`, `"9410*"`, `"9*"`.',
      }),
    ),
    lastPostalCode: Type.Optional(
      Type.String({
        description:
          'A postal code or a pattern of the form prefix* denoting the inclusive upper bound of the range defining the area (for example [070* - 078*] results in the range [07000 - 07899]). It must have the same length as `firstPostalCode`: if `firstPostalCode` is a postal code then `lastPostalCode` must be a postal code too; if firstPostalCode is a pattern then `lastPostalCode` must be a pattern with the same prefix length. Ignored if not set, then the area is defined as being all the postal codes matching `firstPostalCode`.',
      }),
    ),
  },
  {
    ref: 'DeliveryAreaPostalCodeRange',
    description:
      'A range of postal codes that defines the delivery area. Only set `firstPostalCode` when specifying a single postal code.',
  },
)

export type DeliveryAreaPostalCodeRange = Static<typeof DeliveryAreaPostalCodeRangeSchema>

export const DeliveryAreaSchema = Type.Object(
  {
    countryCode: Type.Optional(
      Type.String({
        description:
          'Required. The country that the product can be delivered to. Submit a [unicode CLDR region](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) such as `US` or `CH`.',
      }),
    ),
    postalCodeRange: Type.Optional(DeliveryAreaPostalCodeRangeSchema),
    regionCode: Type.Optional(
      Type.String({
        description:
          'A state, territory, or prefecture. This is supported for the United States, Australia, and Japan. Provide a subdivision code from the ISO 3166-2 code tables ([US](https://en.wikipedia.org/wiki/ISO_3166-2:US), [AU](https://en.wikipedia.org/wiki/ISO_3166-2:AU), or [JP](https://en.wikipedia.org/wiki/ISO_3166-2:JP)) without country prefix (for example, `"NY"`, `"NSW"`, `"03"`).',
      }),
    ),
  },
  {
    ref: 'DeliveryArea',
    description:
      'A delivery area for the product. Only one of `countryCode` or `postalCodeRange` must be set.',
  },
)

export type DeliveryArea = Static<typeof DeliveryAreaSchema>

export const HolidayCutoffSchema = Type.Object(
  {
    deadlineDate: Type.Optional(
      Type.String({
        description:
          'Date of the order deadline, in ISO 8601 format. For example, "2016-11-29" for 29th November 2016. Required.',
      }),
    ),
    deadlineHour: Type.Optional(
      Type.Integer({
        description:
          'Hour of the day on the deadline date until which the order has to be placed to qualify for the delivery guarantee. Possible values are: 0 (midnight), 1, ..., 12 (noon), 13, ..., 23. Required.',
      }),
    ),
    deadlineTimezone: Type.Optional(
      Type.String({
        description:
          'Timezone identifier for the deadline hour (for example, "Europe/Zurich"). List of identifiers. Required.',
      }),
    ),
    holidayId: Type.Optional(
      Type.String({ description: 'Unique identifier for the holiday. Required.' }),
    ),
    visibleFromDate: Type.Optional(
      Type.String({
        description:
          'Date on which the deadline will become visible to consumers in ISO 8601 format. For example, "2016-10-31" for 31st October 2016. Required.',
      }),
    ),
  },
  { ref: 'HolidayCutoff' },
)

export type HolidayCutoff = Static<typeof HolidayCutoffSchema>

export const TransitTableTransitTimeRowTransitTimeValueSchema = Type.Object(
  {
    maxTransitTimeInDays: Type.Optional(
      Type.Integer({ description: 'Must be greater than or equal to `minTransitTimeInDays`.' }),
    ),
    minTransitTimeInDays: Type.Optional(
      Type.Integer({
        description:
          'Transit time range (min-max) in business days. 0 means same day delivery, 1 means next day delivery.',
      }),
    ),
  },
  { ref: 'TransitTableTransitTimeRowTransitTimeValue' },
)

export type TransitTableTransitTimeRowTransitTimeValue = Static<
  typeof TransitTableTransitTimeRowTransitTimeValueSchema
>

export const TransitTableTransitTimeRowSchema = Type.Object(
  { values: Type.Optional(Type.Array(TransitTableTransitTimeRowTransitTimeValueSchema)) },
  { ref: 'TransitTableTransitTimeRow' },
)

export type TransitTableTransitTimeRow = Static<typeof TransitTableTransitTimeRowSchema>

export const TransitTableSchema = Type.Object(
  {
    postalCodeGroupNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of postal group names. The last value can be `"all other locations"`. Example: `["zone 1", "zone 2", "all other locations"]`. The referred postal code groups must match the delivery country of the service.',
      }),
    ),
    rows: Type.Optional(Type.Array(TransitTableTransitTimeRowSchema)),
    transitTimeLabels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of transit time labels. The last value can be `"all other labels"`. Example: `["food", "electronics", "all other labels"]`.',
      }),
    ),
  },
  { ref: 'TransitTable' },
)

export type TransitTable = Static<typeof TransitTableSchema>

export const WarehouseBasedDeliveryTimeSchema = Type.Object(
  {
    carrier: Type.Optional(
      Type.String({
        description:
          'Required. Carrier, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved through the `listSupportedCarriers` method.',
      }),
    ),
    carrierService: Type.Optional(
      Type.String({
        description:
          'Required. Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved through the `listSupportedCarriers` method. The name of the service must be in the eddSupportedServices list.',
      }),
    ),
    originAdministrativeArea: Type.Optional(
      Type.String({ description: "Shipping origin's state." }),
    ),
    originCity: Type.Optional(Type.String({ description: "Shipping origin's city." })),
    originCountry: Type.Optional(
      Type.String({
        description:
          "Shipping origin's country represented as a [CLDR territory code](https://github.com/unicode-org/cldr/blob/latest/common/main/en.xml).",
      }),
    ),
    originPostalCode: Type.Optional(Type.String({ description: 'Shipping origin.' })),
    originStreetAddress: Type.Optional(
      Type.String({ description: "Shipping origin's street address." }),
    ),
    warehouseName: Type.Optional(
      Type.String({
        description:
          'The name of the warehouse. Warehouse name need to be matched with name. If warehouseName is set, the below fields will be ignored. The warehouse info will be read from warehouse.',
      }),
    ),
  },
  { ref: 'WarehouseBasedDeliveryTime' },
)

export type WarehouseBasedDeliveryTime = Static<typeof WarehouseBasedDeliveryTimeSchema>

export const DeliveryTimeSchema = Type.Object(
  {
    cutoffTime: Type.Optional(CutoffTimeSchema),
    handlingBusinessDayConfig: Type.Optional(BusinessDayConfigSchema),
    holidayCutoffs: Type.Optional(
      Type.Array(HolidayCutoffSchema, {
        description:
          'Holiday cutoff definitions. If configured, they specify order cutoff times for holiday-specific shipping.',
      }),
    ),
    maxHandlingTimeInDays: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of business days spent before an order is shipped. 0 means same day shipped, 1 means next day shipped. Must be greater than or equal to `minHandlingTimeInDays`.',
      }),
    ),
    maxTransitTimeInDays: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of business days that are spent in transit. 0 means same day delivery, 1 means next day delivery. Must be greater than or equal to `minTransitTimeInDays`.',
      }),
    ),
    minHandlingTimeInDays: Type.Optional(
      Type.Integer({
        description:
          'Minimum number of business days spent before an order is shipped. 0 means same day shipped, 1 means next day shipped.',
      }),
    ),
    minTransitTimeInDays: Type.Optional(
      Type.Integer({
        description:
          'Minimum number of business days that are spent in transit. 0 means same day delivery, 1 means next day delivery. Either `{min,max}TransitTimeInDays` or `transitTimeTable` must be set, but not both.',
      }),
    ),
    transitBusinessDayConfig: Type.Optional(BusinessDayConfigSchema),
    transitTimeTable: Type.Optional(TransitTableSchema),
    warehouseBasedDeliveryTimes: Type.Optional(
      Type.Array(WarehouseBasedDeliveryTimeSchema, {
        description:
          'Indicates that the delivery time should be calculated per warehouse (shipping origin location) based on the settings of the selected carrier. When set, no other transit time related field in DeliveryTime should be set.',
      }),
    ),
  },
  { ref: 'DeliveryTime' },
)

export type DeliveryTime = Static<typeof DeliveryTimeSchema>

export const FreeListingsProgramStatusReviewIneligibilityReasonDetailsSchema = Type.Object(
  {
    cooldownTime: Type.Optional(
      Type.String({
        description:
          'This timestamp represents end of cooldown period for review ineligbility reason `IN_COOLDOWN_PERIOD`.',
      }),
    ),
  },
  {
    ref: 'FreeListingsProgramStatusReviewIneligibilityReasonDetails',
    description: 'Additional details for review ineligibility reasons.',
  },
)

export type FreeListingsProgramStatusReviewIneligibilityReasonDetails = Static<
  typeof FreeListingsProgramStatusReviewIneligibilityReasonDetailsSchema
>

export const FreeListingsProgramStatusRegionStatusSchema = Type.Object(
  {
    disapprovalDate: Type.Optional(
      Type.String({
        description:
          'Date by which eligibilityStatus will go from `WARNING` to `DISAPPROVED`. Only visible when your eligibilityStatus is WARNING. In [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DD`.',
      }),
    ),
    eligibilityStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('APPROVED'),
          Type.Literal('DISAPPROVED'),
          Type.Literal('WARNING'),
          Type.Literal('UNDER_REVIEW'),
          Type.Literal('PENDING_REVIEW'),
          Type.Literal('ONBOARDING'),
        ],
        { description: 'Eligibility status of the standard free listing program.' },
      ),
    ),
    onboardingIssues: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Issues that must be fixed to be eligible for review.',
      }),
    ),
    regionCodes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) codes for all the regions with the same `eligibilityStatus` and `reviewEligibility`.',
      }),
    ),
    reviewEligibilityStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('REVIEW_ELIGIBILITY_UNSPECIFIED'),
          Type.Literal('ELIGIBLE'),
          Type.Literal('INELIGIBLE'),
        ],
        {
          description:
            'If a program is eligible for review in a specific region. Only visible if `eligibilityStatus` is `DISAPPROVED`.',
        },
      ),
    ),
    reviewIneligibilityReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('REVIEW_INELIGIBILITY_REASON_UNSPECIFIED'),
          Type.Literal('ONBOARDING_ISSUES'),
          Type.Literal('NOT_ENOUGH_OFFERS'),
          Type.Literal('IN_COOLDOWN_PERIOD'),
          Type.Literal('ALREADY_UNDER_REVIEW'),
          Type.Literal('NO_REVIEW_REQUIRED'),
          Type.Literal('WILL_BE_REVIEWED_AUTOMATICALLY'),
          Type.Literal('IS_RETIRED'),
          Type.Literal('ALREADY_REVIEWED'),
        ],
        { description: 'Review ineligibility reason if account is not eligible for review.' },
      ),
    ),
    reviewIneligibilityReasonDescription: Type.Optional(
      Type.String({
        description:
          'Reason a program in a specific region isn’t eligible for review. Only visible if `reviewEligibilityStatus` is `INELIGIBLE`.',
      }),
    ),
    reviewIneligibilityReasonDetails: Type.Optional(
      FreeListingsProgramStatusReviewIneligibilityReasonDetailsSchema,
    ),
    reviewIssues: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Issues evaluated in the review process. Fix all issues before requesting a review.',
      }),
    ),
  },
  { ref: 'FreeListingsProgramStatusRegionStatus', description: 'Status of program and region.' },
)

export type FreeListingsProgramStatusRegionStatus = Static<
  typeof FreeListingsProgramStatusRegionStatusSchema
>

export const FreeListingsProgramStatusSchema = Type.Object(
  {
    globalState: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROGRAM_STATE_UNSPECIFIED'),
          Type.Literal('NOT_ENABLED'),
          Type.Literal('NO_OFFERS_UPLOADED'),
          Type.Literal('ENABLED'),
        ],
        {
          description:
            'State of the program. `ENABLED` if there are offers for at least one region.',
        },
      ),
    ),
    regionStatuses: Type.Optional(
      Type.Array(FreeListingsProgramStatusRegionStatusSchema, {
        description:
          'Status of the program in each region. Regions with the same status and review eligibility are grouped together in `regionCodes`.',
      }),
    ),
  },
  {
    ref: 'FreeListingsProgramStatus',
    description: 'Response message for GetFreeListingsProgramStatus.',
  },
)

export type FreeListingsProgramStatus = Static<typeof FreeListingsProgramStatusSchema>

export const RecommendationCallToActionSchema = Type.Object(
  {
    intent: Type.Optional(
      Type.String({
        description:
          'Output only. Intent of the action. This value describes the intent (for example, `OPEN_CREATE_EMAIL_CAMPAIGN_FLOW`) and can vary from recommendation to recommendation. This value can change over time for the same recommendation. Currently available intent values: - OPEN_CREATE_EMAIL_CAMPAIGN_FLOW: Opens a user journey where they can create a marketing email campaign. (No default URL) - OPEN_CREATE_COLLECTION_TAB: Opens a user journey where they can [create a collection](https://support.google.com/merchants/answer/9703228) for their Merchant account. (No default URL)',
        readOnly: true,
      }),
    ),
    localizedText: Type.Optional(
      Type.String({
        description: 'Output only. Localized text of the CTA. Optional.',
        readOnly: true,
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'Optional. URL of the CTA. This field will only be set for some recommendations where there is a suggested landing URL. Otherwise it will be set to an empty string. We recommend developers to use their own custom landing page according to the description of the intent field above when this uri field is empty.',
      }),
    ),
  },
  {
    ref: 'RecommendationCallToAction',
    description:
      'Call to action (CTA) that explains how a merchant can implement this recommendation',
  },
)

export type RecommendationCallToAction = Static<typeof RecommendationCallToActionSchema>

export const RecommendationDescriptionSchema = Type.Object(
  {
    text: Type.Optional(
      Type.String({ description: 'Output only. Text of the description.', readOnly: true }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('DESCRIPTION_TYPE_UNSPECIFIED'), Type.Literal('SHORT'), Type.Literal('LONG')],
        { description: 'Output only. Type of the description.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'RecommendationDescription',
    description: 'Google-provided description for the recommendation.',
  },
)

export type RecommendationDescription = Static<typeof RecommendationDescriptionSchema>

export const RecommendationCreativeSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [Type.Literal('CREATIVE_TYPE_UNSPECIFIED'), Type.Literal('VIDEO'), Type.Literal('PHOTO')],
        { description: 'Type of the creative.' },
      ),
    ),
    uri: Type.Optional(Type.String({ description: 'URL of the creative.' })),
  },
  {
    ref: 'RecommendationCreative',
    description:
      'Creative is a multimedia attachment to recommendation that can be used on the frontend.',
  },
)

export type RecommendationCreative = Static<typeof RecommendationCreativeSchema>

export const RecommendationSchema = Type.Object(
  {
    additionalCallToAction: Type.Optional(
      Type.Array(RecommendationCallToActionSchema, {
        description: 'Output only. CTAs of this recommendation. Repeated.',
        readOnly: true,
      }),
    ),
    additionalDescriptions: Type.Optional(
      Type.Array(RecommendationDescriptionSchema, {
        description:
          'Output only. List of additional localized descriptions for a recommendation. Localication uses the `languageCode` field in `GenerateRecommendations` requests. Not all description types are guaranteed to be present and we recommend to rely on default description.',
        readOnly: true,
      }),
    ),
    creative: Type.Optional(
      Type.Array(RecommendationCreativeSchema, {
        description: 'Output only. Any creatives attached to the recommendation. Repeated.',
        readOnly: true,
      }),
    ),
    defaultCallToAction: Type.Optional(RecommendationCallToActionSchema),
    defaultDescription: Type.Optional(
      Type.String({
        description:
          'Optional. Localized recommendation description. The localization the {@link `GenerateRecommendationsRequest.language_code`} field in {@link `GenerateRecommendationsRequest`} requests.',
      }),
    ),
    numericalImpact: Type.Optional(
      Type.Integer({
        description:
          "Optional. A numerical score of the impact from the recommendation's description. For example, a recommendation might suggest an upward trend in sales for a certain product. Higher number means larger impact.",
      }),
    ),
    paid: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates whether a user needs to pay when they complete the user journey suggested by the recommendation.',
      }),
    ),
    recommendationName: Type.Optional(
      Type.String({
        description:
          'Optional. Localized recommendation name. The localization uses the {@link `GenerateRecommendationsRequest.language_code`} field in {@link `GenerateRecommendationsRequest`} requests.',
      }),
    ),
    subType: Type.Optional(
      Type.String({
        description:
          'Optional. Subtype of the recommendations. Only applicable when multiple recommendations can be generated per type, and is used as an identifier of recommendation under the same recommendation type.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Optional. Localized Recommendation Title. Localization uses the {@link `GenerateRecommendationsRequest.language_code`} field in {@link `GenerateRecommendationsRequest`} requests.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Output only. Type of the recommendation. List of currently available recommendation types: - OPPORTUNITY_CREATE_NEW_COLLECTION - OPPORTUNITY_CREATE_EMAIL_CAMPAIGN',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Recommendation',
    description:
      "Recommendations are suggested ways to improve your merchant account's performance. For example, to engage with a feature, or start using a new Google product.",
  },
)

export type Recommendation = Static<typeof RecommendationSchema>

export const GenerateRecommendationsResponseSchema = Type.Object(
  {
    recommendations: Type.Optional(
      Type.Array(RecommendationSchema, { description: 'Recommendations generated for a request.' }),
    ),
    responseToken: Type.Optional(
      Type.String({
        description:
          "Output only. Response token is a string created for each `GenerateRecommendationsResponse`. This token doesn't expire, and is globally unique. This token must be used when reporting interactions for recommendations.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GenerateRecommendationsResponse',
    description: 'Response containing generated recommendations.',
  },
)

export type GenerateRecommendationsResponse = Static<typeof GenerateRecommendationsResponseSchema>

export const GmbAccountsGmbAccountSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ description: 'The email which identifies the Business Profile.' }),
    ),
    listingCount: Type.Optional(
      Type.String({ description: 'Number of listings under this account.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the Business Profile.' })),
    type: Type.Optional(
      Type.String({ description: 'The type of the Business Profile (User or Business).' }),
    ),
  },
  { ref: 'GmbAccountsGmbAccount' },
)

export type GmbAccountsGmbAccount = Static<typeof GmbAccountsGmbAccountSchema>

export const GmbAccountsSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'The ID of the Merchant Center account.' }),
    ),
    gmbAccounts: Type.Optional(
      Type.Array(GmbAccountsGmbAccountSchema, {
        description: 'A list of Business Profiles which are available to the merchant.',
      }),
    ),
  },
  { ref: 'GmbAccounts' },
)

export type GmbAccounts = Static<typeof GmbAccountsSchema>

export const LocationIdSetSchema = Type.Object(
  {
    locationIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A non-empty list of location IDs. They must all be of the same location type (for example, state).',
      }),
    ),
  },
  { ref: 'LocationIdSet' },
)

export type LocationIdSet = Static<typeof LocationIdSetSchema>

export const WeightSchema = Type.Object(
  {
    unit: Type.Optional(
      Type.String({
        description: 'Required. The weight unit. Acceptable values are: - "`kg`" - "`lb`" ',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Required. The weight represented as a number. The weight can have a maximum precision of four decimal places.',
      }),
    ),
  },
  { ref: 'Weight' },
)

export type Weight = Static<typeof WeightSchema>

export const HeadersSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationIdSetSchema, {
        description:
          'A list of location ID sets. Must be non-empty. Can only be set if all other fields are not set.',
      }),
    ),
    numberOfItems: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of inclusive number of items upper bounds. The last value can be `"infinity"`. For example `["10", "50", "infinity"]` represents the headers "<= 10 items", "<= 50 items", and "> 50 items". Must be non-empty. Can only be set if all other fields are not set.',
      }),
    ),
    postalCodeGroupNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of postal group names. The last value can be `"all other locations"`. Example: `["zone 1", "zone 2", "all other locations"]`. The referred postal code groups must match the delivery country of the service. Must be non-empty. Can only be set if all other fields are not set.',
      }),
    ),
    prices: Type.Optional(
      Type.Array(PriceSchema, {
        description:
          'A list of inclusive order price upper bounds. The last price\'s value can be `"infinity"`. For example `[{"value": "10", "currency": "USD"}, {"value": "500", "currency": "USD"}, {"value": "infinity", "currency": "USD"}]` represents the headers "<= $10", "<= $500", and "> $500". All prices within a service must have the same currency. Must be non-empty. Can only be set if all other fields are not set.',
      }),
    ),
    weights: Type.Optional(
      Type.Array(WeightSchema, {
        description:
          'A list of inclusive order weight upper bounds. The last weight\'s value can be `"infinity"`. For example `[{"value": "10", "unit": "kg"}, {"value": "50", "unit": "kg"}, {"value": "infinity", "unit": "kg"}]` represents the headers "<= 10kg", "<= 50kg", and "> 50kg". All weights within a service must have the same unit. Must be non-empty. Can only be set if all other fields are not set.',
      }),
    ),
  },
  {
    ref: 'Headers',
    description:
      'A non-empty list of row or column headers for a table. Exactly one of `prices`, `weights`, `numItems`, `postalCodeGroupNames`, or `location` must be set.',
  },
)

export type Headers = Static<typeof HeadersSchema>

export const HolidaysHolidaySchema = Type.Object(
  {
    countryCode: Type.Optional(
      Type.String({
        description:
          'The CLDR territory code of the country in which the holiday is available. For example, "US", "DE", "GB". A holiday cutoff can only be configured in a shipping settings service with matching delivery country. Always present.',
      }),
    ),
    date: Type.Optional(
      Type.String({
        description:
          'Date of the holiday, in ISO 8601 format. For example, "2016-12-25" for Christmas 2016. Always present.',
      }),
    ),
    deliveryGuaranteeDate: Type.Optional(
      Type.String({
        description:
          'Date on which the order has to arrive at the customer\'s, in ISO 8601 format. For example, "2016-12-24" for 24th December 2016. Always present.',
      }),
    ),
    deliveryGuaranteeHour: Type.Optional(
      Type.String({
        description:
          "Hour of the day in the delivery location's timezone on the guaranteed delivery date by which the order has to arrive at the customer's. Possible values are: 0 (midnight), 1, ..., 12 (noon), 13, ..., 23. Always present.",
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier for the holiday to be used when configuring holiday cutoffs. Always present.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The holiday type. Always present. Acceptable values are: - "`Christmas`" - "`Easter`" - "`Father\'s Day`" - "`Halloween`" - "`Independence Day (USA)`" - "`Mother\'s Day`" - "`Thanksgiving`" - "`Valentine\'s Day`" ',
      }),
    ),
  },
  { ref: 'HolidaysHoliday' },
)

export type HolidaysHoliday = Static<typeof HolidaysHolidaySchema>

export const InapplicabilityDetailsSchema = Type.Object(
  {
    inapplicableCount: Type.Optional(
      Type.String({ description: 'Count of this inapplicable reason code.' }),
    ),
    inapplicableReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('INAPPLICABLE_REASON_UNSPECIFIED'),
          Type.Literal('CANNOT_BEAT_BUYBOX_WINNER'),
          Type.Literal('ALREADY_WINNING_BUYBOX'),
          Type.Literal('TRIUMPHED_OVER_BY_SAME_TYPE_RULE'),
          Type.Literal('TRIUMPHED_OVER_BY_OTHER_RULE_ON_OFFER'),
          Type.Literal('RESTRICTIONS_NOT_MET'),
          Type.Literal('UNCATEGORIZED'),
          Type.Literal('INVALID_AUTO_PRICE_MIN'),
          Type.Literal('INVALID_FLOOR_CONFIG'),
        ],
        { description: 'Reason code this rule was not applicable.' },
      ),
    ),
  },
  { ref: 'InapplicabilityDetails', description: 'Map of inapplicability details.' },
)

export type InapplicabilityDetails = Static<typeof InapplicabilityDetailsSchema>

export const InstallmentSchema = Type.Object(
  {
    amount: Type.Optional(PriceSchema),
    months: Type.Optional(
      Type.String({ description: 'The number of installments the buyer has to pay.' }),
    ),
  },
  { ref: 'Installment' },
)

export type Installment = Static<typeof InstallmentSchema>

export const InvoiceSummaryAdditionalChargeSummarySchema = Type.Object(
  {
    totalAmount: Type.Optional(AmountSchema),
    type: Type.Optional(
      Type.String({
        description:
          '[required] Type of the additional charge. Acceptable values are: - "`shipping`" ',
      }),
    ),
  },
  { ref: 'InvoiceSummaryAdditionalChargeSummary' },
)

export type InvoiceSummaryAdditionalChargeSummary = Static<
  typeof InvoiceSummaryAdditionalChargeSummarySchema
>

export const InvoiceSummarySchema = Type.Object(
  {
    additionalChargeSummaries: Type.Optional(
      Type.Array(InvoiceSummaryAdditionalChargeSummarySchema, {
        description: 'Summary of the total amounts of the additional charges.',
      }),
    ),
    productTotal: Type.Optional(AmountSchema),
  },
  { ref: 'InvoiceSummary' },
)

export type InvoiceSummary = Static<typeof InvoiceSummarySchema>

export const LabelIdsSchema = Type.Object(
  { labelIds: Type.Optional(Type.Array(Type.String(), { description: 'The list of label IDs.' })) },
  { ref: 'LabelIds', description: 'The IDs of labels that should be assigned to the CSS domain.' },
)

export type LabelIds = Static<typeof LabelIdsSchema>

export const LiaAboutPageSettingsSchema = Type.Object(
  {
    status: Type.Optional(
      Type.String({
        description:
          'The status of the verification process for the About page. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
      }),
    ),
    url: Type.Optional(Type.String({ description: 'The URL for the About page.' })),
  },
  { ref: 'LiaAboutPageSettings' },
)

export type LiaAboutPageSettings = Static<typeof LiaAboutPageSettingsSchema>

export const LiaInventorySettingsSchema = Type.Object(
  {
    inventoryVerificationContactEmail: Type.Optional(
      Type.String({
        description: 'The email of the contact for the inventory verification process.',
      }),
    ),
    inventoryVerificationContactName: Type.Optional(
      Type.String({
        description: 'The name of the contact for the inventory verification process.',
      }),
    ),
    inventoryVerificationContactStatus: Type.Optional(
      Type.String({
        description:
          'The status of the verification contact. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the inventory verification process. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
      }),
    ),
  },
  { ref: 'LiaInventorySettings' },
)

export type LiaInventorySettings = Static<typeof LiaInventorySettingsSchema>

export const LiaOnDisplayToOrderSettingsSchema = Type.Object(
  {
    shippingCostPolicyUrl: Type.Optional(
      Type.String({ description: 'Shipping cost and policy URL.' }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the ?On display to order? feature. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
      }),
    ),
  },
  { ref: 'LiaOnDisplayToOrderSettings' },
)

export type LiaOnDisplayToOrderSettings = Static<typeof LiaOnDisplayToOrderSettingsSchema>

export const LiaPosDataProviderSchema = Type.Object(
  {
    posDataProviderId: Type.Optional(
      Type.String({ description: 'The ID of the POS data provider.' }),
    ),
    posExternalAccountId: Type.Optional(
      Type.String({
        description: 'The account ID by which this merchant is known to the POS data provider.',
      }),
    ),
  },
  { ref: 'LiaPosDataProvider' },
)

export type LiaPosDataProvider = Static<typeof LiaPosDataProviderSchema>

export const LiaCountrySettingsSchema = Type.Object(
  {
    about: Type.Optional(LiaAboutPageSettingsSchema),
    country: Type.Optional(
      Type.String({ description: 'Required. CLDR country code (for example, "US").' }),
    ),
    hostedLocalStorefrontActive: Type.Optional(
      Type.Boolean({
        description: 'The status of the "Merchant hosted local storefront" feature.',
      }),
    ),
    inventory: Type.Optional(LiaInventorySettingsSchema),
    onDisplayToOrder: Type.Optional(LiaOnDisplayToOrderSettingsSchema),
    posDataProvider: Type.Optional(LiaPosDataProviderSchema),
    storePickupActive: Type.Optional(
      Type.Boolean({ description: 'The status of the "Store pickup" feature.' }),
    ),
  },
  { ref: 'LiaCountrySettings' },
)

export type LiaCountrySettings = Static<typeof LiaCountrySettingsSchema>

export const LiaSettingsSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'The ID of the account to which these LIA settings belong. Ignored upon update, always present in get request responses.',
      }),
    ),
    countrySettings: Type.Optional(
      Type.Array(LiaCountrySettingsSchema, { description: 'The LIA settings for each country.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#liaSettings`"',
      }),
    ),
  },
  {
    ref: 'LiaSettings',
    description:
      'Local Inventory ads (LIA) settings. All methods except listposdataproviders require the admin role.',
  },
)

export type LiaSettings = Static<typeof LiaSettingsSchema>

export const LiasettingsCustomBatchRequestEntrySchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description: 'The ID of the account for which to get/update account LIA settings.',
      }),
    ),
    batchId: Type.Optional(
      Type.Integer({ description: 'An entry ID, unique within the batch request.' }),
    ),
    contactEmail: Type.Optional(
      Type.String({
        description:
          'Inventory validation contact email. Required only for SetInventoryValidationContact.',
      }),
    ),
    contactName: Type.Optional(
      Type.String({
        description:
          'Inventory validation contact name. Required only for SetInventoryValidationContact.',
      }),
    ),
    country: Type.Optional(
      Type.String({
        description: 'The country code. Required only for RequestInventoryVerification.',
      }),
    ),
    gmbEmail: Type.Optional(
      Type.String({ description: 'The Business Profile. Required only for RequestGmbAccess.' }),
    ),
    liaSettings: Type.Optional(LiaSettingsSchema),
    merchantId: Type.Optional(Type.String({ description: 'The ID of the managing account.' })),
    method: Type.Optional(
      Type.String({
        description:
          'The method of the batch entry. Acceptable values are: - "`get`" - "`getAccessibleGmbAccounts`" - "`requestGmbAccess`" - "`requestInventoryVerification`" - "`setInventoryVerificationContact`" - "`update`" ',
      }),
    ),
    posDataProviderId: Type.Optional(
      Type.String({
        description: 'The ID of POS data provider. Required only for SetPosProvider.',
      }),
    ),
    posExternalAccountId: Type.Optional(
      Type.String({
        description: 'The account ID by which this merchant is known to the POS provider.',
      }),
    ),
  },
  { ref: 'LiasettingsCustomBatchRequestEntry' },
)

export type LiasettingsCustomBatchRequestEntry = Static<
  typeof LiasettingsCustomBatchRequestEntrySchema
>

export const LiasettingsCustomBatchRequestSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(LiasettingsCustomBatchRequestEntrySchema, {
        description: 'The request entries to be processed in the batch.',
      }),
    ),
  },
  { ref: 'LiasettingsCustomBatchRequest' },
)

export type LiasettingsCustomBatchRequest = Static<typeof LiasettingsCustomBatchRequestSchema>

export const PosDataProvidersPosDataProviderSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'The display name of Pos data Provider.' }),
    ),
    fullName: Type.Optional(
      Type.String({ description: 'The full name of this POS data Provider.' }),
    ),
    providerId: Type.Optional(Type.String({ description: 'The ID of the account.' })),
  },
  { ref: 'PosDataProvidersPosDataProvider' },
)

export type PosDataProvidersPosDataProvider = Static<typeof PosDataProvidersPosDataProviderSchema>

export const PosDataProvidersSchema = Type.Object(
  {
    country: Type.Optional(Type.String({ description: 'Country code.' })),
    posDataProviders: Type.Optional(
      Type.Array(PosDataProvidersPosDataProviderSchema, {
        description: 'A list of POS data providers.',
      }),
    ),
  },
  { ref: 'PosDataProviders' },
)

export type PosDataProviders = Static<typeof PosDataProvidersSchema>

export const LiasettingsCustomBatchResponseEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'The ID of the request entry to which this entry responds.' }),
    ),
    errors: Type.Optional(ErrorsSchema),
    gmbAccounts: Type.Optional(GmbAccountsSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsCustomBatchResponseEntry`"',
      }),
    ),
    liaSettings: Type.Optional(LiaSettingsSchema),
    posDataProviders: Type.Optional(
      Type.Array(PosDataProvidersSchema, { description: 'The list of POS data providers.' }),
    ),
  },
  { ref: 'LiasettingsCustomBatchResponseEntry' },
)

export type LiasettingsCustomBatchResponseEntry = Static<
  typeof LiasettingsCustomBatchResponseEntrySchema
>

export const LiasettingsCustomBatchResponseSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(LiasettingsCustomBatchResponseEntrySchema, {
        description: 'The result of the execution of the batch requests.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsCustomBatchResponse`".',
      }),
    ),
  },
  { ref: 'LiasettingsCustomBatchResponse' },
)

export type LiasettingsCustomBatchResponse = Static<typeof LiasettingsCustomBatchResponseSchema>

export const LiasettingsGetAccessibleGmbAccountsResponseSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'The ID of the Merchant Center account.' }),
    ),
    gmbAccounts: Type.Optional(
      Type.Array(GmbAccountsGmbAccountSchema, {
        description: 'A list of Business Profiles which are available to the merchant.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsGetAccessibleGmbAccountsResponse`".',
      }),
    ),
  },
  { ref: 'LiasettingsGetAccessibleGmbAccountsResponse' },
)

export type LiasettingsGetAccessibleGmbAccountsResponse = Static<
  typeof LiasettingsGetAccessibleGmbAccountsResponseSchema
>

export const LiasettingsListPosDataProvidersResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsListPosDataProvidersResponse`".',
      }),
    ),
    posDataProviders: Type.Optional(
      Type.Array(PosDataProvidersSchema, {
        description: 'The list of POS data providers for each eligible country',
      }),
    ),
  },
  { ref: 'LiasettingsListPosDataProvidersResponse' },
)

export type LiasettingsListPosDataProvidersResponse = Static<
  typeof LiasettingsListPosDataProvidersResponseSchema
>

export const LiasettingsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsListResponse`".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The token for the retrieval of the next page of LIA settings.' }),
    ),
    resources: Type.Optional(Type.Array(LiaSettingsSchema)),
  },
  { ref: 'LiasettingsListResponse' },
)

export type LiasettingsListResponse = Static<typeof LiasettingsListResponseSchema>

export const LiasettingsRequestGmbAccessResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsRequestGmbAccessResponse`".',
      }),
    ),
  },
  { ref: 'LiasettingsRequestGmbAccessResponse' },
)

export type LiasettingsRequestGmbAccessResponse = Static<
  typeof LiasettingsRequestGmbAccessResponseSchema
>

export const LiasettingsRequestInventoryVerificationResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsRequestInventoryVerificationResponse`".',
      }),
    ),
  },
  { ref: 'LiasettingsRequestInventoryVerificationResponse' },
)

export type LiasettingsRequestInventoryVerificationResponse = Static<
  typeof LiasettingsRequestInventoryVerificationResponseSchema
>

export const LiasettingsSetInventoryVerificationContactResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsSetInventoryVerificationContactResponse`".',
      }),
    ),
  },
  { ref: 'LiasettingsSetInventoryVerificationContactResponse' },
)

export type LiasettingsSetInventoryVerificationContactResponse = Static<
  typeof LiasettingsSetInventoryVerificationContactResponseSchema
>

export const LiasettingsSetPosDataProviderResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#liasettingsSetPosDataProviderResponse`".',
      }),
    ),
  },
  { ref: 'LiasettingsSetPosDataProviderResponse' },
)

export type LiasettingsSetPosDataProviderResponse = Static<
  typeof LiasettingsSetPosDataProviderResponseSchema
>

export const ListAccountLabelsResponseSchema = Type.Object(
  {
    accountLabels: Type.Optional(
      Type.Array(AccountLabelSchema, { description: 'The labels from the specified account.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'ListAccountLabelsResponse',
    description: 'Response message for the `ListAccountLabels` method.',
  },
)

export type ListAccountLabelsResponse = Static<typeof ListAccountLabelsResponseSchema>

export const ListAccountReturnCarrierResponseSchema = Type.Object(
  {
    accountReturnCarriers: Type.Optional(
      Type.Array(AccountReturnCarrierSchema, {
        description: 'List of all available account return carriers for the merchant.',
      }),
    ),
  },
  {
    ref: 'ListAccountReturnCarrierResponse',
    description: 'Response for listing account return carriers.',
  },
)

export type ListAccountReturnCarrierResponse = Static<typeof ListAccountReturnCarrierResponseSchema>

export const ListCollectionStatusesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    resources: Type.Optional(
      Type.Array(CollectionStatusSchema, { description: 'The collectionstatuses listed.' }),
    ),
  },
  {
    ref: 'ListCollectionStatusesResponse',
    description: 'Response message for the ListCollectionStatuses method.',
  },
)

export type ListCollectionStatusesResponse = Static<typeof ListCollectionStatusesResponseSchema>

export const ListCollectionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    resources: Type.Optional(
      Type.Array(CollectionSchema, { description: 'The collections listed.' }),
    ),
  },
  {
    ref: 'ListCollectionsResponse',
    description: 'Response message for the ListCollections method.',
  },
)

export type ListCollectionsResponse = Static<typeof ListCollectionsResponseSchema>

export const ListConversionSourcesResponseSchema = Type.Object(
  {
    conversionSources: Type.Optional(
      Type.Array(ConversionSourceSchema, { description: 'List of conversion sources.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to be used to fetch the next results page.' }),
    ),
  },
  {
    ref: 'ListConversionSourcesResponse',
    description: 'Response message for the ListConversionSources method.',
  },
)

export type ListConversionSourcesResponse = Static<typeof ListConversionSourcesResponseSchema>

export const ListCssesResponseSchema = Type.Object(
  {
    csses: Type.Optional(
      Type.Array(CssSchema, {
        description: 'The CSS domains affiliated with the specified CSS group.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { ref: 'ListCssesResponse', description: 'The response message for the `ListCsses` method' },
)

export type ListCssesResponse = Static<typeof ListCssesResponseSchema>

export const MethodQuotaSchema = Type.Object(
  {
    method: Type.Optional(
      Type.String({
        description:
          'The method name, for example `products.list`. Method name does not contain version because quota can be shared between different API versions of the same method.',
      }),
    ),
    quotaLimit: Type.Optional(
      Type.String({
        description:
          'The current quota limit per day, meaning the maximum number of calls for the method.',
      }),
    ),
    quotaUsage: Type.Optional(
      Type.String({
        description:
          'The current quota usage, meaning the number of calls already made to the method.',
      }),
    ),
  },
  {
    ref: 'MethodQuota',
    description:
      'The quota information per method in the Content API. Includes only methods with current usage greater than zero for your account.',
  },
)

export type MethodQuota = Static<typeof MethodQuotaSchema>

export const ListMethodQuotasResponseSchema = Type.Object(
  {
    methodQuotas: Type.Optional(
      Type.Array(MethodQuotaSchema, {
        description: 'The current quota usage and limits per each method.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'ListMethodQuotasResponse',
    description: 'Response message for the ListMethodQuotas method.',
  },
)

export type ListMethodQuotasResponse = Static<typeof ListMethodQuotasResponseSchema>

export const RegionGeoTargetAreaSchema = Type.Object(
  {
    geotargetCriteriaIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. A non-empty list of [location IDs](https://developers.google.com/adwords/api/docs/appendix/geotargeting). They must all be of the same location type (e.g., state).',
      }),
    ),
  },
  { ref: 'RegionGeoTargetArea', description: 'A list of geotargets that defines the region area.' },
)

export type RegionGeoTargetArea = Static<typeof RegionGeoTargetAreaSchema>

export const RegionPostalCodeAreaPostalCodeRangeSchema = Type.Object(
  {
    begin: Type.Optional(
      Type.String({
        description:
          'Required. A postal code or a pattern of the form prefix* denoting the inclusive lower bound of the range defining the area. Examples values: "94108", "9410*", "9*".',
      }),
    ),
    end: Type.Optional(
      Type.String({
        description:
          'Optional. A postal code or a pattern of the form prefix* denoting the inclusive upper bound of the range defining the area. It must have the same length as postalCodeRangeBegin: if postalCodeRangeBegin is a postal code then postalCodeRangeEnd must be a postal code too; if postalCodeRangeBegin is a pattern then postalCodeRangeEnd must be a pattern with the same prefix length. Optional: if not set, then the area is defined as being all the postal codes matching postalCodeRangeBegin.',
      }),
    ),
  },
  {
    ref: 'RegionPostalCodeAreaPostalCodeRange',
    description: 'A range of postal codes that defines the region area.',
  },
)

export type RegionPostalCodeAreaPostalCodeRange = Static<
  typeof RegionPostalCodeAreaPostalCodeRangeSchema
>

export const RegionPostalCodeAreaSchema = Type.Object(
  {
    postalCodes: Type.Optional(
      Type.Array(RegionPostalCodeAreaPostalCodeRangeSchema, {
        description: 'Required. A range of postal codes.',
      }),
    ),
    regionCode: Type.Optional(
      Type.String({
        description:
          'Required. CLDR territory code or the country the postal code group applies to.',
      }),
    ),
  },
  {
    ref: 'RegionPostalCodeArea',
    description:
      "A list of postal codes that defines the region area. Note: All regions defined using postal codes are accessible via the account's `ShippingSettings.postalCodeGroups` resource.",
  },
)

export type RegionPostalCodeArea = Static<typeof RegionPostalCodeAreaSchema>

export const RegionSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'The display name of the region.' })),
    geotargetArea: Type.Optional(RegionGeoTargetAreaSchema),
    merchantId: Type.Optional(
      Type.String({
        description: 'Output only. Immutable. Merchant that owns the region.',
        readOnly: true,
      }),
    ),
    postalCodeArea: Type.Optional(RegionPostalCodeAreaSchema),
    regionId: Type.Optional(
      Type.String({
        description: 'Output only. Immutable. The ID uniquely identifying each region.',
        readOnly: true,
      }),
    ),
    regionalInventoryEligible: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates if the region is eligible to use in the Regional Inventory configuration.',
        readOnly: true,
      }),
    ),
    shippingEligible: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates if the region is eligible to use in the Shipping Services configuration.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Region',
    description:
      'Represents a geographic region that you can use as a target with both the `RegionalInventory` and `ShippingSettings` services. You can define regions as collections of either postal codes or, in some countries, using predefined geotargets.',
  },
)

export type Region = Static<typeof RegionSchema>

export const ListRegionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    regions: Type.Optional(
      Type.Array(RegionSchema, { description: 'The regions from the specified merchant.' }),
    ),
  },
  { ref: 'ListRegionsResponse', description: 'Response message for the `ListRegions` method.' },
)

export type ListRegionsResponse = Static<typeof ListRegionsResponseSchema>

export const RepricingProductReportBuyboxWinningProductStatsSchema = Type.Object(
  {
    buyboxWinsCount: Type.Optional(
      Type.Integer({
        description:
          'Number of times this product won the buybox with these rules during this time period.',
      }),
    ),
  },
  {
    ref: 'RepricingProductReportBuyboxWinningProductStats',
    description: 'Stats specific to buybox winning rules for product report.',
  },
)

export type RepricingProductReportBuyboxWinningProductStats = Static<
  typeof RepricingProductReportBuyboxWinningProductStatsSchema
>

export const PriceAmountSchema = Type.Object(
  {
    currency: Type.Optional(Type.String({ description: 'The currency of the price.' })),
    value: Type.Optional(Type.String({ description: 'The price represented as a number.' })),
  },
  { ref: 'PriceAmount', description: 'The price represented as a number and currency.' },
)

export type PriceAmount = Static<typeof PriceAmountSchema>

export const RepricingProductReportSchema = Type.Object(
  {
    applicationCount: Type.Optional(
      Type.String({
        description:
          'Total count of Repricer applications. This value captures how many times the rule of this type was applied to this product during this reporting period.',
      }),
    ),
    buyboxWinningProductStats: Type.Optional(RepricingProductReportBuyboxWinningProductStatsSchema),
    date: Type.Optional(DateSchema),
    highWatermark: Type.Optional(PriceAmountSchema),
    inapplicabilityDetails: Type.Optional(
      Type.Array(InapplicabilityDetailsSchema, {
        description:
          'List of all reasons the rule did not apply to the product during the specified reporting period.',
      }),
    ),
    lowWatermark: Type.Optional(PriceAmountSchema),
    orderItemCount: Type.Optional(
      Type.Integer({
        description:
          'Total unit count of impacted products ordered while the rule was active on the date of the report. This count includes all orders that were started while the rule was active, even if the rule was no longer active when the order was completed.',
      }),
    ),
    ruleIds: Type.Optional(
      Type.Array(Type.String(), { description: 'Ids of the Repricing rule for this report.' }),
    ),
    totalGmv: Type.Optional(PriceAmountSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('REPRICING_RULE_TYPE_UNSPECIFIED'),
          Type.Literal('TYPE_STATS_BASED'),
          Type.Literal('TYPE_COGS_BASED'),
          Type.Literal('TYPE_SALES_VOLUME_BASED'),
          Type.Literal('TYPE_COMPETITIVE_PRICE'),
        ],
        { description: 'Type of the rule.' },
      ),
    ),
  },
  {
    ref: 'RepricingProductReport',
    description:
      'Resource that represents a daily Repricing product report. Each report contains stats for a single type of Repricing rule for a single product on a given day. If there are multiple rules of the same type for the product on that day, the report lists all the rules by rule ids, combines the stats, and paginates the results by date. To retrieve the stats of a particular rule, provide the rule_id in the request.',
  },
)

export type RepricingProductReport = Static<typeof RepricingProductReportSchema>

export const ListRepricingProductReportsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token for retrieving the next page. Its absence means there is no subsequent page.',
      }),
    ),
    repricingProductReports: Type.Optional(
      Type.Array(RepricingProductReportSchema, {
        description: 'Periodic reports for the given Repricing product.',
      }),
    ),
  },
  {
    ref: 'ListRepricingProductReportsResponse',
    description: 'Response message for the ListRepricingProductReports method.',
  },
)

export type ListRepricingProductReportsResponse = Static<
  typeof ListRepricingProductReportsResponseSchema
>

export const RepricingRuleReportBuyboxWinningRuleStatsSchema = Type.Object(
  {
    buyboxWonProductCount: Type.Optional(
      Type.Integer({
        description:
          'Number of unique products that won the buybox with this rule during this period of time.',
      }),
    ),
  },
  {
    ref: 'RepricingRuleReportBuyboxWinningRuleStats',
    description: 'Stats specific to buybox winning rules for rule report.',
  },
)

export type RepricingRuleReportBuyboxWinningRuleStats = Static<
  typeof RepricingRuleReportBuyboxWinningRuleStatsSchema
>

export const RepricingRuleReportSchema = Type.Object(
  {
    buyboxWinningRuleStats: Type.Optional(RepricingRuleReportBuyboxWinningRuleStatsSchema),
    date: Type.Optional(DateSchema),
    impactedProducts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of product ids that are impacted by this rule during this reporting period. Out of stock products and products not searched for by customers are examples of non-impacted products.',
      }),
    ),
    inapplicabilityDetails: Type.Optional(
      Type.Array(InapplicabilityDetailsSchema, {
        description:
          'List of all reasons the rule did not apply to the inapplicable products during the specified reporting period.',
      }),
    ),
    inapplicableProducts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of product ids that are inapplicable to this rule during this reporting period. To get the inapplicable reason for a specific product, see RepricingProductReport.',
      }),
    ),
    orderItemCount: Type.Optional(
      Type.Integer({
        description:
          'Total unit count of impacted products ordered while the rule was active on the date of the report. This count includes all orders that were started while the rule was active, even if the rule was no longer active when the order was completed.',
      }),
    ),
    ruleId: Type.Optional(
      Type.String({ description: 'Id of the Repricing rule for this report.' }),
    ),
    totalGmv: Type.Optional(PriceAmountSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('REPRICING_RULE_TYPE_UNSPECIFIED'),
          Type.Literal('TYPE_STATS_BASED'),
          Type.Literal('TYPE_COGS_BASED'),
          Type.Literal('TYPE_SALES_VOLUME_BASED'),
          Type.Literal('TYPE_COMPETITIVE_PRICE'),
        ],
        { description: 'Type of the rule.' },
      ),
    ),
  },
  {
    ref: 'RepricingRuleReport',
    description: 'Resource that represents a daily Repricing rule report. Next ID: 11',
  },
)

export type RepricingRuleReport = Static<typeof RepricingRuleReportSchema>

export const ListRepricingRuleReportsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token for retrieving the next page. Its absence means there is no subsequent page.',
      }),
    ),
    repricingRuleReports: Type.Optional(
      Type.Array(RepricingRuleReportSchema, {
        description: 'Daily reports for the given Repricing rule.',
      }),
    ),
  },
  {
    ref: 'ListRepricingRuleReportsResponse',
    description: 'Response message for the ListRepricingRuleReports method.',
  },
)

export type ListRepricingRuleReportsResponse = Static<typeof ListRepricingRuleReportsResponseSchema>

export const RepricingRuleCostOfGoodsSaleRuleSchema = Type.Object(
  {
    percentageDelta: Type.Optional(
      Type.Integer({
        description:
          'The percent change against the COGS. Ex: 20 would mean to set the adjusted price 1.2X of the COGS data.',
      }),
    ),
    priceDelta: Type.Optional(
      Type.String({
        description: 'The price delta against the COGS. E.g. 2 means $2 more of the COGS.',
      }),
    ),
  },
  {
    ref: 'RepricingRuleCostOfGoodsSaleRule',
    description: 'A repricing rule that changes the sale price based on cost of goods sale.',
  },
)

export type RepricingRuleCostOfGoodsSaleRule = Static<typeof RepricingRuleCostOfGoodsSaleRuleSchema>

export const RepricingRuleEffectiveTimeFixedTimePeriodSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description: 'The end time (exclusive) of the period. It can only be hour granularity.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description: 'The start time (inclusive) of the period. It can only be hour granularity.',
      }),
    ),
  },
  {
    ref: 'RepricingRuleEffectiveTimeFixedTimePeriod',
    description: 'Definition of a fixed time period.',
  },
)

export type RepricingRuleEffectiveTimeFixedTimePeriod = Static<
  typeof RepricingRuleEffectiveTimeFixedTimePeriodSchema
>

export const RepricingRuleEffectiveTimeSchema = Type.Object(
  {
    fixedTimePeriods: Type.Optional(
      Type.Array(RepricingRuleEffectiveTimeFixedTimePeriodSchema, {
        description:
          'A list of fixed time periods combined with OR. The maximum number of entries is limited to 5.',
      }),
    ),
  },
  { ref: 'RepricingRuleEffectiveTime' },
)

export type RepricingRuleEffectiveTime = Static<typeof RepricingRuleEffectiveTimeSchema>

export const RepricingRuleEligibleOfferMatcherStringMatcherSchema = Type.Object(
  {
    strAttributes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'String attributes, as long as such attribute of an offer is one of the string attribute values, the offer is considered as passing the matcher. The string matcher checks an offer for inclusivity in the string attributes, not equality. Only literal string matching is supported, no regex.',
      }),
    ),
  },
  {
    ref: 'RepricingRuleEligibleOfferMatcherStringMatcher',
    description: 'Matcher by string attributes.',
  },
)

export type RepricingRuleEligibleOfferMatcherStringMatcher = Static<
  typeof RepricingRuleEligibleOfferMatcherStringMatcherSchema
>

export const RepricingRuleEligibleOfferMatcherSchema = Type.Object(
  {
    brandMatcher: Type.Optional(RepricingRuleEligibleOfferMatcherStringMatcherSchema),
    itemGroupIdMatcher: Type.Optional(RepricingRuleEligibleOfferMatcherStringMatcherSchema),
    matcherOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('MATCHER_OPTION_UNSPECIFIED'),
          Type.Literal('MATCHER_OPTION_CUSTOM_FILTER'),
          Type.Literal('MATCHER_OPTION_USE_FEED_ATTRIBUTE'),
          Type.Literal('MATCHER_OPTION_ALL_PRODUCTS'),
        ],
        {
          description:
            'Determines whether to use the custom matchers or the product feed attribute "repricing_rule_id" to specify offer-rule mapping.',
        },
      ),
    ),
    offerIdMatcher: Type.Optional(RepricingRuleEligibleOfferMatcherStringMatcherSchema),
    skipWhenOnPromotion: Type.Optional(
      Type.Boolean({
        description: "When true, the rule won't be applied to offers with active promotions.",
      }),
    ),
  },
  {
    ref: 'RepricingRuleEligibleOfferMatcher',
    description:
      'Matcher that specifies eligible offers. When the USE_FEED_ATTRIBUTE option is selected, only the repricing_rule_id attribute on the product feed is used to specify offer-rule mapping. When the CUSTOM_FILTER option is selected, only the *_matcher fields are used to filter the offers for offer-rule mapping. If the CUSTOM_FILTER option is selected, an offer needs to satisfy each custom filter matcher to be eligible for a rule. Size limit: the sum of the number of entries in all the matchers should not exceed 20. For example, there can be 15 product ids and 5 brands, but not 10 product ids and 11 brands.',
  },
)

export type RepricingRuleEligibleOfferMatcher = Static<
  typeof RepricingRuleEligibleOfferMatcherSchema
>

export const RepricingRuleRestrictionBoundarySchema = Type.Object(
  {
    percentageDelta: Type.Optional(
      Type.Integer({
        description:
          'The percentage delta relative to the offer selling price. This field is signed. It must be negative in floor. When it is used in floor, it should be > -100. For example, if an offer is selling at $10 and this field is -30 in floor, the repricing rule only applies if the calculated new price is >= $7.',
      }),
    ),
    priceDelta: Type.Optional(
      Type.String({
        description:
          'The price micros relative to the offer selling price. This field is signed. It must be negative in floor. For example, if an offer is selling at $10 and this field is -$2 in floor, the repricing rule only applies if the calculated new price is >= $8.',
      }),
    ),
  },
  { ref: 'RepricingRuleRestrictionBoundary', description: 'Definition of a boundary.' },
)

export type RepricingRuleRestrictionBoundary = Static<typeof RepricingRuleRestrictionBoundarySchema>

export const RepricingRuleRestrictionSchema = Type.Object(
  {
    floor: Type.Optional(RepricingRuleRestrictionBoundarySchema),
    useAutoPricingMinPrice: Type.Optional(
      Type.Boolean({
        description:
          'If true, use the AUTO_PRICING_MIN_PRICE offer attribute as the lower bound of the rule. If use_auto_pricing_min_price is true, then only offers with `AUTO_PRICING_MIN_PRICE` existing on the offer will get Repricer treatment, even if a floor value is set on the rule. Also, if use_auto_pricing_min_price is true, the floor restriction will be ignored.',
      }),
    ),
  },
  {
    ref: 'RepricingRuleRestriction',
    description:
      'Definition of a rule restriction. At least one of the following needs to be true: (1) use_auto_pricing_min_price is true (2) floor.price_delta exists (3) floor.percentage_delta exists If floor.price_delta and floor.percentage_delta are both set on a rule, the highest value will be chosen by the Repricer. In other words, for a product with a price of $50, if the `floor.percentage_delta` is "-10" and the floor.price_delta is "-12", the offer price will only be lowered $5 (10% lower than the original offer price).',
  },
)

export type RepricingRuleRestriction = Static<typeof RepricingRuleRestrictionSchema>

export const RepricingRuleStatsBasedRuleSchema = Type.Object(
  {
    percentageDelta: Type.Optional(
      Type.Integer({
        description:
          'The percent change against the price target. Valid from 0 to 100 inclusively.',
      }),
    ),
    priceDelta: Type.Optional(
      Type.String({
        description:
          'The price delta against the above price target. A positive value means the price should be adjusted to be above statistical measure, and a negative value means below. Currency code must not be included.',
      }),
    ),
  },
  { ref: 'RepricingRuleStatsBasedRule', description: 'Definition of stats based rule.' },
)

export type RepricingRuleStatsBasedRule = Static<typeof RepricingRuleStatsBasedRuleSchema>

export const RepricingRuleSchema = Type.Object(
  {
    cogsBasedRule: Type.Optional(RepricingRuleCostOfGoodsSaleRuleSchema),
    countryCode: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) (e.g. "US").',
      }),
    ),
    effectiveTimePeriod: Type.Optional(RepricingRuleEffectiveTimeSchema),
    eligibleOfferMatcher: Type.Optional(RepricingRuleEligibleOfferMatcherSchema),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The two-letter ISO 639-1 language code associated with the repricing rule.',
      }),
    ),
    merchantId: Type.Optional(
      Type.String({
        description: 'Output only. Immutable. Merchant that owns the repricing rule.',
        readOnly: true,
      }),
    ),
    paused: Type.Optional(
      Type.Boolean({
        description:
          'Represents whether a rule is paused. A paused rule will behave like a non-paused rule within CRUD operations, with the major difference that a paused rule will not be evaluated and will have no effect on offers.',
      }),
    ),
    restriction: Type.Optional(RepricingRuleRestrictionSchema),
    ruleId: Type.Optional(
      Type.String({
        description: 'Output only. Immutable. The ID to uniquely identify each repricing rule.',
        readOnly: true,
      }),
    ),
    statsBasedRule: Type.Optional(RepricingRuleStatsBasedRuleSchema),
    title: Type.Optional(Type.String({ description: 'The title for the rule.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('REPRICING_RULE_TYPE_UNSPECIFIED'),
          Type.Literal('TYPE_STATS_BASED'),
          Type.Literal('TYPE_COGS_BASED'),
          Type.Literal('TYPE_SALES_VOLUME_BASED'),
          Type.Literal('TYPE_COMPETITIVE_PRICE'),
        ],
        { description: 'Required. Immutable. The type of the rule.' },
      ),
    ),
  },
  {
    ref: 'RepricingRule',
    description:
      'Represents a repricing rule. A repricing rule is used by shopping serving to adjust transactable offer prices if conditions are met.',
  },
)

export type RepricingRule = Static<typeof RepricingRuleSchema>

export const ListRepricingRulesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    repricingRules: Type.Optional(
      Type.Array(RepricingRuleSchema, { description: 'The rules from the specified merchant.' }),
    ),
  },
  {
    ref: 'ListRepricingRulesResponse',
    description: 'Response message for the `ListRepricingRules` method.',
  },
)

export type ListRepricingRulesResponse = Static<typeof ListRepricingRulesResponseSchema>

export const ReturnPolicyOnlinePolicySchema = Type.Object(
  {
    days: Type.Optional(
      Type.String({
        description:
          'The number of days items can be returned after delivery, where one day is defined to be 24 hours after the delivery timestamp. Required for `numberOfDaysAfterDelivery` returns.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('NUMBER_OF_DAYS_AFTER_DELIVERY'),
          Type.Literal('NO_RETURNS'),
          Type.Literal('LIFETIME_RETURNS'),
        ],
        { description: 'Policy type.' },
      ),
    ),
  },
  { ref: 'ReturnPolicyOnlinePolicy', description: 'The available policies.' },
)

export type ReturnPolicyOnlinePolicy = Static<typeof ReturnPolicyOnlinePolicySchema>

export const ReturnPolicyOnlineRestockingFeeSchema = Type.Object(
  {
    fixedFee: Type.Optional(PriceAmountSchema),
    microPercent: Type.Optional(
      Type.Integer({
        description:
          'Percent of total price in micros. 15,000,000 means 15% of the total price would be charged.',
      }),
    ),
  },
  {
    ref: 'ReturnPolicyOnlineRestockingFee',
    description: 'The restocking fee. This can either be a fixed fee or a micro percent.',
  },
)

export type ReturnPolicyOnlineRestockingFee = Static<typeof ReturnPolicyOnlineRestockingFeeSchema>

export const ReturnPolicyOnlineReturnShippingFeeSchema = Type.Object(
  {
    fixedFee: Type.Optional(PriceAmountSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('FIXED'),
          Type.Literal('CUSTOMER_PAYING_ACTUAL_FEE'),
        ],
        { description: 'Type of return shipping fee.' },
      ),
    ),
  },
  {
    ref: 'ReturnPolicyOnlineReturnShippingFee',
    description:
      'The return shipping fee. This can either be a fixed fee or a boolean to indicate that the customer pays the actual shipping cost.',
  },
)

export type ReturnPolicyOnlineReturnShippingFee = Static<
  typeof ReturnPolicyOnlineReturnShippingFeeSchema
>

export const ReturnPolicyOnlineReturnReasonCategoryInfoSchema = Type.Object(
  {
    returnLabelSource: Type.Optional(
      Type.Union(
        [
          Type.Literal('RETURN_LABEL_SOURCE_UNSPECIFIED'),
          Type.Literal('DOWNLOAD_AND_PRINT'),
          Type.Literal('IN_THE_BOX'),
          Type.Literal('CUSTOMER_RESPONSIBILITY'),
        ],
        { description: 'The corresponding return label source.' },
      ),
    ),
    returnReasonCategory: Type.Optional(
      Type.Union(
        [
          Type.Literal('RETURN_REASON_CATEGORY_UNSPECIFIED'),
          Type.Literal('BUYER_REMORSE'),
          Type.Literal('ITEM_DEFECT'),
        ],
        { description: 'The return reason category.' },
      ),
    ),
    returnShippingFee: Type.Optional(ReturnPolicyOnlineReturnShippingFeeSchema),
  },
  {
    ref: 'ReturnPolicyOnlineReturnReasonCategoryInfo',
    description: 'The return reason category info wrapper.',
  },
)

export type ReturnPolicyOnlineReturnReasonCategoryInfo = Static<
  typeof ReturnPolicyOnlineReturnReasonCategoryInfoSchema
>

export const ReturnPolicyOnlineSchema = Type.Object(
  {
    countries: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The countries of sale where the return policy is applicable. The values must be a valid 2 letter ISO 3166 code, e.g. "US".',
      }),
    ),
    itemConditions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ITEM_CONDITION_UNSPECIFIED'),
          Type.Literal('NEW'),
          Type.Literal('USED'),
        ]),
        {
          description:
            'The item conditions that are accepted for returns. This is required to not be empty unless the type of return policy is noReturns.',
        },
      ),
    ),
    label: Type.Optional(
      Type.String({
        description:
          "The unique user-defined label of the return policy. The same label cannot be used in different return policies for the same country. Policies with the label 'default' will apply to all products, unless a product specifies a return_policy_label attribute.",
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the policy as shown in Merchant Center.' }),
    ),
    policy: Type.Optional(ReturnPolicyOnlinePolicySchema),
    restockingFee: Type.Optional(ReturnPolicyOnlineRestockingFeeSchema),
    returnMethods: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('RETURN_METHOD_UNSPECIFIED'),
          Type.Literal('BY_MAIL'),
          Type.Literal('IN_STORE'),
          Type.Literal('AT_A_KIOSK'),
        ]),
        {
          description:
            'The return methods of how customers can return an item. This value is required to not be empty unless the type of return policy is noReturns.',
        },
      ),
    ),
    returnPolicyId: Type.Optional(
      Type.String({
        description: 'Output only. Return policy ID generated by Google.',
        readOnly: true,
      }),
    ),
    returnPolicyUri: Type.Optional(
      Type.String({
        description:
          'The return policy uri. This can used by Google to do a sanity check for the policy.',
      }),
    ),
    returnReasonCategoryInfo: Type.Optional(
      Type.Array(ReturnPolicyOnlineReturnReasonCategoryInfoSchema, {
        description:
          'The return reason category information. This required to not be empty unless the type of return policy is noReturns.',
      }),
    ),
  },
  {
    ref: 'ReturnPolicyOnline',
    description:
      'Return policy online object. This is currently used to represent return policies for ads and free listings programs.',
  },
)

export type ReturnPolicyOnline = Static<typeof ReturnPolicyOnlineSchema>

export const ListReturnPolicyOnlineResponseSchema = Type.Object(
  {
    returnPolicies: Type.Optional(
      Type.Array(ReturnPolicyOnlineSchema, { description: 'The retrieved return policies.' }),
    ),
  },
  {
    ref: 'ListReturnPolicyOnlineResponse',
    description: 'Response message for the `ListReturnPolicyOnline` method.',
  },
)

export type ListReturnPolicyOnlineResponse = Static<typeof ListReturnPolicyOnlineResponseSchema>

export const LocalInventorySchema = Type.Object(
  {
    availability: Type.Optional(
      Type.String({
        description:
          'Availability of the product. For accepted attribute values, see the local product inventory feed specification.',
      }),
    ),
    customAttributes: Type.Optional(
      Type.Array(CustomAttributeSchema, {
        description:
          'A list of custom (merchant-provided) attributes. Can also be used to submit any attribute of the feed specification in its generic form, for example, `{ "name": "size type", "value": "regular" }`.',
      }),
    ),
    instoreProductLocation: Type.Optional(
      Type.String({ description: 'In-store product location.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#localInventory`"',
      }),
    ),
    pickupMethod: Type.Optional(
      Type.String({
        description:
          'Supported pickup method for this offer. Unless the value is "not supported", this field must be submitted together with `pickupSla`. For accepted attribute values, see the local product inventory feed specification.',
      }),
    ),
    pickupSla: Type.Optional(
      Type.String({
        description:
          'Expected date that an order will be ready for pickup relative to the order date. Must be submitted together with `pickupMethod`. For accepted attribute values, see the local product inventory feed specification.',
      }),
    ),
    price: Type.Optional(PriceSchema),
    quantity: Type.Optional(
      Type.Integer({ description: 'Quantity of the product. Must be nonnegative.' }),
    ),
    salePrice: Type.Optional(PriceSchema),
    salePriceEffectiveDate: Type.Optional(
      Type.String({
        description:
          "A date range represented by a pair of ISO 8601 dates separated by a space, comma, or slash. Both dates may be specified as 'null' if undecided.",
      }),
    ),
    storeCode: Type.Optional(
      Type.String({ description: 'Required. Store code of this local inventory resource.' }),
    ),
  },
  {
    ref: 'LocalInventory',
    description:
      'Local inventory resource. For accepted attribute values, see the local product inventory feed specification.',
  },
)

export type LocalInventory = Static<typeof LocalInventorySchema>

export const LocalinventoryCustomBatchRequestEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'An entry ID, unique within the batch request.' }),
    ),
    localInventory: Type.Optional(LocalInventorySchema),
    merchantId: Type.Optional(Type.String({ description: 'The ID of the managing account.' })),
    method: Type.Optional(
      Type.String({
        description: 'Method of the batch request entry. Acceptable values are: - "`insert`" ',
      }),
    ),
    productId: Type.Optional(
      Type.String({ description: 'The ID of the product for which to update local inventory.' }),
    ),
  },
  {
    ref: 'LocalinventoryCustomBatchRequestEntry',
    description: 'Batch entry encoding a single local inventory update request.',
  },
)

export type LocalinventoryCustomBatchRequestEntry = Static<
  typeof LocalinventoryCustomBatchRequestEntrySchema
>

export const LocalinventoryCustomBatchRequestSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(LocalinventoryCustomBatchRequestEntrySchema, {
        description: 'The request entries to be processed in the batch.',
      }),
    ),
  },
  { ref: 'LocalinventoryCustomBatchRequest' },
)

export type LocalinventoryCustomBatchRequest = Static<typeof LocalinventoryCustomBatchRequestSchema>

export const LocalinventoryCustomBatchResponseEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'The ID of the request entry this entry responds to.' }),
    ),
    errors: Type.Optional(ErrorsSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#localinventoryCustomBatchResponseEntry`"',
      }),
    ),
  },
  {
    ref: 'LocalinventoryCustomBatchResponseEntry',
    description: 'Batch entry encoding a single local inventory update response.',
  },
)

export type LocalinventoryCustomBatchResponseEntry = Static<
  typeof LocalinventoryCustomBatchResponseEntrySchema
>

export const LocalinventoryCustomBatchResponseSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(LocalinventoryCustomBatchResponseEntrySchema, {
        description: 'The result of the execution of the batch requests.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#localinventoryCustomBatchResponse`".',
      }),
    ),
  },
  { ref: 'LocalinventoryCustomBatchResponse' },
)

export type LocalinventoryCustomBatchResponse = Static<
  typeof LocalinventoryCustomBatchResponseSchema
>

export const LoyaltyPointsSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Name of loyalty points program. It is recommended to limit the name to 12 full-width characters or 24 Roman characters.',
      }),
    ),
    pointsValue: Type.Optional(
      Type.String({ description: "The retailer's loyalty points in absolute value." }),
    ),
    ratio: Type.Optional(
      Type.Number({
        description:
          'The ratio of a point when converted to currency. Google assumes currency based on Merchant Center settings. If ratio is left out, it defaults to 1.0.',
      }),
    ),
  },
  { ref: 'LoyaltyPoints' },
)

export type LoyaltyPoints = Static<typeof LoyaltyPointsSchema>

export const MerchantRejectionReasonSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Description of the reason.' })),
    reasonCode: Type.Optional(Type.String({ description: 'Code of the rejection reason.' })),
  },
  { ref: 'MerchantRejectionReason' },
)

export type MerchantRejectionReason = Static<typeof MerchantRejectionReasonSchema>

export const RefundReasonSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Description of the reason.' })),
    reasonCode: Type.Optional(
      Type.String({
        description:
          'Code of the refund reason. Acceptable values are: - "`adjustment`" - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`customerSupportRequested`" - "`deliveredLateByCarrier`" - "`deliveredTooLate`" - "`expiredItem`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`feeAdjustment`" - "`invalidCoupon`" - "`lateShipmentCredit`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceAdjustment`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`promoReallocation`" - "`qualityNotAsExpected`" - "`returnRefundAbuse`" - "`shippingCostAdjustment`" - "`shippingPriceError`" - "`taxAdjustment`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
      }),
    ),
  },
  { ref: 'RefundReason' },
)

export type RefundReason = Static<typeof RefundReasonSchema>

export const OrderLineItemProductFeeSchema = Type.Object(
  {
    amount: Type.Optional(PriceSchema),
    name: Type.Optional(Type.String({ description: 'Name of the fee.' })),
  },
  { ref: 'OrderLineItemProductFee' },
)

export type OrderLineItemProductFee = Static<typeof OrderLineItemProductFeeSchema>

export const OrderLineItemProductVariantAttributeSchema = Type.Object(
  {
    dimension: Type.Optional(Type.String({ description: 'The dimension of the variant.' })),
    value: Type.Optional(Type.String({ description: 'The value for the dimension.' })),
  },
  { ref: 'OrderLineItemProductVariantAttribute' },
)

export type OrderLineItemProductVariantAttribute = Static<
  typeof OrderLineItemProductVariantAttributeSchema
>

export const OrderLineItemProductSchema = Type.Object(
  {
    brand: Type.Optional(Type.String({ description: 'Brand of the item.' })),
    condition: Type.Optional(
      Type.String({
        description:
          'Condition or state of the item. Acceptable values are: - "`new`" - "`refurbished`" - "`used`" ',
      }),
    ),
    contentLanguage: Type.Optional(
      Type.String({ description: 'The two-letter ISO 639-1 language code for the item.' }),
    ),
    fees: Type.Optional(
      Type.Array(OrderLineItemProductFeeSchema, {
        description: 'Associated fees at order creation time.',
      }),
    ),
    gtin: Type.Optional(
      Type.String({ description: 'Global Trade Item Number (GTIN) of the item.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The REST ID of the product.' })),
    imageLink: Type.Optional(Type.String({ description: 'URL of an image of the item.' })),
    itemGroupId: Type.Optional(
      Type.String({ description: 'Shared identifier for all variants of the same product.' }),
    ),
    mpn: Type.Optional(Type.String({ description: 'Manufacturer Part Number (MPN) of the item.' })),
    offerId: Type.Optional(Type.String({ description: 'An identifier of the item.' })),
    price: Type.Optional(PriceSchema),
    shownImage: Type.Optional(
      Type.String({
        description: 'URL to the cached image shown to the user when order was placed.',
      }),
    ),
    targetCountry: Type.Optional(
      Type.String({ description: 'The CLDR territory code of the target country of the product.' }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the product.' })),
    variantAttributes: Type.Optional(
      Type.Array(OrderLineItemProductVariantAttributeSchema, {
        description:
          'Variant attributes for the item. These are dimensions of the product, such as color, gender, material, pattern, and size. You can find a comprehensive list of variant attributes here.',
      }),
    ),
  },
  { ref: 'OrderLineItemProduct' },
)

export type OrderLineItemProduct = Static<typeof OrderLineItemProductSchema>

export const MonetaryAmountSchema = Type.Object(
  { priceAmount: Type.Optional(PriceSchema), taxAmount: Type.Optional(PriceSchema) },
  { ref: 'MonetaryAmount' },
)

export type MonetaryAmount = Static<typeof MonetaryAmountSchema>

export const MerchantOrderReturnItemSchema = Type.Object(
  {
    customerReturnReason: Type.Optional(CustomerReturnReasonSchema),
    itemId: Type.Optional(
      Type.String({
        description:
          'Product level item ID. If the returned items are of the same product, they will have the same ID.',
      }),
    ),
    merchantRejectionReason: Type.Optional(MerchantRejectionReasonSchema),
    merchantReturnReason: Type.Optional(RefundReasonSchema),
    product: Type.Optional(OrderLineItemProductSchema),
    refundableAmount: Type.Optional(MonetaryAmountSchema),
    returnItemId: Type.Optional(
      Type.String({
        description:
          'Unit level ID for the return item. Different units of the same product will have different IDs.',
      }),
    ),
    returnShipmentIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'IDs of the return shipments that this return item belongs to.',
      }),
    ),
    shipmentGroupId: Type.Optional(
      Type.String({
        description:
          'ID of the original shipment group. Provided for shipments with invoice support.',
      }),
    ),
    shipmentUnitId: Type.Optional(
      Type.String({
        description:
          'ID of the shipment unit assigned by the merchant. Provided for shipments with invoice support.',
      }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          'State of the item. Acceptable values are: - "`canceled`" - "`new`" - "`received`" - "`refunded`" - "`rejected`" ',
      }),
    ),
  },
  { ref: 'MerchantOrderReturnItem' },
)

export type MerchantOrderReturnItem = Static<typeof MerchantOrderReturnItemSchema>

export const ReturnPricingInfoSchema = Type.Object(
  {
    chargeReturnShippingFee: Type.Optional(
      Type.Boolean({
        description:
          "Default option for whether merchant should charge the customer for return shipping costs, based on customer selected return reason and merchant's return policy for the items being returned.",
      }),
    ),
    maxReturnShippingFee: Type.Optional(MonetaryAmountSchema),
    refundableItemsTotalAmount: Type.Optional(MonetaryAmountSchema),
    refundableShippingAmount: Type.Optional(MonetaryAmountSchema),
    totalRefundedAmount: Type.Optional(MonetaryAmountSchema),
  },
  { ref: 'ReturnPricingInfo' },
)

export type ReturnPricingInfo = Static<typeof ReturnPricingInfoSchema>

export const ShipmentTrackingInfoSchema = Type.Object(
  {
    carrier: Type.Optional(
      Type.String({
        description:
          'The shipping carrier that handles the package. Acceptable values are: - "`boxtal`" - "`bpost`" - "`chronopost`" - "`colisPrive`" - "`colissimo`" - "`cxt`" - "`deliv`" - "`dhl`" - "`dpd`" - "`dynamex`" - "`eCourier`" - "`easypost`" - "`efw`" - "`fedex`" - "`fedexSmartpost`" - "`geodis`" - "`gls`" - "`googleCourier`" - "`gsx`" - "`jdLogistics`" - "`laPoste`" - "`lasership`" - "`manual`" - "`mpx`" - "`onTrac`" - "`other`" - "`tnt`" - "`uds`" - "`ups`" - "`usps`" ',
      }),
    ),
    trackingNumber: Type.Optional(
      Type.String({ description: 'The tracking number for the package.' }),
    ),
  },
  { ref: 'ShipmentTrackingInfo' },
)

export type ShipmentTrackingInfo = Static<typeof ShipmentTrackingInfoSchema>

export const ReturnShipmentSchema = Type.Object(
  {
    creationDate: Type.Optional(
      Type.String({ description: 'The date of creation of the shipment, in ISO 8601 format.' }),
    ),
    deliveryDate: Type.Optional(
      Type.String({ description: 'The date of delivery of the shipment, in ISO 8601 format.' }),
    ),
    returnMethodType: Type.Optional(
      Type.String({
        description:
          'Type of the return method. Acceptable values are: - "`byMail`" - "`contactCustomerSupport`" - "`returnless`" - "`inStore`" ',
      }),
    ),
    shipmentId: Type.Optional(Type.String({ description: 'Shipment ID generated by Google.' })),
    shipmentTrackingInfos: Type.Optional(
      Type.Array(ShipmentTrackingInfoSchema, {
        description:
          'Tracking information of the shipment. One return shipment might be handled by several shipping carriers sequentially.',
      }),
    ),
    shippingDate: Type.Optional(
      Type.String({ description: 'The date of shipping of the shipment, in ISO 8601 format.' }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          'State of the shipment. Acceptable values are: - "`completed`" - "`new`" - "`shipped`" - "`undeliverable`" - "`pending`" ',
      }),
    ),
  },
  { ref: 'ReturnShipment' },
)

export type ReturnShipment = Static<typeof ReturnShipmentSchema>

export const MerchantOrderReturnSchema = Type.Object(
  {
    creationDate: Type.Optional(
      Type.String({ description: 'The date of creation of the return, in ISO 8601 format.' }),
    ),
    merchantOrderId: Type.Optional(Type.String({ description: 'Merchant defined order ID.' })),
    orderId: Type.Optional(Type.String({ description: 'Google order ID.' })),
    orderReturnId: Type.Optional(
      Type.String({ description: 'Order return ID generated by Google.' }),
    ),
    returnItems: Type.Optional(
      Type.Array(MerchantOrderReturnItemSchema, { description: 'Items of the return.' }),
    ),
    returnPricingInfo: Type.Optional(ReturnPricingInfoSchema),
    returnShipments: Type.Optional(
      Type.Array(ReturnShipmentSchema, { description: 'Shipments of the return.' }),
    ),
  },
  {
    ref: 'MerchantOrderReturn',
    description:
      'Order return. Production access (all methods) requires the order manager role. Sandbox access does not.',
  },
)

export type MerchantOrderReturn = Static<typeof MerchantOrderReturnSchema>

export const MetricsSchema = Type.Object(
  {
    aos: Type.Optional(
      Type.Number({
        description:
          'Average order size - the average number of items in an order. **This metric cannot be segmented by product dimensions and customer_country_code.**',
      }),
    ),
    aovMicros: Type.Optional(
      Type.Number({
        description:
          "Average order value in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) - the average value (total price of items) of all placed orders. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by product dimensions and customer_country_code.**",
      }),
    ),
    clicks: Type.Optional(Type.String({ description: 'Number of clicks.' })),
    conversionRate: Type.Optional(
      Type.Number({
        description:
          'Number of conversions divided by the number of clicks, reported on the impression date. The metric is currently available only for the FREE_PRODUCT_LISTING program.',
      }),
    ),
    conversionValueMicros: Type.Optional(
      Type.String({
        description:
          "Value of conversions in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) attributed to the product, reported on the conversion date. The metric is currently available only for the FREE_PRODUCT_LISTING program. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response.",
      }),
    ),
    conversions: Type.Optional(
      Type.Number({
        description:
          'Number of conversions attributed to the product, reported on the conversion date. Depending on the attribution model, a conversion might be distributed across multiple clicks, where each click gets its own credit assigned. This metric is a sum of all such credits. The metric is currently available only for the FREE_PRODUCT_LISTING program.',
      }),
    ),
    ctr: Type.Optional(
      Type.Number({
        description:
          "Click-through rate - the number of clicks merchant's products receive (clicks) divided by the number of times the products are shown (impressions).",
      }),
    ),
    daysToShip: Type.Optional(
      Type.Number({
        description:
          'Average number of days between an order being placed and the order being fully shipped, reported on the last shipment date. **This metric cannot be segmented by product dimensions and customer_country_code.**',
      }),
    ),
    impressions: Type.Optional(
      Type.String({ description: "Number of times merchant's products are shown." }),
    ),
    itemDaysToShip: Type.Optional(
      Type.Number({
        description:
          'Average number of days between an item being ordered and the item being **This metric cannot be segmented by customer_country_code.**',
      }),
    ),
    itemFillRate: Type.Optional(
      Type.Number({
        description:
          'Percentage of shipped items in relation to all finalized items (shipped or rejected by the merchant; unshipped items are not taken into account), reported on the order date. Item fill rate is lowered by merchant rejections. **This metric cannot be segmented by customer_country_code.**',
      }),
    ),
    orderedItemSalesMicros: Type.Optional(
      Type.String({
        description:
          "Total price of ordered items in micros (1 millionth of a standard unit, 1 USD = 1000000 micros). Excludes shipping, taxes (US only), and customer cancellations that happened within 30 minutes of placing the order. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
      }),
    ),
    orderedItems: Type.Optional(
      Type.String({
        description:
          'Number of ordered items. Excludes customer cancellations that happened within 30 minutes of placing the order. **This metric cannot be segmented by customer_country_code.**',
      }),
    ),
    orders: Type.Optional(
      Type.String({
        description:
          'Number of placed orders. Excludes customer cancellations that happened within 30 minutes of placing the order. **This metric cannot be segmented by product dimensions and customer_country_code.**',
      }),
    ),
    rejectedItems: Type.Optional(
      Type.String({
        description:
          'Number of ordered items canceled by the merchant, reported on the order date. **This metric cannot be segmented by customer_country_code.**',
      }),
    ),
    returnRate: Type.Optional(
      Type.Number({
        description:
          "Total price of returned items divided by the total price of shipped items, reported on the order date. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
      }),
    ),
    returnedItems: Type.Optional(
      Type.String({
        description:
          'Number of ordered items sent back for return, reported on the date when the merchant accepted the return. **This metric cannot be segmented by customer_country_code.**',
      }),
    ),
    returnsMicros: Type.Optional(
      Type.String({
        description:
          "Total price of ordered items sent back for return in micros (1 millionth of a standard unit, 1 USD = 1000000 micros), reported on the date when the merchant accepted the return. The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
      }),
    ),
    shippedItemSalesMicros: Type.Optional(
      Type.String({
        description:
          "Total price of shipped items in micros (1 millionth of a standard unit, 1 USD = 1000000 micros), reported on the order date. Excludes shipping and taxes (US only). The currency of the returned value is stored in the currency_code segment. If this metric is selected, 'segments.currency_code' is automatically added to the SELECT clause in the search query (unless it is explicitly selected by the user) and the currency_code segment is populated in the response. **This metric cannot be segmented by customer_country_code.**",
      }),
    ),
    shippedItems: Type.Optional(
      Type.String({
        description:
          'Number of shipped items, reported on the shipment date. **This metric cannot be segmented by customer_country_code.**',
      }),
    ),
    shippedOrders: Type.Optional(
      Type.String({
        description:
          'Number of fully shipped orders, reported on the last shipment date. **This metric cannot be segmented by product dimensions and customer_country_code.**',
      }),
    ),
    unshippedItems: Type.Optional(
      Type.Number({
        description:
          'Number of ordered items not shipped up until the end of the queried day. If a multi-day period is specified in the search query, the returned value is the average number of unshipped items over the days in the queried period. **This metric cannot be segmented by customer_country_code.**',
      }),
    ),
    unshippedOrders: Type.Optional(
      Type.Number({
        description:
          'Number of orders not shipped or partially shipped up until the end of the queried day. If a multi-day period is specified in the search query, the returned value is the average number of unshipped orders over the days in the queried period. **This metric cannot be segmented by product dimensions and customer_country_code.**',
      }),
    ),
  },
  {
    ref: 'Metrics',
    description:
      "Performance metrics. Values are only set for metrics requested explicitly in the request's search query.",
  },
)

export type Metrics = Static<typeof MetricsSchema>

export const MinimumOrderValueTableStoreCodeSetWithMovSchema = Type.Object(
  {
    storeCodes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of unique store codes or empty for the catch all.',
      }),
    ),
    value: Type.Optional(PriceSchema),
  },
  {
    ref: 'MinimumOrderValueTableStoreCodeSetWithMov',
    description:
      "A list of store code sets sharing the same minimum order value. At least two sets are required and the last one must be empty, which signifies 'MOV for all other stores'. Each store code can only appear once across all the sets. All prices within a service must have the same currency.",
  },
)

export type MinimumOrderValueTableStoreCodeSetWithMov = Static<
  typeof MinimumOrderValueTableStoreCodeSetWithMovSchema
>

export const MinimumOrderValueTableSchema = Type.Object(
  {
    storeCodeSetWithMovs: Type.Optional(
      Type.Array(MinimumOrderValueTableStoreCodeSetWithMovSchema),
    ),
  },
  { ref: 'MinimumOrderValueTable' },
)

export type MinimumOrderValueTable = Static<typeof MinimumOrderValueTableSchema>

export const OnboardBuyOnGoogleProgramRequestSchema = Type.Object(
  {
    customerServiceEmail: Type.Optional(
      Type.String({ description: 'The customer service email.' }),
    ),
  },
  {
    ref: 'OnboardBuyOnGoogleProgramRequest',
    description: 'Request message for the OnboardProgram method.',
  },
)

export type OnboardBuyOnGoogleProgramRequest = Static<typeof OnboardBuyOnGoogleProgramRequestSchema>

export const OrderOrderAnnotationSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description: 'Key for additional google provided (as key-value pairs) annotation.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description: 'Value for additional google provided (as key-value pairs) annotation.',
      }),
    ),
  },
  { ref: 'OrderOrderAnnotation' },
)

export type OrderOrderAnnotation = Static<typeof OrderOrderAnnotationSchema>

export const OrderAddressSchema = Type.Object(
  {
    country: Type.Optional(Type.String({ description: 'CLDR country code (for example, "US").' })),
    fullAddress: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Strings representing the lines of the printed label for mailing the order, for example: John Smith 1600 Amphitheatre Parkway Mountain View, CA, 94043 United States ',
      }),
    ),
    isPostOfficeBox: Type.Optional(
      Type.Boolean({ description: 'Whether the address is a post office box.' }),
    ),
    locality: Type.Optional(
      Type.String({
        description:
          'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
      }),
    ),
    postalCode: Type.Optional(
      Type.String({ description: 'Postal Code or ZIP (for example, "94043").' }),
    ),
    recipientName: Type.Optional(Type.String({ description: 'Name of the recipient.' })),
    region: Type.Optional(
      Type.String({
        description:
          'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
      }),
    ),
    streetAddress: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Street-level part of the address. Use `\\n` to add a second line.',
      }),
    ),
  },
  { ref: 'OrderAddress' },
)

export type OrderAddress = Static<typeof OrderAddressSchema>

export const OrderCustomerLoyaltyInfoSchema = Type.Object(
  {
    loyaltyNumber: Type.Optional(
      Type.String({ description: 'The loyalty card/membership number.' }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Name of card/membership holder, this field will be populated when',
      }),
    ),
  },
  { ref: 'OrderCustomerLoyaltyInfo' },
)

export type OrderCustomerLoyaltyInfo = Static<typeof OrderCustomerLoyaltyInfoSchema>

export const OrderCustomerMarketingRightsInfoSchema = Type.Object(
  {
    explicitMarketingPreference: Type.Optional(
      Type.String({
        description:
          'Last known customer selection regarding marketing preferences. In certain cases this selection might not be known, so this field would be empty. If a customer selected `granted` in their most recent order, they can be subscribed to marketing emails. Customers who have chosen `denied` must not be subscribed, or must be unsubscribed if already opted-in. Acceptable values are: - "`denied`" - "`granted`" ',
      }),
    ),
    lastUpdatedTimestamp: Type.Optional(
      Type.String({
        description:
          "Timestamp when last time marketing preference was updated. Could be empty, if user wasn't offered a selection yet.",
      }),
    ),
    marketingEmailAddress: Type.Optional(
      Type.String({
        description:
          "Email address that can be used for marketing purposes. The field may be empty even if `explicitMarketingPreference` is 'granted'. This happens when retrieving an old order from the customer who deleted their account.",
      }),
    ),
  },
  { ref: 'OrderCustomerMarketingRightsInfo' },
)

export type OrderCustomerMarketingRightsInfo = Static<typeof OrderCustomerMarketingRightsInfoSchema>

export const OrderCustomerSchema = Type.Object(
  {
    fullName: Type.Optional(Type.String({ description: 'Full name of the customer.' })),
    invoiceReceivingEmail: Type.Optional(
      Type.String({
        description:
          'Email address for the merchant to send value-added tax or invoice documentation of the order. Only the last document sent is made available to the customer. For more information, see About automated VAT invoicing for Buy on Google.',
      }),
    ),
    loyaltyInfo: Type.Optional(OrderCustomerLoyaltyInfoSchema),
    marketingRightsInfo: Type.Optional(OrderCustomerMarketingRightsInfoSchema),
  },
  { ref: 'OrderCustomer' },
)

export type OrderCustomer = Static<typeof OrderCustomerSchema>

export const OrderDeliveryDetailsSchema = Type.Object(
  {
    address: Type.Optional(OrderAddressSchema),
    phoneNumber: Type.Optional(
      Type.String({ description: 'The phone number of the person receiving the delivery.' }),
    ),
  },
  { ref: 'OrderDeliveryDetails' },
)

export type OrderDeliveryDetails = Static<typeof OrderDeliveryDetailsSchema>

export const OrderLineItemAdjustmentSchema = Type.Object(
  {
    priceAdjustment: Type.Optional(PriceSchema),
    taxAdjustment: Type.Optional(PriceSchema),
    type: Type.Optional(
      Type.String({
        description: 'Type of this adjustment. Acceptable values are: - "`promotion`" ',
      }),
    ),
  },
  { ref: 'OrderLineItemAdjustment' },
)

export type OrderLineItemAdjustment = Static<typeof OrderLineItemAdjustmentSchema>

export const OrderMerchantProvidedAnnotationSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description:
          'Key for additional merchant provided (as key-value pairs) annotation about the line item.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Value for additional merchant provided (as key-value pairs) annotation about the line item.',
      }),
    ),
  },
  { ref: 'OrderMerchantProvidedAnnotation' },
)

export type OrderMerchantProvidedAnnotation = Static<typeof OrderMerchantProvidedAnnotationSchema>

export const OrderCancellationSchema = Type.Object(
  {
    actor: Type.Optional(
      Type.String({
        description:
          'The actor that created the cancellation. Acceptable values are: - "`customer`" - "`googleBot`" - "`googleCustomerService`" - "`googlePayments`" - "`googleSabre`" - "`merchant`" ',
      }),
    ),
    creationDate: Type.Optional(
      Type.String({
        description: 'Date on which the cancellation has been created, in ISO 8601 format.',
      }),
    ),
    quantity: Type.Optional(Type.Integer({ description: 'The quantity that was canceled.' })),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for the cancellation. Orders that are canceled with a noInventory reason will lead to the removal of the product from Buy on Google until you make an update to that product. This won\'t affect your Shopping ads. Acceptable values are: - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`customerCanceled`" - "`customerInitiatedCancel`" - "`customerSupportRequested`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceError`" - "`returnRefundAbuse`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
      }),
    ),
    reasonText: Type.Optional(Type.String({ description: 'The explanation of the reason.' })),
  },
  { ref: 'OrderCancellation' },
)

export type OrderCancellation = Static<typeof OrderCancellationSchema>

export const OrderLineItemReturnInfoSchema = Type.Object(
  {
    daysToReturn: Type.Optional(
      Type.Integer({ description: 'Required. How many days later the item can be returned.' }),
    ),
    isReturnable: Type.Optional(
      Type.Boolean({ description: 'Required. Whether the item is returnable.' }),
    ),
    policyUrl: Type.Optional(
      Type.String({ description: 'Required. URL of the item return policy.' }),
    ),
  },
  { ref: 'OrderLineItemReturnInfo' },
)

export type OrderLineItemReturnInfo = Static<typeof OrderLineItemReturnInfoSchema>

export const OrderReturnSchema = Type.Object(
  {
    actor: Type.Optional(
      Type.String({
        description:
          'The actor that created the refund. Acceptable values are: - "`customer`" - "`googleBot`" - "`googleCustomerService`" - "`googlePayments`" - "`googleSabre`" - "`merchant`" ',
      }),
    ),
    creationDate: Type.Optional(
      Type.String({ description: 'Date on which the item has been created, in ISO 8601 format.' }),
    ),
    quantity: Type.Optional(Type.Integer({ description: 'Quantity that is returned.' })),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
      }),
    ),
    reasonText: Type.Optional(Type.String({ description: 'The explanation of the reason.' })),
  },
  { ref: 'OrderReturn' },
)

export type OrderReturn = Static<typeof OrderReturnSchema>

export const OrderLineItemShippingDetailsMethodSchema = Type.Object(
  {
    carrier: Type.Optional(
      Type.String({
        description:
          'The carrier for the shipping. Optional. See `shipments[].carrier` for a list of acceptable values.',
      }),
    ),
    maxDaysInTransit: Type.Optional(
      Type.Integer({ description: 'Required. Maximum transit time.' }),
    ),
    methodName: Type.Optional(
      Type.String({ description: 'Required. The name of the shipping method.' }),
    ),
    minDaysInTransit: Type.Optional(
      Type.Integer({ description: 'Required. Minimum transit time.' }),
    ),
  },
  { ref: 'OrderLineItemShippingDetailsMethod' },
)

export type OrderLineItemShippingDetailsMethod = Static<
  typeof OrderLineItemShippingDetailsMethodSchema
>

export const OrderLineItemShippingDetailsSchema = Type.Object(
  {
    deliverByDate: Type.Optional(
      Type.String({ description: 'Required. The delivery by date, in ISO 8601 format.' }),
    ),
    method: Type.Optional(OrderLineItemShippingDetailsMethodSchema),
    pickupPromiseInMinutes: Type.Optional(
      Type.Integer({
        description:
          'The promised time in minutes in which the order will be ready for pickup. This only applies to buy-online-pickup-in-store same-day order.',
      }),
    ),
    shipByDate: Type.Optional(
      Type.String({ description: 'Required. The ship by date, in ISO 8601 format.' }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Type of shipment. Indicates whether `deliveryDetails` or `pickupDetails` is applicable for this shipment. Acceptable values are: - "`delivery`" - "`pickup`" ',
      }),
    ),
  },
  { ref: 'OrderLineItemShippingDetails' },
)

export type OrderLineItemShippingDetails = Static<typeof OrderLineItemShippingDetailsSchema>

export const OrderLineItemSchema = Type.Object(
  {
    adjustments: Type.Optional(
      Type.Array(OrderLineItemAdjustmentSchema, {
        description: 'Price and tax adjustments applied on the line item.',
      }),
    ),
    annotations: Type.Optional(
      Type.Array(OrderMerchantProvidedAnnotationSchema, {
        description: 'Annotations that are attached to the line item.',
      }),
    ),
    cancellations: Type.Optional(
      Type.Array(OrderCancellationSchema, { description: 'Cancellations of the line item.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the line item.' })),
    price: Type.Optional(PriceSchema),
    product: Type.Optional(OrderLineItemProductSchema),
    quantityCanceled: Type.Optional(Type.Integer({ description: 'Number of items canceled.' })),
    quantityDelivered: Type.Optional(Type.Integer({ description: 'Number of items delivered.' })),
    quantityOrdered: Type.Optional(Type.Integer({ description: 'Number of items ordered.' })),
    quantityPending: Type.Optional(Type.Integer({ description: 'Number of items pending.' })),
    quantityReadyForPickup: Type.Optional(
      Type.Integer({ description: 'Number of items ready for pickup.' }),
    ),
    quantityReturned: Type.Optional(Type.Integer({ description: 'Number of items returned.' })),
    quantityShipped: Type.Optional(Type.Integer({ description: 'Number of items shipped.' })),
    quantityUndeliverable: Type.Optional(
      Type.Integer({ description: 'Number of items undeliverable.' }),
    ),
    returnInfo: Type.Optional(OrderLineItemReturnInfoSchema),
    returns: Type.Optional(
      Type.Array(OrderReturnSchema, { description: 'Returns of the line item.' }),
    ),
    shippingDetails: Type.Optional(OrderLineItemShippingDetailsSchema),
    tax: Type.Optional(PriceSchema),
  },
  { ref: 'OrderLineItem' },
)

export type OrderLineItem = Static<typeof OrderLineItemSchema>

export const OrderPickupDetailsCollectorSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Name of the person picking up the shipment.' }),
    ),
    phoneNumber: Type.Optional(
      Type.String({ description: 'Phone number of the person picking up the shipment.' }),
    ),
  },
  { ref: 'OrderPickupDetailsCollector' },
)

export type OrderPickupDetailsCollector = Static<typeof OrderPickupDetailsCollectorSchema>

export const OrderPickupDetailsSchema = Type.Object(
  {
    address: Type.Optional(OrderAddressSchema),
    collectors: Type.Optional(
      Type.Array(OrderPickupDetailsCollectorSchema, {
        description: 'Collectors authorized to pick up shipment from the pickup location.',
      }),
    ),
    locationId: Type.Optional(Type.String({ description: 'ID of the pickup location.' })),
    pickupType: Type.Optional(
      Type.String({
        description:
          'The pickup type of this order. Acceptable values are: - "`merchantStore`" - "`merchantStoreCurbside`" - "`merchantStoreLocker`" - "`thirdPartyPickupPoint`" - "`thirdPartyLocker`" ',
      }),
    ),
  },
  { ref: 'OrderPickupDetails' },
)

export type OrderPickupDetails = Static<typeof OrderPickupDetailsSchema>

export const OrderPromotionItemSchema = Type.Object(
  {
    lineItemId: Type.Optional(
      Type.String({
        description: 'The line item ID of a product. Do not provide for `orders.createtestorder`.',
      }),
    ),
    offerId: Type.Optional(
      Type.String({
        description: 'Required. Offer ID of a product. Only for `orders.createtestorder`.',
      }),
    ),
    productId: Type.Optional(Type.String({ description: '`orders.createtestorder`.' })),
    quantity: Type.Optional(
      Type.Integer({
        description:
          'The quantity of the associated product. Do not provide for `orders.createtestorder`.',
      }),
    ),
  },
  { ref: 'OrderPromotionItem' },
)

export type OrderPromotionItem = Static<typeof OrderPromotionItemSchema>

export const OrderPromotionSchema = Type.Object(
  {
    applicableItems: Type.Optional(
      Type.Array(OrderPromotionItemSchema, {
        description:
          'Items that this promotion may be applied to. If empty, there are no restrictions on applicable items and quantity. This field will also be empty for shipping promotions because shipping is not tied to any specific item.',
      }),
    ),
    appliedItems: Type.Optional(
      Type.Array(OrderPromotionItemSchema, {
        description:
          'Items that this promotion have been applied to. Do not provide for `orders.createtestorder`. This field will be empty for shipping promotions because shipping is not tied to any specific item.',
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description:
          'Promotion end time in ISO 8601 format. Date, time, and offset required, for example, "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z".',
      }),
    ),
    funder: Type.Optional(
      Type.String({
        description:
          'Required. The party funding the promotion. Only `merchant` is supported for `orders.createtestorder`. Acceptable values are: - "`google`" - "`merchant`" ',
      }),
    ),
    merchantPromotionId: Type.Optional(
      Type.String({
        description:
          "Required. This field is used to identify promotions within merchants' own systems.",
      }),
    ),
    priceValue: Type.Optional(PriceSchema),
    shortTitle: Type.Optional(
      Type.String({
        description:
          'A short title of the promotion to be shown on the checkout page. Do not provide for `orders.createtestorder`.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Promotion start time in ISO 8601 format. Date, time, and offset required, for example, "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z".',
      }),
    ),
    subtype: Type.Optional(
      Type.String({
        description:
          'Required. The category of the promotion. Only `moneyOff` is supported for `orders.createtestorder`. Acceptable values are: - "`buyMGetMoneyOff`" - "`buyMGetNMoneyOff`" - "`buyMGetNPercentOff`" - "`buyMGetPercentOff`" - "`freeGift`" - "`freeGiftWithItemId`" - "`freeGiftWithValue`" - "`freeShippingOvernight`" - "`freeShippingStandard`" - "`freeShippingTwoDay`" - "`moneyOff`" - "`percentOff`" - "`rewardPoints`" - "`salePrice`" ',
      }),
    ),
    taxValue: Type.Optional(PriceSchema),
    title: Type.Optional(Type.String({ description: 'Required. The title of the promotion.' })),
    type: Type.Optional(
      Type.String({
        description:
          'Required. The scope of the promotion. Only `product` is supported for `orders.createtestorder`. Acceptable values are: - "`product`" - "`shipping`" ',
      }),
    ),
  },
  { ref: 'OrderPromotion' },
)

export type OrderPromotion = Static<typeof OrderPromotionSchema>

export const OrderRefundSchema = Type.Object(
  {
    actor: Type.Optional(
      Type.String({
        description:
          'The actor that created the refund. Acceptable values are: - "`customer`" - "`googleBot`" - "`googleCustomerService`" - "`googlePayments`" - "`googleSabre`" - "`merchant`" ',
      }),
    ),
    amount: Type.Optional(PriceSchema),
    creationDate: Type.Optional(
      Type.String({ description: 'Date on which the item has been created, in ISO 8601 format.' }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for the refund. Acceptable values are: - "`adjustment`" - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`customerSupportRequested`" - "`deliveredLateByCarrier`" - "`deliveredTooLate`" - "`expiredItem`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`feeAdjustment`" - "`invalidCoupon`" - "`lateShipmentCredit`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceAdjustment`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`promoReallocation`" - "`qualityNotAsExpected`" - "`returnRefundAbuse`" - "`shippingCostAdjustment`" - "`shippingPriceError`" - "`taxAdjustment`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
      }),
    ),
    reasonText: Type.Optional(Type.String({ description: 'The explanation of the reason.' })),
  },
  { ref: 'OrderRefund' },
)

export type OrderRefund = Static<typeof OrderRefundSchema>

export const OrderShipmentLineItemShipmentSchema = Type.Object(
  {
    lineItemId: Type.Optional(
      Type.String({
        description:
          'The ID of the line item that is shipped. This value is assigned by Google when an order is created. Either lineItemId or productId is required.',
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'The ID of the product to ship. This is the REST ID used in the products service. Either lineItemId or productId is required.',
      }),
    ),
    quantity: Type.Optional(Type.Integer({ description: 'The quantity that is shipped.' })),
  },
  { ref: 'OrderShipmentLineItemShipment' },
)

export type OrderShipmentLineItemShipment = Static<typeof OrderShipmentLineItemShipmentSchema>

export const OrderShipmentScheduledDeliveryDetailsSchema = Type.Object(
  {
    carrierPhoneNumber: Type.Optional(
      Type.String({
        description:
          'The phone number of the carrier fulfilling the delivery. The phone number is formatted as the international notation in ITU-T Recommendation E.123 (for example, "+41 44 668 1800").',
      }),
    ),
    scheduledDate: Type.Optional(
      Type.String({
        description: 'The date a shipment is scheduled for delivery, in ISO 8601 format.',
      }),
    ),
  },
  { ref: 'OrderShipmentScheduledDeliveryDetails' },
)

export type OrderShipmentScheduledDeliveryDetails = Static<
  typeof OrderShipmentScheduledDeliveryDetailsSchema
>

export const OrderShipmentSchema = Type.Object(
  {
    carrier: Type.Optional(
      Type.String({
        description:
          'The carrier handling the shipment. For supported carriers, Google includes the carrier name and tracking URL in emails to customers. For select supported carriers, Google also automatically updates the shipment status based on the provided shipment ID. *Note:* You can also use unsupported carriers, but emails to customers won\'t include the carrier name or tracking URL, and there will be no automatic order status updates. Supported carriers for "US" are: - "`ups`" (United Parcel Service) *automatic status updates* - "`usps`" (United States Postal Service) *automatic status updates* - "`fedex`" (FedEx) *automatic status updates * - "`dhl`" (DHL eCommerce) *automatic status updates* (US only) - "`ontrac`" (OnTrac) *automatic status updates * - "`dhl express`" (DHL Express) - "`deliv`" (Deliv) - "`dynamex`" (TForce) - "`lasership`" (LaserShip) - "`mpx`" (Military Parcel Xpress) - "`uds`" (United Delivery Service) - "`efw`" (Estes Forwarding Worldwide) - "`jd logistics`" (JD Logistics) - "`yunexpress`" (YunExpress) - "`china post`" (China Post) - "`china ems`" (China Post Express Mail Service) - "`singapore post`" (Singapore Post) - "`pos malaysia`" (Pos Malaysia) - "`postnl`" (PostNL) - "`ptt`" (PTT Turkish Post) - "`eub`" (ePacket) - "`chukou1`" (Chukou1 Logistics) - "`bestex`" (Best Express) - "`canada post`" (Canada Post) - "`purolator`" (Purolator) - "`canpar`" (Canpar) - "`india post`" (India Post) - "`blue dart`" (Blue Dart) - "`delhivery`" (Delhivery) - "`dtdc`" (DTDC) - "`tpc india`" (TPC India) - "`lso`" (Lone Star Overnight) - "`tww`" (Team Worldwide) - "`deliver-it`" (Deliver-IT) - "`cdl last mile`" (CDL Last Mile) Supported carriers for FR are: - "`la poste`" (La Poste) *automatic status updates * - "`colissimo`" (Colissimo by La Poste) *automatic status updates* - "`ups`" (United Parcel Service) *automatic status updates * - "`chronopost`" (Chronopost by La Poste) - "`gls`" (General Logistics Systems France) - "`dpd`" (DPD Group by GeoPost) - "`bpost`" (Belgian Post Group) - "`colis prive`" (Colis Privé) - "`boxtal`" (Boxtal) - "`geodis`" (GEODIS) - "`tnt`" (TNT) - "`db schenker`" (DB Schenker) - "`aramex`" (Aramex) ',
      }),
    ),
    creationDate: Type.Optional(
      Type.String({
        description: 'Date on which the shipment has been created, in ISO 8601 format.',
      }),
    ),
    deliveryDate: Type.Optional(
      Type.String({
        description:
          'Date on which the shipment has been delivered, in ISO 8601 format. Present only if `status` is `delivered`',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the shipment.' })),
    lineItems: Type.Optional(
      Type.Array(OrderShipmentLineItemShipmentSchema, {
        description: 'The line items that are shipped.',
      }),
    ),
    scheduledDeliveryDetails: Type.Optional(OrderShipmentScheduledDeliveryDetailsSchema),
    shipmentGroupId: Type.Optional(
      Type.String({
        description: 'The shipment group ID of the shipment. This is set in shiplineitems request.',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the shipment. Acceptable values are: - "`delivered`" - "`readyForPickup`" - "`shipped`" - "`undeliverable`" ',
      }),
    ),
    trackingId: Type.Optional(Type.String({ description: 'The tracking ID for the shipment.' })),
  },
  { ref: 'OrderShipment' },
)

export type OrderShipment = Static<typeof OrderShipmentSchema>

export const OrderSchema = Type.Object(
  {
    acknowledged: Type.Optional(
      Type.Boolean({ description: 'Whether the order was acknowledged.' }),
    ),
    annotations: Type.Optional(
      Type.Array(OrderOrderAnnotationSchema, {
        description: 'List of key-value pairs that are attached to a given order.',
      }),
    ),
    billingAddress: Type.Optional(OrderAddressSchema),
    customer: Type.Optional(OrderCustomerSchema),
    deliveryDetails: Type.Optional(OrderDeliveryDetailsSchema),
    id: Type.Optional(Type.String({ description: 'The REST ID of the order. Globally unique.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#order`"',
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(OrderLineItemSchema, { description: 'Line items that are ordered.' }),
    ),
    merchantId: Type.Optional(Type.String()),
    merchantOrderId: Type.Optional(
      Type.String({ description: 'Merchant-provided ID of the order.' }),
    ),
    netPriceAmount: Type.Optional(PriceSchema),
    netTaxAmount: Type.Optional(PriceSchema),
    paymentStatus: Type.Optional(
      Type.String({
        description:
          'The status of the payment. Acceptable values are: - "`paymentCaptured`" - "`paymentRejected`" - "`paymentSecured`" - "`pendingAuthorization`" ',
      }),
    ),
    pickupDetails: Type.Optional(OrderPickupDetailsSchema),
    placedDate: Type.Optional(
      Type.String({ description: 'The date when the order was placed, in ISO 8601 format.' }),
    ),
    promotions: Type.Optional(
      Type.Array(OrderPromotionSchema, {
        description:
          'Promotions associated with the order. To determine which promotions apply to which products, check the `Promotions[].appliedItems[].lineItemId` field against the `LineItems[].id` field for each promotion. If a promotion is applied to more than 1 offerId, divide the discount value by the number of affected offers to determine how much discount to apply to each offerId. Examples: 1. To calculate price paid by the customer for a single line item including the discount: For each promotion, subtract the `LineItems[].adjustments[].priceAdjustment.value` amount from the `LineItems[].Price.value`. 2. To calculate price paid by the customer for a single line item including the discount in case of multiple quantity: For each promotion, divide the `LineItems[].adjustments[].priceAdjustment.value` by the quantity of products then subtract the resulting value from the `LineItems[].Product.Price.value` for each quantity item. Only 1 promotion can be applied to an offerId in a given order. To refund an item which had a promotion applied to it, make sure to refund the amount after first subtracting the promotion discount from the item price. More details about the program are here.',
      }),
    ),
    refunds: Type.Optional(
      Type.Array(OrderRefundSchema, { description: 'Refunds for the order.' }),
    ),
    shipments: Type.Optional(
      Type.Array(OrderShipmentSchema, { description: 'Shipments of the order.' }),
    ),
    shippingCost: Type.Optional(PriceSchema),
    shippingCostTax: Type.Optional(PriceSchema),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the order. Acceptable values are: - "`canceled`" - "`delivered`" - "`inProgress`" - "`partiallyDelivered`" - "`partiallyReturned`" - "`partiallyShipped`" - "`pendingShipment`" - "`returned`" - "`shipped`" ',
      }),
    ),
    taxCollector: Type.Optional(
      Type.String({
        description:
          'The party responsible for collecting and remitting taxes. Acceptable values are: - "`marketplaceFacilitator`" - "`merchant`" ',
      }),
    ),
  },
  {
    ref: 'Order',
    description:
      'Order. Production access (all methods) requires the order manager role. Sandbox access does not.',
  },
)

export type Order = Static<typeof OrderSchema>

export const OrderReportDisbursementSchema = Type.Object(
  {
    disbursementAmount: Type.Optional(PriceSchema),
    disbursementCreationDate: Type.Optional(
      Type.String({ description: 'The disbursement date, in ISO 8601 format.' }),
    ),
    disbursementDate: Type.Optional(
      Type.String({ description: 'The date the disbursement was initiated, in ISO 8601 format.' }),
    ),
    disbursementId: Type.Optional(Type.String({ description: 'The ID of the disbursement.' })),
    merchantId: Type.Optional(Type.String({ description: 'The ID of the managing account.' })),
  },
  {
    ref: 'OrderReportDisbursement',
    description: 'Order disbursement. All methods require the payment analyst role.',
  },
)

export type OrderReportDisbursement = Static<typeof OrderReportDisbursementSchema>

export const ProductAmountSchema = Type.Object(
  {
    priceAmount: Type.Optional(PriceSchema),
    remittedTaxAmount: Type.Optional(PriceSchema),
    taxAmount: Type.Optional(PriceSchema),
  },
  { ref: 'ProductAmount' },
)

export type ProductAmount = Static<typeof ProductAmountSchema>

export const OrderReportTransactionSchema = Type.Object(
  {
    disbursementAmount: Type.Optional(PriceSchema),
    disbursementCreationDate: Type.Optional(
      Type.String({ description: 'The date the disbursement was created, in ISO 8601 format.' }),
    ),
    disbursementDate: Type.Optional(
      Type.String({ description: 'The date the disbursement was initiated, in ISO 8601 format.' }),
    ),
    disbursementId: Type.Optional(Type.String({ description: 'The ID of the disbursement.' })),
    merchantId: Type.Optional(Type.String({ description: 'The ID of the managing account.' })),
    merchantOrderId: Type.Optional(
      Type.String({ description: 'Merchant-provided ID of the order.' }),
    ),
    orderId: Type.Optional(Type.String({ description: 'The ID of the order.' })),
    productAmount: Type.Optional(ProductAmountSchema),
    transactionDate: Type.Optional(
      Type.String({ description: 'The date of the transaction, in ISO 8601 format.' }),
    ),
  },
  { ref: 'OrderReportTransaction' },
)

export type OrderReportTransaction = Static<typeof OrderReportTransactionSchema>

export const OrderTrackingSignalLineItemDetailsSchema = Type.Object(
  {
    brand: Type.Optional(Type.String({ description: 'Brand of the product.' })),
    gtin: Type.Optional(Type.String({ description: 'The Global Trade Item Number.' })),
    lineItemId: Type.Optional(Type.String({ description: 'Required. The ID for this line item.' })),
    mpn: Type.Optional(Type.String({ description: 'The manufacturer part number.' })),
    productDescription: Type.Optional(
      Type.String({
        description:
          'Plain text description of this product (deprecated: Please use product_title instead).',
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'Required. The Content API REST ID of the product, in the form channel:contentLanguage:targetCountry:offerId.',
      }),
    ),
    productTitle: Type.Optional(Type.String({ description: 'Plain text title of this product.' })),
    quantity: Type.Optional(
      Type.String({ description: 'The quantity of the line item in the order.' }),
    ),
    sku: Type.Optional(Type.String({ description: 'Merchant SKU for this item (deprecated).' })),
    upc: Type.Optional(
      Type.String({
        description: 'Universal product code for this item (deprecated: Please use GTIN instead).',
      }),
    ),
  },
  { ref: 'OrderTrackingSignalLineItemDetails', description: 'The line items of the order.' },
)

export type OrderTrackingSignalLineItemDetails = Static<
  typeof OrderTrackingSignalLineItemDetailsSchema
>

export const OrderTrackingSignalShipmentLineItemMappingSchema = Type.Object(
  {
    lineItemId: Type.Optional(Type.String({ description: 'Required. The line item ID.' })),
    quantity: Type.Optional(
      Type.String({ description: 'The line item quantity in the shipment.' }),
    ),
    shipmentId: Type.Optional(
      Type.String({
        description:
          'Required. The shipment ID. This field will be hashed in returned OrderTrackingSignal creation response.',
      }),
    ),
  },
  {
    ref: 'OrderTrackingSignalShipmentLineItemMapping',
    description:
      'Represents how many items are in the shipment for the given shipment_id and line_item_id.',
  },
)

export type OrderTrackingSignalShipmentLineItemMapping = Static<
  typeof OrderTrackingSignalShipmentLineItemMappingSchema
>

export const OrderTrackingSignalShippingInfoSchema = Type.Object(
  {
    actualDeliveryTime: Type.Optional(DateTimeSchema),
    carrierName: Type.Optional(
      Type.String({
        description:
          'The name of the shipping carrier for the delivery. This field is required if one of the following fields is absent: earliest_delivery_promise_time, latest_delivery_promise_time, and actual_delivery_time.',
      }),
    ),
    carrierServiceName: Type.Optional(
      Type.String({
        description: 'The service type for fulfillment, e.g., GROUND, FIRST_CLASS, etc.',
      }),
    ),
    earliestDeliveryPromiseTime: Type.Optional(DateTimeSchema),
    latestDeliveryPromiseTime: Type.Optional(DateTimeSchema),
    originPostalCode: Type.Optional(
      Type.String({
        description:
          'The origin postal code, as a continuous string without spaces or dashes, e.g. "95016". This field will be anonymized in returned OrderTrackingSignal creation response.',
      }),
    ),
    originRegionCode: Type.Optional(
      Type.String({
        description:
          'The [CLDR territory code] (http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) for the shipping origin.',
      }),
    ),
    shipmentId: Type.Optional(
      Type.String({
        description:
          'Required. The shipment ID. This field will be hashed in returned OrderTrackingSignal creation response.',
      }),
    ),
    shippedTime: Type.Optional(DateTimeSchema),
    shippingStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('SHIPPING_STATE_UNSPECIFIED'),
          Type.Literal('SHIPPED'),
          Type.Literal('DELIVERED'),
        ],
        { description: 'The status of the shipment.' },
      ),
    ),
    trackingId: Type.Optional(
      Type.String({
        description:
          'The tracking ID of the shipment. This field is required if one of the following fields is absent: earliest_delivery_promise_time, latest_delivery_promise_time, and actual_delivery_time.',
      }),
    ),
  },
  {
    ref: 'OrderTrackingSignalShippingInfo',
    description: 'The shipping information for the order.',
  },
)

export type OrderTrackingSignalShippingInfo = Static<typeof OrderTrackingSignalShippingInfoSchema>

export const OrderTrackingSignalSchema = Type.Object(
  {
    customerShippingFee: Type.Optional(PriceAmountSchema),
    deliveryPostalCode: Type.Optional(
      Type.String({
        description:
          'Required. The delivery postal code, as a continuous string without spaces or dashes, e.g. "95016". This field will be anonymized in returned OrderTrackingSignal creation response.',
      }),
    ),
    deliveryRegionCode: Type.Optional(
      Type.String({
        description:
          'Required. The [CLDR territory code] (http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) for the shipping destination.',
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(OrderTrackingSignalLineItemDetailsSchema, {
        description: 'Information about line items in the order.',
      }),
    ),
    merchantId: Type.Optional(
      Type.String({
        description:
          "The Google merchant ID of this order tracking signal. This value is optional. If left unset, the caller's merchant ID is used. You must request access in order to provide data on behalf of another merchant. For more information, see [Submitting Order Tracking Signals](/shopping-content/guides/order-tracking-signals).",
      }),
    ),
    orderCreatedTime: Type.Optional(DateTimeSchema),
    orderId: Type.Optional(
      Type.String({
        description:
          'Required. The ID of the order on the merchant side. This field will be hashed in returned OrderTrackingSignal creation response.',
      }),
    ),
    orderTrackingSignalId: Type.Optional(
      Type.String({
        description: 'Output only. The ID that uniquely identifies this order tracking signal.',
        readOnly: true,
      }),
    ),
    shipmentLineItemMapping: Type.Optional(
      Type.Array(OrderTrackingSignalShipmentLineItemMappingSchema, {
        description: 'The mapping of the line items to the shipment information.',
      }),
    ),
    shippingInfo: Type.Optional(
      Type.Array(OrderTrackingSignalShippingInfoSchema, {
        description: 'The shipping information for the order.',
      }),
    ),
  },
  {
    ref: 'OrderTrackingSignal',
    description: 'Represents a merchant trade from which signals are extracted, e.g. shipping.',
  },
)

export type OrderTrackingSignal = Static<typeof OrderTrackingSignalSchema>

export const UnitInvoiceAdditionalChargeSchema = Type.Object(
  {
    additionalChargeAmount: Type.Optional(AmountSchema),
    type: Type.Optional(
      Type.String({
        description:
          '[required] Type of the additional charge. Acceptable values are: - "`shipping`" ',
      }),
    ),
  },
  { ref: 'UnitInvoiceAdditionalCharge' },
)

export type UnitInvoiceAdditionalCharge = Static<typeof UnitInvoiceAdditionalChargeSchema>

export const UnitInvoiceTaxLineSchema = Type.Object(
  {
    taxAmount: Type.Optional(PriceSchema),
    taxName: Type.Optional(
      Type.String({
        description:
          'Optional name of the tax type. This should only be provided if `taxType` is `otherFeeTax`.',
      }),
    ),
    taxType: Type.Optional(
      Type.String({
        description:
          '[required] Type of the tax. Acceptable values are: - "`otherFee`" - "`otherFeeTax`" - "`sales`" ',
      }),
    ),
  },
  { ref: 'UnitInvoiceTaxLine' },
)

export type UnitInvoiceTaxLine = Static<typeof UnitInvoiceTaxLineSchema>

export const UnitInvoiceSchema = Type.Object(
  {
    additionalCharges: Type.Optional(
      Type.Array(UnitInvoiceAdditionalChargeSchema, {
        description: 'Additional charges for a unit, for example, shipping costs.',
      }),
    ),
    unitPrice: Type.Optional(PriceSchema),
    unitPriceTaxes: Type.Optional(
      Type.Array(UnitInvoiceTaxLineSchema, {
        description: 'Tax amounts to apply to the unit price.',
      }),
    ),
  },
  { ref: 'UnitInvoice' },
)

export type UnitInvoice = Static<typeof UnitInvoiceSchema>

export const ShipmentInvoiceLineItemInvoiceSchema = Type.Object(
  {
    lineItemId: Type.Optional(
      Type.String({
        description: 'ID of the line item. Either lineItemId or productId must be set.',
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'ID of the product. This is the REST ID used in the products service. Either lineItemId or productId must be set.',
      }),
    ),
    shipmentUnitIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '[required] The shipment unit ID is assigned by the merchant and defines individual quantities within a line item. The same ID can be assigned to units that are the same while units that differ must be assigned a different ID (for example: free or promotional units).',
      }),
    ),
    unitInvoice: Type.Optional(UnitInvoiceSchema),
  },
  { ref: 'ShipmentInvoiceLineItemInvoice' },
)

export type ShipmentInvoiceLineItemInvoice = Static<typeof ShipmentInvoiceLineItemInvoiceSchema>

export const OrderinvoicesCreateChargeInvoiceRequestSchema = Type.Object(
  {
    invoiceId: Type.Optional(Type.String({ description: '[required] The ID of the invoice.' })),
    invoiceSummary: Type.Optional(InvoiceSummarySchema),
    lineItemInvoices: Type.Optional(
      Type.Array(ShipmentInvoiceLineItemInvoiceSchema, {
        description: '[required] Invoice details per line item.',
      }),
    ),
    operationId: Type.Optional(
      Type.String({
        description:
          '[required] The ID of the operation, unique across all operations for a given order.',
      }),
    ),
    shipmentGroupId: Type.Optional(
      Type.String({
        description:
          '[required] ID of the shipment group. It is assigned by the merchant in the `shipLineItems` method and is used to group multiple line items that have the same kind of shipping charges.',
      }),
    ),
  },
  { ref: 'OrderinvoicesCreateChargeInvoiceRequest' },
)

export type OrderinvoicesCreateChargeInvoiceRequest = Static<
  typeof OrderinvoicesCreateChargeInvoiceRequestSchema
>

export const OrderinvoicesCreateChargeInvoiceResponseSchema = Type.Object(
  {
    executionStatus: Type.Optional(
      Type.String({
        description:
          'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#orderinvoicesCreateChargeInvoiceResponse`".',
      }),
    ),
  },
  { ref: 'OrderinvoicesCreateChargeInvoiceResponse' },
)

export type OrderinvoicesCreateChargeInvoiceResponse = Static<
  typeof OrderinvoicesCreateChargeInvoiceResponseSchema
>

export const OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema =
  Type.Object(
    {
      description: Type.Optional(
        Type.String({ description: 'Optional description of the refund reason.' }),
      ),
      reason: Type.Optional(
        Type.String({
          description:
            '[required] Reason for the refund. Acceptable values are: - "`adjustment`" - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`customerSupportRequested`" - "`deliveredLateByCarrier`" - "`deliveredTooLate`" - "`expiredItem`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`feeAdjustment`" - "`invalidCoupon`" - "`lateShipmentCredit`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceAdjustment`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`promoReallocation`" - "`qualityNotAsExpected`" - "`returnRefundAbuse`" - "`shippingCostAdjustment`" - "`shippingPriceError`" - "`taxAdjustment`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
        }),
      ),
    },
    { ref: 'OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOption' },
  )

export type OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOption = Static<
  typeof OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema
>

export const OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema =
  Type.Object(
    {
      description: Type.Optional(
        Type.String({ description: 'Optional description of the return reason.' }),
      ),
      reason: Type.Optional(
        Type.String({
          description:
            '[required] Reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
        }),
      ),
    },
    { ref: 'OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOption' },
  )

export type OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOption = Static<
  typeof OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema
>

export const ShipmentInvoiceSchema = Type.Object(
  {
    invoiceSummary: Type.Optional(InvoiceSummarySchema),
    lineItemInvoices: Type.Optional(
      Type.Array(ShipmentInvoiceLineItemInvoiceSchema, {
        description: '[required] Invoice details per line item.',
      }),
    ),
    shipmentGroupId: Type.Optional(
      Type.String({
        description:
          '[required] ID of the shipment group. It is assigned by the merchant in the `shipLineItems` method and is used to group multiple line items that have the same kind of shipping charges.',
      }),
    ),
  },
  { ref: 'ShipmentInvoice' },
)

export type ShipmentInvoice = Static<typeof ShipmentInvoiceSchema>

export const OrderinvoicesCreateRefundInvoiceRequestSchema = Type.Object(
  {
    invoiceId: Type.Optional(Type.String({ description: '[required] The ID of the invoice.' })),
    operationId: Type.Optional(
      Type.String({
        description:
          '[required] The ID of the operation, unique across all operations for a given order.',
      }),
    ),
    refundOnlyOption: Type.Optional(
      OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema,
    ),
    returnOption: Type.Optional(
      OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema,
    ),
    shipmentInvoices: Type.Optional(
      Type.Array(ShipmentInvoiceSchema, {
        description: 'Invoice details for different shipment groups.',
      }),
    ),
  },
  { ref: 'OrderinvoicesCreateRefundInvoiceRequest' },
)

export type OrderinvoicesCreateRefundInvoiceRequest = Static<
  typeof OrderinvoicesCreateRefundInvoiceRequestSchema
>

export const OrderinvoicesCreateRefundInvoiceResponseSchema = Type.Object(
  {
    executionStatus: Type.Optional(
      Type.String({
        description:
          'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#orderinvoicesCreateRefundInvoiceResponse`".',
      }),
    ),
  },
  { ref: 'OrderinvoicesCreateRefundInvoiceResponse' },
)

export type OrderinvoicesCreateRefundInvoiceResponse = Static<
  typeof OrderinvoicesCreateRefundInvoiceResponseSchema
>

export const OrderreportsListDisbursementsResponseSchema = Type.Object(
  {
    disbursements: Type.Optional(
      Type.Array(OrderReportDisbursementSchema, { description: 'The list of disbursements.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#orderreportsListDisbursementsResponse`".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'The token for the retrieval of the next page of disbursements.',
      }),
    ),
  },
  { ref: 'OrderreportsListDisbursementsResponse' },
)

export type OrderreportsListDisbursementsResponse = Static<
  typeof OrderreportsListDisbursementsResponseSchema
>

export const OrderreportsListTransactionsResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#orderreportsListTransactionsResponse`".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The token for the retrieval of the next page of transactions.' }),
    ),
    transactions: Type.Optional(
      Type.Array(OrderReportTransactionSchema, { description: 'The list of transactions.' }),
    ),
  },
  { ref: 'OrderreportsListTransactionsResponse' },
)

export type OrderreportsListTransactionsResponse = Static<
  typeof OrderreportsListTransactionsResponseSchema
>

export const OrderreturnsAcknowledgeRequestSchema = Type.Object(
  {
    operationId: Type.Optional(
      Type.String({
        description:
          '[required] The ID of the operation, unique across all operations for a given order return.',
      }),
    ),
  },
  { ref: 'OrderreturnsAcknowledgeRequest' },
)

export type OrderreturnsAcknowledgeRequest = Static<typeof OrderreturnsAcknowledgeRequestSchema>

export const OrderreturnsAcknowledgeResponseSchema = Type.Object(
  {
    executionStatus: Type.Optional(
      Type.String({
        description:
          'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsAcknowledgeResponse`".',
      }),
    ),
  },
  { ref: 'OrderreturnsAcknowledgeResponse' },
)

export type OrderreturnsAcknowledgeResponse = Static<typeof OrderreturnsAcknowledgeResponseSchema>

export const OrderreturnsLineItemSchema = Type.Object(
  {
    lineItemId: Type.Optional(
      Type.String({
        description:
          'The ID of the line item. This value is assigned by Google when an order is created. Either lineItemId or productId is required.',
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'The ID of the product to cancel. This is the REST ID used in the products service. Either lineItemId or productId is required.',
      }),
    ),
    quantity: Type.Optional(Type.Integer({ description: 'The quantity of this line item.' })),
  },
  { ref: 'OrderreturnsLineItem' },
)

export type OrderreturnsLineItem = Static<typeof OrderreturnsLineItemSchema>

export const OrderreturnsCreateOrderReturnRequestSchema = Type.Object(
  {
    lineItems: Type.Optional(
      Type.Array(OrderreturnsLineItemSchema, { description: 'The list of line items to return.' }),
    ),
    operationId: Type.Optional(
      Type.String({
        description: 'The ID of the operation. Unique across all operations for a given order.',
      }),
    ),
    orderId: Type.Optional(Type.String({ description: 'The ID of the order.' })),
    returnMethodType: Type.Optional(
      Type.String({ description: 'The way of the package being returned.' }),
    ),
  },
  { ref: 'OrderreturnsCreateOrderReturnRequest' },
)

export type OrderreturnsCreateOrderReturnRequest = Static<
  typeof OrderreturnsCreateOrderReturnRequestSchema
>

export const OrderreturnsCreateOrderReturnResponseSchema = Type.Object(
  {
    executionStatus: Type.Optional(
      Type.String({
        description:
          'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsCreateOrderReturnResponse`".',
      }),
    ),
    orderReturn: Type.Optional(MerchantOrderReturnSchema),
  },
  { ref: 'OrderreturnsCreateOrderReturnResponse' },
)

export type OrderreturnsCreateOrderReturnResponse = Static<
  typeof OrderreturnsCreateOrderReturnResponseSchema
>

export const OrderreturnsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsListResponse`".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The token for the retrieval of the next page of returns.' }),
    ),
    resources: Type.Optional(Type.Array(MerchantOrderReturnSchema)),
  },
  { ref: 'OrderreturnsListResponse' },
)

export type OrderreturnsListResponse = Static<typeof OrderreturnsListResponseSchema>

export const OrderreturnsPartialRefundSchema = Type.Object(
  { priceAmount: Type.Optional(PriceSchema), taxAmount: Type.Optional(PriceSchema) },
  { ref: 'OrderreturnsPartialRefund' },
)

export type OrderreturnsPartialRefund = Static<typeof OrderreturnsPartialRefundSchema>

export const OrderreturnsRefundOperationSchema = Type.Object(
  {
    fullRefund: Type.Optional(
      Type.Boolean({
        description:
          'If true, the item will be fully refunded. Allowed only when payment_type is FOP. Merchant can choose this refund option to indicate the full remaining amount of corresponding object to be refunded to the customer through FOP.',
      }),
    ),
    partialRefund: Type.Optional(OrderreturnsPartialRefundSchema),
    paymentType: Type.Optional(
      Type.String({
        description: 'The payment way of issuing refund. Default value is ORIGINAL_FOP if not set.',
      }),
    ),
    reasonText: Type.Optional(Type.String({ description: 'The explanation of the reason.' })),
    returnRefundReason: Type.Optional(Type.String({ description: 'Code of the refund reason.' })),
  },
  { ref: 'OrderreturnsRefundOperation' },
)

export type OrderreturnsRefundOperation = Static<typeof OrderreturnsRefundOperationSchema>

export const OrderreturnsRejectOperationSchema = Type.Object(
  {
    reason: Type.Optional(Type.String({ description: 'The reason for the return.' })),
    reasonText: Type.Optional(Type.String({ description: 'The explanation of the reason.' })),
  },
  { ref: 'OrderreturnsRejectOperation' },
)

export type OrderreturnsRejectOperation = Static<typeof OrderreturnsRejectOperationSchema>

export const OrderreturnsReturnItemSchema = Type.Object(
  {
    refund: Type.Optional(OrderreturnsRefundOperationSchema),
    reject: Type.Optional(OrderreturnsRejectOperationSchema),
    returnItemId: Type.Optional(
      Type.String({
        description:
          'Unit level ID for the return item. Different units of the same product will have different IDs.',
      }),
    ),
  },
  { ref: 'OrderreturnsReturnItem' },
)

export type OrderreturnsReturnItem = Static<typeof OrderreturnsReturnItemSchema>

export const OrderreturnsProcessRequestSchema = Type.Object(
  {
    fullChargeReturnShippingCost: Type.Optional(
      Type.Boolean({ description: 'Option to charge the customer return shipping cost.' }),
    ),
    operationId: Type.Optional(
      Type.String({
        description:
          '[required] The ID of the operation, unique across all operations for a given order return.',
      }),
    ),
    refundShippingFee: Type.Optional(OrderreturnsRefundOperationSchema),
    returnItems: Type.Optional(
      Type.Array(OrderreturnsReturnItemSchema, { description: 'The list of items to return.' }),
    ),
  },
  { ref: 'OrderreturnsProcessRequest' },
)

export type OrderreturnsProcessRequest = Static<typeof OrderreturnsProcessRequestSchema>

export const OrderreturnsProcessResponseSchema = Type.Object(
  {
    executionStatus: Type.Optional(
      Type.String({
        description:
          'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#orderreturnsProcessResponse`".',
      }),
    ),
  },
  { ref: 'OrderreturnsProcessResponse' },
)

export type OrderreturnsProcessResponse = Static<typeof OrderreturnsProcessResponseSchema>

export const OrdersAcknowledgeRequestSchema = Type.Object(
  {
    operationId: Type.Optional(
      Type.String({
        description: 'The ID of the operation. Unique across all operations for a given order.',
      }),
    ),
  },
  { ref: 'OrdersAcknowledgeRequest' },
)

export type OrdersAcknowledgeRequest = Static<typeof OrdersAcknowledgeRequestSchema>

export const OrdersAcknowledgeResponseSchema = Type.Object(
  {
    executionStatus: Type.Optional(
      Type.String({
        description:
          'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#ordersAcknowledgeResponse`".',
      }),
    ),
  },
  { ref: 'OrdersAcknowledgeResponse' },
)

export type OrdersAcknowledgeResponse = Static<typeof OrdersAcknowledgeResponseSchema>

export const OrdersAdvanceTestOrderResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#ordersAdvanceTestOrderResponse`".',
      }),
    ),
  },
  { ref: 'OrdersAdvanceTestOrderResponse' },
)

export type OrdersAdvanceTestOrderResponse = Static<typeof OrdersAdvanceTestOrderResponseSchema>

export const OrdersCancelLineItemRequestSchema = Type.Object(
  {
    lineItemId: Type.Optional(
      Type.String({
        description:
          'The ID of the line item to cancel. Either lineItemId or productId is required.',
      }),
    ),
    operationId: Type.Optional(
      Type.String({
        description: 'The ID of the operation. Unique across all operations for a given order.',
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'The ID of the product to cancel. This is the REST ID used in the products service. Either lineItemId or productId is required.',
      }),
    ),
    quantity: Type.Optional(Type.Integer({ description: 'The quantity to cancel.' })),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
      }),
    ),
    reasonText: Type.Optional(Type.String({ description: 'The explanation of the reason.' })),
  },
  { ref: 'OrdersCancelLineItemRequest' },
)

export type OrdersCancelLineItemRequest = Static<typeof OrdersCancelLineItemRequestSchema>

export const OrdersCancelLineItemResponseSchema = Type.Object(
  {
    executionStatus: Type.Optional(
      Type.String({
        description:
          'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCancelLineItemResponse`".',
      }),
    ),
  },
  { ref: 'OrdersCancelLineItemResponse' },
)

export type OrdersCancelLineItemResponse = Static<typeof OrdersCancelLineItemResponseSchema>

export const OrdersCancelRequestSchema = Type.Object(
  {
    operationId: Type.Optional(
      Type.String({
        description: 'The ID of the operation. Unique across all operations for a given order.',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
      }),
    ),
    reasonText: Type.Optional(Type.String({ description: 'The explanation of the reason.' })),
  },
  { ref: 'OrdersCancelRequest' },
)

export type OrdersCancelRequest = Static<typeof OrdersCancelRequestSchema>

export const OrdersCancelResponseSchema = Type.Object(
  {
    executionStatus: Type.Optional(
      Type.String({
        description:
          'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCancelResponse`".',
      }),
    ),
  },
  { ref: 'OrdersCancelResponse' },
)

export type OrdersCancelResponse = Static<typeof OrdersCancelResponseSchema>

export const OrdersCancelTestOrderByCustomerRequestSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for the cancellation. Acceptable values are: - "`changedMind`" - "`orderedWrongItem`" - "`other`" ',
      }),
    ),
  },
  { ref: 'OrdersCancelTestOrderByCustomerRequest' },
)

export type OrdersCancelTestOrderByCustomerRequest = Static<
  typeof OrdersCancelTestOrderByCustomerRequestSchema
>

export const OrdersCancelTestOrderByCustomerResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCancelTestOrderByCustomerResponse`".',
      }),
    ),
  },
  { ref: 'OrdersCancelTestOrderByCustomerResponse' },
)

export type OrdersCancelTestOrderByCustomerResponse = Static<
  typeof OrdersCancelTestOrderByCustomerResponseSchema
>

export const TestOrderAddressSchema = Type.Object(
  {
    country: Type.Optional(Type.String({ description: 'CLDR country code (for example, "US").' })),
    fullAddress: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Strings representing the lines of the printed label for mailing the order, for example: John Smith 1600 Amphitheatre Parkway Mountain View, CA, 94043 United States ',
      }),
    ),
    isPostOfficeBox: Type.Optional(
      Type.Boolean({ description: 'Whether the address is a post office box.' }),
    ),
    locality: Type.Optional(
      Type.String({
        description:
          'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
      }),
    ),
    postalCode: Type.Optional(
      Type.String({ description: 'Postal Code or ZIP (for example, "94043").' }),
    ),
    recipientName: Type.Optional(Type.String({ description: 'Name of the recipient.' })),
    region: Type.Optional(
      Type.String({
        description:
          'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
      }),
    ),
    streetAddress: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Street-level part of the address. Use `\\n` to add a second line.',
      }),
    ),
  },
  { ref: 'TestOrderAddress' },
)

export type TestOrderAddress = Static<typeof TestOrderAddressSchema>

export const TestOrderDeliveryDetailsSchema = Type.Object(
  {
    address: Type.Optional(TestOrderAddressSchema),
    isScheduledDelivery: Type.Optional(
      Type.Boolean({ description: 'Whether the order is scheduled delivery order.' }),
    ),
    phoneNumber: Type.Optional(
      Type.String({ description: 'The phone number of the person receiving the delivery.' }),
    ),
  },
  { ref: 'TestOrderDeliveryDetails' },
)

export type TestOrderDeliveryDetails = Static<typeof TestOrderDeliveryDetailsSchema>

export const TestOrderLineItemProductSchema = Type.Object(
  {
    brand: Type.Optional(Type.String({ description: 'Required. Brand of the item.' })),
    condition: Type.Optional(
      Type.String({
        description: 'Required. Condition or state of the item. Acceptable values are: - "`new`" ',
      }),
    ),
    contentLanguage: Type.Optional(
      Type.String({
        description:
          'Required. The two-letter ISO 639-1 language code for the item. Acceptable values are: - "`en`" - "`fr`" ',
      }),
    ),
    fees: Type.Optional(
      Type.Array(OrderLineItemProductFeeSchema, { description: 'Fees for the item. Optional.' }),
    ),
    gtin: Type.Optional(
      Type.String({ description: 'Global Trade Item Number (GTIN) of the item. Optional.' }),
    ),
    imageLink: Type.Optional(
      Type.String({ description: 'Required. URL of an image of the item.' }),
    ),
    itemGroupId: Type.Optional(
      Type.String({
        description: 'Shared identifier for all variants of the same product. Optional.',
      }),
    ),
    mpn: Type.Optional(
      Type.String({ description: 'Manufacturer Part Number (MPN) of the item. Optional.' }),
    ),
    offerId: Type.Optional(Type.String({ description: 'Required. An identifier of the item.' })),
    price: Type.Optional(PriceSchema),
    targetCountry: Type.Optional(
      Type.String({
        description: 'Required. The CLDR territory code of the target country of the product.',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'Required. The title of the product.' })),
    variantAttributes: Type.Optional(
      Type.Array(OrderLineItemProductVariantAttributeSchema, {
        description: 'Variant attributes for the item. Optional.',
      }),
    ),
  },
  { ref: 'TestOrderLineItemProduct' },
)

export type TestOrderLineItemProduct = Static<typeof TestOrderLineItemProductSchema>

export const TestOrderLineItemSchema = Type.Object(
  {
    product: Type.Optional(TestOrderLineItemProductSchema),
    quantityOrdered: Type.Optional(
      Type.Integer({ description: 'Required. Number of items ordered.' }),
    ),
    returnInfo: Type.Optional(OrderLineItemReturnInfoSchema),
    shippingDetails: Type.Optional(OrderLineItemShippingDetailsSchema),
  },
  { ref: 'TestOrderLineItem' },
)

export type TestOrderLineItem = Static<typeof TestOrderLineItemSchema>

export const TestOrderPickupDetailsPickupPersonSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Required. Full name of the pickup person.' })),
    phoneNumber: Type.Optional(
      Type.String({
        description: 'Required. The phone number of the person picking up the items.',
      }),
    ),
  },
  { ref: 'TestOrderPickupDetailsPickupPerson' },
)

export type TestOrderPickupDetailsPickupPerson = Static<
  typeof TestOrderPickupDetailsPickupPersonSchema
>

export const TestOrderPickupDetailsSchema = Type.Object(
  {
    locationCode: Type.Optional(
      Type.String({
        description: 'Required. Code of the location defined by provider or merchant.',
      }),
    ),
    pickupLocationAddress: Type.Optional(TestOrderAddressSchema),
    pickupLocationType: Type.Optional(
      Type.String({
        description:
          'Pickup location type. Acceptable values are: - "`locker`" - "`store`" - "`curbside`" ',
      }),
    ),
    pickupPersons: Type.Optional(
      Type.Array(TestOrderPickupDetailsPickupPersonSchema, {
        description: 'Required. all pickup persons set by users.',
      }),
    ),
  },
  { ref: 'TestOrderPickupDetails' },
)

export type TestOrderPickupDetails = Static<typeof TestOrderPickupDetailsSchema>

export const TestOrderSchema = Type.Object(
  {
    deliveryDetails: Type.Optional(TestOrderDeliveryDetailsSchema),
    enableOrderinvoices: Type.Optional(
      Type.Boolean({ description: 'Whether the orderinvoices service should support this order.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#testOrder`"',
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(TestOrderLineItemSchema, {
        description:
          'Required. Line items that are ordered. At least one line item must be provided.',
      }),
    ),
    notificationMode: Type.Optional(Type.String({ description: 'Restricted. Do not use.' })),
    pickupDetails: Type.Optional(TestOrderPickupDetailsSchema),
    predefinedBillingAddress: Type.Optional(
      Type.String({
        description:
          'Required. The billing address. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
      }),
    ),
    predefinedDeliveryAddress: Type.Optional(
      Type.String({
        description:
          'Required. Identifier of one of the predefined delivery addresses for the delivery. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
      }),
    ),
    predefinedEmail: Type.Optional(
      Type.String({
        description:
          'Required. Email address of the customer. Acceptable values are: - "`pog.dwight.schrute@gmail.com`" - "`pog.jim.halpert@gmail.com`" - "`penpog.pam.beesly@gmail.comding`" ',
      }),
    ),
    predefinedPickupDetails: Type.Optional(
      Type.String({
        description:
          'Identifier of one of the predefined pickup details. Required for orders containing line items with shipping type `pickup`. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
      }),
    ),
    promotions: Type.Optional(
      Type.Array(OrderPromotionSchema, { description: 'Promotions associated with the order.' }),
    ),
    shippingCost: Type.Optional(PriceSchema),
    shippingOption: Type.Optional(
      Type.String({
        description:
          'Required. The requested shipping option. Acceptable values are: - "`economy`" - "`expedited`" - "`oneDay`" - "`sameDay`" - "`standard`" - "`twoDay`" ',
      }),
    ),
  },
  { ref: 'TestOrder' },
)

export type TestOrder = Static<typeof TestOrderSchema>

export const OrdersCreateTestOrderRequestSchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({
        description:
          'The CLDR territory code of the country of the test order to create. Affects the currency and addresses of orders created through `template_name`, or the addresses of orders created through `test_order`. Acceptable values are: - "`US`" - "`FR`" Defaults to "`US`".',
      }),
    ),
    templateName: Type.Optional(
      Type.String({
        description:
          'The test order template to use. Specify as an alternative to `testOrder` as a shortcut for retrieving a template and then creating an order using that template. Acceptable values are: - "`template1`" - "`template1a`" - "`template1b`" - "`template2`" - "`template3`" ',
      }),
    ),
    testOrder: Type.Optional(TestOrderSchema),
  },
  { ref: 'OrdersCreateTestOrderRequest' },
)

export type OrdersCreateTestOrderRequest = Static<typeof OrdersCreateTestOrderRequestSchema>

export const OrdersCreateTestOrderResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCreateTestOrderResponse`".',
      }),
    ),
    orderId: Type.Optional(Type.String({ description: 'The ID of the newly created test order.' })),
  },
  { ref: 'OrdersCreateTestOrderResponse' },
)

export type OrdersCreateTestOrderResponse = Static<typeof OrdersCreateTestOrderResponseSchema>

export const OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema = Type.Object(
  {
    lineItemId: Type.Optional(Type.String({ description: 'The ID of the line item to return.' })),
    quantity: Type.Optional(Type.Integer({ description: 'Quantity that is returned.' })),
  },
  { ref: 'OrdersCustomBatchRequestEntryCreateTestReturnReturnItem' },
)

export type OrdersCustomBatchRequestEntryCreateTestReturnReturnItem = Static<
  typeof OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema
>

export const OrdersCreateTestReturnRequestSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema, {
        description: 'Returned items.',
      }),
    ),
  },
  { ref: 'OrdersCreateTestReturnRequest' },
)

export type OrdersCreateTestReturnRequest = Static<typeof OrdersCreateTestReturnRequestSchema>

export const OrdersCreateTestReturnResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCreateTestReturnResponse`".',
      }),
    ),
    returnId: Type.Optional(
      Type.String({ description: 'The ID of the newly created test order return.' }),
    ),
  },
  { ref: 'OrdersCreateTestReturnResponse' },
)

export type OrdersCreateTestReturnResponse = Static<typeof OrdersCreateTestReturnResponseSchema>

export const OrdersCustomBatchRequestEntryRefundItemItemSchema = Type.Object(
  {
    amount: Type.Optional(MonetaryAmountSchema),
    fullRefund: Type.Optional(
      Type.Boolean({
        description:
          "If true, the full item will be refunded. If this is true, amount shouldn't be provided and will be ignored.",
      }),
    ),
    lineItemId: Type.Optional(
      Type.String({
        description: 'The ID of the line item. Either lineItemId or productId is required.',
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'The ID of the product. This is the REST ID used in the products service. Either lineItemId or productId is required.',
      }),
    ),
    quantity: Type.Optional(
      Type.Integer({ description: 'The number of products that are refunded.' }),
    ),
  },
  { ref: 'OrdersCustomBatchRequestEntryRefundItemItem' },
)

export type OrdersCustomBatchRequestEntryRefundItemItem = Static<
  typeof OrdersCustomBatchRequestEntryRefundItemItemSchema
>

export const OrdersCustomBatchRequestEntryRefundItemShippingSchema = Type.Object(
  {
    amount: Type.Optional(PriceSchema),
    fullRefund: Type.Optional(
      Type.Boolean({
        description:
          "If set to true, all shipping costs for the order will be refunded. If this is true, amount shouldn't be provided and will be ignored. If set to false, submit the amount of the partial shipping refund, excluding the shipping tax. The shipping tax is calculated and handled on Google's side.",
      }),
    ),
  },
  { ref: 'OrdersCustomBatchRequestEntryRefundItemShipping' },
)

export type OrdersCustomBatchRequestEntryRefundItemShipping = Static<
  typeof OrdersCustomBatchRequestEntryRefundItemShippingSchema
>

export const OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema = Type.Object(
  {
    carrier: Type.Optional(
      Type.String({
        description:
          'The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
      }),
    ),
    shipmentId: Type.Optional(
      Type.String({
        description:
          'Required. The ID of the shipment. This is assigned by the merchant and is unique to each shipment.',
      }),
    ),
    trackingId: Type.Optional(Type.String({ description: 'The tracking ID for the shipment.' })),
  },
  { ref: 'OrdersCustomBatchRequestEntryShipLineItemsShipmentInfo' },
)

export type OrdersCustomBatchRequestEntryShipLineItemsShipmentInfo = Static<
  typeof OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema
>

export const OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema =
  Type.Object(
    {
      carrierPhoneNumber: Type.Optional(
        Type.String({
          description:
            'The phone number of the carrier fulfilling the delivery. The phone number should be formatted as the international notation in',
        }),
      ),
      scheduledDate: Type.Optional(
        Type.String({
          description: 'The date a shipment is scheduled for delivery, in ISO 8601 format.',
        }),
      ),
    },
    {
      ref: 'OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetails',
      description: 'ScheduledDeliveryDetails used to update the scheduled delivery order.',
    },
  )

export type OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetails = Static<
  typeof OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema
>

export const OrdersGetByMerchantOrderIdResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#ordersGetByMerchantOrderIdResponse`".',
      }),
    ),
    order: Type.Optional(OrderSchema),
  },
  { ref: 'OrdersGetByMerchantOrderIdResponse' },
)

export type OrdersGetByMerchantOrderIdResponse = Static<
  typeof OrdersGetByMerchantOrderIdResponseSchema
>

export const OrdersGetTestOrderTemplateResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#ordersGetTestOrderTemplateResponse`".',
      }),
    ),
    template: Type.Optional(TestOrderSchema),
  },
  { ref: 'OrdersGetTestOrderTemplateResponse' },
)

export type OrdersGetTestOrderTemplateResponse = Static<
  typeof OrdersGetTestOrderTemplateResponseSchema
>

export const OrdersInStoreRefundLineItemRequestSchema = Type.Object(
  {
    lineItemId: Type.Optional(
      Type.String({
        description:
          'The ID of the line item to return. Either lineItemId or productId is required.',
      }),
    ),
    operationId: Type.Optional(
      Type.String({
        description: 'The ID of the operation. Unique across all operations for a given order.',
      }),
    ),
    priceAmount: Type.Optional(PriceSchema),
    productId: Type.Optional(
      Type.String({
        description:
          'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
      }),
    ),
    quantity: Type.Optional(Type.Integer({ description: 'The quantity to return and refund.' })),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
      }),
    ),
    reasonText: Type.Optional(Type.String({ description: 'The explanation of the reason.' })),
    taxAmount: Type.Optional(PriceSchema),
  },
  { ref: 'OrdersInStoreRefundLineItemRequest' },
)

export type OrdersInStoreRefundLineItemRequest = Static<
  typeof OrdersInStoreRefundLineItemRequestSchema
>

export const OrdersInStoreRefundLineItemResponseSchema = Type.Object(
  {
    executionStatus: Type.Optional(
      Type.String({
        description:
          'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#ordersInStoreRefundLineItemResponse`".',
      }),
    ),
  },
  { ref: 'OrdersInStoreRefundLineItemResponse' },
)

export type OrdersInStoreRefundLineItemResponse = Static<
  typeof OrdersInStoreRefundLineItemResponseSchema
>

export const OrdersListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#ordersListResponse`".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The token for the retrieval of the next page of orders.' }),
    ),
    resources: Type.Optional(Type.Array(OrderSchema)),
  },
  { ref: 'OrdersListResponse' },
)

export type OrdersListResponse = Static<typeof OrdersListResponseSchema>

export const OrdersRefundItemRequestSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(OrdersCustomBatchRequestEntryRefundItemItemSchema, {
        description:
          'The items that are refunded. Either Item or Shipping must be provided in the request.',
      }),
    ),
    operationId: Type.Optional(
      Type.String({
        description: 'The ID of the operation. Unique across all operations for a given order.',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for the refund. Acceptable values are: - "`shippingCostAdjustment`" - "`priceAdjustment`" - "`taxAdjustment`" - "`feeAdjustment`" - "`courtesyAdjustment`" - "`adjustment`" - "`customerCancelled`" - "`noInventory`" - "`productNotAsDescribed`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" - "`lateShipmentCredit`" - "`deliveredLateByCarrier`" - "`productArrivedDamaged`" ',
      }),
    ),
    reasonText: Type.Optional(Type.String({ description: 'The explanation of the reason.' })),
    shipping: Type.Optional(OrdersCustomBatchRequestEntryRefundItemShippingSchema),
  },
  { ref: 'OrdersRefundItemRequest' },
)

export type OrdersRefundItemRequest = Static<typeof OrdersRefundItemRequestSchema>

export const OrdersRefundItemResponseSchema = Type.Object(
  {
    executionStatus: Type.Optional(
      Type.String({
        description:
          'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#ordersRefundItemResponse`".',
      }),
    ),
  },
  { ref: 'OrdersRefundItemResponse' },
)

export type OrdersRefundItemResponse = Static<typeof OrdersRefundItemResponseSchema>

export const OrdersRefundOrderRequestSchema = Type.Object(
  {
    amount: Type.Optional(MonetaryAmountSchema),
    fullRefund: Type.Optional(
      Type.Boolean({
        description:
          "If true, the full order will be refunded, including shipping. If this is true, amount shouldn't be provided and will be ignored.",
      }),
    ),
    operationId: Type.Optional(
      Type.String({
        description: 'The ID of the operation. Unique across all operations for a given order.',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for the refund. Acceptable values are: - "`courtesyAdjustment`" - "`other`" ',
      }),
    ),
    reasonText: Type.Optional(Type.String({ description: 'The explanation of the reason.' })),
  },
  { ref: 'OrdersRefundOrderRequest' },
)

export type OrdersRefundOrderRequest = Static<typeof OrdersRefundOrderRequestSchema>

export const OrdersRefundOrderResponseSchema = Type.Object(
  {
    executionStatus: Type.Optional(
      Type.String({
        description:
          'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#ordersRefundOrderResponse`".',
      }),
    ),
  },
  { ref: 'OrdersRefundOrderResponse' },
)

export type OrdersRefundOrderResponse = Static<typeof OrdersRefundOrderResponseSchema>

export const OrdersRejectReturnLineItemRequestSchema = Type.Object(
  {
    lineItemId: Type.Optional(
      Type.String({
        description:
          'The ID of the line item to return. Either lineItemId or productId is required.',
      }),
    ),
    operationId: Type.Optional(
      Type.String({
        description: 'The ID of the operation. Unique across all operations for a given order.',
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
      }),
    ),
    quantity: Type.Optional(Type.Integer({ description: 'The quantity to return and refund.' })),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for the return. Acceptable values are: - "`damagedOrUsed`" - "`missingComponent`" - "`notEligible`" - "`other`" - "`outOfReturnWindow`" ',
      }),
    ),
    reasonText: Type.Optional(Type.String({ description: 'The explanation of the reason.' })),
  },
  { ref: 'OrdersRejectReturnLineItemRequest' },
)

export type OrdersRejectReturnLineItemRequest = Static<
  typeof OrdersRejectReturnLineItemRequestSchema
>

export const OrdersRejectReturnLineItemResponseSchema = Type.Object(
  {
    executionStatus: Type.Optional(
      Type.String({
        description:
          'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#ordersRejectReturnLineItemResponse`".',
      }),
    ),
  },
  { ref: 'OrdersRejectReturnLineItemResponse' },
)

export type OrdersRejectReturnLineItemResponse = Static<
  typeof OrdersRejectReturnLineItemResponseSchema
>

export const OrdersReturnRefundLineItemRequestSchema = Type.Object(
  {
    lineItemId: Type.Optional(
      Type.String({
        description:
          'The ID of the line item to return. Either lineItemId or productId is required.',
      }),
    ),
    operationId: Type.Optional(
      Type.String({
        description: 'The ID of the operation. Unique across all operations for a given order.',
      }),
    ),
    priceAmount: Type.Optional(PriceSchema),
    productId: Type.Optional(
      Type.String({
        description:
          'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
      }),
    ),
    quantity: Type.Optional(
      Type.Integer({ description: 'The quantity to return and refund. Quantity is required.' }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
      }),
    ),
    reasonText: Type.Optional(Type.String({ description: 'The explanation of the reason.' })),
    taxAmount: Type.Optional(PriceSchema),
  },
  { ref: 'OrdersReturnRefundLineItemRequest' },
)

export type OrdersReturnRefundLineItemRequest = Static<
  typeof OrdersReturnRefundLineItemRequestSchema
>

export const OrdersReturnRefundLineItemResponseSchema = Type.Object(
  {
    executionStatus: Type.Optional(
      Type.String({
        description:
          'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#ordersReturnRefundLineItemResponse`".',
      }),
    ),
  },
  { ref: 'OrdersReturnRefundLineItemResponse' },
)

export type OrdersReturnRefundLineItemResponse = Static<
  typeof OrdersReturnRefundLineItemResponseSchema
>

export const OrdersSetLineItemMetadataRequestSchema = Type.Object(
  {
    annotations: Type.Optional(Type.Array(OrderMerchantProvidedAnnotationSchema)),
    lineItemId: Type.Optional(
      Type.String({
        description:
          'The ID of the line item to set metadata. Either lineItemId or productId is required.',
      }),
    ),
    operationId: Type.Optional(
      Type.String({
        description: 'The ID of the operation. Unique across all operations for a given order.',
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
      }),
    ),
  },
  { ref: 'OrdersSetLineItemMetadataRequest' },
)

export type OrdersSetLineItemMetadataRequest = Static<typeof OrdersSetLineItemMetadataRequestSchema>

export const OrdersSetLineItemMetadataResponseSchema = Type.Object(
  {
    executionStatus: Type.Optional(
      Type.String({
        description:
          'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#ordersSetLineItemMetadataResponse`".',
      }),
    ),
  },
  { ref: 'OrdersSetLineItemMetadataResponse' },
)

export type OrdersSetLineItemMetadataResponse = Static<
  typeof OrdersSetLineItemMetadataResponseSchema
>

export const OrdersShipLineItemsRequestSchema = Type.Object(
  {
    lineItems: Type.Optional(
      Type.Array(OrderShipmentLineItemShipmentSchema, { description: 'Line items to ship.' }),
    ),
    operationId: Type.Optional(
      Type.String({
        description: 'The ID of the operation. Unique across all operations for a given order.',
      }),
    ),
    shipmentGroupId: Type.Optional(
      Type.String({
        description:
          'ID of the shipment group. Required for orders that use the orderinvoices service.',
      }),
    ),
    shipmentInfos: Type.Optional(
      Type.Array(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema, {
        description:
          'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
      }),
    ),
  },
  { ref: 'OrdersShipLineItemsRequest' },
)

export type OrdersShipLineItemsRequest = Static<typeof OrdersShipLineItemsRequestSchema>

export const OrdersShipLineItemsResponseSchema = Type.Object(
  {
    executionStatus: Type.Optional(
      Type.String({
        description:
          'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#ordersShipLineItemsResponse`".',
      }),
    ),
  },
  { ref: 'OrdersShipLineItemsResponse' },
)

export type OrdersShipLineItemsResponse = Static<typeof OrdersShipLineItemsResponseSchema>

export const OrdersUpdateLineItemShippingDetailsRequestSchema = Type.Object(
  {
    deliverByDate: Type.Optional(
      Type.String({
        description:
          "Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can't be a date in the past.",
      }),
    ),
    lineItemId: Type.Optional(
      Type.String({
        description:
          'The ID of the line item to set metadata. Either lineItemId or productId is required.',
      }),
    ),
    operationId: Type.Optional(
      Type.String({
        description: 'The ID of the operation. Unique across all operations for a given order.',
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
      }),
    ),
    shipByDate: Type.Optional(
      Type.String({
        description:
          "Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can't be a date in the past.",
      }),
    ),
  },
  { ref: 'OrdersUpdateLineItemShippingDetailsRequest' },
)

export type OrdersUpdateLineItemShippingDetailsRequest = Static<
  typeof OrdersUpdateLineItemShippingDetailsRequestSchema
>

export const OrdersUpdateLineItemShippingDetailsResponseSchema = Type.Object(
  {
    executionStatus: Type.Optional(
      Type.String({
        description:
          'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#ordersUpdateLineItemShippingDetailsResponse`".',
      }),
    ),
  },
  { ref: 'OrdersUpdateLineItemShippingDetailsResponse' },
)

export type OrdersUpdateLineItemShippingDetailsResponse = Static<
  typeof OrdersUpdateLineItemShippingDetailsResponseSchema
>

export const OrdersUpdateMerchantOrderIdRequestSchema = Type.Object(
  {
    merchantOrderId: Type.Optional(
      Type.String({
        description:
          'The merchant order id to be assigned to the order. Must be unique per merchant.',
      }),
    ),
    operationId: Type.Optional(
      Type.String({
        description: 'The ID of the operation. Unique across all operations for a given order.',
      }),
    ),
  },
  { ref: 'OrdersUpdateMerchantOrderIdRequest' },
)

export type OrdersUpdateMerchantOrderIdRequest = Static<
  typeof OrdersUpdateMerchantOrderIdRequestSchema
>

export const OrdersUpdateMerchantOrderIdResponseSchema = Type.Object(
  {
    executionStatus: Type.Optional(
      Type.String({
        description:
          'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#ordersUpdateMerchantOrderIdResponse`".',
      }),
    ),
  },
  { ref: 'OrdersUpdateMerchantOrderIdResponse' },
)

export type OrdersUpdateMerchantOrderIdResponse = Static<
  typeof OrdersUpdateMerchantOrderIdResponseSchema
>

export const OrdersUpdateShipmentRequestSchema = Type.Object(
  {
    carrier: Type.Optional(
      Type.String({
        description:
          'The carrier handling the shipment. Not updated if missing. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
      }),
    ),
    deliveryDate: Type.Optional(
      Type.String({
        description:
          'Date on which the shipment has been delivered, in ISO 8601 format. Optional and can be provided only if `status` is `delivered`.',
      }),
    ),
    lastPickupDate: Type.Optional(
      Type.String({
        description:
          'Date after which the pickup will expire, in ISO 8601 format. Required only when order is buy-online-pickup-in-store(BOPIS) and `status` is `ready for pickup`.',
      }),
    ),
    operationId: Type.Optional(
      Type.String({
        description: 'The ID of the operation. Unique across all operations for a given order.',
      }),
    ),
    readyPickupDate: Type.Optional(
      Type.String({
        description:
          'Date on which the shipment has been ready for pickup, in ISO 8601 format. Optional and can be provided only if `status` is `ready for pickup`.',
      }),
    ),
    scheduledDeliveryDetails: Type.Optional(
      OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema,
    ),
    shipmentId: Type.Optional(Type.String({ description: 'The ID of the shipment.' })),
    status: Type.Optional(
      Type.String({
        description:
          'New status for the shipment. Not updated if missing. Acceptable values are: - "`delivered`" - "`undeliverable`" - "`readyForPickup`" ',
      }),
    ),
    trackingId: Type.Optional(
      Type.String({ description: 'The tracking ID for the shipment. Not updated if missing.' }),
    ),
    undeliveredDate: Type.Optional(
      Type.String({
        description:
          'Date on which the shipment has been undeliverable, in ISO 8601 format. Optional and can be provided only if `status` is `undeliverable`.',
      }),
    ),
  },
  { ref: 'OrdersUpdateShipmentRequest' },
)

export type OrdersUpdateShipmentRequest = Static<typeof OrdersUpdateShipmentRequestSchema>

export const OrdersUpdateShipmentResponseSchema = Type.Object(
  {
    executionStatus: Type.Optional(
      Type.String({
        description:
          'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#ordersUpdateShipmentResponse`".',
      }),
    ),
  },
  { ref: 'OrdersUpdateShipmentResponse' },
)

export type OrdersUpdateShipmentResponse = Static<typeof OrdersUpdateShipmentResponseSchema>

export const PauseBuyOnGoogleProgramRequestSchema = Type.Object(
  {},
  {
    ref: 'PauseBuyOnGoogleProgramRequest',
    description: 'Request message for the PauseProgram method.',
  },
)

export type PauseBuyOnGoogleProgramRequest = Static<typeof PauseBuyOnGoogleProgramRequestSchema>

export const PickupCarrierServiceSchema = Type.Object(
  {
    carrierName: Type.Optional(
      Type.String({
        description: 'The name of the pickup carrier (for example, `"UPS"`). Required.',
      }),
    ),
    serviceName: Type.Optional(
      Type.String({
        description: 'The name of the pickup service (for example, `"Access point"`). Required.',
      }),
    ),
  },
  { ref: 'PickupCarrierService' },
)

export type PickupCarrierService = Static<typeof PickupCarrierServiceSchema>

export const PickupServicesPickupServiceSchema = Type.Object(
  {
    carrierName: Type.Optional(
      Type.String({
        description: 'The name of the carrier (for example, `"UPS"`). Always present.',
      }),
    ),
    country: Type.Optional(
      Type.String({
        description: 'The CLDR country code of the carrier (for example, "US"). Always present.',
      }),
    ),
    serviceName: Type.Optional(
      Type.String({
        description:
          'The name of the pickup service (for example, `"Access point"`). Always present.',
      }),
    ),
  },
  { ref: 'PickupServicesPickupService' },
)

export type PickupServicesPickupService = Static<typeof PickupServicesPickupServiceSchema>

export const PosInventorySchema = Type.Object(
  {
    contentLanguage: Type.Optional(
      Type.String({
        description: 'Required. The two-letter ISO 639-1 language code for the item.',
      }),
    ),
    gtin: Type.Optional(Type.String({ description: 'Global Trade Item Number.' })),
    itemId: Type.Optional(
      Type.String({ description: 'Required. A unique identifier for the item.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#posInventory`"',
      }),
    ),
    price: Type.Optional(PriceSchema),
    quantity: Type.Optional(
      Type.String({ description: 'Required. The available quantity of the item.' }),
    ),
    storeCode: Type.Optional(
      Type.String({
        description:
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
      }),
    ),
    targetCountry: Type.Optional(
      Type.String({ description: 'Required. The CLDR territory code for the item.' }),
    ),
    timestamp: Type.Optional(
      Type.String({ description: 'Required. The inventory timestamp, in ISO 8601 format.' }),
    ),
  },
  {
    ref: 'PosInventory',
    description: 'The absolute quantity of an item available at the given store.',
  },
)

export type PosInventory = Static<typeof PosInventorySchema>

export const PosSaleSchema = Type.Object(
  {
    contentLanguage: Type.Optional(
      Type.String({
        description: 'Required. The two-letter ISO 639-1 language code for the item.',
      }),
    ),
    gtin: Type.Optional(Type.String({ description: 'Global Trade Item Number.' })),
    itemId: Type.Optional(
      Type.String({ description: 'Required. A unique identifier for the item.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#posSale`"',
      }),
    ),
    price: Type.Optional(PriceSchema),
    quantity: Type.Optional(
      Type.String({
        description:
          'Required. The relative change of the available quantity. Negative for items returned.',
      }),
    ),
    saleId: Type.Optional(
      Type.String({ description: 'A unique ID to group items from the same sale event.' }),
    ),
    storeCode: Type.Optional(
      Type.String({
        description:
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
      }),
    ),
    targetCountry: Type.Optional(
      Type.String({ description: 'Required. The CLDR territory code for the item.' }),
    ),
    timestamp: Type.Optional(
      Type.String({ description: 'Required. The inventory timestamp, in ISO 8601 format.' }),
    ),
  },
  {
    ref: 'PosSale',
    description: 'The change of the available quantity of an item at the given store.',
  },
)

export type PosSale = Static<typeof PosSaleSchema>

export const PosStoreSchema = Type.Object(
  {
    gcidCategory: Type.Optional(
      Type.Array(Type.String(), { description: 'The business type of the store.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#posStore`"',
      }),
    ),
    phoneNumber: Type.Optional(Type.String({ description: 'The store phone number.' })),
    placeId: Type.Optional(
      Type.String({ description: 'The Google Place Id of the store location.' }),
    ),
    storeAddress: Type.Optional(
      Type.String({ description: 'Required. The street address of the store.' }),
    ),
    storeCode: Type.Optional(
      Type.String({
        description: 'Required. A store identifier that is unique for the given merchant.',
      }),
    ),
    storeName: Type.Optional(Type.String({ description: 'The merchant or store name.' })),
    websiteUrl: Type.Optional(
      Type.String({ description: 'The website url for the store or merchant.' }),
    ),
  },
  { ref: 'PosStore', description: 'Store resource.' },
)

export type PosStore = Static<typeof PosStoreSchema>

export const PosCustomBatchRequestEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'An entry ID, unique within the batch request.' }),
    ),
    inventory: Type.Optional(PosInventorySchema),
    merchantId: Type.Optional(Type.String({ description: 'The ID of the POS data provider.' })),
    method: Type.Optional(
      Type.String({
        description:
          'The method of the batch entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" - "`inventory`" - "`sale`" ',
      }),
    ),
    sale: Type.Optional(PosSaleSchema),
    store: Type.Optional(PosStoreSchema),
    storeCode: Type.Optional(
      Type.String({
        description: 'The store code. This should be set only if the method is `delete` or `get`.',
      }),
    ),
    targetMerchantId: Type.Optional(
      Type.String({ description: 'The ID of the account for which to get/submit data.' }),
    ),
  },
  { ref: 'PosCustomBatchRequestEntry' },
)

export type PosCustomBatchRequestEntry = Static<typeof PosCustomBatchRequestEntrySchema>

export const PosCustomBatchRequestSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(PosCustomBatchRequestEntrySchema, {
        description: 'The request entries to be processed in the batch.',
      }),
    ),
  },
  { ref: 'PosCustomBatchRequest' },
)

export type PosCustomBatchRequest = Static<typeof PosCustomBatchRequestSchema>

export const PosCustomBatchResponseEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'The ID of the request entry to which this entry responds.' }),
    ),
    errors: Type.Optional(ErrorsSchema),
    inventory: Type.Optional(PosInventorySchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#posCustomBatchResponseEntry`"',
      }),
    ),
    sale: Type.Optional(PosSaleSchema),
    store: Type.Optional(PosStoreSchema),
  },
  { ref: 'PosCustomBatchResponseEntry' },
)

export type PosCustomBatchResponseEntry = Static<typeof PosCustomBatchResponseEntrySchema>

export const PosCustomBatchResponseSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(PosCustomBatchResponseEntrySchema, {
        description: 'The result of the execution of the batch requests.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#posCustomBatchResponse`".',
      }),
    ),
  },
  { ref: 'PosCustomBatchResponse' },
)

export type PosCustomBatchResponse = Static<typeof PosCustomBatchResponseSchema>

export const PosInventoryRequestSchema = Type.Object(
  {
    contentLanguage: Type.Optional(
      Type.String({
        description: 'Required. The two-letter ISO 639-1 language code for the item.',
      }),
    ),
    gtin: Type.Optional(Type.String({ description: 'Global Trade Item Number.' })),
    itemId: Type.Optional(
      Type.String({ description: 'Required. A unique identifier for the item.' }),
    ),
    price: Type.Optional(PriceSchema),
    quantity: Type.Optional(
      Type.String({ description: 'Required. The available quantity of the item.' }),
    ),
    storeCode: Type.Optional(
      Type.String({
        description:
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
      }),
    ),
    targetCountry: Type.Optional(
      Type.String({ description: 'Required. The CLDR territory code for the item.' }),
    ),
    timestamp: Type.Optional(
      Type.String({ description: 'Required. The inventory timestamp, in ISO 8601 format.' }),
    ),
  },
  { ref: 'PosInventoryRequest' },
)

export type PosInventoryRequest = Static<typeof PosInventoryRequestSchema>

export const PosInventoryResponseSchema = Type.Object(
  {
    contentLanguage: Type.Optional(
      Type.String({
        description: 'Required. The two-letter ISO 639-1 language code for the item.',
      }),
    ),
    gtin: Type.Optional(Type.String({ description: 'Global Trade Item Number.' })),
    itemId: Type.Optional(
      Type.String({ description: 'Required. A unique identifier for the item.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#posInventoryResponse`".',
      }),
    ),
    price: Type.Optional(PriceSchema),
    quantity: Type.Optional(
      Type.String({ description: 'Required. The available quantity of the item.' }),
    ),
    storeCode: Type.Optional(
      Type.String({
        description:
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
      }),
    ),
    targetCountry: Type.Optional(
      Type.String({ description: 'Required. The CLDR territory code for the item.' }),
    ),
    timestamp: Type.Optional(
      Type.String({ description: 'Required. The inventory timestamp, in ISO 8601 format.' }),
    ),
  },
  { ref: 'PosInventoryResponse' },
)

export type PosInventoryResponse = Static<typeof PosInventoryResponseSchema>

export const PosListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#posListResponse`".',
      }),
    ),
    resources: Type.Optional(Type.Array(PosStoreSchema)),
  },
  { ref: 'PosListResponse' },
)

export type PosListResponse = Static<typeof PosListResponseSchema>

export const PosSaleRequestSchema = Type.Object(
  {
    contentLanguage: Type.Optional(
      Type.String({
        description: 'Required. The two-letter ISO 639-1 language code for the item.',
      }),
    ),
    gtin: Type.Optional(Type.String({ description: 'Global Trade Item Number.' })),
    itemId: Type.Optional(
      Type.String({ description: 'Required. A unique identifier for the item.' }),
    ),
    price: Type.Optional(PriceSchema),
    quantity: Type.Optional(
      Type.String({
        description:
          'Required. The relative change of the available quantity. Negative for items returned.',
      }),
    ),
    saleId: Type.Optional(
      Type.String({ description: 'A unique ID to group items from the same sale event.' }),
    ),
    storeCode: Type.Optional(
      Type.String({
        description:
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
      }),
    ),
    targetCountry: Type.Optional(
      Type.String({ description: 'Required. The CLDR territory code for the item.' }),
    ),
    timestamp: Type.Optional(
      Type.String({ description: 'Required. The inventory timestamp, in ISO 8601 format.' }),
    ),
  },
  { ref: 'PosSaleRequest' },
)

export type PosSaleRequest = Static<typeof PosSaleRequestSchema>

export const PosSaleResponseSchema = Type.Object(
  {
    contentLanguage: Type.Optional(
      Type.String({
        description: 'Required. The two-letter ISO 639-1 language code for the item.',
      }),
    ),
    gtin: Type.Optional(Type.String({ description: 'Global Trade Item Number.' })),
    itemId: Type.Optional(
      Type.String({ description: 'Required. A unique identifier for the item.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#posSaleResponse`".',
      }),
    ),
    price: Type.Optional(PriceSchema),
    quantity: Type.Optional(
      Type.String({
        description:
          'Required. The relative change of the available quantity. Negative for items returned.',
      }),
    ),
    saleId: Type.Optional(
      Type.String({ description: 'A unique ID to group items from the same sale event.' }),
    ),
    storeCode: Type.Optional(
      Type.String({
        description:
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
      }),
    ),
    targetCountry: Type.Optional(
      Type.String({ description: 'Required. The CLDR territory code for the item.' }),
    ),
    timestamp: Type.Optional(
      Type.String({ description: 'Required. The inventory timestamp, in ISO 8601 format.' }),
    ),
  },
  { ref: 'PosSaleResponse' },
)

export type PosSaleResponse = Static<typeof PosSaleResponseSchema>

export const PostalCodeRangeSchema = Type.Object(
  {
    postalCodeRangeBegin: Type.Optional(
      Type.String({
        description:
          'A postal code or a pattern of the form `prefix*` denoting the inclusive lower bound of the range defining the area. Examples values: `"94108"`, `"9410*"`, `"9*"`. Required.',
      }),
    ),
    postalCodeRangeEnd: Type.Optional(
      Type.String({
        description:
          'A postal code or a pattern of the form `prefix*` denoting the inclusive upper bound of the range defining the area. It must have the same length as `postalCodeRangeBegin`: if `postalCodeRangeBegin` is a postal code then `postalCodeRangeEnd` must be a postal code too; if `postalCodeRangeBegin` is a pattern then `postalCodeRangeEnd` must be a pattern with the same prefix length. Optional: if not set, then the area is defined as being all the postal codes matching `postalCodeRangeBegin`.',
      }),
    ),
  },
  { ref: 'PostalCodeRange' },
)

export type PostalCodeRange = Static<typeof PostalCodeRangeSchema>

export const PostalCodeGroupSchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({
        description:
          'The CLDR territory code of the country the postal code group applies to. Required.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the postal code group, referred to in headers. Required.',
      }),
    ),
    postalCodeRanges: Type.Optional(
      Type.Array(PostalCodeRangeSchema, { description: 'A range of postal codes. Required.' }),
    ),
  },
  { ref: 'PostalCodeGroup' },
)

export type PostalCodeGroup = Static<typeof PostalCodeGroupSchema>

export const PriceCompetitivenessSchema = Type.Object(
  {
    benchmarkPriceCurrencyCode: Type.Optional(
      Type.String({ description: 'The price benchmark currency (ISO 4217 code).' }),
    ),
    benchmarkPriceMicros: Type.Optional(
      Type.String({
        description:
          "The latest available price benchmark in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) for the product's catalog in the benchmark country.",
      }),
    ),
    countryCode: Type.Optional(
      Type.String({ description: 'The country of the price benchmark (ISO 3166 code).' }),
    ),
  },
  {
    ref: 'PriceCompetitiveness',
    description:
      'Price competitiveness fields requested by the merchant in the query. Field values are only set if the merchant queries `PriceCompetitivenessProductView`. https://support.google.com/merchants/answer/9626903',
  },
)

export type PriceCompetitiveness = Static<typeof PriceCompetitivenessSchema>

export const PriceInsightsSchema = Type.Object(
  {
    predictedClicksChangeFraction: Type.Optional(
      Type.Number({
        description:
          'The predicted change in clicks as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in clicks.',
      }),
    ),
    predictedConversionsChangeFraction: Type.Optional(
      Type.Number({
        description:
          'The predicted change in conversions as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in conversions).',
      }),
    ),
    predictedGrossProfitChangeFraction: Type.Optional(
      Type.Number({
        description:
          'The predicted change in gross profit as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in gross profit.',
      }),
    ),
    predictedImpressionsChangeFraction: Type.Optional(
      Type.Number({
        description:
          'The predicted change in impressions as a fraction after introducing the suggested price compared to current active price. For example, 0.05 is a 5% predicted increase in impressions.',
      }),
    ),
    predictedMonthlyGrossProfitChangeCurrencyCode: Type.Optional(
      Type.String({
        description: 'The predicted monthly gross profit change currency (ISO 4217 code).',
      }),
    ),
    predictedMonthlyGrossProfitChangeMicros: Type.Optional(
      Type.String({
        description:
          'The predicted change in gross profit in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) after introducing the suggested price for a month compared to current active price.',
      }),
    ),
    suggestedPriceCurrencyCode: Type.Optional(
      Type.String({ description: 'The suggested price currency (ISO 4217 code).' }),
    ),
    suggestedPriceMicros: Type.Optional(
      Type.String({
        description:
          'The latest suggested price in micros (1 millionth of a standard unit, 1 USD = 1000000 micros) for the product.',
      }),
    ),
  },
  {
    ref: 'PriceInsights',
    description:
      'Price insights fields requested by the merchant in the query. Field values are only set if the merchant queries `PriceInsightsProductView`. https://support.google.com/merchants/answer/11916926',
  },
)

export type PriceInsights = Static<typeof PriceInsightsSchema>

export const ProductProductDetailSchema = Type.Object(
  {
    attributeName: Type.Optional(Type.String({ description: 'The name of the product detail.' })),
    attributeValue: Type.Optional(Type.String({ description: 'The value of the product detail.' })),
    sectionName: Type.Optional(
      Type.String({ description: 'The section header used to group a set of product details.' }),
    ),
  },
  { ref: 'ProductProductDetail' },
)

export type ProductProductDetail = Static<typeof ProductProductDetailSchema>

export const ProductDimensionSchema = Type.Object(
  {
    unit: Type.Optional(
      Type.String({
        description: 'Required. The length units. Acceptable values are: - "`in`" - "`cm`" ',
      }),
    ),
    value: Type.Optional(
      Type.Number({
        description:
          'Required. The length value represented as a number. The value can have a maximum precision of four decimal places.',
      }),
    ),
  },
  { ref: 'ProductDimension' },
)

export type ProductDimension = Static<typeof ProductDimensionSchema>

export const ProductWeightSchema = Type.Object(
  {
    unit: Type.Optional(
      Type.String({
        description:
          'Required. The weight unit. Acceptable values are: - "`g`" - "`kg`" - "`oz`" - "`lb`" ',
      }),
    ),
    value: Type.Optional(
      Type.Number({
        description:
          'Required. The weight represented as a number. The weight can have a maximum precision of four decimal places.',
      }),
    ),
  },
  { ref: 'ProductWeight' },
)

export type ProductWeight = Static<typeof ProductWeightSchema>

export const ProductShippingSchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({
        description: 'The CLDR territory code of the country to which an item will ship.',
      }),
    ),
    locationGroupName: Type.Optional(
      Type.String({
        description:
          'The location where the shipping is applicable, represented by a location group name.',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description:
          'The numeric ID of a location that the shipping rate applies to as defined in the Google Ads API.',
      }),
    ),
    maxHandlingTime: Type.Optional(
      Type.String({
        description:
          "Maximum handling time (inclusive) between when the order is received and shipped in business days. 0 means that the order is shipped on the same day as it's received if it happens before the cut-off time. Both maxHandlingTime and maxTransitTime are required if providing shipping speeds.",
      }),
    ),
    maxTransitTime: Type.Optional(
      Type.String({
        description:
          "Maximum transit time (inclusive) between when the order has shipped and when it's delivered in business days. 0 means that the order is delivered on the same day as it ships. Both maxHandlingTime and maxTransitTime are required if providing shipping speeds.",
      }),
    ),
    minHandlingTime: Type.Optional(
      Type.String({
        description:
          "Minimum handling time (inclusive) between when the order is received and shipped in business days. 0 means that the order is shipped on the same day as it's received if it happens before the cut-off time. minHandlingTime can only be present together with maxHandlingTime; but it's not required if maxHandlingTime is present.",
      }),
    ),
    minTransitTime: Type.Optional(
      Type.String({
        description:
          "Minimum transit time (inclusive) between when the order has shipped and when it's delivered in business days. 0 means that the order is delivered on the same day as it ships. minTransitTime can only be present together with maxTransitTime; but it's not required if maxTransitTime is present.",
      }),
    ),
    postalCode: Type.Optional(
      Type.String({
        description:
          'The postal code range that the shipping rate applies to, represented by a postal code, a postal code prefix followed by a * wildcard, a range between two postal codes or two postal code prefixes of equal length.',
      }),
    ),
    price: Type.Optional(PriceSchema),
    region: Type.Optional(
      Type.String({ description: 'The geographic region to which a shipping rate applies.' }),
    ),
    service: Type.Optional(
      Type.String({
        description: 'A free-form description of the service class or delivery speed.',
      }),
    ),
  },
  { ref: 'ProductShipping' },
)

export type ProductShipping = Static<typeof ProductShippingSchema>

export const ProductShippingDimensionSchema = Type.Object(
  {
    unit: Type.Optional(Type.String({ description: 'The unit of value.' })),
    value: Type.Optional(
      Type.Number({
        description:
          'The dimension of the product used to calculate the shipping cost of the item.',
      }),
    ),
  },
  { ref: 'ProductShippingDimension' },
)

export type ProductShippingDimension = Static<typeof ProductShippingDimensionSchema>

export const ProductShippingWeightSchema = Type.Object(
  {
    unit: Type.Optional(Type.String({ description: 'The unit of value.' })),
    value: Type.Optional(
      Type.Number({
        description: 'The weight of the product used to calculate the shipping cost of the item.',
      }),
    ),
  },
  { ref: 'ProductShippingWeight' },
)

export type ProductShippingWeight = Static<typeof ProductShippingWeightSchema>

export const ProductSubscriptionCostSchema = Type.Object(
  {
    amount: Type.Optional(PriceSchema),
    period: Type.Optional(Type.String({ description: 'The type of subscription period.' })),
    periodLength: Type.Optional(
      Type.String({ description: 'The number of subscription periods the buyer has to pay.' }),
    ),
  },
  { ref: 'ProductSubscriptionCost' },
)

export type ProductSubscriptionCost = Static<typeof ProductSubscriptionCostSchema>

export const ProductTaxSchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({
        description:
          'The country within which the item is taxed, specified as a CLDR territory code.',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description:
          'The numeric ID of a location that the tax rate applies to as defined in the Google Ads API.',
      }),
    ),
    postalCode: Type.Optional(
      Type.String({
        description:
          'The postal code range that the tax rate applies to, represented by a ZIP code, a ZIP code prefix using * wildcard, a range between two ZIP codes or two ZIP code prefixes of equal length. Examples: 94114, 94*, 94002-95460, 94*-95*.',
      }),
    ),
    rate: Type.Optional(
      Type.Number({ description: 'The percentage of tax rate that applies to the item price.' }),
    ),
    region: Type.Optional(
      Type.String({ description: 'The geographic region to which the tax rate applies.' }),
    ),
    taxShip: Type.Optional(
      Type.Boolean({ description: 'Should be set to true if tax is charged on shipping.' }),
    ),
  },
  { ref: 'ProductTax' },
)

export type ProductTax = Static<typeof ProductTaxSchema>

export const ProductUnitPricingBaseMeasureSchema = Type.Object(
  {
    unit: Type.Optional(Type.String({ description: 'The unit of the denominator.' })),
    value: Type.Optional(Type.String({ description: 'The denominator of the unit price.' })),
  },
  { ref: 'ProductUnitPricingBaseMeasure' },
)

export type ProductUnitPricingBaseMeasure = Static<typeof ProductUnitPricingBaseMeasureSchema>

export const ProductUnitPricingMeasureSchema = Type.Object(
  {
    unit: Type.Optional(Type.String({ description: 'The unit of the measure.' })),
    value: Type.Optional(Type.Number({ description: 'The measure of an item.' })),
  },
  { ref: 'ProductUnitPricingMeasure' },
)

export type ProductUnitPricingMeasure = Static<typeof ProductUnitPricingMeasureSchema>

export const ProductSchema = Type.Object(
  {
    additionalImageLinks: Type.Optional(
      Type.Array(Type.String(), { description: 'Additional URLs of images of the item.' }),
    ),
    additionalSizeType: Type.Optional(
      Type.String({
        description:
          'Additional cut of the item. Used together with size_type to represent combined size types for apparel items.',
      }),
    ),
    adsGrouping: Type.Optional(
      Type.String({
        description:
          'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
      }),
    ),
    adsLabels: Type.Optional(
      Type.Array(Type.String(), { description: 'Similar to ads_grouping, but only works on CPC.' }),
    ),
    adsRedirect: Type.Optional(
      Type.String({
        description:
          'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
      }),
    ),
    adult: Type.Optional(
      Type.Boolean({
        description: 'Should be set to true if the item is targeted towards adults.',
      }),
    ),
    ageGroup: Type.Optional(Type.String({ description: 'Target age group of the item.' })),
    availability: Type.Optional(Type.String({ description: 'Availability status of the item.' })),
    availabilityDate: Type.Optional(
      Type.String({
        description:
          'The day a pre-ordered product becomes available for delivery, in ISO 8601 format.',
      }),
    ),
    brand: Type.Optional(Type.String({ description: 'Brand of the item.' })),
    canonicalLink: Type.Optional(
      Type.String({ description: "URL for the canonical version of your item's landing page." }),
    ),
    channel: Type.Optional(
      Type.String({
        description:
          'Required. The item\'s channel (online or local). Acceptable values are: - "`local`" - "`online`" ',
      }),
    ),
    color: Type.Optional(Type.String({ description: 'Color of the item.' })),
    condition: Type.Optional(Type.String({ description: 'Condition or state of the item.' })),
    contentLanguage: Type.Optional(
      Type.String({
        description: 'Required. The two-letter ISO 639-1 language code for the item.',
      }),
    ),
    costOfGoodsSold: Type.Optional(PriceSchema),
    customAttributes: Type.Optional(
      Type.Array(CustomAttributeSchema, {
        description:
          'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (for example, `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
      }),
    ),
    customLabel0: Type.Optional(
      Type.String({
        description: 'Custom label 0 for custom grouping of items in a Shopping campaign.',
      }),
    ),
    customLabel1: Type.Optional(
      Type.String({
        description: 'Custom label 1 for custom grouping of items in a Shopping campaign.',
      }),
    ),
    customLabel2: Type.Optional(
      Type.String({
        description: 'Custom label 2 for custom grouping of items in a Shopping campaign.',
      }),
    ),
    customLabel3: Type.Optional(
      Type.String({
        description: 'Custom label 3 for custom grouping of items in a Shopping campaign.',
      }),
    ),
    customLabel4: Type.Optional(
      Type.String({
        description: 'Custom label 4 for custom grouping of items in a Shopping campaign.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of the item.' })),
    displayAdsId: Type.Optional(
      Type.String({ description: 'An identifier for an item for dynamic remarketing campaigns.' }),
    ),
    displayAdsLink: Type.Optional(
      Type.String({
        description: "URL directly to your item's landing page for dynamic remarketing campaigns.",
      }),
    ),
    displayAdsSimilarIds: Type.Optional(
      Type.Array(Type.String(), { description: 'Advertiser-specified recommendations.' }),
    ),
    displayAdsTitle: Type.Optional(
      Type.String({ description: 'Title of an item for dynamic remarketing campaigns.' }),
    ),
    displayAdsValue: Type.Optional(
      Type.Number({ description: 'Offer margin for dynamic remarketing campaigns.' }),
    ),
    energyEfficiencyClass: Type.Optional(
      Type.String({
        description: 'The energy efficiency class as defined in EU directive 2010/30/EU.',
      }),
    ),
    excludedDestinations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of destinations to exclude for this target (corresponds to cleared check boxes in Merchant Center). Products that are excluded from all destinations for more than 7 days are automatically deleted.',
      }),
    ),
    expirationDate: Type.Optional(
      Type.String({
        description:
          'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
      }),
    ),
    externalSellerId: Type.Optional(
      Type.String({
        description:
          "Required for multi-seller accounts. Use this attribute if you're a marketplace uploading products for various sellers to your multi-seller account.",
      }),
    ),
    feedLabel: Type.Optional(
      Type.String({
        description:
          'Feed label for the item. Either `targetCountry` or `feedLabel` is required. Must be less than or equal to 20 uppercase letters (A-Z), numbers (0-9), and dashes (-).',
      }),
    ),
    gender: Type.Optional(Type.String({ description: 'Target gender of the item.' })),
    googleProductCategory: Type.Optional(
      Type.String({
        description:
          "Google's category of the item (see [Google product taxonomy](https://support.google.com/merchants/answer/1705911)). When querying products, this field will contain the user provided value. There is currently no way to get back the auto assigned google product categories through the API.",
      }),
    ),
    gtin: Type.Optional(
      Type.String({ description: 'Global Trade Item Number (GTIN) of the item.' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product has one of the 2 forms channel:contentLanguage: targetCountry: offerId or channel:contentLanguage:feedLabel: offerId.',
      }),
    ),
    identifierExists: Type.Optional(
      Type.Boolean({
        description:
          'False when the item does not have unique product identifiers appropriate to its category, such as GTIN, MPN, and brand. Required according to the Unique Product Identifier Rules for all target countries except for Canada.',
      }),
    ),
    imageLink: Type.Optional(Type.String({ description: 'URL of an image of the item.' })),
    includedDestinations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`.',
      }),
    ),
    installment: Type.Optional(InstallmentSchema),
    isBundle: Type.Optional(
      Type.Boolean({
        description:
          'Whether the item is a merchant-defined bundle. A bundle is a custom grouping of different products sold by a merchant for a single price.',
      }),
    ),
    itemGroupId: Type.Optional(
      Type.String({ description: 'Shared identifier for all variants of the same product.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#product`"',
      }),
    ),
    lifestyleImageLinks: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Additional URLs of lifestyle images of the item. Used to explicitly identify images that showcase your item in a real-world context. See the Help Center article for more information.',
      }),
    ),
    link: Type.Optional(
      Type.String({ description: "URL directly linking to your item's page on your website." }),
    ),
    linkTemplate: Type.Optional(
      Type.String({ description: 'URL template for merchant hosted local storefront.' }),
    ),
    loyaltyPoints: Type.Optional(LoyaltyPointsSchema),
    material: Type.Optional(
      Type.String({ description: 'The material of which the item is made.' }),
    ),
    maxEnergyEfficiencyClass: Type.Optional(
      Type.String({
        description: 'The energy efficiency class as defined in EU directive 2010/30/EU.',
      }),
    ),
    maxHandlingTime: Type.Optional(
      Type.String({ description: 'Maximal product handling time (in business days).' }),
    ),
    minEnergyEfficiencyClass: Type.Optional(
      Type.String({
        description: 'The energy efficiency class as defined in EU directive 2010/30/EU.',
      }),
    ),
    minHandlingTime: Type.Optional(
      Type.String({ description: 'Minimal product handling time (in business days).' }),
    ),
    mobileLink: Type.Optional(
      Type.String({
        description: "URL for the mobile-optimized version of your item's landing page.",
      }),
    ),
    mobileLinkTemplate: Type.Optional(
      Type.String({
        description:
          'URL template for merchant hosted local storefront optimized for mobile devices.',
      }),
    ),
    mpn: Type.Optional(Type.String({ description: 'Manufacturer Part Number (MPN) of the item.' })),
    multipack: Type.Optional(
      Type.String({
        description: 'The number of identical products in a merchant-defined multipack.',
      }),
    ),
    offerId: Type.Optional(
      Type.String({
        description:
          'Required. A unique identifier for the item. Leading and trailing whitespaces are stripped and multiple whitespaces are replaced by a single whitespace upon submission. Only valid unicode characters are accepted. See the products feed specification for details. *Note:* Content API methods that operate on products take the REST ID of the product, *not* this identifier.',
      }),
    ),
    pattern: Type.Optional(
      Type.String({ description: "The item's pattern (for example, polka dots)." }),
    ),
    pause: Type.Optional(
      Type.String({
        description:
          'Publication of this item should be temporarily paused. Acceptable values are: - "`ads`" ',
      }),
    ),
    pickupMethod: Type.Optional(
      Type.String({
        description:
          'The pick up option for the item. Acceptable values are: - "`buy`" - "`reserve`" - "`ship to store`" - "`not supported`" ',
      }),
    ),
    pickupSla: Type.Optional(
      Type.String({
        description:
          'Item store pickup timeline. Acceptable values are: - "`same day`" - "`next day`" - "`2-day`" - "`3-day`" - "`4-day`" - "`5-day`" - "`6-day`" - "`7-day`" - "`multi-week`" ',
      }),
    ),
    price: Type.Optional(PriceSchema),
    productDetails: Type.Optional(
      Type.Array(ProductProductDetailSchema, {
        description: 'Technical specification or additional product details.',
      }),
    ),
    productHeight: Type.Optional(ProductDimensionSchema),
    productHighlights: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Bullet points describing the most relevant highlights of a product.',
      }),
    ),
    productLength: Type.Optional(ProductDimensionSchema),
    productTypes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Categories of the item (formatted as in product data specification).',
      }),
    ),
    productWeight: Type.Optional(ProductWeightSchema),
    productWidth: Type.Optional(ProductDimensionSchema),
    promotionIds: Type.Optional(
      Type.Array(Type.String(), { description: 'The unique ID of a promotion.' }),
    ),
    salePrice: Type.Optional(PriceSchema),
    salePriceEffectiveDate: Type.Optional(
      Type.String({
        description:
          'Date range during which the item is on sale (see product data specification ).',
      }),
    ),
    sellOnGoogleQuantity: Type.Optional(
      Type.String({
        description:
          'The quantity of the product that is available for selling on Google. Supported only for online products.',
      }),
    ),
    shipping: Type.Optional(Type.Array(ProductShippingSchema, { description: 'Shipping rules.' })),
    shippingHeight: Type.Optional(ProductShippingDimensionSchema),
    shippingLabel: Type.Optional(
      Type.String({
        description:
          'The shipping label of the product, used to group product in account-level shipping rules.',
      }),
    ),
    shippingLength: Type.Optional(ProductShippingDimensionSchema),
    shippingWeight: Type.Optional(ProductShippingWeightSchema),
    shippingWidth: Type.Optional(ProductShippingDimensionSchema),
    shoppingAdsExcludedCountries: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of country codes (ISO 3166-1 alpha-2) to exclude the offer from Shopping Ads destination. Countries from this list are removed from countries configured in MC feed settings.',
      }),
    ),
    sizeSystem: Type.Optional(
      Type.String({
        description: 'System in which the size is specified. Recommended for apparel items.',
      }),
    ),
    sizeType: Type.Optional(
      Type.String({ description: 'The cut of the item. Recommended for apparel items.' }),
    ),
    sizes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Size of the item. Only one value is allowed. For variants with different sizes, insert a separate product for each size with the same `itemGroupId` value (see size definition).',
      }),
    ),
    source: Type.Optional(
      Type.String({
        description:
          'The source of the offer, that is, how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
      }),
    ),
    subscriptionCost: Type.Optional(ProductSubscriptionCostSchema),
    targetCountry: Type.Optional(
      Type.String({
        description: "Required. The CLDR territory code for the item's country of sale.",
      }),
    ),
    taxCategory: Type.Optional(
      Type.String({
        description:
          'The tax category of the product, used to configure detailed tax nexus in account-level tax settings.',
      }),
    ),
    taxes: Type.Optional(Type.Array(ProductTaxSchema, { description: 'Tax information.' })),
    title: Type.Optional(Type.String({ description: 'Title of the item.' })),
    transitTimeLabel: Type.Optional(
      Type.String({
        description:
          'The transit time label of the product, used to group product in account-level transit time tables.',
      }),
    ),
    unitPricingBaseMeasure: Type.Optional(ProductUnitPricingBaseMeasureSchema),
    unitPricingMeasure: Type.Optional(ProductUnitPricingMeasureSchema),
  },
  {
    ref: 'Product',
    description:
      ' Required product attributes are primarily defined by the product data specification. See the Product Data Specification Help Center article for information. Product data. After inserting, updating, or deleting a product, it may take several minutes before changes take effect.',
  },
)

export type Product = Static<typeof ProductSchema>

export const ProductClusterSchema = Type.Object(
  {
    brand: Type.Optional(Type.String({ description: 'Brand of the product cluster.' })),
    brandInventoryStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('INVENTORY_STATUS_UNSPECIFIED'),
          Type.Literal('IN_STOCK'),
          Type.Literal('OUT_OF_STOCK'),
          Type.Literal('NOT_IN_INVENTORY'),
        ],
        {
          description:
            "Tells if there is at least one product of the brand currently `IN_STOCK` in your product feed across multiple countries, all products are `OUT_OF_STOCK` in your product feed, or `NOT_IN_INVENTORY`. The field doesn't take the Best Sellers report country filter into account.",
        },
      ),
    ),
    categoryL1: Type.Optional(
      Type.String({
        description:
          "Product category (1st level) of the product cluster, represented in Google's product taxonomy.",
      }),
    ),
    categoryL2: Type.Optional(
      Type.String({
        description:
          "Product category (2nd level) of the product cluster, represented in Google's product taxonomy.",
      }),
    ),
    categoryL3: Type.Optional(
      Type.String({
        description:
          "Product category (3rd level) of the product cluster, represented in Google's product taxonomy.",
      }),
    ),
    categoryL4: Type.Optional(
      Type.String({
        description:
          "Product category (4th level) of the product cluster, represented in Google's product taxonomy.",
      }),
    ),
    categoryL5: Type.Optional(
      Type.String({
        description:
          "Product category (5th level) of the product cluster, represented in Google's product taxonomy.",
      }),
    ),
    inventoryStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('INVENTORY_STATUS_UNSPECIFIED'),
          Type.Literal('IN_STOCK'),
          Type.Literal('OUT_OF_STOCK'),
          Type.Literal('NOT_IN_INVENTORY'),
        ],
        {
          description:
            "Tells whether the product cluster is `IN_STOCK` in your product feed across multiple countries, `OUT_OF_STOCK` in your product feed, or `NOT_IN_INVENTORY` at all. The field doesn't take the Best Sellers report country filter into account.",
        },
      ),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the product cluster.' })),
    variantGtins: Type.Optional(
      Type.Array(Type.String(), {
        description: 'GTINs of example variants of the product cluster.',
      }),
    ),
  },
  {
    ref: 'ProductCluster',
    description:
      "Product cluster fields. A product cluster is a grouping for different offers that represent the same product. Values are only set for fields requested explicitly in the request's search query.",
  },
)

export type ProductCluster = Static<typeof ProductClusterSchema>

export const ProductDeliveryTimeAreaDeliveryTimeDeliveryTimeSchema = Type.Object(
  {
    maxHandlingTimeDays: Type.Optional(
      Type.Integer({
        description:
          'Required. The maximum number of business days (inclusive) between when an order is placed and when the product ships. If a product ships in the same day, set this value to 0.',
      }),
    ),
    maxTransitTimeDays: Type.Optional(
      Type.Integer({
        description:
          'Required. The maximum number of business days (inclusive) between when the product ships and when the product is delivered.',
      }),
    ),
    minHandlingTimeDays: Type.Optional(
      Type.Integer({
        description:
          'Required. The minimum number of business days (inclusive) between when an order is placed and when the product ships. If a product ships in the same day, set this value to 0.',
      }),
    ),
    minTransitTimeDays: Type.Optional(
      Type.Integer({
        description:
          'Required. The minimum number of business days (inclusive) between when the product ships and when the product is delivered.',
      }),
    ),
  },
  {
    ref: 'ProductDeliveryTimeAreaDeliveryTimeDeliveryTime',
    description: 'A delivery time for this product.',
  },
)

export type ProductDeliveryTimeAreaDeliveryTimeDeliveryTime = Static<
  typeof ProductDeliveryTimeAreaDeliveryTimeDeliveryTimeSchema
>

export const ProductDeliveryTimeAreaDeliveryTimeSchema = Type.Object(
  {
    deliveryArea: Type.Optional(DeliveryAreaSchema),
    deliveryTime: Type.Optional(ProductDeliveryTimeAreaDeliveryTimeDeliveryTimeSchema),
  },
  {
    ref: 'ProductDeliveryTimeAreaDeliveryTime',
    description: 'A pairing of `DeliveryArea` associated with a `DeliveryTime` for this product.',
  },
)

export type ProductDeliveryTimeAreaDeliveryTime = Static<
  typeof ProductDeliveryTimeAreaDeliveryTimeSchema
>

export const ProductIdSchema = Type.Object(
  {
    productId: Type.Optional(
      Type.String({
        description:
          'The Content API ID of the product, in the form `channel:contentLanguage:targetCountry:offerId`.',
      }),
    ),
  },
  { ref: 'ProductId', description: 'The Content API ID of the product.' },
)

export type ProductId = Static<typeof ProductIdSchema>

export const ProductDeliveryTimeSchema = Type.Object(
  {
    areaDeliveryTimes: Type.Optional(
      Type.Array(ProductDeliveryTimeAreaDeliveryTimeSchema, {
        description:
          'Required. A set of associations between `DeliveryArea` and `DeliveryTime` entries. The total number of `areaDeliveryTimes` can be at most 100.',
      }),
    ),
    productId: Type.Optional(ProductIdSchema),
  },
  {
    ref: 'ProductDeliveryTime',
    description:
      'The estimated days to deliver a product after an order is placed. Only authorized shipping signals partners working with a merchant can use this resource. Merchants should use the [`products`](https://developers.google.com/shopping-content/reference/rest/v2.1/products#productshipping) resource instead.',
  },
)

export type ProductDeliveryTime = Static<typeof ProductDeliveryTimeSchema>

export const ProductStatusDestinationStatusSchema = Type.Object(
  {
    approvedCountries: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of country codes (ISO 3166-1 alpha-2) where the offer is approved.',
      }),
    ),
    destination: Type.Optional(Type.String({ description: 'The name of the destination' })),
    disapprovedCountries: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of country codes (ISO 3166-1 alpha-2) where the offer is disapproved.',
      }),
    ),
    pendingCountries: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of country codes (ISO 3166-1 alpha-2) where the offer is pending approval.',
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'Destination approval status in `targetCountry` of the offer.' }),
    ),
  },
  { ref: 'ProductStatusDestinationStatus' },
)

export type ProductStatusDestinationStatus = Static<typeof ProductStatusDestinationStatusSchema>

export const ProductStatusItemLevelIssueSchema = Type.Object(
  {
    applicableCountries: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of country codes (ISO 3166-1 alpha-2) where issue applies to the offer.',
      }),
    ),
    attributeName: Type.Optional(
      Type.String({
        description: "The attribute's name, if the issue is caused by a single attribute.",
      }),
    ),
    code: Type.Optional(Type.String({ description: 'The error code of the issue.' })),
    description: Type.Optional(
      Type.String({ description: 'A short issue description in English.' }),
    ),
    destination: Type.Optional(
      Type.String({ description: 'The destination the issue applies to.' }),
    ),
    detail: Type.Optional(Type.String({ description: 'A detailed issue description in English.' })),
    documentation: Type.Optional(
      Type.String({ description: 'The URL of a web page to help with resolving this issue.' }),
    ),
    resolution: Type.Optional(
      Type.String({ description: 'Whether the issue can be resolved by the merchant.' }),
    ),
    servability: Type.Optional(
      Type.String({ description: 'How this issue affects serving of the offer.' }),
    ),
  },
  { ref: 'ProductStatusItemLevelIssue' },
)

export type ProductStatusItemLevelIssue = Static<typeof ProductStatusItemLevelIssueSchema>

export const ProductStatusSchema = Type.Object(
  {
    creationDate: Type.Optional(
      Type.String({ description: 'Date on which the item has been created, in ISO 8601 format.' }),
    ),
    destinationStatuses: Type.Optional(
      Type.Array(ProductStatusDestinationStatusSchema, {
        description: 'The intended destinations for the product.',
      }),
    ),
    googleExpirationDate: Type.Optional(
      Type.String({
        description: 'Date on which the item expires in Google Shopping, in ISO 8601 format.',
      }),
    ),
    itemLevelIssues: Type.Optional(
      Type.Array(ProductStatusItemLevelIssueSchema, {
        description: 'A list of all issues associated with the product.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#productStatus`"',
      }),
    ),
    lastUpdateDate: Type.Optional(
      Type.String({
        description: 'Date on which the item has been last updated, in ISO 8601 format.',
      }),
    ),
    link: Type.Optional(Type.String({ description: 'The link to the product.' })),
    productId: Type.Optional(
      Type.String({ description: 'The ID of the product for which status is reported.' }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the product.' })),
  },
  {
    ref: 'ProductStatus',
    description:
      'The status of a product, that is, information about a product computed asynchronously.',
  },
)

export type ProductStatus = Static<typeof ProductStatusSchema>

export const ProductViewItemIssueItemIssueTypeSchema = Type.Object(
  {
    canonicalAttribute: Type.Optional(
      Type.String({ description: 'Canonical attribute name for attribute-specific issues.' }),
    ),
  },
  { ref: 'ProductViewItemIssueItemIssueType', description: 'Type of the item issue.' },
)

export type ProductViewItemIssueItemIssueType = Static<
  typeof ProductViewItemIssueItemIssueTypeSchema
>

export const ProductViewItemIssueIssueSeverityPerDestinationSchema = Type.Object(
  {
    demotedCountries: Type.Optional(
      Type.Array(Type.String(), { description: 'List of demoted countries in the destination.' }),
    ),
    destination: Type.Optional(Type.String({ description: 'Issue destination.' })),
    disapprovedCountries: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of disapproved countries in the destination.',
      }),
    ),
  },
  {
    ref: 'ProductViewItemIssueIssueSeverityPerDestination',
    description: 'Issue severity for all affected regions in a destination.',
  },
)

export type ProductViewItemIssueIssueSeverityPerDestination = Static<
  typeof ProductViewItemIssueIssueSeverityPerDestinationSchema
>

export const ProductViewItemIssueItemIssueSeveritySchema = Type.Object(
  {
    aggregatedSeverity: Type.Optional(
      Type.Union(
        [
          Type.Literal('AGGREGATED_ISSUE_SEVERITY_UNSPECIFIED'),
          Type.Literal('DISAPPROVED'),
          Type.Literal('DEMOTED'),
          Type.Literal('PENDING'),
        ],
        { description: 'Severity of an issue aggregated for destination.' },
      ),
    ),
    severityPerDestination: Type.Optional(
      Type.Array(ProductViewItemIssueIssueSeverityPerDestinationSchema, {
        description: 'Item issue severity for every destination.',
      }),
    ),
  },
  {
    ref: 'ProductViewItemIssueItemIssueSeverity',
    description: 'Severity of an issue per destination in a region, and aggregated severity.',
  },
)

export type ProductViewItemIssueItemIssueSeverity = Static<
  typeof ProductViewItemIssueItemIssueSeveritySchema
>

export const ProductViewItemIssueSchema = Type.Object(
  {
    issueType: Type.Optional(ProductViewItemIssueItemIssueTypeSchema),
    resolution: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('MERCHANT_ACTION'),
          Type.Literal('PENDING_PROCESSING'),
        ],
        { description: 'Item issue resolution.' },
      ),
    ),
    severity: Type.Optional(ProductViewItemIssueItemIssueSeveritySchema),
  },
  { ref: 'ProductViewItemIssue', description: 'Item issue associated with the product.' },
)

export type ProductViewItemIssue = Static<typeof ProductViewItemIssueSchema>

export const ProductViewSchema = Type.Object(
  {
    aggregatedDestinationStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('AGGREGATED_STATUS_UNSPECIFIED'),
          Type.Literal('NOT_ELIGIBLE_OR_DISAPPROVED'),
          Type.Literal('PENDING'),
          Type.Literal('ELIGIBLE_LIMITED'),
          Type.Literal('ELIGIBLE'),
        ],
        { description: 'Aggregated destination status.' },
      ),
    ),
    availability: Type.Optional(Type.String({ description: 'Availability of the product.' })),
    brand: Type.Optional(Type.String({ description: 'Brand of the product.' })),
    categoryL1: Type.Optional(
      Type.String({
        description:
          "First level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
      }),
    ),
    categoryL2: Type.Optional(
      Type.String({
        description:
          "Second level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
      }),
    ),
    categoryL3: Type.Optional(
      Type.String({
        description:
          "Third level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
      }),
    ),
    categoryL4: Type.Optional(
      Type.String({
        description:
          "Fourth level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
      }),
    ),
    categoryL5: Type.Optional(
      Type.String({
        description:
          "Fifth level of the product category in [Google's product taxonomy](https://support.google.com/merchants/answer/6324436).",
      }),
    ),
    channel: Type.Optional(
      Type.Union(
        [Type.Literal('CHANNEL_UNSPECIFIED'), Type.Literal('LOCAL'), Type.Literal('ONLINE')],
        { description: 'Channel of the product (online versus local).' },
      ),
    ),
    condition: Type.Optional(Type.String({ description: 'Condition of the product.' })),
    creationTime: Type.Optional(
      Type.String({
        description: 'The time the merchant created the product in timestamp seconds.',
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({
        description:
          'Product price currency code (for example, ISO 4217). Absent if product price is not available.',
      }),
    ),
    expirationDate: Type.Optional(DateSchema),
    gtin: Type.Optional(Type.Array(Type.String(), { description: 'GTIN of the product.' })),
    id: Type.Optional(
      Type.String({
        description:
          'The REST ID of the product, in the form of channel:contentLanguage:targetCountry:offerId. Content API methods that operate on products take this as their productId parameter. Should always be included in the SELECT clause.',
      }),
    ),
    itemGroupId: Type.Optional(
      Type.String({
        description: 'Item group ID provided by the merchant for grouping variants together.',
      }),
    ),
    itemIssues: Type.Optional(
      Type.Array(ProductViewItemIssueSchema, {
        description: 'List of item issues for the product.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({ description: 'Language code of the product in BCP 47 format.' }),
    ),
    offerId: Type.Optional(Type.String({ description: 'Merchant-provided id of the product.' })),
    priceMicros: Type.Optional(
      Type.String({
        description:
          'Product price specified as micros (1 millionth of a standard unit, 1 USD = 1000000 micros) in the product currency. Absent in case the information about the price of the product is not available.',
      }),
    ),
    productTypeL1: Type.Optional(
      Type.String({
        description:
          "First level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
      }),
    ),
    productTypeL2: Type.Optional(
      Type.String({
        description:
          "Second level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
      }),
    ),
    productTypeL3: Type.Optional(
      Type.String({
        description:
          "Third level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
      }),
    ),
    productTypeL4: Type.Optional(
      Type.String({
        description:
          "Fourth level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
      }),
    ),
    productTypeL5: Type.Optional(
      Type.String({
        description:
          "Fifth level of the product type in merchant's own [product taxonomy](https://support.google.com/merchants/answer/6324436).",
      }),
    ),
    shippingLabel: Type.Optional(
      Type.String({ description: 'The normalized shipping label specified in the feed' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the product.' })),
  },
  {
    ref: 'ProductView',
    description:
      "Product fields. Values are only set for fields requested explicitly in the request's search query.",
  },
)

export type ProductView = Static<typeof ProductViewSchema>

export const ProductsCustomBatchRequestEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'An entry ID, unique within the batch request.' }),
    ),
    feedId: Type.Optional(
      Type.String({
        description:
          'The Content API Supplemental Feed ID. If present then product insertion or deletion applies to a supplemental feed instead of primary Content API feed.',
      }),
    ),
    merchantId: Type.Optional(Type.String({ description: 'The ID of the managing account.' })),
    method: Type.Optional(
      Type.String({
        description:
          'The method of the batch entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" - "`update`" ',
      }),
    ),
    product: Type.Optional(ProductSchema),
    productId: Type.Optional(
      Type.String({
        description:
          'The ID of the product to get or mutate. Only defined if the method is `get`, `delete`, or `update`.',
      }),
    ),
    updateMask: Type.Optional(
      Type.String({
        description:
          'The comma-separated list of product attributes to be updated. Example: `"title,salePrice"`. Attributes specified in the update mask without a value specified in the body will be deleted from the product. *You must specify the update mask to delete attributes.* Only top-level product attributes can be updated. If not defined, product attributes with set values will be updated and other attributes will stay unchanged. Only defined if the method is `update`.',
      }),
    ),
  },
  {
    ref: 'ProductsCustomBatchRequestEntry',
    description: 'A batch entry encoding a single non-batch products request.',
  },
)

export type ProductsCustomBatchRequestEntry = Static<typeof ProductsCustomBatchRequestEntrySchema>

export const ProductsCustomBatchRequestSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(ProductsCustomBatchRequestEntrySchema, {
        description: 'The request entries to be processed in the batch.',
      }),
    ),
  },
  { ref: 'ProductsCustomBatchRequest' },
)

export type ProductsCustomBatchRequest = Static<typeof ProductsCustomBatchRequestSchema>

export const ProductsCustomBatchResponseEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'The ID of the request entry this entry responds to.' }),
    ),
    errors: Type.Optional(ErrorsSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#productsCustomBatchResponseEntry`"',
      }),
    ),
    product: Type.Optional(ProductSchema),
  },
  {
    ref: 'ProductsCustomBatchResponseEntry',
    description: 'A batch entry encoding a single non-batch products response.',
  },
)

export type ProductsCustomBatchResponseEntry = Static<typeof ProductsCustomBatchResponseEntrySchema>

export const ProductsCustomBatchResponseSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(ProductsCustomBatchResponseEntrySchema, {
        description: 'The result of the execution of the batch requests.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#productsCustomBatchResponse`".',
      }),
    ),
  },
  { ref: 'ProductsCustomBatchResponse' },
)

export type ProductsCustomBatchResponse = Static<typeof ProductsCustomBatchResponseSchema>

export const ProductsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#productsListResponse`".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The token for the retrieval of the next page of products.' }),
    ),
    resources: Type.Optional(Type.Array(ProductSchema)),
  },
  { ref: 'ProductsListResponse' },
)

export type ProductsListResponse = Static<typeof ProductsListResponseSchema>

export const ProductstatusesCustomBatchRequestEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'An entry ID, unique within the batch request.' }),
    ),
    destinations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'If set, only issues for the specified destinations are returned, otherwise only issues for the Shopping destination.',
      }),
    ),
    includeAttributes: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: Setting this field has no effect and attributes are never included.',
      }),
    ),
    merchantId: Type.Optional(Type.String({ description: 'The ID of the managing account.' })),
    method: Type.Optional(
      Type.String({
        description: 'The method of the batch entry. Acceptable values are: - "`get`" ',
      }),
    ),
    productId: Type.Optional(
      Type.String({ description: 'The ID of the product whose status to get.' }),
    ),
  },
  {
    ref: 'ProductstatusesCustomBatchRequestEntry',
    description: 'A batch entry encoding a single non-batch productstatuses request.',
  },
)

export type ProductstatusesCustomBatchRequestEntry = Static<
  typeof ProductstatusesCustomBatchRequestEntrySchema
>

export const ProductstatusesCustomBatchRequestSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(ProductstatusesCustomBatchRequestEntrySchema, {
        description: 'The request entries to be processed in the batch.',
      }),
    ),
  },
  { ref: 'ProductstatusesCustomBatchRequest' },
)

export type ProductstatusesCustomBatchRequest = Static<
  typeof ProductstatusesCustomBatchRequestSchema
>

export const ProductstatusesCustomBatchResponseEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'The ID of the request entry this entry responds to.' }),
    ),
    errors: Type.Optional(ErrorsSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#productstatusesCustomBatchResponseEntry`"',
      }),
    ),
    productStatus: Type.Optional(ProductStatusSchema),
  },
  {
    ref: 'ProductstatusesCustomBatchResponseEntry',
    description: 'A batch entry encoding a single non-batch productstatuses response.',
  },
)

export type ProductstatusesCustomBatchResponseEntry = Static<
  typeof ProductstatusesCustomBatchResponseEntrySchema
>

export const ProductstatusesCustomBatchResponseSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(ProductstatusesCustomBatchResponseEntrySchema, {
        description: 'The result of the execution of the batch requests.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#productstatusesCustomBatchResponse`".',
      }),
    ),
  },
  { ref: 'ProductstatusesCustomBatchResponse' },
)

export type ProductstatusesCustomBatchResponse = Static<
  typeof ProductstatusesCustomBatchResponseSchema
>

export const ProductstatusesListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#productstatusesListResponse`".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'The token for the retrieval of the next page of products statuses.',
      }),
    ),
    resources: Type.Optional(Type.Array(ProductStatusSchema)),
  },
  { ref: 'ProductstatusesListResponse' },
)

export type ProductstatusesListResponse = Static<typeof ProductstatusesListResponseSchema>

export const TimePeriodSchema = Type.Object(
  {
    endTime: Type.Optional(Type.String({ description: 'The ending timestamp.' })),
    startTime: Type.Optional(Type.String({ description: 'The starting timestamp.' })),
  },
  { ref: 'TimePeriod', description: 'A message that represents a time period.' },
)

export type TimePeriod = Static<typeof TimePeriodSchema>

export const PromotionPromotionStatusDestinationStatusSchema = Type.Object(
  {
    destination: Type.Optional(Type.String({ description: 'The name of the destination.' })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('IN_REVIEW'),
          Type.Literal('REJECTED'),
          Type.Literal('LIVE'),
          Type.Literal('STOPPED'),
          Type.Literal('EXPIRED'),
          Type.Literal('PENDING'),
        ],
        { description: 'The status for the specified destination.' },
      ),
    ),
  },
  {
    ref: 'PromotionPromotionStatusDestinationStatus',
    description: 'The destination status of the promotion.',
  },
)

export type PromotionPromotionStatusDestinationStatus = Static<
  typeof PromotionPromotionStatusDestinationStatusSchema
>

export const PromotionPromotionStatusPromotionIssueSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'Code of the issue.' })),
    detail: Type.Optional(Type.String({ description: 'Explanation of the issue.' })),
  },
  {
    ref: 'PromotionPromotionStatusPromotionIssue',
    description: 'The issue associated with the promotion.',
  },
)

export type PromotionPromotionStatusPromotionIssue = Static<
  typeof PromotionPromotionStatusPromotionIssueSchema
>

export const PromotionPromotionStatusSchema = Type.Object(
  {
    creationDate: Type.Optional(
      Type.String({
        description:
          'Date on which the promotion has been created in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
      }),
    ),
    destinationStatuses: Type.Optional(
      Type.Array(PromotionPromotionStatusDestinationStatusSchema, {
        description: 'The intended destinations for the promotion.',
      }),
    ),
    lastUpdateDate: Type.Optional(
      Type.String({
        description:
          'Date on which the promotion status has been last updated in [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format: Date, time, and offset, for example "2020-01-02T09:00:00+01:00" or "2020-01-02T09:00:00Z"',
      }),
    ),
    promotionIssue: Type.Optional(
      Type.Array(PromotionPromotionStatusPromotionIssueSchema, {
        description: 'A list of issues associated with the promotion.',
      }),
    ),
  },
  { ref: 'PromotionPromotionStatus', description: 'The status of the promotion.' },
)

export type PromotionPromotionStatus = Static<typeof PromotionPromotionStatusSchema>

export const PromotionSchema = Type.Object(
  {
    brand: Type.Optional(
      Type.Array(Type.String(), { description: 'Product filter by brand for the promotion.' }),
    ),
    brandExclusion: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Product filter by brand exclusion for the promotion.',
      }),
    ),
    contentLanguage: Type.Optional(
      Type.String({
        description:
          'Required. The content language used as part of the unique identifier. `en` content language is available for all target countries. `fr` content language is available for `CA` and `FR` target countries. `de` content language is available for `DE` target country. `nl` content language is available for `NL` target country. `it` content language is available for `IT` target country. `pt` content language is available for `BR` target country. `ja` content language is available for `JP` target country. `ko` content language is available for `KR` target country.',
      }),
    ),
    couponValueType: Type.Optional(
      Type.Union(
        [
          Type.Literal('COUPON_VALUE_TYPE_UNSPECIFIED'),
          Type.Literal('MONEY_OFF'),
          Type.Literal('PERCENT_OFF'),
          Type.Literal('BUY_M_GET_N_MONEY_OFF'),
          Type.Literal('BUY_M_GET_N_PERCENT_OFF'),
          Type.Literal('BUY_M_GET_MONEY_OFF'),
          Type.Literal('BUY_M_GET_PERCENT_OFF'),
          Type.Literal('FREE_GIFT'),
          Type.Literal('FREE_GIFT_WITH_VALUE'),
          Type.Literal('FREE_GIFT_WITH_ITEM_ID'),
          Type.Literal('FREE_SHIPPING_STANDARD'),
          Type.Literal('FREE_SHIPPING_OVERNIGHT'),
          Type.Literal('FREE_SHIPPING_TWO_DAY'),
        ],
        { description: 'Required. Coupon value type for the promotion.' },
      ),
    ),
    freeGiftDescription: Type.Optional(
      Type.String({ description: 'Free gift description for the promotion.' }),
    ),
    freeGiftItemId: Type.Optional(
      Type.String({ description: 'Free gift item ID for the promotion.' }),
    ),
    freeGiftValue: Type.Optional(PriceAmountSchema),
    genericRedemptionCode: Type.Optional(
      Type.String({
        description:
          'Generic redemption code for the promotion. To be used with the `offerType` field.',
      }),
    ),
    getThisQuantityDiscounted: Type.Optional(
      Type.Integer({ description: 'The number of items discounted in the promotion.' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Required. Output only. The REST promotion ID to uniquely identify the promotion. Content API methods that operate on promotions take this as their `promotionId` parameter. The REST ID for a promotion is of the form channel:contentLanguage:targetCountry:promotionId The `channel` field has a value of `"online"`, `"in_store"`, or `"online_in_store"`.',
        readOnly: true,
      }),
    ),
    itemGroupId: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Product filter by item group ID for the promotion.',
      }),
    ),
    itemGroupIdExclusion: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Product filter by item group ID exclusion for the promotion.',
      }),
    ),
    itemId: Type.Optional(
      Type.Array(Type.String(), { description: 'Product filter by item ID for the promotion.' }),
    ),
    itemIdExclusion: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Product filter by item ID exclusion for the promotion.',
      }),
    ),
    limitQuantity: Type.Optional(
      Type.Integer({ description: 'Maximum purchase quantity for the promotion.' }),
    ),
    limitValue: Type.Optional(PriceAmountSchema),
    longTitle: Type.Optional(
      Type.String({ description: 'Required. Long title for the promotion.' }),
    ),
    minimumPurchaseAmount: Type.Optional(PriceAmountSchema),
    minimumPurchaseQuantity: Type.Optional(
      Type.Integer({ description: 'Minimum purchase quantity for the promotion.' }),
    ),
    moneyBudget: Type.Optional(PriceAmountSchema),
    moneyOffAmount: Type.Optional(PriceAmountSchema),
    offerType: Type.Optional(
      Type.Union(
        [
          Type.Literal('OFFER_TYPE_UNSPECIFIED'),
          Type.Literal('NO_CODE'),
          Type.Literal('GENERIC_CODE'),
        ],
        { description: 'Required. Type of the promotion.' },
      ),
    ),
    orderLimit: Type.Optional(Type.Integer({ description: 'Order limit for the promotion.' })),
    percentOff: Type.Optional(
      Type.Integer({ description: 'The percentage discount offered in the promotion.' }),
    ),
    productApplicability: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRODUCT_APPLICABILITY_UNSPECIFIED'),
          Type.Literal('ALL_PRODUCTS'),
          Type.Literal('SPECIFIC_PRODUCTS'),
        ],
        {
          description:
            'Required. Applicability of the promotion to either all products or only specific products.',
        },
      ),
    ),
    productType: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Product filter by product type for the promotion.',
      }),
    ),
    productTypeExclusion: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Product filter by product type exclusion for the promotion.',
      }),
    ),
    promotionDestinationIds: Type.Optional(
      Type.Array(Type.String(), { description: 'Destination ID for the promotion.' }),
    ),
    promotionDisplayDates: Type.Optional(
      Type.String({
        description:
          'String representation of the promotion display dates. Deprecated. Use `promotion_display_time_period` instead.',
      }),
    ),
    promotionDisplayTimePeriod: Type.Optional(TimePeriodSchema),
    promotionEffectiveDates: Type.Optional(
      Type.String({
        description:
          'String representation of the promotion effective dates. Deprecated. Use `promotion_effective_time_period` instead.',
      }),
    ),
    promotionEffectiveTimePeriod: Type.Optional(TimePeriodSchema),
    promotionId: Type.Optional(
      Type.String({
        description: 'Required. The user provided promotion ID to uniquely identify the promotion.',
      }),
    ),
    promotionStatus: Type.Optional(PromotionPromotionStatusSchema),
    promotionUrl: Type.Optional(
      Type.String({
        description:
          "URL to the page on the merchant's site where the promotion shows. Local Inventory ads promotions throw an error if no promo url is included. URL is used to confirm that the promotion is valid and can be redeemed.",
      }),
    ),
    redemptionChannel: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('REDEMPTION_CHANNEL_UNSPECIFIED'),
          Type.Literal('IN_STORE'),
          Type.Literal('ONLINE'),
        ]),
        {
          description:
            'Required. Redemption channel for the promotion. At least one channel is required.',
        },
      ),
    ),
    shippingServiceNames: Type.Optional(
      Type.Array(Type.String(), { description: 'Shipping service names for the promotion.' }),
    ),
    storeApplicability: Type.Optional(
      Type.Union(
        [
          Type.Literal('STORE_APPLICABILITY_UNSPECIFIED'),
          Type.Literal('ALL_STORES'),
          Type.Literal('SPECIFIC_STORES'),
        ],
        {
          description:
            'Whether the promotion applies to all stores, or only specified stores. Local Inventory ads promotions throw an error if no store applicability is included. An INVALID_ARGUMENT error is thrown if store_applicability is set to ALL_STORES and store_code or score_code_exclusion is set to a value.',
        },
      ),
    ),
    storeCode: Type.Optional(
      Type.Array(Type.String(), { description: 'Store codes to include for the promotion.' }),
    ),
    storeCodeExclusion: Type.Optional(
      Type.Array(Type.String(), { description: 'Store codes to exclude for the promotion.' }),
    ),
    targetCountry: Type.Optional(
      Type.String({
        description:
          'Required. The target country used as part of the unique identifier. Can be `AU`, `CA`, `DE`, `FR`, `GB`, `IN`, `US`, `BR`, `ES`, `NL`, `JP`, `IT` or `KR`.',
      }),
    ),
  },
  {
    ref: 'Promotion',
    description:
      'Represents a promotion. See the following articles for more details. * [Promotions feed specification](https://support.google.com/merchants/answer/2906014) * [Local promotions feed specification](https://support.google.com/merchants/answer/10146130) * [Promotions on Buy on Google product data specification](https://support.google.com/merchants/answer/9173673)',
  },
)

export type Promotion = Static<typeof PromotionSchema>

export const PubsubNotificationSettingsSchema = Type.Object(
  {
    cloudTopicName: Type.Optional(
      Type.String({
        description: 'Cloud pub/sub topic to which notifications are sent (read-only).',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#pubsubNotificationSettings`"',
      }),
    ),
    registeredEvents: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of event types. Acceptable values are: - "`orderPendingShipment`" ',
      }),
    ),
  },
  {
    ref: 'PubsubNotificationSettings',
    description:
      'Settings for Pub/Sub notifications, all methods require that the caller is a direct user of the merchant center account.',
  },
)

export type PubsubNotificationSettings = Static<typeof PubsubNotificationSettingsSchema>

export const ValueSchema = Type.Object(
  {
    carrierRateName: Type.Optional(
      Type.String({
        description:
          'The name of a carrier rate referring to a carrier rate defined in the same rate group. Can only be set if all other fields are not set.',
      }),
    ),
    flatRate: Type.Optional(PriceSchema),
    noShipping: Type.Optional(
      Type.Boolean({
        description:
          "If true, then the product can't ship. Must be true when set, can only be set if all other fields are not set.",
      }),
    ),
    pricePercentage: Type.Optional(
      Type.String({
        description:
          'A percentage of the price represented as a number in decimal notation (for example, `"5.4"`). Can only be set if all other fields are not set.',
      }),
    ),
    subtableName: Type.Optional(
      Type.String({
        description:
          'The name of a subtable. Can only be set in table cells (not for single values), and only if all other fields are not set.',
      }),
    ),
  },
  {
    ref: 'Value',
    description:
      "The single value of a rate group or the value of a rate group table's cell. Exactly one of `noShipping`, `flatRate`, `pricePercentage`, `carrierRateName`, `subtableName` must be set.",
  },
)

export type Value = Static<typeof ValueSchema>

export const RowSchema = Type.Object(
  {
    cells: Type.Optional(
      Type.Array(ValueSchema, {
        description:
          'The list of cells that constitute the row. Must have the same length as `columnHeaders` for two-dimensional tables, a length of 1 for one-dimensional tables. Required.',
      }),
    ),
  },
  { ref: 'Row' },
)

export type Row = Static<typeof RowSchema>

export const TableSchema = Type.Object(
  {
    columnHeaders: Type.Optional(HeadersSchema),
    name: Type.Optional(
      Type.String({
        description: 'Name of the table. Required for subtables, ignored for the main table.',
      }),
    ),
    rowHeaders: Type.Optional(HeadersSchema),
    rows: Type.Optional(
      Type.Array(RowSchema, {
        description:
          'The list of rows that constitute the table. Must have the same length as `rowHeaders`. Required.',
      }),
    ),
  },
  { ref: 'Table' },
)

export type Table = Static<typeof TableSchema>

export const RateGroupSchema = Type.Object(
  {
    applicableShippingLabels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of shipping labels defining the products to which this rate group applies to. This is a disjunction: only one of the labels has to match for the rate group to apply. May only be empty for the last rate group of a service. Required.',
      }),
    ),
    carrierRates: Type.Optional(
      Type.Array(CarrierRateSchema, {
        description:
          'A list of carrier rates that can be referred to by `mainTable` or `singleValue`.',
      }),
    ),
    mainTable: Type.Optional(TableSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the rate group. Optional. If set has to be unique within shipping service.',
      }),
    ),
    singleValue: Type.Optional(ValueSchema),
    subtables: Type.Optional(
      Type.Array(TableSchema, {
        description:
          'A list of subtables referred to by `mainTable`. Can only be set if `mainTable` is set.',
      }),
    ),
  },
  { ref: 'RateGroup' },
)

export type RateGroup = Static<typeof RateGroupSchema>

export const RegionalInventorySchema = Type.Object(
  {
    availability: Type.Optional(Type.String({ description: 'The availability of the product.' })),
    customAttributes: Type.Optional(
      Type.Array(CustomAttributeSchema, {
        description:
          'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#regionalInventory`".',
      }),
    ),
    price: Type.Optional(PriceSchema),
    regionId: Type.Optional(
      Type.String({ description: 'The ID uniquely identifying each region.' }),
    ),
    salePrice: Type.Optional(PriceSchema),
    salePriceEffectiveDate: Type.Optional(
      Type.String({
        description:
          "A date range represented by a pair of ISO 8601 dates separated by a space, comma, or slash. Both dates might be specified as 'null' if undecided.",
      }),
    ),
  },
  {
    ref: 'RegionalInventory',
    description:
      'Regional inventory resource. contains the regional name and all attributes which are overridden for the specified region.',
  },
)

export type RegionalInventory = Static<typeof RegionalInventorySchema>

export const RegionalinventoryCustomBatchRequestEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'An entry ID, unique within the batch request.' }),
    ),
    merchantId: Type.Optional(Type.String({ description: 'The ID of the managing account.' })),
    method: Type.Optional(
      Type.String({
        description: 'Method of the batch request entry. Acceptable values are: - "`insert`" ',
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description: 'The ID of the product for which to update price and availability.',
      }),
    ),
    regionalInventory: Type.Optional(RegionalInventorySchema),
  },
  {
    ref: 'RegionalinventoryCustomBatchRequestEntry',
    description: 'A batch entry encoding a single non-batch regional inventory request.',
  },
)

export type RegionalinventoryCustomBatchRequestEntry = Static<
  typeof RegionalinventoryCustomBatchRequestEntrySchema
>

export const RegionalinventoryCustomBatchRequestSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(RegionalinventoryCustomBatchRequestEntrySchema, {
        description: 'The request entries to be processed in the batch.',
      }),
    ),
  },
  { ref: 'RegionalinventoryCustomBatchRequest' },
)

export type RegionalinventoryCustomBatchRequest = Static<
  typeof RegionalinventoryCustomBatchRequestSchema
>

export const RegionalinventoryCustomBatchResponseEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'The ID of the request entry this entry responds to.' }),
    ),
    errors: Type.Optional(ErrorsSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#regionalinventoryCustomBatchResponseEntry`".',
      }),
    ),
    regionalInventory: Type.Optional(RegionalInventorySchema),
  },
  {
    ref: 'RegionalinventoryCustomBatchResponseEntry',
    description: 'A batch entry encoding a single non-batch regional inventory response.',
  },
)

export type RegionalinventoryCustomBatchResponseEntry = Static<
  typeof RegionalinventoryCustomBatchResponseEntrySchema
>

export const RegionalinventoryCustomBatchResponseSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(RegionalinventoryCustomBatchResponseEntrySchema, {
        description: 'The result of the execution of the batch requests.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#regionalinventoryCustomBatchResponse`".',
      }),
    ),
  },
  { ref: 'RegionalinventoryCustomBatchResponse' },
)

export type RegionalinventoryCustomBatchResponse = Static<
  typeof RegionalinventoryCustomBatchResponseSchema
>

export const ReportInteractionRequestSchema = Type.Object(
  {
    interactionType: Type.Optional(
      Type.Union(
        [Type.Literal('INTERACTION_TYPE_UNSPECIFIED'), Type.Literal('INTERACTION_CLICK')],
        {
          description:
            'Required. Type of the interaction that is reported, for example INTERACTION_CLICK.',
        },
      ),
    ),
    responseToken: Type.Optional(
      Type.String({
        description: 'Required. Token of the response when recommendation was returned.',
      }),
    ),
    subtype: Type.Optional(
      Type.String({
        description:
          'Optional. Subtype of the recommendations this interaction happened on. This field must be set only to the value that is returned by {@link `RecommendationsService.GenerateRecommendations`} call.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Required. Type of the recommendations on which this interaction happened. This field must be set only to the value that is returned by {@link `GenerateRecommendationsResponse`} call.',
      }),
    ),
  },
  {
    ref: 'ReportInteractionRequest',
    description: 'Request to report interactions on a recommendation.',
  },
)

export type ReportInteractionRequest = Static<typeof ReportInteractionRequestSchema>

export const SegmentsSchema = Type.Object(
  {
    brand: Type.Optional(Type.String({ description: 'Brand of the product.' })),
    categoryL1: Type.Optional(
      Type.String({
        description:
          "[Product category (1st level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
      }),
    ),
    categoryL2: Type.Optional(
      Type.String({
        description:
          "[Product category (2nd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
      }),
    ),
    categoryL3: Type.Optional(
      Type.String({
        description:
          "[Product category (3rd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
      }),
    ),
    categoryL4: Type.Optional(
      Type.String({
        description:
          "[Product category (4th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
      }),
    ),
    categoryL5: Type.Optional(
      Type.String({
        description:
          "[Product category (5th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in Google's product taxonomy.",
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({
        description:
          'Currency in which price metrics are represented, for example, if you select `ordered_item_sales_micros`, the returned value will be represented by this currency.',
      }),
    ),
    customLabel0: Type.Optional(
      Type.String({ description: 'Custom label 0 for custom grouping of products.' }),
    ),
    customLabel1: Type.Optional(
      Type.String({ description: 'Custom label 1 for custom grouping of products.' }),
    ),
    customLabel2: Type.Optional(
      Type.String({ description: 'Custom label 2 for custom grouping of products.' }),
    ),
    customLabel3: Type.Optional(
      Type.String({ description: 'Custom label 3 for custom grouping of products.' }),
    ),
    customLabel4: Type.Optional(
      Type.String({ description: 'Custom label 4 for custom grouping of products.' }),
    ),
    customerCountryCode: Type.Optional(
      Type.String({
        description:
          "Code of the country where the customer is located at the time of the event. Represented in the ISO 3166 format. If the customer country cannot be determined, a special 'ZZ' code is returned.",
      }),
    ),
    date: Type.Optional(DateSchema),
    offerId: Type.Optional(Type.String({ description: 'Merchant-provided id of the product.' })),
    productTypeL1: Type.Optional(
      Type.String({
        description:
          "[Product type (1st level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
      }),
    ),
    productTypeL2: Type.Optional(
      Type.String({
        description:
          "[Product type (2nd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
      }),
    ),
    productTypeL3: Type.Optional(
      Type.String({
        description:
          "[Product type (3rd level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
      }),
    ),
    productTypeL4: Type.Optional(
      Type.String({
        description:
          "[Product type (4th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
      }),
    ),
    productTypeL5: Type.Optional(
      Type.String({
        description:
          "[Product type (5th level)](https://developers.google.com/shopping-content/guides/reports/segmentation#category_and_product_type) in merchant's own product taxonomy.",
      }),
    ),
    program: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROGRAM_UNSPECIFIED'),
          Type.Literal('SHOPPING_ADS'),
          Type.Literal('FREE_PRODUCT_LISTING'),
          Type.Literal('FREE_LOCAL_PRODUCT_LISTING'),
          Type.Literal('BUY_ON_GOOGLE_LISTING'),
        ],
        { description: 'Program to which metrics apply, for example, Free Product Listing.' },
      ),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the product.' })),
    week: Type.Optional(DateSchema),
  },
  {
    ref: 'Segments',
    description:
      "Dimensions according to which metrics are segmented in the response. Values of product dimensions, such as `offer_id`, reflect the state of a product at the time of the corresponding event, for example, impression or order. Segment fields cannot be selected in queries without also selecting at least one metric field. Values are only set for dimensions requested explicitly in the request's search query.",
  },
)

export type Segments = Static<typeof SegmentsSchema>

export const ReportRowSchema = Type.Object(
  {
    bestSellers: Type.Optional(BestSellersSchema),
    brand: Type.Optional(BrandSchema),
    metrics: Type.Optional(MetricsSchema),
    priceCompetitiveness: Type.Optional(PriceCompetitivenessSchema),
    priceInsights: Type.Optional(PriceInsightsSchema),
    productCluster: Type.Optional(ProductClusterSchema),
    productView: Type.Optional(ProductViewSchema),
    segments: Type.Optional(SegmentsSchema),
  },
  { ref: 'ReportRow', description: 'Result row returned from the search query.' },
)

export type ReportRow = Static<typeof ReportRowSchema>

export const RequestPhoneVerificationRequestSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({
        description:
          'Language code [IETF BCP 47 syntax](https://tools.ietf.org/html/bcp47) (for example, en-US). Language code is used to provide localized `SMS` and `PHONE_CALL`. Default language used is en-US if not provided.',
      }),
    ),
    phoneNumber: Type.Optional(Type.String({ description: 'Phone number to be verified.' })),
    phoneRegionCode: Type.Optional(
      Type.String({
        description:
          'Required. Two letter country code for the phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes.',
      }),
    ),
    phoneVerificationMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('PHONE_VERIFICATION_METHOD_UNSPECIFIED'),
          Type.Literal('SMS'),
          Type.Literal('PHONE_CALL'),
        ],
        { description: 'Verification method to receive verification code.' },
      ),
    ),
  },
  {
    ref: 'RequestPhoneVerificationRequest',
    description: 'Request message for the RequestPhoneVerification method.',
  },
)

export type RequestPhoneVerificationRequest = Static<typeof RequestPhoneVerificationRequestSchema>

export const RequestPhoneVerificationResponseSchema = Type.Object(
  {
    verificationId: Type.Optional(
      Type.String({
        description: 'The verification ID to use in subsequent calls to `verifyphonenumber`.',
      }),
    ),
  },
  {
    ref: 'RequestPhoneVerificationResponse',
    description: 'Response message for the RequestPhoneVerification method.',
  },
)

export type RequestPhoneVerificationResponse = Static<typeof RequestPhoneVerificationResponseSchema>

export const RequestReviewBuyOnGoogleProgramRequestSchema = Type.Object(
  {},
  {
    ref: 'RequestReviewBuyOnGoogleProgramRequest',
    description: 'Request message for the RequestReviewProgram method.',
  },
)

export type RequestReviewBuyOnGoogleProgramRequest = Static<
  typeof RequestReviewBuyOnGoogleProgramRequestSchema
>

export const RequestReviewFreeListingsRequestSchema = Type.Object(
  {
    regionCode: Type.Optional(
      Type.String({
        description:
          'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
      }),
    ),
  },
  {
    ref: 'RequestReviewFreeListingsRequest',
    description: 'Request message for the RequestReviewFreeListings Program method.',
  },
)

export type RequestReviewFreeListingsRequest = Static<typeof RequestReviewFreeListingsRequestSchema>

export const RequestReviewShoppingAdsRequestSchema = Type.Object(
  {
    regionCode: Type.Optional(
      Type.String({
        description:
          'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
      }),
    ),
  },
  {
    ref: 'RequestReviewShoppingAdsRequest',
    description: 'Request message for the RequestReviewShoppingAds program method.',
  },
)

export type RequestReviewShoppingAdsRequest = Static<typeof RequestReviewShoppingAdsRequestSchema>

export const ReturnAddressAddressSchema = Type.Object(
  {
    country: Type.Optional(Type.String({ description: 'CLDR country code (for example, "US").' })),
    locality: Type.Optional(
      Type.String({
        description:
          'City, town or commune. May also include dependent localities or sublocalities (for example, neighborhoods or suburbs).',
      }),
    ),
    postalCode: Type.Optional(
      Type.String({ description: 'Postal code or ZIP (for example, "94043").' }),
    ),
    recipientName: Type.Optional(
      Type.String({ description: 'Name of the recipient to address returns to.' }),
    ),
    region: Type.Optional(
      Type.String({
        description:
          'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
      }),
    ),
    streetAddress: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Street-level part of the address. May be up to two lines, each line specified as an array element.',
      }),
    ),
  },
  { ref: 'ReturnAddressAddress' },
)

export type ReturnAddressAddress = Static<typeof ReturnAddressAddressSchema>

export const ReturnAddressSchema = Type.Object(
  {
    address: Type.Optional(ReturnAddressAddressSchema),
    country: Type.Optional(
      Type.String({
        description: 'Required. The country of sale where the return address is applicable.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#returnAddress`"',
      }),
    ),
    label: Type.Optional(
      Type.String({
        description:
          'Required. The user-defined label of the return address. For the default address, use the label "default".',
      }),
    ),
    phoneNumber: Type.Optional(
      Type.String({
        description: "Required. The merchant's contact phone number regarding the return.",
      }),
    ),
    returnAddressId: Type.Optional(
      Type.String({ description: 'Return address ID generated by Google.' }),
    ),
  },
  { ref: 'ReturnAddress', description: 'Return address resource.' },
)

export type ReturnAddress = Static<typeof ReturnAddressSchema>

export const ReturnPolicyPolicySchema = Type.Object(
  {
    lastReturnDate: Type.Optional(
      Type.String({
        description:
          'Required. Last day for returning the items. In ISO 8601 format. When specifying the return window like this, set the policy type to "lastReturnDate". Use this for seasonal overrides only.',
      }),
    ),
    numberOfDays: Type.Optional(
      Type.String({
        description:
          'The number of days items can be returned after delivery, where one day is defined to be 24 hours after the delivery timestamp. When specifying the return window like this, set the policy type to "numberOfDaysAfterDelivery". Acceptable values are 30, 45, 60, 90, 100, 180, 270 and 365 for the default policy. Additional policies further allow 14, 15, 21 and 28 days, but note that for most items a minimum of 30 days is required for returns. Exceptions may be made for electronics. A policy of less than 30 days can only be applied to those items.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Policy type. Use "lastReturnDate" for seasonal overrides only. Note that for most items a minimum of 30 days is required for returns. Exceptions may be made for electronics or non-returnable items such as food, perishables, and living things. A policy of less than 30 days can only be applied to those items. Acceptable values are: - "`lastReturnDate`" - "`lifetimeReturns`" - "`noReturns`" - "`numberOfDaysAfterDelivery`" ',
      }),
    ),
  },
  { ref: 'ReturnPolicyPolicy' },
)

export type ReturnPolicyPolicy = Static<typeof ReturnPolicyPolicySchema>

export const ReturnPolicySeasonalOverrideSchema = Type.Object(
  {
    endDate: Type.Optional(
      Type.String({
        description: 'Required. Last day on which the override applies. In ISO 8601 format.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Required. The name of the seasonal override as shown in Merchant Center.',
      }),
    ),
    policy: Type.Optional(ReturnPolicyPolicySchema),
    startDate: Type.Optional(
      Type.String({
        description: 'Required. First day on which the override applies. In ISO 8601 format.',
      }),
    ),
  },
  { ref: 'ReturnPolicySeasonalOverride' },
)

export type ReturnPolicySeasonalOverride = Static<typeof ReturnPolicySeasonalOverrideSchema>

export const ReturnPolicySchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({
        description: 'Required. The country of sale where the return policy is applicable.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#returnPolicy`"',
      }),
    ),
    label: Type.Optional(
      Type.String({
        description:
          'Required. The user-defined label of the return policy. For the default policy, use the label "default".',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Required. The name of the policy as shown in Merchant Center.' }),
    ),
    nonFreeReturnReasons: Type.Optional(
      Type.Array(Type.String(), { description: 'Return reasons that will incur return fees.' }),
    ),
    policy: Type.Optional(ReturnPolicyPolicySchema),
    returnPolicyId: Type.Optional(
      Type.String({ description: 'Return policy ID generated by Google.' }),
    ),
    returnShippingFee: Type.Optional(PriceSchema),
    seasonalOverrides: Type.Optional(
      Type.Array(ReturnPolicySeasonalOverrideSchema, {
        description: 'An optional list of seasonal overrides.',
      }),
    ),
  },
  { ref: 'ReturnPolicy', description: 'Return policy resource.' },
)

export type ReturnPolicy = Static<typeof ReturnPolicySchema>

export const ReturnShippingLabelSchema = Type.Object(
  {
    carrier: Type.Optional(Type.String({ description: 'Name of the carrier.' })),
    labelUri: Type.Optional(
      Type.String({ description: 'The URL for the return shipping label in PDF format' }),
    ),
    trackingId: Type.Optional(
      Type.String({ description: 'The tracking id of this return label.' }),
    ),
  },
  {
    ref: 'ReturnShippingLabel',
    description: 'Return shipping label for a Buy on Google merchant-managed return.',
  },
)

export type ReturnShippingLabel = Static<typeof ReturnShippingLabelSchema>

export const ReturnaddressCustomBatchRequestEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'An entry ID, unique within the batch request.' }),
    ),
    merchantId: Type.Optional(Type.String({ description: 'The Merchant Center account ID.' })),
    method: Type.Optional(
      Type.String({
        description:
          'Method of the batch request entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" ',
      }),
    ),
    returnAddress: Type.Optional(ReturnAddressSchema),
    returnAddressId: Type.Optional(
      Type.String({
        description:
          'The return address ID. This should be set only if the method is `delete` or `get`.',
      }),
    ),
  },
  { ref: 'ReturnaddressCustomBatchRequestEntry' },
)

export type ReturnaddressCustomBatchRequestEntry = Static<
  typeof ReturnaddressCustomBatchRequestEntrySchema
>

export const ReturnaddressCustomBatchRequestSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(ReturnaddressCustomBatchRequestEntrySchema, {
        description: 'The request entries to be processed in the batch.',
      }),
    ),
  },
  { ref: 'ReturnaddressCustomBatchRequest' },
)

export type ReturnaddressCustomBatchRequest = Static<typeof ReturnaddressCustomBatchRequestSchema>

export const ReturnaddressCustomBatchResponseEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'The ID of the request entry to which this entry responds.' }),
    ),
    errors: Type.Optional(ErrorsSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#returnaddressCustomBatchResponseEntry`"',
      }),
    ),
    returnAddress: Type.Optional(ReturnAddressSchema),
  },
  { ref: 'ReturnaddressCustomBatchResponseEntry' },
)

export type ReturnaddressCustomBatchResponseEntry = Static<
  typeof ReturnaddressCustomBatchResponseEntrySchema
>

export const ReturnaddressCustomBatchResponseSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(ReturnaddressCustomBatchResponseEntrySchema, {
        description: 'The result of the execution of the batch requests.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#returnaddressCustomBatchResponse`".',
      }),
    ),
  },
  { ref: 'ReturnaddressCustomBatchResponse' },
)

export type ReturnaddressCustomBatchResponse = Static<typeof ReturnaddressCustomBatchResponseSchema>

export const ReturnaddressListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#returnaddressListResponse`".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The token for the retrieval of the next page of addresses.' }),
    ),
    resources: Type.Optional(Type.Array(ReturnAddressSchema)),
  },
  { ref: 'ReturnaddressListResponse' },
)

export type ReturnaddressListResponse = Static<typeof ReturnaddressListResponseSchema>

export const ReturnpolicyCustomBatchRequestEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'An entry ID, unique within the batch request.' }),
    ),
    merchantId: Type.Optional(Type.String({ description: 'The Merchant Center account ID.' })),
    method: Type.Optional(
      Type.String({
        description:
          'Method of the batch request entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" ',
      }),
    ),
    returnPolicy: Type.Optional(ReturnPolicySchema),
    returnPolicyId: Type.Optional(
      Type.String({
        description:
          'The return policy ID. This should be set only if the method is `delete` or `get`.',
      }),
    ),
  },
  { ref: 'ReturnpolicyCustomBatchRequestEntry' },
)

export type ReturnpolicyCustomBatchRequestEntry = Static<
  typeof ReturnpolicyCustomBatchRequestEntrySchema
>

export const ReturnpolicyCustomBatchRequestSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(ReturnpolicyCustomBatchRequestEntrySchema, {
        description: 'The request entries to be processed in the batch.',
      }),
    ),
  },
  { ref: 'ReturnpolicyCustomBatchRequest' },
)

export type ReturnpolicyCustomBatchRequest = Static<typeof ReturnpolicyCustomBatchRequestSchema>

export const ReturnpolicyCustomBatchResponseEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'The ID of the request entry to which this entry responds.' }),
    ),
    errors: Type.Optional(ErrorsSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#returnpolicyCustomBatchResponseEntry`"',
      }),
    ),
    returnPolicy: Type.Optional(ReturnPolicySchema),
  },
  { ref: 'ReturnpolicyCustomBatchResponseEntry' },
)

export type ReturnpolicyCustomBatchResponseEntry = Static<
  typeof ReturnpolicyCustomBatchResponseEntrySchema
>

export const ReturnpolicyCustomBatchResponseSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(ReturnpolicyCustomBatchResponseEntrySchema, {
        description: 'The result of the execution of the batch requests.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#returnpolicyCustomBatchResponse`".',
      }),
    ),
  },
  { ref: 'ReturnpolicyCustomBatchResponse' },
)

export type ReturnpolicyCustomBatchResponse = Static<typeof ReturnpolicyCustomBatchResponseSchema>

export const ReturnpolicyListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#returnpolicyListResponse`".',
      }),
    ),
    resources: Type.Optional(Type.Array(ReturnPolicySchema)),
  },
  { ref: 'ReturnpolicyListResponse' },
)

export type ReturnpolicyListResponse = Static<typeof ReturnpolicyListResponseSchema>

export const SearchRequestSchema = Type.Object(
  {
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Number of ReportRows to retrieve in a single page. Defaults to the maximum of 1000. Values above 1000 are coerced to 1000.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'Token of the page to retrieve. If not specified, the first page of results is returned. In order to request the next page of results, the value obtained from `next_page_token` in the previous response should be used.',
      }),
    ),
    query: Type.Optional(
      Type.String({
        description:
          'Required. Query that defines performance metrics to retrieve and dimensions according to which the metrics are to be segmented. For details on how to construct your query, see the [Query Language guide](https://developers.google.com/shopping-content/guides/reports/query-language/overview).',
      }),
    ),
  },
  { ref: 'SearchRequest', description: 'Request message for the ReportService.Search method.' },
)

export type SearchRequest = Static<typeof SearchRequestSchema>

export const SearchResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token which can be sent as `page_token` to retrieve the next page. If omitted, there are no subsequent pages.',
      }),
    ),
    results: Type.Optional(
      Type.Array(ReportRowSchema, { description: 'Rows that matched the search query.' }),
    ),
  },
  { ref: 'SearchResponse', description: 'Response message for the ReportService.Search method.' },
)

export type SearchResponse = Static<typeof SearchResponseSchema>

export const ServiceSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description: 'A boolean exposing the active status of the shipping service. Required.',
      }),
    ),
    currency: Type.Optional(
      Type.String({
        description:
          'The CLDR code of the currency to which this service applies. Must match that of the prices in rate groups.',
      }),
    ),
    deliveryCountry: Type.Optional(
      Type.String({
        description:
          'The CLDR territory code of the country to which the service applies. Required.',
      }),
    ),
    deliveryTime: Type.Optional(DeliveryTimeSchema),
    eligibility: Type.Optional(
      Type.String({
        description:
          'Eligibility for this service. Acceptable values are: - "`All scenarios`" - "`All scenarios except Shopping Actions`" - "`Shopping Actions`" ',
      }),
    ),
    minimumOrderValue: Type.Optional(PriceSchema),
    minimumOrderValueTable: Type.Optional(MinimumOrderValueTableSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Free-form name of the service. Must be unique within target account. Required.',
      }),
    ),
    pickupService: Type.Optional(PickupCarrierServiceSchema),
    rateGroups: Type.Optional(
      Type.Array(RateGroupSchema, {
        description:
          'Shipping rate group definitions. Only the last one is allowed to have an empty `applicableShippingLabels`, which means "everything else". The other `applicableShippingLabels` must not overlap.',
      }),
    ),
    shipmentType: Type.Optional(
      Type.String({
        description:
          'Type of locations this service ships orders to. Acceptable values are: - "`delivery`" - "`pickup`" ',
      }),
    ),
  },
  { ref: 'Service' },
)

export type Service = Static<typeof ServiceSchema>

export const SettlementReportSchema = Type.Object(
  {
    endDate: Type.Optional(
      Type.String({
        description:
          'The end date on which all transactions are included in the report, in ISO 8601 format.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#settlementReport`"',
      }),
    ),
    previousBalance: Type.Optional(PriceSchema),
    settlementId: Type.Optional(Type.String({ description: 'The ID of the settlement report.' })),
    startDate: Type.Optional(
      Type.String({
        description:
          'The start date on which all transactions are included in the report, in ISO 8601 format.',
      }),
    ),
    transferAmount: Type.Optional(PriceSchema),
    transferDate: Type.Optional(
      Type.String({
        description:
          'Date on which transfer for this payment was initiated by Google, in ISO 8601 format.',
      }),
    ),
    transferIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of bank identifiers used for the transfer. For example, Trace ID for Federal Automated Clearing House (ACH). This may also be known as the Wire ID.',
      }),
    ),
  },
  {
    ref: 'SettlementReport',
    description:
      ' Settlement reports detail order-level and item-level credits and debits between you and Google.',
  },
)

export type SettlementReport = Static<typeof SettlementReportSchema>

export const SettlementTransactionAmountCommissionSchema = Type.Object(
  {
    category: Type.Optional(
      Type.String({
        description:
          'The category of the commission. Acceptable values are: - "`animalsAndPetSupplies`" - "`dogCatFoodAndCatLitter`" - "`apparelAndAccessories`" - "`shoesHandbagsAndSunglasses`" - "`costumesAndAccessories`" - "`jewelry`" - "`watches`" - "`hobbiesArtsAndCrafts`" - "`homeAndGarden`" - "`entertainmentCollectibles`" - "`collectibleCoins`" - "`sportsCollectibles`" - "`sportingGoods`" - "`toysAndGames`" - "`musicalInstruments`" - "`giftCards`" - "`babyAndToddler`" - "`babyFoodWipesAndDiapers`" - "`businessAndIndustrial`" - "`camerasOpticsAndPhotography`" - "`consumerElectronics`" - "`electronicsAccessories`" - "`personalComputers`" - "`videoGameConsoles`" - "`foodAndGrocery`" - "`beverages`" - "`tobaccoProducts`" - "`furniture`" - "`hardware`" - "`buildingMaterials`" - "`tools`" - "`healthAndPersonalCare`" - "`beauty`" - "`householdSupplies`" - "`kitchenAndDining`" - "`majorAppliances`" - "`luggageAndBags`" - "`media`" - "`officeSupplies`" - "`softwareAndVideoGames`" - "`vehiclePartsAndAccessories`" - "`vehicleTiresAndWheels`" - "`vehicles`" - "`everythingElse`" ',
      }),
    ),
    rate: Type.Optional(Type.String({ description: 'Rate of the commission in percentage.' })),
  },
  { ref: 'SettlementTransactionAmountCommission' },
)

export type SettlementTransactionAmountCommission = Static<
  typeof SettlementTransactionAmountCommissionSchema
>

export const SettlementTransactionAmountSchema = Type.Object(
  {
    commission: Type.Optional(SettlementTransactionAmountCommissionSchema),
    description: Type.Optional(
      Type.String({
        description:
          'The description of the event. Acceptable values are: - "`taxWithhold`" - "`principal`" - "`principalAdjustment`" - "`shippingFee`" - "`merchantRemittedSalesTax`" - "`googleRemittedSalesTax`" - "`merchantCoupon`" - "`merchantCouponTax`" - "`merchantRemittedDisposalTax`" - "`googleRemittedDisposalTax`" - "`merchantRemittedRedemptionFee`" - "`googleRemittedRedemptionFee`" - "`eeeEcoFee`" - "`furnitureEcoFee`" - "`copyPrivateFee`" - "`eeeEcoFeeCommission`" - "`furnitureEcoFeeCommission`" - "`copyPrivateFeeCommission`" - "`principalRefund`" - "`principalRefundTax`" - "`itemCommission`" - "`adjustmentCommission`" - "`shippingFeeCommission`" - "`commissionRefund`" - "`damaged`" - "`damagedOrDefectiveItem`" - "`expiredItem`" - "`faultyItem`" - "`incorrectItemReceived`" - "`itemMissing`" - "`qualityNotExpected`" - "`receivedTooLate`" - "`storePackageMissing`" - "`transitPackageMissing`" - "`unsuccessfulDeliveryUndeliverable`" - "`wrongChargeInStore`" - "`wrongItem`" - "`returns`" - "`undeliverable`" - "`issueRelatedRefundAndReplacementAmountDescription`" - "`refundFromMerchant`" - "`returnLabelShippingFee`" - "`lumpSumCorrection`" - "`pspFee`" - "`principalRefundDoesNotFit`" - "`principalRefundOrderedWrongItem`" - "`principalRefundQualityNotExpected`" - "`principalRefundBetterPriceFound`" - "`principalRefundNoLongerNeeded`" - "`principalRefundChangedMind`" - "`principalRefundReceivedTooLate`" - "`principalRefundIncorrectItemReceived`" - "`principalRefundDamagedOrDefectiveItem`" - "`principalRefundDidNotMatchDescription`" - "`principalRefundExpiredItem`" ',
      }),
    ),
    transactionAmount: Type.Optional(PriceSchema),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the amount. Acceptable values are: - "`itemPrice`" - "`orderPrice`" - "`refund`" - "`earlyRefund`" - "`courtesyRefund`" - "`returnRefund`" - "`returnLabelShippingFeeAmount`" - "`lumpSumCorrectionAmount`" ',
      }),
    ),
  },
  { ref: 'SettlementTransactionAmount' },
)

export type SettlementTransactionAmount = Static<typeof SettlementTransactionAmountSchema>

export const SettlementTransactionIdentifiersSchema = Type.Object(
  {
    adjustmentId: Type.Optional(
      Type.String({ description: "The identifier of the adjustments, if it's available." }),
    ),
    merchantOrderId: Type.Optional(Type.String({ description: 'The merchant provided order ID.' })),
    orderItemId: Type.Optional(Type.String({ description: 'The identifier of the item.' })),
    settlementEntryId: Type.Optional(
      Type.String({ description: 'The unique ID of the settlement transaction entry.' }),
    ),
    shipmentIds: Type.Optional(
      Type.Array(Type.String(), { description: 'The shipment ids for the item.' }),
    ),
    transactionId: Type.Optional(Type.String({ description: 'The Google transaction ID.' })),
  },
  { ref: 'SettlementTransactionIdentifiers' },
)

export type SettlementTransactionIdentifiers = Static<typeof SettlementTransactionIdentifiersSchema>

export const SettlementTransactionTransactionSchema = Type.Object(
  {
    postDate: Type.Optional(
      Type.String({ description: 'The time on which the event occurred in ISO 8601 format.' }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the transaction that occurred. Acceptable values are: - "`order`" - "`reversal`" - "`orderRefund`" - "`reversalRefund`" - "`issueRelatedRefundAndReplacement`" - "`returnLabelShippingFeeTransaction`" - "`reversalIssueRelatedRefundAndReplacement`" - "`reversalReturnLabelShippingFeeTransaction`" - "`lumpSumCorrectionTransaction`" ',
      }),
    ),
  },
  { ref: 'SettlementTransactionTransaction' },
)

export type SettlementTransactionTransaction = Static<typeof SettlementTransactionTransactionSchema>

export const SettlementTransactionSchema = Type.Object(
  {
    amount: Type.Optional(SettlementTransactionAmountSchema),
    identifiers: Type.Optional(SettlementTransactionIdentifiersSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#settlementTransaction`"',
      }),
    ),
    transaction: Type.Optional(SettlementTransactionTransactionSchema),
  },
  {
    ref: 'SettlementTransaction',
    description: 'Settlement transactions give a detailed breakdown of the settlement report.',
  },
)

export type SettlementTransaction = Static<typeof SettlementTransactionSchema>

export const SettlementreportsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#settlementreportsListResponse`".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The token for the retrieval of the next page of returns.' }),
    ),
    resources: Type.Optional(Type.Array(SettlementReportSchema)),
  },
  { ref: 'SettlementreportsListResponse' },
)

export type SettlementreportsListResponse = Static<typeof SettlementreportsListResponseSchema>

export const SettlementtransactionsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#settlementtransactionsListResponse`".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The token for the retrieval of the next page of returns.' }),
    ),
    resources: Type.Optional(Type.Array(SettlementTransactionSchema)),
  },
  { ref: 'SettlementtransactionsListResponse' },
)

export type SettlementtransactionsListResponse = Static<
  typeof SettlementtransactionsListResponseSchema
>

export const WarehouseCutoffTimeSchema = Type.Object(
  {
    hour: Type.Optional(
      Type.Integer({
        description:
          'Required. Hour (24-hour clock) of the cutoff time until which an order has to be placed to be processed in the same day by the warehouse. Hour is based on the timezone of warehouse.',
      }),
    ),
    minute: Type.Optional(
      Type.Integer({
        description:
          'Required. Minute of the cutoff time until which an order has to be placed to be processed in the same day by the warehouse. Minute is based on the timezone of warehouse.',
      }),
    ),
  },
  { ref: 'WarehouseCutoffTime' },
)

export type WarehouseCutoffTime = Static<typeof WarehouseCutoffTimeSchema>

export const WarehouseSchema = Type.Object(
  {
    businessDayConfig: Type.Optional(BusinessDayConfigSchema),
    cutoffTime: Type.Optional(WarehouseCutoffTimeSchema),
    handlingDays: Type.Optional(
      Type.String({
        description:
          'Required. The number of days it takes for this warehouse to pack up and ship an item. This is on the warehouse level, but can be overridden on the offer level based on the attributes of an item.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Required. The name of the warehouse. Must be unique within account.',
      }),
    ),
    shippingAddress: Type.Optional(AddressSchema),
  },
  { ref: 'Warehouse', description: 'A fulfillment warehouse, which stores and handles inventory.' },
)

export type Warehouse = Static<typeof WarehouseSchema>

export const ShippingSettingsSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description:
          'The ID of the account to which these account shipping settings belong. Ignored upon update, always present in get request responses.',
      }),
    ),
    postalCodeGroups: Type.Optional(
      Type.Array(PostalCodeGroupSchema, {
        description:
          'A list of postal code groups that can be referred to in `services`. Optional.',
      }),
    ),
    services: Type.Optional(
      Type.Array(ServiceSchema, {
        description: "The target account's list of services. Optional.",
      }),
    ),
    warehouses: Type.Optional(
      Type.Array(WarehouseSchema, {
        description: 'Optional. A list of warehouses which can be referred to in `services`.',
      }),
    ),
  },
  {
    ref: 'ShippingSettings',
    description:
      "The merchant account's shipping settings. All methods except getsupportedcarriers and getsupportedholidays require the admin role.",
  },
)

export type ShippingSettings = Static<typeof ShippingSettingsSchema>

export const ShippingsettingsCustomBatchRequestEntrySchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description: 'The ID of the account for which to get/update account shipping settings.',
      }),
    ),
    batchId: Type.Optional(
      Type.Integer({ description: 'An entry ID, unique within the batch request.' }),
    ),
    merchantId: Type.Optional(Type.String({ description: 'The ID of the managing account.' })),
    method: Type.Optional(
      Type.String({
        description:
          'The method of the batch entry. Acceptable values are: - "`get`" - "`update`" ',
      }),
    ),
    shippingSettings: Type.Optional(ShippingSettingsSchema),
  },
  {
    ref: 'ShippingsettingsCustomBatchRequestEntry',
    description: 'A batch entry encoding a single non-batch shippingsettings request.',
  },
)

export type ShippingsettingsCustomBatchRequestEntry = Static<
  typeof ShippingsettingsCustomBatchRequestEntrySchema
>

export const ShippingsettingsCustomBatchRequestSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(ShippingsettingsCustomBatchRequestEntrySchema, {
        description: 'The request entries to be processed in the batch.',
      }),
    ),
  },
  { ref: 'ShippingsettingsCustomBatchRequest' },
)

export type ShippingsettingsCustomBatchRequest = Static<
  typeof ShippingsettingsCustomBatchRequestSchema
>

export const ShippingsettingsCustomBatchResponseEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'The ID of the request entry to which this entry responds.' }),
    ),
    errors: Type.Optional(ErrorsSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsCustomBatchResponseEntry`"',
      }),
    ),
    shippingSettings: Type.Optional(ShippingSettingsSchema),
  },
  {
    ref: 'ShippingsettingsCustomBatchResponseEntry',
    description: 'A batch entry encoding a single non-batch shipping settings response.',
  },
)

export type ShippingsettingsCustomBatchResponseEntry = Static<
  typeof ShippingsettingsCustomBatchResponseEntrySchema
>

export const ShippingsettingsCustomBatchResponseSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(ShippingsettingsCustomBatchResponseEntrySchema, {
        description: 'The result of the execution of the batch requests.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsCustomBatchResponse`".',
      }),
    ),
  },
  { ref: 'ShippingsettingsCustomBatchResponse' },
)

export type ShippingsettingsCustomBatchResponse = Static<
  typeof ShippingsettingsCustomBatchResponseSchema
>

export const ShippingsettingsGetSupportedCarriersResponseSchema = Type.Object(
  {
    carriers: Type.Optional(
      Type.Array(CarriersCarrierSchema, {
        description: 'A list of supported carriers. May be empty.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsGetSupportedCarriersResponse`".',
      }),
    ),
  },
  { ref: 'ShippingsettingsGetSupportedCarriersResponse' },
)

export type ShippingsettingsGetSupportedCarriersResponse = Static<
  typeof ShippingsettingsGetSupportedCarriersResponseSchema
>

export const ShippingsettingsGetSupportedHolidaysResponseSchema = Type.Object(
  {
    holidays: Type.Optional(
      Type.Array(HolidaysHolidaySchema, {
        description: 'A list of holidays applicable for delivery guarantees. May be empty.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsGetSupportedHolidaysResponse`".',
      }),
    ),
  },
  { ref: 'ShippingsettingsGetSupportedHolidaysResponse' },
)

export type ShippingsettingsGetSupportedHolidaysResponse = Static<
  typeof ShippingsettingsGetSupportedHolidaysResponseSchema
>

export const ShippingsettingsGetSupportedPickupServicesResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsGetSupportedPickupServicesResponse`".',
      }),
    ),
    pickupServices: Type.Optional(
      Type.Array(PickupServicesPickupServiceSchema, {
        description: 'A list of supported pickup services. May be empty.',
      }),
    ),
  },
  { ref: 'ShippingsettingsGetSupportedPickupServicesResponse' },
)

export type ShippingsettingsGetSupportedPickupServicesResponse = Static<
  typeof ShippingsettingsGetSupportedPickupServicesResponseSchema
>

export const ShippingsettingsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#shippingsettingsListResponse`".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'The token for the retrieval of the next page of shipping settings.',
      }),
    ),
    resources: Type.Optional(Type.Array(ShippingSettingsSchema)),
  },
  { ref: 'ShippingsettingsListResponse' },
)

export type ShippingsettingsListResponse = Static<typeof ShippingsettingsListResponseSchema>

export const ShoppingAdsProgramStatusReviewIneligibilityReasonDetailsSchema = Type.Object(
  {
    cooldownTime: Type.Optional(
      Type.String({
        description:
          'This timestamp represents end of cooldown period for review ineligbility reason `IN_COOLDOWN_PERIOD`.',
      }),
    ),
  },
  {
    ref: 'ShoppingAdsProgramStatusReviewIneligibilityReasonDetails',
    description: 'Additional details for review ineligibility reasons.',
  },
)

export type ShoppingAdsProgramStatusReviewIneligibilityReasonDetails = Static<
  typeof ShoppingAdsProgramStatusReviewIneligibilityReasonDetailsSchema
>

export const ShoppingAdsProgramStatusRegionStatusSchema = Type.Object(
  {
    disapprovalDate: Type.Optional(
      Type.String({
        description:
          'Date by which eligibilityStatus will go from `WARNING` to `DISAPPROVED`. Only visible when your eligibilityStatus is WARNING. In [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format: `YYYY-MM-DD`.',
      }),
    ),
    eligibilityStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('APPROVED'),
          Type.Literal('DISAPPROVED'),
          Type.Literal('WARNING'),
          Type.Literal('UNDER_REVIEW'),
          Type.Literal('PENDING_REVIEW'),
          Type.Literal('ONBOARDING'),
        ],
        { description: 'Eligibility status of the Shopping Ads program.' },
      ),
    ),
    onboardingIssues: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Issues that must be fixed to be eligible for review.',
      }),
    ),
    regionCodes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) codes for all the regions with the same `eligibilityStatus` and `reviewEligibility`.',
      }),
    ),
    reviewEligibilityStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('REVIEW_ELIGIBILITY_UNSPECIFIED'),
          Type.Literal('ELIGIBLE'),
          Type.Literal('INELIGIBLE'),
        ],
        {
          description:
            'If a program is eligible for review in a specific region. Only visible if `eligibilityStatus` is `DISAPPROVED`.',
        },
      ),
    ),
    reviewIneligibilityReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('REVIEW_INELIGIBILITY_REASON_UNSPECIFIED'),
          Type.Literal('ONBOARDING_ISSUES'),
          Type.Literal('NOT_ENOUGH_OFFERS'),
          Type.Literal('IN_COOLDOWN_PERIOD'),
          Type.Literal('ALREADY_UNDER_REVIEW'),
          Type.Literal('NO_REVIEW_REQUIRED'),
          Type.Literal('WILL_BE_REVIEWED_AUTOMATICALLY'),
          Type.Literal('IS_RETIRED'),
          Type.Literal('ALREADY_REVIEWED'),
        ],
        { description: 'Review ineligibility reason if account is not eligible for review.' },
      ),
    ),
    reviewIneligibilityReasonDescription: Type.Optional(
      Type.String({
        description:
          'Reason a program in a specific region isn’t eligible for review. Only visible if `reviewEligibilityStatus` is `INELIGIBLE`.',
      }),
    ),
    reviewIneligibilityReasonDetails: Type.Optional(
      ShoppingAdsProgramStatusReviewIneligibilityReasonDetailsSchema,
    ),
    reviewIssues: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Issues evaluated in the review process. Fix all issues before requesting a review.',
      }),
    ),
  },
  { ref: 'ShoppingAdsProgramStatusRegionStatus', description: 'Status of program and region.' },
)

export type ShoppingAdsProgramStatusRegionStatus = Static<
  typeof ShoppingAdsProgramStatusRegionStatusSchema
>

export const ShoppingAdsProgramStatusSchema = Type.Object(
  {
    globalState: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROGRAM_STATE_UNSPECIFIED'),
          Type.Literal('NOT_ENABLED'),
          Type.Literal('NO_OFFERS_UPLOADED'),
          Type.Literal('ENABLED'),
        ],
        {
          description:
            'State of the program. `ENABLED` if there are offers for at least one region.',
        },
      ),
    ),
    regionStatuses: Type.Optional(
      Type.Array(ShoppingAdsProgramStatusRegionStatusSchema, {
        description:
          'Status of the program in each region. Regions with the same status and review eligibility are grouped together in `regionCodes`.',
      }),
    ),
  },
  {
    ref: 'ShoppingAdsProgramStatus',
    description: 'Response message for GetShoppingAdsProgramStatus.',
  },
)

export type ShoppingAdsProgramStatus = Static<typeof ShoppingAdsProgramStatusSchema>

export const UndeleteConversionSourceRequestSchema = Type.Object(
  {},
  {
    ref: 'UndeleteConversionSourceRequest',
    description: 'Request message for the UndeleteConversionSource method.',
  },
)

export type UndeleteConversionSourceRequest = Static<typeof UndeleteConversionSourceRequestSchema>

export const VerifyPhoneNumberRequestSchema = Type.Object(
  {
    phoneVerificationMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('PHONE_VERIFICATION_METHOD_UNSPECIFIED'),
          Type.Literal('SMS'),
          Type.Literal('PHONE_CALL'),
        ],
        { description: 'Verification method used to receive verification code.' },
      ),
    ),
    verificationCode: Type.Optional(
      Type.String({
        description: 'The verification code that was sent to the phone number for validation.',
      }),
    ),
    verificationId: Type.Optional(
      Type.String({ description: 'The verification ID returned by `requestphoneverification`.' }),
    ),
  },
  {
    ref: 'VerifyPhoneNumberRequest',
    description: 'Request message for the VerifyPhoneNumber method.',
  },
)

export type VerifyPhoneNumberRequest = Static<typeof VerifyPhoneNumberRequestSchema>

export const VerifyPhoneNumberResponseSchema = Type.Object(
  {
    verifiedPhoneNumber: Type.Optional(
      Type.String({
        description:
          'Verified phone number if verification is successful. This phone number can only be replaced by another verified phone number.',
      }),
    ),
  },
  {
    ref: 'VerifyPhoneNumberResponse',
    description: 'Response message for the VerifyPhoneNumber method.',
  },
)

export type VerifyPhoneNumberResponse = Static<typeof VerifyPhoneNumberResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
