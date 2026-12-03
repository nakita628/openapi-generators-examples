import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('query', z.object({ include_accounts: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id',
    sValidator('param', z.object({ budget_id: z.string() })),
    sValidator(
      'query',
      z.object({ last_knowledge_of_server: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/accounts',
    sValidator('param', z.object({ budget_id: z.string() })),
    sValidator(
      'query',
      z.object({ last_knowledge_of_server: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/accounts',
    sValidator('param', z.object({ budget_id: z.string() })),
    sValidator('json', PostAccountWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/accounts/:account_id',
    sValidator('param', z.object({ budget_id: z.string(), account_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/accounts/:account_id/transactions',
    sValidator('param', z.object({ budget_id: z.string(), account_id: z.string() })),
    sValidator(
      'query',
      z.object({
        since_date: z.iso.date().exactOptional(),
        type: z.enum(['uncategorized', 'unapproved']).exactOptional(),
        last_knowledge_of_server: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/categories',
    sValidator('param', z.object({ budget_id: z.string() })),
    sValidator(
      'query',
      z.object({ last_knowledge_of_server: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/categories/:category_id',
    sValidator('param', z.object({ budget_id: z.string(), category_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/categories/:category_id/transactions',
    sValidator('param', z.object({ budget_id: z.string(), category_id: z.string() })),
    sValidator(
      'query',
      z.object({
        since_date: z.iso.date().exactOptional(),
        type: z.enum(['uncategorized', 'unapproved']).exactOptional(),
        last_knowledge_of_server: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/months',
    sValidator('param', z.object({ budget_id: z.string() })),
    sValidator(
      'query',
      z.object({ last_knowledge_of_server: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/months/:month',
    sValidator('param', z.object({ budget_id: z.string(), month: z.iso.date() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/months/:month/categories/:category_id',
    sValidator(
      'param',
      z.object({ budget_id: z.string(), month: z.iso.date(), category_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/budgets/:budget_id/months/:month/categories/:category_id',
    sValidator(
      'param',
      z.object({ budget_id: z.string(), month: z.iso.date(), category_id: z.string() }),
    ),
    sValidator('json', PatchMonthCategoryWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payee_locations',
    sValidator('param', z.object({ budget_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payee_locations/:payee_location_id',
    sValidator('param', z.object({ budget_id: z.string(), payee_location_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees',
    sValidator('param', z.object({ budget_id: z.string() })),
    sValidator(
      'query',
      z.object({ last_knowledge_of_server: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id',
    sValidator('param', z.object({ budget_id: z.string(), payee_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id/payee_locations',
    sValidator('param', z.object({ budget_id: z.string(), payee_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id/transactions',
    sValidator('param', z.object({ budget_id: z.string(), payee_id: z.string() })),
    sValidator(
      'query',
      z.object({
        since_date: z.iso.date().exactOptional(),
        type: z.enum(['uncategorized', 'unapproved']).exactOptional(),
        last_knowledge_of_server: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/scheduled_transactions',
    sValidator('param', z.object({ budget_id: z.string() })),
    sValidator(
      'query',
      z.object({ last_knowledge_of_server: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/scheduled_transactions/:scheduled_transaction_id',
    sValidator('param', z.object({ budget_id: z.string(), scheduled_transaction_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/settings',
    sValidator('param', z.object({ budget_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/transactions',
    sValidator('param', z.object({ budget_id: z.string() })),
    sValidator(
      'query',
      z.object({
        since_date: z.iso.date().exactOptional(),
        type: z.enum(['uncategorized', 'unapproved']).exactOptional(),
        last_knowledge_of_server: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/transactions',
    sValidator('param', z.object({ budget_id: z.string() })),
    sValidator('json', PostTransactionsWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/budgets/:budget_id/transactions',
    sValidator('param', z.object({ budget_id: z.string() })),
    sValidator('json', PatchTransactionsWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/transactions/bulk',
    sValidator('param', z.object({ budget_id: z.string() })),
    sValidator('json', BulkTransactionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/transactions/import',
    sValidator('param', z.object({ budget_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/transactions/:transaction_id',
    sValidator('param', z.object({ budget_id: z.string(), transaction_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/budgets/:budget_id/transactions/:transaction_id',
    sValidator('param', z.object({ budget_id: z.string(), transaction_id: z.string() })),
    sValidator('json', PutTransactionWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/budgets/:budget_id/transactions/:transaction_id',
    sValidator('param', z.object({ budget_id: z.string(), transaction_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
