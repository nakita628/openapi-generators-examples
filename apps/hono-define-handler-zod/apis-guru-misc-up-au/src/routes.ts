import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountTypeEnumSchema = z
  .enum(['SAVER', 'TRANSACTIONAL'])
  .meta({
    description:
      'Specifies the type of bank account. Currently returned values are `SAVER`\nand `TRANSACTIONAL`.\n',
  })

export type AccountTypeEnum = z.infer<typeof AccountTypeEnumSchema>

export const MoneyObjectSchema = z
  .object({
    currencyCode: z.string().meta({ description: 'The ISO 4217 currency code.\n' }),
    value: z
      .string()
      .meta({
        description:
          'The amount of money, formatted as a string in the relevant currency.\nFor example, for an Australian dollar value of $10.56, this field will\nbe `"10.56"`. The currency symbol is not included in the string.\n',
      }),
    valueInBaseUnits: z
      .int()
      .meta({
        description:
          'The amount of money in the smallest denomination for the currency, as a\n64-bit integer.  For example, for an Australian dollar value of $10.56,\nthis field will be `1056`.\n',
      }),
  })
  .meta({ description: 'Provides information about a value of money.\n' })

export type MoneyObject = z.infer<typeof MoneyObjectSchema>

export const OwnershipTypeEnumSchema = z
  .enum(['INDIVIDUAL', 'JOINT'])
  .meta({
    description:
      'Specifies the structure under which a bank account is owned. Currently\nreturned values are `INDIVIDUAL` and `JOINT`.\n',
  })

export type OwnershipTypeEnum = z.infer<typeof OwnershipTypeEnumSchema>

export const AccountResourceSchema = z
  .object({
    attributes: z.object({
      accountType: AccountTypeEnumSchema.meta({
        description: 'The bank account type of this account.\n',
      }),
      balance: MoneyObjectSchema.meta({
        description:
          'The available balance of the account, taking into account any amounts\nthat are currently on hold.\n',
      }),
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date-time at which this account was first opened.\n' }),
      displayName: z
        .string()
        .meta({ description: 'The name associated with the account in the Up application.\n' }),
      ownershipType: OwnershipTypeEnumSchema.meta({
        description: 'The ownership structure for this account.\n',
      }),
    }),
    id: z.string().meta({ description: 'The unique identifier for this account.\n' }),
    links: z
      .object({
        self: z
          .string()
          .meta({ description: 'The canonical link to this resource within the API.\n' }),
      })
      .exactOptional(),
    relationships: z.object({
      transactions: z.object({
        links: z
          .object({
            related: z
              .string()
              .meta({
                description: 'The link to retrieve the related resource(s) in this relationship.\n',
              }),
          })
          .exactOptional(),
      }),
    }),
    type: z.string().meta({ description: 'The type of this resource: `accounts`' }),
  })
  .meta({ description: 'Provides information about an Up bank account.\n' })

export type AccountResource = z.infer<typeof AccountResourceSchema>

export const CashbackObjectSchema = z
  .object({
    amount: MoneyObjectSchema.meta({
      description: 'The total amount of cashback paid, represented as a positive value.\n',
    }),
    description: z
      .string()
      .meta({ description: 'A brief description of why this cashback was paid.\n' }),
  })
  .meta({
    description: 'Provides information about an instant reimbursement in the form of\ncashback.\n',
  })

export type CashbackObject = z.infer<typeof CashbackObjectSchema>

export const CategoryInputResourceIdentifierSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The unique identifier of the category, as returned by the `/categories`\nendpoint.\n',
      }),
    type: z.string().meta({ description: 'The type of this resource: `categories`' }),
  })
  .meta({ description: 'Uniquely identifies a category in the API.\n' })

export type CategoryInputResourceIdentifier = z.infer<typeof CategoryInputResourceIdentifierSchema>

export const CategoryResourceSchema = z
  .object({
    attributes: z.object({
      name: z
        .string()
        .meta({ description: 'The name of this category as seen in the Up application.\n' }),
    }),
    id: z
      .string()
      .meta({
        description:
          'The unique identifier for this category. This is a human-readable but\nURL-safe value.\n',
      }),
    links: z
      .object({
        self: z
          .string()
          .meta({ description: 'The canonical link to this resource within the API.\n' }),
      })
      .exactOptional(),
    relationships: z.object({
      children: z.object({
        data: z.array(
          z.object({
            id: z
              .string()
              .meta({ description: 'The unique identifier of the resource within its type.\n' }),
            type: z.string().meta({ description: 'The type of this resource: `categories`' }),
          }),
        ),
        links: z
          .object({
            related: z
              .string()
              .meta({
                description: 'The link to retrieve the related resource(s) in this relationship.\n',
              }),
          })
          .exactOptional(),
      }),
      parent: z.object({
        data: z
          .object({
            id: z
              .string()
              .meta({ description: 'The unique identifier of the resource within its type.\n' }),
            type: z.string().meta({ description: 'The type of this resource: `categories`' }),
          })
          .nullable(),
        links: z
          .object({
            related: z
              .string()
              .meta({
                description: 'The link to retrieve the related resource(s) in this relationship.\n',
              }),
          })
          .exactOptional(),
      }),
    }),
    type: z.string().meta({ description: 'The type of this resource: `categories`' }),
  })
  .meta({ description: 'Provides information about a category and its ancestry.\n' })

export type CategoryResource = z.infer<typeof CategoryResourceSchema>

export const WebhookInputResourceSchema = z
  .object({
    attributes: z.object({
      description: z
        .string()
        .nullable()
        .meta({
          description:
            'An optional description for this webhook, up to 64 characters in\nlength.\n',
        })
        .exactOptional(),
      url: z
        .url()
        .meta({
          description:
            'The URL that this webhook should post events to. This must be a valid\nHTTP or HTTPS URL that does not exceed 300 characters in length.\n',
        }),
    }),
  })
  .meta({ description: 'Represents a webhook specified as request input.\n' })

export type WebhookInputResource = z.infer<typeof WebhookInputResourceSchema>

export const CreateWebhookRequestSchema = z
  .object({
    data: WebhookInputResourceSchema.meta({ description: 'The webhook resource to create.\n' }),
  })
  .meta({
    description:
      'Request to create a new webhook. This currently only requires a `url`\nattribute.\n',
  })

export type CreateWebhookRequest = z.infer<typeof CreateWebhookRequestSchema>

export const WebhookResourceSchema = z
  .object({
    attributes: z.object({
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date-time at which this webhook was created.\n' }),
      description: z
        .string()
        .nullable()
        .meta({
          description:
            'An optional description that was provided at the time the webhook was\ncreated.\n',
        }),
      secretKey: z
        .string()
        .meta({
          description:
            'A shared secret key used to sign all webhook events sent to the\nconfigured webhook URL. This field is returned only once, upon the\ninitial creation of the webhook. If lost, create a new webhook and\ndelete this webhook.\n\nThe webhook URL receives a request with a\n`X-Up-Authenticity-Signature` header, which is the SHA-256 HMAC of\nthe entire raw request body signed using this `secretKey`. It is\nadvised to compute and check this signature to verify the\nauthenticity of requests sent to the webhook URL. See\n[Handling webhook events](#callback_post_webhookURL) for full\ndetails.\n',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'The URL that this webhook is configured to `POST` events to.\n' }),
    }),
    id: z.string().meta({ description: 'The unique identifier for this webhook.\n' }),
    links: z
      .object({
        self: z
          .string()
          .meta({ description: 'The canonical link to this resource within the API.\n' }),
      })
      .exactOptional(),
    relationships: z.object({
      logs: z.object({
        links: z
          .object({
            related: z
              .string()
              .meta({
                description: 'The link to retrieve the related resource(s) in this relationship.\n',
              }),
          })
          .exactOptional(),
      }),
    }),
    type: z.string().meta({ description: 'The type of this resource: `webhooks`' }),
  })
  .meta({ description: 'Provides information about a webhook.\n' })

export type WebhookResource = z.infer<typeof WebhookResourceSchema>

export const CreateWebhookResponseSchema = z
  .object({ data: WebhookResourceSchema.meta({ description: 'The webhook that was created.\n' }) })
  .meta({ description: 'Successful response after creating a webhook.\n' })

export type CreateWebhookResponse = z.infer<typeof CreateWebhookResponseSchema>

export const ErrorObjectSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description:
          'A detailed description of this error. This should be considered unique\nto individual occurrences of an error and subject to change. It is\nuseful for debugging purposes.\n',
      }),
    source: z
      .object({
        parameter: z
          .string()
          .meta({
            description:
              'If this error relates to a query parameter, the name of the\nparameter.\n',
          })
          .exactOptional(),
        pointer: z
          .string()
          .meta({
            description:
              'If this error relates to an attribute in the request body, a\nrfc-6901 JSON pointer to the attribute.\n',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'If applicable, location in the request that this error relates to. This\nmay be a parameter in the query string, or a an attribute in the\nrequest body.\n',
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The HTTP status code associated with this error. This can also be\nobtained from the response headers. The status indicates the broad type\nof error according to HTTP semantics.\n',
      }),
    title: z
      .string()
      .meta({
        description:
          'A short description of this error. This should be stable across\nmultiple occurrences of this type of error and typically expands on the\nreason for the status code.\n',
      }),
  })
  .meta({ description: 'Provides information about an error processing a request.\n' })

export type ErrorObject = z.infer<typeof ErrorObjectSchema>

export const ErrorResponseSchema = z
  .object({
    errors: z
      .array(ErrorObjectSchema)
      .meta({ description: 'The list of errors returned in this response.\n' }),
  })
  .meta({ description: 'Generic error response that returns one or more errors.\n' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const GetAccountResponseSchema = z
  .object({
    data: AccountResourceSchema.meta({ description: 'The account returned in this response.\n' }),
  })
  .meta({ description: 'Successful response to get a single account.\n' })

export type GetAccountResponse = z.infer<typeof GetAccountResponseSchema>

export const GetCategoryResponseSchema = z
  .object({
    data: CategoryResourceSchema.meta({ description: 'The category returned in this response.\n' }),
  })
  .meta({ description: 'Successful response to get a single category and its ancestry.\n' })

export type GetCategoryResponse = z.infer<typeof GetCategoryResponseSchema>

export const HoldInfoObjectSchema = z
  .object({
    amount: MoneyObjectSchema.meta({
      description:
        'The amount of this transaction while in the `HELD` status, in\nAustralian dollars.\n',
    }),
    foreignAmount: MoneyObjectSchema.nullable().meta({
      description:
        'The foreign currency amount of this transaction while in the `HELD`\nstatus. This field will be `null` for domestic transactions. The amount\nwas converted to the AUD amount reflected in the `amount` field.\n',
    }),
  })
  .meta({
    description:
      'Provides information about the amount at which a transaction was in the\n`HELD` status.\n',
  })

export type HoldInfoObject = z.infer<typeof HoldInfoObjectSchema>

export const RoundUpObjectSchema = z
  .object({
    amount: MoneyObjectSchema.meta({
      description:
        'The total amount of this Round Up, including any boosts, represented as\na negative value.\n',
    }),
    boostPortion: MoneyObjectSchema.nullable().meta({
      description:
        'The portion of the Round Up `amount` owing to boosted Round Ups,\nrepresented as a negative value. If no boost was added to the Round Up\nthis field will be `null`.\n',
    }),
  })
  .meta({
    description:
      'Provides information about how a Round Up was applied, such as whether or\nnot a boost was included in the Round Up.\n',
  })

export type RoundUpObject = z.infer<typeof RoundUpObjectSchema>

export const TransactionStatusEnumSchema = z
  .enum(['HELD', 'SETTLED'])
  .meta({
    description:
      'Specifies which stage of processing a transaction is currently at.\nCurrently returned values are `HELD` and `SETTLED`. When a transaction is\nheld, its account’s `availableBalance` is affected. When a transaction is\nsettled, its account’s `currentBalance` is affected.\n',
  })

export type TransactionStatusEnum = z.infer<typeof TransactionStatusEnumSchema>

export const TransactionResourceSchema = z.object({
  attributes: z.object({
    amount: MoneyObjectSchema.meta({
      description:
        'The amount of this transaction in Australian dollars. For\ntransactions that were once `HELD` but are now `SETTLED`, refer to\nthe `holdInfo` field for the original `amount` the transaction was\n`HELD` at.\n',
    }),
    cashback: CashbackObjectSchema.nullable().meta({
      description:
        'If all or part of this transaction was instantly reimbursed in the\nform of cashback, details of the reimbursement.\n',
    }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date-time at which this transaction was first encountered.\n' }),
    description: z
      .string()
      .meta({
        description:
          'A short description for this transaction. Usually the merchant name\nfor purchases.\n',
      }),
    foreignAmount: MoneyObjectSchema.nullable().meta({
      description:
        'The foreign currency amount of this transaction. This field will be\n`null` for domestic transactions. The amount was converted to the AUD\namount reflected in the `amount` of this transaction. Refer to the\n`holdInfo` field for the original `foreignAmount` the transaction was\n`HELD` at.\n',
    }),
    holdInfo: HoldInfoObjectSchema.nullable().meta({
      description:
        'If this transaction is currently in the `HELD` status, or was ever in\nthe `HELD` status, the `amount` and `foreignAmount` of the\ntransaction while `HELD`.\n',
    }),
    isCategorizable: z
      .boolean()
      .meta({
        description:
          'Boolean flag set to true on transactions that support the use of\ncategories.\n',
      }),
    message: z
      .string()
      .nullable()
      .meta({
        description:
          'Attached message for this transaction, such as a payment message, or a\ntransfer note.\n',
      }),
    rawText: z
      .string()
      .nullable()
      .meta({
        description:
          'The original, unprocessed text of the transaction. This is often not\na perfect indicator of the actual merchant, but it is useful for\nreconciliation purposes in some cases.\n',
      }),
    roundUp: RoundUpObjectSchema.nullable().meta({
      description:
        'Details of how this transaction was rounded-up. If no Round Up was\napplied this field will be `null`.\n',
    }),
    settledAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date-time at which this transaction settled. This field will be\n`null` for transactions that are currently in the `HELD` status.\n',
      }),
    status: TransactionStatusEnumSchema.meta({
      description:
        'The current processing status of this transaction, according to\nwhether or not this transaction has settled or is still held.\n',
    }),
  }),
  id: z.string().meta({ description: 'The unique identifier for this transaction.\n' }),
  links: z
    .object({
      self: z
        .string()
        .meta({ description: 'The canonical link to this resource within the API.\n' }),
    })
    .exactOptional(),
  relationships: z.object({
    account: z.object({
      data: z.object({
        id: z
          .string()
          .meta({ description: 'The unique identifier of the resource within its type.\n' }),
        type: z.string().meta({ description: 'The type of this resource: `accounts`' }),
      }),
      links: z
        .object({
          related: z
            .string()
            .meta({
              description: 'The link to retrieve the related resource(s) in this relationship.\n',
            }),
        })
        .exactOptional(),
    }),
    category: z.object({
      data: z
        .object({
          id: z
            .string()
            .meta({ description: 'The unique identifier of the resource within its type.\n' }),
          type: z.string().meta({ description: 'The type of this resource: `categories`' }),
        })
        .nullable(),
      links: z
        .object({
          related: z
            .string()
            .meta({
              description: 'The link to retrieve the related resource(s) in this relationship.\n',
            })
            .exactOptional(),
          self: z
            .string()
            .meta({
              description:
                'The link to retrieve or modify linkage between this resources and the\nrelated resource(s) in this relationship.\n',
            }),
        })
        .exactOptional(),
    }),
    parentCategory: z.object({
      data: z
        .object({
          id: z
            .string()
            .meta({ description: 'The unique identifier of the resource within its type.\n' }),
          type: z.string().meta({ description: 'The type of this resource: `categories`' }),
        })
        .nullable(),
      links: z
        .object({
          related: z
            .string()
            .meta({
              description: 'The link to retrieve the related resource(s) in this relationship.\n',
            }),
        })
        .exactOptional(),
    }),
    tags: z.object({
      data: z.array(
        z.object({
          id: z
            .string()
            .meta({
              description:
                'The label of the tag, which also acts as the tag’s unique identifier.\n',
            }),
          type: z.string().meta({ description: 'The type of this resource: `tags`' }),
        }),
      ),
      links: z
        .object({
          self: z
            .string()
            .meta({
              description:
                'The link to retrieve or modify linkage between this resources and the\nrelated resource(s) in this relationship.\n',
            }),
        })
        .exactOptional(),
    }),
    transferAccount: z
      .object({
        data: z
          .object({
            id: z
              .string()
              .meta({ description: 'The unique identifier of the resource within its type.\n' }),
            type: z.string().meta({ description: 'The type of this resource: `accounts`' }),
          })
          .nullable(),
        links: z
          .object({
            related: z
              .string()
              .meta({
                description: 'The link to retrieve the related resource(s) in this relationship.\n',
              }),
          })
          .exactOptional(),
      })
      .meta({
        description:
          'If this transaction is a transfer between accounts, this relationship\nwill contain the account the transaction went to/came from. The\n`amount` field can be used to determine the direction of the transfer.\n',
      }),
  }),
  type: z.string().meta({ description: 'The type of this resource: `transactions`' }),
})

export type TransactionResource = z.infer<typeof TransactionResourceSchema>

export const GetTransactionResponseSchema = z
  .object({
    data: TransactionResourceSchema.meta({
      description: 'The transaction returned in this response.\n',
    }),
  })
  .meta({ description: 'Successful response to get a single transaction.\n' })

export type GetTransactionResponse = z.infer<typeof GetTransactionResponseSchema>

export const GetWebhookResponseSchema = z
  .object({
    data: WebhookResourceSchema.meta({ description: 'The webhook returned in this response.\n' }),
  })
  .meta({ description: 'Successful response to get a single webhook.\n' })

export type GetWebhookResponse = z.infer<typeof GetWebhookResponseSchema>

export const ListAccountsResponseSchema = z
  .object({
    data: z
      .array(AccountResourceSchema)
      .meta({ description: 'The list of accounts returned in this response.\n' }),
    links: z.object({
      next: z
        .string()
        .nullable()
        .meta({
          description:
            'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
        }),
      prev: z
        .string()
        .nullable()
        .meta({
          description:
            'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
        }),
    }),
  })
  .meta({
    description:
      'Successful response to get all accounts. This returns a paginated list of\naccounts, which can be scrolled by following the `prev` and `next` links\nif present.\n',
  })

export type ListAccountsResponse = z.infer<typeof ListAccountsResponseSchema>

export const ListCategoriesResponseSchema = z
  .object({
    data: z
      .array(CategoryResourceSchema)
      .meta({ description: 'The list of categories returned in this response.\n' }),
  })
  .meta({
    description:
      'Successful response to get all categories and their ancestry. The\nreturned list is not paginated.\n',
  })

export type ListCategoriesResponse = z.infer<typeof ListCategoriesResponseSchema>

export const TagResourceSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The label of the tag, which also acts as the tag’s unique identifier.\n',
      }),
    relationships: z.object({
      transactions: z.object({
        links: z
          .object({
            related: z
              .string()
              .meta({
                description: 'The link to retrieve the related resource(s) in this relationship.\n',
              }),
          })
          .exactOptional(),
      }),
    }),
    type: z.string().meta({ description: 'The type of this resource: `tags`' }),
  })
  .meta({ description: 'Provides information about a tag.\n' })

export type TagResource = z.infer<typeof TagResourceSchema>

export const ListTagsResponseSchema = z
  .object({
    data: z
      .array(TagResourceSchema)
      .meta({ description: 'The list of tags returned in this response.\n' }),
    links: z.object({
      next: z
        .string()
        .nullable()
        .meta({
          description:
            'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
        }),
      prev: z
        .string()
        .nullable()
        .meta({
          description:
            'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
        }),
    }),
  })
  .meta({
    description:
      'Successful response to get all tags. This returns a paginated list of\ntags, which can be scrolled by following the `prev` and `next` links if\npresent.\n',
  })

export type ListTagsResponse = z.infer<typeof ListTagsResponseSchema>

export const ListTransactionsResponseSchema = z
  .object({
    data: z
      .array(TransactionResourceSchema)
      .meta({ description: 'The list of transactions returned in this response.\n' }),
    links: z.object({
      next: z
        .string()
        .nullable()
        .meta({
          description:
            'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
        }),
      prev: z
        .string()
        .nullable()
        .meta({
          description:
            'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
        }),
    }),
  })
  .meta({
    description:
      'Successful response to get all transactions. This returns a paginated\nlist of transactions, which can be scrolled by following the `prev` and\n`next` links if present.\n',
  })

export type ListTransactionsResponse = z.infer<typeof ListTransactionsResponseSchema>

export const WebhookDeliveryStatusEnumSchema = z
  .enum(['DELIVERED', 'UNDELIVERABLE', 'BAD_RESPONSE_CODE'])
  .meta({
    description:
      'Specifies the nature of the success or failure of a webhook delivery\nattempt to the subscribed webhook URL. The currently returned values are\ndescribed below:\n\n- **`DELIVERED`**: The event was delivered to the webhook URL\n  successfully and a `200` response was received.\n- **`UNDELIVERABLE`**: The webhook URL was not reachable, or timed out.\n- **`BAD_RESPONSE_CODE`**: The event was delivered to the webhook URL\n  but a non-`200` response was received.\n',
  })

export type WebhookDeliveryStatusEnum = z.infer<typeof WebhookDeliveryStatusEnumSchema>

export const WebhookDeliveryLogResourceSchema = z
  .object({
    attributes: z.object({
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date-time at which this log entry was created.\n' }),
      deliveryStatus: WebhookDeliveryStatusEnumSchema.meta({
        description: 'The success or failure status of this delivery attempt.\n',
      }),
      request: z
        .object({
          body: z
            .string()
            .meta({ description: 'The payload that was sent in the request body.\n' }),
        })
        .meta({ description: 'Information about the request that was sent to the webhook URL.\n' }),
      response: z
        .object({
          body: z
            .string()
            .meta({ description: 'The payload that was received in the response body.\n' }),
          statusCode: z
            .int()
            .meta({ description: 'The HTTP status code received in the response.\n' }),
        })
        .nullable()
        .meta({
          description: 'Information about the response that was received from the webhook URL.\n',
        }),
    }),
    id: z.string().meta({ description: 'The unique identifier for this log entry.\n' }),
    relationships: z.object({
      webhookEvent: z.object({
        data: z.object({
          id: z
            .string()
            .meta({ description: 'The unique identifier of the resource within its type.\n' }),
          type: z.string().meta({ description: 'The type of this resource: `webhook-events`' }),
        }),
      }),
    }),
    type: z.string().meta({ description: 'The type of this resource: `webhook-delivery-logs`' }),
  })
  .meta({
    description:
      'Provides historical webhook event delivery information for analysis and\ndebugging purposes.\n',
  })

export type WebhookDeliveryLogResource = z.infer<typeof WebhookDeliveryLogResourceSchema>

export const ListWebhookDeliveryLogsResponseSchema = z
  .object({
    data: z
      .array(WebhookDeliveryLogResourceSchema)
      .meta({ description: 'The list of delivery logs returned in this response.\n' }),
    links: z.object({
      next: z
        .string()
        .nullable()
        .meta({
          description:
            'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
        }),
      prev: z
        .string()
        .nullable()
        .meta({
          description:
            'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
        }),
    }),
  })
  .meta({
    description:
      'Successful response to get all delivery logs for a webhook. This returns\na paginated list of delivery logs, which can be scrolled by following the\n`next` and `prev` links if present.\n',
  })

export type ListWebhookDeliveryLogsResponse = z.infer<typeof ListWebhookDeliveryLogsResponseSchema>

export const ListWebhooksResponseSchema = z
  .object({
    data: z
      .array(WebhookResourceSchema)
      .meta({ description: 'The list of webhooks returned in this response.\n' }),
    links: z.object({
      next: z
        .string()
        .nullable()
        .meta({
          description:
            'The link to the next page in the results. If this value is `null`\nthere is no next page.\n',
        }),
      prev: z
        .string()
        .nullable()
        .meta({
          description:
            'The link to the previous page in the results. If this value is `null`\nthere is no previous page.\n',
        }),
    }),
  })
  .meta({
    description:
      'Successful response to get all webhooks. This returns a paginated list of\nwebhooks, which can be scrolled by following the `prev` and `next` links\nif present.\n',
  })

export type ListWebhooksResponse = z.infer<typeof ListWebhooksResponseSchema>

export const PingResponseSchema = z
  .object({
    meta: z.object({
      id: z
        .string()
        .meta({ description: 'The unique identifier of the authenticated customer.\n' }),
      statusEmoji: z
        .string()
        .meta({ description: 'A cute emoji that represents the response status.\n' }),
    }),
  })
  .meta({ description: 'Basic ping response to verify authentication.\n' })

export type PingResponse = z.infer<typeof PingResponseSchema>

export const TagInputResourceIdentifierSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The label of the tag, which also acts as the tag’s unique identifier.\n',
      }),
    type: z.string().meta({ description: 'The type of this resource: `tags`' }),
  })
  .meta({ description: 'Uniquely identifies a single tag in the API.\n' })

export type TagInputResourceIdentifier = z.infer<typeof TagInputResourceIdentifierSchema>

export const UpdateTransactionCategoryRequestSchema = z
  .object({
    data: CategoryInputResourceIdentifierSchema.nullable().meta({
      description:
        'The category to set on the transaction. Set this entire key to `null`\nde-categorize a transaction.\n',
    }),
  })
  .meta({ description: 'Request to update the category associated with a transaction.\n' })

export type UpdateTransactionCategoryRequest = z.infer<
  typeof UpdateTransactionCategoryRequestSchema
>

export const UpdateTransactionTagsRequestSchema = z
  .object({
    data: z
      .array(TagInputResourceIdentifierSchema)
      .meta({ description: 'The tags to add to or remove from the transaction.\n' }),
  })
  .meta({ description: 'Request to add or remove tags associated with a transaction.\n' })

export type UpdateTransactionTagsRequest = z.infer<typeof UpdateTransactionTagsRequestSchema>

export const WebhookEventTypeEnumSchema = z
  .enum(['TRANSACTION_CREATED', 'TRANSACTION_SETTLED', 'TRANSACTION_DELETED', 'PING'])
  .meta({
    description:
      'Specifies the type of a webhook event. This can be used to determine what\naction to take in response to the event, such as which relationships to\nexpect.\n',
  })

export type WebhookEventTypeEnum = z.infer<typeof WebhookEventTypeEnumSchema>

export const WebhookEventResourceSchema = z
  .object({
    attributes: z.object({
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date-time at which this event was generated.\n' }),
      eventType: WebhookEventTypeEnumSchema.meta({
        description:
          'The type of this event. This can be used to determine what action to\ntake in response to the event.\n',
      }),
    }),
    id: z
      .string()
      .meta({
        description:
          'The unique identifier for this event. This will remain constant across\ndelivery retries.\n',
      }),
    relationships: z.object({
      transaction: z
        .object({
          data: z.object({
            id: z
              .string()
              .meta({ description: 'The unique identifier of the resource within its type.\n' }),
            type: z.string().meta({ description: 'The type of this resource: `transactions`' }),
          }),
          links: z
            .object({
              related: z
                .string()
                .meta({
                  description:
                    'The link to retrieve the related resource(s) in this relationship.\n',
                }),
            })
            .exactOptional(),
        })
        .exactOptional(),
      webhook: z.object({
        data: z.object({
          id: z
            .string()
            .meta({ description: 'The unique identifier of the resource within its type.\n' }),
          type: z.string().meta({ description: 'The type of this resource: `webhooks`' }),
        }),
        links: z
          .object({
            related: z
              .string()
              .meta({
                description: 'The link to retrieve the related resource(s) in this relationship.\n',
              }),
          })
          .exactOptional(),
      }),
    }),
    type: z.string().meta({ description: 'The type of this resource: `webhook-events`' }),
  })
  .meta({
    description:
      'Provides the event data used in asynchronous webhook event callbacks to\nsubscribed endpoints. Webhooks events have defined `eventType`s and may\noptionally relate to other resources within the Up API.\n',
  })

export type WebhookEventResource = z.infer<typeof WebhookEventResourceSchema>

export const WebhookEventCallbackSchema = z
  .object({
    data: WebhookEventResourceSchema.meta({
      description: 'The webhook event data sent to the subscribed webhook.\n',
    }),
  })
  .meta({ description: 'Asynchronous callback request used for webhook event delivery.\n' })

export type WebhookEventCallback = z.infer<typeof WebhookEventCallbackSchema>

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getAccountsHandler = defineHandler({
  query: z.object({
    'page[size]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'filter[accountType]': AccountTypeEnumSchema.exactOptional(),
    'filter[ownershipType]': OwnershipTypeEnumSchema.exactOptional(),
  }),
  response: ListAccountsResponseSchema,
})

export const getAccountsAccountIdTransactionsHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({
    'page[size]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'filter[status]': TransactionStatusEnumSchema.exactOptional(),
    'filter[since]': z.iso.datetime({ offset: true }).exactOptional(),
    'filter[until]': z.iso.datetime({ offset: true }).exactOptional(),
    'filter[category]': z.string().exactOptional(),
    'filter[tag]': z.string().exactOptional(),
  }),
  response: ListTransactionsResponseSchema,
})

export const getAccountsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GetAccountResponseSchema,
})

export const getCategoriesHandler = defineHandler({
  query: z.object({ 'filter[parent]': z.string().exactOptional() }),
  response: ListCategoriesResponseSchema,
})

export const getCategoriesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GetCategoryResponseSchema,
})

export const getTagsHandler = defineHandler({
  query: z.object({
    'page[size]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ListTagsResponseSchema,
})

export const getTransactionsHandler = defineHandler({
  query: z.object({
    'page[size]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'filter[status]': TransactionStatusEnumSchema.exactOptional(),
    'filter[since]': z.iso.datetime({ offset: true }).exactOptional(),
    'filter[until]': z.iso.datetime({ offset: true }).exactOptional(),
    'filter[category]': z.string().exactOptional(),
    'filter[tag]': z.string().exactOptional(),
  }),
  response: ListTransactionsResponseSchema,
})

export const getTransactionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GetTransactionResponseSchema,
})

export const patchTransactionsTransactionIdRelationshipsCategoryHandler = defineHandler({
  param: z.object({ transactionId: z.string() }),
  json: UpdateTransactionCategoryRequestSchema,
})

export const postTransactionsTransactionIdRelationshipsTagsHandler = defineHandler({
  param: z.object({ transactionId: z.string() }),
  json: UpdateTransactionTagsRequestSchema,
})

export const deleteTransactionsTransactionIdRelationshipsTagsHandler = defineHandler({
  param: z.object({ transactionId: z.string() }),
  json: UpdateTransactionTagsRequestSchema,
})

export const getUtilPingHandler = defineHandler({ response: PingResponseSchema })

export const getWebhooksHandler = defineHandler({
  query: z.object({
    'page[size]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ListWebhooksResponseSchema,
})

export const postWebhooksHandler = defineHandler({
  json: CreateWebhookRequestSchema,
  response: CreateWebhookResponseSchema,
})

export const getWebhooksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GetWebhookResponseSchema,
})

export const deleteWebhooksIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getWebhooksWebhookIdLogsHandler = defineHandler({
  param: z.object({ webhookId: z.string() }),
  query: z.object({
    'page[size]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ListWebhookDeliveryLogsResponseSchema,
})

export const postWebhooksWebhookIdPingHandler = defineHandler({
  param: z.object({ webhookId: z.string() }),
  response: WebhookEventCallbackSchema,
})
