import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        include_accounts: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id',
    tbValidator('param', Type.Object({ budget_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        last_knowledge_of_server: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/accounts',
    tbValidator('param', Type.Object({ budget_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        last_knowledge_of_server: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/accounts',
    tbValidator('param', Type.Object({ budget_id: Type.String() })),
    tbValidator('json', PostAccountWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/accounts/:account_id',
    tbValidator(
      'param',
      Type.Object({ budget_id: Type.String(), account_id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/accounts/:account_id/transactions',
    tbValidator('param', Type.Object({ budget_id: Type.String(), account_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        since_date: Type.Optional(Type.String({ format: 'date' })),
        type: Type.Optional(
          Type.Union([Type.Literal('uncategorized'), Type.Literal('unapproved')]),
        ),
        last_knowledge_of_server: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/categories',
    tbValidator('param', Type.Object({ budget_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        last_knowledge_of_server: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/categories/:category_id',
    tbValidator('param', Type.Object({ budget_id: Type.String(), category_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/categories/:category_id/transactions',
    tbValidator('param', Type.Object({ budget_id: Type.String(), category_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        since_date: Type.Optional(Type.String({ format: 'date' })),
        type: Type.Optional(
          Type.Union([Type.Literal('uncategorized'), Type.Literal('unapproved')]),
        ),
        last_knowledge_of_server: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/months',
    tbValidator('param', Type.Object({ budget_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        last_knowledge_of_server: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/months/:month',
    tbValidator(
      'param',
      Type.Object({ budget_id: Type.String(), month: Type.String({ format: 'date' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/months/:month/categories/:category_id',
    tbValidator(
      'param',
      Type.Object({
        budget_id: Type.String(),
        month: Type.String({ format: 'date' }),
        category_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/budgets/:budget_id/months/:month/categories/:category_id',
    tbValidator(
      'param',
      Type.Object({
        budget_id: Type.String(),
        month: Type.String({ format: 'date' }),
        category_id: Type.String(),
      }),
    ),
    tbValidator('json', PatchMonthCategoryWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payee_locations',
    tbValidator('param', Type.Object({ budget_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payee_locations/:payee_location_id',
    tbValidator(
      'param',
      Type.Object({ budget_id: Type.String(), payee_location_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees',
    tbValidator('param', Type.Object({ budget_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        last_knowledge_of_server: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id',
    tbValidator('param', Type.Object({ budget_id: Type.String(), payee_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id/payee_locations',
    tbValidator('param', Type.Object({ budget_id: Type.String(), payee_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id/transactions',
    tbValidator('param', Type.Object({ budget_id: Type.String(), payee_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        since_date: Type.Optional(Type.String({ format: 'date' })),
        type: Type.Optional(
          Type.Union([Type.Literal('uncategorized'), Type.Literal('unapproved')]),
        ),
        last_knowledge_of_server: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/scheduled_transactions',
    tbValidator('param', Type.Object({ budget_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        last_knowledge_of_server: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/scheduled_transactions/:scheduled_transaction_id',
    tbValidator(
      'param',
      Type.Object({ budget_id: Type.String(), scheduled_transaction_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/settings',
    tbValidator('param', Type.Object({ budget_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/transactions',
    tbValidator('param', Type.Object({ budget_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        since_date: Type.Optional(Type.String({ format: 'date' })),
        type: Type.Optional(
          Type.Union([Type.Literal('uncategorized'), Type.Literal('unapproved')]),
        ),
        last_knowledge_of_server: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/transactions',
    tbValidator('param', Type.Object({ budget_id: Type.String() })),
    tbValidator('json', PostTransactionsWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/budgets/:budget_id/transactions',
    tbValidator('param', Type.Object({ budget_id: Type.String() })),
    tbValidator('json', PatchTransactionsWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/transactions/bulk',
    tbValidator('param', Type.Object({ budget_id: Type.String() })),
    tbValidator('json', BulkTransactionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/transactions/import',
    tbValidator('param', Type.Object({ budget_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/transactions/:transaction_id',
    tbValidator('param', Type.Object({ budget_id: Type.String(), transaction_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/budgets/:budget_id/transactions/:transaction_id',
    tbValidator('param', Type.Object({ budget_id: Type.String(), transaction_id: Type.String() })),
    tbValidator('json', PutTransactionWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/budgets/:budget_id/transactions/:transaction_id',
    tbValidator('param', Type.Object({ budget_id: Type.String(), transaction_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
