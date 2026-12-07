import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const LedgerDecimalSchema = Type.Object(
  {
    value: Type.Number({ description: 'Amount value (always positive).' }),
    type: Type.Union([Type.Literal('DEBIT'), Type.Literal('CREDIT')]),
  },
  { ref: 'LedgerDecimal' },
)

export type LedgerDecimal = Static<typeof LedgerDecimalSchema>

export const AccountSchema = Type.Object(
  {
    code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.String(),
    class: Type.Union([
      Type.Literal('ASSET'),
      Type.Literal('LIABILITY'),
      Type.Literal('EQUITY'),
      Type.Literal('REVENUE'),
      Type.Literal('EXPENSE'),
    ]),
    type: Type.String({
      description:
        "Account type (e.g. `BANK`, `CURRENT`). Reported as `INVENTORY` for inventory\nasset accounts, regardless of the account's underlying type.\n",
    }),
    status: Type.Union([Type.Literal('ACTIVE'), Type.Literal('ARCHIVED'), Type.Literal('DELETED')]),
    systemAccountCode: Type.String({
      description: 'System account code, or `NONE` if the account has no system account code.',
    }),
  },
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const AccountBalanceSchema = Type.Object(
  {
    accountId: Type.String({ format: 'uuid', description: 'The account this balance is for.' }),
    date: Type.String({
      format: 'date',
      description: 'The date this balance applies to (YYYY-MM-DD).',
    }),
    balance: LedgerDecimalSchema,
    signedBalance: Type.Number({
      description: 'Balance as a signed number (positive for debit, negative for credit).',
    }),
    account: AccountSchema,
  },
  { ref: 'AccountBalance' },
)

export type AccountBalance = Static<typeof AccountBalanceSchema>

export const AccountBalancesResponseSchema = Type.Object(
  { accountBalances: Type.Array(AccountBalanceSchema) },
  { ref: 'AccountBalancesResponse' },
)

export type AccountBalancesResponse = Static<typeof AccountBalancesResponseSchema>

export const ProblemDetailsSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({ description: 'URI reference identifying the problem type.' }),
    ),
    title: Type.String({ description: 'Short, human-readable summary.' }),
    status: Type.Integer({ description: 'HTTP status code.' }),
    detail: Type.Optional(Type.String({ description: 'Detailed explanation of the problem.' })),
    instance: Type.Optional(
      Type.String({ description: 'URI reference identifying the specific occurrence.' }),
    ),
  },
  {
    ref: 'ProblemDetails',
    description: 'Problem details for HTTP APIs, in the style of RFC 7807.',
  },
)

export type ProblemDetails = Static<typeof ProblemDetailsSchema>

export const AccountingDateRangeSchema = Type.Object(
  { startDate: Type.String({ format: 'date' }), endDate: Type.String({ format: 'date' }) },
  { ref: 'AccountingDateRange' },
)

export type AccountingDateRange = Static<typeof AccountingDateRangeSchema>

export const AccountMovementSchema = Type.Object(
  {
    accountId: Type.String({ format: 'uuid', description: 'The account this movement is for.' }),
    dateRange: AccountingDateRangeSchema,
    debits: Type.Number({
      description: 'Total debits posted to this account within the date range.',
    }),
    credits: Type.Number({
      description: 'Total credits posted to this account within the date range.',
    }),
    movement: LedgerDecimalSchema,
    signedMovement: Type.Number({
      description: 'Movement as a signed number (positive for debit, negative for credit).',
    }),
    taxDebits: Type.Optional(
      Type.Number({
        description:
          'Total tax debits within the date range. Omitted from the response when tax values are not available.',
      }),
    ),
    taxCredits: Type.Optional(
      Type.Number({
        description:
          'Total tax credits within the date range. Omitted from the response when tax values are not available.',
      }),
    ),
    signedTaxMovement: Type.Optional(
      Type.Number({
        description:
          'Tax movement as a signed number (positive for debit, negative for credit). Omitted from the response when tax values are not available.',
      }),
    ),
    account: AccountSchema,
  },
  { ref: 'AccountMovement' },
)

export type AccountMovement = Static<typeof AccountMovementSchema>

export const AccountMovementsResponseSchema = Type.Object(
  { accountMovements: Type.Array(AccountMovementSchema) },
  { ref: 'AccountMovementsResponse' },
)

export type AccountMovementsResponse = Static<typeof AccountMovementsResponseSchema>

export const TransactionAccountSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.String(),
    class: Type.Union([
      Type.Literal('ASSET'),
      Type.Literal('LIABILITY'),
      Type.Literal('EQUITY'),
      Type.Literal('REVENUE'),
      Type.Literal('EXPENSE'),
    ]),
    type: Type.String({
      description:
        "Account type (e.g. `BANK`, `CURRENT`). Reported as `INVENTORY` for inventory\nasset accounts, regardless of the account's underlying type.\n",
    }),
    status: Type.Union([Type.Literal('ACTIVE'), Type.Literal('ARCHIVED'), Type.Literal('DELETED')]),
    systemAccountCode: Type.String({
      description: 'System account code, or `NONE` if the account has no system account code.',
    }),
  },
  { ref: 'TransactionAccount' },
)

export type TransactionAccount = Static<typeof TransactionAccountSchema>

export const LineSourceSchema = Type.Object(
  {
    documentId: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    documentType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    eventType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contactId: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    contactName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    reference: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'LineSource',
    description:
      'The originating document/event for this transaction line. Always present; its fields are null when the source is unknown.',
  },
)

export type LineSource = Static<typeof LineSourceSchema>

export const LineTaxRateSchema = Type.Object(
  {
    code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    percentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  {
    ref: 'LineTaxRate',
    description:
      'The tax rate applied to this transaction line. Always present; its fields are null when no tax rate applies.',
  },
)

export type LineTaxRate = Static<typeof LineTaxRateSchema>

export const TrackingItemDetailsSchema = Type.Object(
  {
    categoryName: Type.String(),
    optionId: Type.String({ format: 'uuid' }),
    optionName: Type.String(),
  },
  { ref: 'TrackingItemDetails' },
)

export type TrackingItemDetails = Static<typeof TrackingItemDetailsSchema>

export const AccountTransactionLineSchema = Type.Object(
  {
    journalNumber: Type.Integer({ description: 'Unique journal number for this transaction.' }),
    journalDate: Type.String({
      format: 'date',
      description: 'Accounting date of the transaction (YYYY-MM-DD).',
    }),
    description: Type.String({
      description:
        'Line description, falling back to the journal narration. Empty if neither is set.',
    }),
    account: TransactionAccountSchema,
    netAmount: LedgerDecimalSchema,
    signedNetAmount: Type.Optional(
      Type.Number({
        description: 'Net amount as a signed number (positive for debit, negative for credit).',
      }),
    ),
    taxAmount: Type.Optional(LedgerDecimalSchema),
    signedTaxAmount: Type.Optional(
      Type.Number({
        description: 'Tax amount as a signed number (positive for debit, negative for credit).',
      }),
    ),
    source: LineSourceSchema,
    taxRate: LineTaxRateSchema,
    trackingCategories: Type.Optional(
      Type.Record(Type.String(), TrackingItemDetailsSchema, {
        description:
          'Present only when `include=trackingCategories` was requested, and omitted otherwise. Keys are\ntracking category IDs (UUIDs); values describe the selected tracking option. The object is empty\nwhen the line has no tracking.\n',
      }),
    ),
  },
  { ref: 'AccountTransactionLine' },
)

export type AccountTransactionLine = Static<typeof AccountTransactionLineSchema>

export const AccountTransactionsResponseSchema = Type.Object(
  {
    currencyCode: Type.String({
      description: "Organisation's base currency code (ISO 4217).",
      examples: ['USD'],
    }),
    maxJournalNumber: Type.Integer({
      description:
        'Maximum journal number included in this result set. Captured at the first\nrequest and held constant across all pages for consistency.\n',
      examples: [546],
    }),
    lines: Type.Array(AccountTransactionLineSchema, {
      description: 'Transaction lines for this page (max 200).',
    }),
    pagination: Type.Optional(
      Type.Union([
        Type.Object(
          {
            pageSize: Type.Integer({ minimum: -2147483648, maximum: 2147483647, examples: [200] }),
            nextToken: Type.String({
              description:
                'Opaque continuation token for the next page. Send it as the `token` query parameter to retrieve the next page.',
              examples: ['ZXhhbXBsZS1jb250aW51YXRpb24tdG9rZW4'],
            }),
          },
          {
            description:
              'Pagination metadata. `null` on the last page, including when there are no results.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AccountTransactionsResponse' },
)

export type AccountTransactionsResponse = Static<typeof AccountTransactionsResponseSchema>

export const FieldProblemSchema = Type.Object(
  {
    fieldName: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the offending parameter, or an empty string when the failure is not tied to one parameter.',
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    detail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    instance: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'FieldProblem', description: 'A single validation failure.' },
)

export type FieldProblem = Static<typeof FieldProblemSchema>

export const ValidationProblemSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({ description: 'URI reference identifying the problem type.' }),
    ),
    title: Type.Optional(Type.String({ description: 'Short, human-readable summary.' })),
    status: Type.Optional(Type.Integer({ description: 'HTTP status code.' })),
    detail: Type.Optional(Type.String({ description: 'Detailed explanation of the problem.' })),
    instance: Type.Optional(
      Type.String({ description: 'URI reference identifying the specific occurrence.' }),
    ),
    fieldValidationErrors: Type.Optional(Type.Array(FieldProblemSchema)),
  },
  {
    ref: 'ValidationProblem',
    description: 'Returned with `400 Bad Request` when the request fails validation.',
  },
)

export type ValidationProblem = Static<typeof ValidationProblemSchema>

export const GatewayProblemSchema = Type.Object(
  {
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Title: Type.String({ examples: ['Unauthorized'] }),
    Status: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    Detail: Type.Optional(Type.String()),
    Instance: Type.Optional(
      Type.String({
        description:
          'The correlation ID of the request, also returned in the `Xero-Correlation-Id` header.',
      }),
    ),
    Extensions: Type.Optional(Type.Any()),
  },
  {
    ref: 'GatewayProblem',
    description:
      'Error body produced by the Xero API gateway (authentication, authorisation and tenant checks). Note the PascalCase property names.',
  },
)

export type GatewayProblem = Static<typeof GatewayProblemSchema>

export const XeroTenantIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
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
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'Xero-Correlation-Id': {
      description: 'The correlation ID of the request.',
      schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))),
    },
  },
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GatewayProblemSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Integer())),
      example: 33155,
    },
    'X-Rate-Limit-Problem': {
      description: 'The limit that was exceeded, for example `day`.',
      schema: resolver(toStandardSchemaV1(Type.String())),
      example: 'day',
    },
    'X-DayLimit-Remaining': {
      description: 'Calls remaining for the app and organisation today.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
      example: 0,
    },
    'Xero-Correlation-Id': {
      description: 'The correlation ID of the request.',
      schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))),
    },
  },
}
export const InternalErrorResponse = {
  description:
    '**Internal Server Error** - An unexpected error occurred. The request can be retried. The response body is not guaranteed to follow a particular format.\n',
}
