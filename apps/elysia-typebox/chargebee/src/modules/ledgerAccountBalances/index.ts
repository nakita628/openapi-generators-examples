import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  LedgerAccountBalanceSchema,
} from '../../components/schemas'
import { LedgerAccountBalancesModel } from './model'

export const ledgerAccountBalances = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    LedgerAccountBalance: LedgerAccountBalanceSchema,
  })
  .post('/ledger_account_balances/update_overdraft_limit', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: LedgerAccountBalancesModel.update_overdraft_limitHeaders,
    body: LedgerAccountBalancesModel.update_overdraft_limitBody,
    response: {
      200: LedgerAccountBalancesModel.update_overdraft_limitResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['ledger_account_balances'],
      summary: 'Update the overdraft limit',
      description:
        "Updates the [overdraft limit](/docs/api/ledger_account_balances#overdraft_balance_limit) for a subscription and credit unit.\n\nBy default, the overdraft limit for a credit unit is a single, site-wide value applied to every subscription. Use this operation to manually override that default for one `subscription_id`-`unit_id` pair --- for example, to raise the ceiling for a trusted high-value customer, or to let customers self-configure their own spending limit after credits are granted.  \n**Behavior**\n\n* Applies the new limit synchronously and returns the outcome in the same response --- there's no pending or asynchronous state.\n* Rejects the request immediately if the new limit is below what's already committed (`used_amount` + `hold_amount`) on the active overdraft balance. The limit isn't scheduled or retried later; the caller must resubmit once the balance permits it.\n* Requires that an overdraft balance already exists for the subscription and credit unit.\n* Leaves the [`provisioned_balance`](/docs/api/ledger_account_balances#provisioned_balance) and the site-level default untouched. Other subscriptions on the same credit unit continue to use the site default until they get their own override.  \n**Usage**\n\nUse this operation to raise or lower the overdraft ceiling for a specific subscription without changing the site-wide default --- for instance, extending more runway to an enterprise customer, or letting an end customer raise their own limit after receiving promotional credits.\n\nThe response echoes the `subscription_id`, `unit_id`, and `change_reason` inputs, and returns the resulting [`overdraft_balance`](/docs/api/ledger_account_balances#overdraft_balance) snapshot as well.\n",
      operationId: 'update_overdraft_limit',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/ledger_account_balances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: LedgerAccountBalancesModel.list_ledger_account_balancesQuery,
    headers: LedgerAccountBalancesModel.list_ledger_account_balancesHeaders,
    response: {
      200: LedgerAccountBalancesModel.list_ledger_account_balancesResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['ledger_account_balances'],
      summary: 'List ledger account balances',
      description:
        'Returns a paginated list of real-time credit balance snapshots for a subscription. Each item in the list is a [ledger_account_balance](/docs/api/ledger_account_balances) object, identified by a unique combination of `subscription_id, unit_id, unit_type`.\n',
      operationId: 'list_ledger_account_balances',
      security: [{ BasicAuth: [] }],
    },
  })
