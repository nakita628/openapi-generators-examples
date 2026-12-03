import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ProblemDetailsSchema,
  AccountTransactionsResponseSchema,
  ValidationProblemSchema,
  GatewayProblemSchema,
  UnauthorisedResponse,
  TooManyRequestsResponse,
  InternalErrorResponse,
} from '../components'

export const accountTransactionsHandler = new Hono().get(
  '/account-transactions',
  describeRoute({
    tags: ['AccountData'],
    operationId: 'getAccountTransactions',
    summary:
      'Get general ledger account transactions between two dates, with pagination and filtering',
    description:
      "Retrieves transactions posted between `startDate` and `endDate` (inclusive),\noptionally filtered by account IDs, class, type, or system account code, with\ncursor-based pagination for large result sets.\n\n**First call:** omit `token`. Supply `accountingBasis`, `startDate`, and\n`endDate` (all required), plus any optional filters.\n\n**Continuation calls:** supply only `token`, taken from the previous response's\n`pagination.nextToken`. Do not send any other query parameters — they are\nignored if present, since the original request is captured by the token.\n\n### Pagination\n\n- Results are returned in pages of 200 lines.\n- Use `pagination.nextToken` from the response as the `token` query parameter to fetch\n  the next page. Send only the `token` query parameter on continuation requests — all\n  other query parameters are\n  ignored on a continuation call, since the original request's parameters are already\n  captured by the token.\n- The `token` value is an opaque string. Treat it as an opaque string only — do not\n  parse, modify, or construct it yourself. Tokens may expire.\n- When `pagination` is `null`, you've reached the last page.\n- The API captures a consistent snapshot at the time of the first request (via\n  `maxJournalNumber`), so transactions added while you are paginating through a\n  result set won't appear partway through, and won't cause duplicates or gaps.\n\n### Filtering\n\n- Filter by `accountIds`, `class`, `type`, and/or `systemAccountCodes`. These can be\n  combined freely — when more than one is supplied, the server returns only\n  transactions for accounts that match **all** of the supplied filters (an\n  intersection, not a union).\n- `type` values are matched case-sensitively, so use uppercase (for example `BANK`). Inventory\n  asset accounts are reported as, and can only be filtered by, `INVENTORY`; filtering by\n  their underlying account type does not match them.\n- Use `systemAccountCodes=NONE` to match accounts that have no system account code.\n- Filters are only read from the first request in a pagination sequence — see\n  Pagination above.\n\n### Bank accounts\n\nBank account transactions are only available to users with bank account view permission for\nthe organisation.\n\n- If the user lacks this permission and the request includes `BANK` in `type`, or lists a\n  bank account in `accountIds`, it is rejected with `403 Forbidden`.\n- For all other requests, including unfiltered requests, bank account transactions are\n  silently excluded from the results for users without this permission.\n",
    responses: {
      '200': {
        description:
          "Success - returns account transactions with pagination.\n\n- `lines`: transaction lines for this page (max 200)\n- `pagination.nextToken`: token for the next page (`pagination` is `null` on the last page)\n- `currencyCode`: organisation's base currency\n- `maxJournalNumber`: the snapshot boundary used for pagination consistency\n",
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccountTransactionsResponseSchema)),
            examples: {
              firstPage: {
                summary: 'First page with more data available',
                value: {
                  currencyCode: 'USD',
                  maxJournalNumber: 546,
                  lines: [
                    {
                      journalNumber: 546,
                      journalDate: '2024-12-31',
                      description: 'Inventory Opening Balance',
                      account: {
                        id: '88ed287a-d039-4dca-b3e9-b5f7b125e39b',
                        code: '630',
                        name: 'Inventory',
                        class: 'ASSET',
                        type: 'INVENTORY',
                        status: 'ACTIVE',
                        systemAccountCode: 'NONE',
                      },
                      netAmount: { value: 80, type: 'CREDIT' },
                      signedNetAmount: -80,
                      taxAmount: { value: 0, type: 'CREDIT' },
                      signedTaxAmount: 0,
                      source: {
                        documentId: '4dbbb217-b8a6-42c1-acef-dc35ba440683',
                        documentType: 'PURCHASE_ORDER',
                        eventType: 'CREATE',
                        contactId: '1f2bdcdf-1c10-42b0-a6cc-f08ecd768a73',
                        contactName: 'Acme Supplies',
                        reference: 'PO-1042',
                      },
                      taxRate: { code: 'OUTPUT', name: 'GST on Sales', percentage: 10 },
                    },
                  ],
                  pagination: { pageSize: 200, nextToken: 'ZXhhbXBsZS1jb250aW51YXRpb24tdG9rZW4' },
                },
              },
              lastPage: {
                summary: 'Last page (no further pages)',
                value: {
                  currencyCode: 'USD',
                  maxJournalNumber: 546,
                  lines: [
                    {
                      journalNumber: 102,
                      journalDate: '2024-01-15',
                      description: 'Initial Inventory Stock',
                      account: {
                        id: '88ed287a-d039-4dca-b3e9-b5f7b125e39b',
                        code: '630',
                        name: 'Inventory',
                        class: 'ASSET',
                        type: 'INVENTORY',
                        status: 'ACTIVE',
                        systemAccountCode: 'NONE',
                      },
                      netAmount: { value: 5000, type: 'DEBIT' },
                      signedNetAmount: 5000,
                      taxAmount: { value: 0, type: 'DEBIT' },
                      signedTaxAmount: 0,
                      source: {
                        documentId: null,
                        documentType: null,
                        eventType: null,
                        contactId: null,
                        contactName: null,
                        reference: null,
                      },
                      taxRate: { code: null, name: null, percentage: null },
                    },
                  ],
                  pagination: null,
                },
              },
            },
          },
        },
      },
      '400': {
        description:
          '**Bad Request** - The request failed validation. The body is a `ValidationProblem` with a\n`fieldValidationErrors` array.\n\nCommon causes:\n- A required first-call parameter (`accountingBasis`, `startDate`, `endDate`) is missing, or a value is not a valid date or enum value\n- `endDate` before `startDate`\n- More than 20, or no, `accountIds` specified\n- An empty value in `type` or `systemAccountCodes`\n- `include` has a value other than `trackingCategories`\n- `maxJournalNumber` is negative\n- Invalid `token`, or a `token` that is no longer valid\n- The organisation is not active\n',
        content: {
          'application/problem+json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationProblemSchema)),
            examples: {
              invalidToken: {
                summary: 'Invalid continuation token',
                value: {
                  fieldValidationErrors: [
                    {
                      fieldName: 'token',
                      detail: "The value for the 'token' parameter was invalid.",
                    },
                  ],
                  title: 'Invalid Request',
                  status: 400,
                  detail:
                    "Validation errors:\r\nThe value for the 'token' parameter was invalid.\r\n",
                },
              },
            },
          },
        },
      },
      '401': UnauthorisedResponse,
      '403': {
        description:
          "**Forbidden** - Returned by the gateway when `Xero-Tenant-Id` is missing, or the token is not authorised for that organisation (a `GatewayProblem` body).\n\nThe service also returns `403` with no response body when the user's role does not allow reading account transactions, or when the request would include bank accounts and the user lacks bank account view permission (see Bank accounts above).\n",
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GatewayProblemSchema)),
            example: {
              Type: null,
              Title: 'Forbidden',
              Status: 403,
              Detail: 'AuthenticationUnsuccessful',
              Instance: '07b4c7cd-b60d-4d8b-bd03-96a1244d1d3d',
              Extensions: {},
            },
          },
        },
      },
      '404': {
        description:
          '**Not Found** - One or more requested `accountIds` do not exist for this organisation, or the organisation was not found.\n',
        content: {
          'application/problem+json': {
            schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            example: {
              title: 'Account could not be found',
              status: 404,
              detail: 'One or more of the specified account IDs could not be found.',
            },
          },
        },
      },
      '429': TooManyRequestsResponse,
      '500': InternalErrorResponse,
    },
    security: [{ OAuth2: ['accountdata.transactions.read'] }],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
          ),
        ),
        token: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'xero-tenant-id': Schema.String.check(Schema.isUUID()) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
