import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountAdwordsLinkSchema = z.object({
  adwordsId: z
    .string()
    .meta({ description: 'Customer ID of the AdWords account.' })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description:
        'Status of the link between this Merchant Center account and the AdWords account. Upon retrieval, it represents the actual status of the link and can be either `active` if it was approved in Google AdWords or `pending` if it\'s pending approval. Upon insertion, it represents the *intended* status of the link. Re-uploading a link with status `active` when it\'s still pending or with status `pending` when it\'s already active will have no effect: the status will remain unchanged. Re-uploading a link with deprecated status `inactive` is equivalent to not submitting the link at all and will delete the link if it was active or cancel the link request if it was pending. Acceptable values are: - "`active`" - "`pending`" ',
    })
    .exactOptional(),
})

export type AccountAdwordsLink = z.infer<typeof AccountAdwordsLinkSchema>

export const AccountAddressSchema = z.object({
  country: z
    .string()
    .meta({
      description:
        'CLDR country code (e.g. "US"). This value cannot be set for a sub-account of an MCA. All MCA sub-accounts inherit the country of their parent MCA.',
    })
    .exactOptional(),
  locality: z
    .string()
    .meta({
      description:
        'City, town or commune. May also include dependent localities or sublocalities (e.g. neighborhoods or suburbs).',
    })
    .exactOptional(),
  postalCode: z
    .string()
    .meta({ description: 'Postal code or ZIP (e.g. "94043").' })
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
    .meta({ description: 'Street-level part of the address.' })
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
    description: 'The address of the business.',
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
    .meta({ description: 'The phone number of the business.' })
    .exactOptional(),
})

export type AccountBusinessInformation = z.infer<typeof AccountBusinessInformationSchema>

export const AccountGoogleMyBusinessLinkSchema = z.object({
  gmbEmail: z
    .string()
    .meta({
      description:
        'The GMB email address of which a specific account within a GMB account. A sample account within a GMB account could be a business account with set of locations, managed under the GMB account.',
    })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description:
        'Status of the link between this Merchant Center account and the GMB account. Acceptable values are: - "`active`" - "`pending`" ',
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
    adultContent: z
      .boolean()
      .meta({ description: 'Indicates whether the merchant sells adult content.' })
      .exactOptional(),
    adwordsLinks: z
      .array(AccountAdwordsLinkSchema)
      .meta({
        description:
          'List of linked AdWords accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the AdWords interface or through the AdWords API. To delete an active link, or to cancel a link request, remove it from the list.',
      })
      .exactOptional(),
    businessInformation: AccountBusinessInformationSchema.meta({
      description: 'The business information of the account.',
    }).exactOptional(),
    googleMyBusinessLink: AccountGoogleMyBusinessLinkSchema.meta({
      description:
        'The GMB account which is linked or in the process of being linked with the Merchant Center account.',
    }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'Required for update. Merchant Center account ID.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#account`"',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Required. Display name for the account.' })
      .exactOptional(),
    reviewsUrl: z
      .string()
      .meta({
        description: '[DEPRECATED] This field is never returned and will be ignored if provided.',
      })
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
          'List of linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Account data. After the creation of a new account it may take a few minutes before it is fully operational. The methods delete, insert, and update require the admin role.',
  })

export type Account = z.infer<typeof AccountSchema>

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

export const AccountStatusExampleItemSchema = z.object({
  itemId: z.string().exactOptional(),
  link: z.string().exactOptional(),
  submittedValue: z.string().exactOptional(),
  title: z.string().exactOptional(),
  valueOnLandingPage: z.string().exactOptional(),
})

export type AccountStatusExampleItem = z.infer<typeof AccountStatusExampleItemSchema>

export const AccountStatusDataQualityIssueSchema = z.object({
  country: z.string().exactOptional(),
  destination: z.string().exactOptional(),
  detail: z.string().exactOptional(),
  displayedValue: z.string().exactOptional(),
  exampleItems: z.array(AccountStatusExampleItemSchema).exactOptional(),
  id: z.string().exactOptional(),
  lastChecked: z.string().exactOptional(),
  location: z.string().exactOptional(),
  numItems: z.uint32().exactOptional(),
  severity: z
    .string()
    .meta({ description: ' Acceptable values are: - "`critical`" - "`error`" - "`suggestion`" ' })
    .exactOptional(),
  submittedValue: z.string().exactOptional(),
})

export type AccountStatusDataQualityIssue = z.infer<typeof AccountStatusDataQualityIssueSchema>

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
    dataQualityIssues: z
      .array(AccountStatusDataQualityIssueSchema)
      .meta({ description: 'DEPRECATED - never populated.' })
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
      'The status of an account, i.e., information about its products, which is computed offline and not returned immediately at insertion time.',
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
  .meta({ description: 'Tax calculation rule to apply in a state or province (USA only).' })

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
          'Identifies what kind of resource this is. Value: the fixed string "content#accountTax".',
      })
      .exactOptional(),
    rules: z
      .array(AccountTaxTaxRuleSchema)
      .meta({
        description:
          'Tax rules. Updating the tax rules will enable US taxes (not reversible). Defining no rules is equivalent to not charging tax at all.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#accountsAuthInfoResponse".',
    })
    .exactOptional(),
})

export type AccountsAuthInfoResponse = z.infer<typeof AccountsAuthInfoResponseSchema>

export const AccountsClaimWebsiteResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#accountsClaimWebsiteResponse".',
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
        'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" ',
    })
    .exactOptional(),
  linkedAccountId: z
    .string()
    .meta({ description: 'The ID of the linked account.' })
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
      description: 'A list of errors defined if and only if the request failed.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountsCustomBatchResponseEntry`"',
      })
      .exactOptional(),
    linkStatus: z
      .string()
      .meta({
        description:
          'Deprecated. This field is never set. Acceptable values are: - "`active`" - "`inactive`" - "`pending`" ',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#accountsCustomBatchResponse".',
    })
    .exactOptional(),
})

export type AccountsCustomBatchResponse = z.infer<typeof AccountsCustomBatchResponseSchema>

export const AccountsLinkRequestSchema = z.object({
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
        'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" ',
    })
    .exactOptional(),
  linkedAccountId: z
    .string()
    .meta({ description: 'The ID of the linked account.' })
    .exactOptional(),
})

export type AccountsLinkRequest = z.infer<typeof AccountsLinkRequestSchema>

export const AccountsLinkResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#accountsLinkResponse".',
    })
    .exactOptional(),
})

export type AccountsLinkResponse = z.infer<typeof AccountsLinkResponseSchema>

export const AccountsListResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#accountsListResponse".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of accounts.' })
    .exactOptional(),
  resources: z.array(AccountSchema).exactOptional(),
})

export type AccountsListResponse = z.infer<typeof AccountsListResponseSchema>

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
      description: 'A list of errors defined if and only if the request failed.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#accountstatusesCustomBatchResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#accountstatusesListResponse".',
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
      description: 'A list of errors defined if and only if the request failed.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#accounttaxCustomBatchResponse".',
    })
    .exactOptional(),
})

export type AccounttaxCustomBatchResponse = z.infer<typeof AccounttaxCustomBatchResponseSchema>

export const AccounttaxListResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#accounttaxListResponse".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of account tax settings.' })
    .exactOptional(),
  resources: z.array(AccountTaxSchema).exactOptional(),
})

export type AccounttaxListResponse = z.infer<typeof AccounttaxListResponseSchema>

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
        'Required. City, town or commune. May also include dependent localities or sublocalities (e.g. neighborhoods or suburbs).',
    })
    .exactOptional(),
  country: z
    .string()
    .meta({
      description:
        'Required. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml)(e.g. "US").',
    })
    .exactOptional(),
  postalCode: z
    .string()
    .meta({ description: 'Required. Postal code or ZIP (e.g. "94043"). Required.' })
    .exactOptional(),
  streetAddress: z
    .string()
    .meta({ description: 'Street-level part of the address.' })
    .exactOptional(),
})

export type Address = z.infer<typeof AddressSchema>

export const PriceSchema = z.object({
  currency: z.string().meta({ description: 'The currency of the price.' }).exactOptional(),
  value: z.string().meta({ description: 'The price represented as a number.' }).exactOptional(),
})

export type Price = z.infer<typeof PriceSchema>

export const AmountSchema = z.object({
  pretax: PriceSchema.meta({ description: '[required] Value before taxes.' }).exactOptional(),
  tax: PriceSchema.meta({ description: '[required] Tax value.' }).exactOptional(),
})

export type Amount = z.infer<typeof AmountSchema>

export const BusinessDayConfigSchema = z.object({
  businessDays: z
    .array(z.string())
    .meta({ description: 'Regular business days, such as \'"monday"\'. May not be empty.' })
    .exactOptional(),
})

export type BusinessDayConfig = z.infer<typeof BusinessDayConfigSchema>

export const CarrierRateSchema = z.object({
  carrierName: z
    .string()
    .meta({
      description:
        'Carrier service, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved via the `getSupportedCarriers` method. Required.',
    })
    .exactOptional(),
  carrierService: z
    .string()
    .meta({
      description:
        'Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved via the `getSupportedCarriers` method. Required.',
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
    .meta({ description: 'The CLDR country code of the carrier (e.g., "US"). Always present.' })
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
    .meta({ description: 'The name of the carrier (e.g., `"UPS"`). Always present.' })
    .exactOptional(),
  services: z
    .array(z.string())
    .meta({
      description:
        'A list of supported services (e.g., `"ground"`) for that carrier. Contains at least one service. This is the list of valid values for CarrierRate.carrierService.',
    })
    .exactOptional(),
})

export type CarriersCarrier = z.infer<typeof CarriersCarrierSchema>

export const CustomAttributeSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'The name of the attribute. Underscores will be replaced by spaces upon insertion.',
    })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'The type of the attribute. Acceptable values are: - "`boolean`" - "`datetimerange`" - "`float`" - "`group`" - "`int`" - "`price`" - "`text`" - "`time`" - "`url`" ',
    })
    .exactOptional(),
  unit: z
    .string()
    .meta({
      description:
        'Free-form unit of the attribute. Unit can only be used for values of type int, float, or price.',
    })
    .exactOptional(),
  value: z.string().meta({ description: 'The value of the attribute.' }).exactOptional(),
})

export type CustomAttribute = z.infer<typeof CustomAttributeSchema>

export const CustomGroupSchema = z.object({
  attributes: z
    .array(CustomAttributeSchema)
    .meta({ description: 'The sub-attributes.' })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description: 'The name of the group. Underscores will be replaced by spaces upon insertion.',
    })
    .exactOptional(),
})

export type CustomGroup = z.infer<typeof CustomGroupSchema>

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
        'Timezone identifier for the cutoff time. A list of identifiers can be found in the AdWords API documentation. E.g. "Europe/Zurich". Required.',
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
        description: 'Time zone used for schedule. UTC by default. E.g., "America/Los_Angeles".',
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
        'The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
    })
    .exactOptional(),
  excludedDestinations: z
    .array(z.string())
    .meta({
      description:
        'The list of destinations to exclude for this target (corresponds to unchecked check boxes in Merchant Center).',
    })
    .exactOptional(),
  includedDestinations: z
    .array(z.string())
    .meta({
      description:
        'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`. List of supported destinations (if available to the account): - DisplayAds - Shopping - ShoppingActions - SurfacesAcrossGoogle ',
    })
    .exactOptional(),
  language: z
    .string()
    .meta({
      description:
        'The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targets[].country`.',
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
    contentLanguage: z
      .string()
      .meta({
        description:
          '[DEPRECATED] Please use targets[].language instead. The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targetCountry`.',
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
    intendedDestinations: z
      .array(z.string())
      .meta({
        description:
          '[DEPRECATED] Please use targets[].includedDestinations instead. The list of intended destinations (corresponds to checked check boxes in Merchant Center).',
      })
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
    targetCountry: z
      .string()
      .meta({
        description:
          '[DEPRECATED] Please use targets[].country instead. The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
      })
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
      .meta({ description: 'The code of the error, e.g., "validation/invalid_value".' })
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
      .meta({ description: 'The error message, e.g., "Invalid price".' })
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
      'The status of a datafeed, i.e., the result of the last retrieval of the datafeed computed asynchronously when the feed processing is finished.',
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
      description: 'A list of errors defined if and only if the request failed.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#datafeedsCustomBatchResponse".',
    })
    .exactOptional(),
})

export type DatafeedsCustomBatchResponse = z.infer<typeof DatafeedsCustomBatchResponseSchema>

export const DatafeedsFetchNowResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#datafeedsFetchNowResponse".',
    })
    .exactOptional(),
})

export type DatafeedsFetchNowResponse = z.infer<typeof DatafeedsFetchNowResponseSchema>

export const DatafeedsListResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#datafeedsListResponse".',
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
          'The country for which to get the datafeed status. If this parameter is provided then language must also be provided. Note that for multi-target datafeeds this parameter is required.',
      })
      .exactOptional(),
    datafeedId: z.string().meta({ description: 'The ID of the data feed to get.' }).exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'The language for which to get the datafeed status. If this parameter is provided then country must also be provided. Note that for multi-target datafeeds this parameter is required.',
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
      description: 'A list of errors defined if and only if the request failed.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#datafeedstatusesCustomBatchResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#datafeedstatusesListResponse".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of datafeed statuses.' })
    .exactOptional(),
  resources: z.array(DatafeedStatusSchema).exactOptional(),
})

export type DatafeedstatusesListResponse = z.infer<typeof DatafeedstatusesListResponseSchema>

export const HolidayCutoffSchema = z.object({
  deadlineDate: z
    .string()
    .meta({
      description:
        'Date of the order deadline, in ISO 8601 format. E.g. "2016-11-29" for 29th November 2016. Required.',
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
        'Timezone identifier for the deadline hour. A list of identifiers can be found in the AdWords API documentation. E.g. "Europe/Zurich". Required.',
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
        'Date on which the deadline will become visible to consumers in ISO 8601 format. E.g. "2016-10-31" for 31st October 2016. Required.',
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
        'Required. Carrier, such as `"UPS"` or `"Fedex"`. The list of supported carriers can be retrieved via the `listSupportedCarriers` method.',
    })
    .exactOptional(),
  carrierService: z
    .string()
    .meta({
      description:
        'Required. Carrier service, such as `"ground"` or `"2 days"`. The list of supported services for a carrier can be retrieved via the `listSupportedCarriers` method. The name of the service must be in the eddSupportedServices list.',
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
        "Shipping origin's country represented as a [CLDR territory code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml).",
    })
    .exactOptional(),
  originPostalCode: z.string().meta({ description: 'Shipping origin.' }).exactOptional(),
  originStreetAddress: z
    .string()
    .meta({ description: "Shipping origin's street address" })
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
        'Maximum number of business days that is spent in transit. 0 means same day delivery, 1 means next day delivery. Must be greater than or equal to `minTransitTimeInDays`.',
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
        'Minimum number of business days that is spent in transit. 0 means same day delivery, 1 means next day delivery. Either `{min,max}TransitTimeInDays` or `transitTimeTable` must be set, but not both.',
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

export const GmbAccountsGmbAccountSchema = z.object({
  email: z
    .string()
    .meta({ description: 'The email which identifies the GMB account.' })
    .exactOptional(),
  listingCount: z
    .string()
    .meta({ description: 'Number of listings under this account.' })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the GMB account.' }).exactOptional(),
  type: z
    .string()
    .meta({ description: 'The type of the GMB account (User or Business).' })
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
    .meta({ description: 'A list of GMB accounts which are available to the merchant.' })
    .exactOptional(),
})

export type GmbAccounts = z.infer<typeof GmbAccountsSchema>

export const LocationIdSetSchema = z.object({
  locationIds: z
    .array(z.string())
    .meta({
      description:
        'A non-empty list of location IDs. They must all be of the same location type (e.g., state).',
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
        'The CLDR territory code of the country in which the holiday is available. E.g. "US", "DE", "GB". A holiday cutoff can only be configured in a shipping settings service with matching delivery country. Always present.',
    })
    .exactOptional(),
  date: z
    .string()
    .meta({
      description:
        'Date of the holiday, in ISO 8601 format. E.g. "2016-12-25" for Christmas 2016. Always present.',
    })
    .exactOptional(),
  deliveryGuaranteeDate: z
    .string()
    .meta({
      description:
        'Date on which the order has to arrive at the customer\'s, in ISO 8601 format. E.g. "2016-12-24" for 24th December 2016. Always present.',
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

export const PromotionSchema = z.object({
  promotionAmount: AmountSchema.meta({
    description:
      '[required] Amount of the promotion. The values here are the promotion applied to the unit price pretax and to the total of the tax amounts.',
  }).exactOptional(),
  promotionId: z.string().meta({ description: '[required] ID of the promotion.' }).exactOptional(),
})

export type Promotion = z.infer<typeof PromotionSchema>

export const InvoiceSummarySchema = z.object({
  additionalChargeSummaries: z
    .array(InvoiceSummaryAdditionalChargeSummarySchema)
    .meta({ description: 'Summary of the total amounts of the additional charges.' })
    .exactOptional(),
  customerBalance: AmountSchema.meta({ description: 'Deprecated.' }).exactOptional(),
  googleBalance: AmountSchema.meta({ description: 'Deprecated.' }).exactOptional(),
  merchantBalance: AmountSchema.meta({ description: 'Deprecated.' }).exactOptional(),
  productTotal: AmountSchema.meta({
    description: '[required] Total price for the product.',
  }).exactOptional(),
  promotionSummaries: z.array(PromotionSchema).meta({ description: 'Deprecated.' }).exactOptional(),
})

export type InvoiceSummary = z.infer<typeof InvoiceSummarySchema>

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
    .meta({ description: 'Required. CLDR country code (e.g. "US").' })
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
    .meta({ description: 'The GMB account. Required only for RequestGmbAccess.' })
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
    description: 'The list of accessible GMB accounts.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsCustomBatchResponse".',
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
    .meta({ description: 'A list of GMB accounts which are available to the merchant.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsGetAccessibleGmbAccountsResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsListPosDataProvidersResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsListResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsRequestGmbAccessResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsRequestInventoryVerificationResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsSetInventoryVerificationContactResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#liasettingsSetPosDataProviderResponse".',
    })
    .exactOptional(),
})

export type LiasettingsSetPosDataProviderResponse = z.infer<
  typeof LiasettingsSetPosDataProviderResponseSchema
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
  channel: z
    .string()
    .meta({
      description:
        'The item\'s channel (online or local). Acceptable values are: - "`local`" - "`online`" ',
    })
    .exactOptional(),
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
    .meta({ description: 'The CLDR territory // code of the target country of the product.' })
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
  merchantReturnReason: RefundReasonSchema.meta({
    description: 'The reason that merchant chooses to accept a return item.',
  }).exactOptional(),
  product: OrderLineItemProductSchema.meta({
    description: 'Product data from the time of the order placement.',
  }).exactOptional(),
  returnShipmentIds: z
    .array(z.string())
    .meta({ description: 'IDs of the return shipments that this return item belongs to.' })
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
        'Type of the return method. Acceptable values are: - "`byMail`" - "`contactCustomerSupport`" - "`returnless`" ',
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
  email: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
  explicitMarketingPreference: z
    .boolean()
    .meta({ description: 'Deprecated. Please use marketingRightsInfo instead.' })
    .exactOptional(),
  fullName: z.string().meta({ description: 'Full name of the customer.' }).exactOptional(),
  invoiceReceivingEmail: z
    .string()
    .meta({
      description:
        'Email address for the merchant to send value-added tax or invoice documentation of the order. Only the last document sent is made available to the customer. For more information, see About automated VAT invoicing for Buy on Google.',
    })
    .exactOptional(),
  marketingRightsInfo: OrderCustomerMarketingRightsInfoSchema.meta({
    description:
      "Customer's marketing preferences. Contains the marketing opt-in information that is current at the time that the merchant call. User preference selections can change from one order to the next so preferences must be checked with every order.",
  }).exactOptional(),
})

export type OrderCustomer = z.infer<typeof OrderCustomerSchema>

export const OrderAddressSchema = z.object({
  country: z.string().meta({ description: 'CLDR country code (e.g. "US").' }).exactOptional(),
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
        'City, town or commune. May also include dependent localities or sublocalities (e.g. neighborhoods or suburbs).',
    })
    .exactOptional(),
  postalCode: z
    .string()
    .meta({ description: 'Postal Code or ZIP (e.g. "94043").' })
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
    .meta({ description: 'Street-level part of the address.' })
    .exactOptional(),
})

export type OrderAddress = z.infer<typeof OrderAddressSchema>

export const OrderDeliveryDetailsSchema = z.object({
  address: OrderAddressSchema.meta({ description: 'The delivery address' }).exactOptional(),
  phoneNumber: z
    .string()
    .meta({ description: 'The phone number of the person receiving the delivery.' })
    .exactOptional(),
})

export type OrderDeliveryDetails = z.infer<typeof OrderDeliveryDetailsSchema>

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
        'The reason for the cancellation. Orders that are canceled with a noInventory reason will lead to the removal of the product from Buy on Google until you make an update to that product. This will not affect your Shopping ads. Acceptable values are: - "`autoPostInternal`" - "`autoPostInvalidBillingAddress`" - "`autoPostNoInventory`" - "`autoPostPriceError`" - "`autoPostUndeliverableShippingAddress`" - "`couponAbuse`" - "`customerCanceled`" - "`customerInitiatedCancel`" - "`customerSupportRequested`" - "`failToPushOrderGoogleError`" - "`failToPushOrderMerchantError`" - "`failToPushOrderMerchantFulfillmentError`" - "`failToPushOrderToMerchant`" - "`failToPushOrderToMerchantOutOfStock`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`merchantDidNotShipOnTime`" - "`noInventory`" - "`orderTimeout`" - "`other`" - "`paymentAbuse`" - "`paymentDeclined`" - "`priceError`" - "`returnRefundAbuse`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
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
      'Product data as seen by customer from the time of the order placement. Note that certain attributes values (e.g. title or gtin) might be reformatted and no longer match values submitted via product feed.',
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

export const OrderPaymentMethodSchema = z.object({
  billingAddress: OrderAddressSchema.meta({ description: 'The billing address.' }).exactOptional(),
  expirationMonth: z
    .int32()
    .meta({ description: 'The card expiration month (January = 1, February = 2 etc.).' })
    .exactOptional(),
  expirationYear: z
    .int32()
    .meta({ description: 'The card expiration year (4-digit, e.g. 2015).' })
    .exactOptional(),
  lastFourDigits: z
    .string()
    .meta({ description: 'The last four digits of the card number.' })
    .exactOptional(),
  phoneNumber: z.string().meta({ description: 'The billing phone number.' }).exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'The type of instrument. Acceptable values are: - "`AMEX`" - "`DISCOVER`" - "`JCB`" - "`MASTERCARD`" - "`UNIONPAY`" - "`VISA`" - "``" ',
    })
    .exactOptional(),
})

export type OrderPaymentMethod = z.infer<typeof OrderPaymentMethodSchema>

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
})

export type OrderPickupDetails = z.infer<typeof OrderPickupDetailsSchema>

export const OrderLegacyPromotionBenefitSchema = z.object({
  discount: PriceSchema.meta({
    description: 'The discount in the order price when the promotion is applied.',
  }).exactOptional(),
  offerIds: z
    .array(z.string())
    .meta({
      description:
        'The OfferId(s) that were purchased in this order and map to this specific benefit of the promotion.',
    })
    .exactOptional(),
  subType: z
    .string()
    .meta({
      description:
        'Further describes the benefit of the promotion. Note that we will expand on this enumeration as we support new promotion sub-types. Acceptable values are: - "`buyMGetMoneyOff`" - "`buyMGetNMoneyOff`" - "`buyMGetNPercentOff`" - "`buyMGetPercentOff`" - "`freeGift`" - "`freeGiftWithItemId`" - "`freeGiftWithValue`" - "`freeOvernightShipping`" - "`freeShipping`" - "`freeTwoDayShipping`" - "`moneyOff`" - "`percentageOff`" - "`rewardPoints`" - "`salePrice`" ',
    })
    .exactOptional(),
  taxImpact: PriceSchema.meta({
    description: 'The impact on tax when the promotion is applied.',
  }).exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'Describes whether the promotion applies to products (e.g. 20% off) or to shipping (e.g. Free Shipping). Acceptable values are: - "`product`" - "`shipping`" ',
    })
    .exactOptional(),
})

export type OrderLegacyPromotionBenefit = z.infer<typeof OrderLegacyPromotionBenefitSchema>

export const OrderLegacyPromotionSchema = z.object({
  benefits: z.array(OrderLegacyPromotionBenefitSchema).exactOptional(),
  effectiveDates: z
    .string()
    .meta({
      description:
        'The date and time frame when the promotion is active and ready for validation review. Note that the promotion live time may be delayed for a few hours due to the validation review. Start date and end date are separated by a forward slash (/). The start date is specified by the format (YYYY-MM-DD), followed by the letter ?T?, the time of the day when the sale starts (in Greenwich Mean Time, GMT), followed by an expression of the time zone for the sale. The end date is in the same format.',
    })
    .exactOptional(),
  genericRedemptionCode: z
    .string()
    .meta({
      description:
        'Optional. The text code that corresponds to the promotion when applied on the retailer?s website.',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'The unique ID of the promotion.' }).exactOptional(),
  longTitle: z.string().meta({ description: 'The full title of the promotion.' }).exactOptional(),
  productApplicability: z
    .string()
    .meta({
      description:
        'Whether the promotion is applicable to all products or only specific products. Acceptable values are: - "`allProducts`" - "`specificProducts`" ',
    })
    .exactOptional(),
  redemptionChannel: z
    .string()
    .meta({
      description:
        'Indicates that the promotion is valid online. Acceptable values are: - "`online`" ',
    })
    .exactOptional(),
})

export type OrderLegacyPromotion = z.infer<typeof OrderLegacyPromotionSchema>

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
        'The phone number of the carrier fulfilling the delivery. The phone number is formatted as the international notation in ITU-T Recommendation E.123 (e.g., "+41 44 668 1800").',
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
        'The carrier handling the shipment. For supported carriers, Google includes the carrier name and tracking URL in emails to customers. For select supported carriers, Google also automatically updates the shipment status based on the provided shipment ID. *Note:* You can also use unsupported carriers, but emails to customers will not include the carrier name or tracking URL, and there will be no automatic order status updates. Supported carriers for US are: - "`ups`" (United Parcel Service) *automatic status updates* - "`usps`" (United States Postal Service) *automatic status updates* - "`fedex`" (FedEx) *automatic status updates * - "`dhl`" (DHL eCommerce) *automatic status updates* (US only) - "`ontrac`" (OnTrac) *automatic status updates * - "`dhl express`" (DHL Express) - "`deliv`" (Deliv) - "`dynamex`" (TForce) - "`lasership`" (LaserShip) - "`mpx`" (Military Parcel Xpress) - "`uds`" (United Delivery Service) - "`efw`" (Estes Forwarding Worldwide) - "`jd logistics`" (JD Logistics) - "`yunexpress`" (YunExpress) - "`china post`" (China Post) - "`china ems`" (China Post Express Mail Service) - "`singapore post`" (Singapore Post) - "`pos malaysia`" (Pos Malaysia) - "`postnl`" (PostNL) - "`ptt`" (PTT Turkish Post) - "`eub`" (ePacket) - "`chukou1`" (Chukou1 Logistics) - "`bestex`" (Best Express) - "`canada post`" (Canada Post) - "`purolator`" (Purolator) - "`canpar`" (Canpar) - "`india post`" (India Post) - "`blue dart`" (Blue Dart) - "`delhivery`" (Delhivery) - "`dtdc`" (DTDC) - "`tpc india`" (TPC India) Supported carriers for FR are: - "`la poste`" (La Poste) *automatic status updates * - "`colissimo`" (Colissimo by La Poste) *automatic status updates* - "`ups`" (United Parcel Service) *automatic status updates * - "`chronopost`" (Chronopost by La Poste) - "`gls`" (General Logistics Systems France) - "`dpd`" (DPD Group by GeoPost) - "`bpost`" (Belgian Post Group) - "`colis prive`" (Colis Privé) - "`boxtal`" (Boxtal) - "`geodis`" (GEODIS) - "`tnt`" (TNT) - "`db schenker`" (DB Schenker) - "`aramex`" (Aramex) ',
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
    channelType: z
      .string()
      .meta({
        description:
          'Deprecated. Acceptable values are: - "`googleExpress`" - "`purchasesOnGoogle`" ',
      })
      .exactOptional(),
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
    netAmount: PriceSchema.meta({
      description:
        'The net amount for the order. For example, if an order was originally for a grand total of $100 and a refund was issued for $20, the net amount will be $80.',
    }).exactOptional(),
    paymentMethod: OrderPaymentMethodSchema.meta({
      description: 'The details of the payment method.',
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
      .array(OrderLegacyPromotionSchema)
      .meta({
        description:
          'The details of the merchant provided promotions applied to the order. To determine which promotions apply to which products, check the `Promotions[].Benefits[].OfferIds` field against the `LineItems[].Product.OfferId` field for each promotion. If a promotion is applied to more than 1 `offerId`, divide the discount value by the number of affected offers to determine how much discount to apply to each `offerId`. Examples: 1. To calculate the line item level discount for a single specific item: For each promotion, subtract the `Promotions[].Benefits[].Discount.value` amount from the `LineItems[].Price.value`. 2. To calculate the line item level discount for multiple quantity of a specific item: For each promotion, divide the `Promotions[].Benefits[].Discount.value` by the quantity of products and substract it from `LineItems[].Product.Price.value` for each quantity item. Only 1 promotion can be applied to an offerId in a given order. To refund an item which had a promotion applied to it, make sure to refund the amount after first subtracting the promotion discount from the item price. More details about the program are here.',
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
    shippingOption: z
      .string()
      .meta({
        description:
          'Deprecated. Shipping details are provided with line items instead. Acceptable values are: - "`economy`" - "`expedited`" - "`oneDay`" - "`sameDay`" - "`standard`" - "`twoDay`" ',
      })
      .exactOptional(),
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
  productAmount: AmountSchema.meta({ description: 'Total amount for the items.' }).exactOptional(),
  productAmountWithRemittedTax: ProductAmountSchema.meta({
    description: 'Total amount with remitted tax for the items.',
  }).exactOptional(),
  transactionDate: z
    .string()
    .meta({ description: 'The date of the transaction, in ISO 8601 format.' })
    .exactOptional(),
})

export type OrderReportTransaction = z.infer<typeof OrderReportTransactionSchema>

export const UnitInvoiceAdditionalChargeSchema = z.object({
  additionalChargeAmount: AmountSchema.meta({
    description: '[required] Amount of the additional charge.',
  }).exactOptional(),
  additionalChargePromotions: z
    .array(PromotionSchema)
    .meta({ description: 'Deprecated.' })
    .exactOptional(),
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
    .meta({ description: 'Additional charges for a unit, e.g. shipping costs.' })
    .exactOptional(),
  promotions: z.array(PromotionSchema).meta({ description: 'Deprecated.' }).exactOptional(),
  unitPricePretax: PriceSchema.meta({
    description: '[required] Price of the unit, before applying taxes.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#orderinvoicesCreateChargeInvoiceResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#orderinvoicesCreateRefundInvoiceResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#orderreportsListDisbursementsResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#orderreportsListTransactionsResponse".',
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

export const OrderreturnsListResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#orderreturnsListResponse".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of returns.' })
    .exactOptional(),
  resources: z.array(MerchantOrderReturnSchema).exactOptional(),
})

export type OrderreturnsListResponse = z.infer<typeof OrderreturnsListResponseSchema>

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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersAcknowledgeResponse".',
    })
    .exactOptional(),
})

export type OrdersAcknowledgeResponse = z.infer<typeof OrdersAcknowledgeResponseSchema>

export const OrdersAdvanceTestOrderResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersAdvanceTestOrderResponse".',
    })
    .exactOptional(),
})

export type OrdersAdvanceTestOrderResponse = z.infer<typeof OrdersAdvanceTestOrderResponseSchema>

export const OrdersCancelLineItemRequestSchema = z.object({
  amount: PriceSchema.meta({
    description: 'Deprecated. Please use amountPretax and amountTax instead.',
  }).exactOptional(),
  amountPretax: PriceSchema.meta({
    description:
      'Amount to refund for the cancelation. Optional. If not set, Google will calculate the default based on the price and tax of the items involved. The amount must not be larger than the net amount left on the order.',
  }).exactOptional(),
  amountTax: PriceSchema.meta({
    description:
      'Tax amount that corresponds to cancellation amount in amountPretax. Optional, but if filled, then amountPretax must be set. Calculated automatically if not provided.',
  }).exactOptional(),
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
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCancelLineItemResponse".',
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
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCancelResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCancelTestOrderByCustomerResponse".',
    })
    .exactOptional(),
})

export type OrdersCancelTestOrderByCustomerResponse = z.infer<
  typeof OrdersCancelTestOrderByCustomerResponseSchema
>

export const TestOrderCustomerMarketingRightsInfoSchema = z.object({
  explicitMarketingPreference: z
    .string()
    .meta({
      description:
        'Last know user use selection regards marketing preferences. In certain cases selection might not be known, so this field would be empty. Acceptable values are: - "`denied`" - "`granted`" ',
    })
    .exactOptional(),
  lastUpdatedTimestamp: z
    .string()
    .meta({
      description:
        "Timestamp when last time marketing preference was updated. Could be empty, if user wasn't offered a selection yet.",
    })
    .exactOptional(),
})

export type TestOrderCustomerMarketingRightsInfo = z.infer<
  typeof TestOrderCustomerMarketingRightsInfoSchema
>

export const TestOrderCustomerSchema = z.object({
  email: z
    .string()
    .meta({
      description:
        'Required. Email address of the customer. Acceptable values are: - "`pog.dwight.schrute@gmail.com`" - "`pog.jim.halpert@gmail.com`" - "`penpog.pam.beesly@gmail.comding`" ',
    })
    .exactOptional(),
  explicitMarketingPreference: z
    .boolean()
    .meta({ description: 'Deprecated. Please use marketingRightsInfo instead.' })
    .exactOptional(),
  fullName: z.string().meta({ description: 'Full name of the customer.' }).exactOptional(),
  marketingRightsInfo: TestOrderCustomerMarketingRightsInfoSchema.meta({
    description: "Customer's marketing preferences.",
  }).exactOptional(),
})

export type TestOrderCustomer = z.infer<typeof TestOrderCustomerSchema>

export const TestOrderLineItemProductSchema = z.object({
  brand: z.string().meta({ description: 'Required. Brand of the item.' }).exactOptional(),
  channel: z
    .string()
    .meta({ description: 'Deprecated. Acceptable values are: - "`online`" ' })
    .exactOptional(),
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
      description: 'Required. The CLDR territory // code of the target country of the product.',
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
  unitTax: PriceSchema.meta({ description: 'Deprecated. Ignored if provided.' }).exactOptional(),
})

export type TestOrderLineItem = z.infer<typeof TestOrderLineItemSchema>

export const TestOrderPaymentMethodSchema = z.object({
  expirationMonth: z
    .int32()
    .meta({ description: 'The card expiration month (January = 1, February = 2 etc.).' })
    .exactOptional(),
  expirationYear: z
    .int32()
    .meta({ description: 'The card expiration year (4-digit, e.g. 2015).' })
    .exactOptional(),
  lastFourDigits: z
    .string()
    .meta({ description: 'The last four digits of the card number.' })
    .exactOptional(),
  predefinedBillingAddress: z
    .string()
    .meta({
      description: 'The billing address. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
    })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'The type of instrument. Note that real orders might have different values than the four values accepted by `createTestOrder`. Acceptable values are: - "`AMEX`" - "`DISCOVER`" - "`MASTERCARD`" - "`VISA`" ',
    })
    .exactOptional(),
})

export type TestOrderPaymentMethod = z.infer<typeof TestOrderPaymentMethodSchema>

export const TestOrderSchema = z.object({
  customer: TestOrderCustomerSchema.meta({
    description: 'Required. The details of the customer who placed the order.',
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
  paymentMethod: TestOrderPaymentMethodSchema.meta({
    description: 'The details of the payment method.',
  }).exactOptional(),
  predefinedDeliveryAddress: z
    .string()
    .meta({
      description:
        'Required. Identifier of one of the predefined delivery addresses for the delivery. Acceptable values are: - "`dwight`" - "`jim`" - "`pam`" ',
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
    .array(OrderLegacyPromotionSchema)
    .meta({ description: 'Deprecated. Ignored if provided.' })
    .exactOptional(),
  shippingCost: PriceSchema.meta({
    description:
      'Required. The price of shipping for all items. Shipping tax is automatically calculated for orders where marketplace facilitator tax laws are applicable. Otherwise, tax settings from Merchant Center are applied. Note that shipping is not taxed in certain states.',
  }).exactOptional(),
  shippingCostTax: PriceSchema.meta({
    description: 'Deprecated. Ignored if provided.',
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
        'The CLDR territory code of the country of the test order to create. Affects the currency and addresses of orders created via `template_name`, or the addresses of orders created via `test_order`. Acceptable values are: - "`US`" - "`FR`" Defaults to `US`.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCreateTestOrderResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCreateTestReturnResponse".',
    })
    .exactOptional(),
  returnId: z
    .string()
    .meta({ description: 'The ID of the newly created test order return.' })
    .exactOptional(),
})

export type OrdersCreateTestReturnResponse = z.infer<typeof OrdersCreateTestReturnResponseSchema>

export const OrdersCustomBatchRequestEntryCancelSchema = z.object({
  reason: z
    .string()
    .meta({
      description:
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
    })
    .exactOptional(),
  reasonText: z.string().meta({ description: 'The explanation of the reason.' }).exactOptional(),
})

export type OrdersCustomBatchRequestEntryCancel = z.infer<
  typeof OrdersCustomBatchRequestEntryCancelSchema
>

export const OrdersCustomBatchRequestEntryCancelLineItemSchema = z.object({
  amount: PriceSchema.meta({
    description: 'Deprecated. Please use amountPretax and amountTax instead.',
  }).exactOptional(),
  amountPretax: PriceSchema.meta({
    description:
      'Amount to refund for the cancelation. Optional. If not set, Google will calculate the default based on the price and tax of the items involved. The amount must not be larger than the net amount left on the order.',
  }).exactOptional(),
  amountTax: PriceSchema.meta({
    description:
      'Tax amount that corresponds to cancellation amount in amountPretax. Optional, but if filled, then amountPretax must be set. Calculated automatically if not provided.',
  }).exactOptional(),
  lineItemId: z
    .string()
    .meta({
      description: 'The ID of the line item to cancel. Either lineItemId or productId is required.',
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
        'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
    })
    .exactOptional(),
  reasonText: z.string().meta({ description: 'The explanation of the reason.' }).exactOptional(),
})

export type OrdersCustomBatchRequestEntryCancelLineItem = z.infer<
  typeof OrdersCustomBatchRequestEntryCancelLineItemSchema
>

export const OrdersCustomBatchRequestEntryInStoreRefundLineItemSchema = z.object({
  amountPretax: PriceSchema.meta({
    description: 'The amount that is refunded. Required.',
  }).exactOptional(),
  amountTax: PriceSchema.meta({
    description: 'Tax amount that correspond to refund amount in amountPretax. Required.',
  }).exactOptional(),
  lineItemId: z
    .string()
    .meta({
      description: 'The ID of the line item to return. Either lineItemId or productId is required.',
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
        'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    })
    .exactOptional(),
  reasonText: z.string().meta({ description: 'The explanation of the reason.' }).exactOptional(),
})

export type OrdersCustomBatchRequestEntryInStoreRefundLineItem = z.infer<
  typeof OrdersCustomBatchRequestEntryInStoreRefundLineItemSchema
>

export const OrdersCustomBatchRequestEntryRefundSchema = z.object({
  amount: PriceSchema.meta({
    description: 'Deprecated. Please use amountPretax and amountTax instead.',
  }).exactOptional(),
  amountPretax: PriceSchema.meta({
    description: 'The amount that is refunded. Either amount or amountPretax should be filled.',
  }).exactOptional(),
  amountTax: PriceSchema.meta({
    description:
      'Tax amount that corresponds to refund amount in amountPretax. Optional, but if filled, amountPretax must be set. Calculated automatically if not provided.',
  }).exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        'The reason for the refund. Acceptable values are: - "`adjustment`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`deliveredLateByCarrier`" - "`feeAdjustment`" - "`lateShipmentCredit`" - "`noInventory`" - "`other`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`shippingCostAdjustment`" - "`taxAdjustment`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" ',
    })
    .exactOptional(),
  reasonText: z.string().meta({ description: 'The explanation of the reason.' }).exactOptional(),
})

export type OrdersCustomBatchRequestEntryRefund = z.infer<
  typeof OrdersCustomBatchRequestEntryRefundSchema
>

export const OrdersCustomBatchRequestEntryRejectReturnLineItemSchema = z.object({
  lineItemId: z
    .string()
    .meta({
      description: 'The ID of the line item to return. Either lineItemId or productId is required.',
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

export type OrdersCustomBatchRequestEntryRejectReturnLineItem = z.infer<
  typeof OrdersCustomBatchRequestEntryRejectReturnLineItemSchema
>

export const OrdersCustomBatchRequestEntryReturnLineItemSchema = z.object({
  lineItemId: z
    .string()
    .meta({
      description: 'The ID of the line item to return. Either lineItemId or productId is required.',
    })
    .exactOptional(),
  productId: z
    .string()
    .meta({
      description:
        'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
    })
    .exactOptional(),
  quantity: z.uint32().meta({ description: 'The quantity to return.' }).exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    })
    .exactOptional(),
  reasonText: z.string().meta({ description: 'The explanation of the reason.' }).exactOptional(),
})

export type OrdersCustomBatchRequestEntryReturnLineItem = z.infer<
  typeof OrdersCustomBatchRequestEntryReturnLineItemSchema
>

export const OrdersCustomBatchRequestEntryReturnRefundLineItemSchema = z.object({
  amountPretax: PriceSchema.meta({
    description:
      'The amount that is refunded. If omitted, refundless return is assumed (same as calling returnLineItem method).',
  }).exactOptional(),
  amountTax: PriceSchema.meta({
    description:
      'Tax amount that corresponds to refund amount in amountPretax. Optional, but if filled, then amountPretax must be set. Calculated automatically if not provided.',
  }).exactOptional(),
  lineItemId: z
    .string()
    .meta({
      description: 'The ID of the line item to return. Either lineItemId or productId is required.',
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
        'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    })
    .exactOptional(),
  reasonText: z.string().meta({ description: 'The explanation of the reason.' }).exactOptional(),
})

export type OrdersCustomBatchRequestEntryReturnRefundLineItem = z.infer<
  typeof OrdersCustomBatchRequestEntryReturnRefundLineItemSchema
>

export const OrdersCustomBatchRequestEntrySetLineItemMetadataSchema = z.object({
  annotations: z.array(OrderMerchantProvidedAnnotationSchema).exactOptional(),
  lineItemId: z
    .string()
    .meta({
      description:
        'The ID of the line item to set metadata. Either lineItemId or productId is required.',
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

export type OrdersCustomBatchRequestEntrySetLineItemMetadata = z.infer<
  typeof OrdersCustomBatchRequestEntrySetLineItemMetadataSchema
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

export const OrdersCustomBatchRequestEntryShipLineItemsSchema = z.object({
  carrier: z
    .string()
    .meta({
      description:
        'Deprecated. Please use shipmentInfo instead. The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
    })
    .exactOptional(),
  lineItems: z
    .array(OrderShipmentLineItemShipmentSchema)
    .meta({ description: 'Line items to ship.' })
    .exactOptional(),
  shipmentGroupId: z
    .string()
    .meta({
      description:
        'ID of the shipment group. Required for orders that use the orderinvoices service.',
    })
    .exactOptional(),
  shipmentId: z
    .string()
    .meta({ description: 'Deprecated. Please use shipmentInfo instead. The ID of the shipment.' })
    .exactOptional(),
  shipmentInfos: z
    .array(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema)
    .meta({
      description:
        'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
    })
    .exactOptional(),
  trackingId: z
    .string()
    .meta({
      description: 'Deprecated. Please use shipmentInfo instead. The tracking ID for the shipment.',
    })
    .exactOptional(),
})

export type OrdersCustomBatchRequestEntryShipLineItems = z.infer<
  typeof OrdersCustomBatchRequestEntryShipLineItemsSchema
>

export const OrdersCustomBatchRequestEntryUpdateLineItemShippingDetailsSchema = z.object({
  deliverByDate: z
    .string()
    .meta({
      description:
        'Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
    })
    .exactOptional(),
  lineItemId: z
    .string()
    .meta({
      description:
        'The ID of the line item to set metadata. Either lineItemId or productId is required.',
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
        'Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
    })
    .exactOptional(),
})

export type OrdersCustomBatchRequestEntryUpdateLineItemShippingDetails = z.infer<
  typeof OrdersCustomBatchRequestEntryUpdateLineItemShippingDetailsSchema
>

export const OrdersCustomBatchRequestEntryUpdateShipmentSchema = z.object({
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
})

export type OrdersCustomBatchRequestEntryUpdateShipment = z.infer<
  typeof OrdersCustomBatchRequestEntryUpdateShipmentSchema
>

export const OrdersCustomBatchRequestEntrySchema = z.object({
  batchId: z
    .uint32()
    .meta({ description: 'An entry ID, unique within the batch request.' })
    .exactOptional(),
  cancel: OrdersCustomBatchRequestEntryCancelSchema.meta({
    description: 'Required for `cancel` method.',
  }).exactOptional(),
  cancelLineItem: OrdersCustomBatchRequestEntryCancelLineItemSchema.meta({
    description: 'Required for `cancelLineItem` method.',
  }).exactOptional(),
  inStoreRefundLineItem: OrdersCustomBatchRequestEntryInStoreRefundLineItemSchema.meta({
    description: 'Required for `inStoreReturnLineItem` method.',
  }).exactOptional(),
  merchantId: z.string().meta({ description: 'The ID of the managing account.' }).exactOptional(),
  merchantOrderId: z
    .string()
    .meta({
      description:
        'The merchant order ID. Required for `updateMerchantOrderId` and `getByMerchantOrderId` methods.',
    })
    .exactOptional(),
  method: z
    .string()
    .meta({
      description:
        'The method of the batch entry. Acceptable values are: - "`acknowledge`" - "`cancel`" - "`cancelLineItem`" - "`get`" - "`getByMerchantOrderId`" - "`inStoreRefundLineItem`" - "`refund`" - "`rejectReturnLineItem`" - "`returnLineItem`" - "`returnRefundLineItem`" - "`setLineItemMetadata`" - "`shipLineItems`" - "`updateLineItemShippingDetails`" - "`updateMerchantOrderId`" - "`updateShipment`" ',
    })
    .exactOptional(),
  operationId: z
    .string()
    .meta({
      description:
        'The ID of the operation. Unique across all operations for a given order. Required for all methods beside `get` and `getByMerchantOrderId`.',
    })
    .exactOptional(),
  orderId: z
    .string()
    .meta({
      description: 'The ID of the order. Required for all methods beside `getByMerchantOrderId`.',
    })
    .exactOptional(),
  refund: OrdersCustomBatchRequestEntryRefundSchema.meta({
    description: 'Required for `refund` method.',
  }).exactOptional(),
  rejectReturnLineItem: OrdersCustomBatchRequestEntryRejectReturnLineItemSchema.meta({
    description: 'Required for `rejectReturnLineItem` method.',
  }).exactOptional(),
  returnLineItem: OrdersCustomBatchRequestEntryReturnLineItemSchema.meta({
    description: 'Required for `returnLineItem` method.',
  }).exactOptional(),
  returnRefundLineItem: OrdersCustomBatchRequestEntryReturnRefundLineItemSchema.meta({
    description: 'Required for `returnRefundLineItem` method.',
  }).exactOptional(),
  setLineItemMetadata: OrdersCustomBatchRequestEntrySetLineItemMetadataSchema.meta({
    description: 'Required for `setLineItemMetadata` method.',
  }).exactOptional(),
  shipLineItems: OrdersCustomBatchRequestEntryShipLineItemsSchema.meta({
    description: 'Required for `shipLineItems` method.',
  }).exactOptional(),
  updateLineItemShippingDetails:
    OrdersCustomBatchRequestEntryUpdateLineItemShippingDetailsSchema.meta({
      description: 'Required for `updateLineItemShippingDate` method.',
    }).exactOptional(),
  updateShipment: OrdersCustomBatchRequestEntryUpdateShipmentSchema.meta({
    description: 'Required for `updateShipment` method.',
  }).exactOptional(),
})

export type OrdersCustomBatchRequestEntry = z.infer<typeof OrdersCustomBatchRequestEntrySchema>

export const OrdersCustomBatchRequestSchema = z.object({
  entries: z
    .array(OrdersCustomBatchRequestEntrySchema)
    .meta({ description: 'The request entries to be processed in the batch.' })
    .exactOptional(),
})

export type OrdersCustomBatchRequest = z.infer<typeof OrdersCustomBatchRequestSchema>

export const OrdersCustomBatchResponseEntrySchema = z.object({
  batchId: z
    .uint32()
    .meta({ description: 'The ID of the request entry this entry responds to.' })
    .exactOptional(),
  errors: ErrorsSchema.meta({
    description: 'A list of errors defined if and only if the request failed.',
  }).exactOptional(),
  executionStatus: z
    .string()
    .meta({
      description:
        'The status of the execution. Only defined if 1. the request was successful; and 2. the method is not `get`, `getByMerchantOrderId`, or one of the test methods. Acceptable values are: - "`duplicate`" - "`executed`" ',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "`content#ordersCustomBatchResponseEntry`"',
    })
    .exactOptional(),
  order: OrderSchema.meta({
    description:
      'The retrieved order. Only defined if the method is `get` and if the request was successful.',
  }).exactOptional(),
})

export type OrdersCustomBatchResponseEntry = z.infer<typeof OrdersCustomBatchResponseEntrySchema>

export const OrdersCustomBatchResponseSchema = z.object({
  entries: z
    .array(OrdersCustomBatchResponseEntrySchema)
    .meta({ description: 'The result of the execution of the batch requests.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersCustomBatchResponse".',
    })
    .exactOptional(),
})

export type OrdersCustomBatchResponse = z.infer<typeof OrdersCustomBatchResponseSchema>

export const OrdersGetByMerchantOrderIdResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersGetByMerchantOrderIdResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersGetTestOrderTemplateResponse".',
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
  amountPretax: PriceSchema.meta({
    description: 'The amount that is refunded. Required.',
  }).exactOptional(),
  amountTax: PriceSchema.meta({
    description: 'Tax amount that correspond to refund amount in amountPretax. Required.',
  }).exactOptional(),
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
        'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    })
    .exactOptional(),
  reasonText: z.string().meta({ description: 'The explanation of the reason.' }).exactOptional(),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersInStoreRefundLineItemResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersListResponse".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of orders.' })
    .exactOptional(),
  resources: z.array(OrderSchema).exactOptional(),
})

export type OrdersListResponse = z.infer<typeof OrdersListResponseSchema>

export const OrdersRefundRequestSchema = z.object({
  amount: PriceSchema.meta({
    description: 'Deprecated. Please use amountPretax and amountTax instead.',
  }).exactOptional(),
  amountPretax: PriceSchema.meta({
    description: 'The amount that is refunded. Either amount or amountPretax should be filled.',
  }).exactOptional(),
  amountTax: PriceSchema.meta({
    description:
      'Tax amount that corresponds to refund amount in amountPretax. Optional, but if filled, amountPretax must be set. Calculated automatically if not provided.',
  }).exactOptional(),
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
        'The reason for the refund. Acceptable values are: - "`adjustment`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`deliveredLateByCarrier`" - "`feeAdjustment`" - "`lateShipmentCredit`" - "`noInventory`" - "`other`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`shippingCostAdjustment`" - "`taxAdjustment`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" ',
    })
    .exactOptional(),
  reasonText: z.string().meta({ description: 'The explanation of the reason.' }).exactOptional(),
})

export type OrdersRefundRequest = z.infer<typeof OrdersRefundRequestSchema>

export const OrdersRefundResponseSchema = z.object({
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersRefundResponse".',
    })
    .exactOptional(),
})

export type OrdersRefundResponse = z.infer<typeof OrdersRefundResponseSchema>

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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersRejectReturnLineItemResponse".',
    })
    .exactOptional(),
})

export type OrdersRejectReturnLineItemResponse = z.infer<
  typeof OrdersRejectReturnLineItemResponseSchema
>

export const OrdersReturnLineItemRequestSchema = z.object({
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
  quantity: z.uint32().meta({ description: 'The quantity to return.' }).exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
    })
    .exactOptional(),
  reasonText: z.string().meta({ description: 'The explanation of the reason.' }).exactOptional(),
})

export type OrdersReturnLineItemRequest = z.infer<typeof OrdersReturnLineItemRequestSchema>

export const OrdersReturnLineItemResponseSchema = z.object({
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersReturnLineItemResponse".',
    })
    .exactOptional(),
})

export type OrdersReturnLineItemResponse = z.infer<typeof OrdersReturnLineItemResponseSchema>

export const OrdersReturnRefundLineItemRequestSchema = z.object({
  amountPretax: PriceSchema.meta({
    description:
      'The amount that is refunded. If omitted, refundless return is assumed (same as calling returnLineItem method).',
  }).exactOptional(),
  amountTax: PriceSchema.meta({
    description:
      'Tax amount that corresponds to refund amount in amountPretax. Optional, but if filled, then amountPretax must be set. Calculated automatically if not provided.',
  }).exactOptional(),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersReturnRefundLineItemResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersSetLineItemMetadataResponse".',
    })
    .exactOptional(),
})

export type OrdersSetLineItemMetadataResponse = z.infer<
  typeof OrdersSetLineItemMetadataResponseSchema
>

export const OrdersShipLineItemsRequestSchema = z.object({
  carrier: z
    .string()
    .meta({
      description:
        'Deprecated. Please use shipmentInfo instead. The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
    })
    .exactOptional(),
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
  shipmentId: z
    .string()
    .meta({ description: 'Deprecated. Please use shipmentInfo instead. The ID of the shipment.' })
    .exactOptional(),
  shipmentInfos: z
    .array(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema)
    .meta({
      description:
        'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
    })
    .exactOptional(),
  trackingId: z
    .string()
    .meta({
      description: 'Deprecated. Please use shipmentInfo instead. The tracking ID for the shipment.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersShipLineItemsResponse".',
    })
    .exactOptional(),
})

export type OrdersShipLineItemsResponse = z.infer<typeof OrdersShipLineItemsResponseSchema>

export const OrdersUpdateLineItemShippingDetailsRequestSchema = z.object({
  deliverByDate: z
    .string()
    .meta({
      description:
        'Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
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
        'Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersUpdateLineItemShippingDetailsResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersUpdateMerchantOrderIdResponse".',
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
  operationId: z
    .string()
    .meta({
      description: 'The ID of the operation. Unique across all operations for a given order.',
    })
    .exactOptional(),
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
        'Identifies what kind of resource this is. Value: the fixed string "content#ordersUpdateShipmentResponse".',
    })
    .exactOptional(),
})

export type OrdersUpdateShipmentResponse = z.infer<typeof OrdersUpdateShipmentResponseSchema>

export const PickupCarrierServiceSchema = z.object({
  carrierName: z
    .string()
    .meta({ description: 'The name of the pickup carrier (e.g., `"UPS"`). Required.' })
    .exactOptional(),
  serviceName: z
    .string()
    .meta({ description: 'The name of the pickup service (e.g., `"Access point"`). Required.' })
    .exactOptional(),
})

export type PickupCarrierService = z.infer<typeof PickupCarrierServiceSchema>

export const PickupServicesPickupServiceSchema = z.object({
  carrierName: z
    .string()
    .meta({ description: 'The name of the carrier (e.g., `"UPS"`). Always present.' })
    .exactOptional(),
  country: z
    .string()
    .meta({ description: 'The CLDR country code of the carrier (e.g., "US"). Always present.' })
    .exactOptional(),
  serviceName: z
    .string()
    .meta({
      description: 'The name of the pickup service (e.g., `"Access point"`). Always present.',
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
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
        'Identifies what kind of resource this is. Value: the fixed string "content#posCustomBatchResponse".',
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
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
        'Identifies what kind of resource this is. Value: the fixed string "content#posInventoryResponse".',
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
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
        'Identifies what kind of resource this is. Value: the fixed string "content#posListResponse".',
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
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
        'Identifies what kind of resource this is. Value: the fixed string "content#posSaleResponse".',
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
        "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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

export const ProductAspectSchema = z.object({
  aspectName: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
  destinationName: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
  intention: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
})

export type ProductAspect = z.infer<typeof ProductAspectSchema>

export const ProductDestinationSchema = z.object({
  destinationName: z.string().meta({ description: 'The name of the destination.' }).exactOptional(),
  intention: z
    .string()
    .meta({
      description:
        'Whether the destination is required, excluded or should be validated. Acceptable values are: - "`default`" - "`excluded`" - "`optional`" - "`required`" ',
    })
    .exactOptional(),
})

export type ProductDestination = z.infer<typeof ProductDestinationSchema>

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
        'The numeric ID of a location that the shipping rate applies to as defined in the AdWords API.',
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
        'The numeric ID of a location that the tax rate applies to as defined in the AdWords API.',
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
    additionalProductTypes: z
      .array(z.string())
      .meta({
        description:
          'Additional categories of the item (formatted as in products data specification).',
      })
      .exactOptional(),
    adult: z
      .boolean()
      .meta({ description: 'Should be set to true if the item is targeted towards adults.' })
      .exactOptional(),
    adwordsGrouping: z
      .string()
      .meta({
        description:
          'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
      })
      .exactOptional(),
    adwordsLabels: z
      .array(z.string())
      .meta({ description: 'Similar to adwords_grouping, but only works on CPC.' })
      .exactOptional(),
    adwordsRedirect: z
      .string()
      .meta({
        description:
          'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
      })
      .exactOptional(),
    ageGroup: z
      .string()
      .meta({
        description:
          'Target age group of the item. Acceptable values are: - "`adult`" - "`infant`" - "`kids`" - "`newborn`" - "`toddler`" - "`youngAdult`" ',
      })
      .exactOptional(),
    aspects: z
      .array(ProductAspectSchema)
      .meta({ description: 'Deprecated. Do not use.' })
      .exactOptional(),
    availability: z
      .string()
      .meta({
        description:
          'Availability status of the item. Acceptable values are: - "`in stock`" - "`out of stock`" - "`preorder`" ',
      })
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
    condition: z
      .string()
      .meta({
        description:
          'Condition or state of the item. Acceptable values are: - "`new`" - "`refurbished`" - "`used`" ',
      })
      .exactOptional(),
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
          'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (e.g., `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
      })
      .exactOptional(),
    customGroups: z
      .array(CustomGroupSchema)
      .meta({ description: 'A list of custom (merchant-provided) custom attribute groups.' })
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
    destinations: z
      .array(ProductDestinationSchema)
      .meta({ description: 'Specifies the intended destinations for the product.' })
      .exactOptional(),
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
      .meta({
        description:
          'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
      })
      .exactOptional(),
    expirationDate: z
      .string()
      .meta({
        description:
          'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
      })
      .exactOptional(),
    gender: z
      .string()
      .meta({
        description:
          'Target gender of the item. Acceptable values are: - "`female`" - "`male`" - "`unisex`" ',
      })
      .exactOptional(),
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
          'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product is of the form channel:contentLanguage: targetCountry: offerId.',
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
    link: z
      .string()
      .meta({ description: "URL directly linking to your item's page on your website." })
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
      .meta({
        description:
          'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
      })
      .exactOptional(),
    maxHandlingTime: z
      .string()
      .meta({ description: 'Maximal product handling time (in business days).' })
      .exactOptional(),
    minEnergyEfficiencyClass: z
      .string()
      .meta({
        description:
          'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
      })
      .exactOptional(),
    minHandlingTime: z
      .string()
      .meta({ description: 'Minimal product handling time (in business days).' })
      .exactOptional(),
    mobileLink: z
      .string()
      .meta({ description: "URL for the mobile-optimized version of your item's landing page." })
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
    onlineOnly: z.boolean().meta({ description: 'Deprecated.' }).exactOptional(),
    pattern: z
      .string()
      .meta({ description: "The item's pattern (e.g. polka dots)." })
      .exactOptional(),
    price: PriceSchema.meta({ description: 'Price of the item.' }).exactOptional(),
    productType: z
      .string()
      .meta({
        description: 'Your category of the item (formatted as in products data specification).',
      })
      .exactOptional(),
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
          'Date range during which the item is on sale (see products data specification ).',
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
    sizeSystem: z
      .string()
      .meta({
        description:
          'System in which the size is specified. Recommended for apparel items. Acceptable values are: - "`AU`" - "`BR`" - "`CN`" - "`DE`" - "`EU`" - "`FR`" - "`IT`" - "`JP`" - "`MEX`" - "`UK`" - "`US`" ',
      })
      .exactOptional(),
    sizeType: z
      .string()
      .meta({
        description:
          'The cut of the item. Recommended for apparel items. Acceptable values are: - "`big and tall`" - "`maternity`" - "`oversize`" - "`petite`" - "`plus`" - "`regular`" ',
      })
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
          'The source of the offer, i.e., how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
      })
      .exactOptional(),
    targetCountry: z
      .string()
      .meta({ description: 'Required. The CLDR territory code for the item.' })
      .exactOptional(),
    taxes: z.array(ProductTaxSchema).meta({ description: 'Tax information.' }).exactOptional(),
    title: z.string().meta({ description: 'Title of the item.' }).exactOptional(),
    unitPricingBaseMeasure: ProductUnitPricingBaseMeasureSchema.meta({
      description: 'The preference of the denominator of the unit price.',
    }).exactOptional(),
    unitPricingMeasure: ProductUnitPricingMeasureSchema.meta({
      description: 'The measure and dimension of an item.',
    }).exactOptional(),
    validatedDestinations: z
      .array(z.string())
      .meta({
        description:
          'Deprecated. The read-only list of intended destinations which passed validation.',
      })
      .exactOptional(),
    warnings: z.array(ErrorSchema).meta({ description: 'Read-only warnings.' }).exactOptional(),
  })
  .meta({
    description:
      ' Required product attributes are primarily defined by the products data specification. See the Products Data Specification Help Center article for information. Product data. After inserting, updating, or deleting a product, it may take several minutes before changes take effect.',
  })

export type Product = z.infer<typeof ProductSchema>

export const ProductStatusDataQualityIssueSchema = z.object({
  destination: z.string().exactOptional(),
  detail: z.string().exactOptional(),
  fetchStatus: z.string().exactOptional(),
  id: z.string().exactOptional(),
  location: z.string().exactOptional(),
  severity: z.string().exactOptional(),
  timestamp: z.string().exactOptional(),
  valueOnLandingPage: z.string().exactOptional(),
  valueProvided: z.string().exactOptional(),
})

export type ProductStatusDataQualityIssue = z.infer<typeof ProductStatusDataQualityIssueSchema>

export const ProductStatusDestinationStatusSchema = z.object({
  approvalPending: z
    .boolean()
    .meta({ description: 'Whether the approval status might change due to further processing.' })
    .exactOptional(),
  approvalStatus: z
    .string()
    .meta({
      description:
        'The destination\'s approval status. Acceptable values are: - "`approved`" - "`disapproved`" ',
    })
    .exactOptional(),
  destination: z.string().meta({ description: 'The name of the destination' }).exactOptional(),
  intention: z
    .string()
    .meta({
      description:
        'Provided for backward compatibility only. Always set to "required". Acceptable values are: - "`default`" - "`excluded`" - "`optional`" - "`required`" ',
    })
    .exactOptional(),
})

export type ProductStatusDestinationStatus = z.infer<typeof ProductStatusDestinationStatusSchema>

export const ProductStatusItemLevelIssueSchema = z.object({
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
    dataQualityIssues: z
      .array(ProductStatusDataQualityIssueSchema)
      .meta({ description: 'DEPRECATED - never populated' })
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
    product: ProductSchema.meta({
      description: 'Product data after applying all the join inputs.',
    }).exactOptional(),
    productId: z
      .string()
      .meta({ description: 'The ID of the product for which status is reported.' })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the product.' }).exactOptional(),
  })
  .meta({
    description:
      'The status of a product, i.e., information about a product computed asynchronously.',
  })

export type ProductStatus = z.infer<typeof ProductStatusSchema>

export const ProductsCustomBatchRequestEntrySchema = z
  .object({
    batchId: z
      .uint32()
      .meta({ description: 'An entry ID, unique within the batch request.' })
      .exactOptional(),
    merchantId: z.string().meta({ description: 'The ID of the managing account.' }).exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'The method of the batch entry. Acceptable values are: - "`delete`" - "`get`" - "`insert`" ',
      })
      .exactOptional(),
    product: ProductSchema.meta({
      description: 'The product to insert. Only required if the method is `insert`.',
    }).exactOptional(),
    productId: z
      .string()
      .meta({
        description:
          'The ID of the product to get or delete. Only defined if the method is `get` or `delete`.',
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
      description: 'A list of errors defined if and only if the request failed.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#productsCustomBatchResponse".',
    })
    .exactOptional(),
})

export type ProductsCustomBatchResponse = z.infer<typeof ProductsCustomBatchResponseSchema>

export const ProductsListResponseSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string "content#productsListResponse".',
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
    includeAttributes: z.boolean().exactOptional(),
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
      description: 'A list of errors, if the request failed.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#productstatusesCustomBatchResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#productstatusesListResponse".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of products statuses.' })
    .exactOptional(),
  resources: z.array(ProductStatusSchema).exactOptional(),
})

export type ProductstatusesListResponse = z.infer<typeof ProductstatusesListResponseSchema>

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
          'A percentage of the price represented as a number in decimal notation (e.g., `"5.4"`). Can only be set if all other fields are not set.',
      })
      .exactOptional(),
    subtableName: z
      .string()
      .meta({
        description:
          'The name of a subtable. Can only be set in table cells (i.e., not for single values), and only if all other fields are not set.',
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
      'The value of the rate group (e.g. flat rate $10). Can only be set if `mainTable` and `subtables` are not set.',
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
      'The carrier-service pair delivering items to collection points. The list of supported pickup services can be retrieved via the `getSupportedPickupServices` method. Required if and only if the service delivery type is `pickup`.',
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
      description: 'A list of errors defined if, and only if, the request failed.',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsCustomBatchResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsGetSupportedCarriersResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsGetSupportedHolidaysResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsGetSupportedPickupServicesResponse".',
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
        'Identifies what kind of resource this is. Value: the fixed string "content#shippingsettingsListResponse".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'The token for the retrieval of the next page of shipping settings.' })
    .exactOptional(),
  resources: z.array(ShippingSettingsSchema).exactOptional(),
})

export type ShippingsettingsListResponse = z.infer<typeof ShippingsettingsListResponseSchema>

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
    dryRun: z.stringbool().exactOptional(),
  }),
  json: AccountsCustomBatchRequestSchema,
  response: AccountsCustomBatchResponseSchema,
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
    dryRun: z.stringbool().exactOptional(),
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
    dryRun: z.stringbool().exactOptional(),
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
    dryRun: z.stringbool().exactOptional(),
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

export const postOrdersBatchHandler = defineHandler({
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
  json: OrdersCustomBatchRequestSchema,
  response: OrdersCustomBatchResponseSchema,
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
    dryRun: z.stringbool().exactOptional(),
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
    dryRun: z.stringbool().exactOptional(),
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
    includeAttributes: z.stringbool().exactOptional(),
  }),
  json: ProductstatusesCustomBatchRequestSchema,
  response: ProductstatusesCustomBatchResponseSchema,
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
    dryRun: z.stringbool().exactOptional(),
  }),
  json: ShippingsettingsCustomBatchRequestSchema,
  response: ShippingsettingsCustomBatchResponseSchema,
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
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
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
    dryRun: z.stringbool().exactOptional(),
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
    dryRun: z.stringbool().exactOptional(),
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
    dryRun: z.stringbool().exactOptional(),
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
    dryRun: z.stringbool().exactOptional(),
  }),
  json: AccountTaxSchema,
  response: AccountTaxSchema,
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
    dryRun: z.stringbool().exactOptional(),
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
    dryRun: z.stringbool().exactOptional(),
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
    dryRun: z.stringbool().exactOptional(),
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
    dryRun: z.stringbool().exactOptional(),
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
    language: z.string().exactOptional(),
  }),
  response: DatafeedStatusSchema,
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
    dryRun: z.stringbool().exactOptional(),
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
    createdEndDate: z.string().exactOptional(),
    createdStartDate: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    orderBy: z.enum(['RETURN_CREATION_TIME_DESC', 'RETURN_CREATION_TIME_ASC']).exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: OrderreturnsListResponseSchema,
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

export const postMerchantIdOrdersOrderIdRefundHandler = defineHandler({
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
  json: OrdersRefundRequestSchema,
  response: OrdersRefundResponseSchema,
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

export const postMerchantIdOrdersOrderIdReturnLineItemHandler = defineHandler({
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
  json: OrdersReturnLineItemRequestSchema,
  response: OrdersReturnLineItemResponseSchema,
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
    dryRun: z.stringbool().exactOptional(),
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
    dryRun: z.stringbool().exactOptional(),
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
    dryRun: z.stringbool().exactOptional(),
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
    dryRun: z.stringbool().exactOptional(),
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
    includeInvalidInsertedItems: z.stringbool().exactOptional(),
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
    dryRun: z.stringbool().exactOptional(),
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
    dryRun: z.stringbool().exactOptional(),
  }),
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
    includeAttributes: z.stringbool().exactOptional(),
    includeInvalidInsertedItems: z.stringbool().exactOptional(),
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
    includeAttributes: z.stringbool().exactOptional(),
  }),
  response: ProductStatusSchema,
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
    dryRun: z.stringbool().exactOptional(),
  }),
  json: ShippingSettingsSchema,
  response: ShippingSettingsSchema,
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
    templateName: z.enum(['TEMPLATE1', 'TEMPLATE2', 'TEMPLATE1A', 'TEMPLATE1B', 'TEMPLATE3']),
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
