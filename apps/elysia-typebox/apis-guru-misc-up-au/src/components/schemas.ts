import { t } from 'elysia'

export const AccountTypeEnumSchema = t.UnionEnum(['SAVER', 'TRANSACTIONAL'], {
  description:
    'Specifies the type of bank account. Currently returned values are `SAVER`\nand `TRANSACTIONAL`.\n',
  default: undefined,
})

export const MoneyObjectSchema = t.Object(
  {
    currencyCode: t.String({ description: 'The ISO 4217 currency code.\n' }),
    value: t.String({
      description:
        'The amount of money, formatted as a string in the relevant currency.\nFor example, for an Australian dollar value of $10.56, this field will\nbe `"10.56"`. The currency symbol is not included in the string.\n',
    }),
    valueInBaseUnits: t.Integer({
      maximum: 9007199254740991,
      description:
        'The amount of money in the smallest denomination for the currency, as a\n64-bit integer.  For example, for an Australian dollar value of $10.56,\nthis field will be `1056`.\n',
    }),
  },
  { description: 'Provides information about a value of money.\n' },
)

export const OwnershipTypeEnumSchema = t.UnionEnum(['INDIVIDUAL', 'JOINT'], {
  description:
    'Specifies the structure under which a bank account is owned. Currently\nreturned values are `INDIVIDUAL` and `JOINT`.\n',
  default: undefined,
})

export const AccountResourceSchema = t.Object(
  {
    attributes: t.Object({
      accountType: AccountTypeEnumSchema,
      balance: MoneyObjectSchema,
      createdAt: t.Date({ description: 'The date-time at which this account was first opened.\n' }),
      displayName: t.String({
        description: 'The name associated with the account in the Up application.\n',
      }),
      ownershipType: OwnershipTypeEnumSchema,
    }),
    id: t.String({ description: 'The unique identifier for this account.\n' }),
    links: t.Optional(
      t.Object({
        self: t.String({ description: 'The canonical link to this resource within the API.\n' }),
      }),
    ),
    relationships: t.Object({
      transactions: t.Object({
        links: t.Optional(
          t.Object({
            related: t.String({
              description: 'The link to retrieve the related resource(s) in this relationship.\n',
            }),
          }),
        ),
      }),
    }),
    type: t.String({ description: 'The type of this resource: `accounts`' }),
  },
  { description: 'Provides information about an Up bank account.\n' },
)

export const CashbackObjectSchema = t.Object(
  {
    amount: MoneyObjectSchema,
    description: t.String({ description: 'A brief description of why this cashback was paid.\n' }),
  },
  {
    description: 'Provides information about an instant reimbursement in the form of\ncashback.\n',
  },
)

export const CategoryInputResourceIdentifierSchema = t.Object(
  {
    id: t.String({
      description:
        'The unique identifier of the category, as returned by the `/categories`\nendpoint.\n',
    }),
    type: t.String({ description: 'The type of this resource: `categories`' }),
  },
  { description: 'Uniquely identifies a category in the API.\n' },
)

export const CategoryResourceSchema = t.Object(
  {
    attributes: t.Object({
      name: t.String({ description: 'The name of this category as seen in the Up application.\n' }),
    }),
    id: t.String({
      description:
        'The unique identifier for this category. This is a human-readable but\nURL-safe value.\n',
    }),
    links: t.Optional(
      t.Object({
        self: t.String({ description: 'The canonical link to this resource within the API.\n' }),
      }),
    ),
    relationships: t.Object({
      children: t.Object({
        data: t.Array(
          t.Object({
            id: t.String({
              description: 'The unique identifier of the resource within its type.\n',
            }),
            type: t.String({ description: 'The type of this resource: `categories`' }),
          }),
        ),
        links: t.Optional(
          t.Object({
            related: t.String({
              description: 'The link to retrieve the related resource(s) in this relationship.\n',
            }),
          }),
        ),
      }),
      parent: t.Object({
        data: t.Union([
          t.Object({
            id: t.String({
              description: 'The unique identifier of the resource within its type.\n',
            }),
            type: t.String({ description: 'The type of this resource: `categories`' }),
          }),
          t.Null(),
        ]),
        links: t.Optional(
          t.Object({
            related: t.String({
              description: 'The link to retrieve the related resource(s) in this relationship.\n',
            }),
          }),
        ),
      }),
    }),
    type: t.String({ description: 'The type of this resource: `categories`' }),
  },
  { description: 'Provides information about a category and its ancestry.\n' },
)

export const WebhookInputResourceSchema = t.Object(
  {
    attributes: t.Object({
      description: t.Optional(
        t.Union([
          t.String({
            description:
              'An optional description for this webhook, up to 64 characters in\nlength.\n',
          }),
          t.Null(),
        ]),
      ),
      url: t.String({
        format: 'uri',
        description:
          'The URL that this webhook should post events to. This must be a valid\nHTTP or HTTPS URL that does not exceed 300 characters in length.\n',
      }),
    }),
  },
  { description: 'Represents a webhook specified as request input.\n' },
)

export const CreateWebhookRequestSchema = t.Object(
  { data: WebhookInputResourceSchema },
  {
    description:
      'Request to create a new webhook. This currently only requires a `url`\nattribute.\n',
  },
)

export const WebhookResourceSchema = t.Object(
  {
    attributes: t.Object({
      createdAt: t.Date({ description: 'The date-time at which this webhook was created.\n' }),
      description: t.Union([
        t.String({
          description:
            'An optional description that was provided at the time the webhook was\ncreated.\n',
        }),
        t.Null(),
      ]),
      secretKey: t.Optional(
        t.String({
          description:
            'A shared secret key used to sign all webhook events sent to the\nconfigured webhook URL. This field is returned only once, upon the\ninitial creation of the webhook. If lost, create a new webhook and\ndelete this webhook.\n\nThe webhook URL receives a request with a\n`X-Up-Authenticity-Signature` header, which is the SHA-256 HMAC of\nthe entire raw request body signed using this `secretKey`. It is\nadvised to compute and check this signature to verify the\nauthenticity of requests sent to the webhook URL. See\n[Handling webhook events](#callback_post_webhookURL) for full\ndetails.\n',
        }),
      ),
      url: t.String({
        description: 'The URL that this webhook is configured to `POST` events to.\n',
      }),
    }),
    id: t.String({ description: 'The unique identifier for this webhook.\n' }),
    links: t.Optional(
      t.Object({
        self: t.String({ description: 'The canonical link to this resource within the API.\n' }),
      }),
    ),
    relationships: t.Object({
      logs: t.Object({
        links: t.Optional(
          t.Object({
            related: t.String({
              description: 'The link to retrieve the related resource(s) in this relationship.\n',
            }),
          }),
        ),
      }),
    }),
    type: t.String({ description: 'The type of this resource: `webhooks`' }),
  },
  { description: 'Provides information about a webhook.\n' },
)

export const CreateWebhookResponseSchema = t.Object(
  { data: WebhookResourceSchema },
  { description: 'Successful response after creating a webhook.\n' },
)

export const ErrorObjectSchema = t.Object(
  {
    detail: t.String({
      description:
        'A detailed description of this error. This should be considered unique\nto individual occurrences of an error and subject to change. It is\nuseful for debugging purposes.\n',
    }),
    source: t.Optional(
      t.Object(
        {
          parameter: t.Optional(
            t.String({
              description:
                'If this error relates to a query parameter, the name of the\nparameter.\n',
            }),
          ),
          pointer: t.Optional(
            t.String({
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
    status: t.String({
      description:
        'The HTTP status code associated with this error. This can also be\nobtained from the response headers. The status indicates the broad type\nof error according to HTTP semantics.\n',
    }),
    title: t.String({
      description:
        'A short description of this error. This should be stable across\nmultiple occurrences of this type of error and typically expands on the\nreason for the status code.\n',
    }),
  },
  { description: 'Provides information about an error processing a request.\n' },
)

export const ErrorResponseSchema = t.Object(
  {
    errors: t.Array(ErrorObjectSchema, {
      description: 'The list of errors returned in this response.\n',
    }),
  },
  { description: 'Generic error response that returns one or more errors.\n' },
)

export const GetAccountResponseSchema = t.Object(
  { data: AccountResourceSchema },
  { description: 'Successful response to get a single account.\n' },
)

export const GetCategoryResponseSchema = t.Object(
  { data: CategoryResourceSchema },
  { description: 'Successful response to get a single category and its ancestry.\n' },
)

export const HoldInfoObjectSchema = t.Object(
  { amount: MoneyObjectSchema, foreignAmount: t.Union([MoneyObjectSchema, t.Null()]) },
  {
    description:
      'Provides information about the amount at which a transaction was in the\n`HELD` status.\n',
  },
)

export const RoundUpObjectSchema = t.Object(
  { amount: MoneyObjectSchema, boostPortion: t.Union([MoneyObjectSchema, t.Null()]) },
  {
    description:
      'Provides information about how a Round Up was applied, such as whether or\nnot a boost was included in the Round Up.\n',
  },
)

export const TransactionStatusEnumSchema = t.UnionEnum(['HELD', 'SETTLED'], {
  description:
    'Specifies which stage of processing a transaction is currently at.\nCurrently returned values are `HELD` and `SETTLED`. When a transaction is\nheld, its account’s `availableBalance` is affected. When a transaction is\nsettled, its account’s `currentBalance` is affected.\n',
  default: undefined,
})

export const TransactionResourceSchema = t.Object({
  attributes: t.Object({
    amount: MoneyObjectSchema,
    cashback: t.Union([CashbackObjectSchema, t.Null()]),
    createdAt: t.Date({
      description: 'The date-time at which this transaction was first encountered.\n',
    }),
    description: t.String({
      description:
        'A short description for this transaction. Usually the merchant name\nfor purchases.\n',
    }),
    foreignAmount: t.Union([MoneyObjectSchema, t.Null()]),
    holdInfo: t.Union([HoldInfoObjectSchema, t.Null()]),
    isCategorizable: t.Boolean({
      description:
        'Boolean flag set to true on transactions that support the use of\ncategories.\n',
    }),
    message: t.Union([
      t.String({
        description:
          'Attached message for this transaction, such as a payment message, or a\ntransfer note.\n',
      }),
      t.Null(),
    ]),
    rawText: t.Union([
      t.String({
        description:
          'The original, unprocessed text of the transaction. This is often not\na perfect indicator of the actual merchant, but it is useful for\nreconciliation purposes in some cases.\n',
      }),
      t.Null(),
    ]),
    roundUp: t.Union([RoundUpObjectSchema, t.Null()]),
    settledAt: t.Union([
      t.Date({
        description:
          'The date-time at which this transaction settled. This field will be\n`null` for transactions that are currently in the `HELD` status.\n',
      }),
      t.Null(),
    ]),
    status: TransactionStatusEnumSchema,
  }),
  id: t.String({ description: 'The unique identifier for this transaction.\n' }),
  links: t.Optional(
    t.Object({
      self: t.String({ description: 'The canonical link to this resource within the API.\n' }),
    }),
  ),
  relationships: t.Object({
    account: t.Object({
      data: t.Object({
        id: t.String({ description: 'The unique identifier of the resource within its type.\n' }),
        type: t.String({ description: 'The type of this resource: `accounts`' }),
      }),
      links: t.Optional(
        t.Object({
          related: t.String({
            description: 'The link to retrieve the related resource(s) in this relationship.\n',
          }),
        }),
      ),
    }),
    category: t.Object({
      data: t.Union([
        t.Object({
          id: t.String({ description: 'The unique identifier of the resource within its type.\n' }),
          type: t.String({ description: 'The type of this resource: `categories`' }),
        }),
        t.Null(),
      ]),
      links: t.Optional(
        t.Object({
          related: t.Optional(
            t.String({
              description: 'The link to retrieve the related resource(s) in this relationship.\n',
            }),
          ),
          self: t.String({
            description:
              'The link to retrieve or modify linkage between this resources and the\nrelated resource(s) in this relationship.\n',
          }),
        }),
      ),
    }),
    parentCategory: t.Object({
      data: t.Union([
        t.Object({
          id: t.String({ description: 'The unique identifier of the resource within its type.\n' }),
          type: t.String({ description: 'The type of this resource: `categories`' }),
        }),
        t.Null(),
      ]),
      links: t.Optional(
        t.Object({
          related: t.String({
            description: 'The link to retrieve the related resource(s) in this relationship.\n',
          }),
        }),
      ),
    }),
    tags: t.Object({
      data: t.Array(
        t.Object({
          id: t.String({
            description: 'The label of the tag, which also acts as the tag’s unique identifier.\n',
          }),
          type: t.String({ description: 'The type of this resource: `tags`' }),
        }),
      ),
      links: t.Optional(
        t.Object({
          self: t.String({
            description:
              'The link to retrieve or modify linkage between this resources and the\nrelated resource(s) in this relationship.\n',
          }),
        }),
      ),
    }),
    transferAccount: t.Object(
      {
        data: t.Union([
          t.Object({
            id: t.String({
              description: 'The unique identifier of the resource within its type.\n',
            }),
            type: t.String({ description: 'The type of this resource: `accounts`' }),
          }),
          t.Null(),
        ]),
        links: t.Optional(
          t.Object({
            related: t.String({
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
  type: t.String({ description: 'The type of this resource: `transactions`' }),
})

export const GetTransactionResponseSchema = t.Object(
  { data: TransactionResourceSchema },
  { description: 'Successful response to get a single transaction.\n' },
)

export const GetWebhookResponseSchema = t.Object(
  { data: WebhookResourceSchema },
  { description: 'Successful response to get a single webhook.\n' },
)

export const ListAccountsResponseSchema = t.Object(
  {
    data: t.Array(AccountResourceSchema, {
      description: 'The list of accounts returned in this response.\n',
    }),
    links: t.Object({
      next: t.Union([
        t.String({
          description:
            'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
        }),
        t.Null(),
      ]),
      prev: t.Union([
        t.String({
          description:
            'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
        }),
        t.Null(),
      ]),
    }),
  },
  {
    description:
      'Successful response to get all accounts. This returns a paginated list of\naccounts, which can be scrolled by following the `prev` and `next` links\nif present.\n',
  },
)

export const ListCategoriesResponseSchema = t.Object(
  {
    data: t.Array(CategoryResourceSchema, {
      description: 'The list of categories returned in this response.\n',
    }),
  },
  {
    description:
      'Successful response to get all categories and their ancestry. The\nreturned list is not paginated.\n',
  },
)

export const TagResourceSchema = t.Object(
  {
    id: t.String({
      description: 'The label of the tag, which also acts as the tag’s unique identifier.\n',
    }),
    relationships: t.Object({
      transactions: t.Object({
        links: t.Optional(
          t.Object({
            related: t.String({
              description: 'The link to retrieve the related resource(s) in this relationship.\n',
            }),
          }),
        ),
      }),
    }),
    type: t.String({ description: 'The type of this resource: `tags`' }),
  },
  { description: 'Provides information about a tag.\n' },
)

export const ListTagsResponseSchema = t.Object(
  {
    data: t.Array(TagResourceSchema, {
      description: 'The list of tags returned in this response.\n',
    }),
    links: t.Object({
      next: t.Union([
        t.String({
          description:
            'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
        }),
        t.Null(),
      ]),
      prev: t.Union([
        t.String({
          description:
            'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
        }),
        t.Null(),
      ]),
    }),
  },
  {
    description:
      'Successful response to get all tags. This returns a paginated list of\ntags, which can be scrolled by following the `prev` and `next` links if\npresent.\n',
  },
)

export const ListTransactionsResponseSchema = t.Object(
  {
    data: t.Array(TransactionResourceSchema, {
      description: 'The list of transactions returned in this response.\n',
    }),
    links: t.Object({
      next: t.Union([
        t.String({
          description:
            'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
        }),
        t.Null(),
      ]),
      prev: t.Union([
        t.String({
          description:
            'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
        }),
        t.Null(),
      ]),
    }),
  },
  {
    description:
      'Successful response to get all transactions. This returns a paginated\nlist of transactions, which can be scrolled by following the `prev` and\n`next` links if present.\n',
  },
)

export const WebhookDeliveryStatusEnumSchema = t.UnionEnum(
  ['DELIVERED', 'UNDELIVERABLE', 'BAD_RESPONSE_CODE'],
  {
    description:
      'Specifies the nature of the success or failure of a webhook delivery\nattempt to the subscribed webhook URL. The currently returned values are\ndescribed below:\n\n- **`DELIVERED`**: The event was delivered to the webhook URL\n  successfully and a `200` response was received.\n- **`UNDELIVERABLE`**: The webhook URL was not reachable, or timed out.\n- **`BAD_RESPONSE_CODE`**: The event was delivered to the webhook URL\n  but a non-`200` response was received.\n',
    default: undefined,
  },
)

export const WebhookDeliveryLogResourceSchema = t.Object(
  {
    attributes: t.Object({
      createdAt: t.Date({ description: 'The date-time at which this log entry was created.\n' }),
      deliveryStatus: WebhookDeliveryStatusEnumSchema,
      request: t.Object(
        { body: t.String({ description: 'The payload that was sent in the request body.\n' }) },
        { description: 'Information about the request that was sent to the webhook URL.\n' },
      ),
      response: t.Union([
        t.Object(
          {
            body: t.String({
              description: 'The payload that was received in the response body.\n',
            }),
            statusCode: t.Integer({
              maximum: 9007199254740991,
              description: 'The HTTP status code received in the response.\n',
            }),
          },
          {
            description: 'Information about the response that was received from the webhook URL.\n',
          },
        ),
        t.Null(),
      ]),
    }),
    id: t.String({ description: 'The unique identifier for this log entry.\n' }),
    relationships: t.Object({
      webhookEvent: t.Object({
        data: t.Object({
          id: t.String({ description: 'The unique identifier of the resource within its type.\n' }),
          type: t.String({ description: 'The type of this resource: `webhook-events`' }),
        }),
      }),
    }),
    type: t.String({ description: 'The type of this resource: `webhook-delivery-logs`' }),
  },
  {
    description:
      'Provides historical webhook event delivery information for analysis and\ndebugging purposes.\n',
  },
)

export const ListWebhookDeliveryLogsResponseSchema = t.Object(
  {
    data: t.Array(WebhookDeliveryLogResourceSchema, {
      description: 'The list of delivery logs returned in this response.\n',
    }),
    links: t.Object({
      next: t.Union([
        t.String({
          description:
            'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
        }),
        t.Null(),
      ]),
      prev: t.Union([
        t.String({
          description:
            'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
        }),
        t.Null(),
      ]),
    }),
  },
  {
    description:
      'Successful response to get all delivery logs for a webhook. This returns\na paginated list of delivery logs, which can be scrolled by following the\n`next` and `prev` links if present.\n',
  },
)

export const ListWebhooksResponseSchema = t.Object(
  {
    data: t.Array(WebhookResourceSchema, {
      description: 'The list of webhooks returned in this response.\n',
    }),
    links: t.Object({
      next: t.Union([
        t.String({
          description:
            'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
        }),
        t.Null(),
      ]),
      prev: t.Union([
        t.String({
          description:
            'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
        }),
        t.Null(),
      ]),
    }),
  },
  {
    description:
      'Successful response to get all webhooks. This returns a paginated list of\nwebhooks, which can be scrolled by following the `prev` and `next` links\nif present.\n',
  },
)

export const PingResponseSchema = t.Object(
  {
    meta: t.Object({
      id: t.String({ description: 'The unique identifier of the authenticated customer.\n' }),
      statusEmoji: t.String({ description: 'A cute emoji that represents the response status.\n' }),
    }),
  },
  { description: 'Basic ping response to verify authentication.\n' },
)

export const TagInputResourceIdentifierSchema = t.Object(
  {
    id: t.String({
      description: 'The label of the tag, which also acts as the tag’s unique identifier.\n',
    }),
    type: t.String({ description: 'The type of this resource: `tags`' }),
  },
  { description: 'Uniquely identifies a single tag in the API.\n' },
)

export const UpdateTransactionCategoryRequestSchema = t.Object(
  { data: t.Union([CategoryInputResourceIdentifierSchema, t.Null()]) },
  { description: 'Request to update the category associated with a transaction.\n' },
)

export const UpdateTransactionTagsRequestSchema = t.Object(
  {
    data: t.Array(TagInputResourceIdentifierSchema, {
      description: 'The tags to add to or remove from the transaction.\n',
    }),
  },
  { description: 'Request to add or remove tags associated with a transaction.\n' },
)

export const WebhookEventTypeEnumSchema = t.UnionEnum(
  ['TRANSACTION_CREATED', 'TRANSACTION_SETTLED', 'TRANSACTION_DELETED', 'PING'],
  {
    description:
      'Specifies the type of a webhook event. This can be used to determine what\naction to take in response to the event, such as which relationships to\nexpect.\n',
    default: undefined,
  },
)

export const WebhookEventResourceSchema = t.Object(
  {
    attributes: t.Object({
      createdAt: t.Date({ description: 'The date-time at which this event was generated.\n' }),
      eventType: WebhookEventTypeEnumSchema,
    }),
    id: t.String({
      description:
        'The unique identifier for this event. This will remain constant across\ndelivery retries.\n',
    }),
    relationships: t.Object({
      transaction: t.Optional(
        t.Object({
          data: t.Object({
            id: t.String({
              description: 'The unique identifier of the resource within its type.\n',
            }),
            type: t.String({ description: 'The type of this resource: `transactions`' }),
          }),
          links: t.Optional(
            t.Object({
              related: t.String({
                description: 'The link to retrieve the related resource(s) in this relationship.\n',
              }),
            }),
          ),
        }),
      ),
      webhook: t.Object({
        data: t.Object({
          id: t.String({ description: 'The unique identifier of the resource within its type.\n' }),
          type: t.String({ description: 'The type of this resource: `webhooks`' }),
        }),
        links: t.Optional(
          t.Object({
            related: t.String({
              description: 'The link to retrieve the related resource(s) in this relationship.\n',
            }),
          }),
        ),
      }),
    }),
    type: t.String({ description: 'The type of this resource: `webhook-events`' }),
  },
  {
    description:
      'Provides the event data used in asynchronous webhook event callbacks to\nsubscribed endpoints. Webhooks events have defined `eventType`s and may\noptionally relate to other resources within the Up API.\n',
  },
)

export const WebhookEventCallbackSchema = t.Object(
  { data: WebhookEventResourceSchema },
  { description: 'Asynchronous callback request used for webhook event delivery.\n' },
)
