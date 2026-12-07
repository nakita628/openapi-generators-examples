import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const LedgerDecimalSchema = v.object({
  value: v.pipe(v.number(), v.description('Amount value (always positive).')),
  type: v.picklist(['DEBIT', 'CREDIT']),
})

export type LedgerDecimal = v.InferOutput<typeof LedgerDecimalSchema>

export const AccountSchema = v.object({
  code: v.optional(v.nullable(v.string())),
  name: v.string(),
  class: v.picklist(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE']),
  type: v.pipe(
    v.string(),
    v.description(
      "Account type (e.g. `BANK`, `CURRENT`). Reported as `INVENTORY` for inventory\nasset accounts, regardless of the account's underlying type.\n",
    ),
  ),
  status: v.picklist(['ACTIVE', 'ARCHIVED', 'DELETED']),
  systemAccountCode: v.pipe(
    v.string(),
    v.description('System account code, or `NONE` if the account has no system account code.'),
  ),
})

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountBalanceSchema = v.object({
  accountId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The account this balance is for.'),
  ),
  date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('The date this balance applies to (YYYY-MM-DD).'),
  ),
  balance: LedgerDecimalSchema,
  signedBalance: v.pipe(
    v.number(),
    v.description('Balance as a signed number (positive for debit, negative for credit).'),
  ),
  account: AccountSchema,
})

export type AccountBalance = v.InferOutput<typeof AccountBalanceSchema>

export const AccountBalancesResponseSchema = v.object({
  accountBalances: v.array(AccountBalanceSchema),
})

export type AccountBalancesResponse = v.InferOutput<typeof AccountBalancesResponseSchema>

export const ProblemDetailsSchema = v.pipe(
  v.object({
    type: v.optional(
      v.pipe(v.string(), v.description('URI reference identifying the problem type.')),
    ),
    title: v.pipe(v.string(), v.description('Short, human-readable summary.')),
    status: v.pipe(v.pipe(v.number(), v.integer()), v.description('HTTP status code.')),
    detail: v.optional(v.pipe(v.string(), v.description('Detailed explanation of the problem.'))),
    instance: v.optional(
      v.pipe(v.string(), v.description('URI reference identifying the specific occurrence.')),
    ),
  }),
  v.description('Problem details for HTTP APIs, in the style of RFC 7807.'),
)

export type ProblemDetails = v.InferOutput<typeof ProblemDetailsSchema>

export const AccountingDateRangeSchema = v.object({
  startDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  endDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
})

export type AccountingDateRange = v.InferOutput<typeof AccountingDateRangeSchema>

export const AccountMovementSchema = v.object({
  accountId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The account this movement is for.'),
  ),
  dateRange: AccountingDateRangeSchema,
  debits: v.pipe(
    v.number(),
    v.description('Total debits posted to this account within the date range.'),
  ),
  credits: v.pipe(
    v.number(),
    v.description('Total credits posted to this account within the date range.'),
  ),
  movement: LedgerDecimalSchema,
  signedMovement: v.pipe(
    v.number(),
    v.description('Movement as a signed number (positive for debit, negative for credit).'),
  ),
  taxDebits: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Total tax debits within the date range. Omitted from the response when tax values are not available.',
      ),
    ),
  ),
  taxCredits: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Total tax credits within the date range. Omitted from the response when tax values are not available.',
      ),
    ),
  ),
  signedTaxMovement: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Tax movement as a signed number (positive for debit, negative for credit). Omitted from the response when tax values are not available.',
      ),
    ),
  ),
  account: AccountSchema,
})

export type AccountMovement = v.InferOutput<typeof AccountMovementSchema>

export const AccountMovementsResponseSchema = v.object({
  accountMovements: v.array(AccountMovementSchema),
})

export type AccountMovementsResponse = v.InferOutput<typeof AccountMovementsResponseSchema>

export const TransactionAccountSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  code: v.optional(v.nullable(v.string())),
  name: v.string(),
  class: v.picklist(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE']),
  type: v.pipe(
    v.string(),
    v.description(
      "Account type (e.g. `BANK`, `CURRENT`). Reported as `INVENTORY` for inventory\nasset accounts, regardless of the account's underlying type.\n",
    ),
  ),
  status: v.picklist(['ACTIVE', 'ARCHIVED', 'DELETED']),
  systemAccountCode: v.pipe(
    v.string(),
    v.description('System account code, or `NONE` if the account has no system account code.'),
  ),
})

export type TransactionAccount = v.InferOutput<typeof TransactionAccountSchema>

export const LineSourceSchema = v.pipe(
  v.partial(
    v.object({
      documentId: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      documentType: v.nullable(v.string()),
      eventType: v.nullable(v.string()),
      contactId: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      contactName: v.nullable(v.string()),
      reference: v.nullable(v.string()),
    }),
  ),
  v.description(
    'The originating document/event for this transaction line. Always present; its fields are null when the source is unknown.',
  ),
)

export type LineSource = v.InferOutput<typeof LineSourceSchema>

export const LineTaxRateSchema = v.pipe(
  v.partial(
    v.object({
      code: v.nullable(v.string()),
      name: v.nullable(v.string()),
      percentage: v.nullable(v.number()),
    }),
  ),
  v.description(
    'The tax rate applied to this transaction line. Always present; its fields are null when no tax rate applies.',
  ),
)

export type LineTaxRate = v.InferOutput<typeof LineTaxRateSchema>

export const TrackingItemDetailsSchema = v.object({
  categoryName: v.string(),
  optionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  optionName: v.string(),
})

export type TrackingItemDetails = v.InferOutput<typeof TrackingItemDetailsSchema>

export const AccountTransactionLineSchema = v.object({
  journalNumber: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Unique journal number for this transaction.'),
  ),
  journalDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('Accounting date of the transaction (YYYY-MM-DD).'),
  ),
  description: v.pipe(
    v.string(),
    v.description(
      'Line description, falling back to the journal narration. Empty if neither is set.',
    ),
  ),
  account: TransactionAccountSchema,
  netAmount: LedgerDecimalSchema,
  signedNetAmount: v.optional(
    v.pipe(
      v.number(),
      v.description('Net amount as a signed number (positive for debit, negative for credit).'),
    ),
  ),
  taxAmount: v.optional(LedgerDecimalSchema),
  signedTaxAmount: v.optional(
    v.pipe(
      v.number(),
      v.description('Tax amount as a signed number (positive for debit, negative for credit).'),
    ),
  ),
  source: LineSourceSchema,
  taxRate: LineTaxRateSchema,
  trackingCategories: v.optional(
    v.pipe(
      v.record(v.string(), TrackingItemDetailsSchema),
      v.description(
        'Present only when `include=trackingCategories` was requested, and omitted otherwise. Keys are\ntracking category IDs (UUIDs); values describe the selected tracking option. The object is empty\nwhen the line has no tracking.\n',
      ),
    ),
  ),
})

export type AccountTransactionLine = v.InferOutput<typeof AccountTransactionLineSchema>

export const AccountTransactionsResponseSchema = v.object({
  currencyCode: v.pipe(
    v.string(),
    v.description("Organisation's base currency code (ISO 4217)."),
    v.metadata({ examples: ['USD'] }),
  ),
  maxJournalNumber: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'Maximum journal number included in this result set. Captured at the first\nrequest and held constant across all pages for consistency.\n',
    ),
    v.metadata({ examples: [546] }),
  ),
  lines: v.pipe(
    v.array(AccountTransactionLineSchema),
    v.description('Transaction lines for this page (max 200).'),
  ),
  pagination: v.optional(
    v.pipe(
      v.nullable(
        v.object({
          pageSize: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [200] }),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description(
              'Opaque continuation token for the next page. Send it as the `token` query parameter to retrieve the next page.',
            ),
            v.metadata({ examples: ['ZXhhbXBsZS1jb250aW51YXRpb24tdG9rZW4'] }),
          ),
        }),
      ),
      v.description(
        'Pagination metadata. `null` on the last page, including when there are no results.',
      ),
    ),
  ),
})

export type AccountTransactionsResponse = v.InferOutput<typeof AccountTransactionsResponseSchema>

export const FieldProblemSchema = v.pipe(
  v.partial(
    v.object({
      fieldName: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The name of the offending parameter, or an empty string when the failure is not tied to one parameter.',
        ),
      ),
      type: v.nullable(v.string()),
      title: v.nullable(v.string()),
      status: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      detail: v.nullable(v.string()),
      instance: v.nullable(v.string()),
    }),
  ),
  v.description('A single validation failure.'),
)

export type FieldProblem = v.InferOutput<typeof FieldProblemSchema>

export const ValidationProblemSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(v.string(), v.description('URI reference identifying the problem type.')),
      title: v.pipe(v.string(), v.description('Short, human-readable summary.')),
      status: v.pipe(v.pipe(v.number(), v.integer()), v.description('HTTP status code.')),
      detail: v.pipe(v.string(), v.description('Detailed explanation of the problem.')),
      instance: v.pipe(
        v.string(),
        v.description('URI reference identifying the specific occurrence.'),
      ),
      fieldValidationErrors: v.array(FieldProblemSchema),
    }),
  ),
  v.description('Returned with `400 Bad Request` when the request fails validation.'),
)

export type ValidationProblem = v.InferOutput<typeof ValidationProblemSchema>

export const GatewayProblemSchema = v.pipe(
  v.object({
    Type: v.optional(v.nullable(v.string())),
    Title: v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] })),
    Status: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Detail: v.optional(v.string()),
    Instance: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The correlation ID of the request, also returned in the `Xero-Correlation-Id` header.',
        ),
      ),
    ),
    Extensions: v.optional(v.looseObject({})),
  }),
  v.description(
    'Error body produced by the Xero API gateway (authentication, authorisation and tenant checks). Note the PascalCase property names.',
  ),
)

export type GatewayProblem = v.InferOutput<typeof GatewayProblemSchema>

export const XeroTenantIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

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
      schema: v.string(),
    },
    'Xero-Correlation-Id': {
      description: 'The correlation ID of the request.',
      schema: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    },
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
      schema: v.pipe(v.number(), v.integer()),
      example: 33155,
    },
    'X-Rate-Limit-Problem': {
      description: 'The limit that was exceeded, for example `day`.',
      schema: v.string(),
      example: 'day',
    },
    'X-DayLimit-Remaining': {
      description: 'Calls remaining for the app and organisation today.',
      schema: v.pipe(v.number(), v.integer()),
      example: 0,
    },
    'Xero-Correlation-Id': {
      description: 'The correlation ID of the request.',
      schema: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    },
  },
}
export const InternalErrorResponse = {
  description:
    '**Internal Server Error** - An unexpected error occurred. The request can be retried. The response body is not guaranteed to follow a particular format.\n',
}

export const getAccountBalancesHandler = defineHandler({
  query: v.object({
    accountingBasis: v.picklist(['ACCRUAL', 'CASH']),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    comparisonPeriodCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    comparisonPeriodSize: v.optional(v.picklist(['DAY', 'WEEK', 'MONTH', 'QUARTER', 'YEAR'])),
    accountIds: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'string', format: 'uuid' }, maxItems: 50 }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.maxLength(50),
      ),
    ),
    class: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({
          type: 'array',
          items: { type: 'string', enum: ['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'] },
        }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'])),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'string' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    systemAccountCodes: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'string' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    trackingItemIds: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'string', format: 'uuid' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    ),
    unassignedToTrackingCategoryIds: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'string', format: 'uuid' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    ),
  }),
  header: v.object({
    'xero-tenant-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: AccountBalancesResponseSchema,
})

export const getAccountMovementsHandler = defineHandler({
  query: v.object({
    accountingBasis: v.picklist(['ACCRUAL', 'CASH']),
    startDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    endDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    comparisonPeriodCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    comparisonPeriodSize: v.optional(v.picklist(['DAY', 'WEEK', 'MONTH', 'QUARTER', 'YEAR'])),
    accountIds: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'string', format: 'uuid' }, maxItems: 50 }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.maxLength(50),
      ),
    ),
    class: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({
          type: 'array',
          items: { type: 'string', enum: ['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'] },
        }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'])),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'string' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    systemAccountCodes: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'string' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    trackingItemIds: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'string', format: 'uuid' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    ),
    unassignedToTrackingCategoryIds: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'string', format: 'uuid' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    ),
  }),
  header: v.object({
    'xero-tenant-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: AccountMovementsResponseSchema,
})

export const getAccountTransactionsHandler = defineHandler({
  query: v.partial(
    v.object({
      accountingBasis: v.picklist(['ACCRUAL', 'CASH']),
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      accountIds: v.pipe(
        v.unknown(),
        v.metadata({
          type: 'array',
          items: { type: 'string', format: 'uuid' },
          maxItems: 20,
          minItems: 1,
        }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.minLength(1),
        v.maxLength(20),
      ),
      class: v.pipe(
        v.unknown(),
        v.metadata({
          type: 'array',
          items: { type: 'string', enum: ['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'] },
        }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'])),
      ),
      type: v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'string' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      systemAccountCodes: v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'string' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      include: v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'string', enum: ['trackingCategories'] } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('trackingCategories')),
      ),
      maxJournalNumber: v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64', minimum: 0 }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
      token: v.string(),
    }),
  ),
  header: v.object({
    'xero-tenant-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: AccountTransactionsResponseSchema,
})
