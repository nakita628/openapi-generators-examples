import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AccountTypeEnumSchema = Schema.Literals(['SAVER', 'TRANSACTIONAL']).annotate({
  description:
    'Specifies the type of bank account. Currently returned values are `SAVER`\nand `TRANSACTIONAL`.\n',
})

export type AccountTypeEnum = Schema.Schema.Type<typeof AccountTypeEnumSchema>

export const MoneyObjectSchema = Schema.Struct({
  currencyCode: Schema.String.annotate({ description: 'The ISO 4217 currency code.\n' }),
  value: Schema.String.annotate({
    description:
      'The amount of money, formatted as a string in the relevant currency.\nFor example, for an Australian dollar value of $10.56, this field will\nbe `"10.56"`. The currency symbol is not included in the string.\n',
  }),
  valueInBaseUnits: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The amount of money in the smallest denomination for the currency, as a\n64-bit integer.  For example, for an Australian dollar value of $10.56,\nthis field will be `1056`.\n',
  }),
}).annotate({ description: 'Provides information about a value of money.\n' })

export type MoneyObject = Schema.Schema.Type<typeof MoneyObjectSchema>

export const OwnershipTypeEnumSchema = Schema.Literals(['INDIVIDUAL', 'JOINT']).annotate({
  description:
    'Specifies the structure under which a bank account is owned. Currently\nreturned values are `INDIVIDUAL` and `JOINT`.\n',
})

export type OwnershipTypeEnum = Schema.Schema.Type<typeof OwnershipTypeEnumSchema>

export const AccountResourceSchema = Schema.Struct({
  attributes: Schema.Struct({
    accountType: AccountTypeEnumSchema.annotate({
      description: 'The bank account type of this account.\n',
    }),
    balance: MoneyObjectSchema.annotate({
      description:
        'The available balance of the account, taking into account any amounts\nthat are currently on hold.\n',
    }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date-time at which this account was first opened.\n' }),
    displayName: Schema.String.annotate({
      description: 'The name associated with the account in the Up application.\n',
    }),
    ownershipType: OwnershipTypeEnumSchema.annotate({
      description: 'The ownership structure for this account.\n',
    }),
  }),
  id: Schema.String.annotate({ description: 'The unique identifier for this account.\n' }),
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.String.annotate({
        description: 'The canonical link to this resource within the API.\n',
      }),
    }),
  ),
  relationships: Schema.Struct({
    transactions: Schema.Struct({
      links: Schema.optionalKey(
        Schema.Struct({
          related: Schema.String.annotate({
            description: 'The link to retrieve the related resource(s) in this relationship.\n',
          }),
        }),
      ),
    }),
  }),
  type: Schema.String.annotate({ description: 'The type of this resource: `accounts`' }),
}).annotate({ description: 'Provides information about an Up bank account.\n' })

export type AccountResource = Schema.Schema.Type<typeof AccountResourceSchema>

export const CashbackObjectSchema = Schema.Struct({
  amount: MoneyObjectSchema.annotate({
    description: 'The total amount of cashback paid, represented as a positive value.\n',
  }),
  description: Schema.String.annotate({
    description: 'A brief description of why this cashback was paid.\n',
  }),
}).annotate({
  description: 'Provides information about an instant reimbursement in the form of\ncashback.\n',
})

export type CashbackObject = Schema.Schema.Type<typeof CashbackObjectSchema>

export const CategoryInputResourceIdentifierSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The unique identifier of the category, as returned by the `/categories`\nendpoint.\n',
  }),
  type: Schema.String.annotate({ description: 'The type of this resource: `categories`' }),
}).annotate({ description: 'Uniquely identifies a category in the API.\n' })

export type CategoryInputResourceIdentifier = Schema.Schema.Type<
  typeof CategoryInputResourceIdentifierSchema
>

export const CategoryResourceSchema = Schema.Struct({
  attributes: Schema.Struct({
    name: Schema.String.annotate({
      description: 'The name of this category as seen in the Up application.\n',
    }),
  }),
  id: Schema.String.annotate({
    description:
      'The unique identifier for this category. This is a human-readable but\nURL-safe value.\n',
  }),
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.String.annotate({
        description: 'The canonical link to this resource within the API.\n',
      }),
    }),
  ),
  relationships: Schema.Struct({
    children: Schema.Struct({
      data: Schema.Array(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The unique identifier of the resource within its type.\n',
          }),
          type: Schema.String.annotate({ description: 'The type of this resource: `categories`' }),
        }),
      ),
      links: Schema.optionalKey(
        Schema.Struct({
          related: Schema.String.annotate({
            description: 'The link to retrieve the related resource(s) in this relationship.\n',
          }),
        }),
      ),
    }),
    parent: Schema.Struct({
      data: Schema.NullOr(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The unique identifier of the resource within its type.\n',
          }),
          type: Schema.String.annotate({ description: 'The type of this resource: `categories`' }),
        }),
      ),
      links: Schema.optionalKey(
        Schema.Struct({
          related: Schema.String.annotate({
            description: 'The link to retrieve the related resource(s) in this relationship.\n',
          }),
        }),
      ),
    }),
  }),
  type: Schema.String.annotate({ description: 'The type of this resource: `categories`' }),
}).annotate({ description: 'Provides information about a category and its ancestry.\n' })

export type CategoryResource = Schema.Schema.Type<typeof CategoryResourceSchema>

export const WebhookInputResourceSchema = Schema.Struct({
  attributes: Schema.Struct({
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'An optional description for this webhook, up to 64 characters in\nlength.\n',
      }),
    ),
    url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'The URL that this webhook should post events to. This must be a valid\nHTTP or HTTPS URL that does not exceed 300 characters in length.\n',
    }),
  }),
}).annotate({ description: 'Represents a webhook specified as request input.\n' })

export type WebhookInputResource = Schema.Schema.Type<typeof WebhookInputResourceSchema>

export const CreateWebhookRequestSchema = Schema.Struct({
  data: WebhookInputResourceSchema.annotate({ description: 'The webhook resource to create.\n' }),
}).annotate({
  description:
    'Request to create a new webhook. This currently only requires a `url`\nattribute.\n',
})

export type CreateWebhookRequest = Schema.Schema.Type<typeof CreateWebhookRequestSchema>

export const WebhookResourceSchema = Schema.Struct({
  attributes: Schema.Struct({
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date-time at which this webhook was created.\n' }),
    description: Schema.NullOr(Schema.String).annotate({
      description:
        'An optional description that was provided at the time the webhook was\ncreated.\n',
    }),
    secretKey: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A shared secret key used to sign all webhook events sent to the\nconfigured webhook URL. This field is returned only once, upon the\ninitial creation of the webhook. If lost, create a new webhook and\ndelete this webhook.\n\nThe webhook URL receives a request with a\n`X-Up-Authenticity-Signature` header, which is the SHA-256 HMAC of\nthe entire raw request body signed using this `secretKey`. It is\nadvised to compute and check this signature to verify the\nauthenticity of requests sent to the webhook URL. See\n[Handling webhook events](#callback_post_webhookURL) for full\ndetails.\n',
      }),
    ),
    url: Schema.String.annotate({
      description: 'The URL that this webhook is configured to `POST` events to.\n',
    }),
  }),
  id: Schema.String.annotate({ description: 'The unique identifier for this webhook.\n' }),
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.String.annotate({
        description: 'The canonical link to this resource within the API.\n',
      }),
    }),
  ),
  relationships: Schema.Struct({
    logs: Schema.Struct({
      links: Schema.optionalKey(
        Schema.Struct({
          related: Schema.String.annotate({
            description: 'The link to retrieve the related resource(s) in this relationship.\n',
          }),
        }),
      ),
    }),
  }),
  type: Schema.String.annotate({ description: 'The type of this resource: `webhooks`' }),
}).annotate({ description: 'Provides information about a webhook.\n' })

export type WebhookResource = Schema.Schema.Type<typeof WebhookResourceSchema>

export const CreateWebhookResponseSchema = Schema.Struct({
  data: WebhookResourceSchema.annotate({ description: 'The webhook that was created.\n' }),
}).annotate({ description: 'Successful response after creating a webhook.\n' })

export type CreateWebhookResponse = Schema.Schema.Type<typeof CreateWebhookResponseSchema>

export const ErrorObjectSchema = Schema.Struct({
  detail: Schema.String.annotate({
    description:
      'A detailed description of this error. This should be considered unique\nto individual occurrences of an error and subject to change. It is\nuseful for debugging purposes.\n',
  }),
  source: Schema.optionalKey(
    Schema.Struct({
      parameter: Schema.optionalKey(
        Schema.String.annotate({
          description: 'If this error relates to a query parameter, the name of the\nparameter.\n',
        }),
      ),
      pointer: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If this error relates to an attribute in the request body, a\nrfc-6901 JSON pointer to the attribute.\n',
        }),
      ),
    }).annotate({
      description:
        'If applicable, location in the request that this error relates to. This\nmay be a parameter in the query string, or a an attribute in the\nrequest body.\n',
    }),
  ),
  status: Schema.String.annotate({
    description:
      'The HTTP status code associated with this error. This can also be\nobtained from the response headers. The status indicates the broad type\nof error according to HTTP semantics.\n',
  }),
  title: Schema.String.annotate({
    description:
      'A short description of this error. This should be stable across\nmultiple occurrences of this type of error and typically expands on the\nreason for the status code.\n',
  }),
}).annotate({ description: 'Provides information about an error processing a request.\n' })

export type ErrorObject = Schema.Schema.Type<typeof ErrorObjectSchema>

export const ErrorResponseSchema = Schema.Struct({
  errors: Schema.Array(ErrorObjectSchema).annotate({
    description: 'The list of errors returned in this response.\n',
  }),
}).annotate({ description: 'Generic error response that returns one or more errors.\n' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const GetAccountResponseSchema = Schema.Struct({
  data: AccountResourceSchema.annotate({ description: 'The account returned in this response.\n' }),
}).annotate({ description: 'Successful response to get a single account.\n' })

export type GetAccountResponse = Schema.Schema.Type<typeof GetAccountResponseSchema>

export const GetCategoryResponseSchema = Schema.Struct({
  data: CategoryResourceSchema.annotate({
    description: 'The category returned in this response.\n',
  }),
}).annotate({ description: 'Successful response to get a single category and its ancestry.\n' })

export type GetCategoryResponse = Schema.Schema.Type<typeof GetCategoryResponseSchema>

export const HoldInfoObjectSchema = Schema.Struct({
  amount: MoneyObjectSchema.annotate({
    description:
      'The amount of this transaction while in the `HELD` status, in\nAustralian dollars.\n',
  }),
  foreignAmount: Schema.NullOr(MoneyObjectSchema).annotate({
    description:
      'The foreign currency amount of this transaction while in the `HELD`\nstatus. This field will be `null` for domestic transactions. The amount\nwas converted to the AUD amount reflected in the `amount` field.\n',
  }),
}).annotate({
  description:
    'Provides information about the amount at which a transaction was in the\n`HELD` status.\n',
})

export type HoldInfoObject = Schema.Schema.Type<typeof HoldInfoObjectSchema>

export const RoundUpObjectSchema = Schema.Struct({
  amount: MoneyObjectSchema.annotate({
    description:
      'The total amount of this Round Up, including any boosts, represented as\na negative value.\n',
  }),
  boostPortion: Schema.NullOr(MoneyObjectSchema).annotate({
    description:
      'The portion of the Round Up `amount` owing to boosted Round Ups,\nrepresented as a negative value. If no boost was added to the Round Up\nthis field will be `null`.\n',
  }),
}).annotate({
  description:
    'Provides information about how a Round Up was applied, such as whether or\nnot a boost was included in the Round Up.\n',
})

export type RoundUpObject = Schema.Schema.Type<typeof RoundUpObjectSchema>

export const TransactionStatusEnumSchema = Schema.Literals(['HELD', 'SETTLED']).annotate({
  description:
    'Specifies which stage of processing a transaction is currently at.\nCurrently returned values are `HELD` and `SETTLED`. When a transaction is\nheld, its account’s `availableBalance` is affected. When a transaction is\nsettled, its account’s `currentBalance` is affected.\n',
})

export type TransactionStatusEnum = Schema.Schema.Type<typeof TransactionStatusEnumSchema>

export const TransactionResourceSchema = Schema.Struct({
  attributes: Schema.Struct({
    amount: MoneyObjectSchema.annotate({
      description:
        'The amount of this transaction in Australian dollars. For\ntransactions that were once `HELD` but are now `SETTLED`, refer to\nthe `holdInfo` field for the original `amount` the transaction was\n`HELD` at.\n',
    }),
    cashback: Schema.NullOr(CashbackObjectSchema).annotate({
      description:
        'If all or part of this transaction was instantly reimbursed in the\nform of cashback, details of the reimbursement.\n',
    }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date-time at which this transaction was first encountered.\n' }),
    description: Schema.String.annotate({
      description:
        'A short description for this transaction. Usually the merchant name\nfor purchases.\n',
    }),
    foreignAmount: Schema.NullOr(MoneyObjectSchema).annotate({
      description:
        'The foreign currency amount of this transaction. This field will be\n`null` for domestic transactions. The amount was converted to the AUD\namount reflected in the `amount` of this transaction. Refer to the\n`holdInfo` field for the original `foreignAmount` the transaction was\n`HELD` at.\n',
    }),
    holdInfo: Schema.NullOr(HoldInfoObjectSchema).annotate({
      description:
        'If this transaction is currently in the `HELD` status, or was ever in\nthe `HELD` status, the `amount` and `foreignAmount` of the\ntransaction while `HELD`.\n',
    }),
    isCategorizable: Schema.Boolean.annotate({
      description:
        'Boolean flag set to true on transactions that support the use of\ncategories.\n',
    }),
    message: Schema.NullOr(Schema.String).annotate({
      description:
        'Attached message for this transaction, such as a payment message, or a\ntransfer note.\n',
    }),
    rawText: Schema.NullOr(Schema.String).annotate({
      description:
        'The original, unprocessed text of the transaction. This is often not\na perfect indicator of the actual merchant, but it is useful for\nreconciliation purposes in some cases.\n',
    }),
    roundUp: Schema.NullOr(RoundUpObjectSchema).annotate({
      description:
        'Details of how this transaction was rounded-up. If no Round Up was\napplied this field will be `null`.\n',
    }),
    settledAt: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date-time at which this transaction settled. This field will be\n`null` for transactions that are currently in the `HELD` status.\n',
    }),
    status: TransactionStatusEnumSchema.annotate({
      description:
        'The current processing status of this transaction, according to\nwhether or not this transaction has settled or is still held.\n',
    }),
  }),
  id: Schema.String.annotate({ description: 'The unique identifier for this transaction.\n' }),
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.String.annotate({
        description: 'The canonical link to this resource within the API.\n',
      }),
    }),
  ),
  relationships: Schema.Struct({
    account: Schema.Struct({
      data: Schema.Struct({
        id: Schema.String.annotate({
          description: 'The unique identifier of the resource within its type.\n',
        }),
        type: Schema.String.annotate({ description: 'The type of this resource: `accounts`' }),
      }),
      links: Schema.optionalKey(
        Schema.Struct({
          related: Schema.String.annotate({
            description: 'The link to retrieve the related resource(s) in this relationship.\n',
          }),
        }),
      ),
    }),
    category: Schema.Struct({
      data: Schema.NullOr(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The unique identifier of the resource within its type.\n',
          }),
          type: Schema.String.annotate({ description: 'The type of this resource: `categories`' }),
        }),
      ),
      links: Schema.optionalKey(
        Schema.Struct({
          related: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The link to retrieve the related resource(s) in this relationship.\n',
            }),
          ),
          self: Schema.String.annotate({
            description:
              'The link to retrieve or modify linkage between this resources and the\nrelated resource(s) in this relationship.\n',
          }),
        }),
      ),
    }),
    parentCategory: Schema.Struct({
      data: Schema.NullOr(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The unique identifier of the resource within its type.\n',
          }),
          type: Schema.String.annotate({ description: 'The type of this resource: `categories`' }),
        }),
      ),
      links: Schema.optionalKey(
        Schema.Struct({
          related: Schema.String.annotate({
            description: 'The link to retrieve the related resource(s) in this relationship.\n',
          }),
        }),
      ),
    }),
    tags: Schema.Struct({
      data: Schema.Array(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The label of the tag, which also acts as the tag’s unique identifier.\n',
          }),
          type: Schema.String.annotate({ description: 'The type of this resource: `tags`' }),
        }),
      ),
      links: Schema.optionalKey(
        Schema.Struct({
          self: Schema.String.annotate({
            description:
              'The link to retrieve or modify linkage between this resources and the\nrelated resource(s) in this relationship.\n',
          }),
        }),
      ),
    }),
    transferAccount: Schema.Struct({
      data: Schema.NullOr(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The unique identifier of the resource within its type.\n',
          }),
          type: Schema.String.annotate({ description: 'The type of this resource: `accounts`' }),
        }),
      ),
      links: Schema.optionalKey(
        Schema.Struct({
          related: Schema.String.annotate({
            description: 'The link to retrieve the related resource(s) in this relationship.\n',
          }),
        }),
      ),
    }).annotate({
      description:
        'If this transaction is a transfer between accounts, this relationship\nwill contain the account the transaction went to/came from. The\n`amount` field can be used to determine the direction of the transfer.\n',
    }),
  }),
  type: Schema.String.annotate({ description: 'The type of this resource: `transactions`' }),
})

export type TransactionResource = Schema.Schema.Type<typeof TransactionResourceSchema>

export const GetTransactionResponseSchema = Schema.Struct({
  data: TransactionResourceSchema.annotate({
    description: 'The transaction returned in this response.\n',
  }),
}).annotate({ description: 'Successful response to get a single transaction.\n' })

export type GetTransactionResponse = Schema.Schema.Type<typeof GetTransactionResponseSchema>

export const GetWebhookResponseSchema = Schema.Struct({
  data: WebhookResourceSchema.annotate({ description: 'The webhook returned in this response.\n' }),
}).annotate({ description: 'Successful response to get a single webhook.\n' })

export type GetWebhookResponse = Schema.Schema.Type<typeof GetWebhookResponseSchema>

export const ListAccountsResponseSchema = Schema.Struct({
  data: Schema.Array(AccountResourceSchema).annotate({
    description: 'The list of accounts returned in this response.\n',
  }),
  links: Schema.Struct({
    next: Schema.NullOr(Schema.String).annotate({
      description:
        'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
    }),
    prev: Schema.NullOr(Schema.String).annotate({
      description:
        'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
    }),
  }),
}).annotate({
  description:
    'Successful response to get all accounts. This returns a paginated list of\naccounts, which can be scrolled by following the `prev` and `next` links\nif present.\n',
})

export type ListAccountsResponse = Schema.Schema.Type<typeof ListAccountsResponseSchema>

export const ListCategoriesResponseSchema = Schema.Struct({
  data: Schema.Array(CategoryResourceSchema).annotate({
    description: 'The list of categories returned in this response.\n',
  }),
}).annotate({
  description:
    'Successful response to get all categories and their ancestry. The\nreturned list is not paginated.\n',
})

export type ListCategoriesResponse = Schema.Schema.Type<typeof ListCategoriesResponseSchema>

export const TagResourceSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The label of the tag, which also acts as the tag’s unique identifier.\n',
  }),
  relationships: Schema.Struct({
    transactions: Schema.Struct({
      links: Schema.optionalKey(
        Schema.Struct({
          related: Schema.String.annotate({
            description: 'The link to retrieve the related resource(s) in this relationship.\n',
          }),
        }),
      ),
    }),
  }),
  type: Schema.String.annotate({ description: 'The type of this resource: `tags`' }),
}).annotate({ description: 'Provides information about a tag.\n' })

export type TagResource = Schema.Schema.Type<typeof TagResourceSchema>

export const ListTagsResponseSchema = Schema.Struct({
  data: Schema.Array(TagResourceSchema).annotate({
    description: 'The list of tags returned in this response.\n',
  }),
  links: Schema.Struct({
    next: Schema.NullOr(Schema.String).annotate({
      description:
        'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
    }),
    prev: Schema.NullOr(Schema.String).annotate({
      description:
        'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
    }),
  }),
}).annotate({
  description:
    'Successful response to get all tags. This returns a paginated list of\ntags, which can be scrolled by following the `prev` and `next` links if\npresent.\n',
})

export type ListTagsResponse = Schema.Schema.Type<typeof ListTagsResponseSchema>

export const ListTransactionsResponseSchema = Schema.Struct({
  data: Schema.Array(TransactionResourceSchema).annotate({
    description: 'The list of transactions returned in this response.\n',
  }),
  links: Schema.Struct({
    next: Schema.NullOr(Schema.String).annotate({
      description:
        'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
    }),
    prev: Schema.NullOr(Schema.String).annotate({
      description:
        'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
    }),
  }),
}).annotate({
  description:
    'Successful response to get all transactions. This returns a paginated\nlist of transactions, which can be scrolled by following the `prev` and\n`next` links if present.\n',
})

export type ListTransactionsResponse = Schema.Schema.Type<typeof ListTransactionsResponseSchema>

export const WebhookDeliveryStatusEnumSchema = Schema.Literals([
  'DELIVERED',
  'UNDELIVERABLE',
  'BAD_RESPONSE_CODE',
]).annotate({
  description:
    'Specifies the nature of the success or failure of a webhook delivery\nattempt to the subscribed webhook URL. The currently returned values are\ndescribed below:\n\n- **`DELIVERED`**: The event was delivered to the webhook URL\n  successfully and a `200` response was received.\n- **`UNDELIVERABLE`**: The webhook URL was not reachable, or timed out.\n- **`BAD_RESPONSE_CODE`**: The event was delivered to the webhook URL\n  but a non-`200` response was received.\n',
})

export type WebhookDeliveryStatusEnum = Schema.Schema.Type<typeof WebhookDeliveryStatusEnumSchema>

export const WebhookDeliveryLogResourceSchema = Schema.Struct({
  attributes: Schema.Struct({
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date-time at which this log entry was created.\n' }),
    deliveryStatus: WebhookDeliveryStatusEnumSchema.annotate({
      description: 'The success or failure status of this delivery attempt.\n',
    }),
    request: Schema.Struct({
      body: Schema.String.annotate({
        description: 'The payload that was sent in the request body.\n',
      }),
    }).annotate({
      description: 'Information about the request that was sent to the webhook URL.\n',
    }),
    response: Schema.NullOr(
      Schema.Struct({
        body: Schema.String.annotate({
          description: 'The payload that was received in the response body.\n',
        }),
        statusCode: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The HTTP status code received in the response.\n',
        }),
      }),
    ).annotate({
      description: 'Information about the response that was received from the webhook URL.\n',
    }),
  }),
  id: Schema.String.annotate({ description: 'The unique identifier for this log entry.\n' }),
  relationships: Schema.Struct({
    webhookEvent: Schema.Struct({
      data: Schema.Struct({
        id: Schema.String.annotate({
          description: 'The unique identifier of the resource within its type.\n',
        }),
        type: Schema.String.annotate({
          description: 'The type of this resource: `webhook-events`',
        }),
      }),
    }),
  }),
  type: Schema.String.annotate({
    description: 'The type of this resource: `webhook-delivery-logs`',
  }),
}).annotate({
  description:
    'Provides historical webhook event delivery information for analysis and\ndebugging purposes.\n',
})

export type WebhookDeliveryLogResource = Schema.Schema.Type<typeof WebhookDeliveryLogResourceSchema>

export const ListWebhookDeliveryLogsResponseSchema = Schema.Struct({
  data: Schema.Array(WebhookDeliveryLogResourceSchema).annotate({
    description: 'The list of delivery logs returned in this response.\n',
  }),
  links: Schema.Struct({
    next: Schema.NullOr(Schema.String).annotate({
      description:
        'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
    }),
    prev: Schema.NullOr(Schema.String).annotate({
      description:
        'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
    }),
  }),
}).annotate({
  description:
    'Successful response to get all delivery logs for a webhook. This returns\na paginated list of delivery logs, which can be scrolled by following the\n`next` and `prev` links if present.\n',
})

export type ListWebhookDeliveryLogsResponse = Schema.Schema.Type<
  typeof ListWebhookDeliveryLogsResponseSchema
>

export const ListWebhooksResponseSchema = Schema.Struct({
  data: Schema.Array(WebhookResourceSchema).annotate({
    description: 'The list of webhooks returned in this response.\n',
  }),
  links: Schema.Struct({
    next: Schema.NullOr(Schema.String).annotate({
      description:
        'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
    }),
    prev: Schema.NullOr(Schema.String).annotate({
      description:
        'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
    }),
  }),
}).annotate({
  description:
    'Successful response to get all webhooks. This returns a paginated list of\nwebhooks, which can be scrolled by following the `prev` and `next` links\nif present.\n',
})

export type ListWebhooksResponse = Schema.Schema.Type<typeof ListWebhooksResponseSchema>

export const PingResponseSchema = Schema.Struct({
  meta: Schema.Struct({
    id: Schema.String.annotate({
      description: 'The unique identifier of the authenticated customer.\n',
    }),
    statusEmoji: Schema.String.annotate({
      description: 'A cute emoji that represents the response status.\n',
    }),
  }),
}).annotate({ description: 'Basic ping response to verify authentication.\n' })

export type PingResponse = Schema.Schema.Type<typeof PingResponseSchema>

export const TagInputResourceIdentifierSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The label of the tag, which also acts as the tag’s unique identifier.\n',
  }),
  type: Schema.String.annotate({ description: 'The type of this resource: `tags`' }),
}).annotate({ description: 'Uniquely identifies a single tag in the API.\n' })

export type TagInputResourceIdentifier = Schema.Schema.Type<typeof TagInputResourceIdentifierSchema>

export const UpdateTransactionCategoryRequestSchema = Schema.Struct({
  data: Schema.NullOr(CategoryInputResourceIdentifierSchema).annotate({
    description:
      'The category to set on the transaction. Set this entire key to `null`\nde-categorize a transaction.\n',
  }),
}).annotate({ description: 'Request to update the category associated with a transaction.\n' })

export type UpdateTransactionCategoryRequest = Schema.Schema.Type<
  typeof UpdateTransactionCategoryRequestSchema
>

export const UpdateTransactionTagsRequestSchema = Schema.Struct({
  data: Schema.Array(TagInputResourceIdentifierSchema).annotate({
    description: 'The tags to add to or remove from the transaction.\n',
  }),
}).annotate({ description: 'Request to add or remove tags associated with a transaction.\n' })

export type UpdateTransactionTagsRequest = Schema.Schema.Type<
  typeof UpdateTransactionTagsRequestSchema
>

export const WebhookEventTypeEnumSchema = Schema.Literals([
  'TRANSACTION_CREATED',
  'TRANSACTION_SETTLED',
  'TRANSACTION_DELETED',
  'PING',
]).annotate({
  description:
    'Specifies the type of a webhook event. This can be used to determine what\naction to take in response to the event, such as which relationships to\nexpect.\n',
})

export type WebhookEventTypeEnum = Schema.Schema.Type<typeof WebhookEventTypeEnumSchema>

export const WebhookEventResourceSchema = Schema.Struct({
  attributes: Schema.Struct({
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date-time at which this event was generated.\n' }),
    eventType: WebhookEventTypeEnumSchema.annotate({
      description:
        'The type of this event. This can be used to determine what action to\ntake in response to the event.\n',
    }),
  }),
  id: Schema.String.annotate({
    description:
      'The unique identifier for this event. This will remain constant across\ndelivery retries.\n',
  }),
  relationships: Schema.Struct({
    transaction: Schema.optionalKey(
      Schema.Struct({
        data: Schema.Struct({
          id: Schema.String.annotate({
            description: 'The unique identifier of the resource within its type.\n',
          }),
          type: Schema.String.annotate({
            description: 'The type of this resource: `transactions`',
          }),
        }),
        links: Schema.optionalKey(
          Schema.Struct({
            related: Schema.String.annotate({
              description: 'The link to retrieve the related resource(s) in this relationship.\n',
            }),
          }),
        ),
      }),
    ),
    webhook: Schema.Struct({
      data: Schema.Struct({
        id: Schema.String.annotate({
          description: 'The unique identifier of the resource within its type.\n',
        }),
        type: Schema.String.annotate({ description: 'The type of this resource: `webhooks`' }),
      }),
      links: Schema.optionalKey(
        Schema.Struct({
          related: Schema.String.annotate({
            description: 'The link to retrieve the related resource(s) in this relationship.\n',
          }),
        }),
      ),
    }),
  }),
  type: Schema.String.annotate({ description: 'The type of this resource: `webhook-events`' }),
}).annotate({
  description:
    'Provides the event data used in asynchronous webhook event callbacks to\nsubscribed endpoints. Webhooks events have defined `eventType`s and may\noptionally relate to other resources within the Up API.\n',
})

export type WebhookEventResource = Schema.Schema.Type<typeof WebhookEventResourceSchema>

export const WebhookEventCallbackSchema = Schema.Struct({
  data: WebhookEventResourceSchema.annotate({
    description: 'The webhook event data sent to the subscribed webhook.\n',
  }),
}).annotate({ description: 'Asynchronous callback request used for webhook event delivery.\n' })

export type WebhookEventCallback = Schema.Schema.Type<typeof WebhookEventCallbackSchema>

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'page[size]': Schema.optionalKey(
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
      'filter[accountType]': Schema.optionalKey(AccountTypeEnumSchema),
      'filter[ownershipType]': Schema.optionalKey(OwnershipTypeEnumSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAccountsResponseSchema),
})

export const getAccountsAccountIdTransactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'page[size]': Schema.optionalKey(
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
      'filter[status]': Schema.optionalKey(TransactionStatusEnumSchema),
      'filter[since]': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'filter[until]': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'filter[category]': Schema.optionalKey(Schema.String),
      'filter[tag]': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListTransactionsResponseSchema),
})

export const getAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetAccountResponseSchema),
})

export const getCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ 'filter[parent]': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ListCategoriesResponseSchema),
})

export const getCategoriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetCategoryResponseSchema),
})

export const getTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'page[size]': Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ListTagsResponseSchema),
})

export const getTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'page[size]': Schema.optionalKey(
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
      'filter[status]': Schema.optionalKey(TransactionStatusEnumSchema),
      'filter[since]': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'filter[until]': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'filter[category]': Schema.optionalKey(Schema.String),
      'filter[tag]': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListTransactionsResponseSchema),
})

export const getTransactionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetTransactionResponseSchema),
})

export const patchTransactionsTransactionIdRelationshipsCategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateTransactionCategoryRequestSchema),
})

export const postTransactionsTransactionIdRelationshipsTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateTransactionTagsRequestSchema),
})

export const deleteTransactionsTransactionIdRelationshipsTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateTransactionTagsRequestSchema),
})

export const getUtilPingHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PingResponseSchema),
})

export const getWebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'page[size]': Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ListWebhooksResponseSchema),
})

export const postWebhooksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateWebhookRequestSchema),
  response: Schema.toStandardSchemaV1(CreateWebhookResponseSchema),
})

export const getWebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetWebhookResponseSchema),
})

export const deleteWebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getWebhooksWebhookIdLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'page[size]': Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ListWebhookDeliveryLogsResponseSchema),
})

export const postWebhooksWebhookIdPingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String })),
  response: Schema.toStandardSchemaV1(WebhookEventCallbackSchema),
})
