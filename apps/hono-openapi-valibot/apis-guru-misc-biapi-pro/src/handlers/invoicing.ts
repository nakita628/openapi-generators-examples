import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const invoicingHandler = new Hono().get(
  '/invoicing',
  describeRoute({
    description:
      'You can get all the invoicing data or just specific ones by using the available parameters.<br><br>If no parameters are specified, no invoicing data is returned.<br><br>',
    responses: { '200': { description: 'standard HTTP response' } },
    summary: 'Get invoicing data for a given period (default is the current month).',
    tags: ['Banks'],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        min_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        max_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        users_synced: v.string(),
        users_bank: v.string(),
        users_bill: v.string(),
        accounts_synced: v.string(),
        subscriptions_synced: v.string(),
        connections_synced: v.string(),
        connections_account: v.string(),
        transfers_synced: v.string(),
        payments_synced: v.string(),
        all: v.string(),
        detail: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
