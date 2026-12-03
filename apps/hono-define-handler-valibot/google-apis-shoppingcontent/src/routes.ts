import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccountAdwordsLinkSchema = v.partial(
  v.object({
    adwordsId: v.pipe(v.string(), v.description('Customer ID of the AdWords account.')),
    status: v.pipe(
      v.string(),
      v.description(
        'Status of the link between this Merchant Center account and the AdWords account. Upon retrieval, it represents the actual status of the link and can be either `active` if it was approved in Google AdWords or `pending` if it\'s pending approval. Upon insertion, it represents the *intended* status of the link. Re-uploading a link with status `active` when it\'s still pending or with status `pending` when it\'s already active will have no effect: the status will remain unchanged. Re-uploading a link with deprecated status `inactive` is equivalent to not submitting the link at all and will delete the link if it was active or cancel the link request if it was pending. Acceptable values are: - "`active`" - "`pending`" ',
      ),
    ),
  }),
)

export type AccountAdwordsLink = v.InferOutput<typeof AccountAdwordsLinkSchema>

export const AccountAddressSchema = v.partial(
  v.object({
    country: v.pipe(
      v.string(),
      v.description(
        'CLDR country code (e.g. "US"). This value cannot be set for a sub-account of an MCA. All MCA sub-accounts inherit the country of their parent MCA.',
      ),
    ),
    locality: v.pipe(
      v.string(),
      v.description(
        'City, town or commune. May also include dependent localities or sublocalities (e.g. neighborhoods or suburbs).',
      ),
    ),
    postalCode: v.pipe(v.string(), v.description('Postal code or ZIP (e.g. "94043").')),
    region: v.pipe(
      v.string(),
      v.description(
        'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
      ),
    ),
    streetAddress: v.pipe(v.string(), v.description('Street-level part of the address.')),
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
    address: v.pipe(AccountAddressSchema, v.description('The address of the business.')),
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
    phoneNumber: v.pipe(v.string(), v.description('The phone number of the business.')),
  }),
)

export type AccountBusinessInformation = v.InferOutput<typeof AccountBusinessInformationSchema>

export const AccountGoogleMyBusinessLinkSchema = v.partial(
  v.object({
    gmbEmail: v.pipe(
      v.string(),
      v.description(
        'The GMB email address of which a specific account within a GMB account. A sample account within a GMB account could be a business account with set of locations, managed under the GMB account.',
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'Status of the link between this Merchant Center account and the GMB account. Acceptable values are: - "`active`" - "`pending`" ',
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
      adultContent: v.pipe(
        v.boolean(),
        v.description('Indicates whether the merchant sells adult content.'),
      ),
      adwordsLinks: v.pipe(
        v.array(AccountAdwordsLinkSchema),
        v.description(
          'List of linked AdWords accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the AdWords interface or through the AdWords API. To delete an active link, or to cancel a link request, remove it from the list.',
        ),
      ),
      businessInformation: v.pipe(
        AccountBusinessInformationSchema,
        v.description('The business information of the account.'),
      ),
      googleMyBusinessLink: v.pipe(
        AccountGoogleMyBusinessLinkSchema,
        v.description(
          'The GMB account which is linked or in the process of being linked with the Merchant Center account.',
        ),
      ),
      id: v.pipe(v.string(), v.description('Required for update. Merchant Center account ID.')),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#account`"',
        ),
      ),
      name: v.pipe(v.string(), v.description('Required. Display name for the account.')),
      reviewsUrl: v.pipe(
        v.string(),
        v.description('[DEPRECATED] This field is never returned and will be ignored if provided.'),
      ),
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
          'List of linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
        ),
      ),
    }),
  ),
  v.description(
    'Account data. After the creation of a new account it may take a few minutes before it is fully operational. The methods delete, insert, and update require the admin role.',
  ),
)

export type Account = v.InferOutput<typeof AccountSchema>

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

export const AccountStatusExampleItemSchema = v.partial(
  v.object({
    itemId: v.string(),
    link: v.string(),
    submittedValue: v.string(),
    title: v.string(),
    valueOnLandingPage: v.string(),
  }),
)

export type AccountStatusExampleItem = v.InferOutput<typeof AccountStatusExampleItemSchema>

export const AccountStatusDataQualityIssueSchema = v.partial(
  v.object({
    country: v.string(),
    destination: v.string(),
    detail: v.string(),
    displayedValue: v.string(),
    exampleItems: v.array(AccountStatusExampleItemSchema),
    id: v.string(),
    lastChecked: v.string(),
    location: v.string(),
    numItems: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
    severity: v.pipe(
      v.string(),
      v.description(' Acceptable values are: - "`critical`" - "`error`" - "`suggestion`" '),
    ),
    submittedValue: v.string(),
  }),
)

export type AccountStatusDataQualityIssue = v.InferOutput<
  typeof AccountStatusDataQualityIssueSchema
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
      dataQualityIssues: v.pipe(
        v.array(AccountStatusDataQualityIssueSchema),
        v.description('DEPRECATED - never populated.'),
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
    'The status of an account, i.e., information about its products, which is computed offline and not returned immediately at insertion time.',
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
  v.description('Tax calculation rule to apply in a state or province (USA only).'),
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
          'Identifies what kind of resource this is. Value: the fixed string "content#accountTax".',
        ),
      ),
      rules: v.pipe(
        v.array(AccountTaxTaxRuleSchema),
        v.description(
          'Tax rules. Updating the tax rules will enable US taxes (not reversible). Defining no rules is equivalent to not charging tax at all.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#accountsAuthInfoResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#accountsClaimWebsiteResponse".',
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
        'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" ',
      ),
    ),
    linkedAccountId: v.pipe(v.string(), v.description('The ID of the linked account.')),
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
        v.description('A list of errors defined if and only if the request failed.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountsCustomBatchResponseEntry`"',
        ),
      ),
      linkStatus: v.pipe(
        v.string(),
        v.description(
          'Deprecated. This field is never set. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#accountsCustomBatchResponse".',
      ),
    ),
  }),
)

export type AccountsCustomBatchResponse = v.InferOutput<typeof AccountsCustomBatchResponseSchema>

export const AccountsLinkRequestSchema = v.partial(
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
        'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" ',
      ),
    ),
    linkedAccountId: v.pipe(v.string(), v.description('The ID of the linked account.')),
  }),
)

export type AccountsLinkRequest = v.InferOutput<typeof AccountsLinkRequestSchema>

export const AccountsLinkResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "content#accountsLinkResponse".',
      ),
    ),
  }),
)

export type AccountsLinkResponse = v.InferOutput<typeof AccountsLinkResponseSchema>

export const AccountsListResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "content#accountsListResponse".',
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
        v.description('A list of errors defined if and only if the request failed.'),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#accountstatusesCustomBatchResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#accountstatusesListResponse".',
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
        v.description('A list of errors defined if and only if the request failed.'),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#accounttaxCustomBatchResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#accounttaxListResponse".',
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
        'Required. City, town or commune. May also include dependent localities or sublocalities (e.g. neighborhoods or suburbs).',
      ),
    ),
    country: v.pipe(
      v.string(),
      v.description(
        'Required. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml)(e.g. "US").',
      ),
    ),
    postalCode: v.pipe(
      v.string(),
      v.description('Required. Postal code or ZIP (e.g. "94043"). Required.'),
    ),
    streetAddress: v.pipe(v.string(), v.description('Street-level part of the address.')),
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
    pretax: v.pipe(PriceSchema, v.description('[required] Value before taxes.')),
    tax: v.pipe(PriceSchema, v.description('[required] Tax value.')),
  }),
)

export type Amount = v.InferOutput<typeof AmountSchema>

export const BusinessDayConfigSchema = v.partial(
  v.object({
    businessDays: v.pipe(
      v.array(v.string()),
      v.description('Regular business days, such as \'"monday"\'. May not be empty.'),
    ),
  }),
)

export type BusinessDayConfig = v.InferOutput<typeof BusinessDayConfigSchema>

export const CarrierRateSchema = v.partial(
  v.object({
    carrierName: v.pipe(
      v.string(),
      v.description(
        'Carrier service, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved via the `getSupportedCarriers` method. Required.',
      ),
    ),
    carrierService: v.pipe(
      v.string(),
      v.description(
        'Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved via the `getSupportedCarriers` method. Required.',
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
      v.description('The CLDR country code of the carrier (e.g., "US"). Always present.'),
    ),
    eddServices: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of services supported for EDD (Estimated Delivery Date) calculation. This is the list of valid values for WarehouseBasedDeliveryTime.carrierService.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the carrier (e.g., `"UPS"`). Always present.'),
    ),
    services: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of supported services (e.g., `"ground"`) for that carrier. Contains at least one service. This is the list of valid values for CarrierRate.carrierService.',
      ),
    ),
  }),
)

export type CarriersCarrier = v.InferOutput<typeof CarriersCarrierSchema>

export const CustomAttributeSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the attribute. Underscores will be replaced by spaces upon insertion.',
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of the attribute. Acceptable values are: - "`boolean`" - "`datetimerange`" - "`float`" - "`group`" - "`int`" - "`price`" - "`text`" - "`time`" - "`url`" ',
      ),
    ),
    unit: v.pipe(
      v.string(),
      v.description(
        'Free-form unit of the attribute. Unit can only be used for values of type int, float, or price.',
      ),
    ),
    value: v.pipe(v.string(), v.description('The value of the attribute.')),
  }),
)

export type CustomAttribute = v.InferOutput<typeof CustomAttributeSchema>

export const CustomGroupSchema = v.partial(
  v.object({
    attributes: v.pipe(v.array(CustomAttributeSchema), v.description('The sub-attributes.')),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the group. Underscores will be replaced by spaces upon insertion.',
      ),
    ),
  }),
)

export type CustomGroup = v.InferOutput<typeof CustomGroupSchema>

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
        'Timezone identifier for the cutoff time. A list of identifiers can be found in the AdWords API documentation. E.g. "Europe/Zurich". Required.',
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
        v.description('Time zone used for schedule. UTC by default. E.g., "America/Los_Angeles".'),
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
        'The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
      ),
    ),
    excludedDestinations: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of destinations to exclude for this target (corresponds to unchecked check boxes in Merchant Center).',
      ),
    ),
    includedDestinations: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`. List of supported destinations (if available to the account): - DisplayAds - Shopping - ShoppingActions - SurfacesAcrossGoogle ',
      ),
    ),
    language: v.pipe(
      v.string(),
      v.description(
        'The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targets[].country`.',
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
      contentLanguage: v.pipe(
        v.string(),
        v.description(
          '[DEPRECATED] Please use targets[].language instead. The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targetCountry`.',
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
      intendedDestinations: v.pipe(
        v.array(v.string()),
        v.description(
          '[DEPRECATED] Please use targets[].includedDestinations instead. The list of intended destinations (corresponds to checked check boxes in Merchant Center).',
        ),
      ),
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
      targetCountry: v.pipe(
        v.string(),
        v.description(
          '[DEPRECATED] Please use targets[].country instead. The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
        ),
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
        v.description('The code of the error, e.g., "validation/invalid_value".'),
      ),
      count: v.pipe(
        v.string(),
        v.description('The number of occurrences of the error in the feed.'),
      ),
      examples: v.pipe(
        v.array(DatafeedStatusExampleSchema),
        v.description('A list of example occurrences of the error, grouped by product.'),
      ),
      message: v.pipe(v.string(), v.description('The error message, e.g., "Invalid price".')),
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
    'The status of a datafeed, i.e., the result of the last retrieval of the datafeed computed asynchronously when the feed processing is finished.',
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
        v.description('A list of errors defined if and only if the request failed.'),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#datafeedsCustomBatchResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#datafeedsFetchNowResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#datafeedsListResponse".',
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
          'The country for which to get the datafeed status. If this parameter is provided then language must also be provided. Note that for multi-target datafeeds this parameter is required.',
        ),
      ),
      datafeedId: v.pipe(v.string(), v.description('The ID of the data feed to get.')),
      language: v.pipe(
        v.string(),
        v.description(
          'The language for which to get the datafeed status. If this parameter is provided then country must also be provided. Note that for multi-target datafeeds this parameter is required.',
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
        v.description('A list of errors defined if and only if the request failed.'),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#datafeedstatusesCustomBatchResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#datafeedstatusesListResponse".',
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

export const HolidayCutoffSchema = v.partial(
  v.object({
    deadlineDate: v.pipe(
      v.string(),
      v.description(
        'Date of the order deadline, in ISO 8601 format. E.g. "2016-11-29" for 29th November 2016. Required.',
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
        'Timezone identifier for the deadline hour. A list of identifiers can be found in the AdWords API documentation. E.g. "Europe/Zurich". Required.',
      ),
    ),
    holidayId: v.pipe(v.string(), v.description('Unique identifier for the holiday. Required.')),
    visibleFromDate: v.pipe(
      v.string(),
      v.description(
        'Date on which the deadline will become visible to consumers in ISO 8601 format. E.g. "2016-10-31" for 31st October 2016. Required.',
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
        'Required. Carrier, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved via the `listSupportedCarriers` method.',
      ),
    ),
    carrierService: v.pipe(
      v.string(),
      v.description(
        'Required. Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved via the `listSupportedCarriers` method. The name of the service must be in the eddSupportedServices list.',
      ),
    ),
    originAdministrativeArea: v.pipe(v.string(), v.description("Shipping origin's state.")),
    originCity: v.pipe(v.string(), v.description("Shipping origin's city.")),
    originCountry: v.pipe(
      v.string(),
      v.description(
        "Shipping origin's country represented as a [CLDR territory code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml).",
      ),
    ),
    originPostalCode: v.pipe(v.string(), v.description('Shipping origin.')),
    originStreetAddress: v.pipe(v.string(), v.description("Shipping origin's street address")),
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
        'Maximum number of business days that is spent in transit. 0 means same day delivery, 1 means next day delivery. Must be greater than or equal to `minTransitTimeInDays`.',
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
        'Minimum number of business days that is spent in transit. 0 means same day delivery, 1 means next day delivery. Either `{min,max}TransitTimeInDays` or `transitTimeTable` must be set, but not both.',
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

export const GmbAccountsGmbAccountSchema = v.partial(
  v.object({
    email: v.pipe(v.string(), v.description('The email which identifies the GMB account.')),
    listingCount: v.pipe(v.string(), v.description('Number of listings under this account.')),
    name: v.pipe(v.string(), v.description('The name of the GMB account.')),
    type: v.pipe(v.string(), v.description('The type of the GMB account (User or Business).')),
  }),
)

export type GmbAccountsGmbAccount = v.InferOutput<typeof GmbAccountsGmbAccountSchema>

export const GmbAccountsSchema = v.partial(
  v.object({
    accountId: v.pipe(v.string(), v.description('The ID of the Merchant Center account.')),
    gmbAccounts: v.pipe(
      v.array(GmbAccountsGmbAccountSchema),
      v.description('A list of GMB accounts which are available to the merchant.'),
    ),
  }),
)

export type GmbAccounts = v.InferOutput<typeof GmbAccountsSchema>

export const LocationIdSetSchema = v.partial(
  v.object({
    locationIds: v.pipe(
      v.array(v.string()),
      v.description(
        'A non-empty list of location IDs. They must all be of the same location type (e.g., state).',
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
        'The CLDR territory code of the country in which the holiday is available. E.g. "US", "DE", "GB". A holiday cutoff can only be configured in a shipping settings service with matching delivery country. Always present.',
      ),
    ),
    date: v.pipe(
      v.string(),
      v.description(
        'Date of the holiday, in ISO 8601 format. E.g. "2016-12-25" for Christmas 2016. Always present.',
      ),
    ),
    deliveryGuaranteeDate: v.pipe(
      v.string(),
      v.description(
        'Date on which the order has to arrive at the customer\'s, in ISO 8601 format. E.g. "2016-12-24" for 24th December 2016. Always present.',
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

export const PromotionSchema = v.partial(
  v.object({
    promotionAmount: v.pipe(
      AmountSchema,
      v.description(
        '[required] Amount of the promotion. The values here are the promotion applied to the unit price pretax and to the total of the tax amounts.',
      ),
    ),
    promotionId: v.pipe(v.string(), v.description('[required] ID of the promotion.')),
  }),
)

export type Promotion = v.InferOutput<typeof PromotionSchema>

export const InvoiceSummarySchema = v.partial(
  v.object({
    additionalChargeSummaries: v.pipe(
      v.array(InvoiceSummaryAdditionalChargeSummarySchema),
      v.description('Summary of the total amounts of the additional charges.'),
    ),
    customerBalance: v.pipe(AmountSchema, v.description('Deprecated.')),
    googleBalance: v.pipe(AmountSchema, v.description('Deprecated.')),
    merchantBalance: v.pipe(AmountSchema, v.description('Deprecated.')),
    productTotal: v.pipe(AmountSchema, v.description('[required] Total price for the product.')),
    promotionSummaries: v.pipe(v.array(PromotionSchema), v.description('Deprecated.')),
  }),
)

export type InvoiceSummary = v.InferOutput<typeof InvoiceSummarySchema>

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
    country: v.pipe(v.string(), v.description('Required. CLDR country code (e.g. "US").')),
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
      v.description('The GMB account. Required only for RequestGmbAccess.'),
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
    gmbAccounts: v.pipe(GmbAccountsSchema, v.description('The list of accessible GMB accounts.')),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsCustomBatchResponse".',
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
      v.description('A list of GMB accounts which are available to the merchant.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsGetAccessibleGmbAccountsResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsListPosDataProvidersResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsListResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsRequestGmbAccessResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsRequestInventoryVerificationResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsSetInventoryVerificationContactResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsSetPosDataProviderResponse".',
      ),
    ),
  }),
)

export type LiasettingsSetPosDataProviderResponse = v.InferOutput<
  typeof LiasettingsSetPosDataProviderResponseSchema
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
    channel: v.pipe(
      v.string(),
      v.description(
        'The item\'s channel (online or local). Acceptable values are: - "`local`" - "`online`" ',
      ),
    ),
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
      v.description('The CLDR territory // code of the target country of the product.'),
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
    merchantReturnReason: v.pipe(
      RefundReasonSchema,
      v.description('The reason that merchant chooses to accept a return item.'),
    ),
    product: v.pipe(
      OrderLineItemProductSchema,
      v.description('Product data from the time of the order placement.'),
    ),
    returnShipmentIds: v.pipe(
      v.array(v.string()),
      v.description('IDs of the return shipments that this return item belongs to.'),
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
        'Type of the return method. Acceptable values are: - "`byMail`" - "`contactCustomerSupport`" - "`returnless`" ',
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
    email: v.pipe(v.string(), v.description('Deprecated.')),
    explicitMarketingPreference: v.pipe(
      v.boolean(),
      v.description('Deprecated. Please use marketingRightsInfo instead.'),
    ),
    fullName: v.pipe(v.string(), v.description('Full name of the customer.')),
    invoiceReceivingEmail: v.pipe(
      v.string(),
      v.description(
        'Email address for the merchant to send value-added tax or invoice documentation of the order. Only the last document sent is made available to the customer. For more information, see About automated VAT invoicing for Buy on Google.',
      ),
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

export const OrderAddressSchema = v.partial(
  v.object({
    country: v.pipe(v.string(), v.description('CLDR country code (e.g. "US").')),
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
        'City, town or commune. May also include dependent localities or sublocalities (e.g. neighborhoods or suburbs).',
      ),
    ),
    postalCode: v.pipe(v.string(), v.description('Postal Code or ZIP (e.g. "94043").')),
    recipientName: v.pipe(v.string(), v.description('Name of the recipient.')),
    region: v.pipe(
      v.string(),
      v.description(
        'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
      ),
    ),
    streetAddress: v.pipe(v.array(v.string()), v.description('Street-level part of the address.')),
  }),
)

export type OrderAddress = v.InferOutput<typeof OrderAddressSchema>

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
        'The reason for the cancellation. Orders that are canceled with a noInventory reason will lead to the removal of the product from Buy on Google until you make an update to that product. This will not affect your Shopping ads. Acceptable values are: - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`customerCanceled`" - "`customerInitiatedCancel`" - "`customerSupportRequested`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceError`" - "`returnRefundAbuse`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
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
        'Product data as seen by customer from the time of the order placement. Note that certain attributes values (e.g. title or gtin) might be reformatted and no longer match values submitted via product feed.',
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

export const OrderPaymentMethodSchema = v.partial(
  v.object({
    billingAddress: v.pipe(OrderAddressSchema, v.description('The billing address.')),
    expirationMonth: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The card expiration month (January = 1, February = 2 etc.).'),
    ),
    expirationYear: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The card expiration year (4-digit, e.g. 2015).'),
    ),
    lastFourDigits: v.pipe(v.string(), v.description('The last four digits of the card number.')),
    phoneNumber: v.pipe(v.string(), v.description('The billing phone number.')),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of instrument. Acceptable values are: - "`AMEX`" - "`DISCOVER`" - "`JCB`" - "`MASTERCARD`" - "`UNIONPAY`" - "`VISA`" - "``" ',
      ),
    ),
  }),
)

export type OrderPaymentMethod = v.InferOutput<typeof OrderPaymentMethodSchema>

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
  }),
)

export type OrderPickupDetails = v.InferOutput<typeof OrderPickupDetailsSchema>

export const OrderLegacyPromotionBenefitSchema = v.partial(
  v.object({
    discount: v.pipe(
      PriceSchema,
      v.description('The discount in the order price when the promotion is applied.'),
    ),
    offerIds: v.pipe(
      v.array(v.string()),
      v.description(
        'The OfferId(s) that were purchased in this order and map to this specific benefit of the promotion.',
      ),
    ),
    subType: v.pipe(
      v.string(),
      v.description(
        'Further describes the benefit of the promotion. Note that we will expand on this enumeration as we support new promotion sub-types. Acceptable values are: - "`buyMGetMoneyOff`" - "`buyMGetNMoneyOff`" - "`buyMGetNPercentOff`" - "`buyMGetPercentOff`" - "`freeGift`" - "`freeGiftWithItemId`" - "`freeGiftWithValue`" - "`freeOvernightShipping`" - "`freeShipping`" - "`freeTwoDayShipping`" - "`moneyOff`" - "`percentageOff`" - "`rewardPoints`" - "`salePrice`" ',
      ),
    ),
    taxImpact: v.pipe(
      PriceSchema,
      v.description('The impact on tax when the promotion is applied.'),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'Describes whether the promotion applies to products (e.g. 20% off) or to shipping (e.g. Free Shipping). Acceptable values are: - "`product`" - "`shipping`" ',
      ),
    ),
  }),
)

export type OrderLegacyPromotionBenefit = v.InferOutput<typeof OrderLegacyPromotionBenefitSchema>

export const OrderLegacyPromotionSchema = v.partial(
  v.object({
    benefits: v.array(OrderLegacyPromotionBenefitSchema),
    effectiveDates: v.pipe(
      v.string(),
      v.description(
        'The date and time frame when the promotion is active and ready for validation review. Note that the promotion live time may be delayed for a few hours due to the validation review. Start date and end date are separated by a forward slash (/). The start date is specified by the format (YYYY-MM-DD), followed by the letter ?T?, the time of the day when the sale starts (in Greenwich Mean Time, GMT), followed by an expression of the time zone for the sale. The end date is in the same format.',
      ),
    ),
    genericRedemptionCode: v.pipe(
      v.string(),
      v.description(
        'Optional. The text code that corresponds to the promotion when applied on the retailer?s website.',
      ),
    ),
    id: v.pipe(v.string(), v.description('The unique ID of the promotion.')),
    longTitle: v.pipe(v.string(), v.description('The full title of the promotion.')),
    productApplicability: v.pipe(
      v.string(),
      v.description(
        'Whether the promotion is applicable to all products or only specific products. Acceptable values are: - "`allProducts`" - "`specificProducts`" ',
      ),
    ),
    redemptionChannel: v.pipe(
      v.string(),
      v.description(
        'Indicates that the promotion is valid online. Acceptable values are: - "`online`" ',
      ),
    ),
  }),
)

export type OrderLegacyPromotion = v.InferOutput<typeof OrderLegacyPromotionSchema>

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
        'The phone number of the carrier fulfilling the delivery. The phone number is formatted as the international notation in ITU-T Recommendation E.123 (e.g., "+41 44 668 1800").',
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
        'The carrier handling the shipment. For supported carriers, Google includes the carrier name and tracking URL in emails to customers. For select supported carriers, Google also automatically updates the shipment status based on the provided shipment ID. *Note:* You can also use unsupported carriers, but emails to customers will not include the carrier name or tracking URL, and there will be no automatic order status updates. Supported carriers for US are: - "`ups`" (United Parcel Service) *automatic status updates* - "`usps`" (United States Postal Service) *automatic status updates* - "`fedex`" (FedEx) *automatic status updates * - "`dhl`" (DHL eCommerce) *automatic status updates* (US only) - "`ontrac`" (OnTrac) *automatic status updates * - "`dhl express`" (DHL Express) - "`deliv`" (Deliv) - "`dynamex`" (TForce) - "`lasership`" (LaserShip) - "`mpx`" (Military Parcel Xpress) - "`uds`" (United Delivery Service) - "`efw`" (Estes Forwarding Worldwide) - "`jd logistics`" (JD Logistics) - "`yunexpress`" (YunExpress) - "`china post`" (China Post) - "`china ems`" (China Post Express Mail Service) - "`singapore post`" (Singapore Post) - "`pos malaysia`" (Pos Malaysia) - "`postnl`" (PostNL) - "`ptt`" (PTT Turkish Post) - "`eub`" (ePacket) - "`chukou1`" (Chukou1 Logistics) - "`bestex`" (Best Express) - "`canada post`" (Canada Post) - "`purolator`" (Purolator) - "`canpar`" (Canpar) - "`india post`" (India Post) - "`blue dart`" (Blue Dart) - "`delhivery`" (Delhivery) - "`dtdc`" (DTDC) - "`tpc india`" (TPC India) Supported carriers for FR are: - "`la poste`" (La Poste) *automatic status updates * - "`colissimo`" (Colissimo by La Poste) *automatic status updates* - "`ups`" (United Parcel Service) *automatic status updates * - "`chronopost`" (Chronopost by La Poste) - "`gls`" (General Logistics Systems France) - "`dpd`" (DPD Group by GeoPost) - "`bpost`" (Belgian Post Group) - "`colis prive`" (Colis Privé) - "`boxtal`" (Boxtal) - "`geodis`" (GEODIS) - "`tnt`" (TNT) - "`db schenker`" (DB Schenker) - "`aramex`" (Aramex) ',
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
      channelType: v.pipe(
        v.string(),
        v.description(
          'Deprecated. Acceptable values are: - "`googleExpress`" - "`purchasesOnGoogle`" ',
        ),
      ),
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
      netAmount: v.pipe(
        PriceSchema,
        v.description(
          'The net amount for the order. For example, if an order was originally for a grand total of $100 and a refund was issued for $20, the net amount will be $80.',
        ),
      ),
      paymentMethod: v.pipe(
        OrderPaymentMethodSchema,
        v.description('The details of the payment method.'),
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
        v.array(OrderLegacyPromotionSchema),
        v.description(
          'The details of the merchant provided promotions applied to the order. To determine which promotions apply to which products, check the `Promotions[].Benefits[].OfferIds` field against the `LineItems[].Product.OfferId` field for each promotion. If a promotion is applied to more than 1 `offerId`, divide the discount value by the number of affected offers to determine how much discount to apply to each `offerId`. Examples: 1. To calculate the line item level discount for a single specific item: For each promotion, subtract the `Promotions[].Benefits[].Discount.value` amount from the `LineItems[].Price.value`. 2. To calculate the line item level discount for multiple quantity of a specific item: For each promotion, divide the `Promotions[].Benefits[].Discount.value` by the quantity of products and substract it from `LineItems[].Product.Price.value` for each quantity item. Only 1 promotion can be applied to an offerId in a given order. To refund an item which had a promotion applied to it, make sure to refund the amount after first subtracting the promotion discount from the item price. More details about the program are here.',
        ),
      ),
      refunds: v.pipe(v.array(OrderRefundSchema), v.description('Refunds for the order.')),
      shipments: v.pipe(v.array(OrderShipmentSchema), v.description('Shipments of the order.')),
      shippingCost: v.pipe(PriceSchema, v.description('The total cost of shipping for all items.')),
      shippingCostTax: v.pipe(PriceSchema, v.description('The tax for the total shipping cost.')),
      shippingOption: v.pipe(
        v.string(),
        v.description(
          'Deprecated. Shipping details are provided with line items instead. Acceptable values are: - "`economy`" - "`expedited`" - "`oneDay`" - "`sameDay`" - "`standard`" - "`twoDay`" ',
        ),
      ),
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
    productAmount: v.pipe(AmountSchema, v.description('Total amount for the items.')),
    productAmountWithRemittedTax: v.pipe(
      ProductAmountSchema,
      v.description('Total amount with remitted tax for the items.'),
    ),
    transactionDate: v.pipe(
      v.string(),
      v.description('The date of the transaction, in ISO 8601 format.'),
    ),
  }),
)

export type OrderReportTransaction = v.InferOutput<typeof OrderReportTransactionSchema>

export const UnitInvoiceAdditionalChargeSchema = v.partial(
  v.object({
    additionalChargeAmount: v.pipe(
      AmountSchema,
      v.description('[required] Amount of the additional charge.'),
    ),
    additionalChargePromotions: v.pipe(v.array(PromotionSchema), v.description('Deprecated.')),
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
      v.description('Additional charges for a unit, e.g. shipping costs.'),
    ),
    promotions: v.pipe(v.array(PromotionSchema), v.description('Deprecated.')),
    unitPricePretax: v.pipe(
      PriceSchema,
      v.description('[required] Price of the unit, before applying taxes.'),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#orderinvoicesCreateChargeInvoiceResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#orderinvoicesCreateRefundInvoiceResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#orderreportsListDisbursementsResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#orderreportsListTransactionsResponse".',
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

export const OrderreturnsListResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "content#orderreturnsListResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersAcknowledgeResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersAdvanceTestOrderResponse".',
      ),
    ),
  }),
)

export type OrdersAdvanceTestOrderResponse = v.InferOutput<
  typeof OrdersAdvanceTestOrderResponseSchema
>

export const OrdersCancelLineItemRequestSchema = v.partial(
  v.object({
    amount: v.pipe(
      PriceSchema,
      v.description('Deprecated. Please use amountPretax and amountTax instead.'),
    ),
    amountPretax: v.pipe(
      PriceSchema,
      v.description(
        'Amount to refund for the cancelation. Optional. If not set, Google will calculate the default based on the price and tax of the items involved. The amount must not be larger than the net amount left on the order.',
      ),
    ),
    amountTax: v.pipe(
      PriceSchema,
      v.description(
        'Tax amount that corresponds to cancellation amount in amountPretax. Optional, but if filled, then amountPretax must be set. Calculated automatically if not provided.',
      ),
    ),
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
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCancelLineItemResponse".',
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
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCancelResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCancelTestOrderByCustomerResponse".',
      ),
    ),
  }),
)

export type OrdersCancelTestOrderByCustomerResponse = v.InferOutput<
  typeof OrdersCancelTestOrderByCustomerResponseSchema
>

export const TestOrderCustomerMarketingRightsInfoSchema = v.partial(
  v.object({
    explicitMarketingPreference: v.pipe(
      v.string(),
      v.description(
        'Last know user use selection regards marketing preferences. In certain cases selection might not be known, so this field would be empty. Acceptable values are: - "`denied`" - "`granted`" ',
      ),
    ),
    lastUpdatedTimestamp: v.pipe(
      v.string(),
      v.description(
        "Timestamp when last time marketing preference was updated. Could be empty, if user wasn't offered a selection yet.",
      ),
    ),
  }),
)

export type TestOrderCustomerMarketingRightsInfo = v.InferOutput<
  typeof TestOrderCustomerMarketingRightsInfoSchema
>

export const TestOrderCustomerSchema = v.partial(
  v.object({
    email: v.pipe(
      v.string(),
      v.description(
        'Required. Email address of the customer. Acceptable values are: - "`pog.dwight.schrute@gmail.com`" - "`pog.jim.halpert@gmail.com`" - "`penpog.pam.beesly@gmail.comding`" ',
      ),
    ),
    explicitMarketingPreference: v.pipe(
      v.boolean(),
      v.description('Deprecated. Please use marketingRightsInfo instead.'),
    ),
    fullName: v.pipe(v.string(), v.description('Full name of the customer.')),
    marketingRightsInfo: v.pipe(
      TestOrderCustomerMarketingRightsInfoSchema,
      v.description("Customer's marketing preferences."),
    ),
  }),
)

export type TestOrderCustomer = v.InferOutput<typeof TestOrderCustomerSchema>

export const TestOrderLineItemProductSchema = v.partial(
  v.object({
    brand: v.pipe(v.string(), v.description('Required. Brand of the item.')),
    channel: v.pipe(v.string(), v.description('Deprecated. Acceptable values are: - "`online`" ')),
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
      v.description('Required. The CLDR territory // code of the target country of the product.'),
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
    unitTax: v.pipe(PriceSchema, v.description('Deprecated. Ignored if provided.')),
  }),
)

export type TestOrderLineItem = v.InferOutput<typeof TestOrderLineItemSchema>

export const TestOrderPaymentMethodSchema = v.partial(
  v.object({
    expirationMonth: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The card expiration month (January = 1, February = 2 etc.).'),
    ),
    expirationYear: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The card expiration year (4-digit, e.g. 2015).'),
    ),
    lastFourDigits: v.pipe(v.string(), v.description('The last four digits of the card number.')),
    predefinedBillingAddress: v.pipe(
      v.string(),
      v.description(
        'The billing address. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of instrument. Note that real orders might have different values than the four values accepted by `createTestOrder`. Acceptable values are: - "`AMEX`" - "`DISCOVER`" - "`MASTERCARD`" - "`VISA`" ',
      ),
    ),
  }),
)

export type TestOrderPaymentMethod = v.InferOutput<typeof TestOrderPaymentMethodSchema>

export const TestOrderSchema = v.partial(
  v.object({
    customer: v.pipe(
      TestOrderCustomerSchema,
      v.description('Required. The details of the customer who placed the order.'),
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
    paymentMethod: v.pipe(
      TestOrderPaymentMethodSchema,
      v.description('The details of the payment method.'),
    ),
    predefinedDeliveryAddress: v.pipe(
      v.string(),
      v.description(
        'Required. Identifier of one of the predefined delivery addresses for the delivery. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
      ),
    ),
    predefinedPickupDetails: v.pipe(
      v.string(),
      v.description(
        'Identifier of one of the predefined pickup details. Required for orders containing line items with shipping type `pickup`. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
      ),
    ),
    promotions: v.pipe(
      v.array(OrderLegacyPromotionSchema),
      v.description('Deprecated. Ignored if provided.'),
    ),
    shippingCost: v.pipe(
      PriceSchema,
      v.description(
        'Required. The price of shipping for all items. Shipping tax is automatically calculated for orders where marketplace facilitator tax laws are applicable. Otherwise, tax settings from Merchant Center are applied. Note that shipping is not taxed in certain states.',
      ),
    ),
    shippingCostTax: v.pipe(PriceSchema, v.description('Deprecated. Ignored if provided.')),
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
        'The CLDR territory code of the country of the test order to create. Affects the currency and addresses of orders created via `template_name`, or the addresses of orders created via `test_order`. Acceptable values are: - "`US`" - "`FR`" Defaults to `US`.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCreateTestOrderResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCreateTestReturnResponse".',
      ),
    ),
    returnId: v.pipe(v.string(), v.description('The ID of the newly created test order return.')),
  }),
)

export type OrdersCreateTestReturnResponse = v.InferOutput<
  typeof OrdersCreateTestReturnResponseSchema
>

export const OrdersCustomBatchRequestEntryCancelSchema = v.partial(
  v.object({
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
      ),
    ),
    reasonText: v.pipe(v.string(), v.description('The explanation of the reason.')),
  }),
)

export type OrdersCustomBatchRequestEntryCancel = v.InferOutput<
  typeof OrdersCustomBatchRequestEntryCancelSchema
>

export const OrdersCustomBatchRequestEntryCancelLineItemSchema = v.partial(
  v.object({
    amount: v.pipe(
      PriceSchema,
      v.description('Deprecated. Please use amountPretax and amountTax instead.'),
    ),
    amountPretax: v.pipe(
      PriceSchema,
      v.description(
        'Amount to refund for the cancelation. Optional. If not set, Google will calculate the default based on the price and tax of the items involved. The amount must not be larger than the net amount left on the order.',
      ),
    ),
    amountTax: v.pipe(
      PriceSchema,
      v.description(
        'Tax amount that corresponds to cancellation amount in amountPretax. Optional, but if filled, then amountPretax must be set. Calculated automatically if not provided.',
      ),
    ),
    lineItemId: v.pipe(
      v.string(),
      v.description(
        'The ID of the line item to cancel. Either lineItemId or productId is required.',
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
      v.description('The quantity to cancel.'),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
      ),
    ),
    reasonText: v.pipe(v.string(), v.description('The explanation of the reason.')),
  }),
)

export type OrdersCustomBatchRequestEntryCancelLineItem = v.InferOutput<
  typeof OrdersCustomBatchRequestEntryCancelLineItemSchema
>

export const OrdersCustomBatchRequestEntryInStoreRefundLineItemSchema = v.partial(
  v.object({
    amountPretax: v.pipe(PriceSchema, v.description('The amount that is refunded. Required.')),
    amountTax: v.pipe(
      PriceSchema,
      v.description('Tax amount that correspond to refund amount in amountPretax. Required.'),
    ),
    lineItemId: v.pipe(
      v.string(),
      v.description(
        'The ID of the line item to return. Either lineItemId or productId is required.',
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
  }),
)

export type OrdersCustomBatchRequestEntryInStoreRefundLineItem = v.InferOutput<
  typeof OrdersCustomBatchRequestEntryInStoreRefundLineItemSchema
>

export const OrdersCustomBatchRequestEntryRefundSchema = v.partial(
  v.object({
    amount: v.pipe(
      PriceSchema,
      v.description('Deprecated. Please use amountPretax and amountTax instead.'),
    ),
    amountPretax: v.pipe(
      PriceSchema,
      v.description('The amount that is refunded. Either amount or amountPretax should be filled.'),
    ),
    amountTax: v.pipe(
      PriceSchema,
      v.description(
        'Tax amount that corresponds to refund amount in amountPretax. Optional, but if filled, amountPretax must be set. Calculated automatically if not provided.',
      ),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for the refund. Acceptable values are: - "`adjustment`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`deliveredLateByCarrier`" - "`feeAdjustment`" - "`lateShipmentCredit`" - "`noInventory`" - "`other`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`shippingCostAdjustment`" - "`taxAdjustment`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" ',
      ),
    ),
    reasonText: v.pipe(v.string(), v.description('The explanation of the reason.')),
  }),
)

export type OrdersCustomBatchRequestEntryRefund = v.InferOutput<
  typeof OrdersCustomBatchRequestEntryRefundSchema
>

export const OrdersCustomBatchRequestEntryRejectReturnLineItemSchema = v.partial(
  v.object({
    lineItemId: v.pipe(
      v.string(),
      v.description(
        'The ID of the line item to return. Either lineItemId or productId is required.',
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
        'The reason for the return. Acceptable values are: - "`damagedOrUsed`" - "`missingComponent`" - "`notEligible`" - "`other`" - "`outOfReturnWindow`" ',
      ),
    ),
    reasonText: v.pipe(v.string(), v.description('The explanation of the reason.')),
  }),
)

export type OrdersCustomBatchRequestEntryRejectReturnLineItem = v.InferOutput<
  typeof OrdersCustomBatchRequestEntryRejectReturnLineItemSchema
>

export const OrdersCustomBatchRequestEntryReturnLineItemSchema = v.partial(
  v.object({
    lineItemId: v.pipe(
      v.string(),
      v.description(
        'The ID of the line item to return. Either lineItemId or productId is required.',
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
      v.description('The quantity to return.'),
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

export type OrdersCustomBatchRequestEntryReturnLineItem = v.InferOutput<
  typeof OrdersCustomBatchRequestEntryReturnLineItemSchema
>

export const OrdersCustomBatchRequestEntryReturnRefundLineItemSchema = v.partial(
  v.object({
    amountPretax: v.pipe(
      PriceSchema,
      v.description(
        'The amount that is refunded. If omitted, refundless return is assumed (same as calling returnLineItem method).',
      ),
    ),
    amountTax: v.pipe(
      PriceSchema,
      v.description(
        'Tax amount that corresponds to refund amount in amountPretax. Optional, but if filled, then amountPretax must be set. Calculated automatically if not provided.',
      ),
    ),
    lineItemId: v.pipe(
      v.string(),
      v.description(
        'The ID of the line item to return. Either lineItemId or productId is required.',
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
  }),
)

export type OrdersCustomBatchRequestEntryReturnRefundLineItem = v.InferOutput<
  typeof OrdersCustomBatchRequestEntryReturnRefundLineItemSchema
>

export const OrdersCustomBatchRequestEntrySetLineItemMetadataSchema = v.partial(
  v.object({
    annotations: v.array(OrderMerchantProvidedAnnotationSchema),
    lineItemId: v.pipe(
      v.string(),
      v.description(
        'The ID of the line item to set metadata. Either lineItemId or productId is required.',
      ),
    ),
    productId: v.pipe(
      v.string(),
      v.description(
        'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
      ),
    ),
  }),
)

export type OrdersCustomBatchRequestEntrySetLineItemMetadata = v.InferOutput<
  typeof OrdersCustomBatchRequestEntrySetLineItemMetadataSchema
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

export const OrdersCustomBatchRequestEntryShipLineItemsSchema = v.partial(
  v.object({
    carrier: v.pipe(
      v.string(),
      v.description(
        'Deprecated. Please use shipmentInfo instead. The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
      ),
    ),
    lineItems: v.pipe(
      v.array(OrderShipmentLineItemShipmentSchema),
      v.description('Line items to ship.'),
    ),
    shipmentGroupId: v.pipe(
      v.string(),
      v.description(
        'ID of the shipment group. Required for orders that use the orderinvoices service.',
      ),
    ),
    shipmentId: v.pipe(
      v.string(),
      v.description('Deprecated. Please use shipmentInfo instead. The ID of the shipment.'),
    ),
    shipmentInfos: v.pipe(
      v.array(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema),
      v.description(
        'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
      ),
    ),
    trackingId: v.pipe(
      v.string(),
      v.description(
        'Deprecated. Please use shipmentInfo instead. The tracking ID for the shipment.',
      ),
    ),
  }),
)

export type OrdersCustomBatchRequestEntryShipLineItems = v.InferOutput<
  typeof OrdersCustomBatchRequestEntryShipLineItemsSchema
>

export const OrdersCustomBatchRequestEntryUpdateLineItemShippingDetailsSchema = v.partial(
  v.object({
    deliverByDate: v.pipe(
      v.string(),
      v.description(
        'Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
      ),
    ),
    lineItemId: v.pipe(
      v.string(),
      v.description(
        'The ID of the line item to set metadata. Either lineItemId or productId is required.',
      ),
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
        'Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
      ),
    ),
  }),
)

export type OrdersCustomBatchRequestEntryUpdateLineItemShippingDetails = v.InferOutput<
  typeof OrdersCustomBatchRequestEntryUpdateLineItemShippingDetailsSchema
>

export const OrdersCustomBatchRequestEntryUpdateShipmentSchema = v.partial(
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
  }),
)

export type OrdersCustomBatchRequestEntryUpdateShipment = v.InferOutput<
  typeof OrdersCustomBatchRequestEntryUpdateShipmentSchema
>

export const OrdersCustomBatchRequestEntrySchema = v.partial(
  v.object({
    batchId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('An entry ID, unique within the batch request.'),
    ),
    cancel: v.pipe(
      OrdersCustomBatchRequestEntryCancelSchema,
      v.description('Required for `cancel` method.'),
    ),
    cancelLineItem: v.pipe(
      OrdersCustomBatchRequestEntryCancelLineItemSchema,
      v.description('Required for `cancelLineItem` method.'),
    ),
    inStoreRefundLineItem: v.pipe(
      OrdersCustomBatchRequestEntryInStoreRefundLineItemSchema,
      v.description('Required for `inStoreReturnLineItem` method.'),
    ),
    merchantId: v.pipe(v.string(), v.description('The ID of the managing account.')),
    merchantOrderId: v.pipe(
      v.string(),
      v.description(
        'The merchant order ID. Required for `updateMerchantOrderId` and `getByMerchantOrderId` methods.',
      ),
    ),
    method: v.pipe(
      v.string(),
      v.description(
        'The method of the batch entry. Acceptable values are: - "`acknowledge`" - "`cancel`" - "`cancelLineItem`" - "`get`" - "`getByMerchantOrderId`" - "`inStoreRefundLineItem`" - "`refund`" - "`rejectReturnLineItem`" - "`returnLineItem`" - "`returnRefundLineItem`" - "`setLineItemMetadata`" - "`shipLineItems`" - "`updateLineItemShippingDetails`" - "`updateMerchantOrderId`" - "`updateShipment`" ',
      ),
    ),
    operationId: v.pipe(
      v.string(),
      v.description(
        'The ID of the operation. Unique across all operations for a given order. Required for all methods beside `get` and `getByMerchantOrderId`.',
      ),
    ),
    orderId: v.pipe(
      v.string(),
      v.description('The ID of the order. Required for all methods beside `getByMerchantOrderId`.'),
    ),
    refund: v.pipe(
      OrdersCustomBatchRequestEntryRefundSchema,
      v.description('Required for `refund` method.'),
    ),
    rejectReturnLineItem: v.pipe(
      OrdersCustomBatchRequestEntryRejectReturnLineItemSchema,
      v.description('Required for `rejectReturnLineItem` method.'),
    ),
    returnLineItem: v.pipe(
      OrdersCustomBatchRequestEntryReturnLineItemSchema,
      v.description('Required for `returnLineItem` method.'),
    ),
    returnRefundLineItem: v.pipe(
      OrdersCustomBatchRequestEntryReturnRefundLineItemSchema,
      v.description('Required for `returnRefundLineItem` method.'),
    ),
    setLineItemMetadata: v.pipe(
      OrdersCustomBatchRequestEntrySetLineItemMetadataSchema,
      v.description('Required for `setLineItemMetadata` method.'),
    ),
    shipLineItems: v.pipe(
      OrdersCustomBatchRequestEntryShipLineItemsSchema,
      v.description('Required for `shipLineItems` method.'),
    ),
    updateLineItemShippingDetails: v.pipe(
      OrdersCustomBatchRequestEntryUpdateLineItemShippingDetailsSchema,
      v.description('Required for `updateLineItemShippingDate` method.'),
    ),
    updateShipment: v.pipe(
      OrdersCustomBatchRequestEntryUpdateShipmentSchema,
      v.description('Required for `updateShipment` method.'),
    ),
  }),
)

export type OrdersCustomBatchRequestEntry = v.InferOutput<
  typeof OrdersCustomBatchRequestEntrySchema
>

export const OrdersCustomBatchRequestSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(OrdersCustomBatchRequestEntrySchema),
      v.description('The request entries to be processed in the batch.'),
    ),
  }),
)

export type OrdersCustomBatchRequest = v.InferOutput<typeof OrdersCustomBatchRequestSchema>

export const OrdersCustomBatchResponseEntrySchema = v.partial(
  v.object({
    batchId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('The ID of the request entry this entry responds to.'),
    ),
    errors: v.pipe(
      ErrorsSchema,
      v.description('A list of errors defined if and only if the request failed.'),
    ),
    executionStatus: v.pipe(
      v.string(),
      v.description(
        'The status of the execution. Only defined if 1. the request was successful; and 2. the method is not `get`, `getByMerchantOrderId`, or one of the test methods. Acceptable values are: - "`duplicate`" - "`executed`" ',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCustomBatchResponseEntry`"',
      ),
    ),
    order: v.pipe(
      OrderSchema,
      v.description(
        'The retrieved order. Only defined if the method is `get` and if the request was successful.',
      ),
    ),
  }),
)

export type OrdersCustomBatchResponseEntry = v.InferOutput<
  typeof OrdersCustomBatchResponseEntrySchema
>

export const OrdersCustomBatchResponseSchema = v.partial(
  v.object({
    entries: v.pipe(
      v.array(OrdersCustomBatchResponseEntrySchema),
      v.description('The result of the execution of the batch requests.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCustomBatchResponse".',
      ),
    ),
  }),
)

export type OrdersCustomBatchResponse = v.InferOutput<typeof OrdersCustomBatchResponseSchema>

export const OrdersGetByMerchantOrderIdResponseSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersGetByMerchantOrderIdResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersGetTestOrderTemplateResponse".',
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
    amountPretax: v.pipe(PriceSchema, v.description('The amount that is refunded. Required.')),
    amountTax: v.pipe(
      PriceSchema,
      v.description('Tax amount that correspond to refund amount in amountPretax. Required.'),
    ),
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
        'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
      ),
    ),
    reasonText: v.pipe(v.string(), v.description('The explanation of the reason.')),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersInStoreRefundLineItemResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersListResponse".',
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

export const OrdersRefundRequestSchema = v.partial(
  v.object({
    amount: v.pipe(
      PriceSchema,
      v.description('Deprecated. Please use amountPretax and amountTax instead.'),
    ),
    amountPretax: v.pipe(
      PriceSchema,
      v.description('The amount that is refunded. Either amount or amountPretax should be filled.'),
    ),
    amountTax: v.pipe(
      PriceSchema,
      v.description(
        'Tax amount that corresponds to refund amount in amountPretax. Optional, but if filled, amountPretax must be set. Calculated automatically if not provided.',
      ),
    ),
    operationId: v.pipe(
      v.string(),
      v.description('The ID of the operation. Unique across all operations for a given order.'),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for the refund. Acceptable values are: - "`adjustment`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`deliveredLateByCarrier`" - "`feeAdjustment`" - "`lateShipmentCredit`" - "`noInventory`" - "`other`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`shippingCostAdjustment`" - "`taxAdjustment`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" ',
      ),
    ),
    reasonText: v.pipe(v.string(), v.description('The explanation of the reason.')),
  }),
)

export type OrdersRefundRequest = v.InferOutput<typeof OrdersRefundRequestSchema>

export const OrdersRefundResponseSchema = v.partial(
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersRefundResponse".',
      ),
    ),
  }),
)

export type OrdersRefundResponse = v.InferOutput<typeof OrdersRefundResponseSchema>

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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersRejectReturnLineItemResponse".',
      ),
    ),
  }),
)

export type OrdersRejectReturnLineItemResponse = v.InferOutput<
  typeof OrdersRejectReturnLineItemResponseSchema
>

export const OrdersReturnLineItemRequestSchema = v.partial(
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
      v.description('The quantity to return.'),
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

export type OrdersReturnLineItemRequest = v.InferOutput<typeof OrdersReturnLineItemRequestSchema>

export const OrdersReturnLineItemResponseSchema = v.partial(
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersReturnLineItemResponse".',
      ),
    ),
  }),
)

export type OrdersReturnLineItemResponse = v.InferOutput<typeof OrdersReturnLineItemResponseSchema>

export const OrdersReturnRefundLineItemRequestSchema = v.partial(
  v.object({
    amountPretax: v.pipe(
      PriceSchema,
      v.description(
        'The amount that is refunded. If omitted, refundless return is assumed (same as calling returnLineItem method).',
      ),
    ),
    amountTax: v.pipe(
      PriceSchema,
      v.description(
        'Tax amount that corresponds to refund amount in amountPretax. Optional, but if filled, then amountPretax must be set. Calculated automatically if not provided.',
      ),
    ),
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
      v.description('The quantity to return and refund. Quantity is required.'),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersReturnRefundLineItemResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersSetLineItemMetadataResponse".',
      ),
    ),
  }),
)

export type OrdersSetLineItemMetadataResponse = v.InferOutput<
  typeof OrdersSetLineItemMetadataResponseSchema
>

export const OrdersShipLineItemsRequestSchema = v.partial(
  v.object({
    carrier: v.pipe(
      v.string(),
      v.description(
        'Deprecated. Please use shipmentInfo instead. The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
      ),
    ),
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
    shipmentId: v.pipe(
      v.string(),
      v.description('Deprecated. Please use shipmentInfo instead. The ID of the shipment.'),
    ),
    shipmentInfos: v.pipe(
      v.array(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema),
      v.description(
        'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
      ),
    ),
    trackingId: v.pipe(
      v.string(),
      v.description(
        'Deprecated. Please use shipmentInfo instead. The tracking ID for the shipment.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersShipLineItemsResponse".',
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
        'Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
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
        'Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersUpdateLineItemShippingDetailsResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersUpdateMerchantOrderIdResponse".',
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
    operationId: v.pipe(
      v.string(),
      v.description('The ID of the operation. Unique across all operations for a given order.'),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersUpdateShipmentResponse".',
      ),
    ),
  }),
)

export type OrdersUpdateShipmentResponse = v.InferOutput<typeof OrdersUpdateShipmentResponseSchema>

export const PickupCarrierServiceSchema = v.partial(
  v.object({
    carrierName: v.pipe(
      v.string(),
      v.description('The name of the pickup carrier (e.g., `"UPS"`). Required.'),
    ),
    serviceName: v.pipe(
      v.string(),
      v.description('The name of the pickup service (e.g., `"Access point"`). Required.'),
    ),
  }),
)

export type PickupCarrierService = v.InferOutput<typeof PickupCarrierServiceSchema>

export const PickupServicesPickupServiceSchema = v.partial(
  v.object({
    carrierName: v.pipe(
      v.string(),
      v.description('The name of the carrier (e.g., `"UPS"`). Always present.'),
    ),
    country: v.pipe(
      v.string(),
      v.description('The CLDR country code of the carrier (e.g., "US"). Always present.'),
    ),
    serviceName: v.pipe(
      v.string(),
      v.description('The name of the pickup service (e.g., `"Access point"`). Always present.'),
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
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
        'Identifies what kind of resource this is. Value: the fixed string "content#posCustomBatchResponse".',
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
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
        'Identifies what kind of resource this is. Value: the fixed string "content#posInventoryResponse".',
      ),
    ),
    price: v.pipe(PriceSchema, v.description('Required. The current price of the item.')),
    quantity: v.pipe(v.string(), v.description('Required. The available quantity of the item.')),
    storeCode: v.pipe(
      v.string(),
      v.description(
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
        'Identifies what kind of resource this is. Value: the fixed string "content#posListResponse".',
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
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
        'Identifies what kind of resource this is. Value: the fixed string "content#posSaleResponse".',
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
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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

export const ProductAspectSchema = v.partial(
  v.object({
    aspectName: v.pipe(v.string(), v.description('Deprecated.')),
    destinationName: v.pipe(v.string(), v.description('Deprecated.')),
    intention: v.pipe(v.string(), v.description('Deprecated.')),
  }),
)

export type ProductAspect = v.InferOutput<typeof ProductAspectSchema>

export const ProductDestinationSchema = v.partial(
  v.object({
    destinationName: v.pipe(v.string(), v.description('The name of the destination.')),
    intention: v.pipe(
      v.string(),
      v.description(
        'Whether the destination is required, excluded or should be validated. Acceptable values are: - "`default`" - "`excluded`" - "`optional`" - "`required`" ',
      ),
    ),
  }),
)

export type ProductDestination = v.InferOutput<typeof ProductDestinationSchema>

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
        'The numeric ID of a location that the shipping rate applies to as defined in the AdWords API.',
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
        'The numeric ID of a location that the tax rate applies to as defined in the AdWords API.',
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
      additionalProductTypes: v.pipe(
        v.array(v.string()),
        v.description(
          'Additional categories of the item (formatted as in products data specification).',
        ),
      ),
      adult: v.pipe(
        v.boolean(),
        v.description('Should be set to true if the item is targeted towards adults.'),
      ),
      adwordsGrouping: v.pipe(
        v.string(),
        v.description(
          'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
        ),
      ),
      adwordsLabels: v.pipe(
        v.array(v.string()),
        v.description('Similar to adwords_grouping, but only works on CPC.'),
      ),
      adwordsRedirect: v.pipe(
        v.string(),
        v.description(
          'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
        ),
      ),
      ageGroup: v.pipe(
        v.string(),
        v.description(
          'Target age group of the item. Acceptable values are: - "`adult`" - "`infant`" - "`kids`" - "`newborn`" - "`toddler`" - "`youngAdult`" ',
        ),
      ),
      aspects: v.pipe(v.array(ProductAspectSchema), v.description('Deprecated. Do not use.')),
      availability: v.pipe(
        v.string(),
        v.description(
          'Availability status of the item. Acceptable values are: - "`in stock`" - "`out of stock`" - "`preorder`" ',
        ),
      ),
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
      condition: v.pipe(
        v.string(),
        v.description(
          'Condition or state of the item. Acceptable values are: - "`new`" - "`refurbished`" - "`used`" ',
        ),
      ),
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
          'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (e.g., `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
        ),
      ),
      customGroups: v.pipe(
        v.array(CustomGroupSchema),
        v.description('A list of custom (merchant-provided) custom attribute groups.'),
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
      destinations: v.pipe(
        v.array(ProductDestinationSchema),
        v.description('Specifies the intended destinations for the product.'),
      ),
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
        v.description(
          'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
        ),
      ),
      expirationDate: v.pipe(
        v.string(),
        v.description(
          'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
        ),
      ),
      gender: v.pipe(
        v.string(),
        v.description(
          'Target gender of the item. Acceptable values are: - "`female`" - "`male`" - "`unisex`" ',
        ),
      ),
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
          'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product is of the form channel:contentLanguage: targetCountry: offerId.',
        ),
      ),
      identifierExists: v.pipe(
        v.boolean(),
        v.description(
          'False when the item does not have unique product identifiers appropriate to its category, such as GTIN, MPN, and brand. Required according to the Unique Product Identifier Rules for all target countries except for Canada.',
        ),
      ),
      imageLink: v.pipe(v.string(), v.description('URL of an image of the item.')),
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
      link: v.pipe(
        v.string(),
        v.description("URL directly linking to your item's page on your website."),
      ),
      loyaltyPoints: v.pipe(
        LoyaltyPointsSchema,
        v.description('Loyalty points that users receive after purchasing the item. Japan only.'),
      ),
      material: v.pipe(v.string(), v.description('The material of which the item is made.')),
      maxEnergyEfficiencyClass: v.pipe(
        v.string(),
        v.description(
          'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
        ),
      ),
      maxHandlingTime: v.pipe(
        v.string(),
        v.description('Maximal product handling time (in business days).'),
      ),
      minEnergyEfficiencyClass: v.pipe(
        v.string(),
        v.description(
          'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
        ),
      ),
      minHandlingTime: v.pipe(
        v.string(),
        v.description('Minimal product handling time (in business days).'),
      ),
      mobileLink: v.pipe(
        v.string(),
        v.description("URL for the mobile-optimized version of your item's landing page."),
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
      onlineOnly: v.pipe(v.boolean(), v.description('Deprecated.')),
      pattern: v.pipe(v.string(), v.description("The item's pattern (e.g. polka dots).")),
      price: v.pipe(PriceSchema, v.description('Price of the item.')),
      productType: v.pipe(
        v.string(),
        v.description('Your category of the item (formatted as in products data specification).'),
      ),
      promotionIds: v.pipe(v.array(v.string()), v.description('The unique ID of a promotion.')),
      salePrice: v.pipe(PriceSchema, v.description('Advertised sale price of the item.')),
      salePriceEffectiveDate: v.pipe(
        v.string(),
        v.description(
          'Date range during which the item is on sale (see products data specification ).',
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
      sizeSystem: v.pipe(
        v.string(),
        v.description(
          'System in which the size is specified. Recommended for apparel items. Acceptable values are: - "`AU`" - "`BR`" - "`CN`" - "`DE`" - "`EU`" - "`FR`" - "`IT`" - "`JP`" - "`MEX`" - "`UK`" - "`US`" ',
        ),
      ),
      sizeType: v.pipe(
        v.string(),
        v.description(
          'The cut of the item. Recommended for apparel items. Acceptable values are: - "`big and tall`" - "`maternity`" - "`oversize`" - "`petite`" - "`plus`" - "`regular`" ',
        ),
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
          'The source of the offer, i.e., how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
        ),
      ),
      targetCountry: v.pipe(
        v.string(),
        v.description('Required. The CLDR territory code for the item.'),
      ),
      taxes: v.pipe(v.array(ProductTaxSchema), v.description('Tax information.')),
      title: v.pipe(v.string(), v.description('Title of the item.')),
      unitPricingBaseMeasure: v.pipe(
        ProductUnitPricingBaseMeasureSchema,
        v.description('The preference of the denominator of the unit price.'),
      ),
      unitPricingMeasure: v.pipe(
        ProductUnitPricingMeasureSchema,
        v.description('The measure and dimension of an item.'),
      ),
      validatedDestinations: v.pipe(
        v.array(v.string()),
        v.description(
          'Deprecated. The read-only list of intended destinations which passed validation.',
        ),
      ),
      warnings: v.pipe(v.array(ErrorSchema), v.description('Read-only warnings.')),
    }),
  ),
  v.description(
    ' Required product attributes are primarily defined by the products data specification. See the Products Data Specification Help Center article for information. Product data. After inserting, updating, or deleting a product, it may take several minutes before changes take effect.',
  ),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const ProductStatusDataQualityIssueSchema = v.partial(
  v.object({
    destination: v.string(),
    detail: v.string(),
    fetchStatus: v.string(),
    id: v.string(),
    location: v.string(),
    severity: v.string(),
    timestamp: v.string(),
    valueOnLandingPage: v.string(),
    valueProvided: v.string(),
  }),
)

export type ProductStatusDataQualityIssue = v.InferOutput<
  typeof ProductStatusDataQualityIssueSchema
>

export const ProductStatusDestinationStatusSchema = v.partial(
  v.object({
    approvalPending: v.pipe(
      v.boolean(),
      v.description('Whether the approval status might change due to further processing.'),
    ),
    approvalStatus: v.pipe(
      v.string(),
      v.description(
        'The destination\'s approval status. Acceptable values are: - "`approved`" - "`disapproved`" ',
      ),
    ),
    destination: v.pipe(v.string(), v.description('The name of the destination')),
    intention: v.pipe(
      v.string(),
      v.description(
        'Provided for backward compatibility only. Always set to "required". Acceptable values are: - "`default`" - "`excluded`" - "`optional`" - "`required`" ',
      ),
    ),
  }),
)

export type ProductStatusDestinationStatus = v.InferOutput<
  typeof ProductStatusDestinationStatusSchema
>

export const ProductStatusItemLevelIssueSchema = v.partial(
  v.object({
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
      dataQualityIssues: v.pipe(
        v.array(ProductStatusDataQualityIssueSchema),
        v.description('DEPRECATED - never populated'),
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
      product: v.pipe(
        ProductSchema,
        v.description('Product data after applying all the join inputs.'),
      ),
      productId: v.pipe(
        v.string(),
        v.description('The ID of the product for which status is reported.'),
      ),
      title: v.pipe(v.string(), v.description('The title of the product.')),
    }),
  ),
  v.description(
    'The status of a product, i.e., information about a product computed asynchronously.',
  ),
)

export type ProductStatus = v.InferOutput<typeof ProductStatusSchema>

export const ProductsCustomBatchRequestEntrySchema = v.pipe(
  v.partial(
    v.object({
      batchId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('An entry ID, unique within the batch request.'),
      ),
      merchantId: v.pipe(v.string(), v.description('The ID of the managing account.')),
      method: v.pipe(
        v.string(),
        v.description(
          'The method of the batch entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" ',
        ),
      ),
      product: v.pipe(
        ProductSchema,
        v.description('The product to insert. Only required if the method is `insert`.'),
      ),
      productId: v.pipe(
        v.string(),
        v.description(
          'The ID of the product to get or delete. Only defined if the method is `get` or `delete`.',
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
        v.description('A list of errors defined if and only if the request failed.'),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#productsCustomBatchResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#productsListResponse".',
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
      includeAttributes: v.boolean(),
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
      errors: v.pipe(ErrorsSchema, v.description('A list of errors, if the request failed.')),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#productstatusesCustomBatchResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#productstatusesListResponse".',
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
          'A percentage of the price represented as a number in decimal notation (e.g., `"5.4"`). Can only be set if all other fields are not set.',
        ),
      ),
      subtableName: v.pipe(
        v.string(),
        v.description(
          'The name of a subtable. Can only be set in table cells (i.e., not for single values), and only if all other fields are not set.',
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
        'The value of the rate group (e.g. flat rate $10). Can only be set if `mainTable` and `subtables` are not set.',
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
        'The carrier-service pair delivering items to collection points. The list of supported pickup services can be retrieved via the `getSupportedPickupServices` method. Required if and only if the service delivery type is `pickup`.',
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
        v.description('A list of errors defined if, and only if, the request failed.'),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsCustomBatchResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsGetSupportedCarriersResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsGetSupportedHolidaysResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsGetSupportedPickupServicesResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsListResponse".',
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: AccountsCustomBatchRequestSchema,
  response: AccountsCustomBatchResponseSchema,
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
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

export const postOrdersBatchHandler = defineHandler({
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
  json: OrdersCustomBatchRequestSchema,
  response: OrdersCustomBatchResponseSchema,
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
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
      includeAttributes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: ProductstatusesCustomBatchRequestSchema,
  response: ProductstatusesCustomBatchResponseSchema,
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: ShippingsettingsCustomBatchRequestSchema,
  response: ShippingsettingsCustomBatchResponseSchema,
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: AccountTaxSchema,
  response: AccountTaxSchema,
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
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
      language: v.string(),
    }),
  ),
  response: DatafeedStatusSchema,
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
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
      createdEndDate: v.string(),
      createdStartDate: v.string(),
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
    }),
  ),
  response: OrderreturnsListResponseSchema,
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

export const postMerchantIdOrdersOrderIdRefundHandler = defineHandler({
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
  json: OrdersRefundRequestSchema,
  response: OrdersRefundResponseSchema,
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

export const postMerchantIdOrdersOrderIdReturnLineItemHandler = defineHandler({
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
  json: OrdersReturnLineItemRequestSchema,
  response: OrdersReturnLineItemResponseSchema,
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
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
      includeInvalidInsertedItems: v.pipe(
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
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
      includeAttributes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      includeInvalidInsertedItems: v.pipe(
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
      includeAttributes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ProductStatusSchema,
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
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: ShippingSettingsSchema,
  response: ShippingSettingsSchema,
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
    templateName: v.picklist(['TEMPLATE1', 'TEMPLATE2', 'TEMPLATE1A', 'TEMPLATE1B', 'TEMPLATE3']),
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
