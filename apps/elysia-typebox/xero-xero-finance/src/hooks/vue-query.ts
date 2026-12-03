import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getCashValidationQueryOptions(
  options?: Parameters<typeof client.CashValidation.get>[0],
) {
  return {
    queryKey: getCashValidationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.CashValidation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCashValidation<
  TData = Extract<Awaited<ReturnType<typeof client.CashValidation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.CashValidation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.CashValidation.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.CashValidation.get>>, { error: null }>['data'],
          ReturnType<typeof getCashValidationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.CashValidation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCashValidationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.CashValidation.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFinancialStatementsBalanceSheetQueryKey(
  options?: Parameters<typeof client.FinancialStatements.BalanceSheet.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['FinancialStatements', '/FinancialStatements/BalanceSheet', keyArgs] as const
}

export function getFinancialStatementsBalanceSheetQueryOptions(
  options?: Parameters<typeof client.FinancialStatements.BalanceSheet.get>[0],
) {
  return {
    queryKey: getFinancialStatementsBalanceSheetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.FinancialStatements.BalanceSheet.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.FinancialStatements.BalanceSheet.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.FinancialStatements.BalanceSheet.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFinancialStatementsBalanceSheetQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getFinancialStatementsBalanceSheetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.FinancialStatements.BalanceSheet.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getFinancialStatementsCashflowQueryOptions(
  options?: Parameters<typeof client.FinancialStatements.Cashflow.get>[0],
) {
  return {
    queryKey: getFinancialStatementsCashflowQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.FinancialStatements.Cashflow.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.FinancialStatements.Cashflow.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.FinancialStatements.Cashflow.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFinancialStatementsCashflowQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getFinancialStatementsCashflowQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.FinancialStatements.Cashflow.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getFinancialStatementsProfitAndLossQueryOptions(
  options?: Parameters<typeof client.FinancialStatements.ProfitAndLoss.get>[0],
) {
  return {
    queryKey: getFinancialStatementsProfitAndLossQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.FinancialStatements.ProfitAndLoss.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.FinancialStatements.ProfitAndLoss.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.FinancialStatements.ProfitAndLoss.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFinancialStatementsProfitAndLossQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getFinancialStatementsProfitAndLossQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.FinancialStatements.ProfitAndLoss.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getFinancialStatementsTrialBalanceQueryOptions(
  options?: Parameters<typeof client.FinancialStatements.TrialBalance.get>[0],
) {
  return {
    queryKey: getFinancialStatementsTrialBalanceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.FinancialStatements.TrialBalance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.FinancialStatements.TrialBalance.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.FinancialStatements.TrialBalance.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFinancialStatementsTrialBalanceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getFinancialStatementsTrialBalanceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.FinancialStatements.TrialBalance.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getFinancialStatementsContactsRevenueQueryOptions(
  options?: Parameters<typeof client.FinancialStatements.contacts.revenue.get>[0],
) {
  return {
    queryKey: getFinancialStatementsContactsRevenueQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.FinancialStatements.contacts.revenue.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.FinancialStatements.contacts.revenue.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.FinancialStatements.contacts.revenue.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFinancialStatementsContactsRevenueQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getFinancialStatementsContactsRevenueQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.FinancialStatements.contacts.revenue.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getFinancialStatementsContactsExpenseQueryOptions(
  options?: Parameters<typeof client.FinancialStatements.contacts.expense.get>[0],
) {
  return {
    queryKey: getFinancialStatementsContactsExpenseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.FinancialStatements.contacts.expense.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.FinancialStatements.contacts.expense.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.FinancialStatements.contacts.expense.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFinancialStatementsContactsExpenseQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getFinancialStatementsContactsExpenseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.FinancialStatements.contacts.expense.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getBankStatementsPlusStatementsQueryOptions(
  options: Parameters<typeof client.BankStatementsPlus.statements.get>[0],
) {
  return {
    queryKey: getBankStatementsPlusStatementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.BankStatementsPlus.statements.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.BankStatementsPlus.statements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.BankStatementsPlus.statements.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBankStatementsPlusStatementsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getBankStatementsPlusStatementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.BankStatementsPlus.statements.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
