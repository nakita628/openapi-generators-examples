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

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getAuthKey() {
  return ['auth'] as const
}

export function getCobrandKey() {
  return ['cobrand'] as const
}

export function getConfigsKey() {
  return ['configs'] as const
}

export function getDataExtractsKey() {
  return ['dataExtracts'] as const
}

export function getDerivedKey() {
  return ['derived'] as const
}

export function getDocumentsKey() {
  return ['documents'] as const
}

export function getHoldingsKey() {
  return ['holdings'] as const
}

export function getProviderAccountsKey() {
  return ['providerAccounts'] as const
}

export function getProvidersKey() {
  return ['providers'] as const
}

export function getStatementsKey() {
  return ['statements'] as const
}

export function getTransactionsKey() {
  return ['transactions'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getVerificationKey() {
  return ['verification'] as const
}

export function getVerifyAccountKey() {
  return ['verifyAccount'] as const
}

export function getAccountsQueryKey(options?: Parameters<typeof client.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts', keyArgs] as const
}

export function getAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsQueryKey>
  >({
    queryKey: getAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountsMutationKey() {
  return ['accounts', '/accounts', 'POST'] as const
}

export function getPostAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounts.post>[0]
      options?: Parameters<typeof client.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.accounts.post>[0]
          options?: Parameters<typeof client.accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountsEvaluateAddressMutationKey() {
  return ['accounts', '/accounts/evaluateAddress', 'POST'] as const
}

export function getPostAccountsEvaluateAddressMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.evaluateAddress.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.accounts.evaluateAddress.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.accounts.evaluateAddress.post>[0]
      options?: Parameters<typeof client.accounts.evaluateAddress.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsEvaluateAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.evaluateAddress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountsEvaluateAddress<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.evaluateAddress.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.accounts.evaluateAddress.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.accounts.evaluateAddress.post>[0]
          options?: Parameters<typeof client.accounts.evaluateAddress.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsEvaluateAddressMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountsHistoricalBalancesQueryKey(
  options?: Parameters<typeof client.accounts.historicalBalances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/historicalBalances', keyArgs] as const
}

export function getAccountsHistoricalBalancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounts.historicalBalances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounts.historicalBalances.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.accounts.historicalBalances.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.accounts.historicalBalances.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsHistoricalBalancesQueryKey>
  >({
    queryKey: getAccountsHistoricalBalancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounts.historicalBalances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsHistoricalBalances<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounts.historicalBalances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounts.historicalBalances.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.accounts.historicalBalances.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsHistoricalBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.historicalBalances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountsHistoricalBalancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountsHistoricalBalances<
  TData = Extract<
    Awaited<ReturnType<typeof client.accounts.historicalBalances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.accounts.historicalBalances.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.accounts.historicalBalances.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsHistoricalBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.historicalBalances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountsHistoricalBalancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountsAccountIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}', params, keyArgs] as const
}

export function getAccountsAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdQueryKey>
  >({
    queryKey: getAccountsAccountIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountsAccountIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountsAccountIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAccountsAccountIdMutationKey() {
  return ['accounts', '/accounts/{accountId}', 'PUT'] as const
}

export function getPutAccountsAccountIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.accounts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountsAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.accounts>['put']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountsAccountIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAccountsAccountIdMutationKey() {
  return ['accounts', '/accounts/{accountId}', 'DELETE'] as const
}

export function getDeleteAccountsAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.accounts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.accounts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.accounts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.accounts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.accounts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountsAccountIdMutationOptions<TError, TOnMutateResult>(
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

export function getAuthApiKeyQueryKey() {
  return ['auth', '/auth/apiKey'] as const
}

export function getAuthApiKeyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.apiKey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.apiKey.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.apiKey.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.apiKey.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthApiKeyQueryKey>
  >({
    queryKey: getAuthApiKeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.apiKey.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthApiKey<
  TData = Extract<Awaited<ReturnType<typeof client.auth.apiKey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.apiKey.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.apiKey.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthApiKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.apiKey.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthApiKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthApiKey<
  TData = Extract<Awaited<ReturnType<typeof client.auth.apiKey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.apiKey.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.apiKey.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthApiKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.apiKey.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthApiKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAuthApiKeyMutationKey() {
  return ['auth', '/auth/apiKey', 'POST'] as const
}

export function getPostAuthApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.apiKey.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.apiKey.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.apiKey.post>[0]
      options?: Parameters<typeof client.auth.apiKey.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.apiKey.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.apiKey.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.apiKey.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.apiKey.post>[0]
          options?: Parameters<typeof client.auth.apiKey.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthApiKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAuthApiKeyKeyMutationKey() {
  return ['auth', '/auth/apiKey/{key}', 'DELETE'] as const
}

export function getDeleteAuthApiKeyKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.apiKey>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.apiKey>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.apiKey>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.auth.apiKey>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.auth.apiKey>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthApiKeyKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.apiKey(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthApiKeyKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.apiKey>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.apiKey>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.apiKey>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.auth.apiKey>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.auth.apiKey>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthApiKeyKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthTokenMutationKey() {
  return ['auth', '/auth/token', 'POST'] as const
}

export function getPostAuthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.token.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.token.post>[0]
      options?: Parameters<typeof client.auth.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.token.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.auth.token.post>[0]
          options?: Parameters<typeof client.auth.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAuthTokenMutationKey() {
  return ['auth', '/auth/token', 'DELETE'] as const
}

export function getDeleteAuthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.token.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.token.delete>[0]
      options?: Parameters<typeof client.auth.token.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.token.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.token.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.auth.token.delete>[0]
          options?: Parameters<typeof client.auth.token.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCobrandConfigNotificationsEventsQueryKey(
  options?: Parameters<typeof client.cobrand.config.notifications.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cobrand', '/cobrand/config/notifications/events', keyArgs] as const
}

export function getCobrandConfigNotificationsEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.cobrand.config.notifications.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.cobrand.config.notifications.events.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.cobrand.config.notifications.events.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.cobrand.config.notifications.events.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCobrandConfigNotificationsEventsQueryKey>
  >({
    queryKey: getCobrandConfigNotificationsEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cobrand.config.notifications.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCobrandConfigNotificationsEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.cobrand.config.notifications.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.cobrand.config.notifications.events.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.cobrand.config.notifications.events.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCobrandConfigNotificationsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cobrand.config.notifications.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCobrandConfigNotificationsEventsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCobrandConfigNotificationsEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.cobrand.config.notifications.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.cobrand.config.notifications.events.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.cobrand.config.notifications.events.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCobrandConfigNotificationsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cobrand.config.notifications.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCobrandConfigNotificationsEventsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCobrandConfigNotificationsEventsEventNameMutationKey() {
  return ['cobrand', '/cobrand/config/notifications/events/{eventName}', 'PUT'] as const
}

export function getPutCobrandConfigNotificationsEventsEventNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cobrand.config.notifications.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cobrand.config.notifications.events>['put']>[0]
      options?: Parameters<ReturnType<typeof client.cobrand.config.notifications.events>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCobrandConfigNotificationsEventsEventNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cobrand.config.notifications
        .events(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCobrandConfigNotificationsEventsEventName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cobrand.config.notifications.events>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cobrand.config.notifications.events>['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.cobrand.config.notifications.events>['put']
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
  const mutationDefaults = getPutCobrandConfigNotificationsEventsEventNameMutationOptions<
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

export function getPostCobrandConfigNotificationsEventsEventNameMutationKey() {
  return ['cobrand', '/cobrand/config/notifications/events/{eventName}', 'POST'] as const
}

export function getPostCobrandConfigNotificationsEventsEventNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cobrand.config.notifications.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cobrand.config.notifications.events>['post']>[0]
      options?: Parameters<ReturnType<typeof client.cobrand.config.notifications.events>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCobrandConfigNotificationsEventsEventNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cobrand.config.notifications
        .events(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCobrandConfigNotificationsEventsEventName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cobrand.config.notifications.events>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cobrand.config.notifications.events>['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.cobrand.config.notifications.events>['post']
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
  const mutationDefaults = getPostCobrandConfigNotificationsEventsEventNameMutationOptions<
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

export function getDeleteCobrandConfigNotificationsEventsEventNameMutationKey() {
  return ['cobrand', '/cobrand/config/notifications/events/{eventName}', 'DELETE'] as const
}

export function getDeleteCobrandConfigNotificationsEventsEventNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cobrand.config.notifications.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cobrand.config.notifications.events>['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.cobrand.config.notifications.events>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCobrandConfigNotificationsEventsEventNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cobrand.config.notifications
        .events(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCobrandConfigNotificationsEventsEventName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cobrand.config.notifications.events>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.cobrand.config.notifications.events>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.cobrand.config.notifications.events>['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.cobrand.config.notifications.events>['delete']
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
  const mutationDefaults = getDeleteCobrandConfigNotificationsEventsEventNameMutationOptions<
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

export function getPostCobrandLoginMutationKey() {
  return ['cobrand', '/cobrand/login', 'POST'] as const
}

export function getPostCobrandLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cobrand.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cobrand.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cobrand.login.post>[0]
      options?: Parameters<typeof client.cobrand.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCobrandLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cobrand.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCobrandLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.cobrand.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.cobrand.login.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.cobrand.login.post>[0]
          options?: Parameters<typeof client.cobrand.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCobrandLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCobrandLogoutMutationKey() {
  return ['cobrand', '/cobrand/logout', 'POST'] as const
}

export function getPostCobrandLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cobrand.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cobrand.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.cobrand.logout.post>[0]
      options?: Parameters<typeof client.cobrand.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCobrandLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cobrand.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCobrandLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.cobrand.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.cobrand.logout.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.cobrand.logout.post>[0]
          options?: Parameters<typeof client.cobrand.logout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCobrandLogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCobrandPublicKeyQueryKey() {
  return ['cobrand', '/cobrand/publicKey'] as const
}

export function getCobrandPublicKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.cobrand.publicKey.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cobrand.publicKey.get>>['error'], null>,
>(options?: Parameters<typeof client.cobrand.publicKey.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cobrand.publicKey.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCobrandPublicKeyQueryKey>
  >({
    queryKey: getCobrandPublicKeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cobrand.publicKey.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCobrandPublicKey<
  TData = Extract<
    Awaited<ReturnType<typeof client.cobrand.publicKey.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cobrand.publicKey.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cobrand.publicKey.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCobrandPublicKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cobrand.publicKey.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCobrandPublicKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCobrandPublicKey<
  TData = Extract<
    Awaited<ReturnType<typeof client.cobrand.publicKey.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cobrand.publicKey.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cobrand.publicKey.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCobrandPublicKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cobrand.publicKey.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCobrandPublicKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConfigsNotificationsEventsQueryKey(
  options?: Parameters<typeof client.configs.notifications.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['configs', '/configs/notifications/events', keyArgs] as const
}

export function getConfigsNotificationsEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.configs.notifications.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.configs.notifications.events.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.configs.notifications.events.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.configs.notifications.events.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConfigsNotificationsEventsQueryKey>
  >({
    queryKey: getConfigsNotificationsEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.configs.notifications.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfigsNotificationsEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.configs.notifications.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.configs.notifications.events.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.configs.notifications.events.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfigsNotificationsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.configs.notifications.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigsNotificationsEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfigsNotificationsEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.configs.notifications.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.configs.notifications.events.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.configs.notifications.events.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfigsNotificationsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.configs.notifications.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigsNotificationsEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutConfigsNotificationsEventsEventNameMutationKey() {
  return ['configs', '/configs/notifications/events/{eventName}', 'PUT'] as const
}

export function getPutConfigsNotificationsEventsEventNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.configs.notifications.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.configs.notifications.events>['put']>[0]
      options?: Parameters<ReturnType<typeof client.configs.notifications.events>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConfigsNotificationsEventsEventNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.configs.notifications.events(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConfigsNotificationsEventsEventName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.configs.notifications.events>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.configs.notifications.events>['put']>[0]
          options?: Parameters<ReturnType<typeof client.configs.notifications.events>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConfigsNotificationsEventsEventNameMutationOptions<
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

export function getPostConfigsNotificationsEventsEventNameMutationKey() {
  return ['configs', '/configs/notifications/events/{eventName}', 'POST'] as const
}

export function getPostConfigsNotificationsEventsEventNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.configs.notifications.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.configs.notifications.events>['post']>[0]
      options?: Parameters<ReturnType<typeof client.configs.notifications.events>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConfigsNotificationsEventsEventNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.configs.notifications.events(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConfigsNotificationsEventsEventName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.configs.notifications.events>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.configs.notifications.events>['post']>[0]
          options?: Parameters<ReturnType<typeof client.configs.notifications.events>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConfigsNotificationsEventsEventNameMutationOptions<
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

export function getDeleteConfigsNotificationsEventsEventNameMutationKey() {
  return ['configs', '/configs/notifications/events/{eventName}', 'DELETE'] as const
}

export function getDeleteConfigsNotificationsEventsEventNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.configs.notifications.events>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.configs.notifications.events>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.configs.notifications.events>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConfigsNotificationsEventsEventNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.configs.notifications
        .events(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConfigsNotificationsEventsEventName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.configs.notifications.events>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.configs.notifications.events>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.configs.notifications.events>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.configs.notifications.events>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteConfigsNotificationsEventsEventNameMutationOptions<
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

export function getConfigsPublicKeyQueryKey() {
  return ['configs', '/configs/publicKey'] as const
}

export function getConfigsPublicKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.configs.publicKey.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.configs.publicKey.get>>['error'], null>,
>(options?: Parameters<typeof client.configs.publicKey.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.configs.publicKey.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigsPublicKeyQueryKey>
  >({
    queryKey: getConfigsPublicKeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.configs.publicKey.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfigsPublicKey<
  TData = Extract<
    Awaited<ReturnType<typeof client.configs.publicKey.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.configs.publicKey.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.configs.publicKey.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigsPublicKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.configs.publicKey.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigsPublicKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfigsPublicKey<
  TData = Extract<
    Awaited<ReturnType<typeof client.configs.publicKey.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.configs.publicKey.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.configs.publicKey.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigsPublicKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.configs.publicKey.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigsPublicKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDataExtractsEventsQueryKey(
  options: Parameters<typeof client.dataExtracts.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataExtracts', '/dataExtracts/events', keyArgs] as const
}

export function getDataExtractsEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.dataExtracts.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataExtracts.events.get>>['error'], null>,
>(options: Parameters<typeof client.dataExtracts.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dataExtracts.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDataExtractsEventsQueryKey>
  >({
    queryKey: getDataExtractsEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dataExtracts.events.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDataExtractsEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.dataExtracts.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataExtracts.events.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.dataExtracts.events.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataExtractsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.dataExtracts.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDataExtractsEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDataExtractsEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.dataExtracts.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataExtracts.events.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.dataExtracts.events.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataExtractsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.dataExtracts.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDataExtractsEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDataExtractsUserDataQueryKey(
  options: Parameters<typeof client.dataExtracts.userData.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataExtracts', '/dataExtracts/userData', keyArgs] as const
}

export function getDataExtractsUserDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.dataExtracts.userData.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataExtracts.userData.get>>['error'], null>,
>(options: Parameters<typeof client.dataExtracts.userData.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dataExtracts.userData.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDataExtractsUserDataQueryKey>
  >({
    queryKey: getDataExtractsUserDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dataExtracts.userData.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDataExtractsUserData<
  TData = Extract<
    Awaited<ReturnType<typeof client.dataExtracts.userData.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataExtracts.userData.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.dataExtracts.userData.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataExtractsUserDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.dataExtracts.userData.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDataExtractsUserDataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDataExtractsUserData<
  TData = Extract<
    Awaited<ReturnType<typeof client.dataExtracts.userData.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataExtracts.userData.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.dataExtracts.userData.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataExtractsUserDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.dataExtracts.userData.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDataExtractsUserDataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDerivedHoldingSummaryQueryKey(
  options?: Parameters<typeof client.derived.holdingSummary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['derived', '/derived/holdingSummary', keyArgs] as const
}

export function getDerivedHoldingSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.derived.holdingSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.derived.holdingSummary.get>>['error'], null>,
>(options?: Parameters<typeof client.derived.holdingSummary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.derived.holdingSummary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDerivedHoldingSummaryQueryKey>
  >({
    queryKey: getDerivedHoldingSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.derived.holdingSummary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDerivedHoldingSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.derived.holdingSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.derived.holdingSummary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.derived.holdingSummary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDerivedHoldingSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.derived.holdingSummary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDerivedHoldingSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDerivedHoldingSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.derived.holdingSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.derived.holdingSummary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.derived.holdingSummary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDerivedHoldingSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.derived.holdingSummary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDerivedHoldingSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDerivedNetworthQueryKey(
  options?: Parameters<typeof client.derived.networth.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['derived', '/derived/networth', keyArgs] as const
}

export function getDerivedNetworthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.derived.networth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.derived.networth.get>>['error'], null>,
>(options?: Parameters<typeof client.derived.networth.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.derived.networth.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDerivedNetworthQueryKey>
  >({
    queryKey: getDerivedNetworthQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.derived.networth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDerivedNetworth<
  TData = Extract<Awaited<ReturnType<typeof client.derived.networth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.derived.networth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.derived.networth.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDerivedNetworthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.derived.networth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDerivedNetworthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDerivedNetworth<
  TData = Extract<Awaited<ReturnType<typeof client.derived.networth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.derived.networth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.derived.networth.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDerivedNetworthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.derived.networth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDerivedNetworthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDerivedTransactionSummaryQueryKey(
  options: Parameters<typeof client.derived.transactionSummary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['derived', '/derived/transactionSummary', keyArgs] as const
}

export function getDerivedTransactionSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.derived.transactionSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.derived.transactionSummary.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.derived.transactionSummary.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.derived.transactionSummary.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDerivedTransactionSummaryQueryKey>
  >({
    queryKey: getDerivedTransactionSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.derived.transactionSummary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDerivedTransactionSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.derived.transactionSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.derived.transactionSummary.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.derived.transactionSummary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDerivedTransactionSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.derived.transactionSummary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDerivedTransactionSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDerivedTransactionSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.derived.transactionSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.derived.transactionSummary.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.derived.transactionSummary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDerivedTransactionSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.derived.transactionSummary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDerivedTransactionSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDocumentsQueryKey(options?: Parameters<typeof client.documents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['documents', '/documents', keyArgs] as const
}

export function getDocumentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(options?: Parameters<typeof client.documents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsQueryKey>
  >({
    queryKey: getDocumentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.documents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDocuments<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.documents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDocumentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDocuments<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.documents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDocumentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDocumentsDocumentIdQueryKey(params: Parameters<typeof client.documents>[0]) {
  return ['documents', '/documents/{documentId}', params] as const
}

export function getDocumentsDocumentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsDocumentIdQueryKey>
  >({
    queryKey: getDocumentsDocumentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDocumentsDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDocumentsDocumentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentsDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDocumentsDocumentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteDocumentsDocumentIdMutationKey() {
  return ['documents', '/documents/{documentId}', 'DELETE'] as const
}

export function getDeleteDocumentsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.documents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDocumentsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDocumentsDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDocumentsDocumentIdMutationOptions<TError, TOnMutateResult>(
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

export function getHoldingsQueryKey(options?: Parameters<typeof client.holdings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['holdings', '/holdings', keyArgs] as const
}

export function getHoldingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.holdings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.holdings.get>>['error'], null>,
>(options?: Parameters<typeof client.holdings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.holdings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHoldingsQueryKey>
  >({
    queryKey: getHoldingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.holdings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHoldings<
  TData = Extract<Awaited<ReturnType<typeof client.holdings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.holdings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.holdings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHoldingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.holdings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHoldingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHoldings<
  TData = Extract<Awaited<ReturnType<typeof client.holdings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.holdings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.holdings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHoldingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.holdings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHoldingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHoldingsAssetClassificationListQueryKey() {
  return ['holdings', '/holdings/assetClassificationList'] as const
}

export function getHoldingsAssetClassificationListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.holdings.assetClassificationList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.holdings.assetClassificationList.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.holdings.assetClassificationList.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.holdings.assetClassificationList.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHoldingsAssetClassificationListQueryKey>
  >({
    queryKey: getHoldingsAssetClassificationListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.holdings.assetClassificationList.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHoldingsAssetClassificationList<
  TData = Extract<
    Awaited<ReturnType<typeof client.holdings.assetClassificationList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.holdings.assetClassificationList.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.holdings.assetClassificationList.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHoldingsAssetClassificationListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.holdings.assetClassificationList.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHoldingsAssetClassificationListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHoldingsAssetClassificationList<
  TData = Extract<
    Awaited<ReturnType<typeof client.holdings.assetClassificationList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.holdings.assetClassificationList.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.holdings.assetClassificationList.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHoldingsAssetClassificationListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.holdings.assetClassificationList.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHoldingsAssetClassificationListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHoldingsHoldingTypeListQueryKey() {
  return ['holdings', '/holdings/holdingTypeList'] as const
}

export function getHoldingsHoldingTypeListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.holdings.holdingTypeList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.holdings.holdingTypeList.get>>['error'], null>,
>(options?: Parameters<typeof client.holdings.holdingTypeList.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.holdings.holdingTypeList.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHoldingsHoldingTypeListQueryKey>
  >({
    queryKey: getHoldingsHoldingTypeListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.holdings.holdingTypeList.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHoldingsHoldingTypeList<
  TData = Extract<
    Awaited<ReturnType<typeof client.holdings.holdingTypeList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.holdings.holdingTypeList.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.holdings.holdingTypeList.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHoldingsHoldingTypeListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.holdings.holdingTypeList.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHoldingsHoldingTypeListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHoldingsHoldingTypeList<
  TData = Extract<
    Awaited<ReturnType<typeof client.holdings.holdingTypeList.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.holdings.holdingTypeList.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.holdings.holdingTypeList.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHoldingsHoldingTypeListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.holdings.holdingTypeList.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHoldingsHoldingTypeListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHoldingsSecuritiesQueryKey(
  options?: Parameters<typeof client.holdings.securities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['holdings', '/holdings/securities', keyArgs] as const
}

export function getHoldingsSecuritiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.holdings.securities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.holdings.securities.get>>['error'], null>,
>(options?: Parameters<typeof client.holdings.securities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.holdings.securities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHoldingsSecuritiesQueryKey>
  >({
    queryKey: getHoldingsSecuritiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.holdings.securities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHoldingsSecurities<
  TData = Extract<
    Awaited<ReturnType<typeof client.holdings.securities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.holdings.securities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.holdings.securities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHoldingsSecuritiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.holdings.securities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHoldingsSecuritiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHoldingsSecurities<
  TData = Extract<
    Awaited<ReturnType<typeof client.holdings.securities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.holdings.securities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.holdings.securities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHoldingsSecuritiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.holdings.securities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHoldingsSecuritiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProviderAccountsQueryKey(
  options?: Parameters<typeof client.providerAccounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providerAccounts', '/providerAccounts', keyArgs] as const
}

export function getProviderAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.providerAccounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providerAccounts.get>>['error'], null>,
>(options?: Parameters<typeof client.providerAccounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.providerAccounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProviderAccountsQueryKey>
  >({
    queryKey: getProviderAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.providerAccounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProviderAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.providerAccounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providerAccounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.providerAccounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProviderAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providerAccounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProviderAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProviderAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.providerAccounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providerAccounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.providerAccounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProviderAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providerAccounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProviderAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutProviderAccountsMutationKey() {
  return ['providerAccounts', '/providerAccounts', 'PUT'] as const
}

export function getPutProviderAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.providerAccounts.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.providerAccounts.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.providerAccounts.put>[0]
      options: Parameters<typeof client.providerAccounts.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProviderAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.providerAccounts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProviderAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.providerAccounts.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.providerAccounts.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.providerAccounts.put>[0]
          options: Parameters<typeof client.providerAccounts.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProviderAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProviderAccountsProfileQueryKey(
  options?: Parameters<typeof client.providerAccounts.profile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providerAccounts', '/providerAccounts/profile', keyArgs] as const
}

export function getProviderAccountsProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.providerAccounts.profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providerAccounts.profile.get>>['error'], null>,
>(options?: Parameters<typeof client.providerAccounts.profile.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.providerAccounts.profile.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProviderAccountsProfileQueryKey>
  >({
    queryKey: getProviderAccountsProfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.providerAccounts.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProviderAccountsProfile<
  TData = Extract<
    Awaited<ReturnType<typeof client.providerAccounts.profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providerAccounts.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.providerAccounts.profile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProviderAccountsProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providerAccounts.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProviderAccountsProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProviderAccountsProfile<
  TData = Extract<
    Awaited<ReturnType<typeof client.providerAccounts.profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providerAccounts.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.providerAccounts.profile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProviderAccountsProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providerAccounts.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProviderAccountsProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProviderAccountsProviderAccountIdQueryKey(
  params: Parameters<typeof client.providerAccounts>[0],
  options?: Parameters<ReturnType<typeof client.providerAccounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providerAccounts', '/providerAccounts/{providerAccountId}', params, keyArgs] as const
}

export function getProviderAccountsProviderAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providerAccounts>[0],
  options?: Parameters<ReturnType<typeof client.providerAccounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProviderAccountsProviderAccountIdQueryKey>
  >({
    queryKey: getProviderAccountsProviderAccountIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .providerAccounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProviderAccountsProviderAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providerAccounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProviderAccountsProviderAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providerAccounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProviderAccountsProviderAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProviderAccountsProviderAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providerAccounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProviderAccountsProviderAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providerAccounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProviderAccountsProviderAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteProviderAccountsProviderAccountIdMutationKey() {
  return ['providerAccounts', '/providerAccounts/{providerAccountId}', 'DELETE'] as const
}

export function getDeleteProviderAccountsProviderAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.providerAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.providerAccounts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.providerAccounts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProviderAccountsProviderAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.providerAccounts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProviderAccountsProviderAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.providerAccounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.providerAccounts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.providerAccounts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProviderAccountsProviderAccountIdMutationOptions<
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

export function getPutProviderAccountsProviderAccountIdPreferencesMutationKey() {
  return ['providerAccounts', '/providerAccounts/{providerAccountId}/preferences', 'PUT'] as const
}

export function getPutProviderAccountsProviderAccountIdPreferencesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['preferences']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.providerAccounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['preferences']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.providerAccounts>['preferences']['put']>[0]
      options?: Parameters<ReturnType<typeof client.providerAccounts>['preferences']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProviderAccountsProviderAccountIdPreferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.providerAccounts(params).preferences.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProviderAccountsProviderAccountIdPreferences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['preferences']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.providerAccounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providerAccounts>['preferences']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.providerAccounts>['preferences']['put']>[0]
          options?: Parameters<ReturnType<typeof client.providerAccounts>['preferences']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProviderAccountsProviderAccountIdPreferencesMutationOptions<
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

export function getProvidersQueryKey(options?: Parameters<typeof client.providers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providers', '/providers', keyArgs] as const
}

export function getProvidersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.get>>['error'], null>,
>(options?: Parameters<typeof client.providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersQueryKey>
  >({
    queryKey: getProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProviders<
  TData = Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProviders<
  TData = Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProvidersCountQueryKey(
  options?: Parameters<typeof client.providers.count.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['providers', '/providers/count', keyArgs] as const
}

export function getProvidersCountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.providers.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.count.get>>['error'], null>,
>(options?: Parameters<typeof client.providers.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.providers.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersCountQueryKey>
  >({
    queryKey: getProvidersCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.providers.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersCount<
  TData = Extract<Awaited<ReturnType<typeof client.providers.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.providers.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providers.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProvidersCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProvidersCount<
  TData = Extract<Awaited<ReturnType<typeof client.providers.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.providers.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.providers.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.providers.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProvidersCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProvidersProviderIdQueryKey(params: Parameters<typeof client.providers>[0]) {
  return ['providers', '/providers/{providerId}', params] as const
}

export function getProvidersProviderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.providers>[0],
  options?: Parameters<ReturnType<typeof client.providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvidersProviderIdQueryKey>
  >({
    queryKey: getProvidersProviderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProvidersProviderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersProviderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProvidersProviderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProvidersProviderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvidersProviderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.providers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProvidersProviderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatementsQueryKey(options?: Parameters<typeof client.statements.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statements', '/statements', keyArgs] as const
}

export function getStatementsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.statements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statements.get>>['error'], null>,
>(options?: Parameters<typeof client.statements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.statements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatementsQueryKey>
  >({
    queryKey: getStatementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.statements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatements<
  TData = Extract<Awaited<ReturnType<typeof client.statements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.statements.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatements<
  TData = Extract<Awaited<ReturnType<typeof client.statements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.statements.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTransactionsQueryKey(options?: Parameters<typeof client.transactions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactions', '/transactions', keyArgs] as const
}

export function getTransactionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(options?: Parameters<typeof client.transactions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionsQueryKey>
  >({
    queryKey: getTransactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.transactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTransactionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTransactionsCategoriesQueryKey() {
  return ['transactions', '/transactions/categories'] as const
}

export function getTransactionsCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactions.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.transactions.categories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.transactions.categories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionsCategoriesQueryKey>
  >({
    queryKey: getTransactionsCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.transactions.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTransactionsCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactions.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.transactions.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTransactionsCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTransactionsCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactions.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.transactions.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTransactionsCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTransactionsCategoriesMutationKey() {
  return ['transactions', '/transactions/categories', 'PUT'] as const
}

export function getPutTransactionsCategoriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.categories.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transactions.categories.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.transactions.categories.put>[0]
      options?: Parameters<typeof client.transactions.categories.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTransactionsCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.categories.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTransactionsCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.categories.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.transactions.categories.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.transactions.categories.put>[0]
          options?: Parameters<typeof client.transactions.categories.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTransactionsCategoriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTransactionsCategoriesMutationKey() {
  return ['transactions', '/transactions/categories', 'POST'] as const
}

export function getPostTransactionsCategoriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.categories.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transactions.categories.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.transactions.categories.post>[0]
      options?: Parameters<typeof client.transactions.categories.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.categories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTransactionsCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.categories.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.transactions.categories.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.transactions.categories.post>[0]
          options?: Parameters<typeof client.transactions.categories.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTransactionsCategoriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTransactionsCategoriesRulesQueryKey() {
  return ['transactions', '/transactions/categories/rules'] as const
}

export function getTransactionsCategoriesRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactions.categories.rules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactions.categories.rules.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.transactions.categories.rules.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.transactions.categories.rules.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionsCategoriesRulesQueryKey>
  >({
    queryKey: getTransactionsCategoriesRulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.transactions.categories.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTransactionsCategoriesRules<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactions.categories.rules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactions.categories.rules.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.transactions.categories.rules.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsCategoriesRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.categories.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTransactionsCategoriesRulesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTransactionsCategoriesRules<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactions.categories.rules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactions.categories.rules.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.transactions.categories.rules.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsCategoriesRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.categories.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTransactionsCategoriesRulesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTransactionsCategoriesRulesMutationKey() {
  return ['transactions', '/transactions/categories/rules', 'POST'] as const
}

export function getPostTransactionsCategoriesRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactions.categories.rules.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.transactions.categories.rules.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.transactions.categories.rules.post>[0]
      options?: Parameters<typeof client.transactions.categories.rules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsCategoriesRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.categories.rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTransactionsCategoriesRules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactions.categories.rules.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.transactions.categories.rules.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.transactions.categories.rules.post>[0]
          options?: Parameters<typeof client.transactions.categories.rules.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTransactionsCategoriesRulesMutationOptions<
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

export function getPutTransactionsCategoriesRulesRuleIdMutationKey() {
  return ['transactions', '/transactions/categories/rules/{ruleId}', 'PUT'] as const
}

export function getPutTransactionsCategoriesRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transactions.categories.rules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.transactions.categories.rules>['put']>[0]
      options?: Parameters<ReturnType<typeof client.transactions.categories.rules>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTransactionsCategoriesRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.categories.rules(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTransactionsCategoriesRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transactions.categories.rules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.transactions.categories.rules>['put']>[0]
          options?: Parameters<ReturnType<typeof client.transactions.categories.rules>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTransactionsCategoriesRulesRuleIdMutationOptions<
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

export function getPostTransactionsCategoriesRulesRuleIdMutationKey() {
  return ['transactions', '/transactions/categories/rules/{ruleId}', 'POST'] as const
}

export function getPostTransactionsCategoriesRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transactions.categories.rules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.transactions.categories.rules>['post']>[0]
      options: Parameters<ReturnType<typeof client.transactions.categories.rules>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionsCategoriesRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.categories.rules(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTransactionsCategoriesRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transactions.categories.rules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.transactions.categories.rules>['post']>[0]
          options: Parameters<ReturnType<typeof client.transactions.categories.rules>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTransactionsCategoriesRulesRuleIdMutationOptions<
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

export function getDeleteTransactionsCategoriesRulesRuleIdMutationKey() {
  return ['transactions', '/transactions/categories/rules/{ruleId}', 'DELETE'] as const
}

export function getDeleteTransactionsCategoriesRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transactions.categories.rules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.transactions.categories.rules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.transactions.categories.rules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTransactionsCategoriesRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.categories
        .rules(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTransactionsCategoriesRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transactions.categories.rules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transactions.categories.rules>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.transactions.categories.rules>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.transactions.categories.rules>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTransactionsCategoriesRulesRuleIdMutationOptions<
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

export function getTransactionsCategoriesTxnRulesQueryKey() {
  return ['transactions', '/transactions/categories/txnRules'] as const
}

export function getTransactionsCategoriesTxnRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactions.categories.txnRules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactions.categories.txnRules.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.transactions.categories.txnRules.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.transactions.categories.txnRules.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionsCategoriesTxnRulesQueryKey>
  >({
    queryKey: getTransactionsCategoriesTxnRulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.transactions.categories.txnRules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTransactionsCategoriesTxnRules<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactions.categories.txnRules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactions.categories.txnRules.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.transactions.categories.txnRules.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsCategoriesTxnRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.categories.txnRules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTransactionsCategoriesTxnRulesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTransactionsCategoriesTxnRules<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactions.categories.txnRules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactions.categories.txnRules.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.transactions.categories.txnRules.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsCategoriesTxnRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.categories.txnRules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTransactionsCategoriesTxnRulesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteTransactionsCategoriesCategoryIdMutationKey() {
  return ['transactions', '/transactions/categories/{categoryId}', 'DELETE'] as const
}

export function getDeleteTransactionsCategoriesCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions.categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transactions.categories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions.categories>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.transactions.categories>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.transactions.categories>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTransactionsCategoriesCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions.categories(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTransactionsCategoriesCategoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions.categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transactions.categories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transactions.categories>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.transactions.categories>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.transactions.categories>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTransactionsCategoriesCategoryIdMutationOptions<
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

export function getTransactionsCountQueryKey(
  options?: Parameters<typeof client.transactions.count.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactions', '/transactions/count', keyArgs] as const
}

export function getTransactionsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactions.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.count.get>>['error'], null>,
>(options?: Parameters<typeof client.transactions.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.transactions.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionsCountQueryKey>
  >({
    queryKey: getTransactionsCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.transactions.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTransactionsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactions.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.transactions.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTransactionsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTransactionsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactions.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transactions.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.transactions.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactions.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTransactionsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTransactionsTransactionIdMutationKey() {
  return ['transactions', '/transactions/{transactionId}', 'PUT'] as const
}

export function getPutTransactionsTransactionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transactions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transactions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.transactions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.transactions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTransactionsTransactionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTransactionsTransactionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transactions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transactions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transactions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.transactions>['put']>[0]
          options?: Parameters<ReturnType<typeof client.transactions>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTransactionsTransactionIdMutationOptions<TError, TOnMutateResult>(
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

export function getUserQueryKey() {
  return ['user', '/user'] as const
}

export function getUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(options?: Parameters<typeof client.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserQueryKey>
  >({
    queryKey: getUserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutUserMutationKey() {
  return ['user', '/user', 'PUT'] as const
}

export function getPutUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.put>[0]
      options?: Parameters<typeof client.user.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.user.put>[0]
          options?: Parameters<typeof client.user.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserAccessTokensQueryKey(
  options: Parameters<typeof client.user.accessTokens.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/accessTokens', keyArgs] as const
}

export function getUserAccessTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.accessTokens.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.accessTokens.get>>['error'], null>,
>(options: Parameters<typeof client.user.accessTokens.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.accessTokens.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserAccessTokensQueryKey>
  >({
    queryKey: getUserAccessTokensQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.accessTokens.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserAccessTokens<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.accessTokens.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.accessTokens.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.accessTokens.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccessTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.user.accessTokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUserAccessTokensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserAccessTokens<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.accessTokens.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.accessTokens.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.accessTokens.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserAccessTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.user.accessTokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUserAccessTokensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUserLogoutMutationKey() {
  return ['user', '/user/logout', 'POST'] as const
}

export function getPostUserLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.user.logout.post>[0]
      options?: Parameters<typeof client.user.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.user.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user.logout.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.user.logout.post>[0]
          options?: Parameters<typeof client.user.logout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserLogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserRegisterMutationKey() {
  return ['user', '/user/register', 'POST'] as const
}

export function getPostUserRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.register.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.register.post>[0]
      options?: Parameters<typeof client.user.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.user.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user.register.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.user.register.post>[0]
          options?: Parameters<typeof client.user.register.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserRegisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserSamlLoginMutationKey() {
  return ['user', '/user/samlLogin', 'POST'] as const
}

export function getPostUserSamlLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.samlLogin.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.samlLogin.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.user.samlLogin.post>[0]
      options: Parameters<typeof client.user.samlLogin.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserSamlLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.samlLogin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserSamlLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.user.samlLogin.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user.samlLogin.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.user.samlLogin.post>[0]
          options: Parameters<typeof client.user.samlLogin.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserSamlLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUserUnregisterMutationKey() {
  return ['user', '/user/unregister', 'DELETE'] as const
}

export function getDeleteUserUnregisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.unregister.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.unregister.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.user.unregister.delete>[0]
      options?: Parameters<typeof client.user.unregister.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserUnregisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.unregister.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserUnregister<
  TError = Exclude<Awaited<ReturnType<typeof client.user.unregister.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user.unregister.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.user.unregister.delete>[0]
          options?: Parameters<typeof client.user.unregister.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUserUnregisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVerificationQueryKey(options?: Parameters<typeof client.verification.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['verification', '/verification', keyArgs] as const
}

export function getVerificationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.verification.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.verification.get>>['error'], null>,
>(options?: Parameters<typeof client.verification.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.verification.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVerificationQueryKey>
  >({
    queryKey: getVerificationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.verification.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVerification<
  TData = Extract<Awaited<ReturnType<typeof client.verification.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.verification.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.verification.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVerificationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.verification.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVerificationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVerification<
  TData = Extract<Awaited<ReturnType<typeof client.verification.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.verification.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.verification.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVerificationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.verification.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVerificationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutVerificationMutationKey() {
  return ['verification', '/verification', 'PUT'] as const
}

export function getPutVerificationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.verification.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.verification.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.verification.put>[0]
      options?: Parameters<typeof client.verification.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVerificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verification.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVerification<
  TError = Exclude<Awaited<ReturnType<typeof client.verification.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.verification.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.verification.put>[0]
          options?: Parameters<typeof client.verification.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVerificationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVerificationMutationKey() {
  return ['verification', '/verification', 'POST'] as const
}

export function getPostVerificationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.verification.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.verification.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.verification.post>[0]
      options?: Parameters<typeof client.verification.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVerificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVerification<
  TError = Exclude<Awaited<ReturnType<typeof client.verification.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.verification.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.verification.post>[0]
          options?: Parameters<typeof client.verification.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVerificationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVerifyAccountProviderAccountIdMutationKey() {
  return ['verifyAccount', '/verifyAccount/{providerAccountId}', 'POST'] as const
}

export function getPostVerifyAccountProviderAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verifyAccount>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.verifyAccount>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.verifyAccount>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.verifyAccount>['post']>[0]
      options?: Parameters<ReturnType<typeof client.verifyAccount>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVerifyAccountProviderAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verifyAccount(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVerifyAccountProviderAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.verifyAccount>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.verifyAccount>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.verifyAccount>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.verifyAccount>['post']>[0]
          options?: Parameters<ReturnType<typeof client.verifyAccount>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVerifyAccountProviderAccountIdMutationOptions<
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
