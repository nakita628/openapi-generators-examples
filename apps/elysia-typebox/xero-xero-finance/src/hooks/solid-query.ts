import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getBankStatementsPlusKey() {
  return ['BankStatementsPlus'] as const
}

export function getCashValidationKey() {
  return ['CashValidation'] as const
}

export function getFinancialStatementsKey() {
  return ['FinancialStatements'] as const
}

export function getCashValidationQueryKey(
  options?: Parameters<typeof client.CashValidation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['CashValidation', '/CashValidation', keyArgs] as const
}

export function getCashValidationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.CashValidation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.CashValidation.get>>['error'], null>,
>(options?: Parameters<typeof client.CashValidation.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.CashValidation.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCashValidationQueryKey>
  >({
    queryKey: getCashValidationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.CashValidation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCashValidation<
  TData = Extract<Awaited<ReturnType<typeof client.CashValidation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.CashValidation.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.CashValidation.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCashValidationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.CashValidation.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCashValidationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getFinancialStatementsBalanceSheetQueryKey(
  options?: Parameters<typeof client.FinancialStatements.BalanceSheet.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['FinancialStatements', '/FinancialStatements/BalanceSheet', keyArgs] as const
}

export function getFinancialStatementsBalanceSheetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.BalanceSheet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.BalanceSheet.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.FinancialStatements.BalanceSheet.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.FinancialStatements.BalanceSheet.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFinancialStatementsBalanceSheetQueryKey>
  >({
    queryKey: getFinancialStatementsBalanceSheetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.FinancialStatements.BalanceSheet.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFinancialStatementsBalanceSheet<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.BalanceSheet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.BalanceSheet.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.FinancialStatements.BalanceSheet.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFinancialStatementsBalanceSheetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FinancialStatements.BalanceSheet.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFinancialStatementsBalanceSheetQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFinancialStatementsCashflowQueryKey(
  options?: Parameters<typeof client.FinancialStatements.Cashflow.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['FinancialStatements', '/FinancialStatements/Cashflow', keyArgs] as const
}

export function getFinancialStatementsCashflowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.Cashflow.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.Cashflow.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.FinancialStatements.Cashflow.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.FinancialStatements.Cashflow.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFinancialStatementsCashflowQueryKey>
  >({
    queryKey: getFinancialStatementsCashflowQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.FinancialStatements.Cashflow.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFinancialStatementsCashflow<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.Cashflow.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.Cashflow.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.FinancialStatements.Cashflow.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFinancialStatementsCashflowQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FinancialStatements.Cashflow.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFinancialStatementsCashflowQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getFinancialStatementsProfitAndLossQueryKey(
  options?: Parameters<typeof client.FinancialStatements.ProfitAndLoss.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['FinancialStatements', '/FinancialStatements/ProfitAndLoss', keyArgs] as const
}

export function getFinancialStatementsProfitAndLossQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.ProfitAndLoss.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.ProfitAndLoss.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.FinancialStatements.ProfitAndLoss.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.FinancialStatements.ProfitAndLoss.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFinancialStatementsProfitAndLossQueryKey>
  >({
    queryKey: getFinancialStatementsProfitAndLossQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.FinancialStatements.ProfitAndLoss.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFinancialStatementsProfitAndLoss<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.ProfitAndLoss.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.ProfitAndLoss.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.FinancialStatements.ProfitAndLoss.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFinancialStatementsProfitAndLossQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FinancialStatements.ProfitAndLoss.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFinancialStatementsProfitAndLossQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFinancialStatementsTrialBalanceQueryKey(
  options?: Parameters<typeof client.FinancialStatements.TrialBalance.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['FinancialStatements', '/FinancialStatements/TrialBalance', keyArgs] as const
}

export function getFinancialStatementsTrialBalanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.TrialBalance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.TrialBalance.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.FinancialStatements.TrialBalance.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.FinancialStatements.TrialBalance.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFinancialStatementsTrialBalanceQueryKey>
  >({
    queryKey: getFinancialStatementsTrialBalanceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.FinancialStatements.TrialBalance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFinancialStatementsTrialBalance<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.TrialBalance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.TrialBalance.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.FinancialStatements.TrialBalance.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFinancialStatementsTrialBalanceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FinancialStatements.TrialBalance.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFinancialStatementsTrialBalanceQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFinancialStatementsContactsRevenueQueryKey(
  options?: Parameters<typeof client.FinancialStatements.contacts.revenue.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['FinancialStatements', '/FinancialStatements/contacts/revenue', keyArgs] as const
}

export function getFinancialStatementsContactsRevenueQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.contacts.revenue.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.contacts.revenue.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.FinancialStatements.contacts.revenue.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.FinancialStatements.contacts.revenue.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFinancialStatementsContactsRevenueQueryKey>
  >({
    queryKey: getFinancialStatementsContactsRevenueQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.FinancialStatements.contacts.revenue.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFinancialStatementsContactsRevenue<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.contacts.revenue.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.contacts.revenue.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.FinancialStatements.contacts.revenue.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFinancialStatementsContactsRevenueQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FinancialStatements.contacts.revenue.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFinancialStatementsContactsRevenueQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFinancialStatementsContactsExpenseQueryKey(
  options?: Parameters<typeof client.FinancialStatements.contacts.expense.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['FinancialStatements', '/FinancialStatements/contacts/expense', keyArgs] as const
}

export function getFinancialStatementsContactsExpenseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.contacts.expense.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.contacts.expense.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.FinancialStatements.contacts.expense.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.FinancialStatements.contacts.expense.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFinancialStatementsContactsExpenseQueryKey>
  >({
    queryKey: getFinancialStatementsContactsExpenseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.FinancialStatements.contacts.expense.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFinancialStatementsContactsExpense<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.contacts.expense.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.contacts.expense.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.FinancialStatements.contacts.expense.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFinancialStatementsContactsExpenseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FinancialStatements.contacts.expense.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFinancialStatementsContactsExpenseQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBankStatementsPlusStatementsQueryKey(
  options: Parameters<typeof client.BankStatementsPlus.statements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['BankStatementsPlus', '/BankStatementsPlus/statements', keyArgs] as const
}

export function getBankStatementsPlusStatementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.BankStatementsPlus.statements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.BankStatementsPlus.statements.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.BankStatementsPlus.statements.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.BankStatementsPlus.statements.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBankStatementsPlusStatementsQueryKey>
  >({
    queryKey: getBankStatementsPlusStatementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.BankStatementsPlus.statements.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBankStatementsPlusStatements<
  TData = Extract<
    Awaited<ReturnType<typeof client.BankStatementsPlus.statements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.BankStatementsPlus.statements.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.BankStatementsPlus.statements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBankStatementsPlusStatementsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.BankStatementsPlus.statements.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getBankStatementsPlusStatementsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}
