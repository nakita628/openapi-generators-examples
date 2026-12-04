import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV2AccountsPremiumIdTransactionsIndexQueryKey(
  params: Parameters<typeof client.api.v2.accounts.premium>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.accounts.premium>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/accounts/premium/{id}/transactions/', params, keyArgs] as const
}

export function getApiV2AccountsPremiumIdTransactionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts.premium>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts.premium>['transactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts.premium>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.accounts.premium>['transactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts.premium>['transactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AccountsPremiumIdTransactionsIndexQueryKey>
  >({
    queryKey: getApiV2AccountsPremiumIdTransactionsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.accounts
        .premium(params)
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AccountsPremiumIdTransactionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts.premium>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts.premium>['transactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts.premium>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.accounts.premium>['transactions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsPremiumIdTransactionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts.premium>['transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AccountsPremiumIdTransactionsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AccountsPremiumIdTransactionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts.premium>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.accounts.premium>['transactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts.premium>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.accounts.premium>['transactions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsPremiumIdTransactionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.accounts.premium>['transactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AccountsPremiumIdTransactionsIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AccountsIdIndexQueryKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return ['api', '/api/v2/accounts/{id}/', params] as const
}

export function getApiV2AccountsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AccountsIdIndexQueryKey>
  >({
    queryKey: getApiV2AccountsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AccountsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AccountsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AccountsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AccountsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AccountsIdBalancesIndexQueryKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return ['api', '/api/v2/accounts/{id}/balances/', params] as const
}

export function getApiV2AccountsIdBalancesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['balances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.accounts>['balances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['balances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AccountsIdBalancesIndexQueryKey>
  >({
    queryKey: getApiV2AccountsIdBalancesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .accounts(params)
        .balances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AccountsIdBalancesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['balances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['balances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsIdBalancesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.accounts>['balances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AccountsIdBalancesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AccountsIdBalancesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['balances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['balances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsIdBalancesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.accounts>['balances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AccountsIdBalancesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AccountsIdDetailsIndexQueryKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
) {
  return ['api', '/api/v2/accounts/{id}/details/', params] as const
}

export function getApiV2AccountsIdDetailsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.accounts>['details']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['details']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AccountsIdDetailsIndexQueryKey>
  >({
    queryKey: getApiV2AccountsIdDetailsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .accounts(params)
        .details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AccountsIdDetailsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['details']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsIdDetailsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.accounts>['details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AccountsIdDetailsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AccountsIdDetailsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['details']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsIdDetailsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.accounts>['details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AccountsIdDetailsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AccountsIdTransactionsIndexQueryKey(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.accounts>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/accounts/{id}/transactions/', params, keyArgs] as const
}

export function getApiV2AccountsIdTransactionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.accounts>['transactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['transactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AccountsIdTransactionsIndexQueryKey>
  >({
    queryKey: getApiV2AccountsIdTransactionsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .accounts(params)
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AccountsIdTransactionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsIdTransactionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.accounts>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AccountsIdTransactionsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AccountsIdTransactionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.accounts>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AccountsIdTransactionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.accounts>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AccountsIdTransactionsIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AgreementsEnduserIndexQueryKey(
  options?: Parameters<typeof client.api.v2.agreements.enduser.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/agreements/enduser/', keyArgs] as const
}

export function getApiV2AgreementsEnduserIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.agreements.enduser.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.agreements.enduser.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.agreements.enduser.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.agreements.enduser.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AgreementsEnduserIndexQueryKey>
  >({
    queryKey: getApiV2AgreementsEnduserIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.agreements.enduser.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AgreementsEnduserIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.agreements.enduser.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.agreements.enduser.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.agreements.enduser.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AgreementsEnduserIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.agreements.enduser.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AgreementsEnduserIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AgreementsEnduserIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.agreements.enduser.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.agreements.enduser.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.agreements.enduser.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AgreementsEnduserIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.agreements.enduser.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AgreementsEnduserIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV2AgreementsEnduserIndexMutationKey() {
  return ['api', '/api/v2/agreements/enduser/', 'POST'] as const
}

export function getPostApiV2AgreementsEnduserIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.agreements.enduser.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.agreements.enduser.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.agreements.enduser.post>[0]
      options?: Parameters<typeof client.api.v2.agreements.enduser.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AgreementsEnduserIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.agreements.enduser.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2AgreementsEnduserIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.agreements.enduser.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.agreements.enduser.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.agreements.enduser.post>[0]
          options?: Parameters<typeof client.api.v2.agreements.enduser.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2AgreementsEnduserIndexMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2AgreementsEnduserIdIndexQueryKey(
  params: Parameters<typeof client.api.v2.agreements.enduser>[0],
) {
  return ['api', '/api/v2/agreements/enduser/{id}/', params] as const
}

export function getApiV2AgreementsEnduserIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.agreements.enduser>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.agreements.enduser>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AgreementsEnduserIdIndexQueryKey>
  >({
    queryKey: getApiV2AgreementsEnduserIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.agreements
        .enduser(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AgreementsEnduserIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.agreements.enduser>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AgreementsEnduserIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.agreements.enduser>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AgreementsEnduserIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AgreementsEnduserIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.agreements.enduser>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AgreementsEnduserIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.agreements.enduser>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AgreementsEnduserIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV2AgreementsEnduserIdIndexMutationKey() {
  return ['api', '/api/v2/agreements/enduser/{id}/', 'DELETE'] as const
}

export function getDeleteApiV2AgreementsEnduserIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.agreements.enduser>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.agreements.enduser>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.agreements.enduser>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2AgreementsEnduserIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.agreements.enduser(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2AgreementsEnduserIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.agreements.enduser>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.agreements.enduser>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.agreements.enduser>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2AgreementsEnduserIdIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV2AgreementsEnduserIdAcceptIndexMutationKey() {
  return ['api', '/api/v2/agreements/enduser/{id}/accept/', 'PUT'] as const
}

export function getPutApiV2AgreementsEnduserIdAcceptIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['accept']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.agreements.enduser>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['accept']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.agreements.enduser>['accept']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.agreements.enduser>['accept']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AgreementsEnduserIdAcceptIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.agreements
        .enduser(params)
        .accept.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AgreementsEnduserIdAcceptIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['accept']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.agreements.enduser>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.agreements.enduser>['accept']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.agreements.enduser>['accept']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.agreements.enduser>['accept']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2AgreementsEnduserIdAcceptIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2InstitutionsIndexQueryKey(
  options?: Parameters<typeof client.api.v2.institutions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/institutions/', keyArgs] as const
}

export function getApiV2InstitutionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.institutions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.institutions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.institutions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.institutions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2InstitutionsIndexQueryKey>
  >({
    queryKey: getApiV2InstitutionsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.institutions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2InstitutionsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.institutions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.institutions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.institutions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2InstitutionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.institutions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2InstitutionsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2InstitutionsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.institutions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.institutions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.institutions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2InstitutionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.institutions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2InstitutionsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2InstitutionsIdIndexQueryKey(
  params: Parameters<typeof client.api.v2.institutions>[0],
) {
  return ['api', '/api/v2/institutions/{id}/', params] as const
}

export function getApiV2InstitutionsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.institutions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.institutions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.institutions>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.institutions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.institutions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2InstitutionsIdIndexQueryKey>
  >({
    queryKey: getApiV2InstitutionsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .institutions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2InstitutionsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.institutions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.institutions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.institutions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.institutions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2InstitutionsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.institutions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2InstitutionsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2InstitutionsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.institutions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.institutions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.institutions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.institutions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2InstitutionsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.institutions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2InstitutionsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2PaymentsIndexQueryKey(
  options?: Parameters<typeof client.api.v2.payments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/payments/', keyArgs] as const
}

export function getApiV2PaymentsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.payments.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.payments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.payments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PaymentsIndexQueryKey>
  >({
    queryKey: getApiV2PaymentsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PaymentsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.payments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PaymentsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PaymentsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2PaymentsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.payments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PaymentsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PaymentsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2PaymentsIndexMutationKey() {
  return ['api', '/api/v2/payments/', 'POST'] as const
}

export function getPostApiV2PaymentsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.payments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.payments.post>[0]
      options?: Parameters<typeof client.api.v2.payments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PaymentsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2PaymentsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.payments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.payments.post>[0]
          options?: Parameters<typeof client.api.v2.payments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2PaymentsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PaymentsAccountIndexQueryKey() {
  return ['api', '/api/v2/payments/account/'] as const
}

export function getApiV2PaymentsAccountIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.payments.account.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.payments.account.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.payments.account.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.payments.account.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PaymentsAccountIndexQueryKey>
  >({
    queryKey: getApiV2PaymentsAccountIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.payments.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PaymentsAccountIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.payments.account.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.payments.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.payments.account.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PaymentsAccountIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.payments.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PaymentsAccountIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2PaymentsAccountIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.payments.account.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.payments.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.payments.account.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PaymentsAccountIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.payments.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PaymentsAccountIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2PaymentsCreditorsIndexQueryKey(
  options?: Parameters<typeof client.api.v2.payments.creditors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/payments/creditors/', keyArgs] as const
}

export function getApiV2PaymentsCreditorsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.payments.creditors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.payments.creditors.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.payments.creditors.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.payments.creditors.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PaymentsCreditorsIndexQueryKey>
  >({
    queryKey: getApiV2PaymentsCreditorsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.payments.creditors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PaymentsCreditorsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.payments.creditors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.payments.creditors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.payments.creditors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PaymentsCreditorsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.payments.creditors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2PaymentsCreditorsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2PaymentsCreditorsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.payments.creditors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.payments.creditors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.payments.creditors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PaymentsCreditorsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.payments.creditors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2PaymentsCreditorsIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV2PaymentsCreditorsIndexMutationKey() {
  return ['api', '/api/v2/payments/creditors/', 'POST'] as const
}

export function getPostApiV2PaymentsCreditorsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.payments.creditors.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.payments.creditors.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.payments.creditors.post>[0]
      options?: Parameters<typeof client.api.v2.payments.creditors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PaymentsCreditorsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.payments.creditors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2PaymentsCreditorsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.payments.creditors.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.payments.creditors.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.payments.creditors.post>[0]
          options?: Parameters<typeof client.api.v2.payments.creditors.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2PaymentsCreditorsIndexMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PaymentsCreditorsIdIndexQueryKey(
  params: Parameters<typeof client.api.v2.payments.creditors>[0],
) {
  return ['api', '/api/v2/payments/creditors/{id}/', params] as const
}

export function getApiV2PaymentsCreditorsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.creditors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.creditors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.payments.creditors>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.payments.creditors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.creditors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PaymentsCreditorsIdIndexQueryKey>
  >({
    queryKey: getApiV2PaymentsCreditorsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.payments
        .creditors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PaymentsCreditorsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.creditors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.creditors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.payments.creditors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.creditors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PaymentsCreditorsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.payments.creditors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2PaymentsCreditorsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2PaymentsCreditorsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.creditors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.creditors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.payments.creditors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.creditors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PaymentsCreditorsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.payments.creditors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2PaymentsCreditorsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV2PaymentsCreditorsIdIndexMutationKey() {
  return ['api', '/api/v2/payments/creditors/{id}/', 'DELETE'] as const
}

export function getDeleteApiV2PaymentsCreditorsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.creditors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.payments.creditors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.creditors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.payments.creditors>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.payments.creditors>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2PaymentsCreditorsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.payments.creditors(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2PaymentsCreditorsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.creditors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.payments.creditors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.creditors>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.payments.creditors>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.payments.creditors>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2PaymentsCreditorsIdIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PaymentsFieldsInstitutionIdIndexQueryKey(
  params: Parameters<typeof client.api.v2.payments.fields>[0],
) {
  return ['api', '/api/v2/payments/fields/{institution_id}/', params] as const
}

export function getApiV2PaymentsFieldsInstitutionIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.fields>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.payments.fields>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.payments.fields>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.fields>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PaymentsFieldsInstitutionIdIndexQueryKey>
  >({
    queryKey: getApiV2PaymentsFieldsInstitutionIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.payments
        .fields(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PaymentsFieldsInstitutionIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.fields>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.payments.fields>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.fields>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PaymentsFieldsInstitutionIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.payments.fields>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2PaymentsFieldsInstitutionIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2PaymentsFieldsInstitutionIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.fields>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.payments.fields>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.payments.fields>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PaymentsFieldsInstitutionIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.payments.fields>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2PaymentsFieldsInstitutionIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2PaymentsIdIndexQueryKey(
  params: Parameters<typeof client.api.v2.payments>[0],
) {
  return ['api', '/api/v2/payments/{id}/', params] as const
}

export function getApiV2PaymentsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.payments>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.payments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.payments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PaymentsIdIndexQueryKey>
  >({
    queryKey: getApiV2PaymentsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .payments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PaymentsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.payments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PaymentsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2PaymentsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2PaymentsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.payments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PaymentsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2PaymentsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV2PaymentsIdIndexMutationKey() {
  return ['api', '/api/v2/payments/{id}/', 'DELETE'] as const
}

export function getDeleteApiV2PaymentsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.payments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.payments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.payments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2PaymentsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.payments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2PaymentsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.payments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.payments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.payments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.payments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2PaymentsIdIndexMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2RequisitionsIndexQueryKey(
  options?: Parameters<typeof client.api.v2.requisitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/requisitions/', keyArgs] as const
}

export function getApiV2RequisitionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.requisitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.requisitions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.requisitions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.requisitions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2RequisitionsIndexQueryKey>
  >({
    queryKey: getApiV2RequisitionsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.requisitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2RequisitionsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.requisitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.requisitions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.requisitions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2RequisitionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.requisitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2RequisitionsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2RequisitionsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.requisitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.requisitions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.requisitions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2RequisitionsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.requisitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2RequisitionsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2RequisitionsIndexMutationKey() {
  return ['api', '/api/v2/requisitions/', 'POST'] as const
}

export function getPostApiV2RequisitionsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.requisitions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.requisitions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.requisitions.post>[0]
      options?: Parameters<typeof client.api.v2.requisitions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2RequisitionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.requisitions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2RequisitionsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.requisitions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.requisitions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.requisitions.post>[0]
          options?: Parameters<typeof client.api.v2.requisitions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2RequisitionsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2RequisitionsIdIndexQueryKey(
  params: Parameters<typeof client.api.v2.requisitions>[0],
) {
  return ['api', '/api/v2/requisitions/{id}/', params] as const
}

export function getApiV2RequisitionsIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.requisitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.requisitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.requisitions>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.requisitions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.requisitions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2RequisitionsIdIndexQueryKey>
  >({
    queryKey: getApiV2RequisitionsIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .requisitions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2RequisitionsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.requisitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.requisitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.requisitions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.requisitions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2RequisitionsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.requisitions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2RequisitionsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2RequisitionsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.requisitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.requisitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.requisitions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.requisitions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2RequisitionsIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.requisitions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2RequisitionsIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV2RequisitionsIdIndexMutationKey() {
  return ['api', '/api/v2/requisitions/{id}/', 'DELETE'] as const
}

export function getDeleteApiV2RequisitionsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.requisitions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.requisitions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.requisitions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.requisitions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.requisitions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2RequisitionsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.requisitions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2RequisitionsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.requisitions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.requisitions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.requisitions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.requisitions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.requisitions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2RequisitionsIdIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV2TokenNewIndexMutationKey() {
  return ['api', '/api/v2/token/new/', 'POST'] as const
}

export function getPostApiV2TokenNewIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.token.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.token.new.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.token.new.post>[0]
      options?: Parameters<typeof client.api.v2.token.new.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2TokenNewIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.token.new.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2TokenNewIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.token.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.token.new.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.token.new.post>[0]
          options?: Parameters<typeof client.api.v2.token.new.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2TokenNewIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV2TokenRefreshIndexMutationKey() {
  return ['api', '/api/v2/token/refresh/', 'POST'] as const
}

export function getPostApiV2TokenRefreshIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.token.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.token.refresh.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.token.refresh.post>[0]
      options?: Parameters<typeof client.api.v2.token.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2TokenRefreshIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.token.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2TokenRefreshIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.token.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.token.refresh.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.token.refresh.post>[0]
          options?: Parameters<typeof client.api.v2.token.refresh.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2TokenRefreshIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
