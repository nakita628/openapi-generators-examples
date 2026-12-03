import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createAccountBalances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['account-balances']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['account-balances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountBalancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['account-balances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAccountBalancesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAccountMovements<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-movements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['account-movements']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['account-movements']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountMovementsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['account-movements']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAccountMovementsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAccountTransactions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account-transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account-transactions']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['account-transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountTransactionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['account-transactions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAccountTransactionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
