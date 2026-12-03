import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountBalanceSchema,
  AccountBalancesResponseSchema,
  GatewayProblemSchema,
  LedgerDecimalSchema,
} from '../../components/schemas'
import { AccountBalancesModel } from './model'

export const accountBalances = new Elysia()
  .model({
    Account: AccountSchema,
    AccountBalance: AccountBalanceSchema,
    AccountBalancesResponse: AccountBalancesResponseSchema,
    GatewayProblem: GatewayProblemSchema,
    LedgerDecimal: LedgerDecimalSchema,
  })
  .get('/account-balances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AccountBalancesModel.getAccountBalancesQuery,
    headers: AccountBalancesModel.getAccountBalancesHeaders,
    response: {
      200: 'AccountBalancesResponse',
      400: t.Void(),
      401: 'GatewayProblem',
      403: 'GatewayProblem',
      404: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['AccountData'],
      summary: 'Get the balance of each general ledger account as at a given date',
      description:
        'Retrieves account balances as at `date`, optionally including balances for one or\nmore prior comparison periods, and optionally filtered by account class, type,\naccount IDs, system account code, or tracking item.\n\n### Filtering\n\n- Filter by `class`, `type`, `accountIds`, and/or `systemAccountCodes`. These can be\n  combined freely — when more than one is supplied, the server returns only accounts\n  that match **all** of the supplied filters (an intersection, not a union).\n- `type` values are matched case-sensitively, so use uppercase (for example `BANK`). Inventory\n  asset accounts are reported as, and can only be filtered by, `INVENTORY`; filtering by\n  their underlying account type does not match them.\n- `trackingItemIds` and `unassignedToTrackingCategoryIds` can be used independently of\n  the filters above to further narrow which accounts are returned.\n\n### Comparison periods\n\n- Supplying `comparisonPeriodCount` together with `comparisonPeriodSize` returns\n  additional balances at prior points in time, in addition to the balance at `date`.\n- The n-th comparison date is `date` shifted back n times `comparisonPeriodSize`. For `MONTH`,\n  `QUARTER`, and `YEAR` sizes, a `date` that falls on the last day of its month keeps landing\n  on the last day of the shifted month (so comparisons across February behave correctly).\n- `comparisonPeriodCount` and `comparisonPeriodSize` must be supplied together.\n\n### Bank accounts\n\nBank account data is only available to users with bank account view permission for the\norganisation.\n\n- If the request would include bank accounts and the user lacks this permission, it is\n  rejected with `403 Forbidden`. A request is treated as including bank accounts when it\n  has no account filters, filters by all five `class` values and nothing else, includes\n  `BANK` in `type`, or lists a bank account in `accountIds`.\n- For other requests (for example `class=ASSET`), bank accounts are silently excluded from\n  the response for users without this permission, instead of the request being rejected.\n\n### Results\n\nOnly accounts with a non-zero balance at a given date are returned; accounts and comparison\ndates with a net-zero balance are omitted, so the response can be empty.\n\n### Pagination\n\nThis endpoint does not paginate — all matching account balances are returned in a single\nresponse.\n',
      operationId: 'getAccountBalances',
      security: [{ OAuth2: ['accountdata.balances.read'] }],
    },
  })
