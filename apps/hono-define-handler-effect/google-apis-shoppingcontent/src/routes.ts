import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AccountAdwordsLinkSchema = Schema.Struct({
  adwordsId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Customer ID of the AdWords account.' }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Status of the link between this Merchant Center account and the AdWords account. Upon retrieval, it represents the actual status of the link and can be either `active` if it was approved in Google AdWords or `pending` if it\'s pending approval. Upon insertion, it represents the *intended* status of the link. Re-uploading a link with status `active` when it\'s still pending or with status `pending` when it\'s already active will have no effect: the status will remain unchanged. Re-uploading a link with deprecated status `inactive` is equivalent to not submitting the link at all and will delete the link if it was active or cancel the link request if it was pending. Acceptable values are: - "`active`" - "`pending`" ',
    }),
  ),
})

export type AccountAdwordsLink = Schema.Schema.Type<typeof AccountAdwordsLinkSchema>

export const AccountAddressSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'CLDR country code (e.g. "US"). This value cannot be set for a sub-account of an MCA. All MCA sub-accounts inherit the country of their parent MCA.',
    }),
  ),
  locality: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'City, town or commune. May also include dependent localities or sublocalities (e.g. neighborhoods or suburbs).',
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Postal code or ZIP (e.g. "94043").' }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
    }),
  ),
  streetAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Street-level part of the address.' }),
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
    AccountAddressSchema.annotate({ description: 'The address of the business.' }),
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
    Schema.String.annotate({ description: 'The phone number of the business.' }),
  ),
})

export type AccountBusinessInformation = Schema.Schema.Type<typeof AccountBusinessInformationSchema>

export const AccountGoogleMyBusinessLinkSchema = Schema.Struct({
  gmbEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The GMB email address of which a specific account within a GMB account. A sample account within a GMB account could be a business account with set of locations, managed under the GMB account.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Status of the link between this Merchant Center account and the GMB account. Acceptable values are: - "`active`" - "`pending`" ',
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
  adultContent: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether the merchant sells adult content.' }),
  ),
  adwordsLinks: Schema.optionalKey(
    Schema.Array(AccountAdwordsLinkSchema).annotate({
      description:
        'List of linked AdWords accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the AdWords interface or through the AdWords API. To delete an active link, or to cancel a link request, remove it from the list.',
    }),
  ),
  businessInformation: Schema.optionalKey(
    AccountBusinessInformationSchema.annotate({
      description: 'The business information of the account.',
    }),
  ),
  googleMyBusinessLink: Schema.optionalKey(
    AccountGoogleMyBusinessLinkSchema.annotate({
      description:
        'The GMB account which is linked or in the process of being linked with the Merchant Center account.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required for update. Merchant Center account ID.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#account`"',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Display name for the account.' }),
  ),
  reviewsUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: '[DEPRECATED] This field is never returned and will be ignored if provided.',
    }),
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
        'List of linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
    }),
  ),
}).annotate({
  description:
    'Account data. After the creation of a new account it may take a few minutes before it is fully operational. The methods delete, insert, and update require the admin role.',
})

export type Account = Schema.Schema.Type<typeof AccountSchema>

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

export const AccountStatusExampleItemSchema = Schema.Struct({
  itemId: Schema.optionalKey(Schema.String),
  link: Schema.optionalKey(Schema.String),
  submittedValue: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  valueOnLandingPage: Schema.optionalKey(Schema.String),
})

export type AccountStatusExampleItem = Schema.Schema.Type<typeof AccountStatusExampleItemSchema>

export const AccountStatusDataQualityIssueSchema = Schema.Struct({
  country: Schema.optionalKey(Schema.String),
  destination: Schema.optionalKey(Schema.String),
  detail: Schema.optionalKey(Schema.String),
  displayedValue: Schema.optionalKey(Schema.String),
  exampleItems: Schema.optionalKey(Schema.Array(AccountStatusExampleItemSchema)),
  id: Schema.optionalKey(Schema.String),
  lastChecked: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(Schema.String),
  numItems: Schema.optionalKey(Schema.Number.check(Schema.isUint32())),
  severity: Schema.optionalKey(
    Schema.String.annotate({
      description: ' Acceptable values are: - "`critical`" - "`error`" - "`suggestion`" ',
    }),
  ),
  submittedValue: Schema.optionalKey(Schema.String),
})

export type AccountStatusDataQualityIssue = Schema.Schema.Type<
  typeof AccountStatusDataQualityIssueSchema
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
  dataQualityIssues: Schema.optionalKey(
    Schema.Array(AccountStatusDataQualityIssueSchema).annotate({
      description: 'DEPRECATED - never populated.',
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
    'The status of an account, i.e., information about its products, which is computed offline and not returned immediately at insertion time.',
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
}).annotate({ description: 'Tax calculation rule to apply in a state or province (USA only).' })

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
        'Identifies what kind of resource this is. Value: the fixed string "content#accountTax".',
    }),
  ),
  rules: Schema.optionalKey(
    Schema.Array(AccountTaxTaxRuleSchema).annotate({
      description:
        'Tax rules. Updating the tax rules will enable US taxes (not reversible). Defining no rules is equivalent to not charging tax at all.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#accountsAuthInfoResponse".',
    }),
  ),
})

export type AccountsAuthInfoResponse = Schema.Schema.Type<typeof AccountsAuthInfoResponseSchema>

export const AccountsClaimWebsiteResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#accountsClaimWebsiteResponse".',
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
        'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" ',
    }),
  ),
  linkedAccountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the linked account.' }),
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
      description: 'A list of errors defined if and only if the request failed.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#accountsCustomBatchResponseEntry`"',
    }),
  ),
  linkStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated. This field is never set. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#accountsCustomBatchResponse".',
    }),
  ),
})

export type AccountsCustomBatchResponse = Schema.Schema.Type<
  typeof AccountsCustomBatchResponseSchema
>

export const AccountsLinkRequestSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Action to perform for this link. The `"request"` action is only available to select merchants. Acceptable values are: - "`approve`" - "`remove`" - "`request`" ',
    }),
  ),
  linkType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" ',
    }),
  ),
  linkedAccountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the linked account.' }),
  ),
})

export type AccountsLinkRequest = Schema.Schema.Type<typeof AccountsLinkRequestSchema>

export const AccountsLinkResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#accountsLinkResponse".',
    }),
  ),
})

export type AccountsLinkResponse = Schema.Schema.Type<typeof AccountsLinkResponseSchema>

export const AccountsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#accountsListResponse".',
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
      description: 'A list of errors defined if and only if the request failed.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#accountstatusesCustomBatchResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#accountstatusesListResponse".',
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
      description: 'A list of errors defined if and only if the request failed.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#accounttaxCustomBatchResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#accounttaxListResponse".',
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
        'Required. City, town or commune. May also include dependent localities or sublocalities (e.g. neighborhoods or suburbs).',
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml)(e.g. "US").',
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Postal code or ZIP (e.g. "94043"). Required.',
    }),
  ),
  streetAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Street-level part of the address.' }),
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
  pretax: Schema.optionalKey(
    PriceSchema.annotate({ description: '[required] Value before taxes.' }),
  ),
  tax: Schema.optionalKey(PriceSchema.annotate({ description: '[required] Tax value.' })),
})

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const BusinessDayConfigSchema = Schema.Struct({
  businessDays: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Regular business days, such as \'"monday"\'. May not be empty.',
    }),
  ),
})

export type BusinessDayConfig = Schema.Schema.Type<typeof BusinessDayConfigSchema>

export const CarrierRateSchema = Schema.Struct({
  carrierName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Carrier service, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved via the `getSupportedCarriers` method. Required.',
    }),
  ),
  carrierService: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved via the `getSupportedCarriers` method. Required.',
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
      description: 'The CLDR country code of the carrier (e.g., "US"). Always present.',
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
      description: 'The name of the carrier (e.g., `"UPS"`). Always present.',
    }),
  ),
  services: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of supported services (e.g., `"ground"`) for that carrier. Contains at least one service. This is the list of valid values for CarrierRate.carrierService.',
    }),
  ),
})

export type CarriersCarrier = Schema.Schema.Type<typeof CarriersCarrierSchema>

export const CustomAttributeSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the attribute. Underscores will be replaced by spaces upon insertion.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the attribute. Acceptable values are: - "`boolean`" - "`datetimerange`" - "`float`" - "`group`" - "`int`" - "`price`" - "`text`" - "`time`" - "`url`" ',
    }),
  ),
  unit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Free-form unit of the attribute. Unit can only be used for values of type int, float, or price.',
    }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The value of the attribute.' })),
})

export type CustomAttribute = Schema.Schema.Type<typeof CustomAttributeSchema>

export const CustomGroupSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Array(CustomAttributeSchema).annotate({ description: 'The sub-attributes.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the group. Underscores will be replaced by spaces upon insertion.',
    }),
  ),
})

export type CustomGroup = Schema.Schema.Type<typeof CustomGroupSchema>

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
        'Timezone identifier for the cutoff time. A list of identifiers can be found in the AdWords API documentation. E.g. "Europe/Zurich". Required.',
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
      description: 'Time zone used for schedule. UTC by default. E.g., "America/Los_Angeles".',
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
        'The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
    }),
  ),
  excludedDestinations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of destinations to exclude for this target (corresponds to unchecked check boxes in Merchant Center).',
    }),
  ),
  includedDestinations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`. List of supported destinations (if available to the account): - DisplayAds - Shopping - ShoppingActions - SurfacesAcrossGoogle ',
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targets[].country`.',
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
  contentLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[DEPRECATED] Please use targets[].language instead. The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targetCountry`.',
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
  intendedDestinations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        '[DEPRECATED] Please use targets[].includedDestinations instead. The list of intended destinations (corresponds to checked check boxes in Merchant Center).',
    }),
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
  targetCountry: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[DEPRECATED] Please use targets[].country instead. The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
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
      description: 'The code of the error, e.g., "validation/invalid_value".',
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
    Schema.String.annotate({ description: 'The error message, e.g., "Invalid price".' }),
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
    'The status of a datafeed, i.e., the result of the last retrieval of the datafeed computed asynchronously when the feed processing is finished.',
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
      description: 'A list of errors defined if and only if the request failed.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#datafeedsCustomBatchResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#datafeedsFetchNowResponse".',
    }),
  ),
})

export type DatafeedsFetchNowResponse = Schema.Schema.Type<typeof DatafeedsFetchNowResponseSchema>

export const DatafeedsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#datafeedsListResponse".',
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
        'The country for which to get the datafeed status. If this parameter is provided then language must also be provided. Note that for multi-target datafeeds this parameter is required.',
    }),
  ),
  datafeedId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the data feed to get.' }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language for which to get the datafeed status. If this parameter is provided then country must also be provided. Note that for multi-target datafeeds this parameter is required.',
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
      description: 'A list of errors defined if and only if the request failed.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#datafeedstatusesCustomBatchResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#datafeedstatusesListResponse".',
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

export const HolidayCutoffSchema = Schema.Struct({
  deadlineDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date of the order deadline, in ISO 8601 format. E.g. "2016-11-29" for 29th November 2016. Required.',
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
        'Timezone identifier for the deadline hour. A list of identifiers can be found in the AdWords API documentation. E.g. "Europe/Zurich". Required.',
    }),
  ),
  holidayId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the holiday. Required.' }),
  ),
  visibleFromDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date on which the deadline will become visible to consumers in ISO 8601 format. E.g. "2016-10-31" for 31st October 2016. Required.',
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
        'Required. Carrier, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved via the `listSupportedCarriers` method.',
    }),
  ),
  carrierService: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved via the `listSupportedCarriers` method. The name of the service must be in the eddSupportedServices list.',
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
        "Shipping origin's country represented as a [CLDR territory code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml).",
    }),
  ),
  originPostalCode: Schema.optionalKey(Schema.String.annotate({ description: 'Shipping origin.' })),
  originStreetAddress: Schema.optionalKey(
    Schema.String.annotate({ description: "Shipping origin's street address" }),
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
        'Maximum number of business days that is spent in transit. 0 means same day delivery, 1 means next day delivery. Must be greater than or equal to `minTransitTimeInDays`.',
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
        'Minimum number of business days that is spent in transit. 0 means same day delivery, 1 means next day delivery. Either `{min,max}TransitTimeInDays` or `transitTimeTable` must be set, but not both.',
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

export const GmbAccountsGmbAccountSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email which identifies the GMB account.' }),
  ),
  listingCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of listings under this account.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the GMB account.' })),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the GMB account (User or Business).' }),
  ),
})

export type GmbAccountsGmbAccount = Schema.Schema.Type<typeof GmbAccountsGmbAccountSchema>

export const GmbAccountsSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the Merchant Center account.' }),
  ),
  gmbAccounts: Schema.optionalKey(
    Schema.Array(GmbAccountsGmbAccountSchema).annotate({
      description: 'A list of GMB accounts which are available to the merchant.',
    }),
  ),
})

export type GmbAccounts = Schema.Schema.Type<typeof GmbAccountsSchema>

export const LocationIdSetSchema = Schema.Struct({
  locationIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A non-empty list of location IDs. They must all be of the same location type (e.g., state).',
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
        'The CLDR territory code of the country in which the holiday is available. E.g. "US", "DE", "GB". A holiday cutoff can only be configured in a shipping settings service with matching delivery country. Always present.',
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date of the holiday, in ISO 8601 format. E.g. "2016-12-25" for Christmas 2016. Always present.',
    }),
  ),
  deliveryGuaranteeDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date on which the order has to arrive at the customer\'s, in ISO 8601 format. E.g. "2016-12-24" for 24th December 2016. Always present.',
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

export const PromotionSchema = Schema.Struct({
  promotionAmount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        '[required] Amount of the promotion. The values here are the promotion applied to the unit price pretax and to the total of the tax amounts.',
    }),
  ),
  promotionId: Schema.optionalKey(
    Schema.String.annotate({ description: '[required] ID of the promotion.' }),
  ),
})

export type Promotion = Schema.Schema.Type<typeof PromotionSchema>

export const InvoiceSummarySchema = Schema.Struct({
  additionalChargeSummaries: Schema.optionalKey(
    Schema.Array(InvoiceSummaryAdditionalChargeSummarySchema).annotate({
      description: 'Summary of the total amounts of the additional charges.',
    }),
  ),
  customerBalance: Schema.optionalKey(AmountSchema.annotate({ description: 'Deprecated.' })),
  googleBalance: Schema.optionalKey(AmountSchema.annotate({ description: 'Deprecated.' })),
  merchantBalance: Schema.optionalKey(AmountSchema.annotate({ description: 'Deprecated.' })),
  productTotal: Schema.optionalKey(
    AmountSchema.annotate({ description: '[required] Total price for the product.' }),
  ),
  promotionSummaries: Schema.optionalKey(
    Schema.Array(PromotionSchema).annotate({ description: 'Deprecated.' }),
  ),
})

export type InvoiceSummary = Schema.Schema.Type<typeof InvoiceSummarySchema>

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
    Schema.String.annotate({ description: 'Required. CLDR country code (e.g. "US").' }),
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
    Schema.String.annotate({ description: 'The GMB account. Required only for RequestGmbAccess.' }),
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
    GmbAccountsSchema.annotate({ description: 'The list of accessible GMB accounts.' }),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsCustomBatchResponse".',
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
      description: 'A list of GMB accounts which are available to the merchant.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsGetAccessibleGmbAccountsResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsListPosDataProvidersResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsListResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsRequestGmbAccessResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsRequestInventoryVerificationResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsSetInventoryVerificationContactResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsSetPosDataProviderResponse".',
    }),
  ),
})

export type LiasettingsSetPosDataProviderResponse = Schema.Schema.Type<
  typeof LiasettingsSetPosDataProviderResponseSchema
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
  channel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The item\'s channel (online or local). Acceptable values are: - "`local`" - "`online`" ',
    }),
  ),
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
      description: 'The CLDR territory // code of the target country of the product.',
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
  returnShipmentIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'IDs of the return shipments that this return item belongs to.',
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
        'Type of the return method. Acceptable values are: - "`byMail`" - "`contactCustomerSupport`" - "`returnless`" ',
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
  returnShipments: Schema.optionalKey(
    Schema.Array(ReturnShipmentSchema).annotate({ description: 'Shipments of the return.' }),
  ),
}).annotate({
  description:
    'Order return. Production access (all methods) requires the order manager role. Sandbox access does not.',
})

export type MerchantOrderReturn = Schema.Schema.Type<typeof MerchantOrderReturnSchema>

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
  email: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
  explicitMarketingPreference: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Deprecated. Please use marketingRightsInfo instead.' }),
  ),
  fullName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Full name of the customer.' }),
  ),
  invoiceReceivingEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email address for the merchant to send value-added tax or invoice documentation of the order. Only the last document sent is made available to the customer. For more information, see About automated VAT invoicing for Buy on Google.',
    }),
  ),
  marketingRightsInfo: Schema.optionalKey(
    OrderCustomerMarketingRightsInfoSchema.annotate({
      description:
        "Customer's marketing preferences. Contains the marketing opt-in information that is current at the time that the merchant call. User preference selections can change from one order to the next so preferences must be checked with every order.",
    }),
  ),
})

export type OrderCustomer = Schema.Schema.Type<typeof OrderCustomerSchema>

export const OrderAddressSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'CLDR country code (e.g. "US").' }),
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
        'City, town or commune. May also include dependent localities or sublocalities (e.g. neighborhoods or suburbs).',
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Postal Code or ZIP (e.g. "94043").' }),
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
    Schema.Array(Schema.String).annotate({ description: 'Street-level part of the address.' }),
  ),
})

export type OrderAddress = Schema.Schema.Type<typeof OrderAddressSchema>

export const OrderDeliveryDetailsSchema = Schema.Struct({
  address: Schema.optionalKey(OrderAddressSchema.annotate({ description: 'The delivery address' })),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The phone number of the person receiving the delivery.',
    }),
  ),
})

export type OrderDeliveryDetails = Schema.Schema.Type<typeof OrderDeliveryDetailsSchema>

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
        'The reason for the cancellation. Orders that are canceled with a noInventory reason will lead to the removal of the product from Buy on Google until you make an update to that product. This will not affect your Shopping ads. Acceptable values are: - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`customerCanceled`" - "`customerInitiatedCancel`" - "`customerSupportRequested`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceError`" - "`returnRefundAbuse`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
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
        'Product data as seen by customer from the time of the order placement. Note that certain attributes values (e.g. title or gtin) might be reformatted and no longer match values submitted via product feed.',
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

export const OrderPaymentMethodSchema = Schema.Struct({
  billingAddress: Schema.optionalKey(
    OrderAddressSchema.annotate({ description: 'The billing address.' }),
  ),
  expirationMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The card expiration month (January = 1, February = 2 etc.).',
    }),
  ),
  expirationYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The card expiration year (4-digit, e.g. 2015).',
    }),
  ),
  lastFourDigits: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last four digits of the card number.' }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The billing phone number.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of instrument. Acceptable values are: - "`AMEX`" - "`DISCOVER`" - "`JCB`" - "`MASTERCARD`" - "`UNIONPAY`" - "`VISA`" - "``" ',
    }),
  ),
})

export type OrderPaymentMethod = Schema.Schema.Type<typeof OrderPaymentMethodSchema>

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
})

export type OrderPickupDetails = Schema.Schema.Type<typeof OrderPickupDetailsSchema>

export const OrderLegacyPromotionBenefitSchema = Schema.Struct({
  discount: Schema.optionalKey(
    PriceSchema.annotate({
      description: 'The discount in the order price when the promotion is applied.',
    }),
  ),
  offerIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The OfferId(s) that were purchased in this order and map to this specific benefit of the promotion.',
    }),
  ),
  subType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Further describes the benefit of the promotion. Note that we will expand on this enumeration as we support new promotion sub-types. Acceptable values are: - "`buyMGetMoneyOff`" - "`buyMGetNMoneyOff`" - "`buyMGetNPercentOff`" - "`buyMGetPercentOff`" - "`freeGift`" - "`freeGiftWithItemId`" - "`freeGiftWithValue`" - "`freeOvernightShipping`" - "`freeShipping`" - "`freeTwoDayShipping`" - "`moneyOff`" - "`percentageOff`" - "`rewardPoints`" - "`salePrice`" ',
    }),
  ),
  taxImpact: Schema.optionalKey(
    PriceSchema.annotate({ description: 'The impact on tax when the promotion is applied.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Describes whether the promotion applies to products (e.g. 20% off) or to shipping (e.g. Free Shipping). Acceptable values are: - "`product`" - "`shipping`" ',
    }),
  ),
})

export type OrderLegacyPromotionBenefit = Schema.Schema.Type<
  typeof OrderLegacyPromotionBenefitSchema
>

export const OrderLegacyPromotionSchema = Schema.Struct({
  benefits: Schema.optionalKey(Schema.Array(OrderLegacyPromotionBenefitSchema)),
  effectiveDates: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time frame when the promotion is active and ready for validation review. Note that the promotion live time may be delayed for a few hours due to the validation review. Start date and end date are separated by a forward slash (/). The start date is specified by the format (YYYY-MM-DD), followed by the letter ?T?, the time of the day when the sale starts (in Greenwich Mean Time, GMT), followed by an expression of the time zone for the sale. The end date is in the same format.',
    }),
  ),
  genericRedemptionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The text code that corresponds to the promotion when applied on the retailer?s website.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID of the promotion.' }),
  ),
  longTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'The full title of the promotion.' }),
  ),
  productApplicability: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Whether the promotion is applicable to all products or only specific products. Acceptable values are: - "`allProducts`" - "`specificProducts`" ',
    }),
  ),
  redemptionChannel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates that the promotion is valid online. Acceptable values are: - "`online`" ',
    }),
  ),
})

export type OrderLegacyPromotion = Schema.Schema.Type<typeof OrderLegacyPromotionSchema>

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
        'The phone number of the carrier fulfilling the delivery. The phone number is formatted as the international notation in ITU-T Recommendation E.123 (e.g., "+41 44 668 1800").',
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
        'The carrier handling the shipment. For supported carriers, Google includes the carrier name and tracking URL in emails to customers. For select supported carriers, Google also automatically updates the shipment status based on the provided shipment ID. *Note:* You can also use unsupported carriers, but emails to customers will not include the carrier name or tracking URL, and there will be no automatic order status updates. Supported carriers for US are: - "`ups`" (United Parcel Service) *automatic status updates* - "`usps`" (United States Postal Service) *automatic status updates* - "`fedex`" (FedEx) *automatic status updates * - "`dhl`" (DHL eCommerce) *automatic status updates* (US only) - "`ontrac`" (OnTrac) *automatic status updates * - "`dhl express`" (DHL Express) - "`deliv`" (Deliv) - "`dynamex`" (TForce) - "`lasership`" (LaserShip) - "`mpx`" (Military Parcel Xpress) - "`uds`" (United Delivery Service) - "`efw`" (Estes Forwarding Worldwide) - "`jd logistics`" (JD Logistics) - "`yunexpress`" (YunExpress) - "`china post`" (China Post) - "`china ems`" (China Post Express Mail Service) - "`singapore post`" (Singapore Post) - "`pos malaysia`" (Pos Malaysia) - "`postnl`" (PostNL) - "`ptt`" (PTT Turkish Post) - "`eub`" (ePacket) - "`chukou1`" (Chukou1 Logistics) - "`bestex`" (Best Express) - "`canada post`" (Canada Post) - "`purolator`" (Purolator) - "`canpar`" (Canpar) - "`india post`" (India Post) - "`blue dart`" (Blue Dart) - "`delhivery`" (Delhivery) - "`dtdc`" (DTDC) - "`tpc india`" (TPC India) Supported carriers for FR are: - "`la poste`" (La Poste) *automatic status updates * - "`colissimo`" (Colissimo by La Poste) *automatic status updates* - "`ups`" (United Parcel Service) *automatic status updates * - "`chronopost`" (Chronopost by La Poste) - "`gls`" (General Logistics Systems France) - "`dpd`" (DPD Group by GeoPost) - "`bpost`" (Belgian Post Group) - "`colis prive`" (Colis Privé) - "`boxtal`" (Boxtal) - "`geodis`" (GEODIS) - "`tnt`" (TNT) - "`db schenker`" (DB Schenker) - "`aramex`" (Aramex) ',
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
  channelType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated. Acceptable values are: - "`googleExpress`" - "`purchasesOnGoogle`" ',
    }),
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
  netAmount: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'The net amount for the order. For example, if an order was originally for a grand total of $100 and a refund was issued for $20, the net amount will be $80.',
    }),
  ),
  paymentMethod: Schema.optionalKey(
    OrderPaymentMethodSchema.annotate({ description: 'The details of the payment method.' }),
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
    Schema.Array(OrderLegacyPromotionSchema).annotate({
      description:
        'The details of the merchant provided promotions applied to the order. To determine which promotions apply to which products, check the `Promotions[].Benefits[].OfferIds` field against the `LineItems[].Product.OfferId` field for each promotion. If a promotion is applied to more than 1 `offerId`, divide the discount value by the number of affected offers to determine how much discount to apply to each `offerId`. Examples: 1. To calculate the line item level discount for a single specific item: For each promotion, subtract the `Promotions[].Benefits[].Discount.value` amount from the `LineItems[].Price.value`. 2. To calculate the line item level discount for multiple quantity of a specific item: For each promotion, divide the `Promotions[].Benefits[].Discount.value` by the quantity of products and substract it from `LineItems[].Product.Price.value` for each quantity item. Only 1 promotion can be applied to an offerId in a given order. To refund an item which had a promotion applied to it, make sure to refund the amount after first subtracting the promotion discount from the item price. More details about the program are here.',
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
  shippingOption: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated. Shipping details are provided with line items instead. Acceptable values are: - "`economy`" - "`expedited`" - "`oneDay`" - "`sameDay`" - "`standard`" - "`twoDay`" ',
    }),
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
    AmountSchema.annotate({ description: 'Total amount for the items.' }),
  ),
  productAmountWithRemittedTax: Schema.optionalKey(
    ProductAmountSchema.annotate({ description: 'Total amount with remitted tax for the items.' }),
  ),
  transactionDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date of the transaction, in ISO 8601 format.' }),
  ),
})

export type OrderReportTransaction = Schema.Schema.Type<typeof OrderReportTransactionSchema>

export const UnitInvoiceAdditionalChargeSchema = Schema.Struct({
  additionalChargeAmount: Schema.optionalKey(
    AmountSchema.annotate({ description: '[required] Amount of the additional charge.' }),
  ),
  additionalChargePromotions: Schema.optionalKey(
    Schema.Array(PromotionSchema).annotate({ description: 'Deprecated.' }),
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
      description: 'Additional charges for a unit, e.g. shipping costs.',
    }),
  ),
  promotions: Schema.optionalKey(
    Schema.Array(PromotionSchema).annotate({ description: 'Deprecated.' }),
  ),
  unitPricePretax: Schema.optionalKey(
    PriceSchema.annotate({ description: '[required] Price of the unit, before applying taxes.' }),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#orderinvoicesCreateChargeInvoiceResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#orderinvoicesCreateRefundInvoiceResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#orderreportsListDisbursementsResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#orderreportsListTransactionsResponse".',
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

export const OrderreturnsListResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#orderreturnsListResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersAcknowledgeResponse".',
    }),
  ),
})

export type OrdersAcknowledgeResponse = Schema.Schema.Type<typeof OrdersAcknowledgeResponseSchema>

export const OrdersAdvanceTestOrderResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersAdvanceTestOrderResponse".',
    }),
  ),
})

export type OrdersAdvanceTestOrderResponse = Schema.Schema.Type<
  typeof OrdersAdvanceTestOrderResponseSchema
>

export const OrdersCancelLineItemRequestSchema = Schema.Struct({
  amount: Schema.optionalKey(
    PriceSchema.annotate({
      description: 'Deprecated. Please use amountPretax and amountTax instead.',
    }),
  ),
  amountPretax: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Amount to refund for the cancelation. Optional. If not set, Google will calculate the default based on the price and tax of the items involved. The amount must not be larger than the net amount left on the order.',
    }),
  ),
  amountTax: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Tax amount that corresponds to cancellation amount in amountPretax. Optional, but if filled, then amountPretax must be set. Calculated automatically if not provided.',
    }),
  ),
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
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCancelLineItemResponse".',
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
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCancelResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCancelTestOrderByCustomerResponse".',
    }),
  ),
})

export type OrdersCancelTestOrderByCustomerResponse = Schema.Schema.Type<
  typeof OrdersCancelTestOrderByCustomerResponseSchema
>

export const TestOrderCustomerMarketingRightsInfoSchema = Schema.Struct({
  explicitMarketingPreference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last know user use selection regards marketing preferences. In certain cases selection might not be known, so this field would be empty. Acceptable values are: - "`denied`" - "`granted`" ',
    }),
  ),
  lastUpdatedTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Timestamp when last time marketing preference was updated. Could be empty, if user wasn't offered a selection yet.",
    }),
  ),
})

export type TestOrderCustomerMarketingRightsInfo = Schema.Schema.Type<
  typeof TestOrderCustomerMarketingRightsInfoSchema
>

export const TestOrderCustomerSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Email address of the customer. Acceptable values are: - "`pog.dwight.schrute@gmail.com`" - "`pog.jim.halpert@gmail.com`" - "`penpog.pam.beesly@gmail.comding`" ',
    }),
  ),
  explicitMarketingPreference: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Deprecated. Please use marketingRightsInfo instead.' }),
  ),
  fullName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Full name of the customer.' }),
  ),
  marketingRightsInfo: Schema.optionalKey(
    TestOrderCustomerMarketingRightsInfoSchema.annotate({
      description: "Customer's marketing preferences.",
    }),
  ),
})

export type TestOrderCustomer = Schema.Schema.Type<typeof TestOrderCustomerSchema>

export const TestOrderLineItemProductSchema = Schema.Struct({
  brand: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Brand of the item.' }),
  ),
  channel: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. Acceptable values are: - "`online`" ' }),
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
      description: 'Required. The CLDR territory // code of the target country of the product.',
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
  unitTax: Schema.optionalKey(
    PriceSchema.annotate({ description: 'Deprecated. Ignored if provided.' }),
  ),
})

export type TestOrderLineItem = Schema.Schema.Type<typeof TestOrderLineItemSchema>

export const TestOrderPaymentMethodSchema = Schema.Struct({
  expirationMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The card expiration month (January = 1, February = 2 etc.).',
    }),
  ),
  expirationYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The card expiration year (4-digit, e.g. 2015).',
    }),
  ),
  lastFourDigits: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last four digits of the card number.' }),
  ),
  predefinedBillingAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The billing address. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of instrument. Note that real orders might have different values than the four values accepted by `createTestOrder`. Acceptable values are: - "`AMEX`" - "`DISCOVER`" - "`MASTERCARD`" - "`VISA`" ',
    }),
  ),
})

export type TestOrderPaymentMethod = Schema.Schema.Type<typeof TestOrderPaymentMethodSchema>

export const TestOrderSchema = Schema.Struct({
  customer: Schema.optionalKey(
    TestOrderCustomerSchema.annotate({
      description: 'Required. The details of the customer who placed the order.',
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
  paymentMethod: Schema.optionalKey(
    TestOrderPaymentMethodSchema.annotate({ description: 'The details of the payment method.' }),
  ),
  predefinedDeliveryAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Identifier of one of the predefined delivery addresses for the delivery. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
    }),
  ),
  predefinedPickupDetails: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier of one of the predefined pickup details. Required for orders containing line items with shipping type `pickup`. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
    }),
  ),
  promotions: Schema.optionalKey(
    Schema.Array(OrderLegacyPromotionSchema).annotate({
      description: 'Deprecated. Ignored if provided.',
    }),
  ),
  shippingCost: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Required. The price of shipping for all items. Shipping tax is automatically calculated for orders where marketplace facilitator tax laws are applicable. Otherwise, tax settings from Merchant Center are applied. Note that shipping is not taxed in certain states.',
    }),
  ),
  shippingCostTax: Schema.optionalKey(
    PriceSchema.annotate({ description: 'Deprecated. Ignored if provided.' }),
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
        'The CLDR territory code of the country of the test order to create. Affects the currency and addresses of orders created via `template_name`, or the addresses of orders created via `test_order`. Acceptable values are: - "`US`" - "`FR`" Defaults to `US`.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCreateTestOrderResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCreateTestReturnResponse".',
    }),
  ),
  returnId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the newly created test order return.' }),
  ),
})

export type OrdersCreateTestReturnResponse = Schema.Schema.Type<
  typeof OrdersCreateTestReturnResponseSchema
>

export const OrdersCustomBatchRequestEntryCancelSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
    }),
  ),
  reasonText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The explanation of the reason.' }),
  ),
})

export type OrdersCustomBatchRequestEntryCancel = Schema.Schema.Type<
  typeof OrdersCustomBatchRequestEntryCancelSchema
>

export const OrdersCustomBatchRequestEntryCancelLineItemSchema = Schema.Struct({
  amount: Schema.optionalKey(
    PriceSchema.annotate({
      description: 'Deprecated. Please use amountPretax and amountTax instead.',
    }),
  ),
  amountPretax: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Amount to refund for the cancelation. Optional. If not set, Google will calculate the default based on the price and tax of the items involved. The amount must not be larger than the net amount left on the order.',
    }),
  ),
  amountTax: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Tax amount that corresponds to cancellation amount in amountPretax. Optional, but if filled, then amountPretax must be set. Calculated automatically if not provided.',
    }),
  ),
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the line item to cancel. Either lineItemId or productId is required.',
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
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
    }),
  ),
  reasonText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The explanation of the reason.' }),
  ),
})

export type OrdersCustomBatchRequestEntryCancelLineItem = Schema.Schema.Type<
  typeof OrdersCustomBatchRequestEntryCancelLineItemSchema
>

export const OrdersCustomBatchRequestEntryInStoreRefundLineItemSchema = Schema.Struct({
  amountPretax: Schema.optionalKey(
    PriceSchema.annotate({ description: 'The amount that is refunded. Required.' }),
  ),
  amountTax: Schema.optionalKey(
    PriceSchema.annotate({
      description: 'Tax amount that correspond to refund amount in amountPretax. Required.',
    }),
  ),
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the line item to return. Either lineItemId or productId is required.',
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
})

export type OrdersCustomBatchRequestEntryInStoreRefundLineItem = Schema.Schema.Type<
  typeof OrdersCustomBatchRequestEntryInStoreRefundLineItemSchema
>

export const OrdersCustomBatchRequestEntryRefundSchema = Schema.Struct({
  amount: Schema.optionalKey(
    PriceSchema.annotate({
      description: 'Deprecated. Please use amountPretax and amountTax instead.',
    }),
  ),
  amountPretax: Schema.optionalKey(
    PriceSchema.annotate({
      description: 'The amount that is refunded. Either amount or amountPretax should be filled.',
    }),
  ),
  amountTax: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Tax amount that corresponds to refund amount in amountPretax. Optional, but if filled, amountPretax must be set. Calculated automatically if not provided.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for the refund. Acceptable values are: - "`adjustment`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`deliveredLateByCarrier`" - "`feeAdjustment`" - "`lateShipmentCredit`" - "`noInventory`" - "`other`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`shippingCostAdjustment`" - "`taxAdjustment`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" ',
    }),
  ),
  reasonText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The explanation of the reason.' }),
  ),
})

export type OrdersCustomBatchRequestEntryRefund = Schema.Schema.Type<
  typeof OrdersCustomBatchRequestEntryRefundSchema
>

export const OrdersCustomBatchRequestEntryRejectReturnLineItemSchema = Schema.Struct({
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the line item to return. Either lineItemId or productId is required.',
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

export type OrdersCustomBatchRequestEntryRejectReturnLineItem = Schema.Schema.Type<
  typeof OrdersCustomBatchRequestEntryRejectReturnLineItemSchema
>

export const OrdersCustomBatchRequestEntryReturnLineItemSchema = Schema.Struct({
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the line item to return. Either lineItemId or productId is required.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({ description: 'The quantity to return.' }),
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

export type OrdersCustomBatchRequestEntryReturnLineItem = Schema.Schema.Type<
  typeof OrdersCustomBatchRequestEntryReturnLineItemSchema
>

export const OrdersCustomBatchRequestEntryReturnRefundLineItemSchema = Schema.Struct({
  amountPretax: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'The amount that is refunded. If omitted, refundless return is assumed (same as calling returnLineItem method).',
    }),
  ),
  amountTax: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Tax amount that corresponds to refund amount in amountPretax. Optional, but if filled, then amountPretax must be set. Calculated automatically if not provided.',
    }),
  ),
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the line item to return. Either lineItemId or productId is required.',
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
})

export type OrdersCustomBatchRequestEntryReturnRefundLineItem = Schema.Schema.Type<
  typeof OrdersCustomBatchRequestEntryReturnRefundLineItemSchema
>

export const OrdersCustomBatchRequestEntrySetLineItemMetadataSchema = Schema.Struct({
  annotations: Schema.optionalKey(Schema.Array(OrderMerchantProvidedAnnotationSchema)),
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the line item to set metadata. Either lineItemId or productId is required.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    }),
  ),
})

export type OrdersCustomBatchRequestEntrySetLineItemMetadata = Schema.Schema.Type<
  typeof OrdersCustomBatchRequestEntrySetLineItemMetadataSchema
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

export const OrdersCustomBatchRequestEntryShipLineItemsSchema = Schema.Struct({
  carrier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated. Please use shipmentInfo instead. The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
    }),
  ),
  lineItems: Schema.optionalKey(
    Schema.Array(OrderShipmentLineItemShipmentSchema).annotate({
      description: 'Line items to ship.',
    }),
  ),
  shipmentGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the shipment group. Required for orders that use the orderinvoices service.',
    }),
  ),
  shipmentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated. Please use shipmentInfo instead. The ID of the shipment.',
    }),
  ),
  shipmentInfos: Schema.optionalKey(
    Schema.Array(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema).annotate({
      description:
        'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
    }),
  ),
  trackingId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated. Please use shipmentInfo instead. The tracking ID for the shipment.',
    }),
  ),
})

export type OrdersCustomBatchRequestEntryShipLineItems = Schema.Schema.Type<
  typeof OrdersCustomBatchRequestEntryShipLineItemsSchema
>

export const OrdersCustomBatchRequestEntryUpdateLineItemShippingDetailsSchema = Schema.Struct({
  deliverByDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
    }),
  ),
  lineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the line item to set metadata. Either lineItemId or productId is required.',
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
        'Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
    }),
  ),
})

export type OrdersCustomBatchRequestEntryUpdateLineItemShippingDetails = Schema.Schema.Type<
  typeof OrdersCustomBatchRequestEntryUpdateLineItemShippingDetailsSchema
>

export const OrdersCustomBatchRequestEntryUpdateShipmentSchema = Schema.Struct({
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
})

export type OrdersCustomBatchRequestEntryUpdateShipment = Schema.Schema.Type<
  typeof OrdersCustomBatchRequestEntryUpdateShipmentSchema
>

export const OrdersCustomBatchRequestEntrySchema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'An entry ID, unique within the batch request.',
    }),
  ),
  cancel: Schema.optionalKey(
    OrdersCustomBatchRequestEntryCancelSchema.annotate({
      description: 'Required for `cancel` method.',
    }),
  ),
  cancelLineItem: Schema.optionalKey(
    OrdersCustomBatchRequestEntryCancelLineItemSchema.annotate({
      description: 'Required for `cancelLineItem` method.',
    }),
  ),
  inStoreRefundLineItem: Schema.optionalKey(
    OrdersCustomBatchRequestEntryInStoreRefundLineItemSchema.annotate({
      description: 'Required for `inStoreReturnLineItem` method.',
    }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the managing account.' }),
  ),
  merchantOrderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The merchant order ID. Required for `updateMerchantOrderId` and `getByMerchantOrderId` methods.',
    }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The method of the batch entry. Acceptable values are: - "`acknowledge`" - "`cancel`" - "`cancelLineItem`" - "`get`" - "`getByMerchantOrderId`" - "`inStoreRefundLineItem`" - "`refund`" - "`rejectReturnLineItem`" - "`returnLineItem`" - "`returnRefundLineItem`" - "`setLineItemMetadata`" - "`shipLineItems`" - "`updateLineItemShippingDetails`" - "`updateMerchantOrderId`" - "`updateShipment`" ',
    }),
  ),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the operation. Unique across all operations for a given order. Required for all methods beside `get` and `getByMerchantOrderId`.',
    }),
  ),
  orderId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the order. Required for all methods beside `getByMerchantOrderId`.',
    }),
  ),
  refund: Schema.optionalKey(
    OrdersCustomBatchRequestEntryRefundSchema.annotate({
      description: 'Required for `refund` method.',
    }),
  ),
  rejectReturnLineItem: Schema.optionalKey(
    OrdersCustomBatchRequestEntryRejectReturnLineItemSchema.annotate({
      description: 'Required for `rejectReturnLineItem` method.',
    }),
  ),
  returnLineItem: Schema.optionalKey(
    OrdersCustomBatchRequestEntryReturnLineItemSchema.annotate({
      description: 'Required for `returnLineItem` method.',
    }),
  ),
  returnRefundLineItem: Schema.optionalKey(
    OrdersCustomBatchRequestEntryReturnRefundLineItemSchema.annotate({
      description: 'Required for `returnRefundLineItem` method.',
    }),
  ),
  setLineItemMetadata: Schema.optionalKey(
    OrdersCustomBatchRequestEntrySetLineItemMetadataSchema.annotate({
      description: 'Required for `setLineItemMetadata` method.',
    }),
  ),
  shipLineItems: Schema.optionalKey(
    OrdersCustomBatchRequestEntryShipLineItemsSchema.annotate({
      description: 'Required for `shipLineItems` method.',
    }),
  ),
  updateLineItemShippingDetails: Schema.optionalKey(
    OrdersCustomBatchRequestEntryUpdateLineItemShippingDetailsSchema.annotate({
      description: 'Required for `updateLineItemShippingDate` method.',
    }),
  ),
  updateShipment: Schema.optionalKey(
    OrdersCustomBatchRequestEntryUpdateShipmentSchema.annotate({
      description: 'Required for `updateShipment` method.',
    }),
  ),
})

export type OrdersCustomBatchRequestEntry = Schema.Schema.Type<
  typeof OrdersCustomBatchRequestEntrySchema
>

export const OrdersCustomBatchRequestSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(OrdersCustomBatchRequestEntrySchema).annotate({
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export type OrdersCustomBatchRequest = Schema.Schema.Type<typeof OrdersCustomBatchRequestSchema>

export const OrdersCustomBatchResponseEntrySchema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The ID of the request entry this entry responds to.',
    }),
  ),
  errors: Schema.optionalKey(
    ErrorsSchema.annotate({
      description: 'A list of errors defined if and only if the request failed.',
    }),
  ),
  executionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the execution. Only defined if 1. the request was successful; and 2. the method is not `get`, `getByMerchantOrderId`, or one of the test methods. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCustomBatchResponseEntry`"',
    }),
  ),
  order: Schema.optionalKey(
    OrderSchema.annotate({
      description:
        'The retrieved order. Only defined if the method is `get` and if the request was successful.',
    }),
  ),
})

export type OrdersCustomBatchResponseEntry = Schema.Schema.Type<
  typeof OrdersCustomBatchResponseEntrySchema
>

export const OrdersCustomBatchResponseSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(OrdersCustomBatchResponseEntrySchema).annotate({
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCustomBatchResponse".',
    }),
  ),
})

export type OrdersCustomBatchResponse = Schema.Schema.Type<typeof OrdersCustomBatchResponseSchema>

export const OrdersGetByMerchantOrderIdResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersGetByMerchantOrderIdResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersGetTestOrderTemplateResponse".',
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
  amountPretax: Schema.optionalKey(
    PriceSchema.annotate({ description: 'The amount that is refunded. Required.' }),
  ),
  amountTax: Schema.optionalKey(
    PriceSchema.annotate({
      description: 'Tax amount that correspond to refund amount in amountPretax. Required.',
    }),
  ),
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
        'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    }),
  ),
  reasonText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The explanation of the reason.' }),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersInStoreRefundLineItemResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersListResponse".',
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

export const OrdersRefundRequestSchema = Schema.Struct({
  amount: Schema.optionalKey(
    PriceSchema.annotate({
      description: 'Deprecated. Please use amountPretax and amountTax instead.',
    }),
  ),
  amountPretax: Schema.optionalKey(
    PriceSchema.annotate({
      description: 'The amount that is refunded. Either amount or amountPretax should be filled.',
    }),
  ),
  amountTax: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Tax amount that corresponds to refund amount in amountPretax. Optional, but if filled, amountPretax must be set. Calculated automatically if not provided.',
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
        'The reason for the refund. Acceptable values are: - "`adjustment`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`deliveredLateByCarrier`" - "`feeAdjustment`" - "`lateShipmentCredit`" - "`noInventory`" - "`other`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`shippingCostAdjustment`" - "`taxAdjustment`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" ',
    }),
  ),
  reasonText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The explanation of the reason.' }),
  ),
})

export type OrdersRefundRequest = Schema.Schema.Type<typeof OrdersRefundRequestSchema>

export const OrdersRefundResponseSchema = Schema.Struct({
  executionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersRefundResponse".',
    }),
  ),
})

export type OrdersRefundResponse = Schema.Schema.Type<typeof OrdersRefundResponseSchema>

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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersRejectReturnLineItemResponse".',
    }),
  ),
})

export type OrdersRejectReturnLineItemResponse = Schema.Schema.Type<
  typeof OrdersRejectReturnLineItemResponseSchema
>

export const OrdersReturnLineItemRequestSchema = Schema.Struct({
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
    Schema.Number.check(Schema.isUint32()).annotate({ description: 'The quantity to return.' }),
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

export type OrdersReturnLineItemRequest = Schema.Schema.Type<
  typeof OrdersReturnLineItemRequestSchema
>

export const OrdersReturnLineItemResponseSchema = Schema.Struct({
  executionStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersReturnLineItemResponse".',
    }),
  ),
})

export type OrdersReturnLineItemResponse = Schema.Schema.Type<
  typeof OrdersReturnLineItemResponseSchema
>

export const OrdersReturnRefundLineItemRequestSchema = Schema.Struct({
  amountPretax: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'The amount that is refunded. If omitted, refundless return is assumed (same as calling returnLineItem method).',
    }),
  ),
  amountTax: Schema.optionalKey(
    PriceSchema.annotate({
      description:
        'Tax amount that corresponds to refund amount in amountPretax. Optional, but if filled, then amountPretax must be set. Calculated automatically if not provided.',
    }),
  ),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersReturnRefundLineItemResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersSetLineItemMetadataResponse".',
    }),
  ),
})

export type OrdersSetLineItemMetadataResponse = Schema.Schema.Type<
  typeof OrdersSetLineItemMetadataResponseSchema
>

export const OrdersShipLineItemsRequestSchema = Schema.Struct({
  carrier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated. Please use shipmentInfo instead. The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
    }),
  ),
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
  shipmentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated. Please use shipmentInfo instead. The ID of the shipment.',
    }),
  ),
  shipmentInfos: Schema.optionalKey(
    Schema.Array(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema).annotate({
      description:
        'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
    }),
  ),
  trackingId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated. Please use shipmentInfo instead. The tracking ID for the shipment.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersShipLineItemsResponse".',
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
        'Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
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
        'Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersUpdateLineItemShippingDetailsResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersUpdateMerchantOrderIdResponse".',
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
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the operation. Unique across all operations for a given order.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersUpdateShipmentResponse".',
    }),
  ),
})

export type OrdersUpdateShipmentResponse = Schema.Schema.Type<
  typeof OrdersUpdateShipmentResponseSchema
>

export const PickupCarrierServiceSchema = Schema.Struct({
  carrierName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the pickup carrier (e.g., `"UPS"`). Required.',
    }),
  ),
  serviceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the pickup service (e.g., `"Access point"`). Required.',
    }),
  ),
})

export type PickupCarrierService = Schema.Schema.Type<typeof PickupCarrierServiceSchema>

export const PickupServicesPickupServiceSchema = Schema.Struct({
  carrierName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the carrier (e.g., `"UPS"`). Always present.',
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The CLDR country code of the carrier (e.g., "US"). Always present.',
    }),
  ),
  serviceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the pickup service (e.g., `"Access point"`). Always present.',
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
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
        'Identifies what kind of resource this is. Value: the fixed string "content#posCustomBatchResponse".',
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
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
        'Identifies what kind of resource this is. Value: the fixed string "content#posInventoryResponse".',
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
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
        'Identifies what kind of resource this is. Value: the fixed string "content#posListResponse".',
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
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
        'Identifies what kind of resource this is. Value: the fixed string "content#posSaleResponse".',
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
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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

export const ProductAspectSchema = Schema.Struct({
  aspectName: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
  destinationName: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
  intention: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
})

export type ProductAspect = Schema.Schema.Type<typeof ProductAspectSchema>

export const ProductDestinationSchema = Schema.Struct({
  destinationName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the destination.' }),
  ),
  intention: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Whether the destination is required, excluded or should be validated. Acceptable values are: - "`default`" - "`excluded`" - "`optional`" - "`required`" ',
    }),
  ),
})

export type ProductDestination = Schema.Schema.Type<typeof ProductDestinationSchema>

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
        'The numeric ID of a location that the shipping rate applies to as defined in the AdWords API.',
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
        'The numeric ID of a location that the tax rate applies to as defined in the AdWords API.',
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
  additionalProductTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Additional categories of the item (formatted as in products data specification).',
    }),
  ),
  adult: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Should be set to true if the item is targeted towards adults.',
    }),
  ),
  adwordsGrouping: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
    }),
  ),
  adwordsLabels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Similar to adwords_grouping, but only works on CPC.',
    }),
  ),
  adwordsRedirect: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
    }),
  ),
  ageGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Target age group of the item. Acceptable values are: - "`adult`" - "`infant`" - "`kids`" - "`newborn`" - "`toddler`" - "`youngAdult`" ',
    }),
  ),
  aspects: Schema.optionalKey(
    Schema.Array(ProductAspectSchema).annotate({ description: 'Deprecated. Do not use.' }),
  ),
  availability: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Availability status of the item. Acceptable values are: - "`in stock`" - "`out of stock`" - "`preorder`" ',
    }),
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
    Schema.String.annotate({
      description:
        'Condition or state of the item. Acceptable values are: - "`new`" - "`refurbished`" - "`used`" ',
    }),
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
        'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (e.g., `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
    }),
  ),
  customGroups: Schema.optionalKey(
    Schema.Array(CustomGroupSchema).annotate({
      description: 'A list of custom (merchant-provided) custom attribute groups.',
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
  destinations: Schema.optionalKey(
    Schema.Array(ProductDestinationSchema).annotate({
      description: 'Specifies the intended destinations for the product.',
    }),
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
      description:
        'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
    }),
  ),
  expirationDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
    }),
  ),
  gender: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Target gender of the item. Acceptable values are: - "`female`" - "`male`" - "`unisex`" ',
    }),
  ),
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
        'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product is of the form channel:contentLanguage: targetCountry: offerId.',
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
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: "URL directly linking to your item's page on your website.",
    }),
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
      description:
        'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
    }),
  ),
  maxHandlingTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Maximal product handling time (in business days).' }),
  ),
  minEnergyEfficiencyClass: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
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
  onlineOnly: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Deprecated.' })),
  pattern: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's pattern (e.g. polka dots)." }),
  ),
  price: Schema.optionalKey(PriceSchema.annotate({ description: 'Price of the item.' })),
  productType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Your category of the item (formatted as in products data specification).',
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
      description:
        'Date range during which the item is on sale (see products data specification ).',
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
  sizeSystem: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'System in which the size is specified. Recommended for apparel items. Acceptable values are: - "`AU`" - "`BR`" - "`CN`" - "`DE`" - "`EU`" - "`FR`" - "`IT`" - "`JP`" - "`MEX`" - "`UK`" - "`US`" ',
    }),
  ),
  sizeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The cut of the item. Recommended for apparel items. Acceptable values are: - "`big and tall`" - "`maternity`" - "`oversize`" - "`petite`" - "`plus`" - "`regular`" ',
    }),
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
        'The source of the offer, i.e., how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
    }),
  ),
  targetCountry: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The CLDR territory code for the item.' }),
  ),
  taxes: Schema.optionalKey(
    Schema.Array(ProductTaxSchema).annotate({ description: 'Tax information.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the item.' })),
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
  validatedDestinations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Deprecated. The read-only list of intended destinations which passed validation.',
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({ description: 'Read-only warnings.' }),
  ),
}).annotate({
  description:
    ' Required product attributes are primarily defined by the products data specification. See the Products Data Specification Help Center article for information. Product data. After inserting, updating, or deleting a product, it may take several minutes before changes take effect.',
})

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const ProductStatusDataQualityIssueSchema = Schema.Struct({
  destination: Schema.optionalKey(Schema.String),
  detail: Schema.optionalKey(Schema.String),
  fetchStatus: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(Schema.String),
  severity: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.String),
  valueOnLandingPage: Schema.optionalKey(Schema.String),
  valueProvided: Schema.optionalKey(Schema.String),
})

export type ProductStatusDataQualityIssue = Schema.Schema.Type<
  typeof ProductStatusDataQualityIssueSchema
>

export const ProductStatusDestinationStatusSchema = Schema.Struct({
  approvalPending: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the approval status might change due to further processing.',
    }),
  ),
  approvalStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The destination\'s approval status. Acceptable values are: - "`approved`" - "`disapproved`" ',
    }),
  ),
  destination: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the destination' }),
  ),
  intention: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provided for backward compatibility only. Always set to "required". Acceptable values are: - "`default`" - "`excluded`" - "`optional`" - "`required`" ',
    }),
  ),
})

export type ProductStatusDestinationStatus = Schema.Schema.Type<
  typeof ProductStatusDestinationStatusSchema
>

export const ProductStatusItemLevelIssueSchema = Schema.Struct({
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
  dataQualityIssues: Schema.optionalKey(
    Schema.Array(ProductStatusDataQualityIssueSchema).annotate({
      description: 'DEPRECATED - never populated',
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
  product: Schema.optionalKey(
    ProductSchema.annotate({ description: 'Product data after applying all the join inputs.' }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the product for which status is reported.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the product.' })),
}).annotate({
  description:
    'The status of a product, i.e., information about a product computed asynchronously.',
})

export type ProductStatus = Schema.Schema.Type<typeof ProductStatusSchema>

export const ProductsCustomBatchRequestEntrySchema = Schema.Struct({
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
      description:
        'The method of the batch entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" ',
    }),
  ),
  product: Schema.optionalKey(
    ProductSchema.annotate({
      description: 'The product to insert. Only required if the method is `insert`.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the product to get or delete. Only defined if the method is `get` or `delete`.',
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
      description: 'A list of errors defined if and only if the request failed.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#productsCustomBatchResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#productsListResponse".',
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
  includeAttributes: Schema.optionalKey(Schema.Boolean),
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
    ErrorsSchema.annotate({ description: 'A list of errors, if the request failed.' }),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#productstatusesCustomBatchResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#productstatusesListResponse".',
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
        'A percentage of the price represented as a number in decimal notation (e.g., `"5.4"`). Can only be set if all other fields are not set.',
    }),
  ),
  subtableName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of a subtable. Can only be set in table cells (i.e., not for single values), and only if all other fields are not set.',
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
        'The value of the rate group (e.g. flat rate $10). Can only be set if `mainTable` and `subtables` are not set.',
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
        'The carrier-service pair delivering items to collection points. The list of supported pickup services can be retrieved via the `getSupportedPickupServices` method. Required if and only if the service delivery type is `pickup`.',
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
      description: 'A list of errors defined if, and only if, the request failed.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsCustomBatchResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsGetSupportedCarriersResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsGetSupportedHolidaysResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsGetSupportedPickupServicesResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsListResponse".',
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
      dryRun: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(AccountsCustomBatchRequestSchema),
  response: Schema.toStandardSchemaV1(AccountsCustomBatchResponseSchema),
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
      dryRun: Schema.optionalKey(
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
      dryRun: Schema.optionalKey(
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
      dryRun: Schema.optionalKey(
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

export const postOrdersBatchHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OrdersCustomBatchRequestSchema),
  response: Schema.toStandardSchemaV1(OrdersCustomBatchResponseSchema),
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
      dryRun: Schema.optionalKey(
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
      dryRun: Schema.optionalKey(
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
      includeAttributes: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(ProductstatusesCustomBatchRequestSchema),
  response: Schema.toStandardSchemaV1(ProductstatusesCustomBatchResponseSchema),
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
      dryRun: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(ShippingsettingsCustomBatchRequestSchema),
  response: Schema.toStandardSchemaV1(ShippingsettingsCustomBatchResponseSchema),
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
      dryRun: Schema.optionalKey(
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
      dryRun: Schema.optionalKey(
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
      dryRun: Schema.optionalKey(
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
      dryRun: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(AccountTaxSchema),
  response: Schema.toStandardSchemaV1(AccountTaxSchema),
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
      dryRun: Schema.optionalKey(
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
      dryRun: Schema.optionalKey(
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
      dryRun: Schema.optionalKey(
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
      dryRun: Schema.optionalKey(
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
      language: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatafeedStatusSchema),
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
      dryRun: Schema.optionalKey(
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
      createdEndDate: Schema.optionalKey(Schema.String),
      createdStartDate: Schema.optionalKey(Schema.String),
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
    }),
  ),
  response: Schema.toStandardSchemaV1(OrderreturnsListResponseSchema),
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

export const postMerchantIdOrdersOrderIdRefundHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OrdersRefundRequestSchema),
  response: Schema.toStandardSchemaV1(OrdersRefundResponseSchema),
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

export const postMerchantIdOrdersOrderIdReturnLineItemHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OrdersReturnLineItemRequestSchema),
  response: Schema.toStandardSchemaV1(OrdersReturnLineItemResponseSchema),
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
      dryRun: Schema.optionalKey(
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
      dryRun: Schema.optionalKey(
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
      dryRun: Schema.optionalKey(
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
      dryRun: Schema.optionalKey(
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
      includeInvalidInsertedItems: Schema.optionalKey(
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
      dryRun: Schema.optionalKey(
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
      dryRun: Schema.optionalKey(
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
      includeAttributes: Schema.optionalKey(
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
      includeInvalidInsertedItems: Schema.optionalKey(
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
      includeAttributes: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(ProductStatusSchema),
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
      dryRun: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(ShippingSettingsSchema),
  response: Schema.toStandardSchemaV1(ShippingSettingsSchema),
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
