import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const LedgerDecimalSchema = Schema.Struct({
  value: Schema.Number.annotate({ description: 'Amount value (always positive).' }),
  type: Schema.Literals(['DEBIT', 'CREDIT']),
})

export type LedgerDecimal = Schema.Schema.Type<typeof LedgerDecimalSchema>

export const AccountSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.String,
  class: Schema.Literals(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE']),
  type: Schema.String.annotate({
    description:
      "Account type (e.g. `BANK`, `CURRENT`). Reported as `INVENTORY` for inventory\nasset accounts, regardless of the account's underlying type.\n",
  }),
  status: Schema.Literals(['ACTIVE', 'ARCHIVED', 'DELETED']),
  systemAccountCode: Schema.String.annotate({
    description: 'System account code, or `NONE` if the account has no system account code.',
  }),
})

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountBalanceSchema = Schema.Struct({
  accountId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The account this balance is for.',
  }),
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The date this balance applies to (YYYY-MM-DD).' }),
  balance: LedgerDecimalSchema,
  signedBalance: Schema.Number.annotate({
    description: 'Balance as a signed number (positive for debit, negative for credit).',
  }),
  account: AccountSchema,
})

export type AccountBalance = Schema.Schema.Type<typeof AccountBalanceSchema>

export const AccountBalancesResponseSchema = Schema.Struct({
  accountBalances: Schema.Array(AccountBalanceSchema),
})

export type AccountBalancesResponse = Schema.Schema.Type<typeof AccountBalancesResponseSchema>

export const ProblemDetailsSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI reference identifying the problem type.' }),
  ),
  title: Schema.String.annotate({ description: 'Short, human-readable summary.' }),
  status: Schema.Number.check(Schema.isInt()).annotate({ description: 'HTTP status code.' }),
  detail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Detailed explanation of the problem.' }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI reference identifying the specific occurrence.' }),
  ),
}).annotate({ description: 'Problem details for HTTP APIs, in the style of RFC 7807.' })

export type ProblemDetails = Schema.Schema.Type<typeof ProblemDetailsSchema>

export const AccountingDateRangeSchema = Schema.Struct({
  startDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  endDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
})

export type AccountingDateRange = Schema.Schema.Type<typeof AccountingDateRangeSchema>

export const AccountMovementSchema = Schema.Struct({
  accountId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The account this movement is for.',
  }),
  dateRange: AccountingDateRangeSchema,
  debits: Schema.Number.annotate({
    description: 'Total debits posted to this account within the date range.',
  }),
  credits: Schema.Number.annotate({
    description: 'Total credits posted to this account within the date range.',
  }),
  movement: LedgerDecimalSchema,
  signedMovement: Schema.Number.annotate({
    description: 'Movement as a signed number (positive for debit, negative for credit).',
  }),
  taxDebits: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Total tax debits within the date range. Omitted from the response when tax values are not available.',
    }),
  ),
  taxCredits: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Total tax credits within the date range. Omitted from the response when tax values are not available.',
    }),
  ),
  signedTaxMovement: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Tax movement as a signed number (positive for debit, negative for credit). Omitted from the response when tax values are not available.',
    }),
  ),
  account: AccountSchema,
})

export type AccountMovement = Schema.Schema.Type<typeof AccountMovementSchema>

export const AccountMovementsResponseSchema = Schema.Struct({
  accountMovements: Schema.Array(AccountMovementSchema),
})

export type AccountMovementsResponse = Schema.Schema.Type<typeof AccountMovementsResponseSchema>

export const TransactionAccountSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.String,
  class: Schema.Literals(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE']),
  type: Schema.String.annotate({
    description:
      "Account type (e.g. `BANK`, `CURRENT`). Reported as `INVENTORY` for inventory\nasset accounts, regardless of the account's underlying type.\n",
  }),
  status: Schema.Literals(['ACTIVE', 'ARCHIVED', 'DELETED']),
  systemAccountCode: Schema.String.annotate({
    description: 'System account code, or `NONE` if the account has no system account code.',
  }),
})

export type TransactionAccount = Schema.Schema.Type<typeof TransactionAccountSchema>

export const LineSourceSchema = Schema.Struct({
  documentId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  documentType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  eventType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  contactId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  contactName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  reference: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({
  description:
    'The originating document/event for this transaction line. Always present; its fields are null when the source is unknown.',
})

export type LineSource = Schema.Schema.Type<typeof LineSourceSchema>

export const LineTaxRateSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  percentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
}).annotate({
  description:
    'The tax rate applied to this transaction line. Always present; its fields are null when no tax rate applies.',
})

export type LineTaxRate = Schema.Schema.Type<typeof LineTaxRateSchema>

export const TrackingItemDetailsSchema = Schema.Struct({
  categoryName: Schema.String,
  optionId: Schema.String.check(Schema.isUUID()),
  optionName: Schema.String,
})

export type TrackingItemDetails = Schema.Schema.Type<typeof TrackingItemDetailsSchema>

export const AccountTransactionLineSchema = Schema.Struct({
  journalNumber: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unique journal number for this transaction.' }),
  journalDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Accounting date of the transaction (YYYY-MM-DD).' }),
  description: Schema.String.annotate({
    description:
      'Line description, falling back to the journal narration. Empty if neither is set.',
  }),
  account: TransactionAccountSchema,
  netAmount: LedgerDecimalSchema,
  signedNetAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Net amount as a signed number (positive for debit, negative for credit).',
    }),
  ),
  taxAmount: Schema.optionalKey(LedgerDecimalSchema),
  signedTaxAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Tax amount as a signed number (positive for debit, negative for credit).',
    }),
  ),
  source: LineSourceSchema,
  taxRate: LineTaxRateSchema,
  trackingCategories: Schema.optionalKey(
    Schema.Record(Schema.String, TrackingItemDetailsSchema).annotate({
      description:
        'Present only when `include=trackingCategories` was requested, and omitted otherwise. Keys are\ntracking category IDs (UUIDs); values describe the selected tracking option. The object is empty\nwhen the line has no tracking.\n',
    }),
  ),
})

export type AccountTransactionLine = Schema.Schema.Type<typeof AccountTransactionLineSchema>

export const AccountTransactionsResponseSchema = Schema.Struct({
  currencyCode: Schema.String.annotate({
    description: "Organisation's base currency code (ISO 4217).",
    jsonSchemaExamples: ['USD'],
  }),
  maxJournalNumber: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'Maximum journal number included in this result set. Captured at the first\nrequest and held constant across all pages for consistency.\n',
      jsonSchemaExamples: [546],
    }),
  lines: Schema.Array(AccountTransactionLineSchema).annotate({
    description: 'Transaction lines for this page (max 200).',
  }),
  pagination: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        pageSize: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [200] }),
        nextToken: Schema.String.annotate({
          description:
            'Opaque continuation token for the next page. Send it as the `token` query parameter to retrieve the next page.',
          jsonSchemaExamples: ['ZXhhbXBsZS1jb250aW51YXRpb24tdG9rZW4'],
        }),
      }),
    ).annotate({
      description:
        'Pagination metadata. `null` on the last page, including when there are no results.',
    }),
  ),
})

export type AccountTransactionsResponse = Schema.Schema.Type<
  typeof AccountTransactionsResponseSchema
>

export const FieldProblemSchema = Schema.Struct({
  fieldName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the offending parameter, or an empty string when the failure is not tied to one parameter.',
    }),
  ),
  type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  status: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  detail: Schema.optionalKey(Schema.NullOr(Schema.String)),
  instance: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ description: 'A single validation failure.' })

export type FieldProblem = Schema.Schema.Type<typeof FieldProblemSchema>

export const ValidationProblemSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI reference identifying the problem type.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Short, human-readable summary.' }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'HTTP status code.' }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Detailed explanation of the problem.' }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI reference identifying the specific occurrence.' }),
  ),
  fieldValidationErrors: Schema.optionalKey(Schema.Array(FieldProblemSchema)),
}).annotate({ description: 'Returned with `400 Bad Request` when the request fails validation.' })

export type ValidationProblem = Schema.Schema.Type<typeof ValidationProblemSchema>

export const GatewayProblemSchema = Schema.Struct({
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Title: Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
  Status: Schema.Number.check(Schema.isInt32()),
  Detail: Schema.optionalKey(Schema.String),
  Instance: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The correlation ID of the request, also returned in the `Xero-Correlation-Id` header.',
    }),
  ),
  Extensions: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
}).annotate({
  description:
    'Error body produced by the Xero API gateway (authentication, authorisation and tenant checks). Note the PascalCase property names.',
})

export type GatewayProblem = Schema.Schema.Type<typeof GatewayProblemSchema>

export const XeroTenantIdParamsSchema = Schema.String.check(Schema.isUUID())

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
      schema: Schema.String,
    },
    'Xero-Correlation-Id': {
      description: 'The correlation ID of the request.',
      schema: Schema.String.check(Schema.isUUID()),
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
      schema: Schema.Number.check(Schema.isInt()),
      example: 33155,
    },
    'X-Rate-Limit-Problem': {
      description: 'The limit that was exceeded, for example `day`.',
      schema: Schema.String,
      example: 'day',
    },
    'X-DayLimit-Remaining': {
      description: 'Calls remaining for the app and organisation today.',
      schema: Schema.Number.check(Schema.isInt()),
      example: 0,
    },
    'Xero-Correlation-Id': {
      description: 'The correlation ID of the request.',
      schema: Schema.String.check(Schema.isUUID()),
    },
  },
}
export const InternalErrorResponse = {
  description:
    '**Internal Server Error** - An unexpected error occurred. The request can be retried. The response body is not guaranteed to follow a particular format.\n',
}

export const getAccountBalancesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountingBasis: Schema.Literals(['ACCRUAL', 'CASH']),
      date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      comparisonPeriodCount: Schema.optionalKey(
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
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ),
      ),
      comparisonPeriodSize: Schema.optionalKey(
        Schema.Literals(['DAY', 'WEEK', 'MONTH', 'QUARTER', 'YEAR']),
      ),
      accountIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isMaxLength(50)),
          ),
        ),
      ),
      class: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'])),
          ),
        ),
      ),
      type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      systemAccountCodes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      trackingItemIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
        ),
      ),
      unassignedToTrackingCategoryIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(AccountBalancesResponseSchema),
})

export const getAccountMovementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountingBasis: Schema.Literals(['ACCRUAL', 'CASH']),
      startDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      endDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      comparisonPeriodCount: Schema.optionalKey(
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
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ),
      ),
      comparisonPeriodSize: Schema.optionalKey(
        Schema.Literals(['DAY', 'WEEK', 'MONTH', 'QUARTER', 'YEAR']),
      ),
      accountIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isMaxLength(50)),
          ),
        ),
      ),
      class: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'])),
          ),
        ),
      ),
      type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      systemAccountCodes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      trackingItemIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
        ),
      ),
      unassignedToTrackingCategoryIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(AccountMovementsResponseSchema),
})

export const getAccountTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountingBasis: Schema.optionalKey(Schema.Literals(['ACCRUAL', 'CASH'])),
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      endDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      accountIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(20),
            ),
          ),
        ),
      ),
      class: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'])),
          ),
        ),
      ),
      type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      systemAccountCodes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('trackingCategories'))),
        ),
      ),
      maxJournalNumber: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
      ),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(AccountTransactionsResponseSchema),
})
