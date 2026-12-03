import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        authorization: v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId',
    sValidator('param', v.object({ AccountId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        authorization: v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/balances',
    sValidator('param', v.object({ AccountId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        authorization: v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/beneficiaries',
    sValidator('param', v.object({ AccountId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        authorization: v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/direct-debits',
    sValidator('param', v.object({ AccountId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        authorization: v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/offers',
    sValidator('param', v.object({ AccountId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        authorization: v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/parties',
    sValidator('param', v.object({ AccountId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        authorization: v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/party',
    sValidator('param', v.object({ AccountId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        authorization: v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/product',
    sValidator('param', v.object({ AccountId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        authorization: v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/scheduled-payments',
    sValidator('param', v.object({ AccountId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        authorization: v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/standing-orders',
    sValidator('param', v.object({ AccountId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        authorization: v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/statements',
    sValidator('param', v.object({ AccountId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fromStatementDateTime: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2026-01-01T00:00:00'] }),
          ),
          toStatementDateTime: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2026-12-31T23:59:59'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        authorization: v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/statements/:StatementId',
    sValidator('param', v.object({ StatementId: v.string(), AccountId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        authorization: v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/statements/:StatementId/file',
    sValidator('param', v.object({ StatementId: v.string(), AccountId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        authorization: v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/statements/:StatementId/transactions',
    sValidator('param', v.object({ StatementId: v.string(), AccountId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        authorization: v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/transactions',
    sValidator('param', v.object({ AccountId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fromBookingDateTime: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2026-01-01T00:00:00'] }),
          ),
          toBookingDateTime: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2026-12-31T23:59:59'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        authorization: v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
