import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TransactionCategorizationRuleRequestSchema,
  TransactionCategoryRequestSchema,
  TransactionRequestSchema,
  UpdateCategoryRequestSchema,
} from '../components'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    tbValidator(
      'query',
      Type.Object({
        accountId: Type.Optional(Type.String()),
        baseType: Type.Optional(Type.String()),
        categoryId: Type.Optional(Type.String()),
        categoryType: Type.Optional(Type.String()),
        container: Type.Optional(Type.String()),
        detailCategoryId: Type.Optional(Type.String()),
        fromDate: Type.Optional(Type.String()),
        highLevelCategoryId: Type.Optional(Type.String()),
        keyword: Type.Optional(Type.String()),
        skip: Type.Optional(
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
        toDate: Type.Optional(Type.String()),
        top: Type.Optional(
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
        type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/transactions/categories', (c) => { throw new Error('Not implemented') })
  .put('/transactions/categories', tbValidator('json', UpdateCategoryRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transactions/categories',
    tbValidator('json', TransactionCategoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/transactions/categories/rules', (c) => { throw new Error('Not implemented') })
  .post(
    '/transactions/categories/rules',
    tbValidator(
      'query',
      Type.Object({
        action: Type.Optional(Type.String()),
        ruleParam: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transactions/categories/rules/:ruleId',
    tbValidator(
      'param',
      Type.Object({
        ruleId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', TransactionCategorizationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/categories/rules/:ruleId',
    tbValidator(
      'param',
      Type.Object({
        ruleId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ action: Type.Optional(Type.Literal('run', { default: 'run' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/categories/rules/:ruleId',
    tbValidator(
      'param',
      Type.Object({
        ruleId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/transactions/categories/txnRules', (c) => { throw new Error('Not implemented') })
  .delete(
    '/transactions/categories/:categoryId',
    tbValidator(
      'param',
      Type.Object({
        categoryId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/count',
    tbValidator(
      'query',
      Type.Object({
        accountId: Type.Optional(Type.String()),
        baseType: Type.Optional(Type.String()),
        categoryId: Type.Optional(Type.String()),
        categoryType: Type.Optional(Type.String()),
        container: Type.Optional(Type.String()),
        detailCategoryId: Type.Optional(Type.String()),
        fromDate: Type.Optional(Type.String()),
        highLevelCategoryId: Type.Optional(Type.String()),
        keyword: Type.Optional(Type.String()),
        toDate: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transactions/:transactionId',
    tbValidator(
      'param',
      Type.Object({
        transactionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', TransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
