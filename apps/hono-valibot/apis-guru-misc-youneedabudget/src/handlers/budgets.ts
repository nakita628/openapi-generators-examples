import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          include_accounts: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id',
    sValidator('param', v.object({ budget_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          last_knowledge_of_server: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/accounts',
    sValidator('param', v.object({ budget_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          last_knowledge_of_server: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/accounts',
    sValidator('param', v.object({ budget_id: v.string() })),
    sValidator('json', PostAccountWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/accounts/:account_id',
    sValidator(
      'param',
      v.object({
        budget_id: v.string(),
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/accounts/:account_id/transactions',
    sValidator('param', v.object({ budget_id: v.string(), account_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          since_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          type: v.picklist(['uncategorized', 'unapproved']),
          last_knowledge_of_server: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/categories',
    sValidator('param', v.object({ budget_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          last_knowledge_of_server: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/categories/:category_id',
    sValidator('param', v.object({ budget_id: v.string(), category_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/categories/:category_id/transactions',
    sValidator('param', v.object({ budget_id: v.string(), category_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          since_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          type: v.picklist(['uncategorized', 'unapproved']),
          last_knowledge_of_server: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/months',
    sValidator('param', v.object({ budget_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          last_knowledge_of_server: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/months/:month',
    sValidator(
      'param',
      v.object({
        budget_id: v.string(),
        month: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/months/:month/categories/:category_id',
    sValidator(
      'param',
      v.object({
        budget_id: v.string(),
        month: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        category_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/budgets/:budget_id/months/:month/categories/:category_id',
    sValidator(
      'param',
      v.object({
        budget_id: v.string(),
        month: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        category_id: v.string(),
      }),
    ),
    sValidator('json', PatchMonthCategoryWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payee_locations',
    sValidator('param', v.object({ budget_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payee_locations/:payee_location_id',
    sValidator('param', v.object({ budget_id: v.string(), payee_location_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees',
    sValidator('param', v.object({ budget_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          last_knowledge_of_server: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id',
    sValidator('param', v.object({ budget_id: v.string(), payee_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id/payee_locations',
    sValidator('param', v.object({ budget_id: v.string(), payee_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id/transactions',
    sValidator('param', v.object({ budget_id: v.string(), payee_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          since_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          type: v.picklist(['uncategorized', 'unapproved']),
          last_knowledge_of_server: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/scheduled_transactions',
    sValidator('param', v.object({ budget_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          last_knowledge_of_server: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/scheduled_transactions/:scheduled_transaction_id',
    sValidator('param', v.object({ budget_id: v.string(), scheduled_transaction_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/settings',
    sValidator('param', v.object({ budget_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/transactions',
    sValidator('param', v.object({ budget_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          since_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          type: v.picklist(['uncategorized', 'unapproved']),
          last_knowledge_of_server: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/transactions',
    sValidator('param', v.object({ budget_id: v.string() })),
    sValidator('json', PostTransactionsWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/budgets/:budget_id/transactions',
    sValidator('param', v.object({ budget_id: v.string() })),
    sValidator('json', PatchTransactionsWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/transactions/bulk',
    sValidator('param', v.object({ budget_id: v.string() })),
    sValidator('json', BulkTransactionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/transactions/import',
    sValidator('param', v.object({ budget_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/transactions/:transaction_id',
    sValidator('param', v.object({ budget_id: v.string(), transaction_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/budgets/:budget_id/transactions/:transaction_id',
    sValidator('param', v.object({ budget_id: v.string(), transaction_id: v.string() })),
    sValidator('json', PutTransactionWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/budgets/:budget_id/transactions/:transaction_id',
    sValidator('param', v.object({ budget_id: v.string(), transaction_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
