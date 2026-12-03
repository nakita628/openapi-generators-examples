import { Type, type Static } from 'typebox'

export const AccountTypeEnumSchema = Type.Union(
  [Type.Literal('SAVER'), Type.Literal('TRANSACTIONAL')],
  {
    ref: 'AccountTypeEnum',
    description:
      'Specifies the type of bank account. Currently returned values are `SAVER`\nand `TRANSACTIONAL`.\n',
  },
)

export type AccountTypeEnum = Static<typeof AccountTypeEnumSchema>

export const MoneyObjectSchema = Type.Object(
  {
    currencyCode: Type.String({ description: 'The ISO 4217 currency code.\n' }),
    value: Type.String({
      description:
        'The amount of money, formatted as a string in the relevant currency.\nFor example, for an Australian dollar value of $10.56, this field will\nbe `"10.56"`. The currency symbol is not included in the string.\n',
    }),
    valueInBaseUnits: Type.Integer({
      description:
        'The amount of money in the smallest denomination for the currency, as a\n64-bit integer.  For example, for an Australian dollar value of $10.56,\nthis field will be `1056`.\n',
    }),
  },
  { ref: 'MoneyObject', description: 'Provides information about a value of money.\n' },
)

export type MoneyObject = Static<typeof MoneyObjectSchema>

export const OwnershipTypeEnumSchema = Type.Union(
  [Type.Literal('INDIVIDUAL'), Type.Literal('JOINT')],
  {
    ref: 'OwnershipTypeEnum',
    description:
      'Specifies the structure under which a bank account is owned. Currently\nreturned values are `INDIVIDUAL` and `JOINT`.\n',
  },
)

export type OwnershipTypeEnum = Static<typeof OwnershipTypeEnumSchema>

export const AccountResourceSchema = Type.Object(
  {
    attributes: Type.Object({
      accountType: AccountTypeEnumSchema,
      balance: MoneyObjectSchema,
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date-time at which this account was first opened.\n',
      }),
      displayName: Type.String({
        description: 'The name associated with the account in the Up application.\n',
      }),
      ownershipType: OwnershipTypeEnumSchema,
    }),
    id: Type.String({ description: 'The unique identifier for this account.\n' }),
    links: Type.Optional(
      Type.Object({
        self: Type.String({ description: 'The canonical link to this resource within the API.\n' }),
      }),
    ),
    relationships: Type.Object({
      transactions: Type.Object({
        links: Type.Optional(
          Type.Object({
            related: Type.String({
              description: 'The link to retrieve the related resource(s) in this relationship.\n',
            }),
          }),
        ),
      }),
    }),
    type: Type.String({ description: 'The type of this resource: `accounts`' }),
  },
  { ref: 'AccountResource', description: 'Provides information about an Up bank account.\n' },
)

export type AccountResource = Static<typeof AccountResourceSchema>

export const CashbackObjectSchema = Type.Object(
  {
    amount: MoneyObjectSchema,
    description: Type.String({
      description: 'A brief description of why this cashback was paid.\n',
    }),
  },
  {
    ref: 'CashbackObject',
    description: 'Provides information about an instant reimbursement in the form of\ncashback.\n',
  },
)

export type CashbackObject = Static<typeof CashbackObjectSchema>

export const CategoryInputResourceIdentifierSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The unique identifier of the category, as returned by the `/categories`\nendpoint.\n',
    }),
    type: Type.String({ description: 'The type of this resource: `categories`' }),
  },
  {
    ref: 'CategoryInputResourceIdentifier',
    description: 'Uniquely identifies a category in the API.\n',
  },
)

export type CategoryInputResourceIdentifier = Static<typeof CategoryInputResourceIdentifierSchema>

export const CategoryResourceSchema = Type.Object(
  {
    attributes: Type.Object({
      name: Type.String({
        description: 'The name of this category as seen in the Up application.\n',
      }),
    }),
    id: Type.String({
      description:
        'The unique identifier for this category. This is a human-readable but\nURL-safe value.\n',
    }),
    links: Type.Optional(
      Type.Object({
        self: Type.String({ description: 'The canonical link to this resource within the API.\n' }),
      }),
    ),
    relationships: Type.Object({
      children: Type.Object({
        data: Type.Array(
          Type.Object({
            id: Type.String({
              description: 'The unique identifier of the resource within its type.\n',
            }),
            type: Type.String({ description: 'The type of this resource: `categories`' }),
          }),
        ),
        links: Type.Optional(
          Type.Object({
            related: Type.String({
              description: 'The link to retrieve the related resource(s) in this relationship.\n',
            }),
          }),
        ),
      }),
      parent: Type.Object({
        data: Type.Union([
          Type.Object({
            id: Type.String({
              description: 'The unique identifier of the resource within its type.\n',
            }),
            type: Type.String({ description: 'The type of this resource: `categories`' }),
          }),
          Type.Null(),
        ]),
        links: Type.Optional(
          Type.Object({
            related: Type.String({
              description: 'The link to retrieve the related resource(s) in this relationship.\n',
            }),
          }),
        ),
      }),
    }),
    type: Type.String({ description: 'The type of this resource: `categories`' }),
  },
  {
    ref: 'CategoryResource',
    description: 'Provides information about a category and its ancestry.\n',
  },
)

export type CategoryResource = Static<typeof CategoryResourceSchema>

export const WebhookInputResourceSchema = Type.Object(
  {
    attributes: Type.Object({
      description: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'An optional description for this webhook, up to 64 characters in\nlength.\n',
          }),
          Type.Null(),
        ]),
      ),
      url: Type.String({
        format: 'uri',
        description:
          'The URL that this webhook should post events to. This must be a valid\nHTTP or HTTPS URL that does not exceed 300 characters in length.\n',
      }),
    }),
  },
  {
    ref: 'WebhookInputResource',
    description: 'Represents a webhook specified as request input.\n',
  },
)

export type WebhookInputResource = Static<typeof WebhookInputResourceSchema>

export const CreateWebhookRequestSchema = Type.Object(
  { data: WebhookInputResourceSchema },
  {
    ref: 'CreateWebhookRequest',
    description:
      'Request to create a new webhook. This currently only requires a `url`\nattribute.\n',
  },
)

export type CreateWebhookRequest = Static<typeof CreateWebhookRequestSchema>

export const WebhookResourceSchema = Type.Object(
  {
    attributes: Type.Object({
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date-time at which this webhook was created.\n',
      }),
      description: Type.Union([
        Type.String({
          description:
            'An optional description that was provided at the time the webhook was\ncreated.\n',
        }),
        Type.Null(),
      ]),
      secretKey: Type.Optional(
        Type.String({
          description:
            'A shared secret key used to sign all webhook events sent to the\nconfigured webhook URL. This field is returned only once, upon the\ninitial creation of the webhook. If lost, create a new webhook and\ndelete this webhook.\n\nThe webhook URL receives a request with a\n`X-Up-Authenticity-Signature` header, which is the SHA-256 HMAC of\nthe entire raw request body signed using this `secretKey`. It is\nadvised to compute and check this signature to verify the\nauthenticity of requests sent to the webhook URL. See\n[Handling webhook events](#callback_post_webhookURL) for full\ndetails.\n',
        }),
      ),
      url: Type.String({
        description: 'The URL that this webhook is configured to `POST` events to.\n',
      }),
    }),
    id: Type.String({ description: 'The unique identifier for this webhook.\n' }),
    links: Type.Optional(
      Type.Object({
        self: Type.String({ description: 'The canonical link to this resource within the API.\n' }),
      }),
    ),
    relationships: Type.Object({
      logs: Type.Object({
        links: Type.Optional(
          Type.Object({
            related: Type.String({
              description: 'The link to retrieve the related resource(s) in this relationship.\n',
            }),
          }),
        ),
      }),
    }),
    type: Type.String({ description: 'The type of this resource: `webhooks`' }),
  },
  { ref: 'WebhookResource', description: 'Provides information about a webhook.\n' },
)

export type WebhookResource = Static<typeof WebhookResourceSchema>

export const CreateWebhookResponseSchema = Type.Object(
  { data: WebhookResourceSchema },
  { ref: 'CreateWebhookResponse', description: 'Successful response after creating a webhook.\n' },
)

export type CreateWebhookResponse = Static<typeof CreateWebhookResponseSchema>

export const ErrorObjectSchema = Type.Object(
  {
    detail: Type.String({
      description:
        'A detailed description of this error. This should be considered unique\nto individual occurrences of an error and subject to change. It is\nuseful for debugging purposes.\n',
    }),
    source: Type.Optional(
      Type.Object(
        {
          parameter: Type.Optional(
            Type.String({
              description:
                'If this error relates to a query parameter, the name of the\nparameter.\n',
            }),
          ),
          pointer: Type.Optional(
            Type.String({
              description:
                'If this error relates to an attribute in the request body, a\nrfc-6901 JSON pointer to the attribute.\n',
            }),
          ),
        },
        {
          description:
            'If applicable, location in the request that this error relates to. This\nmay be a parameter in the query string, or a an attribute in the\nrequest body.\n',
        },
      ),
    ),
    status: Type.String({
      description:
        'The HTTP status code associated with this error. This can also be\nobtained from the response headers. The status indicates the broad type\nof error according to HTTP semantics.\n',
    }),
    title: Type.String({
      description:
        'A short description of this error. This should be stable across\nmultiple occurrences of this type of error and typically expands on the\nreason for the status code.\n',
    }),
  },
  {
    ref: 'ErrorObject',
    description: 'Provides information about an error processing a request.\n',
  },
)

export type ErrorObject = Static<typeof ErrorObjectSchema>

export const ErrorResponseSchema = Type.Object(
  {
    errors: Type.Array(ErrorObjectSchema, {
      description: 'The list of errors returned in this response.\n',
    }),
  },
  {
    ref: 'ErrorResponse',
    description: 'Generic error response that returns one or more errors.\n',
  },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const GetAccountResponseSchema = Type.Object(
  { data: AccountResourceSchema },
  { ref: 'GetAccountResponse', description: 'Successful response to get a single account.\n' },
)

export type GetAccountResponse = Static<typeof GetAccountResponseSchema>

export const GetCategoryResponseSchema = Type.Object(
  { data: CategoryResourceSchema },
  {
    ref: 'GetCategoryResponse',
    description: 'Successful response to get a single category and its ancestry.\n',
  },
)

export type GetCategoryResponse = Static<typeof GetCategoryResponseSchema>

export const HoldInfoObjectSchema = Type.Object(
  { amount: MoneyObjectSchema, foreignAmount: Type.Union([MoneyObjectSchema, Type.Null()]) },
  {
    ref: 'HoldInfoObject',
    description:
      'Provides information about the amount at which a transaction was in the\n`HELD` status.\n',
  },
)

export type HoldInfoObject = Static<typeof HoldInfoObjectSchema>

export const RoundUpObjectSchema = Type.Object(
  { amount: MoneyObjectSchema, boostPortion: Type.Union([MoneyObjectSchema, Type.Null()]) },
  {
    ref: 'RoundUpObject',
    description:
      'Provides information about how a Round Up was applied, such as whether or\nnot a boost was included in the Round Up.\n',
  },
)

export type RoundUpObject = Static<typeof RoundUpObjectSchema>

export const TransactionStatusEnumSchema = Type.Union(
  [Type.Literal('HELD'), Type.Literal('SETTLED')],
  {
    ref: 'TransactionStatusEnum',
    description:
      'Specifies which stage of processing a transaction is currently at.\nCurrently returned values are `HELD` and `SETTLED`. When a transaction is\nheld, its account’s `availableBalance` is affected. When a transaction is\nsettled, its account’s `currentBalance` is affected.\n',
  },
)

export type TransactionStatusEnum = Static<typeof TransactionStatusEnumSchema>

export const TransactionResourceSchema = Type.Object(
  {
    attributes: Type.Object({
      amount: MoneyObjectSchema,
      cashback: Type.Union([CashbackObjectSchema, Type.Null()]),
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date-time at which this transaction was first encountered.\n',
      }),
      description: Type.String({
        description:
          'A short description for this transaction. Usually the merchant name\nfor purchases.\n',
      }),
      foreignAmount: Type.Union([MoneyObjectSchema, Type.Null()]),
      holdInfo: Type.Union([HoldInfoObjectSchema, Type.Null()]),
      isCategorizable: Type.Boolean({
        description:
          'Boolean flag set to true on transactions that support the use of\ncategories.\n',
      }),
      message: Type.Union([
        Type.String({
          description:
            'Attached message for this transaction, such as a payment message, or a\ntransfer note.\n',
        }),
        Type.Null(),
      ]),
      rawText: Type.Union([
        Type.String({
          description:
            'The original, unprocessed text of the transaction. This is often not\na perfect indicator of the actual merchant, but it is useful for\nreconciliation purposes in some cases.\n',
        }),
        Type.Null(),
      ]),
      roundUp: Type.Union([RoundUpObjectSchema, Type.Null()]),
      settledAt: Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date-time at which this transaction settled. This field will be\n`null` for transactions that are currently in the `HELD` status.\n',
        }),
        Type.Null(),
      ]),
      status: TransactionStatusEnumSchema,
    }),
    id: Type.String({ description: 'The unique identifier for this transaction.\n' }),
    links: Type.Optional(
      Type.Object({
        self: Type.String({ description: 'The canonical link to this resource within the API.\n' }),
      }),
    ),
    relationships: Type.Object({
      account: Type.Object({
        data: Type.Object({
          id: Type.String({
            description: 'The unique identifier of the resource within its type.\n',
          }),
          type: Type.String({ description: 'The type of this resource: `accounts`' }),
        }),
        links: Type.Optional(
          Type.Object({
            related: Type.String({
              description: 'The link to retrieve the related resource(s) in this relationship.\n',
            }),
          }),
        ),
      }),
      category: Type.Object({
        data: Type.Union([
          Type.Object({
            id: Type.String({
              description: 'The unique identifier of the resource within its type.\n',
            }),
            type: Type.String({ description: 'The type of this resource: `categories`' }),
          }),
          Type.Null(),
        ]),
        links: Type.Optional(
          Type.Object({
            related: Type.Optional(
              Type.String({
                description: 'The link to retrieve the related resource(s) in this relationship.\n',
              }),
            ),
            self: Type.String({
              description:
                'The link to retrieve or modify linkage between this resources and the\nrelated resource(s) in this relationship.\n',
            }),
          }),
        ),
      }),
      parentCategory: Type.Object({
        data: Type.Union([
          Type.Object({
            id: Type.String({
              description: 'The unique identifier of the resource within its type.\n',
            }),
            type: Type.String({ description: 'The type of this resource: `categories`' }),
          }),
          Type.Null(),
        ]),
        links: Type.Optional(
          Type.Object({
            related: Type.String({
              description: 'The link to retrieve the related resource(s) in this relationship.\n',
            }),
          }),
        ),
      }),
      tags: Type.Object({
        data: Type.Array(
          Type.Object({
            id: Type.String({
              description:
                'The label of the tag, which also acts as the tag’s unique identifier.\n',
            }),
            type: Type.String({ description: 'The type of this resource: `tags`' }),
          }),
        ),
        links: Type.Optional(
          Type.Object({
            self: Type.String({
              description:
                'The link to retrieve or modify linkage between this resources and the\nrelated resource(s) in this relationship.\n',
            }),
          }),
        ),
      }),
      transferAccount: Type.Object(
        {
          data: Type.Union([
            Type.Object({
              id: Type.String({
                description: 'The unique identifier of the resource within its type.\n',
              }),
              type: Type.String({ description: 'The type of this resource: `accounts`' }),
            }),
            Type.Null(),
          ]),
          links: Type.Optional(
            Type.Object({
              related: Type.String({
                description: 'The link to retrieve the related resource(s) in this relationship.\n',
              }),
            }),
          ),
        },
        {
          description:
            'If this transaction is a transfer between accounts, this relationship\nwill contain the account the transaction went to/came from. The\n`amount` field can be used to determine the direction of the transfer.\n',
        },
      ),
    }),
    type: Type.String({ description: 'The type of this resource: `transactions`' }),
  },
  { ref: 'TransactionResource' },
)

export type TransactionResource = Static<typeof TransactionResourceSchema>

export const GetTransactionResponseSchema = Type.Object(
  { data: TransactionResourceSchema },
  {
    ref: 'GetTransactionResponse',
    description: 'Successful response to get a single transaction.\n',
  },
)

export type GetTransactionResponse = Static<typeof GetTransactionResponseSchema>

export const GetWebhookResponseSchema = Type.Object(
  { data: WebhookResourceSchema },
  { ref: 'GetWebhookResponse', description: 'Successful response to get a single webhook.\n' },
)

export type GetWebhookResponse = Static<typeof GetWebhookResponseSchema>

export const ListAccountsResponseSchema = Type.Object(
  {
    data: Type.Array(AccountResourceSchema, {
      description: 'The list of accounts returned in this response.\n',
    }),
    links: Type.Object({
      next: Type.Union([
        Type.String({
          description:
            'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
        }),
        Type.Null(),
      ]),
      prev: Type.Union([
        Type.String({
          description:
            'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
        }),
        Type.Null(),
      ]),
    }),
  },
  {
    ref: 'ListAccountsResponse',
    description:
      'Successful response to get all accounts. This returns a paginated list of\naccounts, which can be scrolled by following the `prev` and `next` links\nif present.\n',
  },
)

export type ListAccountsResponse = Static<typeof ListAccountsResponseSchema>

export const ListCategoriesResponseSchema = Type.Object(
  {
    data: Type.Array(CategoryResourceSchema, {
      description: 'The list of categories returned in this response.\n',
    }),
  },
  {
    ref: 'ListCategoriesResponse',
    description:
      'Successful response to get all categories and their ancestry. The\nreturned list is not paginated.\n',
  },
)

export type ListCategoriesResponse = Static<typeof ListCategoriesResponseSchema>

export const TagResourceSchema = Type.Object(
  {
    id: Type.String({
      description: 'The label of the tag, which also acts as the tag’s unique identifier.\n',
    }),
    relationships: Type.Object({
      transactions: Type.Object({
        links: Type.Optional(
          Type.Object({
            related: Type.String({
              description: 'The link to retrieve the related resource(s) in this relationship.\n',
            }),
          }),
        ),
      }),
    }),
    type: Type.String({ description: 'The type of this resource: `tags`' }),
  },
  { ref: 'TagResource', description: 'Provides information about a tag.\n' },
)

export type TagResource = Static<typeof TagResourceSchema>

export const ListTagsResponseSchema = Type.Object(
  {
    data: Type.Array(TagResourceSchema, {
      description: 'The list of tags returned in this response.\n',
    }),
    links: Type.Object({
      next: Type.Union([
        Type.String({
          description:
            'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
        }),
        Type.Null(),
      ]),
      prev: Type.Union([
        Type.String({
          description:
            'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
        }),
        Type.Null(),
      ]),
    }),
  },
  {
    ref: 'ListTagsResponse',
    description:
      'Successful response to get all tags. This returns a paginated list of\ntags, which can be scrolled by following the `prev` and `next` links if\npresent.\n',
  },
)

export type ListTagsResponse = Static<typeof ListTagsResponseSchema>

export const ListTransactionsResponseSchema = Type.Object(
  {
    data: Type.Array(TransactionResourceSchema, {
      description: 'The list of transactions returned in this response.\n',
    }),
    links: Type.Object({
      next: Type.Union([
        Type.String({
          description:
            'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
        }),
        Type.Null(),
      ]),
      prev: Type.Union([
        Type.String({
          description:
            'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
        }),
        Type.Null(),
      ]),
    }),
  },
  {
    ref: 'ListTransactionsResponse',
    description:
      'Successful response to get all transactions. This returns a paginated\nlist of transactions, which can be scrolled by following the `prev` and\n`next` links if present.\n',
  },
)

export type ListTransactionsResponse = Static<typeof ListTransactionsResponseSchema>

export const WebhookDeliveryStatusEnumSchema = Type.Union(
  [Type.Literal('DELIVERED'), Type.Literal('UNDELIVERABLE'), Type.Literal('BAD_RESPONSE_CODE')],
  {
    ref: 'WebhookDeliveryStatusEnum',
    description:
      'Specifies the nature of the success or failure of a webhook delivery\nattempt to the subscribed webhook URL. The currently returned values are\ndescribed below:\n\n- **`DELIVERED`**: The event was delivered to the webhook URL\n  successfully and a `200` response was received.\n- **`UNDELIVERABLE`**: The webhook URL was not reachable, or timed out.\n- **`BAD_RESPONSE_CODE`**: The event was delivered to the webhook URL\n  but a non-`200` response was received.\n',
  },
)

export type WebhookDeliveryStatusEnum = Static<typeof WebhookDeliveryStatusEnumSchema>

export const WebhookDeliveryLogResourceSchema = Type.Object(
  {
    attributes: Type.Object({
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date-time at which this log entry was created.\n',
      }),
      deliveryStatus: WebhookDeliveryStatusEnumSchema,
      request: Type.Object(
        { body: Type.String({ description: 'The payload that was sent in the request body.\n' }) },
        { description: 'Information about the request that was sent to the webhook URL.\n' },
      ),
      response: Type.Union([
        Type.Object(
          {
            body: Type.String({
              description: 'The payload that was received in the response body.\n',
            }),
            statusCode: Type.Integer({
              description: 'The HTTP status code received in the response.\n',
            }),
          },
          {
            description: 'Information about the response that was received from the webhook URL.\n',
          },
        ),
        Type.Null(),
      ]),
    }),
    id: Type.String({ description: 'The unique identifier for this log entry.\n' }),
    relationships: Type.Object({
      webhookEvent: Type.Object({
        data: Type.Object({
          id: Type.String({
            description: 'The unique identifier of the resource within its type.\n',
          }),
          type: Type.String({ description: 'The type of this resource: `webhook-events`' }),
        }),
      }),
    }),
    type: Type.String({ description: 'The type of this resource: `webhook-delivery-logs`' }),
  },
  {
    ref: 'WebhookDeliveryLogResource',
    description:
      'Provides historical webhook event delivery information for analysis and\ndebugging purposes.\n',
  },
)

export type WebhookDeliveryLogResource = Static<typeof WebhookDeliveryLogResourceSchema>

export const ListWebhookDeliveryLogsResponseSchema = Type.Object(
  {
    data: Type.Array(WebhookDeliveryLogResourceSchema, {
      description: 'The list of delivery logs returned in this response.\n',
    }),
    links: Type.Object({
      next: Type.Union([
        Type.String({
          description:
            'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
        }),
        Type.Null(),
      ]),
      prev: Type.Union([
        Type.String({
          description:
            'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
        }),
        Type.Null(),
      ]),
    }),
  },
  {
    ref: 'ListWebhookDeliveryLogsResponse',
    description:
      'Successful response to get all delivery logs for a webhook. This returns\na paginated list of delivery logs, which can be scrolled by following the\n`next` and `prev` links if present.\n',
  },
)

export type ListWebhookDeliveryLogsResponse = Static<typeof ListWebhookDeliveryLogsResponseSchema>

export const ListWebhooksResponseSchema = Type.Object(
  {
    data: Type.Array(WebhookResourceSchema, {
      description: 'The list of webhooks returned in this response.\n',
    }),
    links: Type.Object({
      next: Type.Union([
        Type.String({
          description:
            'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
        }),
        Type.Null(),
      ]),
      prev: Type.Union([
        Type.String({
          description:
            'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
        }),
        Type.Null(),
      ]),
    }),
  },
  {
    ref: 'ListWebhooksResponse',
    description:
      'Successful response to get all webhooks. This returns a paginated list of\nwebhooks, which can be scrolled by following the `prev` and `next` links\nif present.\n',
  },
)

export type ListWebhooksResponse = Static<typeof ListWebhooksResponseSchema>

export const PingResponseSchema = Type.Object(
  {
    meta: Type.Object({
      id: Type.String({ description: 'The unique identifier of the authenticated customer.\n' }),
      statusEmoji: Type.String({
        description: 'A cute emoji that represents the response status.\n',
      }),
    }),
  },
  { ref: 'PingResponse', description: 'Basic ping response to verify authentication.\n' },
)

export type PingResponse = Static<typeof PingResponseSchema>

export const TagInputResourceIdentifierSchema = Type.Object(
  {
    id: Type.String({
      description: 'The label of the tag, which also acts as the tag’s unique identifier.\n',
    }),
    type: Type.String({ description: 'The type of this resource: `tags`' }),
  },
  {
    ref: 'TagInputResourceIdentifier',
    description: 'Uniquely identifies a single tag in the API.\n',
  },
)

export type TagInputResourceIdentifier = Static<typeof TagInputResourceIdentifierSchema>

export const UpdateTransactionCategoryRequestSchema = Type.Object(
  { data: Type.Union([CategoryInputResourceIdentifierSchema, Type.Null()]) },
  {
    ref: 'UpdateTransactionCategoryRequest',
    description: 'Request to update the category associated with a transaction.\n',
  },
)

export type UpdateTransactionCategoryRequest = Static<typeof UpdateTransactionCategoryRequestSchema>

export const UpdateTransactionTagsRequestSchema = Type.Object(
  {
    data: Type.Array(TagInputResourceIdentifierSchema, {
      description: 'The tags to add to or remove from the transaction.\n',
    }),
  },
  {
    ref: 'UpdateTransactionTagsRequest',
    description: 'Request to add or remove tags associated with a transaction.\n',
  },
)

export type UpdateTransactionTagsRequest = Static<typeof UpdateTransactionTagsRequestSchema>

export const WebhookEventTypeEnumSchema = Type.Union(
  [
    Type.Literal('TRANSACTION_CREATED'),
    Type.Literal('TRANSACTION_SETTLED'),
    Type.Literal('TRANSACTION_DELETED'),
    Type.Literal('PING'),
  ],
  {
    ref: 'WebhookEventTypeEnum',
    description:
      'Specifies the type of a webhook event. This can be used to determine what\naction to take in response to the event, such as which relationships to\nexpect.\n',
  },
)

export type WebhookEventTypeEnum = Static<typeof WebhookEventTypeEnumSchema>

export const WebhookEventResourceSchema = Type.Object(
  {
    attributes: Type.Object({
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date-time at which this event was generated.\n',
      }),
      eventType: WebhookEventTypeEnumSchema,
    }),
    id: Type.String({
      description:
        'The unique identifier for this event. This will remain constant across\ndelivery retries.\n',
    }),
    relationships: Type.Object({
      transaction: Type.Optional(
        Type.Object({
          data: Type.Object({
            id: Type.String({
              description: 'The unique identifier of the resource within its type.\n',
            }),
            type: Type.String({ description: 'The type of this resource: `transactions`' }),
          }),
          links: Type.Optional(
            Type.Object({
              related: Type.String({
                description: 'The link to retrieve the related resource(s) in this relationship.\n',
              }),
            }),
          ),
        }),
      ),
      webhook: Type.Object({
        data: Type.Object({
          id: Type.String({
            description: 'The unique identifier of the resource within its type.\n',
          }),
          type: Type.String({ description: 'The type of this resource: `webhooks`' }),
        }),
        links: Type.Optional(
          Type.Object({
            related: Type.String({
              description: 'The link to retrieve the related resource(s) in this relationship.\n',
            }),
          }),
        ),
      }),
    }),
    type: Type.String({ description: 'The type of this resource: `webhook-events`' }),
  },
  {
    ref: 'WebhookEventResource',
    description:
      'Provides the event data used in asynchronous webhook event callbacks to\nsubscribed endpoints. Webhooks events have defined `eventType`s and may\noptionally relate to other resources within the Up API.\n',
  },
)

export type WebhookEventResource = Static<typeof WebhookEventResourceSchema>

export const WebhookEventCallbackSchema = Type.Object(
  { data: WebhookEventResourceSchema },
  {
    ref: 'WebhookEventCallback',
    description: 'Asynchronous callback request used for webhook event delivery.\n',
  },
)

export type WebhookEventCallback = Static<typeof WebhookEventCallbackSchema>

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }
