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

export function getV2Key() {
  return ['v2'] as const
}

export function getV2AccountsQueryKey(options?: Parameters<typeof client.v2.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/accounts', keyArgs] as const
}

export function getV2AccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2AccountsQueryKey>
  >({
    queryKey: getV2AccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Accounts<
  TData = Extract<Awaited<ReturnType<typeof client.v2.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2AccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2AccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Accounts<
  TData = Extract<Awaited<ReturnType<typeof client.v2.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2AccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2AccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2AccountsMutationKey() {
  return ['v2', '/v2/accounts', 'POST'] as const
}

export function getPostV2AccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.accounts.post>[0]
      options?: Parameters<typeof client.v2.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.accounts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.accounts.post>[0]
          options?: Parameters<typeof client.v2.accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2AccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2AccountsAccountIdQueryKey(params: Parameters<typeof client.v2.accounts>[0]) {
  return ['v2', '/v2/accounts/{accountId}', params] as const
}

export function getV2AccountsAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AccountsAccountIdQueryKey>
  >({
    queryKey: getV2AccountsAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2AccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2AccountsAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2AccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2AccountsAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2AccountsAccountIdPolicyQueryKey(
  params: Parameters<typeof client.v2.accounts>[0],
) {
  return ['v2', '/v2/accounts/{accountId}/policy', params] as const
}

export function getV2AccountsAccountIdPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AccountsAccountIdPolicyQueryKey>
  >({
    queryKey: getV2AccountsAccountIdPolicyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .accounts(params)
        .policy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2AccountsAccountIdPolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AccountsAccountIdPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2AccountsAccountIdPolicyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2AccountsAccountIdPolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AccountsAccountIdPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2AccountsAccountIdPolicyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2AccountsAccountIdPolicyMutationKey() {
  return ['v2', '/v2/accounts/{accountId}/policy', 'PUT'] as const
}

export function getPutV2AccountsAccountIdPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.accounts>['policy']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2AccountsAccountIdPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.accounts(params).policy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2AccountsAccountIdPolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.accounts>['policy']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2AccountsAccountIdPolicyMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV2AccountsAccountIdPolicyMutationKey() {
  return ['v2', '/v2/accounts/{accountId}/policy', 'DELETE'] as const
}

export function getDeleteV2AccountsAccountIdPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2AccountsAccountIdPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.accounts(params).policy.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2AccountsAccountIdPolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['policy']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.accounts>['policy']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2AccountsAccountIdPolicyMutationOptions<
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

export function getV2AccountsAccountIdBalancesQueryKey(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2.accounts>['balances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/accounts/{accountId}/balances', params, keyArgs] as const
}

export function getV2AccountsAccountIdBalancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['balances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2.accounts>['balances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['balances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AccountsAccountIdBalancesQueryKey>
  >({
    queryKey: getV2AccountsAccountIdBalancesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .accounts(params)
        .balances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2AccountsAccountIdBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['balances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['balances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AccountsAccountIdBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.accounts>['balances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2AccountsAccountIdBalancesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2AccountsAccountIdBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['balances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['balances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AccountsAccountIdBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.accounts>['balances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2AccountsAccountIdBalancesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2AccountsAccountIdBalancesAssetQueryKey(
  params: Parameters<typeof client.v2.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2.accounts>['balances']>[0],
) {
  return ['v2', '/v2/accounts/{accountId}/balances/{asset}', params, params2] as const
}

export function getV2AccountsAccountIdBalancesAssetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2.accounts>['balances']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AccountsAccountIdBalancesAssetQueryKey>
  >({
    queryKey: getV2AccountsAccountIdBalancesAssetQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .accounts(params)
        .balances(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2AccountsAccountIdBalancesAsset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2.accounts>['balances']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AccountsAccountIdBalancesAssetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2AccountsAccountIdBalancesAssetQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2AccountsAccountIdBalancesAsset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2.accounts>['balances']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AccountsAccountIdBalancesAssetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.accounts>['balances']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2AccountsAccountIdBalancesAssetQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomersQueryKey(options?: Parameters<typeof client.v2.customers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers', keyArgs] as const
}

export function getV2CustomersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.customers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersQueryKey>
  >({
    queryKey: getV2CustomersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Customers<
  TData = Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2CustomersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Customers<
  TData = Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2CustomersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2CustomersMutationKey() {
  return ['v2', '/v2/customers', 'POST'] as const
}

export function getPostV2CustomersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.customers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.customers.post>[0]
      options?: Parameters<typeof client.v2.customers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.customers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.customers.post>[0]
          options?: Parameters<typeof client.v2.customers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CustomersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2CustomersRequirementsQueryKey(
  options: Parameters<typeof client.v2.customers.requirements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers/requirements', keyArgs] as const
}

export function getV2CustomersRequirementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.customers.requirements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.requirements.get>>['error'], null>,
>(options: Parameters<typeof client.v2.customers.requirements.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.customers.requirements.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersRequirementsQueryKey>
  >({
    queryKey: getV2CustomersRequirementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.customers.requirements.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomersRequirements<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.customers.requirements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.requirements.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.customers.requirements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersRequirementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.customers.requirements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2CustomersRequirementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2CustomersRequirements<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.customers.requirements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.requirements.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.customers.requirements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersRequirementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.customers.requirements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2CustomersRequirementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2CustomersCustomerIdQueryKey(
  params: Parameters<typeof client.v2.customers>[0],
) {
  return ['v2', '/v2/customers/{customerId}', params] as const
}

export function getV2CustomersCustomerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: Parameters<ReturnType<typeof client.v2.customers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersCustomerIdQueryKey>
  >({
    queryKey: getV2CustomersCustomerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomersCustomerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CustomersCustomerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersCustomerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomersCustomerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2CustomersCustomerIdMutationKey() {
  return ['v2', '/v2/customers/{customerId}', 'PUT'] as const
}

export function getPutV2CustomersCustomerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.customers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.customers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2CustomersCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2CustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.customers>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.customers>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2CustomersCustomerIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV2CustomersCustomerIdMutationKey() {
  return ['v2', '/v2/customers/{customerId}', 'DELETE'] as const
}

export function getDeleteV2CustomersCustomerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2CustomersCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2CustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2CustomersCustomerIdMutationOptions<TError, TOnMutateResult>(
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

export function getV2DepositDestinationsQueryKey(
  options?: Parameters<(typeof client.v2)['deposit-destinations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/deposit-destinations', keyArgs] as const
}

export function getV2DepositDestinationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2)['deposit-destinations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DepositDestinationsQueryKey>
  >({
    queryKey: getV2DepositDestinationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['deposit-destinations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2DepositDestinations<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DepositDestinationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['deposit-destinations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2DepositDestinationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2DepositDestinations<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DepositDestinationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['deposit-destinations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2DepositDestinationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2DepositDestinationsMutationKey() {
  return ['v2', '/v2/deposit-destinations', 'POST'] as const
}

export function getPostV2DepositDestinationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['deposit-destinations']['post']>[0]
      options?: Parameters<(typeof client.v2)['deposit-destinations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DepositDestinationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['deposit-destinations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DepositDestinations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['deposit-destinations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['deposit-destinations']['post']>[0]
          options?: Parameters<(typeof client.v2)['deposit-destinations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2DepositDestinationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2DepositDestinationsDepositDestinationIdQueryKey(
  params: Parameters<(typeof client.v2)['deposit-destinations']>[0],
) {
  return ['v2', '/v2/deposit-destinations/{depositDestinationId}', params] as const
}

export function getV2DepositDestinationsDepositDestinationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['deposit-destinations']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DepositDestinationsDepositDestinationIdQueryKey>
  >({
    queryKey: getV2DepositDestinationsDepositDestinationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['deposit-destinations'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2DepositDestinationsDepositDestinationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['deposit-destinations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DepositDestinationsDepositDestinationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DepositDestinationsDepositDestinationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DepositDestinationsDepositDestinationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['deposit-destinations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DepositDestinationsDepositDestinationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['deposit-destinations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DepositDestinationsDepositDestinationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2TransfersQueryKey(options?: Parameters<typeof client.v2.transfers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/transfers', keyArgs] as const
}

export function getV2TransfersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.transfers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.transfers.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.transfers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.transfers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2TransfersQueryKey>
  >({
    queryKey: getV2TransfersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.transfers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Transfers<
  TData = Extract<Awaited<ReturnType<typeof client.v2.transfers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.transfers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.transfers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2TransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.transfers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2TransfersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Transfers<
  TData = Extract<Awaited<ReturnType<typeof client.v2.transfers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.transfers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.transfers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2TransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.transfers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2TransfersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2TransfersMutationKey() {
  return ['v2', '/v2/transfers', 'POST'] as const
}

export function getPostV2TransfersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.transfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.transfers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.transfers.post>[0]
      options?: Parameters<typeof client.v2.transfers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.transfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Transfers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.transfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.transfers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.transfers.post>[0]
          options?: Parameters<typeof client.v2.transfers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2TransfersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2TransfersTransferIdQueryKey(
  params: Parameters<typeof client.v2.transfers>[0],
) {
  return ['v2', '/v2/transfers/{transferId}', params] as const
}

export function getV2TransfersTransferIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.transfers>[0],
  options?: Parameters<ReturnType<typeof client.v2.transfers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2TransfersTransferIdQueryKey>
  >({
    queryKey: getV2TransfersTransferIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .transfers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2TransfersTransferId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.transfers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TransfersTransferIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.transfers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2TransfersTransferIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2TransfersTransferId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.transfers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TransfersTransferIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.transfers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2TransfersTransferIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2TransfersTransferIdExecuteMutationKey() {
  return ['v2', '/v2/transfers/{transferId}/execute', 'POST'] as const
}

export function getPostV2TransfersTransferIdExecuteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['execute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.transfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['execute']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.transfers>['execute']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.transfers>['execute']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TransfersTransferIdExecuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.transfers(params).execute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TransfersTransferIdExecute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['execute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.transfers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['execute']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.transfers>['execute']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.transfers>['execute']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2TransfersTransferIdExecuteMutationOptions<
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

export function getPostV2TransfersTransferIdTravelRuleMutationKey() {
  return ['v2', '/v2/transfers/{transferId}/travel-rule', 'POST'] as const
}

export function getPostV2TransfersTransferIdTravelRuleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.transfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TransfersTransferIdTravelRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.transfers(params)['travel-rule'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TransfersTransferIdTravelRule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.transfers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.transfers>['travel-rule']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2TransfersTransferIdTravelRuleMutationOptions<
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

export function getV2PaymentSessionsQueryKey(
  options?: Parameters<(typeof client.v2)['payment-sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payment-sessions', keyArgs] as const
}

export function getV2PaymentSessionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['payment-sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['payment-sessions']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2)['payment-sessions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['payment-sessions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentSessionsQueryKey>
  >({
    queryKey: getV2PaymentSessionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['payment-sessions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2PaymentSessions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['payment-sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['payment-sessions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['payment-sessions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['payment-sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2PaymentSessionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2PaymentSessions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['payment-sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['payment-sessions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['payment-sessions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['payment-sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2PaymentSessionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2PaymentSessionsMutationKey() {
  return ['v2', '/v2/payment-sessions', 'POST'] as const
}

export function getPostV2PaymentSessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['payment-sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['payment-sessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['payment-sessions']['post']>[0]
      options?: Parameters<(typeof client.v2)['payment-sessions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['payment-sessions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentSessions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['payment-sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['payment-sessions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['payment-sessions']['post']>[0]
          options?: Parameters<(typeof client.v2)['payment-sessions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2PaymentSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2PaymentSessionsPaymentSessionIdQueryKey(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
) {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}', params] as const
}

export function getV2PaymentSessionsPaymentSessionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentSessionsPaymentSessionIdQueryKey>
  >({
    queryKey: getV2PaymentSessionsPaymentSessionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['payment-sessions'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2PaymentSessionsPaymentSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentSessionsPaymentSessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PaymentSessionsPaymentSessionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentSessionsPaymentSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentSessionsPaymentSessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentSessionsPaymentSessionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2PaymentSessionsPaymentSessionIdCancelMutationKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/cancel', 'POST'] as const
}

export function getPostV2PaymentSessionsPaymentSessionIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['payment-sessions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentSessionsPaymentSessionIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['payment-sessions'](params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentSessionsPaymentSessionIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['payment-sessions']>['cancel']['post']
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
  const mutationDefaults = getPostV2PaymentSessionsPaymentSessionIdCancelMutationOptions<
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

export function getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsQueryKey(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options: Parameters<
    ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['options']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/payment-sessions/{paymentSessionId}/authorizations/wallet/options',
    params,
    keyArgs,
  ] as const
}

export function getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['payment-sessions']
        >['authorizations']['wallet']['options']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['payment-sessions']
        >['authorizations']['wallet']['options']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options: Parameters<
    ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['options']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['payment-sessions']
          >['authorizations']['wallet']['options']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsQueryKey>
  >({
    queryKey: getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['payment-sessions'](
        params,
      ).authorizations.wallet.options.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['payment-sessions']
        >['authorizations']['wallet']['options']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['payment-sessions']
        >['authorizations']['wallet']['options']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['payment-sessions']
              >['authorizations']['wallet']['options']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.v2)['payment-sessions']
      >['authorizations']['wallet']['options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['payment-sessions']
        >['authorizations']['wallet']['options']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['payment-sessions']
        >['authorizations']['wallet']['options']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['payment-sessions']
              >['authorizations']['wallet']['options']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.v2)['payment-sessions']
      >['authorizations']['wallet']['options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2PaymentSessionsPaymentSessionIdAuthorizationsWalletMutationKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/authorizations/wallet', 'POST'] as const
}

export function getPostV2PaymentSessionsPaymentSessionIdAuthorizationsWalletMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['payment-sessions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentSessionsPaymentSessionIdAuthorizationsWalletMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['payment-sessions'](
        params,
      ).authorizations.wallet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentSessionsPaymentSessionIdAuthorizationsWallet<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['wallet']['post']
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
  const mutationDefaults =
    getPostV2PaymentSessionsPaymentSessionIdAuthorizationsWalletMutationOptions<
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

export function getPostV2PaymentSessionsPaymentSessionIdAuthorizationsX402MutationKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/authorizations/x402', 'POST'] as const
}

export function getPostV2PaymentSessionsPaymentSessionIdAuthorizationsX402MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['payment-sessions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentSessionsPaymentSessionIdAuthorizationsX402MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['payment-sessions'](params).authorizations.x402.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentSessionsPaymentSessionIdAuthorizationsX402<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['x402']['post']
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
  const mutationDefaults =
    getPostV2PaymentSessionsPaymentSessionIdAuthorizationsX402MutationOptions<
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

export function getPostV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbaseMutationKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/authorizations/coinbase', 'POST'] as const
}

export function getPostV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['coinbase']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['payment-sessions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['coinbase']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['coinbase']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['coinbase']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['payment-sessions'](
        params,
      ).authorizations.coinbase.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbase<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['coinbase']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['payment-sessions']
              >['authorizations']['coinbase']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['coinbase']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['coinbase']['post']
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
  const mutationDefaults =
    getPostV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbaseMutationOptions<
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

export function getPostV2PaymentSessionsPaymentSessionIdAuthorizationsMandateMutationKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/authorizations/mandate', 'POST'] as const
}

export function getPostV2PaymentSessionsPaymentSessionIdAuthorizationsMandateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['mandate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['payment-sessions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['mandate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['mandate']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['mandate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentSessionsPaymentSessionIdAuthorizationsMandateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['payment-sessions'](
        params,
      ).authorizations.mandate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentSessionsPaymentSessionIdAuthorizationsMandate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['mandate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['payment-sessions']
              >['authorizations']['mandate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['mandate']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['mandate']['post']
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
  const mutationDefaults =
    getPostV2PaymentSessionsPaymentSessionIdAuthorizationsMandateMutationOptions<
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

export function getV2PaymentSessionsPaymentSessionIdAuthorizationsQueryKey(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/authorizations', params, keyArgs] as const
}

export function getV2PaymentSessionsPaymentSessionIdAuthorizationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentSessionsPaymentSessionIdAuthorizationsQueryKey>
  >({
    queryKey: getV2PaymentSessionsPaymentSessionIdAuthorizationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['payment-sessions'](params).authorizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2PaymentSessionsPaymentSessionIdAuthorizations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentSessionsPaymentSessionIdAuthorizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PaymentSessionsPaymentSessionIdAuthorizationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentSessionsPaymentSessionIdAuthorizations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentSessionsPaymentSessionIdAuthorizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentSessionsPaymentSessionIdAuthorizationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdQueryKey(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>[0],
) {
  return [
    'v2',
    '/v2/payment-sessions/{paymentSessionId}/authorizations/{authorizationId}',
    params,
    params2,
  ] as const
}

export function getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdQueryKey>
  >({
    queryKey: getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['payment-sessions'](params)
        .authorizations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['authorizations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2PaymentSessionsPaymentSessionIdCapturesQueryKey(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/captures', params, keyArgs] as const
}

export function getV2PaymentSessionsPaymentSessionIdCapturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentSessionsPaymentSessionIdCapturesQueryKey>
  >({
    queryKey: getV2PaymentSessionsPaymentSessionIdCapturesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['payment-sessions'](params).captures.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2PaymentSessionsPaymentSessionIdCaptures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentSessionsPaymentSessionIdCapturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PaymentSessionsPaymentSessionIdCapturesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentSessionsPaymentSessionIdCaptures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentSessionsPaymentSessionIdCapturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentSessionsPaymentSessionIdCapturesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2PaymentSessionsPaymentSessionIdCapturesMutationKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/captures', 'POST'] as const
}

export function getPostV2PaymentSessionsPaymentSessionIdCapturesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['payment-sessions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentSessionsPaymentSessionIdCapturesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['payment-sessions'](params).captures.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentSessionsPaymentSessionIdCaptures<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['payment-sessions']>['captures']['post']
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
  const mutationDefaults = getPostV2PaymentSessionsPaymentSessionIdCapturesMutationOptions<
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

export function getV2PaymentSessionsPaymentSessionIdCapturesCaptureIdQueryKey(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>[0],
) {
  return [
    'v2',
    '/v2/payment-sessions/{paymentSessionId}/captures/{captureId}',
    params,
    params2,
  ] as const
}

export function getV2PaymentSessionsPaymentSessionIdCapturesCaptureIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentSessionsPaymentSessionIdCapturesCaptureIdQueryKey>
  >({
    queryKey: getV2PaymentSessionsPaymentSessionIdCapturesCaptureIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['payment-sessions'](params)
        .captures(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2PaymentSessionsPaymentSessionIdCapturesCaptureId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentSessionsPaymentSessionIdCapturesCaptureIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PaymentSessionsPaymentSessionIdCapturesCaptureIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentSessionsPaymentSessionIdCapturesCaptureId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentSessionsPaymentSessionIdCapturesCaptureIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['captures']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentSessionsPaymentSessionIdCapturesCaptureIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2PaymentSessionsPaymentSessionIdVoidsQueryKey(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/voids', params, keyArgs] as const
}

export function getV2PaymentSessionsPaymentSessionIdVoidsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentSessionsPaymentSessionIdVoidsQueryKey>
  >({
    queryKey: getV2PaymentSessionsPaymentSessionIdVoidsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['payment-sessions'](params).voids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2PaymentSessionsPaymentSessionIdVoids<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentSessionsPaymentSessionIdVoidsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PaymentSessionsPaymentSessionIdVoidsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentSessionsPaymentSessionIdVoids<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentSessionsPaymentSessionIdVoidsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentSessionsPaymentSessionIdVoidsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2PaymentSessionsPaymentSessionIdVoidsMutationKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/voids', 'POST'] as const
}

export function getPostV2PaymentSessionsPaymentSessionIdVoidsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['payment-sessions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentSessionsPaymentSessionIdVoidsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['payment-sessions'](params).voids.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentSessionsPaymentSessionIdVoids<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['payment-sessions']>['voids']['post']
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
  const mutationDefaults = getPostV2PaymentSessionsPaymentSessionIdVoidsMutationOptions<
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

export function getV2PaymentSessionsPaymentSessionIdVoidsVoidIdQueryKey(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>[0],
) {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/voids/{voidId}', params, params2] as const
}

export function getV2PaymentSessionsPaymentSessionIdVoidsVoidIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentSessionsPaymentSessionIdVoidsVoidIdQueryKey>
  >({
    queryKey: getV2PaymentSessionsPaymentSessionIdVoidsVoidIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['payment-sessions'](params)
        .voids(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2PaymentSessionsPaymentSessionIdVoidsVoidId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentSessionsPaymentSessionIdVoidsVoidIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PaymentSessionsPaymentSessionIdVoidsVoidIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentSessionsPaymentSessionIdVoidsVoidId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentSessionsPaymentSessionIdVoidsVoidIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['voids']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentSessionsPaymentSessionIdVoidsVoidIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2PaymentSessionsPaymentSessionIdRefundsQueryKey(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/refunds', params, keyArgs] as const
}

export function getV2PaymentSessionsPaymentSessionIdRefundsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentSessionsPaymentSessionIdRefundsQueryKey>
  >({
    queryKey: getV2PaymentSessionsPaymentSessionIdRefundsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['payment-sessions'](params).refunds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2PaymentSessionsPaymentSessionIdRefunds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentSessionsPaymentSessionIdRefundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PaymentSessionsPaymentSessionIdRefundsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentSessionsPaymentSessionIdRefunds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentSessionsPaymentSessionIdRefundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentSessionsPaymentSessionIdRefundsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2PaymentSessionsPaymentSessionIdRefundsMutationKey() {
  return ['v2', '/v2/payment-sessions/{paymentSessionId}/refunds', 'POST'] as const
}

export function getPostV2PaymentSessionsPaymentSessionIdRefundsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['payment-sessions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentSessionsPaymentSessionIdRefundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['payment-sessions'](params).refunds.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentSessionsPaymentSessionIdRefunds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['payment-sessions']>['refunds']['post']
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
  const mutationDefaults = getPostV2PaymentSessionsPaymentSessionIdRefundsMutationOptions<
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

export function getV2PaymentSessionsPaymentSessionIdRefundsRefundIdQueryKey(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>[0],
) {
  return [
    'v2',
    '/v2/payment-sessions/{paymentSessionId}/refunds/{refundId}',
    params,
    params2,
  ] as const
}

export function getV2PaymentSessionsPaymentSessionIdRefundsRefundIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentSessionsPaymentSessionIdRefundsRefundIdQueryKey>
  >({
    queryKey: getV2PaymentSessionsPaymentSessionIdRefundsRefundIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['payment-sessions'](params)
        .refunds(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2PaymentSessionsPaymentSessionIdRefundsRefundId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentSessionsPaymentSessionIdRefundsRefundIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PaymentSessionsPaymentSessionIdRefundsRefundIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentSessionsPaymentSessionIdRefundsRefundId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-sessions']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentSessionsPaymentSessionIdRefundsRefundIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['payment-sessions']>['refunds']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentSessionsPaymentSessionIdRefundsRefundIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2MandatesQueryKey(options?: Parameters<typeof client.v2.mandates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/mandates', keyArgs] as const
}

export function getV2MandatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.mandates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.mandates.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.mandates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.mandates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2MandatesQueryKey>
  >({
    queryKey: getV2MandatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.mandates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Mandates<
  TData = Extract<Awaited<ReturnType<typeof client.v2.mandates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.mandates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.mandates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2MandatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.mandates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2MandatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Mandates<
  TData = Extract<Awaited<ReturnType<typeof client.v2.mandates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.mandates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.mandates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2MandatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.mandates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2MandatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2MandatesMutationKey() {
  return ['v2', '/v2/mandates', 'POST'] as const
}

export function getPostV2MandatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.mandates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.mandates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.mandates.post>[0]
      options?: Parameters<typeof client.v2.mandates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2MandatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.mandates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Mandates<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.mandates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.mandates.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.mandates.post>[0]
          options?: Parameters<typeof client.v2.mandates.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2MandatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2MandatesMandateIdQueryKey(params: Parameters<typeof client.v2.mandates>[0]) {
  return ['v2', '/v2/mandates/{mandateId}', params] as const
}

export function getV2MandatesMandateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: Parameters<ReturnType<typeof client.v2.mandates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2MandatesMandateIdQueryKey>
  >({
    queryKey: getV2MandatesMandateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .mandates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2MandatesMandateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2MandatesMandateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.mandates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2MandatesMandateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2MandatesMandateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2MandatesMandateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.mandates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2MandatesMandateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2MandatesMandateIdCancelMutationKey() {
  return ['v2', '/v2/mandates/{mandateId}/cancel', 'POST'] as const
}

export function getPostV2MandatesMandateIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.mandates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.mandates>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.mandates>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2MandatesMandateIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.mandates(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2MandatesMandateIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.mandates>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.mandates>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2MandatesMandateIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getV2MandatesMandateIdRevocationsQueryKey(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: Parameters<ReturnType<typeof client.v2.mandates>['revocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/mandates/{mandateId}/revocations', params, keyArgs] as const
}

export function getV2MandatesMandateIdRevocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: Parameters<ReturnType<typeof client.v2.mandates>['revocations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2MandatesMandateIdRevocationsQueryKey>
  >({
    queryKey: getV2MandatesMandateIdRevocationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .mandates(params)
        .revocations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2MandatesMandateIdRevocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2MandatesMandateIdRevocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.mandates>['revocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2MandatesMandateIdRevocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2MandatesMandateIdRevocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2MandatesMandateIdRevocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.mandates>['revocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2MandatesMandateIdRevocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2MandatesMandateIdRevocationsRevocationIdQueryKey(
  params: Parameters<typeof client.v2.mandates>[0],
  params2: Parameters<ReturnType<typeof client.v2.mandates>['revocations']>[0],
) {
  return ['v2', '/v2/mandates/{mandateId}/revocations/{revocationId}', params, params2] as const
}

export function getV2MandatesMandateIdRevocationsRevocationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  params2: Parameters<ReturnType<typeof client.v2.mandates>['revocations']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2MandatesMandateIdRevocationsRevocationIdQueryKey>
  >({
    queryKey: getV2MandatesMandateIdRevocationsRevocationIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .mandates(params)
        .revocations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2MandatesMandateIdRevocationsRevocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  params2: Parameters<ReturnType<typeof client.v2.mandates>['revocations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2MandatesMandateIdRevocationsRevocationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2MandatesMandateIdRevocationsRevocationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2MandatesMandateIdRevocationsRevocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  params2: Parameters<ReturnType<typeof client.v2.mandates>['revocations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2MandatesMandateIdRevocationsRevocationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2MandatesMandateIdRevocationsRevocationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2MandatesMandateIdRevocationsWalletMutationKey() {
  return ['v2', '/v2/mandates/{mandateId}/revocations/wallet', 'POST'] as const
}

export function getPostV2MandatesMandateIdRevocationsWalletMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.mandates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2MandatesMandateIdRevocationsWalletMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .mandates(params)
        .revocations.wallet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2MandatesMandateIdRevocationsWallet<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.mandates>['revocations']['wallet']['post']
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
  const mutationDefaults = getPostV2MandatesMandateIdRevocationsWalletMutationOptions<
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

export function getV2MandatesMandateIdRevocationsWalletOptionsQueryKey(
  params: Parameters<typeof client.v2.mandates>[0],
) {
  return ['v2', '/v2/mandates/{mandateId}/revocations/wallet/options', params] as const
}

export function getV2MandatesMandateIdRevocationsWalletOptionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2MandatesMandateIdRevocationsWalletOptionsQueryKey>
  >({
    queryKey: getV2MandatesMandateIdRevocationsWalletOptionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .mandates(params)
        .revocations.wallet.options.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2MandatesMandateIdRevocationsWalletOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2MandatesMandateIdRevocationsWalletOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2MandatesMandateIdRevocationsWalletOptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2MandatesMandateIdRevocationsWalletOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2MandatesMandateIdRevocationsWalletOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.mandates>['revocations']['wallet']['options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2MandatesMandateIdRevocationsWalletOptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2MandatesMandateIdApprovalsQueryKey(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: Parameters<ReturnType<typeof client.v2.mandates>['approvals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/mandates/{mandateId}/approvals', params, keyArgs] as const
}

export function getV2MandatesMandateIdApprovalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: Parameters<ReturnType<typeof client.v2.mandates>['approvals']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2MandatesMandateIdApprovalsQueryKey>
  >({
    queryKey: getV2MandatesMandateIdApprovalsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .mandates(params)
        .approvals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2MandatesMandateIdApprovals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2MandatesMandateIdApprovalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.mandates>['approvals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2MandatesMandateIdApprovalsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2MandatesMandateIdApprovals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2MandatesMandateIdApprovalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.mandates>['approvals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2MandatesMandateIdApprovalsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2MandatesMandateIdApprovalsApprovalIdQueryKey(
  params: Parameters<typeof client.v2.mandates>[0],
  params2: Parameters<ReturnType<typeof client.v2.mandates>['approvals']>[0],
) {
  return ['v2', '/v2/mandates/{mandateId}/approvals/{approvalId}', params, params2] as const
}

export function getV2MandatesMandateIdApprovalsApprovalIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  params2: Parameters<ReturnType<typeof client.v2.mandates>['approvals']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2MandatesMandateIdApprovalsApprovalIdQueryKey>
  >({
    queryKey: getV2MandatesMandateIdApprovalsApprovalIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .mandates(params)
        .approvals(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2MandatesMandateIdApprovalsApprovalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  params2: Parameters<ReturnType<typeof client.v2.mandates>['approvals']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2MandatesMandateIdApprovalsApprovalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2MandatesMandateIdApprovalsApprovalIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2MandatesMandateIdApprovalsApprovalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  params2: Parameters<ReturnType<typeof client.v2.mandates>['approvals']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2MandatesMandateIdApprovalsApprovalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2MandatesMandateIdApprovalsApprovalIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2MandatesMandateIdApprovalsWalletMutationKey() {
  return ['v2', '/v2/mandates/{mandateId}/approvals/wallet', 'POST'] as const
}

export function getPostV2MandatesMandateIdApprovalsWalletMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.mandates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2MandatesMandateIdApprovalsWalletMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.mandates(params).approvals.wallet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2MandatesMandateIdApprovalsWallet<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.mandates>['approvals']['wallet']['post']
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
  const mutationDefaults = getPostV2MandatesMandateIdApprovalsWalletMutationOptions<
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

export function getV2MandatesMandateIdApprovalsWalletOptionsQueryKey(
  params: Parameters<typeof client.v2.mandates>[0],
  options: Parameters<
    ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/mandates/{mandateId}/approvals/wallet/options', params, keyArgs] as const
}

export function getV2MandatesMandateIdApprovalsWalletOptionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options: Parameters<
    ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2MandatesMandateIdApprovalsWalletOptionsQueryKey>
  >({
    queryKey: getV2MandatesMandateIdApprovalsWalletOptionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .mandates(params)
        .approvals.wallet.options.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2MandatesMandateIdApprovalsWalletOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2MandatesMandateIdApprovalsWalletOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2MandatesMandateIdApprovalsWalletOptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2MandatesMandateIdApprovalsWalletOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.mandates>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2MandatesMandateIdApprovalsWalletOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v2.mandates>['approvals']['wallet']['options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2MandatesMandateIdApprovalsWalletOptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2AcceptanceTopUpLinksMutationKey() {
  return ['v2', '/v2/acceptance/top-up-links', 'POST'] as const
}

export function getPostV2AcceptanceTopUpLinksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.acceptance)['top-up-links']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.acceptance)['top-up-links']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.acceptance)['top-up-links']['post']>[0]
      options?: Parameters<(typeof client.v2.acceptance)['top-up-links']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AcceptanceTopUpLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.acceptance['top-up-links'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AcceptanceTopUpLinks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.acceptance)['top-up-links']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.acceptance)['top-up-links']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.acceptance)['top-up-links']['post']>[0]
          options?: Parameters<(typeof client.v2.acceptance)['top-up-links']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2AcceptanceTopUpLinksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2DisbursementsQueryKey(
  options?: Parameters<typeof client.v2.disbursements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/disbursements', keyArgs] as const
}

export function getV2DisbursementsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.disbursements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disbursements.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.disbursements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.disbursements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2DisbursementsQueryKey>
  >({
    queryKey: getV2DisbursementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.disbursements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Disbursements<
  TData = Extract<Awaited<ReturnType<typeof client.v2.disbursements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disbursements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.disbursements.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2DisbursementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.disbursements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2DisbursementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Disbursements<
  TData = Extract<Awaited<ReturnType<typeof client.v2.disbursements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disbursements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.disbursements.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2DisbursementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.disbursements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2DisbursementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2DisbursementsMutationKey() {
  return ['v2', '/v2/disbursements', 'POST'] as const
}

export function getPostV2DisbursementsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disbursements.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.disbursements.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.disbursements.post>[0]
      options?: Parameters<typeof client.v2.disbursements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DisbursementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.disbursements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Disbursements<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disbursements.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.disbursements.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.disbursements.post>[0]
          options?: Parameters<typeof client.v2.disbursements.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2DisbursementsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2DisbursementsDisbursementIdQueryKey(
  params: Parameters<typeof client.v2.disbursements>[0],
) {
  return ['v2', '/v2/disbursements/{disbursementId}', params] as const
}

export function getV2DisbursementsDisbursementIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.disbursements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disbursements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disbursements>[0],
  options?: Parameters<ReturnType<typeof client.v2.disbursements>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.disbursements>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DisbursementsDisbursementIdQueryKey>
  >({
    queryKey: getV2DisbursementsDisbursementIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .disbursements(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2DisbursementsDisbursementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.disbursements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disbursements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disbursements>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.disbursements>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DisbursementsDisbursementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.disbursements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DisbursementsDisbursementIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DisbursementsDisbursementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.disbursements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disbursements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disbursements>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.disbursements>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DisbursementsDisbursementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.disbursements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DisbursementsDisbursementIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2EndUsersQueryKey(
  options?: Parameters<(typeof client.v2)['end-users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/end-users', keyArgs] as const
}

export function getV2EndUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['end-users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['end-users']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v2)['end-users']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.v2)['end-users']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2EndUsersQueryKey>
  >({
    queryKey: getV2EndUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['end-users'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EndUsers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['end-users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['end-users']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['end-users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EndUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['end-users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2EndUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EndUsers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['end-users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['end-users']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['end-users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EndUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['end-users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2EndUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2EndUsersMutationKey() {
  return ['v2', '/v2/end-users', 'POST'] as const
}

export function getPostV2EndUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['end-users']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.v2)['end-users']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['end-users']['post']>[0]
      options: Parameters<(typeof client.v2)['end-users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EndUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['end-users'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EndUsers<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['end-users']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['end-users']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['end-users']['post']>[0]
          options: Parameters<(typeof client.v2)['end-users']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EndUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2EndUsersAuthValidateTokenMutationKey() {
  return ['v2', '/v2/end-users/auth/validate-token', 'POST'] as const
}

export function getPostV2EndUsersAuthValidateTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['end-users']['auth']['validate-token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['end-users']['auth']['validate-token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['end-users']['auth']['validate-token']['post']>[0]
      options?: Parameters<(typeof client.v2)['end-users']['auth']['validate-token']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EndUsersAuthValidateTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['end-users'].auth['validate-token'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EndUsersAuthValidateToken<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['end-users']['auth']['validate-token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['end-users']['auth']['validate-token']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['end-users']['auth']['validate-token']['post']>[0]
          options?: Parameters<(typeof client.v2)['end-users']['auth']['validate-token']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EndUsersAuthValidateTokenMutationOptions<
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

export function getV2EndUsersUserIdQueryKey(
  params: Parameters<(typeof client.v2)['end-users']>[0],
) {
  return ['v2', '/v2/end-users/{userId}', params] as const
}

export function getV2EndUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['end-users']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['end-users']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EndUsersUserIdQueryKey>
  >({
    queryKey: getV2EndUsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['end-users'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EndUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['end-users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EndUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['end-users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2EndUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EndUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['end-users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EndUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['end-users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2EndUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2EndUsersLookupQueryKey(
  options?: Parameters<(typeof client.v2)['end-users']['lookup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/end-users/lookup', keyArgs] as const
}

export function getV2EndUsersLookupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['end-users']['lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['end-users']['lookup']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2)['end-users']['lookup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['end-users']['lookup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EndUsersLookupQueryKey>
  >({
    queryKey: getV2EndUsersLookupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['end-users'].lookup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EndUsersLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['end-users']['lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['end-users']['lookup']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['end-users']['lookup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EndUsersLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['end-users']['lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2EndUsersLookupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EndUsersLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['end-users']['lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['end-users']['lookup']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['end-users']['lookup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EndUsersLookupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['end-users']['lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2EndUsersLookupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2EndUsersUserIdEvmMutationKey() {
  return ['v2', '/v2/end-users/{userId}/evm', 'POST'] as const
}

export function getPostV2EndUsersUserIdEvmMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['end-users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>[0]
      options: Parameters<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EndUsersUserIdEvmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['end-users'](params).evm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EndUsersUserIdEvm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['end-users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>[0]
          options: Parameters<ReturnType<(typeof client.v2)['end-users']>['evm']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EndUsersUserIdEvmMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2EndUsersUserIdEvmSmartAccountMutationKey() {
  return ['v2', '/v2/end-users/{userId}/evm-smart-account', 'POST'] as const
}

export function getPostV2EndUsersUserIdEvmSmartAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['end-users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']>[0]
      options: Parameters<
        ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EndUsersUserIdEvmSmartAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['end-users'](params)['evm-smart-account'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EndUsersUserIdEvmSmartAccount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['end-users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.v2)['end-users']>['evm-smart-account']['post']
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
  const mutationDefaults = getPostV2EndUsersUserIdEvmSmartAccountMutationOptions<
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

export function getPostV2EndUsersUserIdSolanaMutationKey() {
  return ['v2', '/v2/end-users/{userId}/solana', 'POST'] as const
}

export function getPostV2EndUsersUserIdSolanaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['end-users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>[0]
      options: Parameters<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EndUsersUserIdSolanaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['end-users'](params).solana.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EndUsersUserIdSolana<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['end-users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>[0]
          options: Parameters<ReturnType<(typeof client.v2)['end-users']>['solana']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EndUsersUserIdSolanaMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2EndUsersImportMutationKey() {
  return ['v2', '/v2/end-users/import', 'POST'] as const
}

export function getPostV2EndUsersImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['end-users']['import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['end-users']['import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['end-users']['import']['post']>[0]
      options: Parameters<(typeof client.v2)['end-users']['import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EndUsersImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['end-users'].import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EndUsersImport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['end-users']['import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['end-users']['import']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['end-users']['import']['post']>[0]
          options: Parameters<(typeof client.v2)['end-users']['import']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EndUsersImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2EmbeddedWalletApiEvmBorrowProductsQueryKey(
  options?: Parameters<
    (typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/embedded-wallet-api/evm/borrow-products', keyArgs] as const
}

export function getV2EmbeddedWalletApiEvmBorrowProductsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmbeddedWalletApiEvmBorrowProductsQueryKey>
  >({
    queryKey: getV2EmbeddedWalletApiEvmBorrowProductsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['embedded-wallet-api'].evm['borrow-products'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmbeddedWalletApiEvmBorrowProducts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmbeddedWalletApiEvmBorrowProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmbeddedWalletApiEvmBorrowProductsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmbeddedWalletApiEvmBorrowProducts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmbeddedWalletApiEvmBorrowProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmbeddedWalletApiEvmBorrowProductsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdQueryKey(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/embedded-wallet-api/evm/borrow-products/{borrowProductId}',
    params,
    keyArgs,
  ] as const
}

export function getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdQueryKey>
  >({
    queryKey: getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['embedded-wallet-api'].evm['borrow-products'](
        params,
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmbeddedWalletApiEvmBorrowProductsBorrowProductId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmbeddedWalletApiEvmBorrowProductsBorrowProductId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['evm']['borrow-products']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignTransactionMutationKey() {
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/evm/sign/transaction', 'POST'] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignTransactionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['transaction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['sign']['transaction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['transaction']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['transaction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .evm.sign.transaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSignTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['transaction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['sign']['transaction']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['sign']['transaction']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['sign']['transaction']['post']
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
  const mutationDefaults =
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignTransactionMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSendTransactionMutationKey() {
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/evm/send/transaction', 'POST'] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSendTransactionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['send']['transaction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['send']['transaction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['send']['transaction']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['send']['transaction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdEvmSendTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .evm.send.transaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSendTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['send']['transaction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['send']['transaction']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['send']['transaction']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['send']['transaction']['post']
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
  const mutationDefaults =
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmSendTransactionMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAssetMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/{address}/send/{asset}',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAssetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
          >['send']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>['send']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
            >['send']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
          >['send']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
          >['send']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAssetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .evm(params2)
        .send(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAsset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
          >['send']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>['send']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
                >['send']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
              >['send']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
              >['send']
            >['post']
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
  const mutationDefaults =
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAssetMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsQueryKey(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
    >['lend']['positions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/{address}/lend/positions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['positions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['positions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
    >['lend']['positions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
          >['lend']['positions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsQueryKey>
  >({
    queryKey: getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .evm(params2)
        .lend.positions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['positions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['positions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
              >['lend']['positions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
      >['lend']['positions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['positions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['positions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
              >['lend']['positions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
      >['lend']['positions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDepositMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/{address}/lend/deposit',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDepositMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['deposit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
          >['lend']['deposit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['deposit']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['deposit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDepositMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .evm(params2)
        .lend.deposit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDeposit<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['deposit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
              >['lend']['deposit']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
            >['lend']['deposit']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
            >['lend']['deposit']['post']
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
  const mutationDefaults =
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDepositMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdrawMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/{address}/lend/withdraw',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdrawMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['withdraw']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
          >['lend']['withdraw']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['withdraw']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['withdraw']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdrawMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .evm(params2)
        .lend.withdraw.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdraw<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
        >['lend']['withdraw']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
              >['lend']['withdraw']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
            >['lend']['withdraw']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']
            >['lend']['withdraw']['post']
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
  const mutationDefaults =
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdrawMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignMessageMutationKey() {
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/evm/sign/message', 'POST'] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['message']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['sign']['message']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['message']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['message']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .evm.sign.message.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSignMessage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['message']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['sign']['message']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['sign']['message']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['sign']['message']['post']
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
  const mutationDefaults = getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignMessageMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedDataMutationKey() {
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/evm/sign/typed-data', 'POST'] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['typed-data']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['sign']['typed-data']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['typed-data']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['typed-data']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .evm.sign['typed-data'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedData<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['sign']['typed-data']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['sign']['typed-data']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['sign']['typed-data']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['sign']['typed-data']['post']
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
  const mutationDefaults = getPostV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedDataMutationOptions<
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

export function getV2EmbeddedWalletApiEndUsersUserIdDelegationQueryKey(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/delegation', params, keyArgs] as const
}

export function getV2EmbeddedWalletApiEndUsersUserIdDelegationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmbeddedWalletApiEndUsersUserIdDelegationQueryKey>
  >({
    queryKey: getV2EmbeddedWalletApiEndUsersUserIdDelegationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .delegation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmbeddedWalletApiEndUsersUserIdDelegation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['delegation']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmbeddedWalletApiEndUsersUserIdDelegationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmbeddedWalletApiEndUsersUserIdDelegationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmbeddedWalletApiEndUsersUserIdDelegation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['delegation']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmbeddedWalletApiEndUsersUserIdDelegationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmbeddedWalletApiEndUsersUserIdDelegationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2EmbeddedWalletApiEndUsersUserIdDelegationMutationKey() {
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/delegation', 'DELETE'] as const
}

export function getDeleteV2EmbeddedWalletApiEndUsersUserIdDelegationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2EmbeddedWalletApiEndUsersUserIdDelegationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .delegation.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2EmbeddedWalletApiEndUsersUserIdDelegation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['delegation']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['delegation']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['delegation']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['delegation']['delete']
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
  const mutationDefaults = getDeleteV2EmbeddedWalletApiEndUsersUserIdDelegationMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdDelegationRevokeMutationKey() {
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/delegation/revoke', 'POST'] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdDelegationRevokeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['delegation']['revoke']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['delegation']['revoke']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['delegation']['revoke']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['delegation']['revoke']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdDelegationRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .delegation.revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdDelegationRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['delegation']['revoke']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['delegation']['revoke']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['delegation']['revoke']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['delegation']['revoke']['post']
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
  const mutationDefaults = getPostV2EmbeddedWalletApiEndUsersUserIdDelegationRevokeMutationOptions<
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

export function getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationQueryKey(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
    >['delegation']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/address/{address}/delegation',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
    >['delegation']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
          >['delegation']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationQueryKey>
  >({
    queryKey: getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .address(params2)
        .delegation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
              >['delegation']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
      >['delegation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
              >['delegation']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
      >['delegation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/address/{address}/delegation',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
          >['delegation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .address(params2)
        .delegation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
              >['delegation']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
            >['delegation']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
            >['delegation']['post']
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
  const mutationDefaults =
    getPostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/address/{address}/delegation',
    'DELETE',
  ] as const
}

export function getDeleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
          >['delegation']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .address(params2)
        .delegation.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
              >['delegation']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
            >['delegation']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
            >['delegation']['delete']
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
  const mutationDefaults =
    getDeleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevokeMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/address/{address}/delegation/revoke',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevokeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['revoke']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
          >['delegation']['revoke']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['revoke']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['revoke']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .address(params2)
        .delegation.revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
        >['delegation']['revoke']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
              >['delegation']['revoke']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
            >['delegation']['revoke']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['address']
            >['delegation']['revoke']['post']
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
  const mutationDefaults =
    getPostV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevokeMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmEip7702DelegationMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/eip7702/delegation',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmEip7702DelegationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['eip7702']['delegation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['eip7702']['delegation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['eip7702']['delegation']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['eip7702']['delegation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdEvmEip7702DelegationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .evm.eip7702.delegation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmEip7702Delegation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['evm']['eip7702']['delegation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['eip7702']['delegation']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['eip7702']['delegation']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['eip7702']['delegation']['post']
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
  const mutationDefaults =
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmEip7702DelegationMutationOptions<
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

export function getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashQueryKey(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >['user-operations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
      >['user-operations']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/user-operations/{userOpHash}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['user-operations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['user-operations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >['user-operations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
      >['user-operations']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['user-operations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashQueryKey
    >
  >({
    queryKey:
      getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .evm['smart-accounts'](params2)
        ['user-operations'](params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHash<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['user-operations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['user-operations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >['user-operations']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client.v2)['embedded-wallet-api']['end-users']
                  >['evm']['smart-accounts']
                >['user-operations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['user-operations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHash<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['user-operations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['user-operations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >['user-operations']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client.v2)['embedded-wallet-api']['end-users']
                  >['evm']['smart-accounts']
                >['user-operations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['user-operations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSendMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/send',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['send']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['send']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['send']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['send']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .evm['smart-accounts'](params2)
        .send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSend<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['send']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['send']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['send']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['send']['post']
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
  const mutationDefaults =
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSendMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsQueryKey(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >['borrow-positions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/borrow-positions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
    >['borrow-positions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['borrow-positions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsQueryKey
    >
  >({
    queryKey: getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .evm['smart-accounts'](params2)
        ['borrow-positions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['borrow-positions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
      >['borrow-positions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['borrow-positions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
      >['borrow-positions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/borrow-positions',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['borrow-positions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .evm['smart-accounts'](params2)
        ['borrow-positions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['borrow-positions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['borrow-positions']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['borrow-positions']['post']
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
  const mutationDefaults =
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjustMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/borrow-positions/adjust',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjustMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['adjust']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['borrow-positions']['adjust']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['adjust']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['adjust']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjustMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .evm['smart-accounts'](params2)
        ['borrow-positions'].adjust.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjust<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['adjust']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['borrow-positions']['adjust']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['borrow-positions']['adjust']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['borrow-positions']['adjust']['post']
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
  const mutationDefaults =
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjustMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsCloseMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/borrow-positions/close',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsCloseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['close']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['borrow-positions']['close']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['close']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['close']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsCloseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .evm['smart-accounts'](params2)
        ['borrow-positions'].close.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsClose<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['borrow-positions']['close']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['borrow-positions']['close']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['borrow-positions']['close']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['borrow-positions']['close']['post']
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
  const mutationDefaults =
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsCloseMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDepositMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/lend/deposit',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDepositMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['lend']['deposit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['lend']['deposit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['lend']['deposit']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['lend']['deposit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDepositMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .evm['smart-accounts'](params2)
        .lend.deposit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDeposit<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['lend']['deposit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['lend']['deposit']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['lend']['deposit']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['lend']['deposit']['post']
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
  const mutationDefaults =
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDepositMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdrawMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/evm/smart-accounts/{address}/lend/withdraw',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdrawMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['lend']['withdraw']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['evm']['smart-accounts']
          >['lend']['withdraw']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['lend']['withdraw']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['lend']['withdraw']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdrawMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .evm['smart-accounts'](params2)
        .lend.withdraw.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdraw<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['evm']['smart-accounts']
        >['lend']['withdraw']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['evm']['smart-accounts']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['embedded-wallet-api']['end-users']
                >['evm']['smart-accounts']
              >['lend']['withdraw']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['lend']['withdraw']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['evm']['smart-accounts']
            >['lend']['withdraw']['post']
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
  const mutationDefaults =
    getPostV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdrawMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessageMutationKey() {
  return ['v2', '/v2/embedded-wallet-api/end-users/{userId}/solana/sign/message', 'POST'] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['message']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['sign']['message']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['message']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['message']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .solana.sign.message.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['message']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['solana']['sign']['message']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['solana']['sign']['message']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['solana']['sign']['message']['post']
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
  const mutationDefaults = getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessageMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransactionMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/solana/sign/transaction',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransactionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['transaction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['sign']['transaction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['transaction']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['transaction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .solana.sign.transaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['transaction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['solana']['sign']['transaction']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['solana']['sign']['transaction']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['solana']['sign']['transaction']['post']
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
  const mutationDefaults =
    getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransactionMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402PaymentMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/solana/sign/x402-payment',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402PaymentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['x402-payment']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['sign']['x402-payment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['x402-payment']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['x402-payment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402PaymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .solana.sign['x402-payment'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402Payment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['sign']['x402-payment']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['solana']['sign']['x402-payment']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['solana']['sign']['x402-payment']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['solana']['sign']['x402-payment']['post']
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
  const mutationDefaults =
    getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402PaymentMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransactionMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/solana/send/transaction',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransactionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['send']['transaction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['embedded-wallet-api']['end-users']
          >['solana']['send']['transaction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['send']['transaction']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['send']['transaction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .solana.send.transaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['embedded-wallet-api']['end-users']
        >['solana']['send']['transaction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['embedded-wallet-api']['end-users']
              >['solana']['send']['transaction']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['solana']['send']['transaction']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v2)['embedded-wallet-api']['end-users']
            >['solana']['send']['transaction']['post']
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
  const mutationDefaults =
    getPostV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransactionMutationOptions<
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

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAssetMutationKey() {
  return [
    'v2',
    '/v2/embedded-wallet-api/end-users/{userId}/solana/{address}/send/{asset}',
    'POST',
  ] as const
}

export function getPostV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAssetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
          >['send']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']>['send']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
            >['send']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
          >['send']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
          >['send']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAssetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['embedded-wallet-api']
        ['end-users'](params)
        .solana(params2)
        .send(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAsset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
          >['send']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['embedded-wallet-api']['end-users']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']>['send']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
                >['send']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
              >['send']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['embedded-wallet-api']['end-users']>['solana']
              >['send']
            >['post']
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
  const mutationDefaults =
    getPostV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAssetMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2EvmAccountsQueryKey(
  options?: Parameters<typeof client.v2.evm.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/evm/accounts', keyArgs] as const
}

export function getV2EvmAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.evm.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.evm.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.evm.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2EvmAccountsQueryKey>
  >({
    queryKey: getV2EvmAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.evm.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EvmAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.v2.evm.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.evm.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2EvmAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.evm.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2EvmAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EvmAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.v2.evm.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.evm.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2EvmAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.evm.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2EvmAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2EvmAccountsMutationKey() {
  return ['v2', '/v2/evm/accounts', 'POST'] as const
}

export function getPostV2EvmAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.evm.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.evm.accounts.post>[0]
      options: Parameters<typeof client.v2.evm.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.evm.accounts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.evm.accounts.post>[0]
          options: Parameters<typeof client.v2.evm.accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EvmAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2EvmAccountsAddressQueryKey(
  params: Parameters<typeof client.v2.evm.accounts>[0],
) {
  return ['v2', '/v2/evm/accounts/{address}', params] as const
}

export function getV2EvmAccountsAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2.evm.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EvmAccountsAddressQueryKey>
  >({
    queryKey: getV2EvmAccountsAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.evm
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EvmAccountsAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EvmAccountsAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.evm.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EvmAccountsAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EvmAccountsAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EvmAccountsAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.evm.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EvmAccountsAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2EvmAccountsAddressMutationKey() {
  return ['v2', '/v2/evm/accounts/{address}', 'PUT'] as const
}

export function getPutV2EvmAccountsAddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.evm.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.evm.accounts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.evm.accounts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EvmAccountsAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm.accounts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EvmAccountsAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.evm.accounts>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.evm.accounts>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2EvmAccountsAddressMutationOptions<TError, TOnMutateResult>(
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

export function getV2EvmAccountsByNameNameQueryKey(
  params: Parameters<(typeof client.v2.evm.accounts)['by-name']>[0],
) {
  return ['v2', '/v2/evm/accounts/by-name/{name}', params] as const
}

export function getV2EvmAccountsByNameNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm.accounts)['by-name']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EvmAccountsByNameNameQueryKey>
  >({
    queryKey: getV2EvmAccountsByNameNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.evm.accounts['by-name'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EvmAccountsByNameName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm.accounts)['by-name']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EvmAccountsByNameNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EvmAccountsByNameNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EvmAccountsByNameName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm.accounts)['by-name']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EvmAccountsByNameNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.evm.accounts)['by-name']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EvmAccountsByNameNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2EvmAccountsAddressSendTransactionMutationKey() {
  return ['v2', '/v2/evm/accounts/{address}/send/transaction', 'POST'] as const
}

export function getPostV2EvmAccountsAddressSendTransactionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.evm.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsAddressSendTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm
        .accounts(params)
        .send.transaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsAddressSendTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v2.evm.accounts>['send']['transaction']['post']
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
  const mutationDefaults = getPostV2EvmAccountsAddressSendTransactionMutationOptions<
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

export function getPostV2EvmAccountsAddressSignTransactionMutationKey() {
  return ['v2', '/v2/evm/accounts/{address}/sign/transaction', 'POST'] as const
}

export function getPostV2EvmAccountsAddressSignTransactionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.evm.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsAddressSignTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm
        .accounts(params)
        .sign.transaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsAddressSignTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v2.evm.accounts>['sign']['transaction']['post']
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
  const mutationDefaults = getPostV2EvmAccountsAddressSignTransactionMutationOptions<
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

export function getPostV2EvmAccountsAddressSignMutationKey() {
  return ['v2', '/v2/evm/accounts/{address}/sign', 'POST'] as const
}

export function getPostV2EvmAccountsAddressSignMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.evm.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsAddressSignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm.accounts(params).sign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsAddressSign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>[0]
          options: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EvmAccountsAddressSignMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2EvmAccountsAddressSignMessageMutationKey() {
  return ['v2', '/v2/evm/accounts/{address}/sign/message', 'POST'] as const
}

export function getPostV2EvmAccountsAddressSignMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.evm.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsAddressSignMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm.accounts(params).sign.message.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsAddressSignMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']>[0]
          options: Parameters<
            ReturnType<typeof client.v2.evm.accounts>['sign']['message']['post']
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
  const mutationDefaults = getPostV2EvmAccountsAddressSignMessageMutationOptions<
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

export function getPostV2EvmAccountsAddressSignTypedDataMutationKey() {
  return ['v2', '/v2/evm/accounts/{address}/sign/typed-data', 'POST'] as const
}

export function getPostV2EvmAccountsAddressSignTypedDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.evm.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsAddressSignTypedDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm
        .accounts(params)
        .sign['typed-data'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsAddressSignTypedData<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v2.evm.accounts>['sign']['typed-data']['post']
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
  const mutationDefaults = getPostV2EvmAccountsAddressSignTypedDataMutationOptions<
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

export function getPostV2EvmAccountsAddressEip7702DelegationMutationKey() {
  return ['v2', '/v2/evm/accounts/{address}/eip7702/delegation', 'POST'] as const
}

export function getPostV2EvmAccountsAddressEip7702DelegationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.evm.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsAddressEip7702DelegationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm
        .accounts(params)
        .eip7702.delegation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsAddressEip7702Delegation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v2.evm.accounts>['eip7702']['delegation']['post']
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
  const mutationDefaults = getPostV2EvmAccountsAddressEip7702DelegationMutationOptions<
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

export function getV2EvmEip7702DelegationOperationsDelegationOperationIdQueryKey(
  params: Parameters<(typeof client.v2.evm.eip7702)['delegation-operations']>[0],
) {
  return ['v2', '/v2/evm/eip7702/delegation-operations/{delegationOperationId}', params] as const
}

export function getV2EvmEip7702DelegationOperationsDelegationOperationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm.eip7702)['delegation-operations']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EvmEip7702DelegationOperationsDelegationOperationIdQueryKey>
  >({
    queryKey: getV2EvmEip7702DelegationOperationsDelegationOperationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.evm.eip7702['delegation-operations'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EvmEip7702DelegationOperationsDelegationOperationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm.eip7702)['delegation-operations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EvmEip7702DelegationOperationsDelegationOperationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EvmEip7702DelegationOperationsDelegationOperationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EvmEip7702DelegationOperationsDelegationOperationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm.eip7702)['delegation-operations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EvmEip7702DelegationOperationsDelegationOperationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2.evm.eip7702)['delegation-operations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EvmEip7702DelegationOperationsDelegationOperationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2EvmSmartAccountsQueryKey(
  options?: Parameters<(typeof client.v2.evm)['smart-accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/evm/smart-accounts', keyArgs] as const
}

export function getV2EvmSmartAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2.evm)['smart-accounts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EvmSmartAccountsQueryKey>
  >({
    queryKey: getV2EvmSmartAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.evm['smart-accounts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EvmSmartAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EvmSmartAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.evm)['smart-accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2EvmSmartAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EvmSmartAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EvmSmartAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.evm)['smart-accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2EvmSmartAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2EvmSmartAccountsMutationKey() {
  return ['v2', '/v2/evm/smart-accounts', 'POST'] as const
}

export function getPostV2EvmSmartAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.evm)['smart-accounts']['post']>[0]
      options?: Parameters<(typeof client.v2.evm)['smart-accounts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmSmartAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm['smart-accounts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmSmartAccounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.evm)['smart-accounts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.evm)['smart-accounts']['post']>[0]
          options?: Parameters<(typeof client.v2.evm)['smart-accounts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EvmSmartAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2EvmSmartAccountsByNameNameQueryKey(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']['by-name']>[0],
) {
  return ['v2', '/v2/evm/smart-accounts/by-name/{name}', params] as const
}

export function getV2EvmSmartAccountsByNameNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']['by-name']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EvmSmartAccountsByNameNameQueryKey>
  >({
    queryKey: getV2EvmSmartAccountsByNameNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.evm['smart-accounts']
        ['by-name'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EvmSmartAccountsByNameName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']['by-name']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EvmSmartAccountsByNameNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EvmSmartAccountsByNameNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EvmSmartAccountsByNameName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']['by-name']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EvmSmartAccountsByNameNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']['by-name']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EvmSmartAccountsByNameNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2EvmAccountsImportMutationKey() {
  return ['v2', '/v2/evm/accounts/import', 'POST'] as const
}

export function getPostV2EvmAccountsImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.accounts.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.evm.accounts.import.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.evm.accounts.import.post>[0]
      options: Parameters<typeof client.v2.evm.accounts.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm.accounts.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsImport<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.accounts.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.evm.accounts.import.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.evm.accounts.import.post>[0]
          options: Parameters<typeof client.v2.evm.accounts.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EvmAccountsImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2EvmAccountsAddressExportMutationKey() {
  return ['v2', '/v2/evm/accounts/{address}/export', 'POST'] as const
}

export function getPostV2EvmAccountsAddressExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.evm.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.evm.accounts>['export']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.evm.accounts>['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsAddressExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm.accounts(params).export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsAddressExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['export']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.evm.accounts>['export']['post']>[0]
          options: Parameters<ReturnType<typeof client.v2.evm.accounts>['export']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EvmAccountsAddressExportMutationOptions<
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

export function getPostV2EvmAccountsExportByNameNameMutationKey() {
  return ['v2', '/v2/evm/accounts/export/by-name/{name}', 'POST'] as const
}

export function getPostV2EvmAccountsExportByNameNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.evm.accounts.export)['by-name']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']>[0]
      options: Parameters<ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsExportByNameNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm.accounts.export['by-name'](params).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsExportByNameName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.evm.accounts.export)['by-name']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']>[0]
          options: Parameters<
            ReturnType<(typeof client.v2.evm.accounts.export)['by-name']>['post']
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
  const mutationDefaults = getPostV2EvmAccountsExportByNameNameMutationOptions<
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

export function getV2EvmSmartAccountsAddressQueryKey(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
) {
  return ['v2', '/v2/evm/smart-accounts/{address}', params] as const
}

export function getV2EvmSmartAccountsAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EvmSmartAccountsAddressQueryKey>
  >({
    queryKey: getV2EvmSmartAccountsAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.evm['smart-accounts'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EvmSmartAccountsAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EvmSmartAccountsAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EvmSmartAccountsAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EvmSmartAccountsAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EvmSmartAccountsAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EvmSmartAccountsAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2EvmSmartAccountsAddressMutationKey() {
  return ['v2', '/v2/evm/smart-accounts/{address}', 'PUT'] as const
}

export function getPutV2EvmSmartAccountsAddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EvmSmartAccountsAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm['smart-accounts'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EvmSmartAccountsAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2EvmSmartAccountsAddressMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2EvmSmartAccountsAddressUserOperationsMutationKey() {
  return ['v2', '/v2/evm/smart-accounts/{address}/user-operations', 'POST'] as const
}

export function getPostV2EvmSmartAccountsAddressUserOperationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmSmartAccountsAddressUserOperationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm['smart-accounts'](params)['user-operations'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmSmartAccountsAddressUserOperations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']['post']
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
  const mutationDefaults = getPostV2EvmSmartAccountsAddressUserOperationsMutationOptions<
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

export function getPostV2EvmSmartAccountsAddressUserOperationsPrepareAndSendMutationKey() {
  return [
    'v2',
    '/v2/evm/smart-accounts/{address}/user-operations/prepare-and-send',
    'POST',
  ] as const
}

export function getPostV2EvmSmartAccountsAddressUserOperationsPrepareAndSendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2.evm)['smart-accounts']
        >['user-operations']['prepare-and-send']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2.evm)['smart-accounts']
          >['user-operations']['prepare-and-send']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v2.evm)['smart-accounts']
        >['user-operations']['prepare-and-send']['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.v2.evm)['smart-accounts']
        >['user-operations']['prepare-and-send']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmSmartAccountsAddressUserOperationsPrepareAndSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm['smart-accounts'](params)['user-operations'][
        'prepare-and-send'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmSmartAccountsAddressUserOperationsPrepareAndSend<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2.evm)['smart-accounts']
        >['user-operations']['prepare-and-send']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2.evm)['smart-accounts']
              >['user-operations']['prepare-and-send']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v2.evm)['smart-accounts']
            >['user-operations']['prepare-and-send']['post']
          >[0]
          options: Parameters<
            ReturnType<
              (typeof client.v2.evm)['smart-accounts']
            >['user-operations']['prepare-and-send']['post']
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
  const mutationDefaults =
    getPostV2EvmSmartAccountsAddressUserOperationsPrepareAndSendMutationOptions<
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

export function getV2EvmSmartAccountsAddressUserOperationsUserOpHashQueryKey(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>[0],
) {
  return [
    'v2',
    '/v2/evm/smart-accounts/{address}/user-operations/{userOpHash}',
    params,
    params2,
  ] as const
}

export function getV2EvmSmartAccountsAddressUserOperationsUserOpHashQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EvmSmartAccountsAddressUserOperationsUserOpHashQueryKey>
  >({
    queryKey: getV2EvmSmartAccountsAddressUserOperationsUserOpHashQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.evm['smart-accounts'](params)
        ['user-operations'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EvmSmartAccountsAddressUserOperationsUserOpHash<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EvmSmartAccountsAddressUserOperationsUserOpHashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EvmSmartAccountsAddressUserOperationsUserOpHashQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EvmSmartAccountsAddressUserOperationsUserOpHash<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EvmSmartAccountsAddressUserOperationsUserOpHashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EvmSmartAccountsAddressUserOperationsUserOpHashQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2EvmSmartAccountsAddressUserOperationsUserOpHashSendMutationKey() {
  return [
    'v2',
    '/v2/evm/smart-accounts/{address}/user-operations/{userOpHash}/send',
    'POST',
  ] as const
}

export function getPostV2EvmSmartAccountsAddressUserOperationsUserOpHashSendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
        >['send']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
          >['send']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
        >['send']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
        >['send']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmSmartAccountsAddressUserOperationsUserOpHashSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm['smart-accounts'](params)
        ['user-operations'](params2)
        .send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmSmartAccountsAddressUserOperationsUserOpHashSend<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
        >['send']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
              >['send']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
            >['send']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['user-operations']
            >['send']['post']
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
  const mutationDefaults =
    getPostV2EvmSmartAccountsAddressUserOperationsUserOpHashSendMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2EvmSmartAccountsAddressSpendPermissionsMutationKey() {
  return ['v2', '/v2/evm/smart-accounts/{address}/spend-permissions', 'POST'] as const
}

export function getPostV2EvmSmartAccountsAddressSpendPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmSmartAccountsAddressSpendPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm['smart-accounts'](params)[
        'spend-permissions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmSmartAccountsAddressSpendPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['post']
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
  const mutationDefaults = getPostV2EvmSmartAccountsAddressSpendPermissionsMutationOptions<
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

export function getV2EvmSmartAccountsAddressSpendPermissionsListQueryKey(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/evm/smart-accounts/{address}/spend-permissions/list', params, keyArgs] as const
}

export function getV2EvmSmartAccountsAddressSpendPermissionsListQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EvmSmartAccountsAddressSpendPermissionsListQueryKey>
  >({
    queryKey: getV2EvmSmartAccountsAddressSpendPermissionsListQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.evm['smart-accounts'](params)[
        'spend-permissions'
      ].list.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EvmSmartAccountsAddressSpendPermissionsList<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2.evm)['smart-accounts']
              >['spend-permissions']['list']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EvmSmartAccountsAddressSpendPermissionsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EvmSmartAccountsAddressSpendPermissionsListQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EvmSmartAccountsAddressSpendPermissionsList<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2.evm)['smart-accounts']
              >['spend-permissions']['list']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EvmSmartAccountsAddressSpendPermissionsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EvmSmartAccountsAddressSpendPermissionsListQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2EvmSmartAccountsAddressSpendPermissionsRevokeMutationKey() {
  return ['v2', '/v2/evm/smart-accounts/{address}/spend-permissions/revoke', 'POST'] as const
}

export function getPostV2EvmSmartAccountsAddressSpendPermissionsRevokeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['revoke']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2.evm)['smart-accounts']
          >['spend-permissions']['revoke']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['revoke']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['revoke']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmSmartAccountsAddressSpendPermissionsRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm['smart-accounts'](params)[
        'spend-permissions'
      ].revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmSmartAccountsAddressSpendPermissionsRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['spend-permissions']['revoke']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2.evm)['smart-accounts']
              >['spend-permissions']['revoke']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v2.evm)['smart-accounts']
            >['spend-permissions']['revoke']['post']
          >[0]
          options: Parameters<
            ReturnType<
              (typeof client.v2.evm)['smart-accounts']
            >['spend-permissions']['revoke']['post']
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
  const mutationDefaults = getPostV2EvmSmartAccountsAddressSpendPermissionsRevokeMutationOptions<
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

export function getV2LendVaultsQueryKey(options?: Parameters<typeof client.v2.lend.vaults.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/lend/vaults', keyArgs] as const
}

export function getV2LendVaultsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.lend.vaults.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.lend.vaults.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.lend.vaults.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.lend.vaults.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2LendVaultsQueryKey>
  >({
    queryKey: getV2LendVaultsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.lend.vaults.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2LendVaults<
  TData = Extract<Awaited<ReturnType<typeof client.v2.lend.vaults.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.lend.vaults.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.lend.vaults.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2LendVaultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.lend.vaults.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2LendVaultsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2LendVaults<
  TData = Extract<Awaited<ReturnType<typeof client.v2.lend.vaults.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.lend.vaults.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.lend.vaults.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2LendVaultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.lend.vaults.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2LendVaultsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2LendVaultsVaultIdQueryKey(
  params: Parameters<typeof client.v2.lend.vaults>[0],
) {
  return ['v2', '/v2/lend/vaults/{vaultId}', params] as const
}

export function getV2LendVaultsVaultIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.lend.vaults>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.lend.vaults>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.lend.vaults>[0],
  options?: Parameters<ReturnType<typeof client.v2.lend.vaults>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.lend.vaults>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LendVaultsVaultIdQueryKey>
  >({
    queryKey: getV2LendVaultsVaultIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.lend
        .vaults(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LendVaultsVaultId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.lend.vaults>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.lend.vaults>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.lend.vaults>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.lend.vaults>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LendVaultsVaultIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.lend.vaults>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LendVaultsVaultIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LendVaultsVaultId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.lend.vaults>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.lend.vaults>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.lend.vaults>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.lend.vaults>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LendVaultsVaultIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.lend.vaults>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LendVaultsVaultIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2LendPositionsQueryKey(
  options: Parameters<typeof client.v2.lend.positions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/lend/positions', keyArgs] as const
}

export function getV2LendPositionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.lend.positions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.lend.positions.get>>['error'], null>,
>(options: Parameters<typeof client.v2.lend.positions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.lend.positions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2LendPositionsQueryKey>
  >({
    queryKey: getV2LendPositionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.lend.positions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2LendPositions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.lend.positions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.lend.positions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.lend.positions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2LendPositionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.lend.positions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2LendPositionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2LendPositions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.lend.positions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.lend.positions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.lend.positions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2LendPositionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.lend.positions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2LendPositionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2EvmAccountsAddressLendRedeemFeesMutationKey() {
  return ['v2', '/v2/evm/accounts/{address}/lend/redeem-fees', 'POST'] as const
}

export function getPostV2EvmAccountsAddressLendRedeemFeesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.evm.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsAddressLendRedeemFeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm
        .accounts(params)
        .lend['redeem-fees'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsAddressLendRedeemFees<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v2.evm.accounts>['lend']['redeem-fees']['post']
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
  const mutationDefaults = getPostV2EvmAccountsAddressLendRedeemFeesMutationOptions<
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

export function getPostV2EvmSmartAccountsAddressLendRedeemFeesMutationKey() {
  return ['v2', '/v2/evm/smart-accounts/{address}/lend/redeem-fees', 'POST'] as const
}

export function getPostV2EvmSmartAccountsAddressLendRedeemFeesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmSmartAccountsAddressLendRedeemFeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm['smart-accounts'](params).lend[
        'redeem-fees'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmSmartAccountsAddressLendRedeemFees<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['redeem-fees']['post']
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
  const mutationDefaults = getPostV2EvmSmartAccountsAddressLendRedeemFeesMutationOptions<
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

export function getPostV2EvmAccountsAddressLendDepositMutationKey() {
  return ['v2', '/v2/evm/accounts/{address}/lend/deposit', 'POST'] as const
}

export function getPostV2EvmAccountsAddressLendDepositMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.evm.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsAddressLendDepositMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm.accounts(params).lend.deposit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsAddressLendDeposit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']>[0]
          options: Parameters<
            ReturnType<typeof client.v2.evm.accounts>['lend']['deposit']['post']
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
  const mutationDefaults = getPostV2EvmAccountsAddressLendDepositMutationOptions<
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

export function getPostV2EvmSmartAccountsAddressLendDepositMutationKey() {
  return ['v2', '/v2/evm/smart-accounts/{address}/lend/deposit', 'POST'] as const
}

export function getPostV2EvmSmartAccountsAddressLendDepositMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmSmartAccountsAddressLendDepositMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm['smart-accounts'](params).lend.deposit.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmSmartAccountsAddressLendDeposit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['deposit']['post']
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
  const mutationDefaults = getPostV2EvmSmartAccountsAddressLendDepositMutationOptions<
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

export function getPostV2EvmAccountsAddressLendWithdrawMutationKey() {
  return ['v2', '/v2/evm/accounts/{address}/lend/withdraw', 'POST'] as const
}

export function getPostV2EvmAccountsAddressLendWithdrawMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.evm.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmAccountsAddressLendWithdrawMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm.accounts(params).lend.withdraw.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmAccountsAddressLendWithdraw<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.evm.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']>[0]
          options: Parameters<
            ReturnType<typeof client.v2.evm.accounts>['lend']['withdraw']['post']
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
  const mutationDefaults = getPostV2EvmAccountsAddressLendWithdrawMutationOptions<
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

export function getPostV2EvmSmartAccountsAddressLendWithdrawMutationKey() {
  return ['v2', '/v2/evm/smart-accounts/{address}/lend/withdraw', 'POST'] as const
}

export function getPostV2EvmSmartAccountsAddressLendWithdrawMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmSmartAccountsAddressLendWithdrawMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm['smart-accounts'](params).lend.withdraw.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmSmartAccountsAddressLendWithdraw<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.evm)['smart-accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.v2.evm)['smart-accounts']>['lend']['withdraw']['post']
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
  const mutationDefaults = getPostV2EvmSmartAccountsAddressLendWithdrawMutationOptions<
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

export function getV2EvmSwapsQuoteQueryKey(
  options: Parameters<typeof client.v2.evm.swaps.quote.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/evm/swaps/quote', keyArgs] as const
}

export function getV2EvmSwapsQuoteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.evm.swaps.quote.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.swaps.quote.get>>['error'], null>,
>(options: Parameters<typeof client.v2.evm.swaps.quote.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.evm.swaps.quote.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2EvmSwapsQuoteQueryKey>
  >({
    queryKey: getV2EvmSwapsQuoteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.evm.swaps.quote.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EvmSwapsQuote<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.evm.swaps.quote.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.swaps.quote.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.evm.swaps.quote.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2EvmSwapsQuoteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.evm.swaps.quote.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2EvmSwapsQuoteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EvmSwapsQuote<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.evm.swaps.quote.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.swaps.quote.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.evm.swaps.quote.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2EvmSwapsQuoteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.evm.swaps.quote.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2EvmSwapsQuoteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2EvmSwapsMutationKey() {
  return ['v2', '/v2/evm/swaps', 'POST'] as const
}

export function getPostV2EvmSwapsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.swaps.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.evm.swaps.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.evm.swaps.post>[0]
      options?: Parameters<typeof client.v2.evm.swaps.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmSwapsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm.swaps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmSwaps<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.swaps.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.evm.swaps.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.evm.swaps.post>[0]
          options?: Parameters<typeof client.v2.evm.swaps.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EvmSwapsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2EvmTokenBalancesNetworkAddressQueryKey(
  params: Parameters<(typeof client.v2.evm)['token-balances']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.evm)['token-balances']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/evm/token-balances/{network}/{address}', params, params2, keyArgs] as const
}

export function getV2EvmTokenBalancesNetworkAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['token-balances']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.evm)['token-balances']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EvmTokenBalancesNetworkAddressQueryKey>
  >({
    queryKey: getV2EvmTokenBalancesNetworkAddressQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.evm['token-balances'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EvmTokenBalancesNetworkAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['token-balances']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.evm)['token-balances']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EvmTokenBalancesNetworkAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EvmTokenBalancesNetworkAddressQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EvmTokenBalancesNetworkAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.evm)['token-balances']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.evm)['token-balances']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EvmTokenBalancesNetworkAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client.v2.evm)['token-balances']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EvmTokenBalancesNetworkAddressQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2EvmFaucetMutationKey() {
  return ['v2', '/v2/evm/faucet', 'POST'] as const
}

export function getPostV2EvmFaucetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.faucet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.evm.faucet.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.evm.faucet.post>[0]
      options?: Parameters<typeof client.v2.evm.faucet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EvmFaucetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.evm.faucet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EvmFaucet<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.evm.faucet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.evm.faucet.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.evm.faucet.post>[0]
          options?: Parameters<typeof client.v2.evm.faucet.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EvmFaucetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2PolicyEnginePoliciesQueryKey(
  options?: Parameters<(typeof client.v2)['policy-engine']['policies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/policy-engine/policies', keyArgs] as const
}

export function getV2PolicyEnginePoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2)['policy-engine']['policies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PolicyEnginePoliciesQueryKey>
  >({
    queryKey: getV2PolicyEnginePoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['policy-engine'].policies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2PolicyEnginePolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PolicyEnginePoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['policy-engine']['policies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2PolicyEnginePoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2PolicyEnginePolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PolicyEnginePoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['policy-engine']['policies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2PolicyEnginePoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2PolicyEnginePoliciesMutationKey() {
  return ['v2', '/v2/policy-engine/policies', 'POST'] as const
}

export function getPostV2PolicyEnginePoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['policy-engine']['policies']['post']>[0]
      options?: Parameters<(typeof client.v2)['policy-engine']['policies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PolicyEnginePoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['policy-engine'].policies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PolicyEnginePolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['policy-engine']['policies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['policy-engine']['policies']['post']>[0]
          options?: Parameters<(typeof client.v2)['policy-engine']['policies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2PolicyEnginePoliciesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2PolicyEngineSimulateMutationKey() {
  return ['v2', '/v2/policy-engine/simulate', 'POST'] as const
}

export function getPostV2PolicyEngineSimulateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['policy-engine']['simulate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['policy-engine']['simulate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['policy-engine']['simulate']['post']>[0]
      options?: Parameters<(typeof client.v2)['policy-engine']['simulate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PolicyEngineSimulateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['policy-engine'].simulate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PolicyEngineSimulate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['policy-engine']['simulate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['policy-engine']['simulate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['policy-engine']['simulate']['post']>[0]
          options?: Parameters<(typeof client.v2)['policy-engine']['simulate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2PolicyEngineSimulateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2PolicyEnginePoliciesPolicyIdQueryKey(
  params: Parameters<(typeof client.v2)['policy-engine']['policies']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/policy-engine/policies/{policyId}', params, keyArgs] as const
}

export function getV2PolicyEnginePoliciesPolicyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['policy-engine']['policies']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PolicyEnginePoliciesPolicyIdQueryKey>
  >({
    queryKey: getV2PolicyEnginePoliciesPolicyIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['policy-engine']
        .policies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2PolicyEnginePoliciesPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['policy-engine']['policies']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PolicyEnginePoliciesPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PolicyEnginePoliciesPolicyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PolicyEnginePoliciesPolicyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['policy-engine']['policies']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PolicyEnginePoliciesPolicyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PolicyEnginePoliciesPolicyIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2PolicyEnginePoliciesPolicyIdMutationKey() {
  return ['v2', '/v2/policy-engine/policies/{policyId}', 'PUT'] as const
}

export function getPutV2PolicyEnginePoliciesPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['policy-engine']['policies']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2PolicyEnginePoliciesPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['policy-engine'].policies(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2PolicyEnginePoliciesPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['policy-engine']['policies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['policy-engine']['policies']>['put']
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
  const mutationDefaults = getPutV2PolicyEnginePoliciesPolicyIdMutationOptions<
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

export function getDeleteV2PolicyEnginePoliciesPolicyIdMutationKey() {
  return ['v2', '/v2/policy-engine/policies/{policyId}', 'DELETE'] as const
}

export function getDeleteV2PolicyEnginePoliciesPolicyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['policy-engine']['policies']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2PolicyEnginePoliciesPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['policy-engine']
        .policies(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2PolicyEnginePoliciesPolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['policy-engine']['policies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['policy-engine']['policies']>['delete']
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
  const mutationDefaults = getDeleteV2PolicyEnginePoliciesPolicyIdMutationOptions<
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

export function getPostV2PolicyEnginePoliciesPolicyIdPauseMutationKey() {
  return ['v2', '/v2/policy-engine/policies/{policyId}/pause', 'POST'] as const
}

export function getPostV2PolicyEnginePoliciesPolicyIdPauseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['policy-engine']['policies']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PolicyEnginePoliciesPolicyIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['policy-engine']
        .policies(params)
        .pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PolicyEnginePoliciesPolicyIdPause<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['policy-engine']['policies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['policy-engine']['policies']>['pause']['post']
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
  const mutationDefaults = getPostV2PolicyEnginePoliciesPolicyIdPauseMutationOptions<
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

export function getPostV2PolicyEnginePoliciesPolicyIdResumeMutationKey() {
  return ['v2', '/v2/policy-engine/policies/{policyId}/resume', 'POST'] as const
}

export function getPostV2PolicyEnginePoliciesPolicyIdResumeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['policy-engine']['policies']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PolicyEnginePoliciesPolicyIdResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['policy-engine']
        .policies(params)
        .resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PolicyEnginePoliciesPolicyIdResume<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['policy-engine']['policies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['policy-engine']['policies']>['resume']['post']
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
  const mutationDefaults = getPostV2PolicyEnginePoliciesPolicyIdResumeMutationOptions<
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

export function getV2SolanaAccountsQueryKey(
  options?: Parameters<typeof client.v2.solana.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/solana/accounts', keyArgs] as const
}

export function getV2SolanaAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.solana.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.solana.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.solana.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.solana.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2SolanaAccountsQueryKey>
  >({
    queryKey: getV2SolanaAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.solana.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2SolanaAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.solana.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.solana.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.solana.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SolanaAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.solana.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2SolanaAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2SolanaAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.solana.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.solana.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.solana.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SolanaAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.solana.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2SolanaAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2SolanaAccountsMutationKey() {
  return ['v2', '/v2/solana/accounts', 'POST'] as const
}

export function getPostV2SolanaAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.solana.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.solana.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.solana.accounts.post>[0]
      options: Parameters<typeof client.v2.solana.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SolanaAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.solana.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SolanaAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.solana.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.solana.accounts.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.solana.accounts.post>[0]
          options: Parameters<typeof client.v2.solana.accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2SolanaAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2SolanaAccountsAddressQueryKey(
  params: Parameters<typeof client.v2.solana.accounts>[0],
) {
  return ['v2', '/v2/solana/accounts/{address}', params] as const
}

export function getV2SolanaAccountsAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.solana.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2.solana.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SolanaAccountsAddressQueryKey>
  >({
    queryKey: getV2SolanaAccountsAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.solana
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2SolanaAccountsAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.solana.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SolanaAccountsAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.solana.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2SolanaAccountsAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SolanaAccountsAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.solana.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SolanaAccountsAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.solana.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SolanaAccountsAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2SolanaAccountsAddressMutationKey() {
  return ['v2', '/v2/solana/accounts/{address}', 'PUT'] as const
}

export function getPutV2SolanaAccountsAddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.solana.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.solana.accounts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.solana.accounts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2SolanaAccountsAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.solana.accounts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2SolanaAccountsAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.solana.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.solana.accounts>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.solana.accounts>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2SolanaAccountsAddressMutationOptions<TError, TOnMutateResult>(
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

export function getV2SolanaAccountsByNameNameQueryKey(
  params: Parameters<(typeof client.v2.solana.accounts)['by-name']>[0],
) {
  return ['v2', '/v2/solana/accounts/by-name/{name}', params] as const
}

export function getV2SolanaAccountsByNameNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.solana.accounts)['by-name']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SolanaAccountsByNameNameQueryKey>
  >({
    queryKey: getV2SolanaAccountsByNameNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.solana.accounts['by-name'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2SolanaAccountsByNameName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.solana.accounts)['by-name']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SolanaAccountsByNameNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2SolanaAccountsByNameNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SolanaAccountsByNameName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.solana.accounts)['by-name']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SolanaAccountsByNameNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.solana.accounts)['by-name']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SolanaAccountsByNameNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2SolanaAccountsImportMutationKey() {
  return ['v2', '/v2/solana/accounts/import', 'POST'] as const
}

export function getPostV2SolanaAccountsImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.solana.accounts.import.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.solana.accounts.import.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.solana.accounts.import.post>[0]
      options: Parameters<typeof client.v2.solana.accounts.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SolanaAccountsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.solana.accounts.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SolanaAccountsImport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.solana.accounts.import.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.solana.accounts.import.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.solana.accounts.import.post>[0]
          options: Parameters<typeof client.v2.solana.accounts.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2SolanaAccountsImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2SolanaAccountsAddressExportMutationKey() {
  return ['v2', '/v2/solana/accounts/{address}/export', 'POST'] as const
}

export function getPostV2SolanaAccountsAddressExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.solana.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.solana.accounts>['export']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.solana.accounts>['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SolanaAccountsAddressExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.solana.accounts(params).export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SolanaAccountsAddressExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.solana.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['export']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.solana.accounts>['export']['post']>[0]
          options: Parameters<ReturnType<typeof client.v2.solana.accounts>['export']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2SolanaAccountsAddressExportMutationOptions<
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

export function getPostV2SolanaAccountsExportByNameNameMutationKey() {
  return ['v2', '/v2/solana/accounts/export/by-name/{name}', 'POST'] as const
}

export function getPostV2SolanaAccountsExportByNameNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.solana.accounts.export)['by-name']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']>[0]
      options: Parameters<
        ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SolanaAccountsExportByNameNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.solana.accounts.export['by-name'](params).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SolanaAccountsExportByNameName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.solana.accounts.export)['by-name']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.v2.solana.accounts.export)['by-name']>['post']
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
  const mutationDefaults = getPostV2SolanaAccountsExportByNameNameMutationOptions<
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

export function getPostV2SolanaAccountsAddressSignTransactionMutationKey() {
  return ['v2', '/v2/solana/accounts/{address}/sign/transaction', 'POST'] as const
}

export function getPostV2SolanaAccountsAddressSignTransactionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.solana.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SolanaAccountsAddressSignTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.solana
        .accounts(params)
        .sign.transaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SolanaAccountsAddressSignTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.solana.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v2.solana.accounts>['sign']['transaction']['post']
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
  const mutationDefaults = getPostV2SolanaAccountsAddressSignTransactionMutationOptions<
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

export function getPostV2SolanaAccountsAddressSignMessageMutationKey() {
  return ['v2', '/v2/solana/accounts/{address}/sign/message', 'POST'] as const
}

export function getPostV2SolanaAccountsAddressSignMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.solana.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SolanaAccountsAddressSignMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.solana
        .accounts(params)
        .sign.message.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SolanaAccountsAddressSignMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.solana.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v2.solana.accounts>['sign']['message']['post']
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
  const mutationDefaults = getPostV2SolanaAccountsAddressSignMessageMutationOptions<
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

export function getPostV2SolanaAccountsSendTransactionMutationKey() {
  return ['v2', '/v2/solana/accounts/send/transaction', 'POST'] as const
}

export function getPostV2SolanaAccountsSendTransactionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.solana.accounts.send.transaction.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.solana.accounts.send.transaction.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.solana.accounts.send.transaction.post>[0]
      options: Parameters<typeof client.v2.solana.accounts.send.transaction.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SolanaAccountsSendTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.solana.accounts.send.transaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SolanaAccountsSendTransaction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.solana.accounts.send.transaction.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.solana.accounts.send.transaction.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.solana.accounts.send.transaction.post>[0]
          options: Parameters<typeof client.v2.solana.accounts.send.transaction.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2SolanaAccountsSendTransactionMutationOptions<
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

export function getPostV2SolanaFaucetMutationKey() {
  return ['v2', '/v2/solana/faucet', 'POST'] as const
}

export function getPostV2SolanaFaucetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.solana.faucet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.solana.faucet.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.solana.faucet.post>[0]
      options?: Parameters<typeof client.v2.solana.faucet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SolanaFaucetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.solana.faucet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SolanaFaucet<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.solana.faucet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.solana.faucet.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.solana.faucet.post>[0]
          options?: Parameters<typeof client.v2.solana.faucet.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2SolanaFaucetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2SolanaTokenBalancesNetworkAddressQueryKey(
  params: Parameters<(typeof client.v2.solana)['token-balances']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.solana)['token-balances']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/solana/token-balances/{network}/{address}', params, params2, keyArgs] as const
}

export function getV2SolanaTokenBalancesNetworkAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.solana)['token-balances']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.solana)['token-balances']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SolanaTokenBalancesNetworkAddressQueryKey>
  >({
    queryKey: getV2SolanaTokenBalancesNetworkAddressQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.solana['token-balances'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2SolanaTokenBalancesNetworkAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.solana)['token-balances']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.solana)['token-balances']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SolanaTokenBalancesNetworkAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2SolanaTokenBalancesNetworkAddressQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SolanaTokenBalancesNetworkAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.solana)['token-balances']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.solana)['token-balances']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SolanaTokenBalancesNetworkAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.solana)['token-balances']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SolanaTokenBalancesNetworkAddressQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2DataQueryRunMutationKey() {
  return ['v2', '/v2/data/query/run', 'POST'] as const
}

export function getPostV2DataQueryRunMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.data.query.run.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.data.query.run.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.data.query.run.post>[0]
      options?: Parameters<typeof client.v2.data.query.run.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DataQueryRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.data.query.run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DataQueryRun<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.data.query.run.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.data.query.run.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.data.query.run.post>[0]
          options?: Parameters<typeof client.v2.data.query.run.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2DataQueryRunMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2DataQueryGrammarQueryKey() {
  return ['v2', '/v2/data/query/grammar'] as const
}

export function getV2DataQueryGrammarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.data.query.grammar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.data.query.grammar.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.data.query.grammar.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.data.query.grammar.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2DataQueryGrammarQueryKey>
  >({
    queryKey: getV2DataQueryGrammarQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.data.query.grammar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2DataQueryGrammar<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.data.query.grammar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.data.query.grammar.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.data.query.grammar.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DataQueryGrammarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.data.query.grammar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2DataQueryGrammarQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2DataQueryGrammar<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.data.query.grammar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.data.query.grammar.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.data.query.grammar.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DataQueryGrammarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.data.query.grammar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2DataQueryGrammarQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2DataQuerySchemaQueryKey(
  options?: Parameters<typeof client.v2.data.query.schema.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/data/query/schema', keyArgs] as const
}

export function getV2DataQuerySchemaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.data.query.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.data.query.schema.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.data.query.schema.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.data.query.schema.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2DataQuerySchemaQueryKey>
  >({
    queryKey: getV2DataQuerySchemaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.data.query.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2DataQuerySchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.data.query.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.data.query.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.data.query.schema.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DataQuerySchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.data.query.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2DataQuerySchemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2DataQuerySchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.data.query.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.data.query.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.data.query.schema.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DataQuerySchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.data.query.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2DataQuerySchemaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2DataEvmTokenOwnershipNetworkAddressQueryKey(
  params: Parameters<(typeof client.v2.data.evm)['token-ownership']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>[0],
) {
  return ['v2', '/v2/data/evm/token-ownership/{network}/{address}', params, params2] as const
}

export function getV2DataEvmTokenOwnershipNetworkAddressQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.data.evm)['token-ownership']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DataEvmTokenOwnershipNetworkAddressQueryKey>
  >({
    queryKey: getV2DataEvmTokenOwnershipNetworkAddressQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.data.evm['token-ownership'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2DataEvmTokenOwnershipNetworkAddress<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.data.evm)['token-ownership']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DataEvmTokenOwnershipNetworkAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DataEvmTokenOwnershipNetworkAddressQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DataEvmTokenOwnershipNetworkAddress<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.data.evm)['token-ownership']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DataEvmTokenOwnershipNetworkAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.data.evm)['token-ownership']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DataEvmTokenOwnershipNetworkAddressQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2DataEvmTokenBalancesNetworkAddressQueryKey(
  params: Parameters<(typeof client.v2.data.evm)['token-balances']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.data.evm)['token-balances']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/data/evm/token-balances/{network}/{address}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV2DataEvmTokenBalancesNetworkAddressQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.data.evm)['token-balances']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.data.evm)['token-balances']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DataEvmTokenBalancesNetworkAddressQueryKey>
  >({
    queryKey: getV2DataEvmTokenBalancesNetworkAddressQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.data.evm['token-balances'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2DataEvmTokenBalancesNetworkAddress<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.data.evm)['token-balances']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.data.evm)['token-balances']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DataEvmTokenBalancesNetworkAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DataEvmTokenBalancesNetworkAddressQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DataEvmTokenBalancesNetworkAddress<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.data.evm)['token-balances']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.data.evm)['token-balances']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DataEvmTokenBalancesNetworkAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.data.evm)['token-balances']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DataEvmTokenBalancesNetworkAddressQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2DataWebhooksSubscriptionsQueryKey(
  options?: Parameters<typeof client.v2.data.webhooks.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/data/webhooks/subscriptions', keyArgs] as const
}

export function getV2DataWebhooksSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.data.webhooks.subscriptions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DataWebhooksSubscriptionsQueryKey>
  >({
    queryKey: getV2DataWebhooksSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.data.webhooks.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2DataWebhooksSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DataWebhooksSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.data.webhooks.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DataWebhooksSubscriptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DataWebhooksSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DataWebhooksSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.data.webhooks.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DataWebhooksSubscriptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2DataWebhooksSubscriptionsMutationKey() {
  return ['v2', '/v2/data/webhooks/subscriptions', 'POST'] as const
}

export function getPostV2DataWebhooksSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.data.webhooks.subscriptions.post>[0]
      options?: Parameters<typeof client.v2.data.webhooks.subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DataWebhooksSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.data.webhooks.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DataWebhooksSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.data.webhooks.subscriptions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.data.webhooks.subscriptions.post>[0]
          options?: Parameters<typeof client.v2.data.webhooks.subscriptions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2DataWebhooksSubscriptionsMutationOptions<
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

export function getV2DataWebhooksSubscriptionsSubscriptionIdQueryKey(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
) {
  return ['v2', '/v2/data/webhooks/subscriptions/{subscriptionId}', params] as const
}

export function getV2DataWebhooksSubscriptionsSubscriptionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdQueryKey>
  >({
    queryKey: getV2DataWebhooksSubscriptionsSubscriptionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.data.webhooks
        .subscriptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2DataWebhooksSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DataWebhooksSubscriptionsSubscriptionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DataWebhooksSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DataWebhooksSubscriptionsSubscriptionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2DataWebhooksSubscriptionsSubscriptionIdMutationKey() {
  return ['v2', '/v2/data/webhooks/subscriptions/{subscriptionId}', 'PUT'] as const
}

export function getPutV2DataWebhooksSubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2DataWebhooksSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.data.webhooks.subscriptions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2DataWebhooksSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2DataWebhooksSubscriptionsSubscriptionIdMutationOptions<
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

export function getDeleteV2DataWebhooksSubscriptionsSubscriptionIdMutationKey() {
  return ['v2', '/v2/data/webhooks/subscriptions/{subscriptionId}', 'DELETE'] as const
}

export function getDeleteV2DataWebhooksSubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2DataWebhooksSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.data.webhooks
        .subscriptions(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2DataWebhooksSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.data.webhooks.subscriptions>['delete']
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
  const mutationDefaults = getDeleteV2DataWebhooksSubscriptionsSubscriptionIdMutationOptions<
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

export function getV2DataWebhooksSubscriptionsSubscriptionIdEventsQueryKey(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/data/webhooks/subscriptions/{subscriptionId}/events', params, keyArgs] as const
}

export function getV2DataWebhooksSubscriptionsSubscriptionIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdEventsQueryKey>
  >({
    queryKey: getV2DataWebhooksSubscriptionsSubscriptionIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.data.webhooks
        .subscriptions(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2DataWebhooksSubscriptionsSubscriptionIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DataWebhooksSubscriptionsSubscriptionIdEventsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DataWebhooksSubscriptionsSubscriptionIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.data.webhooks.subscriptions>['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DataWebhooksSubscriptionsSubscriptionIdEventsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2DataWebhooksSubscriptionsSubscriptionIdMatchesQueryKey(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/data/webhooks/subscriptions/{subscriptionId}/matches',
    params,
    keyArgs,
  ] as const
}

export function getV2DataWebhooksSubscriptionsSubscriptionIdMatchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdMatchesQueryKey>
  >({
    queryKey: getV2DataWebhooksSubscriptionsSubscriptionIdMatchesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.data.webhooks
        .subscriptions(params)
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2DataWebhooksSubscriptionsSubscriptionIdMatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DataWebhooksSubscriptionsSubscriptionIdMatchesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DataWebhooksSubscriptionsSubscriptionIdMatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdMatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DataWebhooksSubscriptionsSubscriptionIdMatchesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdQueryKey(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>[0],
) {
  return [
    'v2',
    '/v2/data/webhooks/subscriptions/{subscriptionId}/matches/{matchId}',
    params,
    params2,
  ] as const
}

export function getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdQueryKey>
  >({
    queryKey: getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.data.webhooks
        .subscriptions(params)
        .matches(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['matches']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesQueryKey(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/data/webhooks/subscriptions/{subscriptionId}/deliveries',
    params,
    keyArgs,
  ] as const
}

export function getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesQueryKey>
  >({
    queryKey: getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.data.webhooks
        .subscriptions(params)
        .deliveries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2DataWebhooksSubscriptionsSubscriptionIdDeliveries<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DataWebhooksSubscriptionsSubscriptionIdDeliveries<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdQueryKey(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>[0],
) {
  return [
    'v2',
    '/v2/data/webhooks/subscriptions/{subscriptionId}/deliveries/{deliveryId}',
    params,
    params2,
  ] as const
}

export function getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdQueryKey>
  >({
    queryKey: getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.data.webhooks
        .subscriptions(params)
        .deliveries(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.data.webhooks.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.data.webhooks.subscriptions>['deliveries']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2X402VerifyMutationKey() {
  return ['v2', '/v2/x402/verify', 'POST'] as const
}

export function getPostV2X402VerifyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.x402.verify.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.x402.verify.post>[0]
      options?: Parameters<typeof client.v2.x402.verify.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2X402VerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.x402.verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2X402Verify<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.x402.verify.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.x402.verify.post>[0]
          options?: Parameters<typeof client.v2.x402.verify.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2X402VerifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2X402SettleMutationKey() {
  return ['v2', '/v2/x402/settle', 'POST'] as const
}

export function getPostV2X402SettleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.settle.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.x402.settle.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.x402.settle.post>[0]
      options?: Parameters<typeof client.v2.x402.settle.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2X402SettleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.x402.settle.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2X402Settle<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.settle.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.x402.settle.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.x402.settle.post>[0]
          options?: Parameters<typeof client.v2.x402.settle.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2X402SettleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2X402SupportedQueryKey() {
  return ['v2', '/v2/x402/supported'] as const
}

export function getV2X402SupportedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.x402.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.supported.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.x402.supported.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.x402.supported.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2X402SupportedQueryKey>
  >({
    queryKey: getV2X402SupportedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.x402.supported.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2X402Supported<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.x402.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.supported.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.x402.supported.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2X402SupportedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.x402.supported.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2X402SupportedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2X402Supported<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.x402.supported.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.supported.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.x402.supported.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2X402SupportedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.x402.supported.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2X402SupportedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2X402DiscoveryResourcesQueryKey(
  options?: Parameters<typeof client.v2.x402.discovery.resources.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/x402/discovery/resources', keyArgs] as const
}

export function getV2X402DiscoveryResourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.x402.discovery.resources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.x402.discovery.resources.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.x402.discovery.resources.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.x402.discovery.resources.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2X402DiscoveryResourcesQueryKey>
  >({
    queryKey: getV2X402DiscoveryResourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.x402.discovery.resources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2X402DiscoveryResources<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.x402.discovery.resources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.x402.discovery.resources.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.x402.discovery.resources.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2X402DiscoveryResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.x402.discovery.resources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2X402DiscoveryResourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2X402DiscoveryResources<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.x402.discovery.resources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.x402.discovery.resources.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.x402.discovery.resources.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2X402DiscoveryResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.x402.discovery.resources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2X402DiscoveryResourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2X402DiscoveryMerchantQueryKey(
  options: Parameters<typeof client.v2.x402.discovery.merchant.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/x402/discovery/merchant', keyArgs] as const
}

export function getV2X402DiscoveryMerchantQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.x402.discovery.merchant.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.x402.discovery.merchant.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v2.x402.discovery.merchant.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.x402.discovery.merchant.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2X402DiscoveryMerchantQueryKey>
  >({
    queryKey: getV2X402DiscoveryMerchantQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.x402.discovery.merchant.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2X402DiscoveryMerchant<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.x402.discovery.merchant.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.x402.discovery.merchant.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.x402.discovery.merchant.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2X402DiscoveryMerchantQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.x402.discovery.merchant.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2X402DiscoveryMerchantQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2X402DiscoveryMerchant<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.x402.discovery.merchant.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.x402.discovery.merchant.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.x402.discovery.merchant.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2X402DiscoveryMerchantQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.x402.discovery.merchant.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2X402DiscoveryMerchantQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2X402DiscoverySearchQueryKey(
  options?: Parameters<typeof client.v2.x402.discovery.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/x402/discovery/search', keyArgs] as const
}

export function getV2X402DiscoverySearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.x402.discovery.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.discovery.search.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.x402.discovery.search.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.x402.discovery.search.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2X402DiscoverySearchQueryKey>
  >({
    queryKey: getV2X402DiscoverySearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.x402.discovery.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2X402DiscoverySearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.x402.discovery.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.discovery.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.x402.discovery.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2X402DiscoverySearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.x402.discovery.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2X402DiscoverySearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2X402DiscoverySearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.x402.discovery.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.discovery.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.x402.discovery.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2X402DiscoverySearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.x402.discovery.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2X402DiscoverySearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2X402DiscoveryMcpMutationKey() {
  return ['v2', '/v2/x402/discovery/mcp', 'POST'] as const
}

export function getPostV2X402DiscoveryMcpMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.discovery.mcp.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.x402.discovery.mcp.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.x402.discovery.mcp.post>[0]
      options?: Parameters<typeof client.v2.x402.discovery.mcp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2X402DiscoveryMcpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.x402.discovery.mcp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2X402DiscoveryMcp<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.discovery.mcp.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.x402.discovery.mcp.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.x402.discovery.mcp.post>[0]
          options?: Parameters<typeof client.v2.x402.discovery.mcp.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2X402DiscoveryMcpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2X402DiscoveryBundlesQueryKey() {
  return ['v2', '/v2/x402/discovery/bundles'] as const
}

export function getV2X402DiscoveryBundlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.x402.discovery.bundles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.discovery.bundles.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.x402.discovery.bundles.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.x402.discovery.bundles.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2X402DiscoveryBundlesQueryKey>
  >({
    queryKey: getV2X402DiscoveryBundlesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.x402.discovery.bundles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2X402DiscoveryBundles<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.x402.discovery.bundles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.discovery.bundles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.x402.discovery.bundles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2X402DiscoveryBundlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.x402.discovery.bundles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2X402DiscoveryBundlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2X402DiscoveryBundles<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.x402.discovery.bundles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.discovery.bundles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.x402.discovery.bundles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2X402DiscoveryBundlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.x402.discovery.bundles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2X402DiscoveryBundlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2X402DiscoveryBundlesBundleSlugQueryKey(
  params: Parameters<typeof client.v2.x402.discovery.bundles>[0],
) {
  return ['v2', '/v2/x402/discovery/bundles/{bundleSlug}', params] as const
}

export function getV2X402DiscoveryBundlesBundleSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.x402.discovery.bundles>[0],
  options?: Parameters<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2X402DiscoveryBundlesBundleSlugQueryKey>
  >({
    queryKey: getV2X402DiscoveryBundlesBundleSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.x402.discovery
        .bundles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2X402DiscoveryBundlesBundleSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.x402.discovery.bundles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2X402DiscoveryBundlesBundleSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2X402DiscoveryBundlesBundleSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2X402DiscoveryBundlesBundleSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.x402.discovery.bundles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2X402DiscoveryBundlesBundleSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.x402.discovery.bundles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2X402DiscoveryBundlesBundleSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2X402ValidateMutationKey() {
  return ['v2', '/v2/x402/validate', 'POST'] as const
}

export function getPostV2X402ValidateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.x402.validate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.x402.validate.post>[0]
      options?: Parameters<typeof client.v2.x402.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2X402ValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.x402.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2X402Validate<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.x402.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.x402.validate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.x402.validate.post>[0]
          options?: Parameters<typeof client.v2.x402.validate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2X402ValidateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2OnrampVerificationsMutationKey() {
  return ['v2', '/v2/onramp/verifications', 'POST'] as const
}

export function getPostV2OnrampVerificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.verifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.onramp.verifications.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.onramp.verifications.post>[0]
      options?: Parameters<typeof client.v2.onramp.verifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OnrampVerificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.onramp.verifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OnrampVerifications<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.verifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.onramp.verifications.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.onramp.verifications.post>[0]
          options?: Parameters<typeof client.v2.onramp.verifications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2OnrampVerificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2OnrampVerificationsVerificationIdSubmitMutationKey() {
  return ['v2', '/v2/onramp/verifications/{verificationId}/submit', 'POST'] as const
}

export function getPostV2OnrampVerificationsVerificationIdSubmitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.onramp.verifications>['submit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.onramp.verifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.onramp.verifications>['submit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.onramp.verifications>['submit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.onramp.verifications>['submit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OnrampVerificationsVerificationIdSubmitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.onramp
        .verifications(params)
        .submit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OnrampVerificationsVerificationIdSubmit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.onramp.verifications>['submit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.onramp.verifications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.onramp.verifications>['submit']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.onramp.verifications>['submit']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.onramp.verifications>['submit']['post']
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
  const mutationDefaults = getPostV2OnrampVerificationsVerificationIdSubmitMutationOptions<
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

export function getPostV2OnrampOrdersMutationKey() {
  return ['v2', '/v2/onramp/orders', 'POST'] as const
}

export function getPostV2OnrampOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.onramp.orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.onramp.orders.post>[0]
      options?: Parameters<typeof client.v2.onramp.orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OnrampOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.onramp.orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OnrampOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.onramp.orders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.onramp.orders.post>[0]
          options?: Parameters<typeof client.v2.onramp.orders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2OnrampOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2OnrampOrdersOrderIdQueryKey(
  params: Parameters<typeof client.v2.onramp.orders>[0],
) {
  return ['v2', '/v2/onramp/orders/{orderId}', params] as const
}

export function getV2OnrampOrdersOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.onramp.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.onramp.orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.onramp.orders>[0],
  options?: Parameters<ReturnType<typeof client.v2.onramp.orders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.onramp.orders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2OnrampOrdersOrderIdQueryKey>
  >({
    queryKey: getV2OnrampOrdersOrderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.onramp
        .orders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2OnrampOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.onramp.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.onramp.orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.onramp.orders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.onramp.orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2OnrampOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.onramp.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2OnrampOrdersOrderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2OnrampOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.onramp.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.onramp.orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.onramp.orders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.onramp.orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2OnrampOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.onramp.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2OnrampOrdersOrderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2OnrampSessionsMutationKey() {
  return ['v2', '/v2/onramp/sessions', 'POST'] as const
}

export function getPostV2OnrampSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.onramp.sessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.onramp.sessions.post>[0]
      options?: Parameters<typeof client.v2.onramp.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OnrampSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.onramp.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OnrampSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.onramp.sessions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.onramp.sessions.post>[0]
          options?: Parameters<typeof client.v2.onramp.sessions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2OnrampSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2OnrampMobileSessionsChallengesMutationKey() {
  return ['v2', '/v2/onramp/mobile/sessions/challenges', 'POST'] as const
}

export function getPostV2OnrampMobileSessionsChallengesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.onramp.mobile.sessions.challenges.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.onramp.mobile.sessions.challenges.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.onramp.mobile.sessions.challenges.post>[0]
      options?: Parameters<typeof client.v2.onramp.mobile.sessions.challenges.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OnrampMobileSessionsChallengesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.onramp.mobile.sessions.challenges.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OnrampMobileSessionsChallenges<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.onramp.mobile.sessions.challenges.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.onramp.mobile.sessions.challenges.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.onramp.mobile.sessions.challenges.post>[0]
          options?: Parameters<typeof client.v2.onramp.mobile.sessions.challenges.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2OnrampMobileSessionsChallengesMutationOptions<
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

export function getPostV2OnrampMobileSessionsMutationKey() {
  return ['v2', '/v2/onramp/mobile/sessions', 'POST'] as const
}

export function getPostV2OnrampMobileSessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.onramp.mobile.sessions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.onramp.mobile.sessions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.onramp.mobile.sessions.post>[0]
      options?: Parameters<typeof client.v2.onramp.mobile.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OnrampMobileSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.onramp.mobile.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OnrampMobileSessions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.onramp.mobile.sessions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.onramp.mobile.sessions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.onramp.mobile.sessions.post>[0]
          options?: Parameters<typeof client.v2.onramp.mobile.sessions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2OnrampMobileSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2OnrampMobileAttestationChallengesMutationKey() {
  return ['v2', '/v2/onramp/mobile/attestation/challenges', 'POST'] as const
}

export function getPostV2OnrampMobileAttestationChallengesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.onramp.mobile.attestation.challenges.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.onramp.mobile.attestation.challenges.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.onramp.mobile.attestation.challenges.post>[0]
      options?: Parameters<typeof client.v2.onramp.mobile.attestation.challenges.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OnrampMobileAttestationChallengesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.onramp.mobile.attestation.challenges.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OnrampMobileAttestationChallenges<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.onramp.mobile.attestation.challenges.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.onramp.mobile.attestation.challenges.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.v2.onramp.mobile.attestation.challenges.post>[0]
          options?: Parameters<typeof client.v2.onramp.mobile.attestation.challenges.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2OnrampMobileAttestationChallengesMutationOptions<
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

export function getPostV2OnrampMobileAttestationRegistrationsMutationKey() {
  return ['v2', '/v2/onramp/mobile/attestation/registrations', 'POST'] as const
}

export function getPostV2OnrampMobileAttestationRegistrationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.onramp.mobile.attestation.registrations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.onramp.mobile.attestation.registrations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.onramp.mobile.attestation.registrations.post>[0]
      options?: Parameters<typeof client.v2.onramp.mobile.attestation.registrations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OnrampMobileAttestationRegistrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.onramp.mobile.attestation.registrations.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OnrampMobileAttestationRegistrations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.onramp.mobile.attestation.registrations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.onramp.mobile.attestation.registrations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.onramp.mobile.attestation.registrations.post>[0]
          options?: Parameters<typeof client.v2.onramp.mobile.attestation.registrations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2OnrampMobileAttestationRegistrationsMutationOptions<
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

export function getPostV2OnrampLimitsMutationKey() {
  return ['v2', '/v2/onramp/limits', 'POST'] as const
}

export function getPostV2OnrampLimitsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.limits.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.onramp.limits.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.onramp.limits.post>[0]
      options?: Parameters<typeof client.v2.onramp.limits.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OnrampLimitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.onramp.limits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OnrampLimits<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.limits.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.onramp.limits.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.onramp.limits.post>[0]
          options?: Parameters<typeof client.v2.onramp.limits.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2OnrampLimitsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2OnrampLimitsUpgradeMutationKey() {
  return ['v2', '/v2/onramp/limits/upgrade', 'POST'] as const
}

export function getPostV2OnrampLimitsUpgradeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.limits.upgrade.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.onramp.limits.upgrade.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.onramp.limits.upgrade.post>[0]
      options?: Parameters<typeof client.v2.onramp.limits.upgrade.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OnrampLimitsUpgradeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.onramp.limits.upgrade.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OnrampLimitsUpgrade<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.onramp.limits.upgrade.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.onramp.limits.upgrade.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.onramp.limits.upgrade.post>[0]
          options?: Parameters<typeof client.v2.onramp.limits.upgrade.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2OnrampLimitsUpgradeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2PaymentMethodsQueryKey(
  options?: Parameters<(typeof client.v2)['payment-methods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payment-methods', keyArgs] as const
}

export function getV2PaymentMethodsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['payment-methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['payment-methods']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2)['payment-methods']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['payment-methods']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentMethodsQueryKey>
  >({
    queryKey: getV2PaymentMethodsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['payment-methods'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2PaymentMethods<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['payment-methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['payment-methods']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['payment-methods']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['payment-methods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2PaymentMethodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2PaymentMethods<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['payment-methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['payment-methods']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['payment-methods']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['payment-methods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2PaymentMethodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2PaymentMethodsPaymentMethodIdQueryKey(
  params: Parameters<(typeof client.v2)['payment-methods']>[0],
) {
  return ['v2', '/v2/payment-methods/{paymentMethodId}', params] as const
}

export function getV2PaymentMethodsPaymentMethodIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-methods']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-methods']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-methods']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['payment-methods']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-methods']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentMethodsPaymentMethodIdQueryKey>
  >({
    queryKey: getV2PaymentMethodsPaymentMethodIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['payment-methods'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2PaymentMethodsPaymentMethodId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-methods']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-methods']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-methods']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-methods']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentMethodsPaymentMethodIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['payment-methods']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PaymentMethodsPaymentMethodIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentMethodsPaymentMethodId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-methods']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-methods']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['payment-methods']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['payment-methods']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentMethodsPaymentMethodIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['payment-methods']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentMethodsPaymentMethodIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
