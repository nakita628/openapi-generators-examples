import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccountTypeEnumSchema = v.pipe(
  v.picklist(['SAVER', 'TRANSACTIONAL']),
  v.description(
    'Specifies the type of bank account. Currently returned values are `SAVER`\nand `TRANSACTIONAL`.\n',
  ),
)

export type AccountTypeEnum = v.InferOutput<typeof AccountTypeEnumSchema>

export const MoneyObjectSchema = v.pipe(
  v.object({
    currencyCode: v.pipe(v.string(), v.description('The ISO 4217 currency code.\n')),
    value: v.pipe(
      v.string(),
      v.description(
        'The amount of money, formatted as a string in the relevant currency.\nFor example, for an Australian dollar value of $10.56, this field will\nbe `"10.56"`. The currency symbol is not included in the string.\n',
      ),
    ),
    valueInBaseUnits: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The amount of money in the smallest denomination for the currency, as a\n64-bit integer.  For example, for an Australian dollar value of $10.56,\nthis field will be `1056`.\n',
      ),
    ),
  }),
  v.description('Provides information about a value of money.\n'),
)

export type MoneyObject = v.InferOutput<typeof MoneyObjectSchema>

export const OwnershipTypeEnumSchema = v.pipe(
  v.picklist(['INDIVIDUAL', 'JOINT']),
  v.description(
    'Specifies the structure under which a bank account is owned. Currently\nreturned values are `INDIVIDUAL` and `JOINT`.\n',
  ),
)

export type OwnershipTypeEnum = v.InferOutput<typeof OwnershipTypeEnumSchema>

export const AccountResourceSchema = v.pipe(
  v.object({
    attributes: v.object({
      accountType: v.pipe(
        AccountTypeEnumSchema,
        v.description('The bank account type of this account.\n'),
      ),
      balance: v.pipe(
        MoneyObjectSchema,
        v.description(
          'The available balance of the account, taking into account any amounts\nthat are currently on hold.\n',
        ),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date-time at which this account was first opened.\n'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('The name associated with the account in the Up application.\n'),
      ),
      ownershipType: v.pipe(
        OwnershipTypeEnumSchema,
        v.description('The ownership structure for this account.\n'),
      ),
    }),
    id: v.pipe(v.string(), v.description('The unique identifier for this account.\n')),
    links: v.optional(
      v.object({
        self: v.pipe(
          v.string(),
          v.description('The canonical link to this resource within the API.\n'),
        ),
      }),
    ),
    relationships: v.object({
      transactions: v.partial(
        v.object({
          links: v.object({
            related: v.pipe(
              v.string(),
              v.description('The link to retrieve the related resource(s) in this relationship.\n'),
            ),
          }),
        }),
      ),
    }),
    type: v.pipe(v.string(), v.description('The type of this resource: `accounts`')),
  }),
  v.description('Provides information about an Up bank account.\n'),
)

export type AccountResource = v.InferOutput<typeof AccountResourceSchema>

export const CashbackObjectSchema = v.pipe(
  v.object({
    amount: v.pipe(
      MoneyObjectSchema,
      v.description('The total amount of cashback paid, represented as a positive value.\n'),
    ),
    description: v.pipe(
      v.string(),
      v.description('A brief description of why this cashback was paid.\n'),
    ),
  }),
  v.description('Provides information about an instant reimbursement in the form of\ncashback.\n'),
)

export type CashbackObject = v.InferOutput<typeof CashbackObjectSchema>

export const CategoryInputResourceIdentifierSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the category, as returned by the `/categories`\nendpoint.\n',
      ),
    ),
    type: v.pipe(v.string(), v.description('The type of this resource: `categories`')),
  }),
  v.description('Uniquely identifies a category in the API.\n'),
)

export type CategoryInputResourceIdentifier = v.InferOutput<
  typeof CategoryInputResourceIdentifierSchema
>

export const CategoryResourceSchema = v.pipe(
  v.object({
    attributes: v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of this category as seen in the Up application.\n'),
      ),
    }),
    id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for this category. This is a human-readable but\nURL-safe value.\n',
      ),
    ),
    links: v.optional(
      v.object({
        self: v.pipe(
          v.string(),
          v.description('The canonical link to this resource within the API.\n'),
        ),
      }),
    ),
    relationships: v.object({
      children: v.object({
        data: v.array(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The unique identifier of the resource within its type.\n'),
            ),
            type: v.pipe(v.string(), v.description('The type of this resource: `categories`')),
          }),
        ),
        links: v.optional(
          v.object({
            related: v.pipe(
              v.string(),
              v.description('The link to retrieve the related resource(s) in this relationship.\n'),
            ),
          }),
        ),
      }),
      parent: v.object({
        data: v.nullable(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The unique identifier of the resource within its type.\n'),
            ),
            type: v.pipe(v.string(), v.description('The type of this resource: `categories`')),
          }),
        ),
        links: v.optional(
          v.object({
            related: v.pipe(
              v.string(),
              v.description('The link to retrieve the related resource(s) in this relationship.\n'),
            ),
          }),
        ),
      }),
    }),
    type: v.pipe(v.string(), v.description('The type of this resource: `categories`')),
  }),
  v.description('Provides information about a category and its ancestry.\n'),
)

export type CategoryResource = v.InferOutput<typeof CategoryResourceSchema>

export const WebhookInputResourceSchema = v.pipe(
  v.object({
    attributes: v.object({
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'An optional description for this webhook, up to 64 characters in\nlength.\n',
          ),
        ),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'The URL that this webhook should post events to. This must be a valid\nHTTP or HTTPS URL that does not exceed 300 characters in length.\n',
        ),
      ),
    }),
  }),
  v.description('Represents a webhook specified as request input.\n'),
)

export type WebhookInputResource = v.InferOutput<typeof WebhookInputResourceSchema>

export const CreateWebhookRequestSchema = v.pipe(
  v.object({
    data: v.pipe(WebhookInputResourceSchema, v.description('The webhook resource to create.\n')),
  }),
  v.description(
    'Request to create a new webhook. This currently only requires a `url`\nattribute.\n',
  ),
)

export type CreateWebhookRequest = v.InferOutput<typeof CreateWebhookRequestSchema>

export const WebhookResourceSchema = v.pipe(
  v.object({
    attributes: v.object({
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date-time at which this webhook was created.\n'),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description(
          'An optional description that was provided at the time the webhook was\ncreated.\n',
        ),
      ),
      secretKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A shared secret key used to sign all webhook events sent to the\nconfigured webhook URL. This field is returned only once, upon the\ninitial creation of the webhook. If lost, create a new webhook and\ndelete this webhook.\n\nThe webhook URL receives a request with a\n`X-Up-Authenticity-Signature` header, which is the SHA-256 HMAC of\nthe entire raw request body signed using this `secretKey`. It is\nadvised to compute and check this signature to verify the\nauthenticity of requests sent to the webhook URL. See\n[Handling webhook events](#callback_post_webhookURL) for full\ndetails.\n',
          ),
        ),
      ),
      url: v.pipe(
        v.string(),
        v.description('The URL that this webhook is configured to `POST` events to.\n'),
      ),
    }),
    id: v.pipe(v.string(), v.description('The unique identifier for this webhook.\n')),
    links: v.optional(
      v.object({
        self: v.pipe(
          v.string(),
          v.description('The canonical link to this resource within the API.\n'),
        ),
      }),
    ),
    relationships: v.object({
      logs: v.partial(
        v.object({
          links: v.object({
            related: v.pipe(
              v.string(),
              v.description('The link to retrieve the related resource(s) in this relationship.\n'),
            ),
          }),
        }),
      ),
    }),
    type: v.pipe(v.string(), v.description('The type of this resource: `webhooks`')),
  }),
  v.description('Provides information about a webhook.\n'),
)

export type WebhookResource = v.InferOutput<typeof WebhookResourceSchema>

export const CreateWebhookResponseSchema = v.pipe(
  v.object({
    data: v.pipe(WebhookResourceSchema, v.description('The webhook that was created.\n')),
  }),
  v.description('Successful response after creating a webhook.\n'),
)

export type CreateWebhookResponse = v.InferOutput<typeof CreateWebhookResponseSchema>

export const ErrorObjectSchema = v.pipe(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description(
        'A detailed description of this error. This should be considered unique\nto individual occurrences of an error and subject to change. It is\nuseful for debugging purposes.\n',
      ),
    ),
    source: v.optional(
      v.pipe(
        v.partial(
          v.object({
            parameter: v.pipe(
              v.string(),
              v.description(
                'If this error relates to a query parameter, the name of the\nparameter.\n',
              ),
            ),
            pointer: v.pipe(
              v.string(),
              v.description(
                'If this error relates to an attribute in the request body, a\nrfc-6901 JSON pointer to the attribute.\n',
              ),
            ),
          }),
        ),
        v.description(
          'If applicable, location in the request that this error relates to. This\nmay be a parameter in the query string, or a an attribute in the\nrequest body.\n',
        ),
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The HTTP status code associated with this error. This can also be\nobtained from the response headers. The status indicates the broad type\nof error according to HTTP semantics.\n',
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description(
        'A short description of this error. This should be stable across\nmultiple occurrences of this type of error and typically expands on the\nreason for the status code.\n',
      ),
    ),
  }),
  v.description('Provides information about an error processing a request.\n'),
)

export type ErrorObject = v.InferOutput<typeof ErrorObjectSchema>

export const ErrorResponseSchema = v.pipe(
  v.object({
    errors: v.pipe(
      v.array(ErrorObjectSchema),
      v.description('The list of errors returned in this response.\n'),
    ),
  }),
  v.description('Generic error response that returns one or more errors.\n'),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const GetAccountResponseSchema = v.pipe(
  v.object({
    data: v.pipe(AccountResourceSchema, v.description('The account returned in this response.\n')),
  }),
  v.description('Successful response to get a single account.\n'),
)

export type GetAccountResponse = v.InferOutput<typeof GetAccountResponseSchema>

export const GetCategoryResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      CategoryResourceSchema,
      v.description('The category returned in this response.\n'),
    ),
  }),
  v.description('Successful response to get a single category and its ancestry.\n'),
)

export type GetCategoryResponse = v.InferOutput<typeof GetCategoryResponseSchema>

export const HoldInfoObjectSchema = v.pipe(
  v.object({
    amount: v.pipe(
      MoneyObjectSchema,
      v.description(
        'The amount of this transaction while in the `HELD` status, in\nAustralian dollars.\n',
      ),
    ),
    foreignAmount: v.pipe(
      v.nullable(MoneyObjectSchema),
      v.description(
        'The foreign currency amount of this transaction while in the `HELD`\nstatus. This field will be `null` for domestic transactions. The amount\nwas converted to the AUD amount reflected in the `amount` field.\n',
      ),
    ),
  }),
  v.description(
    'Provides information about the amount at which a transaction was in the\n`HELD` status.\n',
  ),
)

export type HoldInfoObject = v.InferOutput<typeof HoldInfoObjectSchema>

export const RoundUpObjectSchema = v.pipe(
  v.object({
    amount: v.pipe(
      MoneyObjectSchema,
      v.description(
        'The total amount of this Round Up, including any boosts, represented as\na negative value.\n',
      ),
    ),
    boostPortion: v.pipe(
      v.nullable(MoneyObjectSchema),
      v.description(
        'The portion of the Round Up `amount` owing to boosted Round Ups,\nrepresented as a negative value. If no boost was added to the Round Up\nthis field will be `null`.\n',
      ),
    ),
  }),
  v.description(
    'Provides information about how a Round Up was applied, such as whether or\nnot a boost was included in the Round Up.\n',
  ),
)

export type RoundUpObject = v.InferOutput<typeof RoundUpObjectSchema>

export const TransactionStatusEnumSchema = v.pipe(
  v.picklist(['HELD', 'SETTLED']),
  v.description(
    'Specifies which stage of processing a transaction is currently at.\nCurrently returned values are `HELD` and `SETTLED`. When a transaction is\nheld, its account’s `availableBalance` is affected. When a transaction is\nsettled, its account’s `currentBalance` is affected.\n',
  ),
)

export type TransactionStatusEnum = v.InferOutput<typeof TransactionStatusEnumSchema>

export const TransactionResourceSchema = v.object({
  attributes: v.object({
    amount: v.pipe(
      MoneyObjectSchema,
      v.description(
        'The amount of this transaction in Australian dollars. For\ntransactions that were once `HELD` but are now `SETTLED`, refer to\nthe `holdInfo` field for the original `amount` the transaction was\n`HELD` at.\n',
      ),
    ),
    cashback: v.pipe(
      v.nullable(CashbackObjectSchema),
      v.description(
        'If all or part of this transaction was instantly reimbursed in the\nform of cashback, details of the reimbursement.\n',
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date-time at which this transaction was first encountered.\n'),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'A short description for this transaction. Usually the merchant name\nfor purchases.\n',
      ),
    ),
    foreignAmount: v.pipe(
      v.nullable(MoneyObjectSchema),
      v.description(
        'The foreign currency amount of this transaction. This field will be\n`null` for domestic transactions. The amount was converted to the AUD\namount reflected in the `amount` of this transaction. Refer to the\n`holdInfo` field for the original `foreignAmount` the transaction was\n`HELD` at.\n',
      ),
    ),
    holdInfo: v.pipe(
      v.nullable(HoldInfoObjectSchema),
      v.description(
        'If this transaction is currently in the `HELD` status, or was ever in\nthe `HELD` status, the `amount` and `foreignAmount` of the\ntransaction while `HELD`.\n',
      ),
    ),
    isCategorizable: v.pipe(
      v.boolean(),
      v.description(
        'Boolean flag set to true on transactions that support the use of\ncategories.\n',
      ),
    ),
    message: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Attached message for this transaction, such as a payment message, or a\ntransfer note.\n',
      ),
    ),
    rawText: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The original, unprocessed text of the transaction. This is often not\na perfect indicator of the actual merchant, but it is useful for\nreconciliation purposes in some cases.\n',
      ),
    ),
    roundUp: v.pipe(
      v.nullable(RoundUpObjectSchema),
      v.description(
        'Details of how this transaction was rounded-up. If no Round Up was\napplied this field will be `null`.\n',
      ),
    ),
    settledAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The date-time at which this transaction settled. This field will be\n`null` for transactions that are currently in the `HELD` status.\n',
      ),
    ),
    status: v.pipe(
      TransactionStatusEnumSchema,
      v.description(
        'The current processing status of this transaction, according to\nwhether or not this transaction has settled or is still held.\n',
      ),
    ),
  }),
  id: v.pipe(v.string(), v.description('The unique identifier for this transaction.\n')),
  links: v.optional(
    v.object({
      self: v.pipe(
        v.string(),
        v.description('The canonical link to this resource within the API.\n'),
      ),
    }),
  ),
  relationships: v.object({
    account: v.object({
      data: v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the resource within its type.\n'),
        ),
        type: v.pipe(v.string(), v.description('The type of this resource: `accounts`')),
      }),
      links: v.optional(
        v.object({
          related: v.pipe(
            v.string(),
            v.description('The link to retrieve the related resource(s) in this relationship.\n'),
          ),
        }),
      ),
    }),
    category: v.object({
      data: v.nullable(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The unique identifier of the resource within its type.\n'),
          ),
          type: v.pipe(v.string(), v.description('The type of this resource: `categories`')),
        }),
      ),
      links: v.optional(
        v.object({
          related: v.optional(
            v.pipe(
              v.string(),
              v.description('The link to retrieve the related resource(s) in this relationship.\n'),
            ),
          ),
          self: v.pipe(
            v.string(),
            v.description(
              'The link to retrieve or modify linkage between this resources and the\nrelated resource(s) in this relationship.\n',
            ),
          ),
        }),
      ),
    }),
    parentCategory: v.object({
      data: v.nullable(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The unique identifier of the resource within its type.\n'),
          ),
          type: v.pipe(v.string(), v.description('The type of this resource: `categories`')),
        }),
      ),
      links: v.optional(
        v.object({
          related: v.pipe(
            v.string(),
            v.description('The link to retrieve the related resource(s) in this relationship.\n'),
          ),
        }),
      ),
    }),
    tags: v.object({
      data: v.array(
        v.object({
          id: v.pipe(
            v.string(),
            v.description(
              'The label of the tag, which also acts as the tag’s unique identifier.\n',
            ),
          ),
          type: v.pipe(v.string(), v.description('The type of this resource: `tags`')),
        }),
      ),
      links: v.optional(
        v.object({
          self: v.pipe(
            v.string(),
            v.description(
              'The link to retrieve or modify linkage between this resources and the\nrelated resource(s) in this relationship.\n',
            ),
          ),
        }),
      ),
    }),
    transferAccount: v.pipe(
      v.object({
        data: v.nullable(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The unique identifier of the resource within its type.\n'),
            ),
            type: v.pipe(v.string(), v.description('The type of this resource: `accounts`')),
          }),
        ),
        links: v.optional(
          v.object({
            related: v.pipe(
              v.string(),
              v.description('The link to retrieve the related resource(s) in this relationship.\n'),
            ),
          }),
        ),
      }),
      v.description(
        'If this transaction is a transfer between accounts, this relationship\nwill contain the account the transaction went to/came from. The\n`amount` field can be used to determine the direction of the transfer.\n',
      ),
    ),
  }),
  type: v.pipe(v.string(), v.description('The type of this resource: `transactions`')),
})

export type TransactionResource = v.InferOutput<typeof TransactionResourceSchema>

export const GetTransactionResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      TransactionResourceSchema,
      v.description('The transaction returned in this response.\n'),
    ),
  }),
  v.description('Successful response to get a single transaction.\n'),
)

export type GetTransactionResponse = v.InferOutput<typeof GetTransactionResponseSchema>

export const GetWebhookResponseSchema = v.pipe(
  v.object({
    data: v.pipe(WebhookResourceSchema, v.description('The webhook returned in this response.\n')),
  }),
  v.description('Successful response to get a single webhook.\n'),
)

export type GetWebhookResponse = v.InferOutput<typeof GetWebhookResponseSchema>

export const ListAccountsResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(AccountResourceSchema),
      v.description('The list of accounts returned in this response.\n'),
    ),
    links: v.object({
      next: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
        ),
      ),
      prev: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
        ),
      ),
    }),
  }),
  v.description(
    'Successful response to get all accounts. This returns a paginated list of\naccounts, which can be scrolled by following the `prev` and `next` links\nif present.\n',
  ),
)

export type ListAccountsResponse = v.InferOutput<typeof ListAccountsResponseSchema>

export const ListCategoriesResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(CategoryResourceSchema),
      v.description('The list of categories returned in this response.\n'),
    ),
  }),
  v.description(
    'Successful response to get all categories and their ancestry. The\nreturned list is not paginated.\n',
  ),
)

export type ListCategoriesResponse = v.InferOutput<typeof ListCategoriesResponseSchema>

export const TagResourceSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The label of the tag, which also acts as the tag’s unique identifier.\n'),
    ),
    relationships: v.object({
      transactions: v.partial(
        v.object({
          links: v.object({
            related: v.pipe(
              v.string(),
              v.description('The link to retrieve the related resource(s) in this relationship.\n'),
            ),
          }),
        }),
      ),
    }),
    type: v.pipe(v.string(), v.description('The type of this resource: `tags`')),
  }),
  v.description('Provides information about a tag.\n'),
)

export type TagResource = v.InferOutput<typeof TagResourceSchema>

export const ListTagsResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(TagResourceSchema),
      v.description('The list of tags returned in this response.\n'),
    ),
    links: v.object({
      next: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
        ),
      ),
      prev: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
        ),
      ),
    }),
  }),
  v.description(
    'Successful response to get all tags. This returns a paginated list of\ntags, which can be scrolled by following the `prev` and `next` links if\npresent.\n',
  ),
)

export type ListTagsResponse = v.InferOutput<typeof ListTagsResponseSchema>

export const ListTransactionsResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(TransactionResourceSchema),
      v.description('The list of transactions returned in this response.\n'),
    ),
    links: v.object({
      next: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
        ),
      ),
      prev: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
        ),
      ),
    }),
  }),
  v.description(
    'Successful response to get all transactions. This returns a paginated\nlist of transactions, which can be scrolled by following the `prev` and\n`next` links if present.\n',
  ),
)

export type ListTransactionsResponse = v.InferOutput<typeof ListTransactionsResponseSchema>

export const WebhookDeliveryStatusEnumSchema = v.pipe(
  v.picklist(['DELIVERED', 'UNDELIVERABLE', 'BAD_RESPONSE_CODE']),
  v.description(
    'Specifies the nature of the success or failure of a webhook delivery\nattempt to the subscribed webhook URL. The currently returned values are\ndescribed below:\n\n- **`DELIVERED`**: The event was delivered to the webhook URL\n  successfully and a `200` response was received.\n- **`UNDELIVERABLE`**: The webhook URL was not reachable, or timed out.\n- **`BAD_RESPONSE_CODE`**: The event was delivered to the webhook URL\n  but a non-`200` response was received.\n',
  ),
)

export type WebhookDeliveryStatusEnum = v.InferOutput<typeof WebhookDeliveryStatusEnumSchema>

export const WebhookDeliveryLogResourceSchema = v.pipe(
  v.object({
    attributes: v.object({
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date-time at which this log entry was created.\n'),
      ),
      deliveryStatus: v.pipe(
        WebhookDeliveryStatusEnumSchema,
        v.description('The success or failure status of this delivery attempt.\n'),
      ),
      request: v.pipe(
        v.object({
          body: v.pipe(
            v.string(),
            v.description('The payload that was sent in the request body.\n'),
          ),
        }),
        v.description('Information about the request that was sent to the webhook URL.\n'),
      ),
      response: v.pipe(
        v.nullable(
          v.object({
            body: v.pipe(
              v.string(),
              v.description('The payload that was received in the response body.\n'),
            ),
            statusCode: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The HTTP status code received in the response.\n'),
            ),
          }),
        ),
        v.description('Information about the response that was received from the webhook URL.\n'),
      ),
    }),
    id: v.pipe(v.string(), v.description('The unique identifier for this log entry.\n')),
    relationships: v.object({
      webhookEvent: v.object({
        data: v.object({
          id: v.pipe(
            v.string(),
            v.description('The unique identifier of the resource within its type.\n'),
          ),
          type: v.pipe(v.string(), v.description('The type of this resource: `webhook-events`')),
        }),
      }),
    }),
    type: v.pipe(v.string(), v.description('The type of this resource: `webhook-delivery-logs`')),
  }),
  v.description(
    'Provides historical webhook event delivery information for analysis and\ndebugging purposes.\n',
  ),
)

export type WebhookDeliveryLogResource = v.InferOutput<typeof WebhookDeliveryLogResourceSchema>

export const ListWebhookDeliveryLogsResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(WebhookDeliveryLogResourceSchema),
      v.description('The list of delivery logs returned in this response.\n'),
    ),
    links: v.object({
      next: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
        ),
      ),
      prev: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
        ),
      ),
    }),
  }),
  v.description(
    'Successful response to get all delivery logs for a webhook. This returns\na paginated list of delivery logs, which can be scrolled by following the\n`next` and `prev` links if present.\n',
  ),
)

export type ListWebhookDeliveryLogsResponse = v.InferOutput<
  typeof ListWebhookDeliveryLogsResponseSchema
>

export const ListWebhooksResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(WebhookResourceSchema),
      v.description('The list of webhooks returned in this response.\n'),
    ),
    links: v.object({
      next: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
        ),
      ),
      prev: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
        ),
      ),
    }),
  }),
  v.description(
    'Successful response to get all webhooks. This returns a paginated list of\nwebhooks, which can be scrolled by following the `prev` and `next` links\nif present.\n',
  ),
)

export type ListWebhooksResponse = v.InferOutput<typeof ListWebhooksResponseSchema>

export const PingResponseSchema = v.pipe(
  v.object({
    meta: v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier of the authenticated customer.\n'),
      ),
      statusEmoji: v.pipe(
        v.string(),
        v.description('A cute emoji that represents the response status.\n'),
      ),
    }),
  }),
  v.description('Basic ping response to verify authentication.\n'),
)

export type PingResponse = v.InferOutput<typeof PingResponseSchema>

export const TagInputResourceIdentifierSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The label of the tag, which also acts as the tag’s unique identifier.\n'),
    ),
    type: v.pipe(v.string(), v.description('The type of this resource: `tags`')),
  }),
  v.description('Uniquely identifies a single tag in the API.\n'),
)

export type TagInputResourceIdentifier = v.InferOutput<typeof TagInputResourceIdentifierSchema>

export const UpdateTransactionCategoryRequestSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.nullable(CategoryInputResourceIdentifierSchema),
      v.description(
        'The category to set on the transaction. Set this entire key to `null`\nde-categorize a transaction.\n',
      ),
    ),
  }),
  v.description('Request to update the category associated with a transaction.\n'),
)

export type UpdateTransactionCategoryRequest = v.InferOutput<
  typeof UpdateTransactionCategoryRequestSchema
>

export const UpdateTransactionTagsRequestSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(TagInputResourceIdentifierSchema),
      v.description('The tags to add to or remove from the transaction.\n'),
    ),
  }),
  v.description('Request to add or remove tags associated with a transaction.\n'),
)

export type UpdateTransactionTagsRequest = v.InferOutput<typeof UpdateTransactionTagsRequestSchema>

export const WebhookEventTypeEnumSchema = v.pipe(
  v.picklist(['TRANSACTION_CREATED', 'TRANSACTION_SETTLED', 'TRANSACTION_DELETED', 'PING']),
  v.description(
    'Specifies the type of a webhook event. This can be used to determine what\naction to take in response to the event, such as which relationships to\nexpect.\n',
  ),
)

export type WebhookEventTypeEnum = v.InferOutput<typeof WebhookEventTypeEnumSchema>

export const WebhookEventResourceSchema = v.pipe(
  v.object({
    attributes: v.object({
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date-time at which this event was generated.\n'),
      ),
      eventType: v.pipe(
        WebhookEventTypeEnumSchema,
        v.description(
          'The type of this event. This can be used to determine what action to\ntake in response to the event.\n',
        ),
      ),
    }),
    id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for this event. This will remain constant across\ndelivery retries.\n',
      ),
    ),
    relationships: v.object({
      transaction: v.optional(
        v.object({
          data: v.object({
            id: v.pipe(
              v.string(),
              v.description('The unique identifier of the resource within its type.\n'),
            ),
            type: v.pipe(v.string(), v.description('The type of this resource: `transactions`')),
          }),
          links: v.optional(
            v.object({
              related: v.pipe(
                v.string(),
                v.description(
                  'The link to retrieve the related resource(s) in this relationship.\n',
                ),
              ),
            }),
          ),
        }),
      ),
      webhook: v.object({
        data: v.object({
          id: v.pipe(
            v.string(),
            v.description('The unique identifier of the resource within its type.\n'),
          ),
          type: v.pipe(v.string(), v.description('The type of this resource: `webhooks`')),
        }),
        links: v.optional(
          v.object({
            related: v.pipe(
              v.string(),
              v.description('The link to retrieve the related resource(s) in this relationship.\n'),
            ),
          }),
        ),
      }),
    }),
    type: v.pipe(v.string(), v.description('The type of this resource: `webhook-events`')),
  }),
  v.description(
    'Provides the event data used in asynchronous webhook event callbacks to\nsubscribed endpoints. Webhooks events have defined `eventType`s and may\noptionally relate to other resources within the Up API.\n',
  ),
)

export type WebhookEventResource = v.InferOutput<typeof WebhookEventResourceSchema>

export const WebhookEventCallbackSchema = v.pipe(
  v.object({
    data: v.pipe(
      WebhookEventResourceSchema,
      v.description('The webhook event data sent to the subscribed webhook.\n'),
    ),
  }),
  v.description('Asynchronous callback request used for webhook event delivery.\n'),
)

export type WebhookEventCallback = v.InferOutput<typeof WebhookEventCallbackSchema>

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getAccountsHandler = defineHandler({
  query: v.partial(
    v.object({
      'page[size]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'filter[accountType]': AccountTypeEnumSchema,
      'filter[ownershipType]': OwnershipTypeEnumSchema,
    }),
  ),
  response: ListAccountsResponseSchema,
})

export const getAccountsAccountIdTransactionsHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      'page[size]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'filter[status]': TransactionStatusEnumSchema,
      'filter[since]': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'filter[until]': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'filter[category]': v.string(),
      'filter[tag]': v.string(),
    }),
  ),
  response: ListTransactionsResponseSchema,
})

export const getAccountsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: GetAccountResponseSchema,
})

export const getCategoriesHandler = defineHandler({
  query: v.partial(v.object({ 'filter[parent]': v.string() })),
  response: ListCategoriesResponseSchema,
})

export const getCategoriesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: GetCategoryResponseSchema,
})

export const getTagsHandler = defineHandler({
  query: v.partial(
    v.object({
      'page[size]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ListTagsResponseSchema,
})

export const getTransactionsHandler = defineHandler({
  query: v.partial(
    v.object({
      'page[size]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'filter[status]': TransactionStatusEnumSchema,
      'filter[since]': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'filter[until]': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'filter[category]': v.string(),
      'filter[tag]': v.string(),
    }),
  ),
  response: ListTransactionsResponseSchema,
})

export const getTransactionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: GetTransactionResponseSchema,
})

export const patchTransactionsTransactionIdRelationshipsCategoryHandler = defineHandler({
  param: v.object({ transactionId: v.string() }),
  json: UpdateTransactionCategoryRequestSchema,
})

export const postTransactionsTransactionIdRelationshipsTagsHandler = defineHandler({
  param: v.object({ transactionId: v.string() }),
  json: UpdateTransactionTagsRequestSchema,
})

export const deleteTransactionsTransactionIdRelationshipsTagsHandler = defineHandler({
  param: v.object({ transactionId: v.string() }),
  json: UpdateTransactionTagsRequestSchema,
})

export const getUtilPingHandler = defineHandler({ response: PingResponseSchema })

export const getWebhooksHandler = defineHandler({
  query: v.partial(
    v.object({
      'page[size]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ListWebhooksResponseSchema,
})

export const postWebhooksHandler = defineHandler({
  json: CreateWebhookRequestSchema,
  response: CreateWebhookResponseSchema,
})

export const getWebhooksIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: GetWebhookResponseSchema,
})

export const deleteWebhooksIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getWebhooksWebhookIdLogsHandler = defineHandler({
  param: v.object({ webhookId: v.string() }),
  query: v.partial(
    v.object({
      'page[size]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ListWebhookDeliveryLogsResponseSchema,
})

export const postWebhooksWebhookIdPingHandler = defineHandler({
  param: v.object({ webhookId: v.string() }),
  response: WebhookEventCallbackSchema,
})
