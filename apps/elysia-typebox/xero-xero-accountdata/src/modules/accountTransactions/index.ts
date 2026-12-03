import { Elysia, t } from 'elysia'
import {
  AccountTransactionLineSchema,
  AccountTransactionsResponseSchema,
  GatewayProblemSchema,
  LedgerDecimalSchema,
  LineSourceSchema,
  LineTaxRateSchema,
  TrackingItemDetailsSchema,
  TransactionAccountSchema,
} from '../../components/schemas'
import { AccountTransactionsModel } from './model'

export const accountTransactions = new Elysia()
  .model({
    AccountTransactionLine: AccountTransactionLineSchema,
    AccountTransactionsResponse: AccountTransactionsResponseSchema,
    GatewayProblem: GatewayProblemSchema,
    LedgerDecimal: LedgerDecimalSchema,
    LineSource: LineSourceSchema,
    LineTaxRate: LineTaxRateSchema,
    TrackingItemDetails: TrackingItemDetailsSchema,
    TransactionAccount: TransactionAccountSchema,
  })
  .get('/account-transactions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AccountTransactionsModel.getAccountTransactionsQuery,
    headers: AccountTransactionsModel.getAccountTransactionsHeaders,
    response: {
      200: 'AccountTransactionsResponse',
      400: t.Void(),
      401: 'GatewayProblem',
      403: 'GatewayProblem',
      404: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['AccountData'],
      summary:
        'Get general ledger account transactions between two dates, with pagination and filtering',
      description:
        "Retrieves transactions posted between `startDate` and `endDate` (inclusive),\noptionally filtered by account IDs, class, type, or system account code, with\ncursor-based pagination for large result sets.\n\n**First call:** omit `token`. Supply `accountingBasis`, `startDate`, and\n`endDate` (all required), plus any optional filters.\n\n**Continuation calls:** supply only `token`, taken from the previous response's\n`pagination.nextToken`. Do not send any other query parameters — they are\nignored if present, since the original request is captured by the token.\n\n### Pagination\n\n- Results are returned in pages of 200 lines.\n- Use `pagination.nextToken` from the response as the `token` query parameter to fetch\n  the next page. Send only the `token` query parameter on continuation requests — all\n  other query parameters are\n  ignored on a continuation call, since the original request's parameters are already\n  captured by the token.\n- The `token` value is an opaque string. Treat it as an opaque string only — do not\n  parse, modify, or construct it yourself. Tokens may expire.\n- When `pagination` is `null`, you've reached the last page.\n- The API captures a consistent snapshot at the time of the first request (via\n  `maxJournalNumber`), so transactions added while you are paginating through a\n  result set won't appear partway through, and won't cause duplicates or gaps.\n\n### Filtering\n\n- Filter by `accountIds`, `class`, `type`, and/or `systemAccountCodes`. These can be\n  combined freely — when more than one is supplied, the server returns only\n  transactions for accounts that match **all** of the supplied filters (an\n  intersection, not a union).\n- `type` values are matched case-sensitively, so use uppercase (for example `BANK`). Inventory\n  asset accounts are reported as, and can only be filtered by, `INVENTORY`; filtering by\n  their underlying account type does not match them.\n- Use `systemAccountCodes=NONE` to match accounts that have no system account code.\n- Filters are only read from the first request in a pagination sequence — see\n  Pagination above.\n\n### Bank accounts\n\nBank account transactions are only available to users with bank account view permission for\nthe organisation.\n\n- If the user lacks this permission and the request includes `BANK` in `type`, or lists a\n  bank account in `accountIds`, it is rejected with `403 Forbidden`.\n- For all other requests, including unfiltered requests, bank account transactions are\n  silently excluded from the results for users without this permission.\n",
      operationId: 'getAccountTransactions',
      security: [{ OAuth2: ['accountdata.transactions.read'] }],
    },
  })
