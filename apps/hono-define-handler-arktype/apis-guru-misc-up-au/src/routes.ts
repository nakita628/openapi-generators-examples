import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccountTypeEnumSchema = type("'SAVER' | 'TRANSACTIONAL'").describe(
  'Specifies the type of bank account. Currently returned values are `SAVER`\nand `TRANSACTIONAL`.\n',
)

export type AccountTypeEnum = typeof AccountTypeEnumSchema.infer

export const MoneyObjectSchema = type({
  currencyCode: type('string').describe('The ISO 4217 currency code.\n'),
  value: type('string').describe(
    'The amount of money, formatted as a string in the relevant currency.\nFor example, for an Australian dollar value of $10.56, this field will\nbe `"10.56"`. The currency symbol is not included in the string.\n',
  ),
  valueInBaseUnits: type('number.integer').describe(
    'The amount of money in the smallest denomination for the currency, as a\n64-bit integer.  For example, for an Australian dollar value of $10.56,\nthis field will be `1056`.\n',
  ),
}).describe('Provides information about a value of money.\n')

export type MoneyObject = typeof MoneyObjectSchema.infer

export const OwnershipTypeEnumSchema = type("'INDIVIDUAL' | 'JOINT'").describe(
  'Specifies the structure under which a bank account is owned. Currently\nreturned values are `INDIVIDUAL` and `JOINT`.\n',
)

export type OwnershipTypeEnum = typeof OwnershipTypeEnumSchema.infer

export const AccountResourceSchema = type({
  attributes: type({
    accountType: AccountTypeEnumSchema.describe('The bank account type of this account.\n'),
    balance: MoneyObjectSchema.describe(
      'The available balance of the account, taking into account any amounts\nthat are currently on hold.\n',
    ),
    createdAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date-time at which this account was first opened.\n'),
    displayName: type('string').describe(
      'The name associated with the account in the Up application.\n',
    ),
    ownershipType: OwnershipTypeEnumSchema.describe('The ownership structure for this account.\n'),
  }),
  id: type('string').describe('The unique identifier for this account.\n'),
  'links?': type({
    self: type('string').describe('The canonical link to this resource within the API.\n'),
  }),
  relationships: type({
    transactions: type({
      'links?': type({
        related: type('string').describe(
          'The link to retrieve the related resource(s) in this relationship.\n',
        ),
      }),
    }),
  }),
  type: type('string').describe('The type of this resource: `accounts`'),
}).describe('Provides information about an Up bank account.\n')

export type AccountResource = typeof AccountResourceSchema.infer

export const CashbackObjectSchema = type({
  amount: MoneyObjectSchema.describe(
    'The total amount of cashback paid, represented as a positive value.\n',
  ),
  description: type('string').describe('A brief description of why this cashback was paid.\n'),
}).describe('Provides information about an instant reimbursement in the form of\ncashback.\n')

export type CashbackObject = typeof CashbackObjectSchema.infer

export const CategoryInputResourceIdentifierSchema = type({
  id: type('string').describe(
    'The unique identifier of the category, as returned by the `/categories`\nendpoint.\n',
  ),
  type: type('string').describe('The type of this resource: `categories`'),
}).describe('Uniquely identifies a category in the API.\n')

export type CategoryInputResourceIdentifier = typeof CategoryInputResourceIdentifierSchema.infer

export const CategoryResourceSchema = type({
  attributes: type({
    name: type('string').describe('The name of this category as seen in the Up application.\n'),
  }),
  id: type('string').describe(
    'The unique identifier for this category. This is a human-readable but\nURL-safe value.\n',
  ),
  'links?': type({
    self: type('string').describe('The canonical link to this resource within the API.\n'),
  }),
  relationships: type({
    children: type({
      data: type(
        type({
          id: type('string').describe('The unique identifier of the resource within its type.\n'),
          type: type('string').describe('The type of this resource: `categories`'),
        }),
      ).array(),
      'links?': type({
        related: type('string').describe(
          'The link to retrieve the related resource(s) in this relationship.\n',
        ),
      }),
    }),
    parent: type({
      data: type(
        type({
          id: type('string').describe('The unique identifier of the resource within its type.\n'),
          type: type('string').describe('The type of this resource: `categories`'),
        }),
      ).or('null'),
      'links?': type({
        related: type('string').describe(
          'The link to retrieve the related resource(s) in this relationship.\n',
        ),
      }),
    }),
  }),
  type: type('string').describe('The type of this resource: `categories`'),
}).describe('Provides information about a category and its ancestry.\n')

export type CategoryResource = typeof CategoryResourceSchema.infer

export const WebhookInputResourceSchema = type({
  attributes: type({
    'description?': type('string | null').describe(
      'An optional description for this webhook, up to 64 characters in\nlength.\n',
    ),
    url: type('string.url').describe(
      'The URL that this webhook should post events to. This must be a valid\nHTTP or HTTPS URL that does not exceed 300 characters in length.\n',
    ),
  }),
}).describe('Represents a webhook specified as request input.\n')

export type WebhookInputResource = typeof WebhookInputResourceSchema.infer

export const CreateWebhookRequestSchema = type({
  data: WebhookInputResourceSchema.describe('The webhook resource to create.\n'),
}).describe('Request to create a new webhook. This currently only requires a `url`\nattribute.\n')

export type CreateWebhookRequest = typeof CreateWebhookRequestSchema.infer

export const WebhookResourceSchema = type({
  attributes: type({
    createdAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date-time at which this webhook was created.\n'),
    description: type('string | null').describe(
      'An optional description that was provided at the time the webhook was\ncreated.\n',
    ),
    'secretKey?': type('string').describe(
      'A shared secret key used to sign all webhook events sent to the\nconfigured webhook URL. This field is returned only once, upon the\ninitial creation of the webhook. If lost, create a new webhook and\ndelete this webhook.\n\nThe webhook URL receives a request with a\n`X-Up-Authenticity-Signature` header, which is the SHA-256 HMAC of\nthe entire raw request body signed using this `secretKey`. It is\nadvised to compute and check this signature to verify the\nauthenticity of requests sent to the webhook URL. See\n[Handling webhook events](#callback_post_webhookURL) for full\ndetails.\n',
    ),
    url: type('string').describe('The URL that this webhook is configured to `POST` events to.\n'),
  }),
  id: type('string').describe('The unique identifier for this webhook.\n'),
  'links?': type({
    self: type('string').describe('The canonical link to this resource within the API.\n'),
  }),
  relationships: type({
    logs: type({
      'links?': type({
        related: type('string').describe(
          'The link to retrieve the related resource(s) in this relationship.\n',
        ),
      }),
    }),
  }),
  type: type('string').describe('The type of this resource: `webhooks`'),
}).describe('Provides information about a webhook.\n')

export type WebhookResource = typeof WebhookResourceSchema.infer

export const CreateWebhookResponseSchema = type({
  data: WebhookResourceSchema.describe('The webhook that was created.\n'),
}).describe('Successful response after creating a webhook.\n')

export type CreateWebhookResponse = typeof CreateWebhookResponseSchema.infer

export const ErrorObjectSchema = type({
  detail: type('string').describe(
    'A detailed description of this error. This should be considered unique\nto individual occurrences of an error and subject to change. It is\nuseful for debugging purposes.\n',
  ),
  'source?': type({
    'parameter?': type('string').describe(
      'If this error relates to a query parameter, the name of the\nparameter.\n',
    ),
    'pointer?': type('string').describe(
      'If this error relates to an attribute in the request body, a\nrfc-6901 JSON pointer to the attribute.\n',
    ),
  }).describe(
    'If applicable, location in the request that this error relates to. This\nmay be a parameter in the query string, or a an attribute in the\nrequest body.\n',
  ),
  status: type('string').describe(
    'The HTTP status code associated with this error. This can also be\nobtained from the response headers. The status indicates the broad type\nof error according to HTTP semantics.\n',
  ),
  title: type('string').describe(
    'A short description of this error. This should be stable across\nmultiple occurrences of this type of error and typically expands on the\nreason for the status code.\n',
  ),
}).describe('Provides information about an error processing a request.\n')

export type ErrorObject = typeof ErrorObjectSchema.infer

export const ErrorResponseSchema = type({
  errors: type(ErrorObjectSchema)
    .array()
    .describe('The list of errors returned in this response.\n'),
}).describe('Generic error response that returns one or more errors.\n')

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const GetAccountResponseSchema = type({
  data: AccountResourceSchema.describe('The account returned in this response.\n'),
}).describe('Successful response to get a single account.\n')

export type GetAccountResponse = typeof GetAccountResponseSchema.infer

export const GetCategoryResponseSchema = type({
  data: CategoryResourceSchema.describe('The category returned in this response.\n'),
}).describe('Successful response to get a single category and its ancestry.\n')

export type GetCategoryResponse = typeof GetCategoryResponseSchema.infer

export const HoldInfoObjectSchema = type({
  amount: MoneyObjectSchema.describe(
    'The amount of this transaction while in the `HELD` status, in\nAustralian dollars.\n',
  ),
  foreignAmount: type(MoneyObjectSchema)
    .or('null')
    .describe(
      'The foreign currency amount of this transaction while in the `HELD`\nstatus. This field will be `null` for domestic transactions. The amount\nwas converted to the AUD amount reflected in the `amount` field.\n',
    ),
}).describe(
  'Provides information about the amount at which a transaction was in the\n`HELD` status.\n',
)

export type HoldInfoObject = typeof HoldInfoObjectSchema.infer

export const RoundUpObjectSchema = type({
  amount: MoneyObjectSchema.describe(
    'The total amount of this Round Up, including any boosts, represented as\na negative value.\n',
  ),
  boostPortion: type(MoneyObjectSchema)
    .or('null')
    .describe(
      'The portion of the Round Up `amount` owing to boosted Round Ups,\nrepresented as a negative value. If no boost was added to the Round Up\nthis field will be `null`.\n',
    ),
}).describe(
  'Provides information about how a Round Up was applied, such as whether or\nnot a boost was included in the Round Up.\n',
)

export type RoundUpObject = typeof RoundUpObjectSchema.infer

export const TransactionStatusEnumSchema = type("'HELD' | 'SETTLED'").describe(
  'Specifies which stage of processing a transaction is currently at.\nCurrently returned values are `HELD` and `SETTLED`. When a transaction is\nheld, its account’s `availableBalance` is affected. When a transaction is\nsettled, its account’s `currentBalance` is affected.\n',
)

export type TransactionStatusEnum = typeof TransactionStatusEnumSchema.infer

export const TransactionResourceSchema = type({
  attributes: type({
    amount: MoneyObjectSchema.describe(
      'The amount of this transaction in Australian dollars. For\ntransactions that were once `HELD` but are now `SETTLED`, refer to\nthe `holdInfo` field for the original `amount` the transaction was\n`HELD` at.\n',
    ),
    cashback: type(CashbackObjectSchema)
      .or('null')
      .describe(
        'If all or part of this transaction was instantly reimbursed in the\nform of cashback, details of the reimbursement.\n',
      ),
    createdAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date-time at which this transaction was first encountered.\n'),
    description: type('string').describe(
      'A short description for this transaction. Usually the merchant name\nfor purchases.\n',
    ),
    foreignAmount: type(MoneyObjectSchema)
      .or('null')
      .describe(
        'The foreign currency amount of this transaction. This field will be\n`null` for domestic transactions. The amount was converted to the AUD\namount reflected in the `amount` of this transaction. Refer to the\n`holdInfo` field for the original `foreignAmount` the transaction was\n`HELD` at.\n',
      ),
    holdInfo: type(HoldInfoObjectSchema)
      .or('null')
      .describe(
        'If this transaction is currently in the `HELD` status, or was ever in\nthe `HELD` status, the `amount` and `foreignAmount` of the\ntransaction while `HELD`.\n',
      ),
    isCategorizable: type('boolean').describe(
      'Boolean flag set to true on transactions that support the use of\ncategories.\n',
    ),
    message: type('string | null').describe(
      'Attached message for this transaction, such as a payment message, or a\ntransfer note.\n',
    ),
    rawText: type('string | null').describe(
      'The original, unprocessed text of the transaction. This is often not\na perfect indicator of the actual merchant, but it is useful for\nreconciliation purposes in some cases.\n',
    ),
    roundUp: type(RoundUpObjectSchema)
      .or('null')
      .describe(
        'Details of how this transaction was rounded-up. If no Round Up was\napplied this field will be `null`.\n',
      ),
    settledAt: type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        'The date-time at which this transaction settled. This field will be\n`null` for transactions that are currently in the `HELD` status.\n',
      ),
    status: TransactionStatusEnumSchema.describe(
      'The current processing status of this transaction, according to\nwhether or not this transaction has settled or is still held.\n',
    ),
  }),
  id: type('string').describe('The unique identifier for this transaction.\n'),
  'links?': type({
    self: type('string').describe('The canonical link to this resource within the API.\n'),
  }),
  relationships: type({
    account: type({
      data: type({
        id: type('string').describe('The unique identifier of the resource within its type.\n'),
        type: type('string').describe('The type of this resource: `accounts`'),
      }),
      'links?': type({
        related: type('string').describe(
          'The link to retrieve the related resource(s) in this relationship.\n',
        ),
      }),
    }),
    category: type({
      data: type(
        type({
          id: type('string').describe('The unique identifier of the resource within its type.\n'),
          type: type('string').describe('The type of this resource: `categories`'),
        }),
      ).or('null'),
      'links?': type({
        'related?': type('string').describe(
          'The link to retrieve the related resource(s) in this relationship.\n',
        ),
        self: type('string').describe(
          'The link to retrieve or modify linkage between this resources and the\nrelated resource(s) in this relationship.\n',
        ),
      }),
    }),
    parentCategory: type({
      data: type(
        type({
          id: type('string').describe('The unique identifier of the resource within its type.\n'),
          type: type('string').describe('The type of this resource: `categories`'),
        }),
      ).or('null'),
      'links?': type({
        related: type('string').describe(
          'The link to retrieve the related resource(s) in this relationship.\n',
        ),
      }),
    }),
    tags: type({
      data: type(
        type({
          id: type('string').describe(
            'The label of the tag, which also acts as the tag’s unique identifier.\n',
          ),
          type: type('string').describe('The type of this resource: `tags`'),
        }),
      ).array(),
      'links?': type({
        self: type('string').describe(
          'The link to retrieve or modify linkage between this resources and the\nrelated resource(s) in this relationship.\n',
        ),
      }),
    }),
    transferAccount: type({
      data: type(
        type({
          id: type('string').describe('The unique identifier of the resource within its type.\n'),
          type: type('string').describe('The type of this resource: `accounts`'),
        }),
      ).or('null'),
      'links?': type({
        related: type('string').describe(
          'The link to retrieve the related resource(s) in this relationship.\n',
        ),
      }),
    }).describe(
      'If this transaction is a transfer between accounts, this relationship\nwill contain the account the transaction went to/came from. The\n`amount` field can be used to determine the direction of the transfer.\n',
    ),
  }),
  type: type('string').describe('The type of this resource: `transactions`'),
})

export type TransactionResource = typeof TransactionResourceSchema.infer

export const GetTransactionResponseSchema = type({
  data: TransactionResourceSchema.describe('The transaction returned in this response.\n'),
}).describe('Successful response to get a single transaction.\n')

export type GetTransactionResponse = typeof GetTransactionResponseSchema.infer

export const GetWebhookResponseSchema = type({
  data: WebhookResourceSchema.describe('The webhook returned in this response.\n'),
}).describe('Successful response to get a single webhook.\n')

export type GetWebhookResponse = typeof GetWebhookResponseSchema.infer

export const ListAccountsResponseSchema = type({
  data: type(AccountResourceSchema)
    .array()
    .describe('The list of accounts returned in this response.\n'),
  links: type({
    next: type('string | null').describe(
      'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
    ),
    prev: type('string | null').describe(
      'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
    ),
  }),
}).describe(
  'Successful response to get all accounts. This returns a paginated list of\naccounts, which can be scrolled by following the `prev` and `next` links\nif present.\n',
)

export type ListAccountsResponse = typeof ListAccountsResponseSchema.infer

export const ListCategoriesResponseSchema = type({
  data: type(CategoryResourceSchema)
    .array()
    .describe('The list of categories returned in this response.\n'),
}).describe(
  'Successful response to get all categories and their ancestry. The\nreturned list is not paginated.\n',
)

export type ListCategoriesResponse = typeof ListCategoriesResponseSchema.infer

export const TagResourceSchema = type({
  id: type('string').describe(
    'The label of the tag, which also acts as the tag’s unique identifier.\n',
  ),
  relationships: type({
    transactions: type({
      'links?': type({
        related: type('string').describe(
          'The link to retrieve the related resource(s) in this relationship.\n',
        ),
      }),
    }),
  }),
  type: type('string').describe('The type of this resource: `tags`'),
}).describe('Provides information about a tag.\n')

export type TagResource = typeof TagResourceSchema.infer

export const ListTagsResponseSchema = type({
  data: type(TagResourceSchema).array().describe('The list of tags returned in this response.\n'),
  links: type({
    next: type('string | null').describe(
      'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
    ),
    prev: type('string | null').describe(
      'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
    ),
  }),
}).describe(
  'Successful response to get all tags. This returns a paginated list of\ntags, which can be scrolled by following the `prev` and `next` links if\npresent.\n',
)

export type ListTagsResponse = typeof ListTagsResponseSchema.infer

export const ListTransactionsResponseSchema = type({
  data: type(TransactionResourceSchema)
    .array()
    .describe('The list of transactions returned in this response.\n'),
  links: type({
    next: type('string | null').describe(
      'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
    ),
    prev: type('string | null').describe(
      'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
    ),
  }),
}).describe(
  'Successful response to get all transactions. This returns a paginated\nlist of transactions, which can be scrolled by following the `prev` and\n`next` links if present.\n',
)

export type ListTransactionsResponse = typeof ListTransactionsResponseSchema.infer

export const WebhookDeliveryStatusEnumSchema = type(
  "'DELIVERED' | 'UNDELIVERABLE' | 'BAD_RESPONSE_CODE'",
).describe(
  'Specifies the nature of the success or failure of a webhook delivery\nattempt to the subscribed webhook URL. The currently returned values are\ndescribed below:\n\n- **`DELIVERED`**: The event was delivered to the webhook URL\n  successfully and a `200` response was received.\n- **`UNDELIVERABLE`**: The webhook URL was not reachable, or timed out.\n- **`BAD_RESPONSE_CODE`**: The event was delivered to the webhook URL\n  but a non-`200` response was received.\n',
)

export type WebhookDeliveryStatusEnum = typeof WebhookDeliveryStatusEnumSchema.infer

export const WebhookDeliveryLogResourceSchema = type({
  attributes: type({
    createdAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date-time at which this log entry was created.\n'),
    deliveryStatus: WebhookDeliveryStatusEnumSchema.describe(
      'The success or failure status of this delivery attempt.\n',
    ),
    request: type({
      body: type('string').describe('The payload that was sent in the request body.\n'),
    }).describe('Information about the request that was sent to the webhook URL.\n'),
    response: type(
      type({
        body: type('string').describe('The payload that was received in the response body.\n'),
        statusCode: type('number.integer').describe(
          'The HTTP status code received in the response.\n',
        ),
      }),
    )
      .or('null')
      .describe('Information about the response that was received from the webhook URL.\n'),
  }),
  id: type('string').describe('The unique identifier for this log entry.\n'),
  relationships: type({
    webhookEvent: type({
      data: type({
        id: type('string').describe('The unique identifier of the resource within its type.\n'),
        type: type('string').describe('The type of this resource: `webhook-events`'),
      }),
    }),
  }),
  type: type('string').describe('The type of this resource: `webhook-delivery-logs`'),
}).describe(
  'Provides historical webhook event delivery information for analysis and\ndebugging purposes.\n',
)

export type WebhookDeliveryLogResource = typeof WebhookDeliveryLogResourceSchema.infer

export const ListWebhookDeliveryLogsResponseSchema = type({
  data: type(WebhookDeliveryLogResourceSchema)
    .array()
    .describe('The list of delivery logs returned in this response.\n'),
  links: type({
    next: type('string | null').describe(
      'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
    ),
    prev: type('string | null').describe(
      'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
    ),
  }),
}).describe(
  'Successful response to get all delivery logs for a webhook. This returns\na paginated list of delivery logs, which can be scrolled by following the\n`next` and `prev` links if present.\n',
)

export type ListWebhookDeliveryLogsResponse = typeof ListWebhookDeliveryLogsResponseSchema.infer

export const ListWebhooksResponseSchema = type({
  data: type(WebhookResourceSchema)
    .array()
    .describe('The list of webhooks returned in this response.\n'),
  links: type({
    next: type('string | null').describe(
      'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
    ),
    prev: type('string | null').describe(
      'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
    ),
  }),
}).describe(
  'Successful response to get all webhooks. This returns a paginated list of\nwebhooks, which can be scrolled by following the `prev` and `next` links\nif present.\n',
)

export type ListWebhooksResponse = typeof ListWebhooksResponseSchema.infer

export const PingResponseSchema = type({
  meta: type({
    id: type('string').describe('The unique identifier of the authenticated customer.\n'),
    statusEmoji: type('string').describe('A cute emoji that represents the response status.\n'),
  }),
}).describe('Basic ping response to verify authentication.\n')

export type PingResponse = typeof PingResponseSchema.infer

export const TagInputResourceIdentifierSchema = type({
  id: type('string').describe(
    'The label of the tag, which also acts as the tag’s unique identifier.\n',
  ),
  type: type('string').describe('The type of this resource: `tags`'),
}).describe('Uniquely identifies a single tag in the API.\n')

export type TagInputResourceIdentifier = typeof TagInputResourceIdentifierSchema.infer

export const UpdateTransactionCategoryRequestSchema = type({
  data: type(CategoryInputResourceIdentifierSchema)
    .or('null')
    .describe(
      'The category to set on the transaction. Set this entire key to `null`\nde-categorize a transaction.\n',
    ),
}).describe('Request to update the category associated with a transaction.\n')

export type UpdateTransactionCategoryRequest = typeof UpdateTransactionCategoryRequestSchema.infer

export const UpdateTransactionTagsRequestSchema = type({
  data: type(TagInputResourceIdentifierSchema)
    .array()
    .describe('The tags to add to or remove from the transaction.\n'),
}).describe('Request to add or remove tags associated with a transaction.\n')

export type UpdateTransactionTagsRequest = typeof UpdateTransactionTagsRequestSchema.infer

export const WebhookEventTypeEnumSchema = type(
  "'TRANSACTION_CREATED' | 'TRANSACTION_SETTLED' | 'TRANSACTION_DELETED' | 'PING'",
).describe(
  'Specifies the type of a webhook event. This can be used to determine what\naction to take in response to the event, such as which relationships to\nexpect.\n',
)

export type WebhookEventTypeEnum = typeof WebhookEventTypeEnumSchema.infer

export const WebhookEventResourceSchema = type({
  attributes: type({
    createdAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date-time at which this event was generated.\n'),
    eventType: WebhookEventTypeEnumSchema.describe(
      'The type of this event. This can be used to determine what action to\ntake in response to the event.\n',
    ),
  }),
  id: type('string').describe(
    'The unique identifier for this event. This will remain constant across\ndelivery retries.\n',
  ),
  relationships: type({
    'transaction?': type({
      data: type({
        id: type('string').describe('The unique identifier of the resource within its type.\n'),
        type: type('string').describe('The type of this resource: `transactions`'),
      }),
      'links?': type({
        related: type('string').describe(
          'The link to retrieve the related resource(s) in this relationship.\n',
        ),
      }),
    }),
    webhook: type({
      data: type({
        id: type('string').describe('The unique identifier of the resource within its type.\n'),
        type: type('string').describe('The type of this resource: `webhooks`'),
      }),
      'links?': type({
        related: type('string').describe(
          'The link to retrieve the related resource(s) in this relationship.\n',
        ),
      }),
    }),
  }),
  type: type('string').describe('The type of this resource: `webhook-events`'),
}).describe(
  'Provides the event data used in asynchronous webhook event callbacks to\nsubscribed endpoints. Webhooks events have defined `eventType`s and may\noptionally relate to other resources within the Up API.\n',
)

export type WebhookEventResource = typeof WebhookEventResourceSchema.infer

export const WebhookEventCallbackSchema = type({
  data: WebhookEventResourceSchema.describe(
    'The webhook event data sent to the subscribed webhook.\n',
  ),
}).describe('Asynchronous callback request used for webhook event delivery.\n')

export type WebhookEventCallback = typeof WebhookEventCallbackSchema.infer

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'page[size]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter[accountType]?': AccountTypeEnumSchema,
      'filter[ownershipType]?': OwnershipTypeEnumSchema,
    })['~standard'],
  },
  response: { '~standard': ListAccountsResponseSchema['~standard'] },
})

export const getAccountsAccountIdTransactionsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page[size]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter[status]?': TransactionStatusEnumSchema,
      'filter[since]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'filter[until]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'filter[category]?': 'string',
      'filter[tag]?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTransactionsResponseSchema['~standard'] },
})

export const getAccountsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GetAccountResponseSchema['~standard'] },
})

export const getCategoriesHandler = defineHandler({
  query: { '~standard': type({ 'filter[parent]?': 'string' })['~standard'] },
  response: { '~standard': ListCategoriesResponseSchema['~standard'] },
})

export const getCategoriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GetCategoryResponseSchema['~standard'] },
})

export const getTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'page[size]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ListTagsResponseSchema['~standard'] },
})

export const getTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'page[size]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter[status]?': TransactionStatusEnumSchema,
      'filter[since]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'filter[until]?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'filter[category]?': 'string',
      'filter[tag]?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTransactionsResponseSchema['~standard'] },
})

export const getTransactionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GetTransactionResponseSchema['~standard'] },
})

export const patchTransactionsTransactionIdRelationshipsCategoryHandler = defineHandler({
  param: { '~standard': type({ transactionId: 'string' })['~standard'] },
  json: { '~standard': UpdateTransactionCategoryRequestSchema['~standard'] },
})

export const postTransactionsTransactionIdRelationshipsTagsHandler = defineHandler({
  param: { '~standard': type({ transactionId: 'string' })['~standard'] },
  json: { '~standard': UpdateTransactionTagsRequestSchema['~standard'] },
})

export const deleteTransactionsTransactionIdRelationshipsTagsHandler = defineHandler({
  param: { '~standard': type({ transactionId: 'string' })['~standard'] },
  json: { '~standard': UpdateTransactionTagsRequestSchema['~standard'] },
})

export const getUtilPingHandler = defineHandler({
  response: { '~standard': PingResponseSchema['~standard'] },
})

export const getWebhooksHandler = defineHandler({
  query: {
    '~standard': type({
      'page[size]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ListWebhooksResponseSchema['~standard'] },
})

export const postWebhooksHandler = defineHandler({
  json: { '~standard': CreateWebhookRequestSchema['~standard'] },
  response: { '~standard': CreateWebhookResponseSchema['~standard'] },
})

export const getWebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GetWebhookResponseSchema['~standard'] },
})

export const deleteWebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getWebhooksWebhookIdLogsHandler = defineHandler({
  param: { '~standard': type({ webhookId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page[size]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ListWebhookDeliveryLogsResponseSchema['~standard'] },
})

export const postWebhooksWebhookIdPingHandler = defineHandler({
  param: { '~standard': type({ webhookId: 'string' })['~standard'] },
  response: { '~standard': WebhookEventCallbackSchema['~standard'] },
})
