import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function useCashValidation<
  TData = Extract<Awaited<ReturnType<typeof client.CashValidation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.CashValidation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.CashValidation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCashValidationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.CashValidation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCashValidationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCashValidation<
  TData = Extract<Awaited<ReturnType<typeof client.CashValidation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.CashValidation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.CashValidation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCashValidationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.CashValidation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCashValidationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useFinancialStatementsBalanceSheet<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.BalanceSheet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.BalanceSheet.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.FinancialStatements.BalanceSheet.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFinancialStatementsBalanceSheetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FinancialStatements.BalanceSheet.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFinancialStatementsBalanceSheetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFinancialStatementsBalanceSheet<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.BalanceSheet.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.BalanceSheet.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.FinancialStatements.BalanceSheet.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFinancialStatementsBalanceSheetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FinancialStatements.BalanceSheet.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFinancialStatementsBalanceSheetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useFinancialStatementsCashflow<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.Cashflow.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.Cashflow.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.FinancialStatements.Cashflow.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFinancialStatementsCashflowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FinancialStatements.Cashflow.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFinancialStatementsCashflowQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFinancialStatementsCashflow<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.Cashflow.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.Cashflow.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.FinancialStatements.Cashflow.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFinancialStatementsCashflowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FinancialStatements.Cashflow.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFinancialStatementsCashflowQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useFinancialStatementsProfitAndLoss<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.ProfitAndLoss.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.ProfitAndLoss.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.FinancialStatements.ProfitAndLoss.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFinancialStatementsProfitAndLossQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FinancialStatements.ProfitAndLoss.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFinancialStatementsProfitAndLossQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFinancialStatementsProfitAndLoss<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.ProfitAndLoss.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.ProfitAndLoss.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.FinancialStatements.ProfitAndLoss.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFinancialStatementsProfitAndLossQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FinancialStatements.ProfitAndLoss.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFinancialStatementsProfitAndLossQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useFinancialStatementsTrialBalance<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.TrialBalance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.TrialBalance.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.FinancialStatements.TrialBalance.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFinancialStatementsTrialBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FinancialStatements.TrialBalance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFinancialStatementsTrialBalanceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFinancialStatementsTrialBalance<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.TrialBalance.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.TrialBalance.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.FinancialStatements.TrialBalance.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFinancialStatementsTrialBalanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FinancialStatements.TrialBalance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFinancialStatementsTrialBalanceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useFinancialStatementsContactsRevenue<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.contacts.revenue.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.contacts.revenue.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.FinancialStatements.contacts.revenue.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFinancialStatementsContactsRevenueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FinancialStatements.contacts.revenue.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFinancialStatementsContactsRevenueQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFinancialStatementsContactsRevenue<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.contacts.revenue.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.contacts.revenue.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.FinancialStatements.contacts.revenue.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFinancialStatementsContactsRevenueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FinancialStatements.contacts.revenue.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFinancialStatementsContactsRevenueQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useFinancialStatementsContactsExpense<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.contacts.expense.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.contacts.expense.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.FinancialStatements.contacts.expense.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFinancialStatementsContactsExpenseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FinancialStatements.contacts.expense.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFinancialStatementsContactsExpenseQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFinancialStatementsContactsExpense<
  TData = Extract<
    Awaited<ReturnType<typeof client.FinancialStatements.contacts.expense.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.FinancialStatements.contacts.expense.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.FinancialStatements.contacts.expense.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFinancialStatementsContactsExpenseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.FinancialStatements.contacts.expense.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFinancialStatementsContactsExpenseQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useBankStatementsPlusStatements<
  TData = Extract<
    Awaited<ReturnType<typeof client.BankStatementsPlus.statements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.BankStatementsPlus.statements.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.BankStatementsPlus.statements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBankStatementsPlusStatementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.BankStatementsPlus.statements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getBankStatementsPlusStatementsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBankStatementsPlusStatements<
  TData = Extract<
    Awaited<ReturnType<typeof client.BankStatementsPlus.statements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.BankStatementsPlus.statements.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.BankStatementsPlus.statements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBankStatementsPlusStatementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.BankStatementsPlus.statements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getBankStatementsPlusStatementsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
