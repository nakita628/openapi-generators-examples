import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccountAdwordsLinkSchema = type({
  'adwordsId?': type('string').describe('Customer ID of the AdWords account.'),
  'status?': type('string').describe(
    'Status of the link between this Merchant Center account and the AdWords account. Upon retrieval, it represents the actual status of the link and can be either `active` if it was approved in Google AdWords or `pending` if it\'s pending approval. Upon insertion, it represents the *intended* status of the link. Re-uploading a link with status `active` when it\'s still pending or with status `pending` when it\'s already active will have no effect: the status will remain unchanged. Re-uploading a link with deprecated status `inactive` is equivalent to not submitting the link at all and will delete the link if it was active or cancel the link request if it was pending. Acceptable values are: - "`active`" - "`pending`" ',
  ),
})

export type AccountAdwordsLink = typeof AccountAdwordsLinkSchema.infer

export const AccountAddressSchema = type({
  'country?': type('string').describe(
    'CLDR country code (e.g. "US"). This value cannot be set for a sub-account of an MCA. All MCA sub-accounts inherit the country of their parent MCA.',
  ),
  'locality?': type('string').describe(
    'City, town or commune. May also include dependent localities or sublocalities (e.g. neighborhoods or suburbs).',
  ),
  'postalCode?': type('string').describe('Postal code or ZIP (e.g. "94043").'),
  'region?': type('string').describe(
    'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
  ),
  'streetAddress?': type('string').describe('Street-level part of the address.'),
})

export type AccountAddress = typeof AccountAddressSchema.infer

export const AccountCustomerServiceSchema = type({
  'email?': type('string').describe('Customer service email.'),
  'phoneNumber?': type('string').describe('Customer service phone number.'),
  'url?': type('string').describe('Customer service URL.'),
})

export type AccountCustomerService = typeof AccountCustomerServiceSchema.infer

export const AccountBusinessInformationSchema = type({
  'address?': AccountAddressSchema.describe('The address of the business.'),
  'customerService?': AccountCustomerServiceSchema.describe(
    'The customer service information of the business.',
  ),
  'koreanBusinessRegistrationNumber?': type('string').describe(
    'The 10-digit [Korean business registration number](https://support.google.com/merchants/answer/9037766) separated with dashes in the format: XXX-XX-XXXXX. This field will only be updated if explicitly set.',
  ),
  'phoneNumber?': type('string').describe('The phone number of the business.'),
})

export type AccountBusinessInformation = typeof AccountBusinessInformationSchema.infer

export const AccountGoogleMyBusinessLinkSchema = type({
  'gmbEmail?': type('string').describe(
    'The GMB email address of which a specific account within a GMB account. A sample account within a GMB account could be a business account with set of locations, managed under the GMB account.',
  ),
  'status?': type('string').describe(
    'Status of the link between this Merchant Center account and the GMB account. Acceptable values are: - "`active`" - "`pending`" ',
  ),
})

export type AccountGoogleMyBusinessLink = typeof AccountGoogleMyBusinessLinkSchema.infer

export const AccountUserSchema = type({
  'admin?': type('boolean').describe('Whether user is an admin.'),
  'emailAddress?': type('string').describe("User's email address."),
  'orderManager?': type('boolean').describe('Whether user is an order manager.'),
  'paymentsAnalyst?': type('boolean').describe('Whether user can access payment statements.'),
  'paymentsManager?': type('boolean').describe('Whether user can manage payment settings.'),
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
  'adultContent?': type('boolean').describe('Indicates whether the merchant sells adult content.'),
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
}).describe(
  'Account data. After the creation of a new account it may take a few minutes before it is fully operational. The methods delete, insert, and update require the admin role.',
)

export type Account = typeof AccountSchema.infer

export const AccountIdentifierSchema = type({
  'aggregatorId?': type('string').describe(
    'The aggregator ID, set for aggregators and subaccounts (in that case, it represents the aggregator of the subaccount).',
  ),
  'merchantId?': type('string').describe(
    'The merchant account ID, set for individual accounts and subaccounts.',
  ),
})

export type AccountIdentifier = typeof AccountIdentifierSchema.infer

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

export const AccountStatusExampleItemSchema = type({
  'itemId?': 'string',
  'link?': 'string',
  'submittedValue?': 'string',
  'title?': 'string',
  'valueOnLandingPage?': 'string',
})

export type AccountStatusExampleItem = typeof AccountStatusExampleItemSchema.infer

export const AccountStatusDataQualityIssueSchema = type({
  'country?': 'string',
  'destination?': 'string',
  'detail?': 'string',
  'displayedValue?': 'string',
  'exampleItems?': type(AccountStatusExampleItemSchema).array(),
  'id?': 'string',
  'lastChecked?': 'string',
  'location?': 'string',
  'numItems?': 'number.integer >= 0 & number.integer <= 4294967295',
  'severity?': type('string').describe(
    ' Acceptable values are: - "`critical`" - "`error`" - "`suggestion`" ',
  ),
  'submittedValue?': 'string',
})

export type AccountStatusDataQualityIssue = typeof AccountStatusDataQualityIssueSchema.infer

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
  'dataQualityIssues?': type(AccountStatusDataQualityIssueSchema)
    .array()
    .describe('DEPRECATED - never populated.'),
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
  'The status of an account, i.e., information about its products, which is computed offline and not returned immediately at insertion time.',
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
}).describe('Tax calculation rule to apply in a state or province (USA only).')

export type AccountTaxTaxRule = typeof AccountTaxTaxRuleSchema.infer

export const AccountTaxSchema = type({
  'accountId?': type('string').describe(
    'Required. The ID of the account to which these account tax settings belong.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#accountTax".',
  ),
  'rules?': type(AccountTaxTaxRuleSchema)
    .array()
    .describe(
      'Tax rules. Updating the tax rules will enable US taxes (not reversible). Defining no rules is equivalent to not charging tax at all.',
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
    'Identifies what kind of resource this is. Value: the fixed string "content#accountsAuthInfoResponse".',
  ),
})

export type AccountsAuthInfoResponse = typeof AccountsAuthInfoResponseSchema.infer

export const AccountsClaimWebsiteResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#accountsClaimWebsiteResponse".',
  ),
})

export type AccountsClaimWebsiteResponse = typeof AccountsClaimWebsiteResponseSchema.infer

export const AccountsCustomBatchRequestEntryLinkRequestSchema = type({
  'action?': type('string').describe(
    'Action to perform for this link. The `"request"` action is only available to select merchants. Acceptable values are: - "`approve`" - "`remove`" - "`request`" ',
  ),
  'linkType?': type('string').describe(
    'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" ',
  ),
  'linkedAccountId?': type('string').describe('The ID of the linked account.'),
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
  'errors?': ErrorsSchema.describe('A list of errors defined if and only if the request failed.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#accountsCustomBatchResponseEntry`"',
  ),
  'linkStatus?': type('string').describe(
    'Deprecated. This field is never set. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
  ),
}).describe('A batch entry encoding a single non-batch accounts response.')

export type AccountsCustomBatchResponseEntry = typeof AccountsCustomBatchResponseEntrySchema.infer

export const AccountsCustomBatchResponseSchema = type({
  'entries?': type(AccountsCustomBatchResponseEntrySchema)
    .array()
    .describe('The result of the execution of the batch requests.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#accountsCustomBatchResponse".',
  ),
})

export type AccountsCustomBatchResponse = typeof AccountsCustomBatchResponseSchema.infer

export const AccountsLinkRequestSchema = type({
  'action?': type('string').describe(
    'Action to perform for this link. The `"request"` action is only available to select merchants. Acceptable values are: - "`approve`" - "`remove`" - "`request`" ',
  ),
  'linkType?': type('string').describe(
    'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" ',
  ),
  'linkedAccountId?': type('string').describe('The ID of the linked account.'),
})

export type AccountsLinkRequest = typeof AccountsLinkRequestSchema.infer

export const AccountsLinkResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#accountsLinkResponse".',
  ),
})

export type AccountsLinkResponse = typeof AccountsLinkResponseSchema.infer

export const AccountsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#accountsListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of accounts.',
  ),
  'resources?': type(AccountSchema).array(),
})

export type AccountsListResponse = typeof AccountsListResponseSchema.infer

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
  'errors?': ErrorsSchema.describe('A list of errors defined if and only if the request failed.'),
}).describe('A batch entry encoding a single non-batch accountstatuses response.')

export type AccountstatusesCustomBatchResponseEntry =
  typeof AccountstatusesCustomBatchResponseEntrySchema.infer

export const AccountstatusesCustomBatchResponseSchema = type({
  'entries?': type(AccountstatusesCustomBatchResponseEntrySchema)
    .array()
    .describe('The result of the execution of the batch requests.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#accountstatusesCustomBatchResponse".',
  ),
})

export type AccountstatusesCustomBatchResponse =
  typeof AccountstatusesCustomBatchResponseSchema.infer

export const AccountstatusesListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#accountstatusesListResponse".',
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
  'errors?': ErrorsSchema.describe('A list of errors defined if and only if the request failed.'),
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
    'Identifies what kind of resource this is. Value: the fixed string "content#accounttaxCustomBatchResponse".',
  ),
})

export type AccounttaxCustomBatchResponse = typeof AccounttaxCustomBatchResponseSchema.infer

export const AccounttaxListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#accounttaxListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of account tax settings.',
  ),
  'resources?': type(AccountTaxSchema).array(),
})

export type AccounttaxListResponse = typeof AccounttaxListResponseSchema.infer

export const AddressSchema = type({
  'administrativeArea?': type('string').describe(
    'Required. Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
  ),
  'city?': type('string').describe(
    'Required. City, town or commune. May also include dependent localities or sublocalities (e.g. neighborhoods or suburbs).',
  ),
  'country?': type('string').describe(
    'Required. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml)(e.g. "US").',
  ),
  'postalCode?': type('string').describe('Required. Postal code or ZIP (e.g. "94043"). Required.'),
  'streetAddress?': type('string').describe('Street-level part of the address.'),
})

export type Address = typeof AddressSchema.infer

export const PriceSchema = type({
  'currency?': type('string').describe('The currency of the price.'),
  'value?': type('string').describe('The price represented as a number.'),
})

export type Price = typeof PriceSchema.infer

export const AmountSchema = type({
  'pretax?': PriceSchema.describe('[required] Value before taxes.'),
  'tax?': PriceSchema.describe('[required] Tax value.'),
})

export type Amount = typeof AmountSchema.infer

export const BusinessDayConfigSchema = type({
  'businessDays?': type('string[]').describe(
    'Regular business days, such as \'"monday"\'. May not be empty.',
  ),
})

export type BusinessDayConfig = typeof BusinessDayConfigSchema.infer

export const CarrierRateSchema = type({
  'carrierName?': type('string').describe(
    'Carrier service, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved via the `getSupportedCarriers` method. Required.',
  ),
  'carrierService?': type('string').describe(
    'Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved via the `getSupportedCarriers` method. Required.',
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
    'The CLDR country code of the carrier (e.g., "US"). Always present.',
  ),
  'eddServices?': type('string[]').describe(
    'A list of services supported for EDD (Estimated Delivery Date) calculation. This is the list of valid values for WarehouseBasedDeliveryTime.carrierService.',
  ),
  'name?': type('string').describe('The name of the carrier (e.g., `"UPS"`). Always present.'),
  'services?': type('string[]').describe(
    'A list of supported services (e.g., `"ground"`) for that carrier. Contains at least one service. This is the list of valid values for CarrierRate.carrierService.',
  ),
})

export type CarriersCarrier = typeof CarriersCarrierSchema.infer

export const CustomAttributeSchema = type({
  'name?': type('string').describe(
    'The name of the attribute. Underscores will be replaced by spaces upon insertion.',
  ),
  'type?': type('string').describe(
    'The type of the attribute. Acceptable values are: - "`boolean`" - "`datetimerange`" - "`float`" - "`group`" - "`int`" - "`price`" - "`text`" - "`time`" - "`url`" ',
  ),
  'unit?': type('string').describe(
    'Free-form unit of the attribute. Unit can only be used for values of type int, float, or price.',
  ),
  'value?': type('string').describe('The value of the attribute.'),
})

export type CustomAttribute = typeof CustomAttributeSchema.infer

export const CustomGroupSchema = type({
  'attributes?': type(CustomAttributeSchema).array().describe('The sub-attributes.'),
  'name?': type('string').describe(
    'The name of the group. Underscores will be replaced by spaces upon insertion.',
  ),
})

export type CustomGroup = typeof CustomGroupSchema.infer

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
    'Timezone identifier for the cutoff time. A list of identifiers can be found in the AdWords API documentation. E.g. "Europe/Zurich". Required.',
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
    'Time zone used for schedule. UTC by default. E.g., "America/Los_Angeles".',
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
    'The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
  ),
  'excludedDestinations?': type('string[]').describe(
    'The list of destinations to exclude for this target (corresponds to unchecked check boxes in Merchant Center).',
  ),
  'includedDestinations?': type('string[]').describe(
    'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`. List of supported destinations (if available to the account): - DisplayAds - Shopping - ShoppingActions - SurfacesAcrossGoogle ',
  ),
  'language?': type('string').describe(
    'The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targets[].country`.',
  ),
})

export type DatafeedTarget = typeof DatafeedTargetSchema.infer

export const DatafeedSchema = type({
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
  'name?': type('string').describe('Required for insert. A descriptive name of the data feed.'),
  'targetCountry?': type('string').describe(
    '[DEPRECATED] Please use targets[].country instead. The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
  ),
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
  'code?': type('string').describe('The code of the error, e.g., "validation/invalid_value".'),
  'count?': type('string').describe('The number of occurrences of the error in the feed.'),
  'examples?': type(DatafeedStatusExampleSchema)
    .array()
    .describe('A list of example occurrences of the error, grouped by product.'),
  'message?': type('string').describe('The error message, e.g., "Invalid price".'),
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
  'The status of a datafeed, i.e., the result of the last retrieval of the datafeed computed asynchronously when the feed processing is finished.',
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
  'errors?': ErrorsSchema.describe('A list of errors defined if and only if the request failed.'),
}).describe('A batch entry encoding a single non-batch datafeeds response.')

export type DatafeedsCustomBatchResponseEntry = typeof DatafeedsCustomBatchResponseEntrySchema.infer

export const DatafeedsCustomBatchResponseSchema = type({
  'entries?': type(DatafeedsCustomBatchResponseEntrySchema)
    .array()
    .describe('The result of the execution of the batch requests.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#datafeedsCustomBatchResponse".',
  ),
})

export type DatafeedsCustomBatchResponse = typeof DatafeedsCustomBatchResponseSchema.infer

export const DatafeedsFetchNowResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#datafeedsFetchNowResponse".',
  ),
})

export type DatafeedsFetchNowResponse = typeof DatafeedsFetchNowResponseSchema.infer

export const DatafeedsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#datafeedsListResponse".',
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
    'The country for which to get the datafeed status. If this parameter is provided then language must also be provided. Note that for multi-target datafeeds this parameter is required.',
  ),
  'datafeedId?': type('string').describe('The ID of the data feed to get.'),
  'language?': type('string').describe(
    'The language for which to get the datafeed status. If this parameter is provided then country must also be provided. Note that for multi-target datafeeds this parameter is required.',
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
  'errors?': ErrorsSchema.describe('A list of errors defined if and only if the request failed.'),
}).describe('A batch entry encoding a single non-batch datafeedstatuses response.')

export type DatafeedstatusesCustomBatchResponseEntry =
  typeof DatafeedstatusesCustomBatchResponseEntrySchema.infer

export const DatafeedstatusesCustomBatchResponseSchema = type({
  'entries?': type(DatafeedstatusesCustomBatchResponseEntrySchema)
    .array()
    .describe('The result of the execution of the batch requests.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#datafeedstatusesCustomBatchResponse".',
  ),
})

export type DatafeedstatusesCustomBatchResponse =
  typeof DatafeedstatusesCustomBatchResponseSchema.infer

export const DatafeedstatusesListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#datafeedstatusesListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of datafeed statuses.',
  ),
  'resources?': type(DatafeedStatusSchema).array(),
})

export type DatafeedstatusesListResponse = typeof DatafeedstatusesListResponseSchema.infer

export const HolidayCutoffSchema = type({
  'deadlineDate?': type('string').describe(
    'Date of the order deadline, in ISO 8601 format. E.g. "2016-11-29" for 29th November 2016. Required.',
  ),
  'deadlineHour?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Hour of the day on the deadline date until which the order has to be placed to qualify for the delivery guarantee. Possible values are: 0 (midnight), 1, ..., 12 (noon), 13, ..., 23. Required.',
  ),
  'deadlineTimezone?': type('string').describe(
    'Timezone identifier for the deadline hour. A list of identifiers can be found in the AdWords API documentation. E.g. "Europe/Zurich". Required.',
  ),
  'holidayId?': type('string').describe('Unique identifier for the holiday. Required.'),
  'visibleFromDate?': type('string').describe(
    'Date on which the deadline will become visible to consumers in ISO 8601 format. E.g. "2016-10-31" for 31st October 2016. Required.',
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
    'Required. Carrier, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved via the `listSupportedCarriers` method.',
  ),
  'carrierService?': type('string').describe(
    'Required. Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved via the `listSupportedCarriers` method. The name of the service must be in the eddSupportedServices list.',
  ),
  'originAdministrativeArea?': type('string').describe("Shipping origin's state."),
  'originCity?': type('string').describe("Shipping origin's city."),
  'originCountry?': type('string').describe(
    "Shipping origin's country represented as a [CLDR territory code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml).",
  ),
  'originPostalCode?': type('string').describe('Shipping origin.'),
  'originStreetAddress?': type('string').describe("Shipping origin's street address"),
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
    'Maximum number of business days that is spent in transit. 0 means same day delivery, 1 means next day delivery. Must be greater than or equal to `minTransitTimeInDays`.',
  ),
  'minHandlingTimeInDays?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Minimum number of business days spent before an order is shipped. 0 means same day shipped, 1 means next day shipped.',
  ),
  'minTransitTimeInDays?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Minimum number of business days that is spent in transit. 0 means same day delivery, 1 means next day delivery. Either `{min,max}TransitTimeInDays` or `transitTimeTable` must be set, but not both.',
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

export const GmbAccountsGmbAccountSchema = type({
  'email?': type('string').describe('The email which identifies the GMB account.'),
  'listingCount?': type('string').describe('Number of listings under this account.'),
  'name?': type('string').describe('The name of the GMB account.'),
  'type?': type('string').describe('The type of the GMB account (User or Business).'),
})

export type GmbAccountsGmbAccount = typeof GmbAccountsGmbAccountSchema.infer

export const GmbAccountsSchema = type({
  'accountId?': type('string').describe('The ID of the Merchant Center account.'),
  'gmbAccounts?': type(GmbAccountsGmbAccountSchema)
    .array()
    .describe('A list of GMB accounts which are available to the merchant.'),
})

export type GmbAccounts = typeof GmbAccountsSchema.infer

export const LocationIdSetSchema = type({
  'locationIds?': type('string[]').describe(
    'A non-empty list of location IDs. They must all be of the same location type (e.g., state).',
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
    'The CLDR territory code of the country in which the holiday is available. E.g. "US", "DE", "GB". A holiday cutoff can only be configured in a shipping settings service with matching delivery country. Always present.',
  ),
  'date?': type('string').describe(
    'Date of the holiday, in ISO 8601 format. E.g. "2016-12-25" for Christmas 2016. Always present.',
  ),
  'deliveryGuaranteeDate?': type('string').describe(
    'Date on which the order has to arrive at the customer\'s, in ISO 8601 format. E.g. "2016-12-24" for 24th December 2016. Always present.',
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

export const PromotionSchema = type({
  'promotionAmount?': AmountSchema.describe(
    '[required] Amount of the promotion. The values here are the promotion applied to the unit price pretax and to the total of the tax amounts.',
  ),
  'promotionId?': type('string').describe('[required] ID of the promotion.'),
})

export type Promotion = typeof PromotionSchema.infer

export const InvoiceSummarySchema = type({
  'additionalChargeSummaries?': type(InvoiceSummaryAdditionalChargeSummarySchema)
    .array()
    .describe('Summary of the total amounts of the additional charges.'),
  'customerBalance?': AmountSchema.describe('Deprecated.'),
  'googleBalance?': AmountSchema.describe('Deprecated.'),
  'merchantBalance?': AmountSchema.describe('Deprecated.'),
  'productTotal?': AmountSchema.describe('[required] Total price for the product.'),
  'promotionSummaries?': type(PromotionSchema).array().describe('Deprecated.'),
})

export type InvoiceSummary = typeof InvoiceSummarySchema.infer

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
  'country?': type('string').describe('Required. CLDR country code (e.g. "US").'),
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
  'gmbEmail?': type('string').describe('The GMB account. Required only for RequestGmbAccess.'),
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
  'gmbAccounts?': GmbAccountsSchema.describe('The list of accessible GMB accounts.'),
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
    'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsCustomBatchResponse".',
  ),
})

export type LiasettingsCustomBatchResponse = typeof LiasettingsCustomBatchResponseSchema.infer

export const LiasettingsGetAccessibleGmbAccountsResponseSchema = type({
  'accountId?': type('string').describe('The ID of the Merchant Center account.'),
  'gmbAccounts?': type(GmbAccountsGmbAccountSchema)
    .array()
    .describe('A list of GMB accounts which are available to the merchant.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsGetAccessibleGmbAccountsResponse".',
  ),
})

export type LiasettingsGetAccessibleGmbAccountsResponse =
  typeof LiasettingsGetAccessibleGmbAccountsResponseSchema.infer

export const LiasettingsListPosDataProvidersResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsListPosDataProvidersResponse".',
  ),
  'posDataProviders?': type(PosDataProvidersSchema)
    .array()
    .describe('The list of POS data providers for each eligible country'),
})

export type LiasettingsListPosDataProvidersResponse =
  typeof LiasettingsListPosDataProvidersResponseSchema.infer

export const LiasettingsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of LIA settings.',
  ),
  'resources?': type(LiaSettingsSchema).array(),
})

export type LiasettingsListResponse = typeof LiasettingsListResponseSchema.infer

export const LiasettingsRequestGmbAccessResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsRequestGmbAccessResponse".',
  ),
})

export type LiasettingsRequestGmbAccessResponse =
  typeof LiasettingsRequestGmbAccessResponseSchema.infer

export const LiasettingsRequestInventoryVerificationResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsRequestInventoryVerificationResponse".',
  ),
})

export type LiasettingsRequestInventoryVerificationResponse =
  typeof LiasettingsRequestInventoryVerificationResponseSchema.infer

export const LiasettingsSetInventoryVerificationContactResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsSetInventoryVerificationContactResponse".',
  ),
})

export type LiasettingsSetInventoryVerificationContactResponse =
  typeof LiasettingsSetInventoryVerificationContactResponseSchema.infer

export const LiasettingsSetPosDataProviderResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsSetPosDataProviderResponse".',
  ),
})

export type LiasettingsSetPosDataProviderResponse =
  typeof LiasettingsSetPosDataProviderResponseSchema.infer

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
  'channel?': type('string').describe(
    'The item\'s channel (online or local). Acceptable values are: - "`local`" - "`online`" ',
  ),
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
    'The CLDR territory // code of the target country of the product.',
  ),
  'title?': type('string').describe('The title of the product.'),
  'variantAttributes?': type(OrderLineItemProductVariantAttributeSchema)
    .array()
    .describe(
      'Variant attributes for the item. These are dimensions of the product, such as color, gender, material, pattern, and size. You can find a comprehensive list of variant attributes here.',
    ),
})

export type OrderLineItemProduct = typeof OrderLineItemProductSchema.infer

export const MerchantOrderReturnItemSchema = type({
  'customerReturnReason?': CustomerReturnReasonSchema.describe(
    'The reason that the customer chooses to return an item.',
  ),
  'itemId?': type('string').describe(
    'Product level item ID. If the returned items are of the same product, they will have the same ID.',
  ),
  'merchantReturnReason?': RefundReasonSchema.describe(
    'The reason that merchant chooses to accept a return item.',
  ),
  'product?': OrderLineItemProductSchema.describe(
    'Product data from the time of the order placement.',
  ),
  'returnShipmentIds?': type('string[]').describe(
    'IDs of the return shipments that this return item belongs to.',
  ),
  'state?': type('string').describe(
    'State of the item. Acceptable values are: - "`canceled`" - "`new`" - "`received`" - "`refunded`" - "`rejected`" ',
  ),
})

export type MerchantOrderReturnItem = typeof MerchantOrderReturnItemSchema.infer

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
    'Type of the return method. Acceptable values are: - "`byMail`" - "`contactCustomerSupport`" - "`returnless`" ',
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
  'returnShipments?': type(ReturnShipmentSchema).array().describe('Shipments of the return.'),
}).describe(
  'Order return. Production access (all methods) requires the order manager role. Sandbox access does not.',
)

export type MerchantOrderReturn = typeof MerchantOrderReturnSchema.infer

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
  'email?': type('string').describe('Deprecated.'),
  'explicitMarketingPreference?': type('boolean').describe(
    'Deprecated. Please use marketingRightsInfo instead.',
  ),
  'fullName?': type('string').describe('Full name of the customer.'),
  'invoiceReceivingEmail?': type('string').describe(
    'Email address for the merchant to send value-added tax or invoice documentation of the order. Only the last document sent is made available to the customer. For more information, see About automated VAT invoicing for Buy on Google.',
  ),
  'marketingRightsInfo?': OrderCustomerMarketingRightsInfoSchema.describe(
    "Customer's marketing preferences. Contains the marketing opt-in information that is current at the time that the merchant call. User preference selections can change from one order to the next so preferences must be checked with every order.",
  ),
})

export type OrderCustomer = typeof OrderCustomerSchema.infer

export const OrderAddressSchema = type({
  'country?': type('string').describe('CLDR country code (e.g. "US").'),
  'fullAddress?': type('string[]').describe(
    'Strings representing the lines of the printed label for mailing the order, for example: John Smith 1600 Amphitheatre Parkway Mountain View, CA, 94043 United States ',
  ),
  'isPostOfficeBox?': type('boolean').describe('Whether the address is a post office box.'),
  'locality?': type('string').describe(
    'City, town or commune. May also include dependent localities or sublocalities (e.g. neighborhoods or suburbs).',
  ),
  'postalCode?': type('string').describe('Postal Code or ZIP (e.g. "94043").'),
  'recipientName?': type('string').describe('Name of the recipient.'),
  'region?': type('string').describe(
    'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
  ),
  'streetAddress?': type('string[]').describe('Street-level part of the address.'),
})

export type OrderAddress = typeof OrderAddressSchema.infer

export const OrderDeliveryDetailsSchema = type({
  'address?': OrderAddressSchema.describe('The delivery address'),
  'phoneNumber?': type('string').describe('The phone number of the person receiving the delivery.'),
})

export type OrderDeliveryDetails = typeof OrderDeliveryDetailsSchema.infer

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
    'The reason for the cancellation. Orders that are canceled with a noInventory reason will lead to the removal of the product from Buy on Google until you make an update to that product. This will not affect your Shopping ads. Acceptable values are: - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`customerCanceled`" - "`customerInitiatedCancel`" - "`customerSupportRequested`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceError`" - "`returnRefundAbuse`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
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
  'shipByDate?': type('string').describe('Required. The ship by date, in ISO 8601 format.'),
  'type?': type('string').describe(
    'Type of shipment. Indicates whether `deliveryDetails` or `pickupDetails` is applicable for this shipment. Acceptable values are: - "`delivery`" - "`pickup`" ',
  ),
})

export type OrderLineItemShippingDetails = typeof OrderLineItemShippingDetailsSchema.infer

export const OrderLineItemSchema = type({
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
    'Product data as seen by customer from the time of the order placement. Note that certain attributes values (e.g. title or gtin) might be reformatted and no longer match values submitted via product feed.',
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

export const OrderPaymentMethodSchema = type({
  'billingAddress?': OrderAddressSchema.describe('The billing address.'),
  'expirationMonth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The card expiration month (January = 1, February = 2 etc.).',
  ),
  'expirationYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The card expiration year (4-digit, e.g. 2015).',
  ),
  'lastFourDigits?': type('string').describe('The last four digits of the card number.'),
  'phoneNumber?': type('string').describe('The billing phone number.'),
  'type?': type('string').describe(
    'The type of instrument. Acceptable values are: - "`AMEX`" - "`DISCOVER`" - "`JCB`" - "`MASTERCARD`" - "`UNIONPAY`" - "`VISA`" - "``" ',
  ),
})

export type OrderPaymentMethod = typeof OrderPaymentMethodSchema.infer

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
})

export type OrderPickupDetails = typeof OrderPickupDetailsSchema.infer

export const OrderLegacyPromotionBenefitSchema = type({
  'discount?': PriceSchema.describe(
    'The discount in the order price when the promotion is applied.',
  ),
  'offerIds?': type('string[]').describe(
    'The OfferId(s) that were purchased in this order and map to this specific benefit of the promotion.',
  ),
  'subType?': type('string').describe(
    'Further describes the benefit of the promotion. Note that we will expand on this enumeration as we support new promotion sub-types. Acceptable values are: - "`buyMGetMoneyOff`" - "`buyMGetNMoneyOff`" - "`buyMGetNPercentOff`" - "`buyMGetPercentOff`" - "`freeGift`" - "`freeGiftWithItemId`" - "`freeGiftWithValue`" - "`freeOvernightShipping`" - "`freeShipping`" - "`freeTwoDayShipping`" - "`moneyOff`" - "`percentageOff`" - "`rewardPoints`" - "`salePrice`" ',
  ),
  'taxImpact?': PriceSchema.describe('The impact on tax when the promotion is applied.'),
  'type?': type('string').describe(
    'Describes whether the promotion applies to products (e.g. 20% off) or to shipping (e.g. Free Shipping). Acceptable values are: - "`product`" - "`shipping`" ',
  ),
})

export type OrderLegacyPromotionBenefit = typeof OrderLegacyPromotionBenefitSchema.infer

export const OrderLegacyPromotionSchema = type({
  'benefits?': type(OrderLegacyPromotionBenefitSchema).array(),
  'effectiveDates?': type('string').describe(
    'The date and time frame when the promotion is active and ready for validation review. Note that the promotion live time may be delayed for a few hours due to the validation review. Start date and end date are separated by a forward slash (/). The start date is specified by the format (YYYY-MM-DD), followed by the letter ?T?, the time of the day when the sale starts (in Greenwich Mean Time, GMT), followed by an expression of the time zone for the sale. The end date is in the same format.',
  ),
  'genericRedemptionCode?': type('string').describe(
    'Optional. The text code that corresponds to the promotion when applied on the retailer?s website.',
  ),
  'id?': type('string').describe('The unique ID of the promotion.'),
  'longTitle?': type('string').describe('The full title of the promotion.'),
  'productApplicability?': type('string').describe(
    'Whether the promotion is applicable to all products or only specific products. Acceptable values are: - "`allProducts`" - "`specificProducts`" ',
  ),
  'redemptionChannel?': type('string').describe(
    'Indicates that the promotion is valid online. Acceptable values are: - "`online`" ',
  ),
})

export type OrderLegacyPromotion = typeof OrderLegacyPromotionSchema.infer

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
    'The phone number of the carrier fulfilling the delivery. The phone number is formatted as the international notation in ITU-T Recommendation E.123 (e.g., "+41 44 668 1800").',
  ),
  'scheduledDate?': type('string').describe(
    'The date a shipment is scheduled for delivery, in ISO 8601 format.',
  ),
})

export type OrderShipmentScheduledDeliveryDetails =
  typeof OrderShipmentScheduledDeliveryDetailsSchema.infer

export const OrderShipmentSchema = type({
  'carrier?': type('string').describe(
    'The carrier handling the shipment. For supported carriers, Google includes the carrier name and tracking URL in emails to customers. For select supported carriers, Google also automatically updates the shipment status based on the provided shipment ID. *Note:* You can also use unsupported carriers, but emails to customers will not include the carrier name or tracking URL, and there will be no automatic order status updates. Supported carriers for US are: - "`ups`" (United Parcel Service) *automatic status updates* - "`usps`" (United States Postal Service) *automatic status updates* - "`fedex`" (FedEx) *automatic status updates * - "`dhl`" (DHL eCommerce) *automatic status updates* (US only) - "`ontrac`" (OnTrac) *automatic status updates * - "`dhl express`" (DHL Express) - "`deliv`" (Deliv) - "`dynamex`" (TForce) - "`lasership`" (LaserShip) - "`mpx`" (Military Parcel Xpress) - "`uds`" (United Delivery Service) - "`efw`" (Estes Forwarding Worldwide) - "`jd logistics`" (JD Logistics) - "`yunexpress`" (YunExpress) - "`china post`" (China Post) - "`china ems`" (China Post Express Mail Service) - "`singapore post`" (Singapore Post) - "`pos malaysia`" (Pos Malaysia) - "`postnl`" (PostNL) - "`ptt`" (PTT Turkish Post) - "`eub`" (ePacket) - "`chukou1`" (Chukou1 Logistics) - "`bestex`" (Best Express) - "`canada post`" (Canada Post) - "`purolator`" (Purolator) - "`canpar`" (Canpar) - "`india post`" (India Post) - "`blue dart`" (Blue Dart) - "`delhivery`" (Delhivery) - "`dtdc`" (DTDC) - "`tpc india`" (TPC India) Supported carriers for FR are: - "`la poste`" (La Poste) *automatic status updates * - "`colissimo`" (Colissimo by La Poste) *automatic status updates* - "`ups`" (United Parcel Service) *automatic status updates * - "`chronopost`" (Chronopost by La Poste) - "`gls`" (General Logistics Systems France) - "`dpd`" (DPD Group by GeoPost) - "`bpost`" (Belgian Post Group) - "`colis prive`" (Colis Privé) - "`boxtal`" (Boxtal) - "`geodis`" (GEODIS) - "`tnt`" (TNT) - "`db schenker`" (DB Schenker) - "`aramex`" (Aramex) ',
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
  'status?': type('string').describe(
    'The status of the shipment. Acceptable values are: - "`delivered`" - "`readyForPickup`" - "`shipped`" - "`undeliverable`" ',
  ),
  'trackingId?': type('string').describe('The tracking ID for the shipment.'),
})

export type OrderShipment = typeof OrderShipmentSchema.infer

export const OrderSchema = type({
  'acknowledged?': type('boolean').describe('Whether the order was acknowledged.'),
  'channelType?': type('string').describe(
    'Deprecated. Acceptable values are: - "`googleExpress`" - "`purchasesOnGoogle`" ',
  ),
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
  'netAmount?': PriceSchema.describe(
    'The net amount for the order. For example, if an order was originally for a grand total of $100 and a refund was issued for $20, the net amount will be $80.',
  ),
  'paymentMethod?': OrderPaymentMethodSchema.describe('The details of the payment method.'),
  'paymentStatus?': type('string').describe(
    'The status of the payment. Acceptable values are: - "`paymentCaptured`" - "`paymentRejected`" - "`paymentSecured`" - "`pendingAuthorization`" ',
  ),
  'pickupDetails?': OrderPickupDetailsSchema.describe(
    'Pickup details for shipments of type `pickup`.',
  ),
  'placedDate?': type('string').describe('The date when the order was placed, in ISO 8601 format.'),
  'promotions?': type(OrderLegacyPromotionSchema)
    .array()
    .describe(
      'The details of the merchant provided promotions applied to the order. To determine which promotions apply to which products, check the `Promotions[].Benefits[].OfferIds` field against the `LineItems[].Product.OfferId` field for each promotion. If a promotion is applied to more than 1 `offerId`, divide the discount value by the number of affected offers to determine how much discount to apply to each `offerId`. Examples: 1. To calculate the line item level discount for a single specific item: For each promotion, subtract the `Promotions[].Benefits[].Discount.value` amount from the `LineItems[].Price.value`. 2. To calculate the line item level discount for multiple quantity of a specific item: For each promotion, divide the `Promotions[].Benefits[].Discount.value` by the quantity of products and substract it from `LineItems[].Product.Price.value` for each quantity item. Only 1 promotion can be applied to an offerId in a given order. To refund an item which had a promotion applied to it, make sure to refund the amount after first subtracting the promotion discount from the item price. More details about the program are here.',
    ),
  'refunds?': type(OrderRefundSchema).array().describe('Refunds for the order.'),
  'shipments?': type(OrderShipmentSchema).array().describe('Shipments of the order.'),
  'shippingCost?': PriceSchema.describe('The total cost of shipping for all items.'),
  'shippingCostTax?': PriceSchema.describe('The tax for the total shipping cost.'),
  'shippingOption?': type('string').describe(
    'Deprecated. Shipping details are provided with line items instead. Acceptable values are: - "`economy`" - "`expedited`" - "`oneDay`" - "`sameDay`" - "`standard`" - "`twoDay`" ',
  ),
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
  'productAmount?': AmountSchema.describe('Total amount for the items.'),
  'productAmountWithRemittedTax?': ProductAmountSchema.describe(
    'Total amount with remitted tax for the items.',
  ),
  'transactionDate?': type('string').describe('The date of the transaction, in ISO 8601 format.'),
})

export type OrderReportTransaction = typeof OrderReportTransactionSchema.infer

export const UnitInvoiceAdditionalChargeSchema = type({
  'additionalChargeAmount?': AmountSchema.describe('[required] Amount of the additional charge.'),
  'additionalChargePromotions?': type(PromotionSchema).array().describe('Deprecated.'),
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
    .describe('Additional charges for a unit, e.g. shipping costs.'),
  'promotions?': type(PromotionSchema).array().describe('Deprecated.'),
  'unitPricePretax?': PriceSchema.describe('[required] Price of the unit, before applying taxes.'),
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
    'Identifies what kind of resource this is. Value: the fixed string "content#orderinvoicesCreateChargeInvoiceResponse".',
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
    'Identifies what kind of resource this is. Value: the fixed string "content#orderinvoicesCreateRefundInvoiceResponse".',
  ),
})

export type OrderinvoicesCreateRefundInvoiceResponse =
  typeof OrderinvoicesCreateRefundInvoiceResponseSchema.infer

export const OrderreportsListDisbursementsResponseSchema = type({
  'disbursements?': type(OrderReportDisbursementSchema)
    .array()
    .describe('The list of disbursements.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#orderreportsListDisbursementsResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of disbursements.',
  ),
})

export type OrderreportsListDisbursementsResponse =
  typeof OrderreportsListDisbursementsResponseSchema.infer

export const OrderreportsListTransactionsResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#orderreportsListTransactionsResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of transactions.',
  ),
  'transactions?': type(OrderReportTransactionSchema).array().describe('The list of transactions.'),
})

export type OrderreportsListTransactionsResponse =
  typeof OrderreportsListTransactionsResponseSchema.infer

export const OrderreturnsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#orderreturnsListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of returns.',
  ),
  'resources?': type(MerchantOrderReturnSchema).array(),
})

export type OrderreturnsListResponse = typeof OrderreturnsListResponseSchema.infer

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
    'Identifies what kind of resource this is. Value: the fixed string "content#ordersAcknowledgeResponse".',
  ),
})

export type OrdersAcknowledgeResponse = typeof OrdersAcknowledgeResponseSchema.infer

export const OrdersAdvanceTestOrderResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#ordersAdvanceTestOrderResponse".',
  ),
})

export type OrdersAdvanceTestOrderResponse = typeof OrdersAdvanceTestOrderResponseSchema.infer

export const OrdersCancelLineItemRequestSchema = type({
  'amount?': PriceSchema.describe('Deprecated. Please use amountPretax and amountTax instead.'),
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
})

export type OrdersCancelLineItemRequest = typeof OrdersCancelLineItemRequestSchema.infer

export const OrdersCancelLineItemResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#ordersCancelLineItemResponse".',
  ),
})

export type OrdersCancelLineItemResponse = typeof OrdersCancelLineItemResponseSchema.infer

export const OrdersCancelRequestSchema = type({
  'operationId?': type('string').describe(
    'The ID of the operation. Unique across all operations for a given order.',
  ),
  'reason?': type('string').describe(
    'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
  ),
  'reasonText?': type('string').describe('The explanation of the reason.'),
})

export type OrdersCancelRequest = typeof OrdersCancelRequestSchema.infer

export const OrdersCancelResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#ordersCancelResponse".',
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
    'Identifies what kind of resource this is. Value: the fixed string "content#ordersCancelTestOrderByCustomerResponse".',
  ),
})

export type OrdersCancelTestOrderByCustomerResponse =
  typeof OrdersCancelTestOrderByCustomerResponseSchema.infer

export const TestOrderCustomerMarketingRightsInfoSchema = type({
  'explicitMarketingPreference?': type('string').describe(
    'Last know user use selection regards marketing preferences. In certain cases selection might not be known, so this field would be empty. Acceptable values are: - "`denied`" - "`granted`" ',
  ),
  'lastUpdatedTimestamp?': type('string').describe(
    "Timestamp when last time marketing preference was updated. Could be empty, if user wasn't offered a selection yet.",
  ),
})

export type TestOrderCustomerMarketingRightsInfo =
  typeof TestOrderCustomerMarketingRightsInfoSchema.infer

export const TestOrderCustomerSchema = type({
  'email?': type('string').describe(
    'Required. Email address of the customer. Acceptable values are: - "`pog.dwight.schrute@gmail.com`" - "`pog.jim.halpert@gmail.com`" - "`penpog.pam.beesly@gmail.comding`" ',
  ),
  'explicitMarketingPreference?': type('boolean').describe(
    'Deprecated. Please use marketingRightsInfo instead.',
  ),
  'fullName?': type('string').describe('Full name of the customer.'),
  'marketingRightsInfo?': TestOrderCustomerMarketingRightsInfoSchema.describe(
    "Customer's marketing preferences.",
  ),
})

export type TestOrderCustomer = typeof TestOrderCustomerSchema.infer

export const TestOrderLineItemProductSchema = type({
  'brand?': type('string').describe('Required. Brand of the item.'),
  'channel?': type('string').describe('Deprecated. Acceptable values are: - "`online`" '),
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
    'Required. The CLDR territory // code of the target country of the product.',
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
  'unitTax?': PriceSchema.describe('Deprecated. Ignored if provided.'),
})

export type TestOrderLineItem = typeof TestOrderLineItemSchema.infer

export const TestOrderPaymentMethodSchema = type({
  'expirationMonth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The card expiration month (January = 1, February = 2 etc.).',
  ),
  'expirationYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The card expiration year (4-digit, e.g. 2015).',
  ),
  'lastFourDigits?': type('string').describe('The last four digits of the card number.'),
  'predefinedBillingAddress?': type('string').describe(
    'The billing address. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
  ),
  'type?': type('string').describe(
    'The type of instrument. Note that real orders might have different values than the four values accepted by `createTestOrder`. Acceptable values are: - "`AMEX`" - "`DISCOVER`" - "`MASTERCARD`" - "`VISA`" ',
  ),
})

export type TestOrderPaymentMethod = typeof TestOrderPaymentMethodSchema.infer

export const TestOrderSchema = type({
  'customer?': TestOrderCustomerSchema.describe(
    'Required. The details of the customer who placed the order.',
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
  'paymentMethod?': TestOrderPaymentMethodSchema.describe('The details of the payment method.'),
  'predefinedDeliveryAddress?': type('string').describe(
    'Required. Identifier of one of the predefined delivery addresses for the delivery. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
  ),
  'predefinedPickupDetails?': type('string').describe(
    'Identifier of one of the predefined pickup details. Required for orders containing line items with shipping type `pickup`. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
  ),
  'promotions?': type(OrderLegacyPromotionSchema)
    .array()
    .describe('Deprecated. Ignored if provided.'),
  'shippingCost?': PriceSchema.describe(
    'Required. The price of shipping for all items. Shipping tax is automatically calculated for orders where marketplace facilitator tax laws are applicable. Otherwise, tax settings from Merchant Center are applied. Note that shipping is not taxed in certain states.',
  ),
  'shippingCostTax?': PriceSchema.describe('Deprecated. Ignored if provided.'),
  'shippingOption?': type('string').describe(
    'Required. The requested shipping option. Acceptable values are: - "`economy`" - "`expedited`" - "`oneDay`" - "`sameDay`" - "`standard`" - "`twoDay`" ',
  ),
})

export type TestOrder = typeof TestOrderSchema.infer

export const OrdersCreateTestOrderRequestSchema = type({
  'country?': type('string').describe(
    'The CLDR territory code of the country of the test order to create. Affects the currency and addresses of orders created via `template_name`, or the addresses of orders created via `test_order`. Acceptable values are: - "`US`" - "`FR`" Defaults to `US`.',
  ),
  'templateName?': type('string').describe(
    'The test order template to use. Specify as an alternative to `testOrder` as a shortcut for retrieving a template and then creating an order using that template. Acceptable values are: - "`template1`" - "`template1a`" - "`template1b`" - "`template2`" - "`template3`" ',
  ),
  'testOrder?': TestOrderSchema.describe('The test order to create.'),
})

export type OrdersCreateTestOrderRequest = typeof OrdersCreateTestOrderRequestSchema.infer

export const OrdersCreateTestOrderResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#ordersCreateTestOrderResponse".',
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
    'Identifies what kind of resource this is. Value: the fixed string "content#ordersCreateTestReturnResponse".',
  ),
  'returnId?': type('string').describe('The ID of the newly created test order return.'),
})

export type OrdersCreateTestReturnResponse = typeof OrdersCreateTestReturnResponseSchema.infer

export const OrdersCustomBatchRequestEntryCancelSchema = type({
  'reason?': type('string').describe(
    'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
  ),
  'reasonText?': type('string').describe('The explanation of the reason.'),
})

export type OrdersCustomBatchRequestEntryCancel =
  typeof OrdersCustomBatchRequestEntryCancelSchema.infer

export const OrdersCustomBatchRequestEntryCancelLineItemSchema = type({
  'amount?': PriceSchema.describe('Deprecated. Please use amountPretax and amountTax instead.'),
  'amountPretax?': PriceSchema.describe(
    'Amount to refund for the cancelation. Optional. If not set, Google will calculate the default based on the price and tax of the items involved. The amount must not be larger than the net amount left on the order.',
  ),
  'amountTax?': PriceSchema.describe(
    'Tax amount that corresponds to cancellation amount in amountPretax. Optional, but if filled, then amountPretax must be set. Calculated automatically if not provided.',
  ),
  'lineItemId?': type('string').describe(
    'The ID of the line item to cancel. Either lineItemId or productId is required.',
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
})

export type OrdersCustomBatchRequestEntryCancelLineItem =
  typeof OrdersCustomBatchRequestEntryCancelLineItemSchema.infer

export const OrdersCustomBatchRequestEntryInStoreRefundLineItemSchema = type({
  'amountPretax?': PriceSchema.describe('The amount that is refunded. Required.'),
  'amountTax?': PriceSchema.describe(
    'Tax amount that correspond to refund amount in amountPretax. Required.',
  ),
  'lineItemId?': type('string').describe(
    'The ID of the line item to return. Either lineItemId or productId is required.',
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
})

export type OrdersCustomBatchRequestEntryInStoreRefundLineItem =
  typeof OrdersCustomBatchRequestEntryInStoreRefundLineItemSchema.infer

export const OrdersCustomBatchRequestEntryRefundSchema = type({
  'amount?': PriceSchema.describe('Deprecated. Please use amountPretax and amountTax instead.'),
  'amountPretax?': PriceSchema.describe(
    'The amount that is refunded. Either amount or amountPretax should be filled.',
  ),
  'amountTax?': PriceSchema.describe(
    'Tax amount that corresponds to refund amount in amountPretax. Optional, but if filled, amountPretax must be set. Calculated automatically if not provided.',
  ),
  'reason?': type('string').describe(
    'The reason for the refund. Acceptable values are: - "`adjustment`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`deliveredLateByCarrier`" - "`feeAdjustment`" - "`lateShipmentCredit`" - "`noInventory`" - "`other`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`shippingCostAdjustment`" - "`taxAdjustment`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" ',
  ),
  'reasonText?': type('string').describe('The explanation of the reason.'),
})

export type OrdersCustomBatchRequestEntryRefund =
  typeof OrdersCustomBatchRequestEntryRefundSchema.infer

export const OrdersCustomBatchRequestEntryRejectReturnLineItemSchema = type({
  'lineItemId?': type('string').describe(
    'The ID of the line item to return. Either lineItemId or productId is required.',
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

export type OrdersCustomBatchRequestEntryRejectReturnLineItem =
  typeof OrdersCustomBatchRequestEntryRejectReturnLineItemSchema.infer

export const OrdersCustomBatchRequestEntryReturnLineItemSchema = type({
  'lineItemId?': type('string').describe(
    'The ID of the line item to return. Either lineItemId or productId is required.',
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
})

export type OrdersCustomBatchRequestEntryReturnLineItem =
  typeof OrdersCustomBatchRequestEntryReturnLineItemSchema.infer

export const OrdersCustomBatchRequestEntryReturnRefundLineItemSchema = type({
  'amountPretax?': PriceSchema.describe(
    'The amount that is refunded. If omitted, refundless return is assumed (same as calling returnLineItem method).',
  ),
  'amountTax?': PriceSchema.describe(
    'Tax amount that corresponds to refund amount in amountPretax. Optional, but if filled, then amountPretax must be set. Calculated automatically if not provided.',
  ),
  'lineItemId?': type('string').describe(
    'The ID of the line item to return. Either lineItemId or productId is required.',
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
})

export type OrdersCustomBatchRequestEntryReturnRefundLineItem =
  typeof OrdersCustomBatchRequestEntryReturnRefundLineItemSchema.infer

export const OrdersCustomBatchRequestEntrySetLineItemMetadataSchema = type({
  'annotations?': type(OrderMerchantProvidedAnnotationSchema).array(),
  'lineItemId?': type('string').describe(
    'The ID of the line item to set metadata. Either lineItemId or productId is required.',
  ),
  'productId?': type('string').describe(
    'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
  ),
})

export type OrdersCustomBatchRequestEntrySetLineItemMetadata =
  typeof OrdersCustomBatchRequestEntrySetLineItemMetadataSchema.infer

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

export const OrdersCustomBatchRequestEntryShipLineItemsSchema = type({
  'carrier?': type('string').describe(
    'Deprecated. Please use shipmentInfo instead. The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
  ),
  'lineItems?': type(OrderShipmentLineItemShipmentSchema).array().describe('Line items to ship.'),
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
})

export type OrdersCustomBatchRequestEntryShipLineItems =
  typeof OrdersCustomBatchRequestEntryShipLineItemsSchema.infer

export const OrdersCustomBatchRequestEntryUpdateLineItemShippingDetailsSchema = type({
  'deliverByDate?': type('string').describe(
    'Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
  ),
  'lineItemId?': type('string').describe(
    'The ID of the line item to set metadata. Either lineItemId or productId is required.',
  ),
  'productId?': type('string').describe(
    'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
  ),
  'shipByDate?': type('string').describe(
    'Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
  ),
})

export type OrdersCustomBatchRequestEntryUpdateLineItemShippingDetails =
  typeof OrdersCustomBatchRequestEntryUpdateLineItemShippingDetailsSchema.infer

export const OrdersCustomBatchRequestEntryUpdateShipmentSchema = type({
  'carrier?': type('string').describe(
    'The carrier handling the shipment. Not updated if missing. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
  ),
  'deliveryDate?': type('string').describe(
    'Date on which the shipment has been delivered, in ISO 8601 format. Optional and can be provided only if `status` is `delivered`.',
  ),
  'shipmentId?': type('string').describe('The ID of the shipment.'),
  'status?': type('string').describe(
    'New status for the shipment. Not updated if missing. Acceptable values are: - "`delivered`" - "`undeliverable`" - "`readyForPickup`" ',
  ),
  'trackingId?': type('string').describe(
    'The tracking ID for the shipment. Not updated if missing.',
  ),
})

export type OrdersCustomBatchRequestEntryUpdateShipment =
  typeof OrdersCustomBatchRequestEntryUpdateShipmentSchema.infer

export const OrdersCustomBatchRequestEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'An entry ID, unique within the batch request.',
  ),
  'cancel?': OrdersCustomBatchRequestEntryCancelSchema.describe('Required for `cancel` method.'),
  'cancelLineItem?': OrdersCustomBatchRequestEntryCancelLineItemSchema.describe(
    'Required for `cancelLineItem` method.',
  ),
  'inStoreRefundLineItem?': OrdersCustomBatchRequestEntryInStoreRefundLineItemSchema.describe(
    'Required for `inStoreReturnLineItem` method.',
  ),
  'merchantId?': type('string').describe('The ID of the managing account.'),
  'merchantOrderId?': type('string').describe(
    'The merchant order ID. Required for `updateMerchantOrderId` and `getByMerchantOrderId` methods.',
  ),
  'method?': type('string').describe(
    'The method of the batch entry. Acceptable values are: - "`acknowledge`" - "`cancel`" - "`cancelLineItem`" - "`get`" - "`getByMerchantOrderId`" - "`inStoreRefundLineItem`" - "`refund`" - "`rejectReturnLineItem`" - "`returnLineItem`" - "`returnRefundLineItem`" - "`setLineItemMetadata`" - "`shipLineItems`" - "`updateLineItemShippingDetails`" - "`updateMerchantOrderId`" - "`updateShipment`" ',
  ),
  'operationId?': type('string').describe(
    'The ID of the operation. Unique across all operations for a given order. Required for all methods beside `get` and `getByMerchantOrderId`.',
  ),
  'orderId?': type('string').describe(
    'The ID of the order. Required for all methods beside `getByMerchantOrderId`.',
  ),
  'refund?': OrdersCustomBatchRequestEntryRefundSchema.describe('Required for `refund` method.'),
  'rejectReturnLineItem?': OrdersCustomBatchRequestEntryRejectReturnLineItemSchema.describe(
    'Required for `rejectReturnLineItem` method.',
  ),
  'returnLineItem?': OrdersCustomBatchRequestEntryReturnLineItemSchema.describe(
    'Required for `returnLineItem` method.',
  ),
  'returnRefundLineItem?': OrdersCustomBatchRequestEntryReturnRefundLineItemSchema.describe(
    'Required for `returnRefundLineItem` method.',
  ),
  'setLineItemMetadata?': OrdersCustomBatchRequestEntrySetLineItemMetadataSchema.describe(
    'Required for `setLineItemMetadata` method.',
  ),
  'shipLineItems?': OrdersCustomBatchRequestEntryShipLineItemsSchema.describe(
    'Required for `shipLineItems` method.',
  ),
  'updateLineItemShippingDetails?':
    OrdersCustomBatchRequestEntryUpdateLineItemShippingDetailsSchema.describe(
      'Required for `updateLineItemShippingDate` method.',
    ),
  'updateShipment?': OrdersCustomBatchRequestEntryUpdateShipmentSchema.describe(
    'Required for `updateShipment` method.',
  ),
})

export type OrdersCustomBatchRequestEntry = typeof OrdersCustomBatchRequestEntrySchema.infer

export const OrdersCustomBatchRequestSchema = type({
  'entries?': type(OrdersCustomBatchRequestEntrySchema)
    .array()
    .describe('The request entries to be processed in the batch.'),
})

export type OrdersCustomBatchRequest = typeof OrdersCustomBatchRequestSchema.infer

export const OrdersCustomBatchResponseEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The ID of the request entry this entry responds to.',
  ),
  'errors?': ErrorsSchema.describe('A list of errors defined if and only if the request failed.'),
  'executionStatus?': type('string').describe(
    'The status of the execution. Only defined if 1. the request was successful; and 2. the method is not `get`, `getByMerchantOrderId`, or one of the test methods. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCustomBatchResponseEntry`"',
  ),
  'order?': OrderSchema.describe(
    'The retrieved order. Only defined if the method is `get` and if the request was successful.',
  ),
})

export type OrdersCustomBatchResponseEntry = typeof OrdersCustomBatchResponseEntrySchema.infer

export const OrdersCustomBatchResponseSchema = type({
  'entries?': type(OrdersCustomBatchResponseEntrySchema)
    .array()
    .describe('The result of the execution of the batch requests.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#ordersCustomBatchResponse".',
  ),
})

export type OrdersCustomBatchResponse = typeof OrdersCustomBatchResponseSchema.infer

export const OrdersGetByMerchantOrderIdResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#ordersGetByMerchantOrderIdResponse".',
  ),
  'order?': OrderSchema.describe('The requested order.'),
})

export type OrdersGetByMerchantOrderIdResponse =
  typeof OrdersGetByMerchantOrderIdResponseSchema.infer

export const OrdersGetTestOrderTemplateResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#ordersGetTestOrderTemplateResponse".',
  ),
  'template?': TestOrderSchema.describe('The requested test order template.'),
})

export type OrdersGetTestOrderTemplateResponse =
  typeof OrdersGetTestOrderTemplateResponseSchema.infer

export const OrdersInStoreRefundLineItemRequestSchema = type({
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
})

export type OrdersInStoreRefundLineItemRequest =
  typeof OrdersInStoreRefundLineItemRequestSchema.infer

export const OrdersInStoreRefundLineItemResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#ordersInStoreRefundLineItemResponse".',
  ),
})

export type OrdersInStoreRefundLineItemResponse =
  typeof OrdersInStoreRefundLineItemResponseSchema.infer

export const OrdersListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#ordersListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of orders.',
  ),
  'resources?': type(OrderSchema).array(),
})

export type OrdersListResponse = typeof OrdersListResponseSchema.infer

export const OrdersRefundRequestSchema = type({
  'amount?': PriceSchema.describe('Deprecated. Please use amountPretax and amountTax instead.'),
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
})

export type OrdersRefundRequest = typeof OrdersRefundRequestSchema.infer

export const OrdersRefundResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#ordersRefundResponse".',
  ),
})

export type OrdersRefundResponse = typeof OrdersRefundResponseSchema.infer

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
    'Identifies what kind of resource this is. Value: the fixed string "content#ordersRejectReturnLineItemResponse".',
  ),
})

export type OrdersRejectReturnLineItemResponse =
  typeof OrdersRejectReturnLineItemResponseSchema.infer

export const OrdersReturnLineItemRequestSchema = type({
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
})

export type OrdersReturnLineItemRequest = typeof OrdersReturnLineItemRequestSchema.infer

export const OrdersReturnLineItemResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#ordersReturnLineItemResponse".',
  ),
})

export type OrdersReturnLineItemResponse = typeof OrdersReturnLineItemResponseSchema.infer

export const OrdersReturnRefundLineItemRequestSchema = type({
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
})

export type OrdersReturnRefundLineItemRequest = typeof OrdersReturnRefundLineItemRequestSchema.infer

export const OrdersReturnRefundLineItemResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#ordersReturnRefundLineItemResponse".',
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
    'Identifies what kind of resource this is. Value: the fixed string "content#ordersSetLineItemMetadataResponse".',
  ),
})

export type OrdersSetLineItemMetadataResponse = typeof OrdersSetLineItemMetadataResponseSchema.infer

export const OrdersShipLineItemsRequestSchema = type({
  'carrier?': type('string').describe(
    'Deprecated. Please use shipmentInfo instead. The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
  ),
  'lineItems?': type(OrderShipmentLineItemShipmentSchema).array().describe('Line items to ship.'),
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
})

export type OrdersShipLineItemsRequest = typeof OrdersShipLineItemsRequestSchema.infer

export const OrdersShipLineItemsResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#ordersShipLineItemsResponse".',
  ),
})

export type OrdersShipLineItemsResponse = typeof OrdersShipLineItemsResponseSchema.infer

export const OrdersUpdateLineItemShippingDetailsRequestSchema = type({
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
})

export type OrdersUpdateLineItemShippingDetailsRequest =
  typeof OrdersUpdateLineItemShippingDetailsRequestSchema.infer

export const OrdersUpdateLineItemShippingDetailsResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#ordersUpdateLineItemShippingDetailsResponse".',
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
    'Identifies what kind of resource this is. Value: the fixed string "content#ordersUpdateMerchantOrderIdResponse".',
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
})

export type OrdersUpdateShipmentRequest = typeof OrdersUpdateShipmentRequestSchema.infer

export const OrdersUpdateShipmentResponseSchema = type({
  'executionStatus?': type('string').describe(
    'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#ordersUpdateShipmentResponse".',
  ),
})

export type OrdersUpdateShipmentResponse = typeof OrdersUpdateShipmentResponseSchema.infer

export const PickupCarrierServiceSchema = type({
  'carrierName?': type('string').describe(
    'The name of the pickup carrier (e.g., `"UPS"`). Required.',
  ),
  'serviceName?': type('string').describe(
    'The name of the pickup service (e.g., `"Access point"`). Required.',
  ),
})

export type PickupCarrierService = typeof PickupCarrierServiceSchema.infer

export const PickupServicesPickupServiceSchema = type({
  'carrierName?': type('string').describe(
    'The name of the carrier (e.g., `"UPS"`). Always present.',
  ),
  'country?': type('string').describe(
    'The CLDR country code of the carrier (e.g., "US"). Always present.',
  ),
  'serviceName?': type('string').describe(
    'The name of the pickup service (e.g., `"Access point"`). Always present.',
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
    "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
    "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
    'Identifies what kind of resource this is. Value: the fixed string "content#posCustomBatchResponse".',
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
    "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
    'Identifies what kind of resource this is. Value: the fixed string "content#posInventoryResponse".',
  ),
  'price?': PriceSchema.describe('Required. The current price of the item.'),
  'quantity?': type('string').describe('Required. The available quantity of the item.'),
  'storeCode?': type('string').describe(
    "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
  ),
  'targetCountry?': type('string').describe('Required. The CLDR territory code for the item.'),
  'timestamp?': type('string').describe('Required. The inventory timestamp, in ISO 8601 format.'),
})

export type PosInventoryResponse = typeof PosInventoryResponseSchema.infer

export const PosListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#posListResponse".',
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
    "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
    'Identifies what kind of resource this is. Value: the fixed string "content#posSaleResponse".',
  ),
  'price?': PriceSchema.describe('Required. The price of the item.'),
  'quantity?': type('string').describe(
    'Required. The relative change of the available quantity. Negative for items returned.',
  ),
  'saleId?': type('string').describe('A unique ID to group items from the same sale event.'),
  'storeCode?': type('string').describe(
    "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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

export const ProductAspectSchema = type({
  'aspectName?': type('string').describe('Deprecated.'),
  'destinationName?': type('string').describe('Deprecated.'),
  'intention?': type('string').describe('Deprecated.'),
})

export type ProductAspect = typeof ProductAspectSchema.infer

export const ProductDestinationSchema = type({
  'destinationName?': type('string').describe('The name of the destination.'),
  'intention?': type('string').describe(
    'Whether the destination is required, excluded or should be validated. Acceptable values are: - "`default`" - "`excluded`" - "`optional`" - "`required`" ',
  ),
})

export type ProductDestination = typeof ProductDestinationSchema.infer

export const ProductShippingSchema = type({
  'country?': type('string').describe(
    'The CLDR territory code of the country to which an item will ship.',
  ),
  'locationGroupName?': type('string').describe(
    'The location where the shipping is applicable, represented by a location group name.',
  ),
  'locationId?': type('string').describe(
    'The numeric ID of a location that the shipping rate applies to as defined in the AdWords API.',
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

export const ProductTaxSchema = type({
  'country?': type('string').describe(
    'The country within which the item is taxed, specified as a CLDR territory code.',
  ),
  'locationId?': type('string').describe(
    'The numeric ID of a location that the tax rate applies to as defined in the AdWords API.',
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
  'costOfGoodsSold?': PriceSchema.describe('Cost of goods sold. Used for gross profit reporting.'),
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
  'displayAdsValue?': type('number').describe('Offer margin for dynamic remarketing campaigns.'),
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
  'link?': type('string').describe("URL directly linking to your item's page on your website."),
  'loyaltyPoints?': LoyaltyPointsSchema.describe(
    'Loyalty points that users receive after purchasing the item. Japan only.',
  ),
  'material?': type('string').describe('The material of which the item is made.'),
  'maxEnergyEfficiencyClass?': type('string').describe(
    'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
  ),
  'maxHandlingTime?': type('string').describe('Maximal product handling time (in business days).'),
  'minEnergyEfficiencyClass?': type('string').describe(
    'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
  ),
  'minHandlingTime?': type('string').describe('Minimal product handling time (in business days).'),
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
  'shippingHeight?': ProductShippingDimensionSchema.describe('Height of the item for shipping.'),
  'shippingLabel?': type('string').describe(
    'The shipping label of the product, used to group product in account-level shipping rules.',
  ),
  'shippingLength?': ProductShippingDimensionSchema.describe('Length of the item for shipping.'),
  'shippingWeight?': ProductShippingWeightSchema.describe('Weight of the item for shipping.'),
  'shippingWidth?': ProductShippingDimensionSchema.describe('Width of the item for shipping.'),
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
  'targetCountry?': type('string').describe('Required. The CLDR territory code for the item.'),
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
}).describe(
  ' Required product attributes are primarily defined by the products data specification. See the Products Data Specification Help Center article for information. Product data. After inserting, updating, or deleting a product, it may take several minutes before changes take effect.',
)

export type Product = typeof ProductSchema.infer

export const ProductStatusDataQualityIssueSchema = type({
  'destination?': 'string',
  'detail?': 'string',
  'fetchStatus?': 'string',
  'id?': 'string',
  'location?': 'string',
  'severity?': 'string',
  'timestamp?': 'string',
  'valueOnLandingPage?': 'string',
  'valueProvided?': 'string',
})

export type ProductStatusDataQualityIssue = typeof ProductStatusDataQualityIssueSchema.infer

export const ProductStatusDestinationStatusSchema = type({
  'approvalPending?': type('boolean').describe(
    'Whether the approval status might change due to further processing.',
  ),
  'approvalStatus?': type('string').describe(
    'The destination\'s approval status. Acceptable values are: - "`approved`" - "`disapproved`" ',
  ),
  'destination?': type('string').describe('The name of the destination'),
  'intention?': type('string').describe(
    'Provided for backward compatibility only. Always set to "required". Acceptable values are: - "`default`" - "`excluded`" - "`optional`" - "`required`" ',
  ),
})

export type ProductStatusDestinationStatus = typeof ProductStatusDestinationStatusSchema.infer

export const ProductStatusItemLevelIssueSchema = type({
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
  'dataQualityIssues?': type(ProductStatusDataQualityIssueSchema)
    .array()
    .describe('DEPRECATED - never populated'),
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
  'product?': ProductSchema.describe('Product data after applying all the join inputs.'),
  'productId?': type('string').describe('The ID of the product for which status is reported.'),
  'title?': type('string').describe('The title of the product.'),
}).describe('The status of a product, i.e., information about a product computed asynchronously.')

export type ProductStatus = typeof ProductStatusSchema.infer

export const ProductsCustomBatchRequestEntrySchema = type({
  'batchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'An entry ID, unique within the batch request.',
  ),
  'merchantId?': type('string').describe('The ID of the managing account.'),
  'method?': type('string').describe(
    'The method of the batch entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" ',
  ),
  'product?': ProductSchema.describe(
    'The product to insert. Only required if the method is `insert`.',
  ),
  'productId?': type('string').describe(
    'The ID of the product to get or delete. Only defined if the method is `get` or `delete`.',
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
  'errors?': ErrorsSchema.describe('A list of errors defined if and only if the request failed.'),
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
    'Identifies what kind of resource this is. Value: the fixed string "content#productsCustomBatchResponse".',
  ),
})

export type ProductsCustomBatchResponse = typeof ProductsCustomBatchResponseSchema.infer

export const ProductsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#productsListResponse".',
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
  'includeAttributes?': 'boolean',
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
  'errors?': ErrorsSchema.describe('A list of errors, if the request failed.'),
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
    'Identifies what kind of resource this is. Value: the fixed string "content#productstatusesCustomBatchResponse".',
  ),
})

export type ProductstatusesCustomBatchResponse =
  typeof ProductstatusesCustomBatchResponseSchema.infer

export const ProductstatusesListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#productstatusesListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of products statuses.',
  ),
  'resources?': type(ProductStatusSchema).array(),
})

export type ProductstatusesListResponse = typeof ProductstatusesListResponseSchema.infer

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
    'A percentage of the price represented as a number in decimal notation (e.g., `"5.4"`). Can only be set if all other fields are not set.',
  ),
  'subtableName?': type('string').describe(
    'The name of a subtable. Can only be set in table cells (i.e., not for single values), and only if all other fields are not set.',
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
    'The value of the rate group (e.g. flat rate $10). Can only be set if `mainTable` and `subtables` are not set.',
  ),
  'subtables?': type(TableSchema)
    .array()
    .describe(
      'A list of subtables referred to by `mainTable`. Can only be set if `mainTable` is set.',
    ),
})

export type RateGroup = typeof RateGroupSchema.infer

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
    'The carrier-service pair delivering items to collection points. The list of supported pickup services can be retrieved via the `getSupportedPickupServices` method. Required if and only if the service delivery type is `pickup`.',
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
  'errors?': ErrorsSchema.describe('A list of errors defined if, and only if, the request failed.'),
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
    'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsCustomBatchResponse".',
  ),
})

export type ShippingsettingsCustomBatchResponse =
  typeof ShippingsettingsCustomBatchResponseSchema.infer

export const ShippingsettingsGetSupportedCarriersResponseSchema = type({
  'carriers?': type(CarriersCarrierSchema)
    .array()
    .describe('A list of supported carriers. May be empty.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsGetSupportedCarriersResponse".',
  ),
})

export type ShippingsettingsGetSupportedCarriersResponse =
  typeof ShippingsettingsGetSupportedCarriersResponseSchema.infer

export const ShippingsettingsGetSupportedHolidaysResponseSchema = type({
  'holidays?': type(HolidaysHolidaySchema)
    .array()
    .describe('A list of holidays applicable for delivery guarantees. May be empty.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsGetSupportedHolidaysResponse".',
  ),
})

export type ShippingsettingsGetSupportedHolidaysResponse =
  typeof ShippingsettingsGetSupportedHolidaysResponseSchema.infer

export const ShippingsettingsGetSupportedPickupServicesResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsGetSupportedPickupServicesResponse".',
  ),
  'pickupServices?': type(PickupServicesPickupServiceSchema)
    .array()
    .describe('A list of supported pickup services. May be empty.'),
})

export type ShippingsettingsGetSupportedPickupServicesResponse =
  typeof ShippingsettingsGetSupportedPickupServicesResponseSchema.infer

export const ShippingsettingsListResponseSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsListResponse".',
  ),
  'nextPageToken?': type('string').describe(
    'The token for the retrieval of the next page of shipping settings.',
  ),
  'resources?': type(ShippingSettingsSchema).array(),
})

export type ShippingsettingsListResponse = typeof ShippingsettingsListResponseSchema.infer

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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': AccountsCustomBatchRequestSchema['~standard'] },
  response: { '~standard': AccountsCustomBatchResponseSchema['~standard'] },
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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

export const postOrdersBatchHandler = defineHandler({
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
  json: { '~standard': OrdersCustomBatchRequestSchema['~standard'] },
  response: { '~standard': OrdersCustomBatchResponseSchema['~standard'] },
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
      'includeAttributes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ProductstatusesCustomBatchRequestSchema['~standard'] },
  response: { '~standard': ProductstatusesCustomBatchResponseSchema['~standard'] },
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ShippingsettingsCustomBatchRequestSchema['~standard'] },
  response: { '~standard': ShippingsettingsCustomBatchResponseSchema['~standard'] },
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
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': AccountTaxSchema['~standard'] },
  response: { '~standard': AccountTaxSchema['~standard'] },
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
      'language?': 'string',
    })['~standard'],
  },
  response: { '~standard': DatafeedStatusSchema['~standard'] },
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
      'createdEndDate?': 'string',
      'createdStartDate?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orderBy?': "'RETURN_CREATION_TIME_DESC' | 'RETURN_CREATION_TIME_ASC'",
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': OrderreturnsListResponseSchema['~standard'] },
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

export const postMerchantIdOrdersOrderIdRefundHandler = defineHandler({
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
  json: { '~standard': OrdersRefundRequestSchema['~standard'] },
  response: { '~standard': OrdersRefundResponseSchema['~standard'] },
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

export const postMerchantIdOrdersOrderIdReturnLineItemHandler = defineHandler({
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
  json: { '~standard': OrdersReturnLineItemRequestSchema['~standard'] },
  response: { '~standard': OrdersReturnLineItemResponseSchema['~standard'] },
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
      'includeInvalidInsertedItems?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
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
      'includeAttributes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeInvalidInsertedItems?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      'includeAttributes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ProductStatusSchema['~standard'] },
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
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ShippingSettingsSchema['~standard'] },
  response: { '~standard': ShippingSettingsSchema['~standard'] },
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
      templateName: "'TEMPLATE1' | 'TEMPLATE2' | 'TEMPLATE1A' | 'TEMPLATE1B' | 'TEMPLATE3'",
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
