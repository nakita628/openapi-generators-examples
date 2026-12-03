import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    sValidator(
      'header',
      type({
        'x-fapi-auth-date?': 'string',
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        'x-customer-user-agent?': 'string',
        'sandbox-id': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId',
    sValidator('param', type({ accountId: type('string | null').describe('AccountId') })),
    sValidator(
      'header',
      type({
        'x-fapi-auth-date?': 'string',
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        'x-customer-user-agent?': 'string',
        'sandbox-id': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/balances',
    sValidator('param', type({ accountId: type('string | null').describe('AccountId') })),
    sValidator(
      'header',
      type({
        'x-fapi-auth-date?': 'string',
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        'x-customer-user-agent?': 'string',
        'sandbox-id': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/beneficiaries',
    sValidator('param', type({ accountId: type('string | null').describe('AccountId') })),
    sValidator(
      'header',
      type({
        'x-fapi-auth-date?': 'string',
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        'x-customer-user-agent?': 'string',
        'sandbox-id': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/parties',
    sValidator('param', type({ accountId: type('string | null').describe('AccountId') })),
    sValidator(
      'header',
      type({
        'x-fapi-auth-date?': 'string',
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        'x-customer-user-agent?': 'string',
        'sandbox-id': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/party',
    sValidator('param', type({ accountId: type('string | null').describe('AccountId') })),
    sValidator(
      'header',
      type({
        'x-fapi-auth-date?': 'string',
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        'x-customer-user-agent?': 'string',
        'sandbox-id': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/scheduled-payments',
    sValidator('param', type({ accountId: type('string | null').describe('AccountId') })),
    sValidator(
      'header',
      type({
        'x-fapi-auth-date?': 'string',
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        'x-customer-user-agent?': 'string',
        'sandbox-id': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/standing-orders',
    sValidator('param', type({ accountId: type('string | null').describe('AccountId') })),
    sValidator(
      'header',
      type({
        'x-fapi-auth-date?': 'string',
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        'x-customer-user-agent?': 'string',
        'sandbox-id': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/statements',
    sValidator('param', type({ accountId: type('string | null').describe('AccountId') })),
    sValidator(
      'query',
      type({
        'fromStatementDateTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The UTC ISO 8601 Date Time to filter statements FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
          ),
        'toStatementDateTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The UTC ISO 8601 Date Time to filter statements TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-fapi-auth-date?': 'string',
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        'x-customer-user-agent?': 'string',
        'sandbox-id': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/statements/:statementId',
    sValidator(
      'param',
      type({
        accountId: type('string | null').describe('AccountId'),
        statementId: type('string | null').describe('StatementId'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-fapi-auth-date?': 'string',
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        'x-customer-user-agent?': 'string',
        'sandbox-id': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/statements/:statementId/file',
    sValidator(
      'param',
      type({
        accountId: type('string | null').describe('AccountId'),
        statementId: type('string | null').describe('StatementId'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-fapi-auth-date?': 'string',
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        'x-customer-user-agent?': 'string',
        'sandbox-id': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/statements/:statementId/transactions',
    sValidator(
      'param',
      type({
        accountId: type('string | null').describe('AccountId'),
        statementId: type('string | null').describe('StatementId'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-fapi-auth-date?': 'string',
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        'x-customer-user-agent?': 'string',
        'sandbox-id': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/transactions',
    sValidator('param', type({ accountId: type('string | null').describe('AccountId') })),
    sValidator(
      'query',
      type({
        'fromBookingDateTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The UTC ISO 8601 Date Time to filter transactions FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
          ),
        'toBookingDateTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The UTC ISO 8601 Date Time to filter transactions TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-fapi-auth-date?': 'string',
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        'x-customer-user-agent?': 'string',
        'sandbox-id': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
