import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BulkTransactionsSchema,
  PatchMonthCategoryWrapperSchema,
  PatchTransactionsWrapperSchema,
  PostAccountWrapperSchema,
  PostTransactionsWrapperSchema,
  PutTransactionWrapperSchema,
} from '../components'

export const budgetsHandler = new Hono()
  .get(
    '/budgets',
    sValidator(
      'query',
      type({
        'include_accounts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id',
    sValidator('param', type({ budget_id: 'string' })),
    sValidator(
      'query',
      type({
        'last_knowledge_of_server?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/accounts',
    sValidator('param', type({ budget_id: 'string' })),
    sValidator(
      'query',
      type({
        'last_knowledge_of_server?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/accounts',
    sValidator('param', type({ budget_id: 'string' })),
    sValidator('json', PostAccountWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/accounts/:account_id',
    sValidator('param', type({ budget_id: 'string', account_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/accounts/:account_id/transactions',
    sValidator('param', type({ budget_id: 'string', account_id: 'string' })),
    sValidator(
      'query',
      type({
        'since_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'type?': "'uncategorized' | 'unapproved'",
        'last_knowledge_of_server?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/categories',
    sValidator('param', type({ budget_id: 'string' })),
    sValidator(
      'query',
      type({
        'last_knowledge_of_server?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/categories/:category_id',
    sValidator('param', type({ budget_id: 'string', category_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/categories/:category_id/transactions',
    sValidator('param', type({ budget_id: 'string', category_id: 'string' })),
    sValidator(
      'query',
      type({
        'since_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'type?': "'uncategorized' | 'unapproved'",
        'last_knowledge_of_server?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/months',
    sValidator('param', type({ budget_id: 'string' })),
    sValidator(
      'query',
      type({
        'last_knowledge_of_server?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/months/:month',
    sValidator(
      'param',
      type({
        budget_id: 'string',
        month: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/months/:month/categories/:category_id',
    sValidator(
      'param',
      type({
        budget_id: 'string',
        month: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        category_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/budgets/:budget_id/months/:month/categories/:category_id',
    sValidator(
      'param',
      type({
        budget_id: 'string',
        month: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        category_id: 'string',
      }),
    ),
    sValidator('json', PatchMonthCategoryWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payee_locations',
    sValidator('param', type({ budget_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payee_locations/:payee_location_id',
    sValidator('param', type({ budget_id: 'string', payee_location_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees',
    sValidator('param', type({ budget_id: 'string' })),
    sValidator(
      'query',
      type({
        'last_knowledge_of_server?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id',
    sValidator('param', type({ budget_id: 'string', payee_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id/payee_locations',
    sValidator('param', type({ budget_id: 'string', payee_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id/transactions',
    sValidator('param', type({ budget_id: 'string', payee_id: 'string' })),
    sValidator(
      'query',
      type({
        'since_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'type?': "'uncategorized' | 'unapproved'",
        'last_knowledge_of_server?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/scheduled_transactions',
    sValidator('param', type({ budget_id: 'string' })),
    sValidator(
      'query',
      type({
        'last_knowledge_of_server?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/scheduled_transactions/:scheduled_transaction_id',
    sValidator('param', type({ budget_id: 'string', scheduled_transaction_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/settings',
    sValidator('param', type({ budget_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/transactions',
    sValidator('param', type({ budget_id: 'string' })),
    sValidator(
      'query',
      type({
        'since_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'type?': "'uncategorized' | 'unapproved'",
        'last_knowledge_of_server?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/transactions',
    sValidator('param', type({ budget_id: 'string' })),
    sValidator('json', PostTransactionsWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/budgets/:budget_id/transactions',
    sValidator('param', type({ budget_id: 'string' })),
    sValidator('json', PatchTransactionsWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/transactions/bulk',
    sValidator('param', type({ budget_id: 'string' })),
    sValidator('json', BulkTransactionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/transactions/import',
    sValidator('param', type({ budget_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/transactions/:transaction_id',
    sValidator('param', type({ budget_id: 'string', transaction_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/budgets/:budget_id/transactions/:transaction_id',
    sValidator('param', type({ budget_id: 'string', transaction_id: 'string' })),
    sValidator('json', PutTransactionWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/budgets/:budget_id/transactions/:transaction_id',
    sValidator('param', type({ budget_id: 'string', transaction_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
