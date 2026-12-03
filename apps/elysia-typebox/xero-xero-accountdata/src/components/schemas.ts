import { t } from 'elysia'

export const LedgerDecimalSchema = t.Object({
  value: t.Number({ format: 'double', description: 'Amount value (always positive).' }),
  type: t.UnionEnum(['DEBIT', 'CREDIT'], { default: undefined }),
})

export const AccountSchema = t.Object({
  code: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.String(),
  class: t.UnionEnum(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'], {
    default: undefined,
  }),
  type: t.String({
    description:
      "Account type (e.g. `BANK`, `CURRENT`). Reported as `INVENTORY` for inventory\nasset accounts, regardless of the account's underlying type.\n",
  }),
  status: t.UnionEnum(['ACTIVE', 'ARCHIVED', 'DELETED'], { default: undefined }),
  systemAccountCode: t.String({
    description: 'System account code, or `NONE` if the account has no system account code.',
  }),
})

export const AccountBalanceSchema = t.Object({
  accountId: t.String({ format: 'uuid', description: 'The account this balance is for.' }),
  date: t.Date({ description: 'The date this balance applies to (YYYY-MM-DD).' }),
  balance: LedgerDecimalSchema,
  signedBalance: t.Number({
    format: 'double',
    description: 'Balance as a signed number (positive for debit, negative for credit).',
  }),
  account: AccountSchema,
})

export const AccountBalancesResponseSchema = t.Object({
  accountBalances: t.Array(AccountBalanceSchema),
})

export const ProblemDetailsSchema = t.Object(
  {
    type: t.Optional(t.String({ description: 'URI reference identifying the problem type.' })),
    title: t.String({ description: 'Short, human-readable summary.' }),
    status: t.Integer({ maximum: 9007199254740991, description: 'HTTP status code.' }),
    detail: t.Optional(t.String({ description: 'Detailed explanation of the problem.' })),
    instance: t.Optional(
      t.String({ description: 'URI reference identifying the specific occurrence.' }),
    ),
  },
  { description: 'Problem details for HTTP APIs, in the style of RFC 7807.' },
)

export const AccountingDateRangeSchema = t.Object({ startDate: t.Date(), endDate: t.Date() })

export const AccountMovementSchema = t.Object({
  accountId: t.String({ format: 'uuid', description: 'The account this movement is for.' }),
  dateRange: AccountingDateRangeSchema,
  debits: t.Number({
    format: 'double',
    description: 'Total debits posted to this account within the date range.',
  }),
  credits: t.Number({
    format: 'double',
    description: 'Total credits posted to this account within the date range.',
  }),
  movement: LedgerDecimalSchema,
  signedMovement: t.Number({
    format: 'double',
    description: 'Movement as a signed number (positive for debit, negative for credit).',
  }),
  taxDebits: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Total tax debits within the date range. Omitted from the response when tax values are not available.',
    }),
  ),
  taxCredits: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Total tax credits within the date range. Omitted from the response when tax values are not available.',
    }),
  ),
  signedTaxMovement: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Tax movement as a signed number (positive for debit, negative for credit). Omitted from the response when tax values are not available.',
    }),
  ),
  account: AccountSchema,
})

export const AccountMovementsResponseSchema = t.Object({
  accountMovements: t.Array(AccountMovementSchema),
})

export const TransactionAccountSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  code: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.String(),
  class: t.UnionEnum(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'], {
    default: undefined,
  }),
  type: t.String({
    description:
      "Account type (e.g. `BANK`, `CURRENT`). Reported as `INVENTORY` for inventory\nasset accounts, regardless of the account's underlying type.\n",
  }),
  status: t.UnionEnum(['ACTIVE', 'ARCHIVED', 'DELETED'], { default: undefined }),
  systemAccountCode: t.String({
    description: 'System account code, or `NONE` if the account has no system account code.',
  }),
})

export const LineSourceSchema = t.Object(
  {
    documentId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    documentType: t.Optional(t.Union([t.String(), t.Null()])),
    eventType: t.Optional(t.Union([t.String(), t.Null()])),
    contactId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    contactName: t.Optional(t.Union([t.String(), t.Null()])),
    reference: t.Optional(t.Union([t.String(), t.Null()])),
  },
  {
    description:
      'The originating document/event for this transaction line. Always present; its fields are null when the source is unknown.',
  },
)

export const LineTaxRateSchema = t.Object(
  {
    code: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    percentage: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
  },
  {
    description:
      'The tax rate applied to this transaction line. Always present; its fields are null when no tax rate applies.',
  },
)

export const TrackingItemDetailsSchema = t.Object({
  categoryName: t.String(),
  optionId: t.String({ format: 'uuid' }),
  optionName: t.String(),
})

export const AccountTransactionLineSchema = t.Object({
  journalNumber: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unique journal number for this transaction.',
  }),
  journalDate: t.Date({ description: 'Accounting date of the transaction (YYYY-MM-DD).' }),
  description: t.String({
    description:
      'Line description, falling back to the journal narration. Empty if neither is set.',
  }),
  account: TransactionAccountSchema,
  netAmount: LedgerDecimalSchema,
  signedNetAmount: t.Optional(
    t.Number({
      format: 'double',
      description: 'Net amount as a signed number (positive for debit, negative for credit).',
    }),
  ),
  taxAmount: t.Optional(LedgerDecimalSchema),
  signedTaxAmount: t.Optional(
    t.Number({
      format: 'double',
      description: 'Tax amount as a signed number (positive for debit, negative for credit).',
    }),
  ),
  source: LineSourceSchema,
  taxRate: LineTaxRateSchema,
  trackingCategories: t.Optional(
    t.Record(t.String(), TrackingItemDetailsSchema, {
      description:
        'Present only when `include=trackingCategories` was requested, and omitted otherwise. Keys are\ntracking category IDs (UUIDs); values describe the selected tracking option. The object is empty\nwhen the line has no tracking.\n',
    }),
  ),
})

export const AccountTransactionsResponseSchema = t.Object({
  currencyCode: t.String({
    example: 'USD',
    description: "Organisation's base currency code (ISO 4217).",
  }),
  maxJournalNumber: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 546,
    description:
      'Maximum journal number included in this result set. Captured at the first\nrequest and held constant across all pages for consistency.\n',
  }),
  lines: t.Array(AccountTransactionLineSchema, {
    description: 'Transaction lines for this page (max 200).',
  }),
  pagination: t.Optional(
    t.Union([
      t.Object(
        {
          pageSize: t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            example: 200,
          }),
          nextToken: t.String({
            example: 'ZXhhbXBsZS1jb250aW51YXRpb24tdG9rZW4',
            description:
              'Opaque continuation token for the next page. Send it as the `token` query parameter to retrieve the next page.',
          }),
        },
        {
          description:
            'Pagination metadata. `null` on the last page, including when there are no results.',
        },
      ),
      t.Null(),
    ]),
  ),
})

export const FieldProblemSchema = t.Object(
  {
    fieldName: t.Optional(
      t.Union([
        t.String({
          description:
            'The name of the offending parameter, or an empty string when the failure is not tied to one parameter.',
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    detail: t.Optional(t.Union([t.String(), t.Null()])),
    instance: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { description: 'A single validation failure.' },
)

export const ValidationProblemSchema = t.Object(
  {
    type: t.Optional(t.String({ description: 'URI reference identifying the problem type.' })),
    title: t.Optional(t.String({ description: 'Short, human-readable summary.' })),
    status: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'HTTP status code.' })),
    detail: t.Optional(t.String({ description: 'Detailed explanation of the problem.' })),
    instance: t.Optional(
      t.String({ description: 'URI reference identifying the specific occurrence.' }),
    ),
    fieldValidationErrors: t.Optional(t.Array(FieldProblemSchema)),
  },
  { description: 'Returned with `400 Bad Request` when the request fails validation.' },
)

export const GatewayProblemSchema = t.Object(
  {
    Type: t.Optional(t.Union([t.String(), t.Null()])),
    Title: t.String({ example: 'Unauthorized' }),
    Status: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    Detail: t.Optional(t.String()),
    Instance: t.Optional(
      t.String({
        description:
          'The correlation ID of the request, also returned in the `Xero-Correlation-Id` header.',
      }),
    ),
    Extensions: t.Optional(t.Object({})),
  },
  {
    description:
      'Error body produced by the Xero API gateway (authentication, authorisation and tenant checks). Note the PascalCase property names.',
  },
)
