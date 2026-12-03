import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const invoicingHandler = new Hono().get(
  '/invoicing',
  sValidator(
    'query',
    type({
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'users_synced?': 'string',
      'users_bank?': 'string',
      'users_bill?': 'string',
      'accounts_synced?': 'string',
      'subscriptions_synced?': 'string',
      'connections_synced?': 'string',
      'connections_account?': 'string',
      'transfers_synced?': 'string',
      'payments_synced?': 'string',
      'all?': 'string',
      'detail?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
