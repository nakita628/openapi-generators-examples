import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        min_date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        max_date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        users_synced: Schema.optionalKey(Schema.String),
        users_bank: Schema.optionalKey(Schema.String),
        users_bill: Schema.optionalKey(Schema.String),
        accounts_synced: Schema.optionalKey(Schema.String),
        subscriptions_synced: Schema.optionalKey(Schema.String),
        connections_synced: Schema.optionalKey(Schema.String),
        connections_account: Schema.optionalKey(Schema.String),
        transfers_synced: Schema.optionalKey(Schema.String),
        payments_synced: Schema.optionalKey(Schema.String),
        all: Schema.optionalKey(Schema.String),
        detail: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
