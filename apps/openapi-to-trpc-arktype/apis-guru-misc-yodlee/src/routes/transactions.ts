import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  TransactionCategorizationRuleInfoSchema,
  TransactionCategorizationRuleResponseSchema,
  TransactionCategorizationRuleSchema,
  TransactionCategoryRequestSchema,
  TransactionCategoryResponseSchema,
  TransactionCountResponseSchema,
  TransactionResponseSchema,
  UpdateCategoryRequestSchema,
  UpdateTransactionSchema,
} from '../components'

const t = initTRPC.create()

export const transactionsRouter = t.router({
  getTransactions: t.procedure
    .input(
      type({
        'accountId?': 'string',
        'baseType?': 'string',
        'categoryId?': 'string',
        'categoryType?': 'string',
        'container?': 'string',
        'detailCategoryId?': 'string',
        'fromDate?': 'string',
        'highLevelCategoryId?': 'string',
        'keyword?': 'string',
        'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'toDate?': 'string',
        'top?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'type?': 'string',
      }),
    )
    .output(TransactionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsCategories: t.procedure.output(TransactionCategoryResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putTransactionsCategories: t.procedure.input(UpdateCategoryRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTransactionsCategories: t.procedure.input(TransactionCategoryRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTransactionsCategoriesRules: t.procedure
    .output(type(TransactionCategorizationRuleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsCategoriesRules: t.procedure
    .input(type({ 'action?': 'string', 'ruleParam?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransactionsCategoriesRulesRuleId: t.procedure
    .input(
      type({
        ruleId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        rule: TransactionCategorizationRuleInfoSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsCategoriesRulesRuleId: t.procedure
    .input(
      type({
        action: "'run'",
        ruleId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransactionsCategoriesRulesRuleId: t.procedure
    .input(
      type({
        ruleId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsCategoriesTxnRules: t.procedure
    .output(TransactionCategorizationRuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransactionsCategoriesCategoryId: t.procedure
    .input(
      type({
        categoryId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsCount: t.procedure
    .input(
      type({
        'accountId?': 'string',
        'baseType?': 'string',
        'categoryId?': 'string',
        'categoryType?': 'string',
        'container?': 'string',
        'detailCategoryId?': 'string',
        'fromDate?': 'string',
        'highLevelCategoryId?': 'string',
        'keyword?': 'string',
        'toDate?': 'string',
        'type?': 'string',
      }),
    )
    .output(TransactionCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransactionsTransactionId: t.procedure
    .input(
      type({
        transactionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        transaction: UpdateTransactionSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
