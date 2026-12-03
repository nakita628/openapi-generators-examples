import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getAccountBalancesKey() {
  return ['account-balances'] as const
}

export function getAccountMovementsKey() {
  return ['account-movements'] as const
}

export function getAccountTransactionsKey() {
  return ['account-transactions'] as const
}

export function getAccountBalancesQueryKey(
  options: Parameters<(typeof client)['account-balances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account-balances', '/account-balances', keyArgs] as const
}

export function getAccountBalancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['account-balances']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['account-balances']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['account-balances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountBalancesQueryKey>
  >({
    queryKey: getAccountBalancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['account-balances'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountBalances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['account-balances']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['account-balances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['account-balances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAccountBalancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountBalances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['account-balances']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['account-balances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['account-balances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAccountBalancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountMovementsQueryKey(
  options: Parameters<(typeof client)['account-movements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account-movements', '/account-movements', keyArgs] as const
}

export function getAccountMovementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-movements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['account-movements']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['account-movements']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['account-movements']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountMovementsQueryKey>
  >({
    queryKey: getAccountMovementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['account-movements'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountMovements<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-movements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['account-movements']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['account-movements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountMovementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['account-movements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAccountMovementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountMovements<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-movements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['account-movements']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['account-movements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountMovementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['account-movements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAccountMovementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountTransactionsQueryKey(
  options: Parameters<(typeof client)['account-transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account-transactions', '/account-transactions', keyArgs] as const
}

export function getAccountTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account-transactions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['account-transactions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['account-transactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountTransactionsQueryKey>
  >({
    queryKey: getAccountTransactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['account-transactions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountTransactions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account-transactions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['account-transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['account-transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAccountTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountTransactions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account-transactions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['account-transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['account-transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAccountTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
