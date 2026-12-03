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

export const AccountAdwordsLinkSchema = Type.Object(
  {
    adwordsId: Type.Optional(Type.String({ description: 'Customer ID of the AdWords account.' })),
    status: Type.Optional(
      Type.String({
        description:
          'Status of the link between this Merchant Center account and the AdWords account. Upon retrieval, it represents the actual status of the link and can be either `active` if it was approved in Google AdWords or `pending` if it\'s pending approval. Upon insertion, it represents the *intended* status of the link. Re-uploading a link with status `active` when it\'s still pending or with status `pending` when it\'s already active will have no effect: the status will remain unchanged. Re-uploading a link with deprecated status `inactive` is equivalent to not submitting the link at all and will delete the link if it was active or cancel the link request if it was pending. Acceptable values are: - "`active`" - "`pending`" ',
      }),
    ),
  },
  { ref: 'AccountAdwordsLink' },
)

export type AccountAdwordsLink = Static<typeof AccountAdwordsLinkSchema>

export const AccountAddressSchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({
        description:
          'CLDR country code (e.g. "US"). This value cannot be set for a sub-account of an MCA. All MCA sub-accounts inherit the country of their parent MCA.',
      }),
    ),
    locality: Type.Optional(
      Type.String({
        description:
          'City, town or commune. May also include dependent localities or sublocalities (e.g. neighborhoods or suburbs).',
      }),
    ),
    postalCode: Type.Optional(Type.String({ description: 'Postal code or ZIP (e.g. "94043").' })),
    region: Type.Optional(
      Type.String({
        description:
          'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
      }),
    ),
    streetAddress: Type.Optional(Type.String({ description: 'Street-level part of the address.' })),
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
    phoneNumber: Type.Optional(Type.String({ description: 'The phone number of the business.' })),
  },
  { ref: 'AccountBusinessInformation' },
)

export type AccountBusinessInformation = Static<typeof AccountBusinessInformationSchema>

export const AccountGoogleMyBusinessLinkSchema = Type.Object(
  {
    gmbEmail: Type.Optional(
      Type.String({
        description:
          'The GMB email address of which a specific account within a GMB account. A sample account within a GMB account could be a business account with set of locations, managed under the GMB account.',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'Status of the link between this Merchant Center account and the GMB account. Acceptable values are: - "`active`" - "`pending`" ',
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
    adultContent: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the merchant sells adult content.' }),
    ),
    adwordsLinks: Type.Optional(
      Type.Array(AccountAdwordsLinkSchema, {
        description:
          'List of linked AdWords accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the AdWords interface or through the AdWords API. To delete an active link, or to cancel a link request, remove it from the list.',
      }),
    ),
    businessInformation: Type.Optional(AccountBusinessInformationSchema),
    googleMyBusinessLink: Type.Optional(AccountGoogleMyBusinessLinkSchema),
    id: Type.Optional(
      Type.String({ description: 'Required for update. Merchant Center account ID.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#account`"',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Required. Display name for the account.' })),
    reviewsUrl: Type.Optional(
      Type.String({
        description: '[DEPRECATED] This field is never returned and will be ignored if provided.',
      }),
    ),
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
          'List of linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
      }),
    ),
  },
  {
    ref: 'Account',
    description:
      'Account data. After the creation of a new account it may take a few minutes before it is fully operational. The methods delete, insert, and update require the admin role.',
  },
)

export type Account = Static<typeof AccountSchema>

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

export const AccountStatusExampleItemSchema = Type.Object(
  {
    itemId: Type.Optional(Type.String()),
    link: Type.Optional(Type.String()),
    submittedValue: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    valueOnLandingPage: Type.Optional(Type.String()),
  },
  { ref: 'AccountStatusExampleItem' },
)

export type AccountStatusExampleItem = Static<typeof AccountStatusExampleItemSchema>

export const AccountStatusDataQualityIssueSchema = Type.Object(
  {
    country: Type.Optional(Type.String()),
    destination: Type.Optional(Type.String()),
    detail: Type.Optional(Type.String()),
    displayedValue: Type.Optional(Type.String()),
    exampleItems: Type.Optional(Type.Array(AccountStatusExampleItemSchema)),
    id: Type.Optional(Type.String()),
    lastChecked: Type.Optional(Type.String()),
    location: Type.Optional(Type.String()),
    numItems: Type.Optional(Type.Integer()),
    severity: Type.Optional(
      Type.String({
        description: ' Acceptable values are: - "`critical`" - "`error`" - "`suggestion`" ',
      }),
    ),
    submittedValue: Type.Optional(Type.String()),
  },
  { ref: 'AccountStatusDataQualityIssue' },
)

export type AccountStatusDataQualityIssue = Static<typeof AccountStatusDataQualityIssueSchema>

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
    dataQualityIssues: Type.Optional(
      Type.Array(AccountStatusDataQualityIssueSchema, {
        description: 'DEPRECATED - never populated.',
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
      'The status of an account, i.e., information about its products, which is computed offline and not returned immediately at insertion time.',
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
    description: 'Tax calculation rule to apply in a state or province (USA only).',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#accountTax".',
      }),
    ),
    rules: Type.Optional(
      Type.Array(AccountTaxTaxRuleSchema, {
        description:
          'Tax rules. Updating the tax rules will enable US taxes (not reversible). Defining no rules is equivalent to not charging tax at all.',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#accountsAuthInfoResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#accountsClaimWebsiteResponse".',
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
          'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" ',
      }),
    ),
    linkedAccountId: Type.Optional(Type.String({ description: 'The ID of the linked account.' })),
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
    linkStatus: Type.Optional(
      Type.String({
        description:
          'Deprecated. This field is never set. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#accountsCustomBatchResponse".',
      }),
    ),
  },
  { ref: 'AccountsCustomBatchResponse' },
)

export type AccountsCustomBatchResponse = Static<typeof AccountsCustomBatchResponseSchema>

export const AccountsLinkRequestSchema = Type.Object(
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
          'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" ',
      }),
    ),
    linkedAccountId: Type.Optional(Type.String({ description: 'The ID of the linked account.' })),
  },
  { ref: 'AccountsLinkRequest' },
)

export type AccountsLinkRequest = Static<typeof AccountsLinkRequestSchema>

export const AccountsLinkResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "content#accountsLinkResponse".',
      }),
    ),
  },
  { ref: 'AccountsLinkResponse' },
)

export type AccountsLinkResponse = Static<typeof AccountsLinkResponseSchema>

export const AccountsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "content#accountsListResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#accountstatusesCustomBatchResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#accountstatusesListResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#accounttaxCustomBatchResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#accounttaxListResponse".',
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
          'Required. City, town or commune. May also include dependent localities or sublocalities (e.g. neighborhoods or suburbs).',
      }),
    ),
    country: Type.Optional(
      Type.String({
        description:
          'Required. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml)(e.g. "US").',
      }),
    ),
    postalCode: Type.Optional(
      Type.String({ description: 'Required. Postal code or ZIP (e.g. "94043"). Required.' }),
    ),
    streetAddress: Type.Optional(Type.String({ description: 'Street-level part of the address.' })),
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
  { pretax: Type.Optional(PriceSchema), tax: Type.Optional(PriceSchema) },
  { ref: 'Amount' },
)

export type Amount = Static<typeof AmountSchema>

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

export const CarrierRateSchema = Type.Object(
  {
    carrierName: Type.Optional(
      Type.String({
        description:
          'Carrier service, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved via the `getSupportedCarriers` method. Required.',
      }),
    ),
    carrierService: Type.Optional(
      Type.String({
        description:
          'Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved via the `getSupportedCarriers` method. Required.',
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
        description: 'The CLDR country code of the carrier (e.g., "US"). Always present.',
      }),
    ),
    eddServices: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of services supported for EDD (Estimated Delivery Date) calculation. This is the list of valid values for WarehouseBasedDeliveryTime.carrierService.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the carrier (e.g., `"UPS"`). Always present.' }),
    ),
    services: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of supported services (e.g., `"ground"`) for that carrier. Contains at least one service. This is the list of valid values for CarrierRate.carrierService.',
      }),
    ),
  },
  { ref: 'CarriersCarrier' },
)

export type CarriersCarrier = Static<typeof CarriersCarrierSchema>

export const CustomAttributeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the attribute. Underscores will be replaced by spaces upon insertion.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the attribute. Acceptable values are: - "`boolean`" - "`datetimerange`" - "`float`" - "`group`" - "`int`" - "`price`" - "`text`" - "`time`" - "`url`" ',
      }),
    ),
    unit: Type.Optional(
      Type.String({
        description:
          'Free-form unit of the attribute. Unit can only be used for values of type int, float, or price.',
      }),
    ),
    value: Type.Optional(Type.String({ description: 'The value of the attribute.' })),
  },
  { ref: 'CustomAttribute' },
)

export type CustomAttribute = Static<typeof CustomAttributeSchema>

export const CustomGroupSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(CustomAttributeSchema, { description: 'The sub-attributes.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the group. Underscores will be replaced by spaces upon insertion.',
      }),
    ),
  },
  { ref: 'CustomGroup' },
)

export type CustomGroup = Static<typeof CustomGroupSchema>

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
          'Timezone identifier for the cutoff time. A list of identifiers can be found in the AdWords API documentation. E.g. "Europe/Zurich". Required.',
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
        description: 'Time zone used for schedule. UTC by default. E.g., "America/Los_Angeles".',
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
          'The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
      }),
    ),
    excludedDestinations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of destinations to exclude for this target (corresponds to unchecked check boxes in Merchant Center).',
      }),
    ),
    includedDestinations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`. List of supported destinations (if available to the account): - DisplayAds - Shopping - ShoppingActions - SurfacesAcrossGoogle ',
      }),
    ),
    language: Type.Optional(
      Type.String({
        description:
          'The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targets[].country`.',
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
    contentLanguage: Type.Optional(
      Type.String({
        description:
          '[DEPRECATED] Please use targets[].language instead. The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targetCountry`.',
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
    intendedDestinations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '[DEPRECATED] Please use targets[].includedDestinations instead. The list of intended destinations (corresponds to checked check boxes in Merchant Center).',
      }),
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
    targetCountry: Type.Optional(
      Type.String({
        description:
          '[DEPRECATED] Please use targets[].country instead. The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
      }),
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
      Type.String({ description: 'The code of the error, e.g., "validation/invalid_value".' }),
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
      Type.String({ description: 'The error message, e.g., "Invalid price".' }),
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
      'The status of a datafeed, i.e., the result of the last retrieval of the datafeed computed asynchronously when the feed processing is finished.',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#datafeedsCustomBatchResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#datafeedsFetchNowResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#datafeedsListResponse".',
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
          'The country for which to get the datafeed status. If this parameter is provided then language must also be provided. Note that for multi-target datafeeds this parameter is required.',
      }),
    ),
    datafeedId: Type.Optional(Type.String({ description: 'The ID of the data feed to get.' })),
    language: Type.Optional(
      Type.String({
        description:
          'The language for which to get the datafeed status. If this parameter is provided then country must also be provided. Note that for multi-target datafeeds this parameter is required.',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#datafeedstatusesCustomBatchResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#datafeedstatusesListResponse".',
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

export const HolidayCutoffSchema = Type.Object(
  {
    deadlineDate: Type.Optional(
      Type.String({
        description:
          'Date of the order deadline, in ISO 8601 format. E.g. "2016-11-29" for 29th November 2016. Required.',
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
          'Timezone identifier for the deadline hour. A list of identifiers can be found in the AdWords API documentation. E.g. "Europe/Zurich". Required.',
      }),
    ),
    holidayId: Type.Optional(
      Type.String({ description: 'Unique identifier for the holiday. Required.' }),
    ),
    visibleFromDate: Type.Optional(
      Type.String({
        description:
          'Date on which the deadline will become visible to consumers in ISO 8601 format. E.g. "2016-10-31" for 31st October 2016. Required.',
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
          'Required. Carrier, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved via the `listSupportedCarriers` method.',
      }),
    ),
    carrierService: Type.Optional(
      Type.String({
        description:
          'Required. Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved via the `listSupportedCarriers` method. The name of the service must be in the eddSupportedServices list.',
      }),
    ),
    originAdministrativeArea: Type.Optional(
      Type.String({ description: "Shipping origin's state." }),
    ),
    originCity: Type.Optional(Type.String({ description: "Shipping origin's city." })),
    originCountry: Type.Optional(
      Type.String({
        description:
          "Shipping origin's country represented as a [CLDR territory code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml).",
      }),
    ),
    originPostalCode: Type.Optional(Type.String({ description: 'Shipping origin.' })),
    originStreetAddress: Type.Optional(
      Type.String({ description: "Shipping origin's street address" }),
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
          'Maximum number of business days that is spent in transit. 0 means same day delivery, 1 means next day delivery. Must be greater than or equal to `minTransitTimeInDays`.',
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
          'Minimum number of business days that is spent in transit. 0 means same day delivery, 1 means next day delivery. Either `{min,max}TransitTimeInDays` or `transitTimeTable` must be set, but not both.',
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

export const GmbAccountsGmbAccountSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ description: 'The email which identifies the GMB account.' }),
    ),
    listingCount: Type.Optional(
      Type.String({ description: 'Number of listings under this account.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the GMB account.' })),
    type: Type.Optional(
      Type.String({ description: 'The type of the GMB account (User or Business).' }),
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
        description: 'A list of GMB accounts which are available to the merchant.',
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
          'A non-empty list of location IDs. They must all be of the same location type (e.g., state).',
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
          'The CLDR territory code of the country in which the holiday is available. E.g. "US", "DE", "GB". A holiday cutoff can only be configured in a shipping settings service with matching delivery country. Always present.',
      }),
    ),
    date: Type.Optional(
      Type.String({
        description:
          'Date of the holiday, in ISO 8601 format. E.g. "2016-12-25" for Christmas 2016. Always present.',
      }),
    ),
    deliveryGuaranteeDate: Type.Optional(
      Type.String({
        description:
          'Date on which the order has to arrive at the customer\'s, in ISO 8601 format. E.g. "2016-12-24" for 24th December 2016. Always present.',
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

export const PromotionSchema = Type.Object(
  {
    promotionAmount: Type.Optional(AmountSchema),
    promotionId: Type.Optional(Type.String({ description: '[required] ID of the promotion.' })),
  },
  { ref: 'Promotion' },
)

export type Promotion = Static<typeof PromotionSchema>

export const InvoiceSummarySchema = Type.Object(
  {
    additionalChargeSummaries: Type.Optional(
      Type.Array(InvoiceSummaryAdditionalChargeSummarySchema, {
        description: 'Summary of the total amounts of the additional charges.',
      }),
    ),
    customerBalance: Type.Optional(AmountSchema),
    googleBalance: Type.Optional(AmountSchema),
    merchantBalance: Type.Optional(AmountSchema),
    productTotal: Type.Optional(AmountSchema),
    promotionSummaries: Type.Optional(Type.Array(PromotionSchema, { description: 'Deprecated.' })),
  },
  { ref: 'InvoiceSummary' },
)

export type InvoiceSummary = Static<typeof InvoiceSummarySchema>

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
      Type.String({ description: 'Required. CLDR country code (e.g. "US").' }),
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
      Type.String({ description: 'The GMB account. Required only for RequestGmbAccess.' }),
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
          'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsCustomBatchResponse".',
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
        description: 'A list of GMB accounts which are available to the merchant.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsGetAccessibleGmbAccountsResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsListPosDataProvidersResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsListResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsRequestGmbAccessResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsRequestInventoryVerificationResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsSetInventoryVerificationContactResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsSetPosDataProviderResponse".',
      }),
    ),
  },
  { ref: 'LiasettingsSetPosDataProviderResponse' },
)

export type LiasettingsSetPosDataProviderResponse = Static<
  typeof LiasettingsSetPosDataProviderResponseSchema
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
    channel: Type.Optional(
      Type.String({
        description:
          'The item\'s channel (online or local). Acceptable values are: - "`local`" - "`online`" ',
      }),
    ),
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
      Type.String({
        description: 'The CLDR territory // code of the target country of the product.',
      }),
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

export const MerchantOrderReturnItemSchema = Type.Object(
  {
    customerReturnReason: Type.Optional(CustomerReturnReasonSchema),
    itemId: Type.Optional(
      Type.String({
        description:
          'Product level item ID. If the returned items are of the same product, they will have the same ID.',
      }),
    ),
    merchantReturnReason: Type.Optional(RefundReasonSchema),
    product: Type.Optional(OrderLineItemProductSchema),
    returnShipmentIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'IDs of the return shipments that this return item belongs to.',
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
          'Type of the return method. Acceptable values are: - "`byMail`" - "`contactCustomerSupport`" - "`returnless`" ',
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
    email: Type.Optional(Type.String({ description: 'Deprecated.' })),
    explicitMarketingPreference: Type.Optional(
      Type.Boolean({ description: 'Deprecated. Please use marketingRightsInfo instead.' }),
    ),
    fullName: Type.Optional(Type.String({ description: 'Full name of the customer.' })),
    invoiceReceivingEmail: Type.Optional(
      Type.String({
        description:
          'Email address for the merchant to send value-added tax or invoice documentation of the order. Only the last document sent is made available to the customer. For more information, see About automated VAT invoicing for Buy on Google.',
      }),
    ),
    marketingRightsInfo: Type.Optional(OrderCustomerMarketingRightsInfoSchema),
  },
  { ref: 'OrderCustomer' },
)

export type OrderCustomer = Static<typeof OrderCustomerSchema>

export const OrderAddressSchema = Type.Object(
  {
    country: Type.Optional(Type.String({ description: 'CLDR country code (e.g. "US").' })),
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
          'City, town or commune. May also include dependent localities or sublocalities (e.g. neighborhoods or suburbs).',
      }),
    ),
    postalCode: Type.Optional(Type.String({ description: 'Postal Code or ZIP (e.g. "94043").' })),
    recipientName: Type.Optional(Type.String({ description: 'Name of the recipient.' })),
    region: Type.Optional(
      Type.String({
        description:
          'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
      }),
    ),
    streetAddress: Type.Optional(
      Type.Array(Type.String(), { description: 'Street-level part of the address.' }),
    ),
  },
  { ref: 'OrderAddress' },
)

export type OrderAddress = Static<typeof OrderAddressSchema>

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
          'The reason for the cancellation. Orders that are canceled with a noInventory reason will lead to the removal of the product from Buy on Google until you make an update to that product. This will not affect your Shopping ads. Acceptable values are: - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`customerCanceled`" - "`customerInitiatedCancel`" - "`customerSupportRequested`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceError`" - "`returnRefundAbuse`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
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

export const OrderPaymentMethodSchema = Type.Object(
  {
    billingAddress: Type.Optional(OrderAddressSchema),
    expirationMonth: Type.Optional(
      Type.Integer({ description: 'The card expiration month (January = 1, February = 2 etc.).' }),
    ),
    expirationYear: Type.Optional(
      Type.Integer({ description: 'The card expiration year (4-digit, e.g. 2015).' }),
    ),
    lastFourDigits: Type.Optional(
      Type.String({ description: 'The last four digits of the card number.' }),
    ),
    phoneNumber: Type.Optional(Type.String({ description: 'The billing phone number.' })),
    type: Type.Optional(
      Type.String({
        description:
          'The type of instrument. Acceptable values are: - "`AMEX`" - "`DISCOVER`" - "`JCB`" - "`MASTERCARD`" - "`UNIONPAY`" - "`VISA`" - "``" ',
      }),
    ),
  },
  { ref: 'OrderPaymentMethod' },
)

export type OrderPaymentMethod = Static<typeof OrderPaymentMethodSchema>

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
  },
  { ref: 'OrderPickupDetails' },
)

export type OrderPickupDetails = Static<typeof OrderPickupDetailsSchema>

export const OrderLegacyPromotionBenefitSchema = Type.Object(
  {
    discount: Type.Optional(PriceSchema),
    offerIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The OfferId(s) that were purchased in this order and map to this specific benefit of the promotion.',
      }),
    ),
    subType: Type.Optional(
      Type.String({
        description:
          'Further describes the benefit of the promotion. Note that we will expand on this enumeration as we support new promotion sub-types. Acceptable values are: - "`buyMGetMoneyOff`" - "`buyMGetNMoneyOff`" - "`buyMGetNPercentOff`" - "`buyMGetPercentOff`" - "`freeGift`" - "`freeGiftWithItemId`" - "`freeGiftWithValue`" - "`freeOvernightShipping`" - "`freeShipping`" - "`freeTwoDayShipping`" - "`moneyOff`" - "`percentageOff`" - "`rewardPoints`" - "`salePrice`" ',
      }),
    ),
    taxImpact: Type.Optional(PriceSchema),
    type: Type.Optional(
      Type.String({
        description:
          'Describes whether the promotion applies to products (e.g. 20% off) or to shipping (e.g. Free Shipping). Acceptable values are: - "`product`" - "`shipping`" ',
      }),
    ),
  },
  { ref: 'OrderLegacyPromotionBenefit' },
)

export type OrderLegacyPromotionBenefit = Static<typeof OrderLegacyPromotionBenefitSchema>

export const OrderLegacyPromotionSchema = Type.Object(
  {
    benefits: Type.Optional(Type.Array(OrderLegacyPromotionBenefitSchema)),
    effectiveDates: Type.Optional(
      Type.String({
        description:
          'The date and time frame when the promotion is active and ready for validation review. Note that the promotion live time may be delayed for a few hours due to the validation review. Start date and end date are separated by a forward slash (/). The start date is specified by the format (YYYY-MM-DD), followed by the letter ?T?, the time of the day when the sale starts (in Greenwich Mean Time, GMT), followed by an expression of the time zone for the sale. The end date is in the same format.',
      }),
    ),
    genericRedemptionCode: Type.Optional(
      Type.String({
        description:
          'Optional. The text code that corresponds to the promotion when applied on the retailer?s website.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The unique ID of the promotion.' })),
    longTitle: Type.Optional(Type.String({ description: 'The full title of the promotion.' })),
    productApplicability: Type.Optional(
      Type.String({
        description:
          'Whether the promotion is applicable to all products or only specific products. Acceptable values are: - "`allProducts`" - "`specificProducts`" ',
      }),
    ),
    redemptionChannel: Type.Optional(
      Type.String({
        description:
          'Indicates that the promotion is valid online. Acceptable values are: - "`online`" ',
      }),
    ),
  },
  { ref: 'OrderLegacyPromotion' },
)

export type OrderLegacyPromotion = Static<typeof OrderLegacyPromotionSchema>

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
          'The phone number of the carrier fulfilling the delivery. The phone number is formatted as the international notation in ITU-T Recommendation E.123 (e.g., "+41 44 668 1800").',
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
          'The carrier handling the shipment. For supported carriers, Google includes the carrier name and tracking URL in emails to customers. For select supported carriers, Google also automatically updates the shipment status based on the provided shipment ID. *Note:* You can also use unsupported carriers, but emails to customers will not include the carrier name or tracking URL, and there will be no automatic order status updates. Supported carriers for US are: - "`ups`" (United Parcel Service) *automatic status updates* - "`usps`" (United States Postal Service) *automatic status updates* - "`fedex`" (FedEx) *automatic status updates * - "`dhl`" (DHL eCommerce) *automatic status updates* (US only) - "`ontrac`" (OnTrac) *automatic status updates * - "`dhl express`" (DHL Express) - "`deliv`" (Deliv) - "`dynamex`" (TForce) - "`lasership`" (LaserShip) - "`mpx`" (Military Parcel Xpress) - "`uds`" (United Delivery Service) - "`efw`" (Estes Forwarding Worldwide) - "`jd logistics`" (JD Logistics) - "`yunexpress`" (YunExpress) - "`china post`" (China Post) - "`china ems`" (China Post Express Mail Service) - "`singapore post`" (Singapore Post) - "`pos malaysia`" (Pos Malaysia) - "`postnl`" (PostNL) - "`ptt`" (PTT Turkish Post) - "`eub`" (ePacket) - "`chukou1`" (Chukou1 Logistics) - "`bestex`" (Best Express) - "`canada post`" (Canada Post) - "`purolator`" (Purolator) - "`canpar`" (Canpar) - "`india post`" (India Post) - "`blue dart`" (Blue Dart) - "`delhivery`" (Delhivery) - "`dtdc`" (DTDC) - "`tpc india`" (TPC India) Supported carriers for FR are: - "`la poste`" (La Poste) *automatic status updates * - "`colissimo`" (Colissimo by La Poste) *automatic status updates* - "`ups`" (United Parcel Service) *automatic status updates * - "`chronopost`" (Chronopost by La Poste) - "`gls`" (General Logistics Systems France) - "`dpd`" (DPD Group by GeoPost) - "`bpost`" (Belgian Post Group) - "`colis prive`" (Colis Privé) - "`boxtal`" (Boxtal) - "`geodis`" (GEODIS) - "`tnt`" (TNT) - "`db schenker`" (DB Schenker) - "`aramex`" (Aramex) ',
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
    channelType: Type.Optional(
      Type.String({
        description:
          'Deprecated. Acceptable values are: - "`googleExpress`" - "`purchasesOnGoogle`" ',
      }),
    ),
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
    netAmount: Type.Optional(PriceSchema),
    paymentMethod: Type.Optional(OrderPaymentMethodSchema),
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
      Type.Array(OrderLegacyPromotionSchema, {
        description:
          'The details of the merchant provided promotions applied to the order. To determine which promotions apply to which products, check the `Promotions[].Benefits[].OfferIds` field against the `LineItems[].Product.OfferId` field for each promotion. If a promotion is applied to more than 1 `offerId`, divide the discount value by the number of affected offers to determine how much discount to apply to each `offerId`. Examples: 1. To calculate the line item level discount for a single specific item: For each promotion, subtract the `Promotions[].Benefits[].Discount.value` amount from the `LineItems[].Price.value`. 2. To calculate the line item level discount for multiple quantity of a specific item: For each promotion, divide the `Promotions[].Benefits[].Discount.value` by the quantity of products and substract it from `LineItems[].Product.Price.value` for each quantity item. Only 1 promotion can be applied to an offerId in a given order. To refund an item which had a promotion applied to it, make sure to refund the amount after first subtracting the promotion discount from the item price. More details about the program are here.',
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
    shippingOption: Type.Optional(
      Type.String({
        description:
          'Deprecated. Shipping details are provided with line items instead. Acceptable values are: - "`economy`" - "`expedited`" - "`oneDay`" - "`sameDay`" - "`standard`" - "`twoDay`" ',
      }),
    ),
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
    productAmount: Type.Optional(AmountSchema),
    productAmountWithRemittedTax: Type.Optional(ProductAmountSchema),
    transactionDate: Type.Optional(
      Type.String({ description: 'The date of the transaction, in ISO 8601 format.' }),
    ),
  },
  { ref: 'OrderReportTransaction' },
)

export type OrderReportTransaction = Static<typeof OrderReportTransactionSchema>

export const UnitInvoiceAdditionalChargeSchema = Type.Object(
  {
    additionalChargeAmount: Type.Optional(AmountSchema),
    additionalChargePromotions: Type.Optional(
      Type.Array(PromotionSchema, { description: 'Deprecated.' }),
    ),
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
        description: 'Additional charges for a unit, e.g. shipping costs.',
      }),
    ),
    promotions: Type.Optional(Type.Array(PromotionSchema, { description: 'Deprecated.' })),
    unitPricePretax: Type.Optional(PriceSchema),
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
          'Identifies what kind of resource this is. Value: the fixed string "content#orderinvoicesCreateChargeInvoiceResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#orderinvoicesCreateRefundInvoiceResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#orderreportsListDisbursementsResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#orderreportsListTransactionsResponse".',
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

export const OrderreturnsListResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "content#orderreturnsListResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#ordersAcknowledgeResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#ordersAdvanceTestOrderResponse".',
      }),
    ),
  },
  { ref: 'OrdersAdvanceTestOrderResponse' },
)

export type OrdersAdvanceTestOrderResponse = Static<typeof OrdersAdvanceTestOrderResponseSchema>

export const OrdersCancelLineItemRequestSchema = Type.Object(
  {
    amount: Type.Optional(PriceSchema),
    amountPretax: Type.Optional(PriceSchema),
    amountTax: Type.Optional(PriceSchema),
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
          'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#ordersCancelLineItemResponse".',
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
          'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#ordersCancelResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#ordersCancelTestOrderByCustomerResponse".',
      }),
    ),
  },
  { ref: 'OrdersCancelTestOrderByCustomerResponse' },
)

export type OrdersCancelTestOrderByCustomerResponse = Static<
  typeof OrdersCancelTestOrderByCustomerResponseSchema
>

export const TestOrderCustomerMarketingRightsInfoSchema = Type.Object(
  {
    explicitMarketingPreference: Type.Optional(
      Type.String({
        description:
          'Last know user use selection regards marketing preferences. In certain cases selection might not be known, so this field would be empty. Acceptable values are: - "`denied`" - "`granted`" ',
      }),
    ),
    lastUpdatedTimestamp: Type.Optional(
      Type.String({
        description:
          "Timestamp when last time marketing preference was updated. Could be empty, if user wasn't offered a selection yet.",
      }),
    ),
  },
  { ref: 'TestOrderCustomerMarketingRightsInfo' },
)

export type TestOrderCustomerMarketingRightsInfo = Static<
  typeof TestOrderCustomerMarketingRightsInfoSchema
>

export const TestOrderCustomerSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description:
          'Required. Email address of the customer. Acceptable values are: - "`pog.dwight.schrute@gmail.com`" - "`pog.jim.halpert@gmail.com`" - "`penpog.pam.beesly@gmail.comding`" ',
      }),
    ),
    explicitMarketingPreference: Type.Optional(
      Type.Boolean({ description: 'Deprecated. Please use marketingRightsInfo instead.' }),
    ),
    fullName: Type.Optional(Type.String({ description: 'Full name of the customer.' })),
    marketingRightsInfo: Type.Optional(TestOrderCustomerMarketingRightsInfoSchema),
  },
  { ref: 'TestOrderCustomer' },
)

export type TestOrderCustomer = Static<typeof TestOrderCustomerSchema>

export const TestOrderLineItemProductSchema = Type.Object(
  {
    brand: Type.Optional(Type.String({ description: 'Required. Brand of the item.' })),
    channel: Type.Optional(
      Type.String({ description: 'Deprecated. Acceptable values are: - "`online`" ' }),
    ),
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
        description: 'Required. The CLDR territory // code of the target country of the product.',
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
    unitTax: Type.Optional(PriceSchema),
  },
  { ref: 'TestOrderLineItem' },
)

export type TestOrderLineItem = Static<typeof TestOrderLineItemSchema>

export const TestOrderPaymentMethodSchema = Type.Object(
  {
    expirationMonth: Type.Optional(
      Type.Integer({ description: 'The card expiration month (January = 1, February = 2 etc.).' }),
    ),
    expirationYear: Type.Optional(
      Type.Integer({ description: 'The card expiration year (4-digit, e.g. 2015).' }),
    ),
    lastFourDigits: Type.Optional(
      Type.String({ description: 'The last four digits of the card number.' }),
    ),
    predefinedBillingAddress: Type.Optional(
      Type.String({
        description:
          'The billing address. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of instrument. Note that real orders might have different values than the four values accepted by `createTestOrder`. Acceptable values are: - "`AMEX`" - "`DISCOVER`" - "`MASTERCARD`" - "`VISA`" ',
      }),
    ),
  },
  { ref: 'TestOrderPaymentMethod' },
)

export type TestOrderPaymentMethod = Static<typeof TestOrderPaymentMethodSchema>

export const TestOrderSchema = Type.Object(
  {
    customer: Type.Optional(TestOrderCustomerSchema),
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
    paymentMethod: Type.Optional(TestOrderPaymentMethodSchema),
    predefinedDeliveryAddress: Type.Optional(
      Type.String({
        description:
          'Required. Identifier of one of the predefined delivery addresses for the delivery. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
      }),
    ),
    predefinedPickupDetails: Type.Optional(
      Type.String({
        description:
          'Identifier of one of the predefined pickup details. Required for orders containing line items with shipping type `pickup`. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
      }),
    ),
    promotions: Type.Optional(
      Type.Array(OrderLegacyPromotionSchema, { description: 'Deprecated. Ignored if provided.' }),
    ),
    shippingCost: Type.Optional(PriceSchema),
    shippingCostTax: Type.Optional(PriceSchema),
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
          'The CLDR territory code of the country of the test order to create. Affects the currency and addresses of orders created via `template_name`, or the addresses of orders created via `test_order`. Acceptable values are: - "`US`" - "`FR`" Defaults to `US`.',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#ordersCreateTestOrderResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#ordersCreateTestReturnResponse".',
      }),
    ),
    returnId: Type.Optional(
      Type.String({ description: 'The ID of the newly created test order return.' }),
    ),
  },
  { ref: 'OrdersCreateTestReturnResponse' },
)

export type OrdersCreateTestReturnResponse = Static<typeof OrdersCreateTestReturnResponseSchema>

export const OrdersCustomBatchRequestEntryCancelSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
      }),
    ),
    reasonText: Type.Optional(Type.String({ description: 'The explanation of the reason.' })),
  },
  { ref: 'OrdersCustomBatchRequestEntryCancel' },
)

export type OrdersCustomBatchRequestEntryCancel = Static<
  typeof OrdersCustomBatchRequestEntryCancelSchema
>

export const OrdersCustomBatchRequestEntryCancelLineItemSchema = Type.Object(
  {
    amount: Type.Optional(PriceSchema),
    amountPretax: Type.Optional(PriceSchema),
    amountTax: Type.Optional(PriceSchema),
    lineItemId: Type.Optional(
      Type.String({
        description:
          'The ID of the line item to cancel. Either lineItemId or productId is required.',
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
          'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
      }),
    ),
    reasonText: Type.Optional(Type.String({ description: 'The explanation of the reason.' })),
  },
  { ref: 'OrdersCustomBatchRequestEntryCancelLineItem' },
)

export type OrdersCustomBatchRequestEntryCancelLineItem = Static<
  typeof OrdersCustomBatchRequestEntryCancelLineItemSchema
>

export const OrdersCustomBatchRequestEntryInStoreRefundLineItemSchema = Type.Object(
  {
    amountPretax: Type.Optional(PriceSchema),
    amountTax: Type.Optional(PriceSchema),
    lineItemId: Type.Optional(
      Type.String({
        description:
          'The ID of the line item to return. Either lineItemId or productId is required.',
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
          'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
      }),
    ),
    reasonText: Type.Optional(Type.String({ description: 'The explanation of the reason.' })),
  },
  { ref: 'OrdersCustomBatchRequestEntryInStoreRefundLineItem' },
)

export type OrdersCustomBatchRequestEntryInStoreRefundLineItem = Static<
  typeof OrdersCustomBatchRequestEntryInStoreRefundLineItemSchema
>

export const OrdersCustomBatchRequestEntryRefundSchema = Type.Object(
  {
    amount: Type.Optional(PriceSchema),
    amountPretax: Type.Optional(PriceSchema),
    amountTax: Type.Optional(PriceSchema),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for the refund. Acceptable values are: - "`adjustment`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`deliveredLateByCarrier`" - "`feeAdjustment`" - "`lateShipmentCredit`" - "`noInventory`" - "`other`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`shippingCostAdjustment`" - "`taxAdjustment`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" ',
      }),
    ),
    reasonText: Type.Optional(Type.String({ description: 'The explanation of the reason.' })),
  },
  { ref: 'OrdersCustomBatchRequestEntryRefund' },
)

export type OrdersCustomBatchRequestEntryRefund = Static<
  typeof OrdersCustomBatchRequestEntryRefundSchema
>

export const OrdersCustomBatchRequestEntryRejectReturnLineItemSchema = Type.Object(
  {
    lineItemId: Type.Optional(
      Type.String({
        description:
          'The ID of the line item to return. Either lineItemId or productId is required.',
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
  { ref: 'OrdersCustomBatchRequestEntryRejectReturnLineItem' },
)

export type OrdersCustomBatchRequestEntryRejectReturnLineItem = Static<
  typeof OrdersCustomBatchRequestEntryRejectReturnLineItemSchema
>

export const OrdersCustomBatchRequestEntryReturnLineItemSchema = Type.Object(
  {
    lineItemId: Type.Optional(
      Type.String({
        description:
          'The ID of the line item to return. Either lineItemId or productId is required.',
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
      }),
    ),
    quantity: Type.Optional(Type.Integer({ description: 'The quantity to return.' })),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
      }),
    ),
    reasonText: Type.Optional(Type.String({ description: 'The explanation of the reason.' })),
  },
  { ref: 'OrdersCustomBatchRequestEntryReturnLineItem' },
)

export type OrdersCustomBatchRequestEntryReturnLineItem = Static<
  typeof OrdersCustomBatchRequestEntryReturnLineItemSchema
>

export const OrdersCustomBatchRequestEntryReturnRefundLineItemSchema = Type.Object(
  {
    amountPretax: Type.Optional(PriceSchema),
    amountTax: Type.Optional(PriceSchema),
    lineItemId: Type.Optional(
      Type.String({
        description:
          'The ID of the line item to return. Either lineItemId or productId is required.',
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
          'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
      }),
    ),
    reasonText: Type.Optional(Type.String({ description: 'The explanation of the reason.' })),
  },
  { ref: 'OrdersCustomBatchRequestEntryReturnRefundLineItem' },
)

export type OrdersCustomBatchRequestEntryReturnRefundLineItem = Static<
  typeof OrdersCustomBatchRequestEntryReturnRefundLineItemSchema
>

export const OrdersCustomBatchRequestEntrySetLineItemMetadataSchema = Type.Object(
  {
    annotations: Type.Optional(Type.Array(OrderMerchantProvidedAnnotationSchema)),
    lineItemId: Type.Optional(
      Type.String({
        description:
          'The ID of the line item to set metadata. Either lineItemId or productId is required.',
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description:
          'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
      }),
    ),
  },
  { ref: 'OrdersCustomBatchRequestEntrySetLineItemMetadata' },
)

export type OrdersCustomBatchRequestEntrySetLineItemMetadata = Static<
  typeof OrdersCustomBatchRequestEntrySetLineItemMetadataSchema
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

export const OrdersCustomBatchRequestEntryShipLineItemsSchema = Type.Object(
  {
    carrier: Type.Optional(
      Type.String({
        description:
          'Deprecated. Please use shipmentInfo instead. The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(OrderShipmentLineItemShipmentSchema, { description: 'Line items to ship.' }),
    ),
    shipmentGroupId: Type.Optional(
      Type.String({
        description:
          'ID of the shipment group. Required for orders that use the orderinvoices service.',
      }),
    ),
    shipmentId: Type.Optional(
      Type.String({
        description: 'Deprecated. Please use shipmentInfo instead. The ID of the shipment.',
      }),
    ),
    shipmentInfos: Type.Optional(
      Type.Array(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema, {
        description:
          'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
      }),
    ),
    trackingId: Type.Optional(
      Type.String({
        description:
          'Deprecated. Please use shipmentInfo instead. The tracking ID for the shipment.',
      }),
    ),
  },
  { ref: 'OrdersCustomBatchRequestEntryShipLineItems' },
)

export type OrdersCustomBatchRequestEntryShipLineItems = Static<
  typeof OrdersCustomBatchRequestEntryShipLineItemsSchema
>

export const OrdersCustomBatchRequestEntryUpdateLineItemShippingDetailsSchema = Type.Object(
  {
    deliverByDate: Type.Optional(
      Type.String({
        description:
          'Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
      }),
    ),
    lineItemId: Type.Optional(
      Type.String({
        description:
          'The ID of the line item to set metadata. Either lineItemId or productId is required.',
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
          'Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
      }),
    ),
  },
  { ref: 'OrdersCustomBatchRequestEntryUpdateLineItemShippingDetails' },
)

export type OrdersCustomBatchRequestEntryUpdateLineItemShippingDetails = Static<
  typeof OrdersCustomBatchRequestEntryUpdateLineItemShippingDetailsSchema
>

export const OrdersCustomBatchRequestEntryUpdateShipmentSchema = Type.Object(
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
  },
  { ref: 'OrdersCustomBatchRequestEntryUpdateShipment' },
)

export type OrdersCustomBatchRequestEntryUpdateShipment = Static<
  typeof OrdersCustomBatchRequestEntryUpdateShipmentSchema
>

export const OrdersCustomBatchRequestEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'An entry ID, unique within the batch request.' }),
    ),
    cancel: Type.Optional(OrdersCustomBatchRequestEntryCancelSchema),
    cancelLineItem: Type.Optional(OrdersCustomBatchRequestEntryCancelLineItemSchema),
    inStoreRefundLineItem: Type.Optional(OrdersCustomBatchRequestEntryInStoreRefundLineItemSchema),
    merchantId: Type.Optional(Type.String({ description: 'The ID of the managing account.' })),
    merchantOrderId: Type.Optional(
      Type.String({
        description:
          'The merchant order ID. Required for `updateMerchantOrderId` and `getByMerchantOrderId` methods.',
      }),
    ),
    method: Type.Optional(
      Type.String({
        description:
          'The method of the batch entry. Acceptable values are: - "`acknowledge`" - "`cancel`" - "`cancelLineItem`" - "`get`" - "`getByMerchantOrderId`" - "`inStoreRefundLineItem`" - "`refund`" - "`rejectReturnLineItem`" - "`returnLineItem`" - "`returnRefundLineItem`" - "`setLineItemMetadata`" - "`shipLineItems`" - "`updateLineItemShippingDetails`" - "`updateMerchantOrderId`" - "`updateShipment`" ',
      }),
    ),
    operationId: Type.Optional(
      Type.String({
        description:
          'The ID of the operation. Unique across all operations for a given order. Required for all methods beside `get` and `getByMerchantOrderId`.',
      }),
    ),
    orderId: Type.Optional(
      Type.String({
        description: 'The ID of the order. Required for all methods beside `getByMerchantOrderId`.',
      }),
    ),
    refund: Type.Optional(OrdersCustomBatchRequestEntryRefundSchema),
    rejectReturnLineItem: Type.Optional(OrdersCustomBatchRequestEntryRejectReturnLineItemSchema),
    returnLineItem: Type.Optional(OrdersCustomBatchRequestEntryReturnLineItemSchema),
    returnRefundLineItem: Type.Optional(OrdersCustomBatchRequestEntryReturnRefundLineItemSchema),
    setLineItemMetadata: Type.Optional(OrdersCustomBatchRequestEntrySetLineItemMetadataSchema),
    shipLineItems: Type.Optional(OrdersCustomBatchRequestEntryShipLineItemsSchema),
    updateLineItemShippingDetails: Type.Optional(
      OrdersCustomBatchRequestEntryUpdateLineItemShippingDetailsSchema,
    ),
    updateShipment: Type.Optional(OrdersCustomBatchRequestEntryUpdateShipmentSchema),
  },
  { ref: 'OrdersCustomBatchRequestEntry' },
)

export type OrdersCustomBatchRequestEntry = Static<typeof OrdersCustomBatchRequestEntrySchema>

export const OrdersCustomBatchRequestSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(OrdersCustomBatchRequestEntrySchema, {
        description: 'The request entries to be processed in the batch.',
      }),
    ),
  },
  { ref: 'OrdersCustomBatchRequest' },
)

export type OrdersCustomBatchRequest = Static<typeof OrdersCustomBatchRequestSchema>

export const OrdersCustomBatchResponseEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'The ID of the request entry this entry responds to.' }),
    ),
    errors: Type.Optional(ErrorsSchema),
    executionStatus: Type.Optional(
      Type.String({
        description:
          'The status of the execution. Only defined if 1. the request was successful; and 2. the method is not `get`, `getByMerchantOrderId`, or one of the test methods. Acceptable values are: - "`duplicate`" - "`executed`" ',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCustomBatchResponseEntry`"',
      }),
    ),
    order: Type.Optional(OrderSchema),
  },
  { ref: 'OrdersCustomBatchResponseEntry' },
)

export type OrdersCustomBatchResponseEntry = Static<typeof OrdersCustomBatchResponseEntrySchema>

export const OrdersCustomBatchResponseSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(OrdersCustomBatchResponseEntrySchema, {
        description: 'The result of the execution of the batch requests.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "content#ordersCustomBatchResponse".',
      }),
    ),
  },
  { ref: 'OrdersCustomBatchResponse' },
)

export type OrdersCustomBatchResponse = Static<typeof OrdersCustomBatchResponseSchema>

export const OrdersGetByMerchantOrderIdResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "content#ordersGetByMerchantOrderIdResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#ordersGetTestOrderTemplateResponse".',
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
    amountPretax: Type.Optional(PriceSchema),
    amountTax: Type.Optional(PriceSchema),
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
          'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
      }),
    ),
    reasonText: Type.Optional(Type.String({ description: 'The explanation of the reason.' })),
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
          'Identifies what kind of resource this is. Value: the fixed string "content#ordersInStoreRefundLineItemResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#ordersListResponse".',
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

export const OrdersRefundRequestSchema = Type.Object(
  {
    amount: Type.Optional(PriceSchema),
    amountPretax: Type.Optional(PriceSchema),
    amountTax: Type.Optional(PriceSchema),
    operationId: Type.Optional(
      Type.String({
        description: 'The ID of the operation. Unique across all operations for a given order.',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for the refund. Acceptable values are: - "`adjustment`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`deliveredLateByCarrier`" - "`feeAdjustment`" - "`lateShipmentCredit`" - "`noInventory`" - "`other`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`shippingCostAdjustment`" - "`taxAdjustment`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" ',
      }),
    ),
    reasonText: Type.Optional(Type.String({ description: 'The explanation of the reason.' })),
  },
  { ref: 'OrdersRefundRequest' },
)

export type OrdersRefundRequest = Static<typeof OrdersRefundRequestSchema>

export const OrdersRefundResponseSchema = Type.Object(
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
          'Identifies what kind of resource this is. Value: the fixed string "content#ordersRefundResponse".',
      }),
    ),
  },
  { ref: 'OrdersRefundResponse' },
)

export type OrdersRefundResponse = Static<typeof OrdersRefundResponseSchema>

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
          'Identifies what kind of resource this is. Value: the fixed string "content#ordersRejectReturnLineItemResponse".',
      }),
    ),
  },
  { ref: 'OrdersRejectReturnLineItemResponse' },
)

export type OrdersRejectReturnLineItemResponse = Static<
  typeof OrdersRejectReturnLineItemResponseSchema
>

export const OrdersReturnLineItemRequestSchema = Type.Object(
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
    quantity: Type.Optional(Type.Integer({ description: 'The quantity to return.' })),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
      }),
    ),
    reasonText: Type.Optional(Type.String({ description: 'The explanation of the reason.' })),
  },
  { ref: 'OrdersReturnLineItemRequest' },
)

export type OrdersReturnLineItemRequest = Static<typeof OrdersReturnLineItemRequestSchema>

export const OrdersReturnLineItemResponseSchema = Type.Object(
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
          'Identifies what kind of resource this is. Value: the fixed string "content#ordersReturnLineItemResponse".',
      }),
    ),
  },
  { ref: 'OrdersReturnLineItemResponse' },
)

export type OrdersReturnLineItemResponse = Static<typeof OrdersReturnLineItemResponseSchema>

export const OrdersReturnRefundLineItemRequestSchema = Type.Object(
  {
    amountPretax: Type.Optional(PriceSchema),
    amountTax: Type.Optional(PriceSchema),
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
          'Identifies what kind of resource this is. Value: the fixed string "content#ordersReturnRefundLineItemResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#ordersSetLineItemMetadataResponse".',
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
    carrier: Type.Optional(
      Type.String({
        description:
          'Deprecated. Please use shipmentInfo instead. The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
      }),
    ),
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
    shipmentId: Type.Optional(
      Type.String({
        description: 'Deprecated. Please use shipmentInfo instead. The ID of the shipment.',
      }),
    ),
    shipmentInfos: Type.Optional(
      Type.Array(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema, {
        description:
          'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
      }),
    ),
    trackingId: Type.Optional(
      Type.String({
        description:
          'Deprecated. Please use shipmentInfo instead. The tracking ID for the shipment.',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#ordersShipLineItemsResponse".',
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
          'Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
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
          'Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#ordersUpdateLineItemShippingDetailsResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#ordersUpdateMerchantOrderIdResponse".',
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
    operationId: Type.Optional(
      Type.String({
        description: 'The ID of the operation. Unique across all operations for a given order.',
      }),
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
          'Identifies what kind of resource this is. Value: the fixed string "content#ordersUpdateShipmentResponse".',
      }),
    ),
  },
  { ref: 'OrdersUpdateShipmentResponse' },
)

export type OrdersUpdateShipmentResponse = Static<typeof OrdersUpdateShipmentResponseSchema>

export const PickupCarrierServiceSchema = Type.Object(
  {
    carrierName: Type.Optional(
      Type.String({ description: 'The name of the pickup carrier (e.g., `"UPS"`). Required.' }),
    ),
    serviceName: Type.Optional(
      Type.String({
        description: 'The name of the pickup service (e.g., `"Access point"`). Required.',
      }),
    ),
  },
  { ref: 'PickupCarrierService' },
)

export type PickupCarrierService = Static<typeof PickupCarrierServiceSchema>

export const PickupServicesPickupServiceSchema = Type.Object(
  {
    carrierName: Type.Optional(
      Type.String({ description: 'The name of the carrier (e.g., `"UPS"`). Always present.' }),
    ),
    country: Type.Optional(
      Type.String({
        description: 'The CLDR country code of the carrier (e.g., "US"). Always present.',
      }),
    ),
    serviceName: Type.Optional(
      Type.String({
        description: 'The name of the pickup service (e.g., `"Access point"`). Always present.',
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
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
          'Identifies what kind of resource this is. Value: the fixed string "content#posCustomBatchResponse".',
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
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
          'Identifies what kind of resource this is. Value: the fixed string "content#posInventoryResponse".',
      }),
    ),
    price: Type.Optional(PriceSchema),
    quantity: Type.Optional(
      Type.String({ description: 'Required. The available quantity of the item.' }),
    ),
    storeCode: Type.Optional(
      Type.String({
        description:
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
          'Identifies what kind of resource this is. Value: the fixed string "content#posListResponse".',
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
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
          'Identifies what kind of resource this is. Value: the fixed string "content#posSaleResponse".',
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
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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

export const ProductAspectSchema = Type.Object(
  {
    aspectName: Type.Optional(Type.String({ description: 'Deprecated.' })),
    destinationName: Type.Optional(Type.String({ description: 'Deprecated.' })),
    intention: Type.Optional(Type.String({ description: 'Deprecated.' })),
  },
  { ref: 'ProductAspect' },
)

export type ProductAspect = Static<typeof ProductAspectSchema>

export const ProductDestinationSchema = Type.Object(
  {
    destinationName: Type.Optional(Type.String({ description: 'The name of the destination.' })),
    intention: Type.Optional(
      Type.String({
        description:
          'Whether the destination is required, excluded or should be validated. Acceptable values are: - "`default`" - "`excluded`" - "`optional`" - "`required`" ',
      }),
    ),
  },
  { ref: 'ProductDestination' },
)

export type ProductDestination = Static<typeof ProductDestinationSchema>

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
          'The numeric ID of a location that the shipping rate applies to as defined in the AdWords API.',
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
          'The numeric ID of a location that the tax rate applies to as defined in the AdWords API.',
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
    additionalProductTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Additional categories of the item (formatted as in products data specification).',
      }),
    ),
    adult: Type.Optional(
      Type.Boolean({
        description: 'Should be set to true if the item is targeted towards adults.',
      }),
    ),
    adwordsGrouping: Type.Optional(
      Type.String({
        description:
          'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
      }),
    ),
    adwordsLabels: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Similar to adwords_grouping, but only works on CPC.',
      }),
    ),
    adwordsRedirect: Type.Optional(
      Type.String({
        description:
          'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
      }),
    ),
    ageGroup: Type.Optional(
      Type.String({
        description:
          'Target age group of the item. Acceptable values are: - "`adult`" - "`infant`" - "`kids`" - "`newborn`" - "`toddler`" - "`youngAdult`" ',
      }),
    ),
    aspects: Type.Optional(
      Type.Array(ProductAspectSchema, { description: 'Deprecated. Do not use.' }),
    ),
    availability: Type.Optional(
      Type.String({
        description:
          'Availability status of the item. Acceptable values are: - "`in stock`" - "`out of stock`" - "`preorder`" ',
      }),
    ),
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
    condition: Type.Optional(
      Type.String({
        description:
          'Condition or state of the item. Acceptable values are: - "`new`" - "`refurbished`" - "`used`" ',
      }),
    ),
    contentLanguage: Type.Optional(
      Type.String({
        description: 'Required. The two-letter ISO 639-1 language code for the item.',
      }),
    ),
    costOfGoodsSold: Type.Optional(PriceSchema),
    customAttributes: Type.Optional(
      Type.Array(CustomAttributeSchema, {
        description:
          'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (e.g., `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
      }),
    ),
    customGroups: Type.Optional(
      Type.Array(CustomGroupSchema, {
        description: 'A list of custom (merchant-provided) custom attribute groups.',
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
    destinations: Type.Optional(
      Type.Array(ProductDestinationSchema, {
        description: 'Specifies the intended destinations for the product.',
      }),
    ),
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
        description:
          'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
      }),
    ),
    expirationDate: Type.Optional(
      Type.String({
        description:
          'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
      }),
    ),
    gender: Type.Optional(
      Type.String({
        description:
          'Target gender of the item. Acceptable values are: - "`female`" - "`male`" - "`unisex`" ',
      }),
    ),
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
          'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product is of the form channel:contentLanguage: targetCountry: offerId.',
      }),
    ),
    identifierExists: Type.Optional(
      Type.Boolean({
        description:
          'False when the item does not have unique product identifiers appropriate to its category, such as GTIN, MPN, and brand. Required according to the Unique Product Identifier Rules for all target countries except for Canada.',
      }),
    ),
    imageLink: Type.Optional(Type.String({ description: 'URL of an image of the item.' })),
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
    link: Type.Optional(
      Type.String({ description: "URL directly linking to your item's page on your website." }),
    ),
    loyaltyPoints: Type.Optional(LoyaltyPointsSchema),
    material: Type.Optional(
      Type.String({ description: 'The material of which the item is made.' }),
    ),
    maxEnergyEfficiencyClass: Type.Optional(
      Type.String({
        description:
          'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
      }),
    ),
    maxHandlingTime: Type.Optional(
      Type.String({ description: 'Maximal product handling time (in business days).' }),
    ),
    minEnergyEfficiencyClass: Type.Optional(
      Type.String({
        description:
          'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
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
    onlineOnly: Type.Optional(Type.Boolean({ description: 'Deprecated.' })),
    pattern: Type.Optional(Type.String({ description: "The item's pattern (e.g. polka dots)." })),
    price: Type.Optional(PriceSchema),
    productType: Type.Optional(
      Type.String({
        description: 'Your category of the item (formatted as in products data specification).',
      }),
    ),
    promotionIds: Type.Optional(
      Type.Array(Type.String(), { description: 'The unique ID of a promotion.' }),
    ),
    salePrice: Type.Optional(PriceSchema),
    salePriceEffectiveDate: Type.Optional(
      Type.String({
        description:
          'Date range during which the item is on sale (see products data specification ).',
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
    sizeSystem: Type.Optional(
      Type.String({
        description:
          'System in which the size is specified. Recommended for apparel items. Acceptable values are: - "`AU`" - "`BR`" - "`CN`" - "`DE`" - "`EU`" - "`FR`" - "`IT`" - "`JP`" - "`MEX`" - "`UK`" - "`US`" ',
      }),
    ),
    sizeType: Type.Optional(
      Type.String({
        description:
          'The cut of the item. Recommended for apparel items. Acceptable values are: - "`big and tall`" - "`maternity`" - "`oversize`" - "`petite`" - "`plus`" - "`regular`" ',
      }),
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
          'The source of the offer, i.e., how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
      }),
    ),
    targetCountry: Type.Optional(
      Type.String({ description: 'Required. The CLDR territory code for the item.' }),
    ),
    taxes: Type.Optional(Type.Array(ProductTaxSchema, { description: 'Tax information.' })),
    title: Type.Optional(Type.String({ description: 'Title of the item.' })),
    unitPricingBaseMeasure: Type.Optional(ProductUnitPricingBaseMeasureSchema),
    unitPricingMeasure: Type.Optional(ProductUnitPricingMeasureSchema),
    validatedDestinations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Deprecated. The read-only list of intended destinations which passed validation.',
      }),
    ),
    warnings: Type.Optional(Type.Array(ErrorSchema, { description: 'Read-only warnings.' })),
  },
  {
    ref: 'Product',
    description:
      ' Required product attributes are primarily defined by the products data specification. See the Products Data Specification Help Center article for information. Product data. After inserting, updating, or deleting a product, it may take several minutes before changes take effect.',
  },
)

export type Product = Static<typeof ProductSchema>

export const ProductStatusDataQualityIssueSchema = Type.Object(
  {
    destination: Type.Optional(Type.String()),
    detail: Type.Optional(Type.String()),
    fetchStatus: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    location: Type.Optional(Type.String()),
    severity: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.String()),
    valueOnLandingPage: Type.Optional(Type.String()),
    valueProvided: Type.Optional(Type.String()),
  },
  { ref: 'ProductStatusDataQualityIssue' },
)

export type ProductStatusDataQualityIssue = Static<typeof ProductStatusDataQualityIssueSchema>

export const ProductStatusDestinationStatusSchema = Type.Object(
  {
    approvalPending: Type.Optional(
      Type.Boolean({
        description: 'Whether the approval status might change due to further processing.',
      }),
    ),
    approvalStatus: Type.Optional(
      Type.String({
        description:
          'The destination\'s approval status. Acceptable values are: - "`approved`" - "`disapproved`" ',
      }),
    ),
    destination: Type.Optional(Type.String({ description: 'The name of the destination' })),
    intention: Type.Optional(
      Type.String({
        description:
          'Provided for backward compatibility only. Always set to "required". Acceptable values are: - "`default`" - "`excluded`" - "`optional`" - "`required`" ',
      }),
    ),
  },
  { ref: 'ProductStatusDestinationStatus' },
)

export type ProductStatusDestinationStatus = Static<typeof ProductStatusDestinationStatusSchema>

export const ProductStatusItemLevelIssueSchema = Type.Object(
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
    dataQualityIssues: Type.Optional(
      Type.Array(ProductStatusDataQualityIssueSchema, {
        description: 'DEPRECATED - never populated',
      }),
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
    product: Type.Optional(ProductSchema),
    productId: Type.Optional(
      Type.String({ description: 'The ID of the product for which status is reported.' }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the product.' })),
  },
  {
    ref: 'ProductStatus',
    description:
      'The status of a product, i.e., information about a product computed asynchronously.',
  },
)

export type ProductStatus = Static<typeof ProductStatusSchema>

export const ProductsCustomBatchRequestEntrySchema = Type.Object(
  {
    batchId: Type.Optional(
      Type.Integer({ description: 'An entry ID, unique within the batch request.' }),
    ),
    merchantId: Type.Optional(Type.String({ description: 'The ID of the managing account.' })),
    method: Type.Optional(
      Type.String({
        description:
          'The method of the batch entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" ',
      }),
    ),
    product: Type.Optional(ProductSchema),
    productId: Type.Optional(
      Type.String({
        description:
          'The ID of the product to get or delete. Only defined if the method is `get` or `delete`.',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#productsCustomBatchResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#productsListResponse".',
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
    includeAttributes: Type.Optional(Type.Boolean()),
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
          'Identifies what kind of resource this is. Value: the fixed string "content#productstatusesCustomBatchResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#productstatusesListResponse".',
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
          'A percentage of the price represented as a number in decimal notation (e.g., `"5.4"`). Can only be set if all other fields are not set.',
      }),
    ),
    subtableName: Type.Optional(
      Type.String({
        description:
          'The name of a subtable. Can only be set in table cells (i.e., not for single values), and only if all other fields are not set.',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsCustomBatchResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsGetSupportedCarriersResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsGetSupportedHolidaysResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsGetSupportedPickupServicesResponse".',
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
          'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsListResponse".',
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
