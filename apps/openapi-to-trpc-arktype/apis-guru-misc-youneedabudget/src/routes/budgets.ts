import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountResponseSchema,
  AccountsResponseSchema,
  BudgetDetailResponseSchema,
  BudgetSettingsResponseSchema,
  BudgetSummaryResponseSchema,
  BulkResponseSchema,
  CategoriesResponseSchema,
  CategoryResponseSchema,
  HybridTransactionsResponseSchema,
  MonthDetailResponseSchema,
  MonthSummariesResponseSchema,
  PayeeLocationResponseSchema,
  PayeeLocationsResponseSchema,
  PayeeResponseSchema,
  PayeesResponseSchema,
  SaveAccountSchema,
  SaveCategoryResponseSchema,
  SaveMonthCategorySchema,
  SaveTransactionSchema,
  SaveTransactionWithIdSchema,
  SaveTransactionsResponseSchema,
  ScheduledTransactionResponseSchema,
  ScheduledTransactionsResponseSchema,
  TransactionResponseSchema,
  TransactionsImportResponseSchema,
  TransactionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const budgetsRouter = t.router({
  getBudgets: t.procedure
    .input(type({ 'include_accounts?': 'boolean' }))
    .output(BudgetSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetId: t.procedure
    .input(
      type({
        budget_id: 'string',
        'last_knowledge_of_server?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(BudgetDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdAccounts: t.procedure
    .input(
      type({
        budget_id: 'string',
        'last_knowledge_of_server?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(AccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBudgetsBudgetIdAccounts: t.procedure
    .input(type({ budget_id: 'string', account: SaveAccountSchema }))
    .output(AccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdAccountsAccountId: t.procedure
    .input(type({ budget_id: 'string', account_id: 'string.uuid' }))
    .output(AccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdAccountsAccountIdTransactions: t.procedure
    .input(
      type({
        budget_id: 'string',
        account_id: 'string',
        'since_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'type?': "'uncategorized' | 'unapproved'",
        'last_knowledge_of_server?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdCategories: t.procedure
    .input(
      type({
        budget_id: 'string',
        'last_knowledge_of_server?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdCategoriesCategoryId: t.procedure
    .input(type({ budget_id: 'string', category_id: 'string' }))
    .output(CategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdCategoriesCategoryIdTransactions: t.procedure
    .input(
      type({
        budget_id: 'string',
        category_id: 'string',
        'since_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'type?': "'uncategorized' | 'unapproved'",
        'last_knowledge_of_server?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(HybridTransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdMonths: t.procedure
    .input(
      type({
        budget_id: 'string',
        'last_knowledge_of_server?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(MonthSummariesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdMonthsMonth: t.procedure
    .input(
      type({
        budget_id: 'string',
        month: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(MonthDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdMonthsMonthCategoriesCategoryId: t.procedure
    .input(
      type({
        budget_id: 'string',
        month: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        category_id: 'string',
      }),
    )
    .output(CategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBudgetsBudgetIdMonthsMonthCategoriesCategoryId: t.procedure
    .input(
      type({
        budget_id: 'string',
        month: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        category_id: 'string',
        category: SaveMonthCategorySchema,
      }),
    )
    .output(SaveCategoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdPayeeLocations: t.procedure
    .input(type({ budget_id: 'string' }))
    .output(PayeeLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdPayeeLocationsPayeeLocationId: t.procedure
    .input(type({ budget_id: 'string', payee_location_id: 'string' }))
    .output(PayeeLocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdPayees: t.procedure
    .input(
      type({
        budget_id: 'string',
        'last_knowledge_of_server?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PayeesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdPayeesPayeeId: t.procedure
    .input(type({ budget_id: 'string', payee_id: 'string' }))
    .output(PayeeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdPayeesPayeeIdPayeeLocations: t.procedure
    .input(type({ budget_id: 'string', payee_id: 'string' }))
    .output(PayeeLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdPayeesPayeeIdTransactions: t.procedure
    .input(
      type({
        budget_id: 'string',
        payee_id: 'string',
        'since_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'type?': "'uncategorized' | 'unapproved'",
        'last_knowledge_of_server?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(HybridTransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdScheduledTransactions: t.procedure
    .input(
      type({
        budget_id: 'string',
        'last_knowledge_of_server?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ScheduledTransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdScheduledTransactionsScheduledTransactionId: t.procedure
    .input(type({ budget_id: 'string', scheduled_transaction_id: 'string' }))
    .output(ScheduledTransactionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdSettings: t.procedure
    .input(type({ budget_id: 'string' }))
    .output(BudgetSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdTransactions: t.procedure
    .input(
      type({
        budget_id: 'string',
        'since_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'type?': "'uncategorized' | 'unapproved'",
        'last_knowledge_of_server?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(TransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBudgetsBudgetIdTransactions: t.procedure
    .input(
      type({
        budget_id: 'string',
        'transaction?': SaveTransactionSchema,
        'transactions?': type(SaveTransactionSchema).array(),
      }),
    )
    .output(SaveTransactionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBudgetsBudgetIdTransactions: t.procedure
    .input(type({ budget_id: 'string', transactions: type(SaveTransactionWithIdSchema).array() }))
    .output(SaveTransactionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBudgetsBudgetIdTransactionsBulk: t.procedure
    .input(type({ budget_id: 'string', transactions: type(SaveTransactionSchema).array() }))
    .output(BulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBudgetsBudgetIdTransactionsImport: t.procedure
    .input(type({ budget_id: 'string' }))
    .output(TransactionsImportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBudgetsBudgetIdTransactionsTransactionId: t.procedure
    .input(type({ budget_id: 'string', transaction_id: 'string' }))
    .output(TransactionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBudgetsBudgetIdTransactionsTransactionId: t.procedure
    .input(
      type({ budget_id: 'string', transaction_id: 'string', transaction: SaveTransactionSchema }),
    )
    .output(TransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBudgetsBudgetIdTransactionsTransactionId: t.procedure
    .input(type({ budget_id: 'string', transaction_id: 'string' }))
    .output(TransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
