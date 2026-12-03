import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountMovementSchema,
  AccountMovementsResponseSchema,
  AccountingDateRangeSchema,
  GatewayProblemSchema,
  LedgerDecimalSchema,
} from '../../components/schemas'
import { AccountMovementsModel } from './model'

export const accountMovements = new Elysia()
  .model({
    Account: AccountSchema,
    AccountMovement: AccountMovementSchema,
    AccountMovementsResponse: AccountMovementsResponseSchema,
    AccountingDateRange: AccountingDateRangeSchema,
    GatewayProblem: GatewayProblemSchema,
    LedgerDecimal: LedgerDecimalSchema,
  })
  .get('/account-movements', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AccountMovementsModel.getAccountMovementsQuery,
    headers: AccountMovementsModel.getAccountMovementsHeaders,
    response: {
      200: 'AccountMovementsResponse',
      400: t.Void(),
      401: 'GatewayProblem',
      403: 'GatewayProblem',
      404: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['AccountData'],
      summary: 'Get the net movement of each general ledger account over a date range',
      description:
        'Retrieves account movements between `startDate` and `endDate`, optionally\nincluding movements for one or more prior comparison periods of the same length,\nand optionally filtered by account class, type, account IDs, system account code,\nor tracking item.\n\n### Filtering\n\n- Filter by `class`, `type`, `accountIds`, and/or `systemAccountCodes`. These can be\n  combined freely — when more than one is supplied, the server returns only accounts\n  that match **all** of the supplied filters (an intersection, not a union).\n- `type` values are matched case-sensitively, so use uppercase (for example `BANK`). Inventory\n  asset accounts are reported as, and can only be filtered by, `INVENTORY`; filtering by\n  their underlying account type does not match them.\n- `trackingItemIds` and `unassignedToTrackingCategoryIds` can be used independently of\n  the filters above to further narrow which accounts are returned.\n\n### Comparison periods\n\n- Supplying `comparisonPeriodCount` together with `comparisonPeriodSize` returns\n  additional movements for prior date ranges of the same length, in addition to the\n  movement between `startDate` and `endDate`.\n- Each comparison range is calculated by moving the primary range back by\n  `comparisonPeriodSize`, `comparisonPeriodCount` times. For `MONTH`, `QUARTER`, and\n  `YEAR` sizes, range boundaries that fall on the last day of a month keep landing on\n  the last day of the shifted month.\n- `comparisonPeriodCount` and `comparisonPeriodSize` must be supplied together.\n- The primary range and every comparison range must not overlap each other. A request\n  whose periods would overlap is rejected with `400 Bad Request`. Ranges that share a single boundary day count as\n  overlapping, which month-end adjustment can cause when shifting by `MONTH`, `QUARTER`, or\n  `YEAR`.\n\n### Bank accounts\n\nBank account data is only available to users with bank account view permission for the\norganisation.\n\n- If the request would include bank accounts and the user lacks this permission, it is\n  rejected with `403 Forbidden`. A request is treated as including bank accounts when it\n  has no account filters, filters by all five `class` values and nothing else, includes\n  `BANK` in `type`, or lists a bank account in `accountIds`.\n- For other requests (for example `class=ASSET`), bank accounts are silently excluded from\n  the response for users without this permission, instead of the request being rejected.\n\n### Pagination\n\nThis endpoint does not paginate — the full set of matching account movements is\nreturned in a single response.\n\n### Results\n\nOnly combinations of account and date range with non-zero movement are returned; comparison\nranges are not zero-filled. The response is a flat list with no guaranteed ordering.\n',
      operationId: 'getAccountMovements',
      security: [{ OAuth2: ['accountdata.movements.read'] }],
    },
  })
