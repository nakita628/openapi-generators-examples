import { t } from 'elysia'

export const AccountAdwordsLinkSchema = t.Object({
  adwordsId: t.Optional(t.String({ description: 'Customer ID of the AdWords account.' })),
  status: t.Optional(
    t.String({
      description:
        'Status of the link between this Merchant Center account and the AdWords account. Upon retrieval, it represents the actual status of the link and can be either `active` if it was approved in Google AdWords or `pending` if it\'s pending approval. Upon insertion, it represents the *intended* status of the link. Re-uploading a link with status `active` when it\'s still pending or with status `pending` when it\'s already active will have no effect: the status will remain unchanged. Re-uploading a link with deprecated status `inactive` is equivalent to not submitting the link at all and will delete the link if it was active or cancel the link request if it was pending. Acceptable values are: - "`active`" - "`pending`" ',
    }),
  ),
})

export const AccountAddressSchema = t.Object({
  country: t.Optional(
    t.String({
      description:
        'CLDR country code (e.g. "US"). This value cannot be set for a sub-account of an MCA. All MCA sub-accounts inherit the country of their parent MCA.',
    }),
  ),
  locality: t.Optional(
    t.String({
      description:
        'City, town or commune. May also include dependent localities or sublocalities (e.g. neighborhoods or suburbs).',
    }),
  ),
  postalCode: t.Optional(t.String({ description: 'Postal code or ZIP (e.g. "94043").' })),
  region: t.Optional(
    t.String({
      description:
        'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
    }),
  ),
  streetAddress: t.Optional(t.String({ description: 'Street-level part of the address.' })),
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
  phoneNumber: t.Optional(t.String({ description: 'The phone number of the business.' })),
})

export const AccountGoogleMyBusinessLinkSchema = t.Object({
  gmbEmail: t.Optional(
    t.String({
      description:
        'The GMB email address of which a specific account within a GMB account. A sample account within a GMB account could be a business account with set of locations, managed under the GMB account.',
    }),
  ),
  status: t.Optional(
    t.String({
      description:
        'Status of the link between this Merchant Center account and the GMB account. Acceptable values are: - "`active`" - "`pending`" ',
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
    adultContent: t.Optional(
      t.Boolean({ description: 'Indicates whether the merchant sells adult content.' }),
    ),
    adwordsLinks: t.Optional(
      t.Array(AccountAdwordsLinkSchema, {
        description:
          'List of linked AdWords accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the AdWords interface or through the AdWords API. To delete an active link, or to cancel a link request, remove it from the list.',
      }),
    ),
    businessInformation: t.Optional(AccountBusinessInformationSchema),
    googleMyBusinessLink: t.Optional(AccountGoogleMyBusinessLinkSchema),
    id: t.Optional(t.String({ description: 'Required for update. Merchant Center account ID.' })),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#account`"',
      }),
    ),
    name: t.Optional(t.String({ description: 'Required. Display name for the account.' })),
    reviewsUrl: t.Optional(
      t.String({
        description: '[DEPRECATED] This field is never returned and will be ignored if provided.',
      }),
    ),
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
          'List of linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
      }),
    ),
  },
  {
    description:
      'Account data. After the creation of a new account it may take a few minutes before it is fully operational. The methods delete, insert, and update require the admin role.',
  },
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

export const AccountStatusExampleItemSchema = t.Object({
  itemId: t.Optional(t.String()),
  link: t.Optional(t.String()),
  submittedValue: t.Optional(t.String()),
  title: t.Optional(t.String()),
  valueOnLandingPage: t.Optional(t.String()),
})

export const AccountStatusDataQualityIssueSchema = t.Object({
  country: t.Optional(t.String()),
  destination: t.Optional(t.String()),
  detail: t.Optional(t.String()),
  displayedValue: t.Optional(t.String()),
  exampleItems: t.Optional(t.Array(AccountStatusExampleItemSchema)),
  id: t.Optional(t.String()),
  lastChecked: t.Optional(t.String()),
  location: t.Optional(t.String()),
  numItems: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  severity: t.Optional(
    t.String({
      description: ' Acceptable values are: - "`critical`" - "`error`" - "`suggestion`" ',
    }),
  ),
  submittedValue: t.Optional(t.String()),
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
    dataQualityIssues: t.Optional(
      t.Array(AccountStatusDataQualityIssueSchema, {
        description: 'DEPRECATED - never populated.',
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
      'The status of an account, i.e., information about its products, which is computed offline and not returned immediately at insertion time.',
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
  { description: 'Tax calculation rule to apply in a state or province (USA only).' },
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
          'Identifies what kind of resource this is. Value: the fixed string "content#accountTax".',
      }),
    ),
    rules: t.Optional(
      t.Array(AccountTaxTaxRuleSchema, {
        description:
          'Tax rules. Updating the tax rules will enable US taxes (not reversible). Defining no rules is equivalent to not charging tax at all.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#accountsAuthInfoResponse".',
    }),
  ),
})

export const AccountsClaimWebsiteResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#accountsClaimWebsiteResponse".',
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
        'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" ',
    }),
  ),
  linkedAccountId: t.Optional(t.String({ description: 'The ID of the linked account.' })),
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
    linkStatus: t.Optional(
      t.String({
        description:
          'Deprecated. This field is never set. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#accountsCustomBatchResponse".',
    }),
  ),
})

export const AccountsLinkRequestSchema = t.Object({
  action: t.Optional(
    t.String({
      description:
        'Action to perform for this link. The `"request"` action is only available to select merchants. Acceptable values are: - "`approve`" - "`remove`" - "`request`" ',
    }),
  ),
  linkType: t.Optional(
    t.String({
      description:
        'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" ',
    }),
  ),
  linkedAccountId: t.Optional(t.String({ description: 'The ID of the linked account.' })),
})

export const AccountsLinkResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#accountsLinkResponse".',
    }),
  ),
})

export const AccountsListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#accountsListResponse".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of accounts.' }),
  ),
  resources: t.Optional(t.Array(AccountSchema)),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#accountstatusesCustomBatchResponse".',
    }),
  ),
})

export const AccountstatusesListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#accountstatusesListResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#accounttaxCustomBatchResponse".',
    }),
  ),
})

export const AccounttaxListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#accounttaxListResponse".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description: 'The token for the retrieval of the next page of account tax settings.',
    }),
  ),
  resources: t.Optional(t.Array(AccountTaxSchema)),
})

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
        'Required. City, town or commune. May also include dependent localities or sublocalities (e.g. neighborhoods or suburbs).',
    }),
  ),
  country: t.Optional(
    t.String({
      description:
        'Required. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml)(e.g. "US").',
    }),
  ),
  postalCode: t.Optional(
    t.String({ description: 'Required. Postal code or ZIP (e.g. "94043"). Required.' }),
  ),
  streetAddress: t.Optional(t.String({ description: 'Street-level part of the address.' })),
})

export const PriceSchema = t.Object({
  currency: t.Optional(t.String({ description: 'The currency of the price.' })),
  value: t.Optional(t.String({ description: 'The price represented as a number.' })),
})

export const AmountSchema = t.Object({
  pretax: t.Optional(PriceSchema),
  tax: t.Optional(PriceSchema),
})

export const BusinessDayConfigSchema = t.Object({
  businessDays: t.Optional(
    t.Array(t.String(), {
      description: 'Regular business days, such as \'"monday"\'. May not be empty.',
    }),
  ),
})

export const CarrierRateSchema = t.Object({
  carrierName: t.Optional(
    t.String({
      description:
        'Carrier service, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved via the `getSupportedCarriers` method. Required.',
    }),
  ),
  carrierService: t.Optional(
    t.String({
      description:
        'Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved via the `getSupportedCarriers` method. Required.',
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
    t.String({ description: 'The CLDR country code of the carrier (e.g., "US"). Always present.' }),
  ),
  eddServices: t.Optional(
    t.Array(t.String(), {
      description:
        'A list of services supported for EDD (Estimated Delivery Date) calculation. This is the list of valid values for WarehouseBasedDeliveryTime.carrierService.',
    }),
  ),
  name: t.Optional(
    t.String({ description: 'The name of the carrier (e.g., `"UPS"`). Always present.' }),
  ),
  services: t.Optional(
    t.Array(t.String(), {
      description:
        'A list of supported services (e.g., `"ground"`) for that carrier. Contains at least one service. This is the list of valid values for CarrierRate.carrierService.',
    }),
  ),
})

export const CustomAttributeSchema = t.Object({
  name: t.Optional(
    t.String({
      description:
        'The name of the attribute. Underscores will be replaced by spaces upon insertion.',
    }),
  ),
  type: t.Optional(
    t.String({
      description:
        'The type of the attribute. Acceptable values are: - "`boolean`" - "`datetimerange`" - "`float`" - "`group`" - "`int`" - "`price`" - "`text`" - "`time`" - "`url`" ',
    }),
  ),
  unit: t.Optional(
    t.String({
      description:
        'Free-form unit of the attribute. Unit can only be used for values of type int, float, or price.',
    }),
  ),
  value: t.Optional(t.String({ description: 'The value of the attribute.' })),
})

export const CustomGroupSchema = t.Object({
  attributes: t.Optional(t.Array(CustomAttributeSchema, { description: 'The sub-attributes.' })),
  name: t.Optional(
    t.String({
      description: 'The name of the group. Underscores will be replaced by spaces upon insertion.',
    }),
  ),
})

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
        'Timezone identifier for the cutoff time. A list of identifiers can be found in the AdWords API documentation. E.g. "Europe/Zurich". Required.',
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
        description: 'Time zone used for schedule. UTC by default. E.g., "America/Los_Angeles".',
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
        'The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
    }),
  ),
  excludedDestinations: t.Optional(
    t.Array(t.String(), {
      description:
        'The list of destinations to exclude for this target (corresponds to unchecked check boxes in Merchant Center).',
    }),
  ),
  includedDestinations: t.Optional(
    t.Array(t.String(), {
      description:
        'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`. List of supported destinations (if available to the account): - DisplayAds - Shopping - ShoppingActions - SurfacesAcrossGoogle ',
    }),
  ),
  language: t.Optional(
    t.String({
      description:
        'The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targets[].country`.',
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
    contentLanguage: t.Optional(
      t.String({
        description:
          '[DEPRECATED] Please use targets[].language instead. The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targetCountry`.',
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
    intendedDestinations: t.Optional(
      t.Array(t.String(), {
        description:
          '[DEPRECATED] Please use targets[].includedDestinations instead. The list of intended destinations (corresponds to checked check boxes in Merchant Center).',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#datafeed`"',
      }),
    ),
    name: t.Optional(
      t.String({ description: 'Required for insert. A descriptive name of the data feed.' }),
    ),
    targetCountry: t.Optional(
      t.String({
        description:
          '[DEPRECATED] Please use targets[].country instead. The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
      }),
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
      t.String({ description: 'The code of the error, e.g., "validation/invalid_value".' }),
    ),
    count: t.Optional(
      t.String({ description: 'The number of occurrences of the error in the feed.' }),
    ),
    examples: t.Optional(
      t.Array(DatafeedStatusExampleSchema, {
        description: 'A list of example occurrences of the error, grouped by product.',
      }),
    ),
    message: t.Optional(t.String({ description: 'The error message, e.g., "Invalid price".' })),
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
      'The status of a datafeed, i.e., the result of the last retrieval of the datafeed computed asynchronously when the feed processing is finished.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#datafeedsCustomBatchResponse".',
    }),
  ),
})

export const DatafeedsFetchNowResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#datafeedsFetchNowResponse".',
    }),
  ),
})

export const DatafeedsListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#datafeedsListResponse".',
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
          'The country for which to get the datafeed status. If this parameter is provided then language must also be provided. Note that for multi-target datafeeds this parameter is required.',
      }),
    ),
    datafeedId: t.Optional(t.String({ description: 'The ID of the data feed to get.' })),
    language: t.Optional(
      t.String({
        description:
          'The language for which to get the datafeed status. If this parameter is provided then country must also be provided. Note that for multi-target datafeeds this parameter is required.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#datafeedstatusesCustomBatchResponse".',
    }),
  ),
})

export const DatafeedstatusesListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#datafeedstatusesListResponse".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of datafeed statuses.' }),
  ),
  resources: t.Optional(t.Array(DatafeedStatusSchema)),
})

export const HolidayCutoffSchema = t.Object({
  deadlineDate: t.Optional(
    t.String({
      description:
        'Date of the order deadline, in ISO 8601 format. E.g. "2016-11-29" for 29th November 2016. Required.',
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
        'Timezone identifier for the deadline hour. A list of identifiers can be found in the AdWords API documentation. E.g. "Europe/Zurich". Required.',
    }),
  ),
  holidayId: t.Optional(t.String({ description: 'Unique identifier for the holiday. Required.' })),
  visibleFromDate: t.Optional(
    t.String({
      description:
        'Date on which the deadline will become visible to consumers in ISO 8601 format. E.g. "2016-10-31" for 31st October 2016. Required.',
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
        'Required. Carrier, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved via the `listSupportedCarriers` method.',
    }),
  ),
  carrierService: t.Optional(
    t.String({
      description:
        'Required. Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved via the `listSupportedCarriers` method. The name of the service must be in the eddSupportedServices list.',
    }),
  ),
  originAdministrativeArea: t.Optional(t.String({ description: "Shipping origin's state." })),
  originCity: t.Optional(t.String({ description: "Shipping origin's city." })),
  originCountry: t.Optional(
    t.String({
      description:
        "Shipping origin's country represented as a [CLDR territory code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml).",
    }),
  ),
  originPostalCode: t.Optional(t.String({ description: 'Shipping origin.' })),
  originStreetAddress: t.Optional(t.String({ description: "Shipping origin's street address" })),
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
        'Maximum number of business days that is spent in transit. 0 means same day delivery, 1 means next day delivery. Must be greater than or equal to `minTransitTimeInDays`.',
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
        'Minimum number of business days that is spent in transit. 0 means same day delivery, 1 means next day delivery. Either `{min,max}TransitTimeInDays` or `transitTimeTable` must be set, but not both.',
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

export const GmbAccountsGmbAccountSchema = t.Object({
  email: t.Optional(t.String({ description: 'The email which identifies the GMB account.' })),
  listingCount: t.Optional(t.String({ description: 'Number of listings under this account.' })),
  name: t.Optional(t.String({ description: 'The name of the GMB account.' })),
  type: t.Optional(t.String({ description: 'The type of the GMB account (User or Business).' })),
})

export const GmbAccountsSchema = t.Object({
  accountId: t.Optional(t.String({ description: 'The ID of the Merchant Center account.' })),
  gmbAccounts: t.Optional(
    t.Array(GmbAccountsGmbAccountSchema, {
      description: 'A list of GMB accounts which are available to the merchant.',
    }),
  ),
})

export const LocationIdSetSchema = t.Object({
  locationIds: t.Optional(
    t.Array(t.String(), {
      description:
        'A non-empty list of location IDs. They must all be of the same location type (e.g., state).',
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
        'The CLDR territory code of the country in which the holiday is available. E.g. "US", "DE", "GB". A holiday cutoff can only be configured in a shipping settings service with matching delivery country. Always present.',
    }),
  ),
  date: t.Optional(
    t.String({
      description:
        'Date of the holiday, in ISO 8601 format. E.g. "2016-12-25" for Christmas 2016. Always present.',
    }),
  ),
  deliveryGuaranteeDate: t.Optional(
    t.String({
      description:
        'Date on which the order has to arrive at the customer\'s, in ISO 8601 format. E.g. "2016-12-24" for 24th December 2016. Always present.',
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

export const PromotionSchema = t.Object({
  promotionAmount: t.Optional(AmountSchema),
  promotionId: t.Optional(t.String({ description: '[required] ID of the promotion.' })),
})

export const InvoiceSummarySchema = t.Object({
  additionalChargeSummaries: t.Optional(
    t.Array(InvoiceSummaryAdditionalChargeSummarySchema, {
      description: 'Summary of the total amounts of the additional charges.',
    }),
  ),
  customerBalance: t.Optional(AmountSchema),
  googleBalance: t.Optional(AmountSchema),
  merchantBalance: t.Optional(AmountSchema),
  productTotal: t.Optional(AmountSchema),
  promotionSummaries: t.Optional(t.Array(PromotionSchema, { description: 'Deprecated.' })),
})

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
  country: t.Optional(t.String({ description: 'Required. CLDR country code (e.g. "US").' })),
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
    t.String({ description: 'The GMB account. Required only for RequestGmbAccess.' }),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsCustomBatchResponse".',
    }),
  ),
})

export const LiasettingsGetAccessibleGmbAccountsResponseSchema = t.Object({
  accountId: t.Optional(t.String({ description: 'The ID of the Merchant Center account.' })),
  gmbAccounts: t.Optional(
    t.Array(GmbAccountsGmbAccountSchema, {
      description: 'A list of GMB accounts which are available to the merchant.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsGetAccessibleGmbAccountsResponse".',
    }),
  ),
})

export const LiasettingsListPosDataProvidersResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsListPosDataProvidersResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsListResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsRequestGmbAccessResponse".',
    }),
  ),
})

export const LiasettingsRequestInventoryVerificationResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsRequestInventoryVerificationResponse".',
    }),
  ),
})

export const LiasettingsSetInventoryVerificationContactResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsSetInventoryVerificationContactResponse".',
    }),
  ),
})

export const LiasettingsSetPosDataProviderResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsSetPosDataProviderResponse".',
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
  channel: t.Optional(
    t.String({
      description:
        'The item\'s channel (online or local). Acceptable values are: - "`local`" - "`online`" ',
    }),
  ),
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
    t.String({ description: 'The CLDR territory // code of the target country of the product.' }),
  ),
  title: t.Optional(t.String({ description: 'The title of the product.' })),
  variantAttributes: t.Optional(
    t.Array(OrderLineItemProductVariantAttributeSchema, {
      description:
        'Variant attributes for the item. These are dimensions of the product, such as color, gender, material, pattern, and size. You can find a comprehensive list of variant attributes here.',
    }),
  ),
})

export const MerchantOrderReturnItemSchema = t.Object({
  customerReturnReason: t.Optional(CustomerReturnReasonSchema),
  itemId: t.Optional(
    t.String({
      description:
        'Product level item ID. If the returned items are of the same product, they will have the same ID.',
    }),
  ),
  merchantReturnReason: t.Optional(RefundReasonSchema),
  product: t.Optional(OrderLineItemProductSchema),
  returnShipmentIds: t.Optional(
    t.Array(t.String(), {
      description: 'IDs of the return shipments that this return item belongs to.',
    }),
  ),
  state: t.Optional(
    t.String({
      description:
        'State of the item. Acceptable values are: - "`canceled`" - "`new`" - "`received`" - "`refunded`" - "`rejected`" ',
    }),
  ),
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
        'Type of the return method. Acceptable values are: - "`byMail`" - "`contactCustomerSupport`" - "`returnless`" ',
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
    returnShipments: t.Optional(
      t.Array(ReturnShipmentSchema, { description: 'Shipments of the return.' }),
    ),
  },
  {
    description:
      'Order return. Production access (all methods) requires the order manager role. Sandbox access does not.',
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
  email: t.Optional(t.String({ description: 'Deprecated.' })),
  explicitMarketingPreference: t.Optional(
    t.Boolean({ description: 'Deprecated. Please use marketingRightsInfo instead.' }),
  ),
  fullName: t.Optional(t.String({ description: 'Full name of the customer.' })),
  invoiceReceivingEmail: t.Optional(
    t.String({
      description:
        'Email address for the merchant to send value-added tax or invoice documentation of the order. Only the last document sent is made available to the customer. For more information, see About automated VAT invoicing for Buy on Google.',
    }),
  ),
  marketingRightsInfo: t.Optional(OrderCustomerMarketingRightsInfoSchema),
})

export const OrderAddressSchema = t.Object({
  country: t.Optional(t.String({ description: 'CLDR country code (e.g. "US").' })),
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
        'City, town or commune. May also include dependent localities or sublocalities (e.g. neighborhoods or suburbs).',
    }),
  ),
  postalCode: t.Optional(t.String({ description: 'Postal Code or ZIP (e.g. "94043").' })),
  recipientName: t.Optional(t.String({ description: 'Name of the recipient.' })),
  region: t.Optional(
    t.String({
      description:
        'Top-level administrative subdivision of the country. For example, a state like California ("CA") or a province like Quebec ("QC").',
    }),
  ),
  streetAddress: t.Optional(
    t.Array(t.String(), { description: 'Street-level part of the address.' }),
  ),
})

export const OrderDeliveryDetailsSchema = t.Object({
  address: t.Optional(OrderAddressSchema),
  phoneNumber: t.Optional(
    t.String({ description: 'The phone number of the person receiving the delivery.' }),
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
        'The reason for the cancellation. Orders that are canceled with a noInventory reason will lead to the removal of the product from Buy on Google until you make an update to that product. This will not affect your Shopping ads. Acceptable values are: - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`customerCanceled`" - "`customerInitiatedCancel`" - "`customerSupportRequested`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceError`" - "`returnRefundAbuse`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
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
  returnInfo: t.Optional(OrderLineItemReturnInfoSchema),
  returns: t.Optional(t.Array(OrderReturnSchema, { description: 'Returns of the line item.' })),
  shippingDetails: t.Optional(OrderLineItemShippingDetailsSchema),
  tax: t.Optional(PriceSchema),
})

export const OrderPaymentMethodSchema = t.Object({
  billingAddress: t.Optional(OrderAddressSchema),
  expirationMonth: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The card expiration month (January = 1, February = 2 etc.).',
    }),
  ),
  expirationYear: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The card expiration year (4-digit, e.g. 2015).',
    }),
  ),
  lastFourDigits: t.Optional(t.String({ description: 'The last four digits of the card number.' })),
  phoneNumber: t.Optional(t.String({ description: 'The billing phone number.' })),
  type: t.Optional(
    t.String({
      description:
        'The type of instrument. Acceptable values are: - "`AMEX`" - "`DISCOVER`" - "`JCB`" - "`MASTERCARD`" - "`UNIONPAY`" - "`VISA`" - "``" ',
    }),
  ),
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
})

export const OrderLegacyPromotionBenefitSchema = t.Object({
  discount: t.Optional(PriceSchema),
  offerIds: t.Optional(
    t.Array(t.String(), {
      description:
        'The OfferId(s) that were purchased in this order and map to this specific benefit of the promotion.',
    }),
  ),
  subType: t.Optional(
    t.String({
      description:
        'Further describes the benefit of the promotion. Note that we will expand on this enumeration as we support new promotion sub-types. Acceptable values are: - "`buyMGetMoneyOff`" - "`buyMGetNMoneyOff`" - "`buyMGetNPercentOff`" - "`buyMGetPercentOff`" - "`freeGift`" - "`freeGiftWithItemId`" - "`freeGiftWithValue`" - "`freeOvernightShipping`" - "`freeShipping`" - "`freeTwoDayShipping`" - "`moneyOff`" - "`percentageOff`" - "`rewardPoints`" - "`salePrice`" ',
    }),
  ),
  taxImpact: t.Optional(PriceSchema),
  type: t.Optional(
    t.String({
      description:
        'Describes whether the promotion applies to products (e.g. 20% off) or to shipping (e.g. Free Shipping). Acceptable values are: - "`product`" - "`shipping`" ',
    }),
  ),
})

export const OrderLegacyPromotionSchema = t.Object({
  benefits: t.Optional(t.Array(OrderLegacyPromotionBenefitSchema)),
  effectiveDates: t.Optional(
    t.String({
      description:
        'The date and time frame when the promotion is active and ready for validation review. Note that the promotion live time may be delayed for a few hours due to the validation review. Start date and end date are separated by a forward slash (/). The start date is specified by the format (YYYY-MM-DD), followed by the letter ?T?, the time of the day when the sale starts (in Greenwich Mean Time, GMT), followed by an expression of the time zone for the sale. The end date is in the same format.',
    }),
  ),
  genericRedemptionCode: t.Optional(
    t.String({
      description:
        'Optional. The text code that corresponds to the promotion when applied on the retailer?s website.',
    }),
  ),
  id: t.Optional(t.String({ description: 'The unique ID of the promotion.' })),
  longTitle: t.Optional(t.String({ description: 'The full title of the promotion.' })),
  productApplicability: t.Optional(
    t.String({
      description:
        'Whether the promotion is applicable to all products or only specific products. Acceptable values are: - "`allProducts`" - "`specificProducts`" ',
    }),
  ),
  redemptionChannel: t.Optional(
    t.String({
      description:
        'Indicates that the promotion is valid online. Acceptable values are: - "`online`" ',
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
        'The phone number of the carrier fulfilling the delivery. The phone number is formatted as the international notation in ITU-T Recommendation E.123 (e.g., "+41 44 668 1800").',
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
        'The carrier handling the shipment. For supported carriers, Google includes the carrier name and tracking URL in emails to customers. For select supported carriers, Google also automatically updates the shipment status based on the provided shipment ID. *Note:* You can also use unsupported carriers, but emails to customers will not include the carrier name or tracking URL, and there will be no automatic order status updates. Supported carriers for US are: - "`ups`" (United Parcel Service) *automatic status updates* - "`usps`" (United States Postal Service) *automatic status updates* - "`fedex`" (FedEx) *automatic status updates * - "`dhl`" (DHL eCommerce) *automatic status updates* (US only) - "`ontrac`" (OnTrac) *automatic status updates * - "`dhl express`" (DHL Express) - "`deliv`" (Deliv) - "`dynamex`" (TForce) - "`lasership`" (LaserShip) - "`mpx`" (Military Parcel Xpress) - "`uds`" (United Delivery Service) - "`efw`" (Estes Forwarding Worldwide) - "`jd logistics`" (JD Logistics) - "`yunexpress`" (YunExpress) - "`china post`" (China Post) - "`china ems`" (China Post Express Mail Service) - "`singapore post`" (Singapore Post) - "`pos malaysia`" (Pos Malaysia) - "`postnl`" (PostNL) - "`ptt`" (PTT Turkish Post) - "`eub`" (ePacket) - "`chukou1`" (Chukou1 Logistics) - "`bestex`" (Best Express) - "`canada post`" (Canada Post) - "`purolator`" (Purolator) - "`canpar`" (Canpar) - "`india post`" (India Post) - "`blue dart`" (Blue Dart) - "`delhivery`" (Delhivery) - "`dtdc`" (DTDC) - "`tpc india`" (TPC India) Supported carriers for FR are: - "`la poste`" (La Poste) *automatic status updates * - "`colissimo`" (Colissimo by La Poste) *automatic status updates* - "`ups`" (United Parcel Service) *automatic status updates * - "`chronopost`" (Chronopost by La Poste) - "`gls`" (General Logistics Systems France) - "`dpd`" (DPD Group by GeoPost) - "`bpost`" (Belgian Post Group) - "`colis prive`" (Colis Privé) - "`boxtal`" (Boxtal) - "`geodis`" (GEODIS) - "`tnt`" (TNT) - "`db schenker`" (DB Schenker) - "`aramex`" (Aramex) ',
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
    channelType: t.Optional(
      t.String({
        description:
          'Deprecated. Acceptable values are: - "`googleExpress`" - "`purchasesOnGoogle`" ',
      }),
    ),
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
    netAmount: t.Optional(PriceSchema),
    paymentMethod: t.Optional(OrderPaymentMethodSchema),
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
      t.Array(OrderLegacyPromotionSchema, {
        description:
          'The details of the merchant provided promotions applied to the order. To determine which promotions apply to which products, check the `Promotions[].Benefits[].OfferIds` field against the `LineItems[].Product.OfferId` field for each promotion. If a promotion is applied to more than 1 `offerId`, divide the discount value by the number of affected offers to determine how much discount to apply to each `offerId`. Examples: 1. To calculate the line item level discount for a single specific item: For each promotion, subtract the `Promotions[].Benefits[].Discount.value` amount from the `LineItems[].Price.value`. 2. To calculate the line item level discount for multiple quantity of a specific item: For each promotion, divide the `Promotions[].Benefits[].Discount.value` by the quantity of products and substract it from `LineItems[].Product.Price.value` for each quantity item. Only 1 promotion can be applied to an offerId in a given order. To refund an item which had a promotion applied to it, make sure to refund the amount after first subtracting the promotion discount from the item price. More details about the program are here.',
      }),
    ),
    refunds: t.Optional(t.Array(OrderRefundSchema, { description: 'Refunds for the order.' })),
    shipments: t.Optional(t.Array(OrderShipmentSchema, { description: 'Shipments of the order.' })),
    shippingCost: t.Optional(PriceSchema),
    shippingCostTax: t.Optional(PriceSchema),
    shippingOption: t.Optional(
      t.String({
        description:
          'Deprecated. Shipping details are provided with line items instead. Acceptable values are: - "`economy`" - "`expedited`" - "`oneDay`" - "`sameDay`" - "`standard`" - "`twoDay`" ',
      }),
    ),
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
  productAmount: t.Optional(AmountSchema),
  productAmountWithRemittedTax: t.Optional(ProductAmountSchema),
  transactionDate: t.Optional(
    t.String({ description: 'The date of the transaction, in ISO 8601 format.' }),
  ),
})

export const UnitInvoiceAdditionalChargeSchema = t.Object({
  additionalChargeAmount: t.Optional(AmountSchema),
  additionalChargePromotions: t.Optional(t.Array(PromotionSchema, { description: 'Deprecated.' })),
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
      description: 'Additional charges for a unit, e.g. shipping costs.',
    }),
  ),
  promotions: t.Optional(t.Array(PromotionSchema, { description: 'Deprecated.' })),
  unitPricePretax: t.Optional(PriceSchema),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#orderinvoicesCreateChargeInvoiceResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#orderinvoicesCreateRefundInvoiceResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#orderreportsListDisbursementsResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#orderreportsListTransactionsResponse".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of transactions.' }),
  ),
  transactions: t.Optional(
    t.Array(OrderReportTransactionSchema, { description: 'The list of transactions.' }),
  ),
})

export const OrderreturnsListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#orderreturnsListResponse".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of returns.' }),
  ),
  resources: t.Optional(t.Array(MerchantOrderReturnSchema)),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersAcknowledgeResponse".',
    }),
  ),
})

export const OrdersAdvanceTestOrderResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersAdvanceTestOrderResponse".',
    }),
  ),
})

export const OrdersCancelLineItemRequestSchema = t.Object({
  amount: t.Optional(PriceSchema),
  amountPretax: t.Optional(PriceSchema),
  amountTax: t.Optional(PriceSchema),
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
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCancelLineItemResponse".',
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
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCancelResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCancelTestOrderByCustomerResponse".',
    }),
  ),
})

export const TestOrderCustomerMarketingRightsInfoSchema = t.Object({
  explicitMarketingPreference: t.Optional(
    t.String({
      description:
        'Last know user use selection regards marketing preferences. In certain cases selection might not be known, so this field would be empty. Acceptable values are: - "`denied`" - "`granted`" ',
    }),
  ),
  lastUpdatedTimestamp: t.Optional(
    t.String({
      description:
        "Timestamp when last time marketing preference was updated. Could be empty, if user wasn't offered a selection yet.",
    }),
  ),
})

export const TestOrderCustomerSchema = t.Object({
  email: t.Optional(
    t.String({
      description:
        'Required. Email address of the customer. Acceptable values are: - "`pog.dwight.schrute@gmail.com`" - "`pog.jim.halpert@gmail.com`" - "`penpog.pam.beesly@gmail.comding`" ',
    }),
  ),
  explicitMarketingPreference: t.Optional(
    t.Boolean({ description: 'Deprecated. Please use marketingRightsInfo instead.' }),
  ),
  fullName: t.Optional(t.String({ description: 'Full name of the customer.' })),
  marketingRightsInfo: t.Optional(TestOrderCustomerMarketingRightsInfoSchema),
})

export const TestOrderLineItemProductSchema = t.Object({
  brand: t.Optional(t.String({ description: 'Required. Brand of the item.' })),
  channel: t.Optional(
    t.String({ description: 'Deprecated. Acceptable values are: - "`online`" ' }),
  ),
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
      description: 'Required. The CLDR territory // code of the target country of the product.',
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
  unitTax: t.Optional(PriceSchema),
})

export const TestOrderPaymentMethodSchema = t.Object({
  expirationMonth: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The card expiration month (January = 1, February = 2 etc.).',
    }),
  ),
  expirationYear: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The card expiration year (4-digit, e.g. 2015).',
    }),
  ),
  lastFourDigits: t.Optional(t.String({ description: 'The last four digits of the card number.' })),
  predefinedBillingAddress: t.Optional(
    t.String({
      description: 'The billing address. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
    }),
  ),
  type: t.Optional(
    t.String({
      description:
        'The type of instrument. Note that real orders might have different values than the four values accepted by `createTestOrder`. Acceptable values are: - "`AMEX`" - "`DISCOVER`" - "`MASTERCARD`" - "`VISA`" ',
    }),
  ),
})

export const TestOrderSchema = t.Object({
  customer: t.Optional(TestOrderCustomerSchema),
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
  paymentMethod: t.Optional(TestOrderPaymentMethodSchema),
  predefinedDeliveryAddress: t.Optional(
    t.String({
      description:
        'Required. Identifier of one of the predefined delivery addresses for the delivery. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
    }),
  ),
  predefinedPickupDetails: t.Optional(
    t.String({
      description:
        'Identifier of one of the predefined pickup details. Required for orders containing line items with shipping type `pickup`. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
    }),
  ),
  promotions: t.Optional(
    t.Array(OrderLegacyPromotionSchema, { description: 'Deprecated. Ignored if provided.' }),
  ),
  shippingCost: t.Optional(PriceSchema),
  shippingCostTax: t.Optional(PriceSchema),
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
        'The CLDR territory code of the country of the test order to create. Affects the currency and addresses of orders created via `template_name`, or the addresses of orders created via `test_order`. Acceptable values are: - "`US`" - "`FR`" Defaults to `US`.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCreateTestOrderResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCreateTestReturnResponse".',
    }),
  ),
  returnId: t.Optional(t.String({ description: 'The ID of the newly created test order return.' })),
})

export const OrdersCustomBatchRequestEntryCancelSchema = t.Object({
  reason: t.Optional(
    t.String({
      description:
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
    }),
  ),
  reasonText: t.Optional(t.String({ description: 'The explanation of the reason.' })),
})

export const OrdersCustomBatchRequestEntryCancelLineItemSchema = t.Object({
  amount: t.Optional(PriceSchema),
  amountPretax: t.Optional(PriceSchema),
  amountTax: t.Optional(PriceSchema),
  lineItemId: t.Optional(
    t.String({
      description: 'The ID of the line item to cancel. Either lineItemId or productId is required.',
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
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
    }),
  ),
  reasonText: t.Optional(t.String({ description: 'The explanation of the reason.' })),
})

export const OrdersCustomBatchRequestEntryInStoreRefundLineItemSchema = t.Object({
  amountPretax: t.Optional(PriceSchema),
  amountTax: t.Optional(PriceSchema),
  lineItemId: t.Optional(
    t.String({
      description: 'The ID of the line item to return. Either lineItemId or productId is required.',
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
        'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    }),
  ),
  reasonText: t.Optional(t.String({ description: 'The explanation of the reason.' })),
})

export const OrdersCustomBatchRequestEntryRefundSchema = t.Object({
  amount: t.Optional(PriceSchema),
  amountPretax: t.Optional(PriceSchema),
  amountTax: t.Optional(PriceSchema),
  reason: t.Optional(
    t.String({
      description:
        'The reason for the refund. Acceptable values are: - "`adjustment`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`deliveredLateByCarrier`" - "`feeAdjustment`" - "`lateShipmentCredit`" - "`noInventory`" - "`other`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`shippingCostAdjustment`" - "`taxAdjustment`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" ',
    }),
  ),
  reasonText: t.Optional(t.String({ description: 'The explanation of the reason.' })),
})

export const OrdersCustomBatchRequestEntryRejectReturnLineItemSchema = t.Object({
  lineItemId: t.Optional(
    t.String({
      description: 'The ID of the line item to return. Either lineItemId or productId is required.',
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

export const OrdersCustomBatchRequestEntryReturnLineItemSchema = t.Object({
  lineItemId: t.Optional(
    t.String({
      description: 'The ID of the line item to return. Either lineItemId or productId is required.',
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
      description: 'The quantity to return.',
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

export const OrdersCustomBatchRequestEntryReturnRefundLineItemSchema = t.Object({
  amountPretax: t.Optional(PriceSchema),
  amountTax: t.Optional(PriceSchema),
  lineItemId: t.Optional(
    t.String({
      description: 'The ID of the line item to return. Either lineItemId or productId is required.',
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
        'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    }),
  ),
  reasonText: t.Optional(t.String({ description: 'The explanation of the reason.' })),
})

export const OrdersCustomBatchRequestEntrySetLineItemMetadataSchema = t.Object({
  annotations: t.Optional(t.Array(OrderMerchantProvidedAnnotationSchema)),
  lineItemId: t.Optional(
    t.String({
      description:
        'The ID of the line item to set metadata. Either lineItemId or productId is required.',
    }),
  ),
  productId: t.Optional(
    t.String({
      description:
        'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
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

export const OrdersCustomBatchRequestEntryShipLineItemsSchema = t.Object({
  carrier: t.Optional(
    t.String({
      description:
        'Deprecated. Please use shipmentInfo instead. The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
    }),
  ),
  lineItems: t.Optional(
    t.Array(OrderShipmentLineItemShipmentSchema, { description: 'Line items to ship.' }),
  ),
  shipmentGroupId: t.Optional(
    t.String({
      description:
        'ID of the shipment group. Required for orders that use the orderinvoices service.',
    }),
  ),
  shipmentId: t.Optional(
    t.String({
      description: 'Deprecated. Please use shipmentInfo instead. The ID of the shipment.',
    }),
  ),
  shipmentInfos: t.Optional(
    t.Array(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema, {
      description:
        'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
    }),
  ),
  trackingId: t.Optional(
    t.String({
      description: 'Deprecated. Please use shipmentInfo instead. The tracking ID for the shipment.',
    }),
  ),
})

export const OrdersCustomBatchRequestEntryUpdateLineItemShippingDetailsSchema = t.Object({
  deliverByDate: t.Optional(
    t.String({
      description:
        'Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
    }),
  ),
  lineItemId: t.Optional(
    t.String({
      description:
        'The ID of the line item to set metadata. Either lineItemId or productId is required.',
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
        'Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
    }),
  ),
})

export const OrdersCustomBatchRequestEntryUpdateShipmentSchema = t.Object({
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
})

export const OrdersCustomBatchRequestEntrySchema = t.Object({
  batchId: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'An entry ID, unique within the batch request.',
    }),
  ),
  cancel: t.Optional(OrdersCustomBatchRequestEntryCancelSchema),
  cancelLineItem: t.Optional(OrdersCustomBatchRequestEntryCancelLineItemSchema),
  inStoreRefundLineItem: t.Optional(OrdersCustomBatchRequestEntryInStoreRefundLineItemSchema),
  merchantId: t.Optional(t.String({ description: 'The ID of the managing account.' })),
  merchantOrderId: t.Optional(
    t.String({
      description:
        'The merchant order ID. Required for `updateMerchantOrderId` and `getByMerchantOrderId` methods.',
    }),
  ),
  method: t.Optional(
    t.String({
      description:
        'The method of the batch entry. Acceptable values are: - "`acknowledge`" - "`cancel`" - "`cancelLineItem`" - "`get`" - "`getByMerchantOrderId`" - "`inStoreRefundLineItem`" - "`refund`" - "`rejectReturnLineItem`" - "`returnLineItem`" - "`returnRefundLineItem`" - "`setLineItemMetadata`" - "`shipLineItems`" - "`updateLineItemShippingDetails`" - "`updateMerchantOrderId`" - "`updateShipment`" ',
    }),
  ),
  operationId: t.Optional(
    t.String({
      description:
        'The ID of the operation. Unique across all operations for a given order. Required for all methods beside `get` and `getByMerchantOrderId`.',
    }),
  ),
  orderId: t.Optional(
    t.String({
      description: 'The ID of the order. Required for all methods beside `getByMerchantOrderId`.',
    }),
  ),
  refund: t.Optional(OrdersCustomBatchRequestEntryRefundSchema),
  rejectReturnLineItem: t.Optional(OrdersCustomBatchRequestEntryRejectReturnLineItemSchema),
  returnLineItem: t.Optional(OrdersCustomBatchRequestEntryReturnLineItemSchema),
  returnRefundLineItem: t.Optional(OrdersCustomBatchRequestEntryReturnRefundLineItemSchema),
  setLineItemMetadata: t.Optional(OrdersCustomBatchRequestEntrySetLineItemMetadataSchema),
  shipLineItems: t.Optional(OrdersCustomBatchRequestEntryShipLineItemsSchema),
  updateLineItemShippingDetails: t.Optional(
    OrdersCustomBatchRequestEntryUpdateLineItemShippingDetailsSchema,
  ),
  updateShipment: t.Optional(OrdersCustomBatchRequestEntryUpdateShipmentSchema),
})

export const OrdersCustomBatchRequestSchema = t.Object({
  entries: t.Optional(
    t.Array(OrdersCustomBatchRequestEntrySchema, {
      description: 'The request entries to be processed in the batch.',
    }),
  ),
})

export const OrdersCustomBatchResponseEntrySchema = t.Object({
  batchId: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The ID of the request entry this entry responds to.',
    }),
  ),
  errors: t.Optional(ErrorsSchema),
  executionStatus: t.Optional(
    t.String({
      description:
        'The status of the execution. Only defined if 1. the request was successful; and 2. the method is not `get`, `getByMerchantOrderId`, or one of the test methods. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCustomBatchResponseEntry`"',
    }),
  ),
  order: t.Optional(OrderSchema),
})

export const OrdersCustomBatchResponseSchema = t.Object({
  entries: t.Optional(
    t.Array(OrdersCustomBatchResponseEntrySchema, {
      description: 'The result of the execution of the batch requests.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCustomBatchResponse".',
    }),
  ),
})

export const OrdersGetByMerchantOrderIdResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersGetByMerchantOrderIdResponse".',
    }),
  ),
  order: t.Optional(OrderSchema),
})

export const OrdersGetTestOrderTemplateResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersGetTestOrderTemplateResponse".',
    }),
  ),
  template: t.Optional(TestOrderSchema),
})

export const OrdersInStoreRefundLineItemRequestSchema = t.Object({
  amountPretax: t.Optional(PriceSchema),
  amountTax: t.Optional(PriceSchema),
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
        'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    }),
  ),
  reasonText: t.Optional(t.String({ description: 'The explanation of the reason.' })),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersInStoreRefundLineItemResponse".',
    }),
  ),
})

export const OrdersListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersListResponse".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of orders.' }),
  ),
  resources: t.Optional(t.Array(OrderSchema)),
})

export const OrdersRefundRequestSchema = t.Object({
  amount: t.Optional(PriceSchema),
  amountPretax: t.Optional(PriceSchema),
  amountTax: t.Optional(PriceSchema),
  operationId: t.Optional(
    t.String({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
  ),
  reason: t.Optional(
    t.String({
      description:
        'The reason for the refund. Acceptable values are: - "`adjustment`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`deliveredLateByCarrier`" - "`feeAdjustment`" - "`lateShipmentCredit`" - "`noInventory`" - "`other`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`shippingCostAdjustment`" - "`taxAdjustment`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" ',
    }),
  ),
  reasonText: t.Optional(t.String({ description: 'The explanation of the reason.' })),
})

export const OrdersRefundResponseSchema = t.Object({
  executionStatus: t.Optional(
    t.String({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersRefundResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersRejectReturnLineItemResponse".',
    }),
  ),
})

export const OrdersReturnLineItemRequestSchema = t.Object({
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
      description: 'The quantity to return.',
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

export const OrdersReturnLineItemResponseSchema = t.Object({
  executionStatus: t.Optional(
    t.String({
      description:
        'The status of the execution. Acceptable values are: - "`duplicate`" - "`executed`" ',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersReturnLineItemResponse".',
    }),
  ),
})

export const OrdersReturnRefundLineItemRequestSchema = t.Object({
  amountPretax: t.Optional(PriceSchema),
  amountTax: t.Optional(PriceSchema),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersReturnRefundLineItemResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersSetLineItemMetadataResponse".',
    }),
  ),
})

export const OrdersShipLineItemsRequestSchema = t.Object({
  carrier: t.Optional(
    t.String({
      description:
        'Deprecated. Please use shipmentInfo instead. The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
    }),
  ),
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
  shipmentId: t.Optional(
    t.String({
      description: 'Deprecated. Please use shipmentInfo instead. The ID of the shipment.',
    }),
  ),
  shipmentInfos: t.Optional(
    t.Array(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema, {
      description:
        'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
    }),
  ),
  trackingId: t.Optional(
    t.String({
      description: 'Deprecated. Please use shipmentInfo instead. The tracking ID for the shipment.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersShipLineItemsResponse".',
    }),
  ),
})

export const OrdersUpdateLineItemShippingDetailsRequestSchema = t.Object({
  deliverByDate: t.Optional(
    t.String({
      description:
        'Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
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
        'Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersUpdateLineItemShippingDetailsResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersUpdateMerchantOrderIdResponse".',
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
  operationId: t.Optional(
    t.String({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    }),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersUpdateShipmentResponse".',
    }),
  ),
})

export const PickupCarrierServiceSchema = t.Object({
  carrierName: t.Optional(
    t.String({ description: 'The name of the pickup carrier (e.g., `"UPS"`). Required.' }),
  ),
  serviceName: t.Optional(
    t.String({ description: 'The name of the pickup service (e.g., `"Access point"`). Required.' }),
  ),
})

export const PickupServicesPickupServiceSchema = t.Object({
  carrierName: t.Optional(
    t.String({ description: 'The name of the carrier (e.g., `"UPS"`). Always present.' }),
  ),
  country: t.Optional(
    t.String({ description: 'The CLDR country code of the carrier (e.g., "US"). Always present.' }),
  ),
  serviceName: t.Optional(
    t.String({
      description: 'The name of the pickup service (e.g., `"Access point"`). Always present.',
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
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
        'Identifies what kind of resource this is. Value: the fixed string "content#posCustomBatchResponse".',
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
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
        'Identifies what kind of resource this is. Value: the fixed string "content#posInventoryResponse".',
    }),
  ),
  price: t.Optional(PriceSchema),
  quantity: t.Optional(t.String({ description: 'Required. The available quantity of the item.' })),
  storeCode: t.Optional(
    t.String({
      description:
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
        'Identifies what kind of resource this is. Value: the fixed string "content#posListResponse".',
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
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
        'Identifies what kind of resource this is. Value: the fixed string "content#posSaleResponse".',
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
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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

export const ProductAspectSchema = t.Object({
  aspectName: t.Optional(t.String({ description: 'Deprecated.' })),
  destinationName: t.Optional(t.String({ description: 'Deprecated.' })),
  intention: t.Optional(t.String({ description: 'Deprecated.' })),
})

export const ProductDestinationSchema = t.Object({
  destinationName: t.Optional(t.String({ description: 'The name of the destination.' })),
  intention: t.Optional(
    t.String({
      description:
        'Whether the destination is required, excluded or should be validated. Acceptable values are: - "`default`" - "`excluded`" - "`optional`" - "`required`" ',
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
        'The numeric ID of a location that the shipping rate applies to as defined in the AdWords API.',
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
        'The numeric ID of a location that the tax rate applies to as defined in the AdWords API.',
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
    additionalProductTypes: t.Optional(
      t.Array(t.String(), {
        description:
          'Additional categories of the item (formatted as in products data specification).',
      }),
    ),
    adult: t.Optional(
      t.Boolean({ description: 'Should be set to true if the item is targeted towards adults.' }),
    ),
    adwordsGrouping: t.Optional(
      t.String({
        description:
          'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
      }),
    ),
    adwordsLabels: t.Optional(
      t.Array(t.String(), { description: 'Similar to adwords_grouping, but only works on CPC.' }),
    ),
    adwordsRedirect: t.Optional(
      t.String({
        description:
          'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
      }),
    ),
    ageGroup: t.Optional(
      t.String({
        description:
          'Target age group of the item. Acceptable values are: - "`adult`" - "`infant`" - "`kids`" - "`newborn`" - "`toddler`" - "`youngAdult`" ',
      }),
    ),
    aspects: t.Optional(t.Array(ProductAspectSchema, { description: 'Deprecated. Do not use.' })),
    availability: t.Optional(
      t.String({
        description:
          'Availability status of the item. Acceptable values are: - "`in stock`" - "`out of stock`" - "`preorder`" ',
      }),
    ),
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
    condition: t.Optional(
      t.String({
        description:
          'Condition or state of the item. Acceptable values are: - "`new`" - "`refurbished`" - "`used`" ',
      }),
    ),
    contentLanguage: t.Optional(
      t.String({ description: 'Required. The two-letter ISO 639-1 language code for the item.' }),
    ),
    costOfGoodsSold: t.Optional(PriceSchema),
    customAttributes: t.Optional(
      t.Array(CustomAttributeSchema, {
        description:
          'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (e.g., `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
      }),
    ),
    customGroups: t.Optional(
      t.Array(CustomGroupSchema, {
        description: 'A list of custom (merchant-provided) custom attribute groups.',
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
    destinations: t.Optional(
      t.Array(ProductDestinationSchema, {
        description: 'Specifies the intended destinations for the product.',
      }),
    ),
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
        description:
          'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
      }),
    ),
    expirationDate: t.Optional(
      t.String({
        description:
          'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
      }),
    ),
    gender: t.Optional(
      t.String({
        description:
          'Target gender of the item. Acceptable values are: - "`female`" - "`male`" - "`unisex`" ',
      }),
    ),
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
          'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product is of the form channel:contentLanguage: targetCountry: offerId.',
      }),
    ),
    identifierExists: t.Optional(
      t.Boolean({
        description:
          'False when the item does not have unique product identifiers appropriate to its category, such as GTIN, MPN, and brand. Required according to the Unique Product Identifier Rules for all target countries except for Canada.',
      }),
    ),
    imageLink: t.Optional(t.String({ description: 'URL of an image of the item.' })),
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
    link: t.Optional(
      t.String({ description: "URL directly linking to your item's page on your website." }),
    ),
    loyaltyPoints: t.Optional(LoyaltyPointsSchema),
    material: t.Optional(t.String({ description: 'The material of which the item is made.' })),
    maxEnergyEfficiencyClass: t.Optional(
      t.String({
        description:
          'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
      }),
    ),
    maxHandlingTime: t.Optional(
      t.String({ description: 'Maximal product handling time (in business days).' }),
    ),
    minEnergyEfficiencyClass: t.Optional(
      t.String({
        description:
          'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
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
    onlineOnly: t.Optional(t.Boolean({ description: 'Deprecated.' })),
    pattern: t.Optional(t.String({ description: "The item's pattern (e.g. polka dots)." })),
    price: t.Optional(PriceSchema),
    productType: t.Optional(
      t.String({
        description: 'Your category of the item (formatted as in products data specification).',
      }),
    ),
    promotionIds: t.Optional(t.Array(t.String(), { description: 'The unique ID of a promotion.' })),
    salePrice: t.Optional(PriceSchema),
    salePriceEffectiveDate: t.Optional(
      t.String({
        description:
          'Date range during which the item is on sale (see products data specification ).',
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
    sizeSystem: t.Optional(
      t.String({
        description:
          'System in which the size is specified. Recommended for apparel items. Acceptable values are: - "`AU`" - "`BR`" - "`CN`" - "`DE`" - "`EU`" - "`FR`" - "`IT`" - "`JP`" - "`MEX`" - "`UK`" - "`US`" ',
      }),
    ),
    sizeType: t.Optional(
      t.String({
        description:
          'The cut of the item. Recommended for apparel items. Acceptable values are: - "`big and tall`" - "`maternity`" - "`oversize`" - "`petite`" - "`plus`" - "`regular`" ',
      }),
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
          'The source of the offer, i.e., how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
      }),
    ),
    targetCountry: t.Optional(
      t.String({ description: 'Required. The CLDR territory code for the item.' }),
    ),
    taxes: t.Optional(t.Array(ProductTaxSchema, { description: 'Tax information.' })),
    title: t.Optional(t.String({ description: 'Title of the item.' })),
    unitPricingBaseMeasure: t.Optional(ProductUnitPricingBaseMeasureSchema),
    unitPricingMeasure: t.Optional(ProductUnitPricingMeasureSchema),
    validatedDestinations: t.Optional(
      t.Array(t.String(), {
        description:
          'Deprecated. The read-only list of intended destinations which passed validation.',
      }),
    ),
    warnings: t.Optional(t.Array(ErrorSchema, { description: 'Read-only warnings.' })),
  },
  {
    description:
      ' Required product attributes are primarily defined by the products data specification. See the Products Data Specification Help Center article for information. Product data. After inserting, updating, or deleting a product, it may take several minutes before changes take effect.',
  },
)

export const ProductStatusDataQualityIssueSchema = t.Object({
  destination: t.Optional(t.String()),
  detail: t.Optional(t.String()),
  fetchStatus: t.Optional(t.String()),
  id: t.Optional(t.String()),
  location: t.Optional(t.String()),
  severity: t.Optional(t.String()),
  timestamp: t.Optional(t.String()),
  valueOnLandingPage: t.Optional(t.String()),
  valueProvided: t.Optional(t.String()),
})

export const ProductStatusDestinationStatusSchema = t.Object({
  approvalPending: t.Optional(
    t.Boolean({
      description: 'Whether the approval status might change due to further processing.',
    }),
  ),
  approvalStatus: t.Optional(
    t.String({
      description:
        'The destination\'s approval status. Acceptable values are: - "`approved`" - "`disapproved`" ',
    }),
  ),
  destination: t.Optional(t.String({ description: 'The name of the destination' })),
  intention: t.Optional(
    t.String({
      description:
        'Provided for backward compatibility only. Always set to "required". Acceptable values are: - "`default`" - "`excluded`" - "`optional`" - "`required`" ',
    }),
  ),
})

export const ProductStatusItemLevelIssueSchema = t.Object({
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
    dataQualityIssues: t.Optional(
      t.Array(ProductStatusDataQualityIssueSchema, { description: 'DEPRECATED - never populated' }),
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
    product: t.Optional(ProductSchema),
    productId: t.Optional(
      t.String({ description: 'The ID of the product for which status is reported.' }),
    ),
    title: t.Optional(t.String({ description: 'The title of the product.' })),
  },
  {
    description:
      'The status of a product, i.e., information about a product computed asynchronously.',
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
    merchantId: t.Optional(t.String({ description: 'The ID of the managing account.' })),
    method: t.Optional(
      t.String({
        description:
          'The method of the batch entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" ',
      }),
    ),
    product: t.Optional(ProductSchema),
    productId: t.Optional(
      t.String({
        description:
          'The ID of the product to get or delete. Only defined if the method is `get` or `delete`.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#productsCustomBatchResponse".',
    }),
  ),
})

export const ProductsListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#productsListResponse".',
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
    includeAttributes: t.Optional(t.Boolean()),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#productstatusesCustomBatchResponse".',
    }),
  ),
})

export const ProductstatusesListResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#productstatusesListResponse".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of products statuses.' }),
  ),
  resources: t.Optional(t.Array(ProductStatusSchema)),
})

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
          'A percentage of the price represented as a number in decimal notation (e.g., `"5.4"`). Can only be set if all other fields are not set.',
      }),
    ),
    subtableName: t.Optional(
      t.String({
        description:
          'The name of a subtable. Can only be set in table cells (i.e., not for single values), and only if all other fields are not set.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsCustomBatchResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsGetSupportedCarriersResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsGetSupportedHolidaysResponse".',
    }),
  ),
})

export const ShippingsettingsGetSupportedPickupServicesResponseSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsGetSupportedPickupServicesResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsListResponse".',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'The token for the retrieval of the next page of shipping settings.' }),
  ),
  resources: t.Optional(t.Array(ShippingSettingsSchema)),
})
