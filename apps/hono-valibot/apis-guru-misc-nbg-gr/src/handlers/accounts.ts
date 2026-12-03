import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(v.string()),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        'x-customer-user-agent': v.optional(v.string()),
        'sandbox-id': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId',
    sValidator(
      'param',
      v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(v.string()),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        'x-customer-user-agent': v.optional(v.string()),
        'sandbox-id': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/balances',
    sValidator(
      'param',
      v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(v.string()),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        'x-customer-user-agent': v.optional(v.string()),
        'sandbox-id': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/beneficiaries',
    sValidator(
      'param',
      v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(v.string()),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        'x-customer-user-agent': v.optional(v.string()),
        'sandbox-id': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/parties',
    sValidator(
      'param',
      v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(v.string()),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        'x-customer-user-agent': v.optional(v.string()),
        'sandbox-id': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/party',
    sValidator(
      'param',
      v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(v.string()),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        'x-customer-user-agent': v.optional(v.string()),
        'sandbox-id': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/scheduled-payments',
    sValidator(
      'param',
      v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(v.string()),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        'x-customer-user-agent': v.optional(v.string()),
        'sandbox-id': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/standing-orders',
    sValidator(
      'param',
      v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(v.string()),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        'x-customer-user-agent': v.optional(v.string()),
        'sandbox-id': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/statements',
    sValidator(
      'param',
      v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          fromStatementDateTime: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The UTC ISO 8601 Date Time to filter statements FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
            ),
          ),
          toStatementDateTime: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The UTC ISO 8601 Date Time to filter statements TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(v.string()),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        'x-customer-user-agent': v.optional(v.string()),
        'sandbox-id': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/statements/:statementId',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')),
        statementId: v.pipe(v.nullable(v.string()), v.description('StatementId')),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(v.string()),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        'x-customer-user-agent': v.optional(v.string()),
        'sandbox-id': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/statements/:statementId/file',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')),
        statementId: v.pipe(v.nullable(v.string()), v.description('StatementId')),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(v.string()),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        'x-customer-user-agent': v.optional(v.string()),
        'sandbox-id': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/statements/:statementId/transactions',
    sValidator(
      'param',
      v.object({
        accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')),
        statementId: v.pipe(v.nullable(v.string()), v.description('StatementId')),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(v.string()),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        'x-customer-user-agent': v.optional(v.string()),
        'sandbox-id': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/transactions',
    sValidator(
      'param',
      v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          fromBookingDateTime: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The UTC ISO 8601 Date Time to filter transactions FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
            ),
          ),
          toBookingDateTime: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The UTC ISO 8601 Date Time to filter transactions TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(v.string()),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        'x-customer-user-agent': v.optional(v.string()),
        'sandbox-id': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
