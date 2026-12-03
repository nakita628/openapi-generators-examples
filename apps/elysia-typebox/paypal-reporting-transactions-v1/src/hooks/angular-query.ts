import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1ReportingTransactionsQueryKey(
  options: Parameters<typeof client.v1.reporting.transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reporting/transactions', keyArgs] as const
}

export function getV1ReportingTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.reporting.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reporting.transactions.get>>['error'], null>,
>(options: Parameters<typeof client.v1.reporting.transactions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.reporting.transactions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ReportingTransactionsQueryKey>
  >({
    queryKey: getV1ReportingTransactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.reporting.transactions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ReportingTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.reporting.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reporting.transactions.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.reporting.transactions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ReportingTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.reporting.transactions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1ReportingTransactionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getV1ReportingBalancesQueryKey(
  options?: Parameters<typeof client.v1.reporting.balances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reporting/balances', keyArgs] as const
}

export function getV1ReportingBalancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.reporting.balances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reporting.balances.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.reporting.balances.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.reporting.balances.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ReportingBalancesQueryKey>
  >({
    queryKey: getV1ReportingBalancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.reporting.balances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ReportingBalances<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.reporting.balances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reporting.balances.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.reporting.balances.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ReportingBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.reporting.balances.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ReportingBalancesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
