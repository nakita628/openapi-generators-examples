import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const LedgerDecimalSchema = z.object({
  value: z.number().meta({ description: 'Amount value (always positive).' }),
  type: z.enum(['DEBIT', 'CREDIT']),
})

export type LedgerDecimal = z.infer<typeof LedgerDecimalSchema>

export const AccountSchema = z.object({
  code: z.string().nullable().exactOptional(),
  name: z.string(),
  class: z.enum(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE']),
  type: z
    .string()
    .meta({
      description:
        "Account type (e.g. `BANK`, `CURRENT`). Reported as `INVENTORY` for inventory\nasset accounts, regardless of the account's underlying type.\n",
    }),
  status: z.enum(['ACTIVE', 'ARCHIVED', 'DELETED']),
  systemAccountCode: z
    .string()
    .meta({
      description: 'System account code, or `NONE` if the account has no system account code.',
    }),
})

export type Account = z.infer<typeof AccountSchema>

export const AccountBalanceSchema = z.object({
  accountId: z.uuid().meta({ description: 'The account this balance is for.' }),
  date: z.iso.date().meta({ description: 'The date this balance applies to (YYYY-MM-DD).' }),
  balance: LedgerDecimalSchema,
  signedBalance: z
    .number()
    .meta({ description: 'Balance as a signed number (positive for debit, negative for credit).' }),
  account: AccountSchema,
})

export type AccountBalance = z.infer<typeof AccountBalanceSchema>

export const AccountBalancesResponseSchema = z.object({
  accountBalances: z.array(AccountBalanceSchema),
})

export type AccountBalancesResponse = z.infer<typeof AccountBalancesResponseSchema>

export const ProblemDetailsSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'URI reference identifying the problem type.' })
      .exactOptional(),
    title: z.string().meta({ description: 'Short, human-readable summary.' }),
    status: z.int().meta({ description: 'HTTP status code.' }),
    detail: z
      .string()
      .meta({ description: 'Detailed explanation of the problem.' })
      .exactOptional(),
    instance: z
      .string()
      .meta({ description: 'URI reference identifying the specific occurrence.' })
      .exactOptional(),
  })
  .meta({ description: 'Problem details for HTTP APIs, in the style of RFC 7807.' })

export type ProblemDetails = z.infer<typeof ProblemDetailsSchema>

export const AccountingDateRangeSchema = z.object({
  startDate: z.iso.date(),
  endDate: z.iso.date(),
})

export type AccountingDateRange = z.infer<typeof AccountingDateRangeSchema>

export const AccountMovementSchema = z.object({
  accountId: z.uuid().meta({ description: 'The account this movement is for.' }),
  dateRange: AccountingDateRangeSchema,
  debits: z
    .number()
    .meta({ description: 'Total debits posted to this account within the date range.' }),
  credits: z
    .number()
    .meta({ description: 'Total credits posted to this account within the date range.' }),
  movement: LedgerDecimalSchema,
  signedMovement: z
    .number()
    .meta({
      description: 'Movement as a signed number (positive for debit, negative for credit).',
    }),
  taxDebits: z
    .number()
    .meta({
      description:
        'Total tax debits within the date range. Omitted from the response when tax values are not available.',
    })
    .exactOptional(),
  taxCredits: z
    .number()
    .meta({
      description:
        'Total tax credits within the date range. Omitted from the response when tax values are not available.',
    })
    .exactOptional(),
  signedTaxMovement: z
    .number()
    .meta({
      description:
        'Tax movement as a signed number (positive for debit, negative for credit). Omitted from the response when tax values are not available.',
    })
    .exactOptional(),
  account: AccountSchema,
})

export type AccountMovement = z.infer<typeof AccountMovementSchema>

export const AccountMovementsResponseSchema = z.object({
  accountMovements: z.array(AccountMovementSchema),
})

export type AccountMovementsResponse = z.infer<typeof AccountMovementsResponseSchema>

export const TransactionAccountSchema = z.object({
  id: z.uuid(),
  code: z.string().nullable().exactOptional(),
  name: z.string(),
  class: z.enum(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE']),
  type: z
    .string()
    .meta({
      description:
        "Account type (e.g. `BANK`, `CURRENT`). Reported as `INVENTORY` for inventory\nasset accounts, regardless of the account's underlying type.\n",
    }),
  status: z.enum(['ACTIVE', 'ARCHIVED', 'DELETED']),
  systemAccountCode: z
    .string()
    .meta({
      description: 'System account code, or `NONE` if the account has no system account code.',
    }),
})

export type TransactionAccount = z.infer<typeof TransactionAccountSchema>

export const LineSourceSchema = z
  .object({
    documentId: z.uuid().nullable().exactOptional(),
    documentType: z.string().nullable().exactOptional(),
    eventType: z.string().nullable().exactOptional(),
    contactId: z.uuid().nullable().exactOptional(),
    contactName: z.string().nullable().exactOptional(),
    reference: z.string().nullable().exactOptional(),
  })
  .meta({
    description:
      'The originating document/event for this transaction line. Always present; its fields are null when the source is unknown.',
  })

export type LineSource = z.infer<typeof LineSourceSchema>

export const LineTaxRateSchema = z
  .object({
    code: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    percentage: z.number().nullable().exactOptional(),
  })
  .meta({
    description:
      'The tax rate applied to this transaction line. Always present; its fields are null when no tax rate applies.',
  })

export type LineTaxRate = z.infer<typeof LineTaxRateSchema>

export const TrackingItemDetailsSchema = z.object({
  categoryName: z.string(),
  optionId: z.uuid(),
  optionName: z.string(),
})

export type TrackingItemDetails = z.infer<typeof TrackingItemDetailsSchema>

export const AccountTransactionLineSchema = z.object({
  journalNumber: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unique journal number for this transaction.' }),
  journalDate: z.iso
    .date()
    .meta({ description: 'Accounting date of the transaction (YYYY-MM-DD).' }),
  description: z
    .string()
    .meta({
      description:
        'Line description, falling back to the journal narration. Empty if neither is set.',
    }),
  account: TransactionAccountSchema,
  netAmount: LedgerDecimalSchema,
  signedNetAmount: z
    .number()
    .meta({
      description: 'Net amount as a signed number (positive for debit, negative for credit).',
    })
    .exactOptional(),
  taxAmount: LedgerDecimalSchema.exactOptional(),
  signedTaxAmount: z
    .number()
    .meta({
      description: 'Tax amount as a signed number (positive for debit, negative for credit).',
    })
    .exactOptional(),
  source: LineSourceSchema,
  taxRate: LineTaxRateSchema,
  trackingCategories: z
    .record(z.string(), TrackingItemDetailsSchema)
    .meta({
      description:
        'Present only when `include=trackingCategories` was requested, and omitted otherwise. Keys are\ntracking category IDs (UUIDs); values describe the selected tracking option. The object is empty\nwhen the line has no tracking.\n',
    })
    .exactOptional(),
})

export type AccountTransactionLine = z.infer<typeof AccountTransactionLineSchema>

export const AccountTransactionsResponseSchema = z.object({
  currencyCode: z
    .string()
    .meta({ description: "Organisation's base currency code (ISO 4217).", examples: ['USD'] }),
  maxJournalNumber: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Maximum journal number included in this result set. Captured at the first\nrequest and held constant across all pages for consistency.\n',
      examples: [546],
    }),
  lines: z
    .array(AccountTransactionLineSchema)
    .meta({ description: 'Transaction lines for this page (max 200).' }),
  pagination: z
    .object({
      pageSize: z.int32().meta({ examples: [200] }),
      nextToken: z
        .string()
        .meta({
          description:
            'Opaque continuation token for the next page. Send it as the `token` query parameter to retrieve the next page.',
          examples: ['ZXhhbXBsZS1jb250aW51YXRpb24tdG9rZW4'],
        }),
    })
    .nullable()
    .meta({
      description:
        'Pagination metadata. `null` on the last page, including when there are no results.',
    })
    .exactOptional(),
})

export type AccountTransactionsResponse = z.infer<typeof AccountTransactionsResponseSchema>

export const FieldProblemSchema = z
  .object({
    fieldName: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of the offending parameter, or an empty string when the failure is not tied to one parameter.',
      })
      .exactOptional(),
    type: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    status: z.int32().nullable().exactOptional(),
    detail: z.string().nullable().exactOptional(),
    instance: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'A single validation failure.' })

export type FieldProblem = z.infer<typeof FieldProblemSchema>

export const ValidationProblemSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'URI reference identifying the problem type.' })
      .exactOptional(),
    title: z.string().meta({ description: 'Short, human-readable summary.' }).exactOptional(),
    status: z.int().meta({ description: 'HTTP status code.' }).exactOptional(),
    detail: z
      .string()
      .meta({ description: 'Detailed explanation of the problem.' })
      .exactOptional(),
    instance: z
      .string()
      .meta({ description: 'URI reference identifying the specific occurrence.' })
      .exactOptional(),
    fieldValidationErrors: z.array(FieldProblemSchema).exactOptional(),
  })
  .meta({ description: 'Returned with `400 Bad Request` when the request fails validation.' })

export type ValidationProblem = z.infer<typeof ValidationProblemSchema>

export const GatewayProblemSchema = z
  .object({
    Type: z.string().nullable().exactOptional(),
    Title: z.string().meta({ examples: ['Unauthorized'] }),
    Status: z.int32(),
    Detail: z.string().exactOptional(),
    Instance: z
      .string()
      .meta({
        description:
          'The correlation ID of the request, also returned in the `Xero-Correlation-Id` header.',
      })
      .exactOptional(),
    Extensions: z.looseObject({}).exactOptional(),
  })
  .meta({
    description:
      'Error body produced by the Xero API gateway (authentication, authorisation and tenant checks). Note the PascalCase property names.',
  })

export type GatewayProblem = z.infer<typeof GatewayProblemSchema>

export const XeroTenantIdParamsSchema = z.uuid()

export const OAuth2SecurityScheme = {
  type: 'oauth2',
  description:
    'For more information visit https://developer.xero.com/documentation/oauth2/overview',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://login.xero.com/identity/connect/authorize',
      tokenUrl: 'https://identity.xero.com/connect/token',
      scopes: {
        'accountdata.balances.read': 'Read general ledger account balances',
        'accountdata.movements.read': 'Read general ledger account movements',
        'accountdata.transactions.read': 'Read general ledger account transactions',
      },
    },
  },
}

export const UnauthorisedResponse = {
  description:
    '**Unauthorized** - Returned by the gateway when the access token is missing, invalid or expired (`Detail` is `AuthenticationUnsuccessful`), or does not include the scope this endpoint requires (`Detail` is `AuthorizationUnsuccessful` and `WWW-Authenticate` is `insufficient_scope`).\n',
  headers: {
    'WWW-Authenticate': {
      description: '`Bearer`, or `insufficient_scope` when the token lacks the required scope.',
      schema: z.string(),
    },
    'Xero-Correlation-Id': { description: 'The correlation ID of the request.', schema: z.uuid() },
  },
  content: {
    'application/json': {
      schema: GatewayProblemSchema,
      examples: {
        invalidToken: {
          summary: 'Missing, invalid or expired token',
          value: {
            Type: null,
            Title: 'Unauthorized',
            Status: 401,
            Detail: 'AuthenticationUnsuccessful',
            Instance: '76295f13-127d-4464-adde-18f181faf38c',
            Extensions: {},
          },
        },
        insufficientScope: {
          summary: 'Token lacks the required scope',
          value: {
            Type: null,
            Title: 'Unauthorized',
            Status: 401,
            Detail: 'AuthorizationUnsuccessful',
            Instance: '69b16318-fe7c-481e-9c4d-ad7d6286cc50',
            Extensions: {},
          },
        },
      },
    },
  },
}
export const TooManyRequestsResponse = {
  description:
    '**Too Many Requests** - Returned by the gateway when the app has exceeded a rate limit. The response has no body. Wait the number of seconds in `Retry-After` before retrying; `X-Rate-Limit-Problem` says which limit was exceeded (for example `day` for the daily limit).\n',
  headers: {
    'Retry-After': {
      description: 'Number of seconds to wait before retrying.',
      schema: z.int(),
      example: 33155,
    },
    'X-Rate-Limit-Problem': {
      description: 'The limit that was exceeded, for example `day`.',
      schema: z.string(),
      example: 'day',
    },
    'X-DayLimit-Remaining': {
      description: 'Calls remaining for the app and organisation today.',
      schema: z.int(),
      example: 0,
    },
    'Xero-Correlation-Id': { description: 'The correlation ID of the request.', schema: z.uuid() },
  },
}
export const InternalErrorResponse = {
  description:
    '**Internal Server Error** - An unexpected error occurred. The request can be retried. The response body is not guaranteed to follow a particular format.\n',
}

export const getAccountBalancesHandler = defineHandler({
  query: z.object({
    accountingBasis: z.enum(['ACCRUAL', 'CASH']),
    date: z.iso.date(),
    comparisonPeriodCount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .exactOptional(),
    comparisonPeriodSize: z.enum(['DAY', 'WEEK', 'MONTH', 'QUARTER', 'YEAR']).exactOptional(),
    accountIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()).max(50),
      )
      .exactOptional(),
    class: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'])),
      )
      .exactOptional(),
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    systemAccountCodes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    trackingItemIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .exactOptional(),
    unassignedToTrackingCategoryIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.uuid() }),
  response: AccountBalancesResponseSchema,
})

export const getAccountMovementsHandler = defineHandler({
  query: z.object({
    accountingBasis: z.enum(['ACCRUAL', 'CASH']),
    startDate: z.iso.date(),
    endDate: z.iso.date(),
    comparisonPeriodCount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .exactOptional(),
    comparisonPeriodSize: z.enum(['DAY', 'WEEK', 'MONTH', 'QUARTER', 'YEAR']).exactOptional(),
    accountIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()).max(50),
      )
      .exactOptional(),
    class: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'])),
      )
      .exactOptional(),
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    systemAccountCodes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    trackingItemIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .exactOptional(),
    unassignedToTrackingCategoryIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.uuid() }),
  response: AccountMovementsResponseSchema,
})

export const getAccountTransactionsHandler = defineHandler({
  query: z.object({
    accountingBasis: z.enum(['ACCRUAL', 'CASH']).exactOptional(),
    startDate: z.iso.date().exactOptional(),
    endDate: z.iso.date().exactOptional(),
    accountIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()).min(1).max(20),
      )
      .exactOptional(),
    class: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'])),
      )
      .exactOptional(),
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    systemAccountCodes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('trackingCategories')),
      )
      .exactOptional(),
    maxJournalNumber: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
    token: z.string().exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.uuid() }),
  response: AccountTransactionsResponseSchema,
})
