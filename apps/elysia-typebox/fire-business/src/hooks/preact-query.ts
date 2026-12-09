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

export function getV1Key() {
  return ['v1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getV3Key() {
  return ['v3'] as const
}

export function getPostV1AppsAccesstokensMutationKey() {
  return ['v1', '/v1/apps/accesstokens', 'POST'] as const
}

export function getPostV1AppsAccesstokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.accesstokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.apps.accesstokens.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.apps.accesstokens.post>[0]
      options?: Parameters<typeof client.v1.apps.accesstokens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppsAccesstokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps.accesstokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppsAccesstokens<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.accesstokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.apps.accesstokens.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.apps.accesstokens.post>[0]
          options?: Parameters<typeof client.v1.apps.accesstokens.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AppsAccesstokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AccountsQueryKey() {
  return ['v1', '/v1/accounts'] as const
}

export function getV1AccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountsQueryKey>
  >({
    queryKey: getV1AccountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Accounts<
  TData = Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Accounts<
  TData = Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1AccountsMutationKey() {
  return ['v1', '/v1/accounts', 'POST'] as const
}

export function getPostV1AccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.accounts.post>[0]
      options?: Parameters<typeof client.v1.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.accounts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.accounts.post>[0]
          options?: Parameters<typeof client.v1.accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2AccountsQueryKey() {
  return ['v2', '/v2/accounts'] as const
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
    queryKey: getV2AccountsQueryKey(),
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

export function getV2AccountsIcanQueryKey(params: Parameters<typeof client.v2.accounts>[0]) {
  return ['v2', '/v2/accounts/{ican}', params] as const
}

export function getV2AccountsIcanQueryOptions<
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
    ReturnType<typeof getV2AccountsIcanQueryKey>
  >({
    queryKey: getV2AccountsIcanQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2AccountsIcan<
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
        ReturnType<typeof getV2AccountsIcanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2AccountsIcanQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2AccountsIcan<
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
        ReturnType<typeof getV2AccountsIcanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2AccountsIcanQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV2AccountsIcanMutationKey() {
  return ['v2', '/v2/accounts/{ican}', 'PUT'] as const
}

export function getPutV2AccountsIcanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.accounts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.accounts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2AccountsIcanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.accounts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2AccountsIcan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.accounts>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.accounts>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2AccountsIcanMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2AccountsIcanInternationaldetailsMutationKey() {
  return ['v2', '/v2/accounts/{ican}/internationaldetails', 'PUT'] as const
}

export function getPutV2AccountsIcanInternationaldetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.accounts>['internationaldetails']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['internationaldetails']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.accounts>['internationaldetails']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.accounts>['internationaldetails']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2AccountsIcanInternationaldetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .accounts(params)
        .internationaldetails.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2AccountsIcanInternationaldetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.accounts>['internationaldetails']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.accounts>['internationaldetails']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.accounts>['internationaldetails']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.accounts>['internationaldetails']['put']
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
  const mutationDefaults = getPutV2AccountsIcanInternationaldetailsMutationOptions<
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

export function getV2ActivitiesQueryKey() {
  return ['v2', '/v2/activities'] as const
}

export function getV2ActivitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.activities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.activities.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.activities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.activities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActivitiesQueryKey>
  >({
    queryKey: getV2ActivitiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Activities<
  TData = Extract<Awaited<ReturnType<typeof client.v2.activities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.activities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.activities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ActivitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Activities<
  TData = Extract<Awaited<ReturnType<typeof client.v2.activities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.activities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.activities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ActivitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AccountsIcanQueryKey(params: Parameters<typeof client.v1.accounts>[0]) {
  return ['v1', '/v1/accounts/{ican}', params] as const
}

export function getV1AccountsIcanQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountsIcanQueryKey>
  >({
    queryKey: getV1AccountsIcanQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AccountsIcan<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsIcanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AccountsIcanQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AccountsIcan<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsIcanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AccountsIcanQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3AccountsIcanTransactionsQueryKey(
  params: Parameters<typeof client.v3.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v3.accounts>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/accounts/{ican}/transactions', params, keyArgs] as const
}

export function getV3AccountsIcanTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v3.accounts>['transactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.accounts>['transactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3AccountsIcanTransactionsQueryKey>
  >({
    queryKey: getV3AccountsIcanTransactionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .accounts(params)
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3AccountsIcanTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.accounts>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3AccountsIcanTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.accounts>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3AccountsIcanTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3AccountsIcanTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.accounts>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3AccountsIcanTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.accounts>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3AccountsIcanTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1CardsQueryKey() {
  return ['v1', '/v1/cards'] as const
}

export function getV1CardsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cards.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.cards.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.cards.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1CardsQueryKey>
  >({
    queryKey: getV1CardsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.cards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Cards<
  TData = Extract<Awaited<ReturnType<typeof client.v1.cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.cards.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.cards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1CardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Cards<
  TData = Extract<Awaited<ReturnType<typeof client.v1.cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.cards.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.cards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1CardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1CardsMutationKey() {
  return ['v1', '/v1/cards', 'POST'] as const
}

export function getPostV1CardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.cards.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.cards.post>[0]
      options?: Parameters<typeof client.v1.cards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Cards<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.cards.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.cards.post>[0]
          options?: Parameters<typeof client.v1.cards.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MeCardsCardIdTransactionsQueryKey(
  params: Parameters<typeof client.v1.me.cards>[0],
  options?: Parameters<ReturnType<typeof client.v1.me.cards>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/me/cards/{cardId}/transactions', params, keyArgs] as const
}

export function getV1MeCardsCardIdTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.me.cards>[0],
  options?: Parameters<ReturnType<typeof client.v1.me.cards>['transactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['transactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1MeCardsCardIdTransactionsQueryKey>
  >({
    queryKey: getV1MeCardsCardIdTransactionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.me
        .cards(params)
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1MeCardsCardIdTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.me.cards>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MeCardsCardIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.me.cards>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1MeCardsCardIdTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1MeCardsCardIdTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.me.cards>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MeCardsCardIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.me.cards>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1MeCardsCardIdTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1MeCardsCardIdBlockMutationKey() {
  return ['v1', '/v1/me/cards/{cardId}/block', 'POST'] as const
}

export function getPostV1MeCardsCardIdBlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.me.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['block']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.me.cards>['block']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.me.cards>['block']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MeCardsCardIdBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.me.cards(params).block.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MeCardsCardIdBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.me.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['block']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.me.cards>['block']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.me.cards>['block']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1MeCardsCardIdBlockMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1MeCardsCardIdUnblockMutationKey() {
  return ['v1', '/v1/me/cards/{cardId}/unblock', 'POST'] as const
}

export function getPostV1MeCardsCardIdUnblockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['unblock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.me.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['unblock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.me.cards>['unblock']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.me.cards>['unblock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MeCardsCardIdUnblockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.me.cards(params).unblock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MeCardsCardIdUnblock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['unblock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.me.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.me.cards>['unblock']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.me.cards>['unblock']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.me.cards>['unblock']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1MeCardsCardIdUnblockMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1PaymentrequestsMutationKey() {
  return ['v1', '/v1/paymentrequests', 'POST'] as const
}

export function getPostV1PaymentrequestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.paymentrequests.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.paymentrequests.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.paymentrequests.post>[0]
      options?: Parameters<typeof client.v1.paymentrequests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentrequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.paymentrequests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Paymentrequests<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.paymentrequests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.paymentrequests.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.paymentrequests.post>[0]
          options?: Parameters<typeof client.v1.paymentrequests.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PaymentrequestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PaymentrequestsPaymentRequestCodeQueryKey(
  params: Parameters<typeof client.v1.paymentrequests>[0],
) {
  return ['v1', '/v1/paymentrequests/{paymentRequestCode}', params] as const
}

export function getV1PaymentrequestsPaymentRequestCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.paymentrequests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.paymentrequests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.paymentrequests>[0],
  options?: Parameters<ReturnType<typeof client.v1.paymentrequests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.paymentrequests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentrequestsPaymentRequestCodeQueryKey>
  >({
    queryKey: getV1PaymentrequestsPaymentRequestCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .paymentrequests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PaymentrequestsPaymentRequestCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.paymentrequests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.paymentrequests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.paymentrequests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.paymentrequests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentrequestsPaymentRequestCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.paymentrequests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PaymentrequestsPaymentRequestCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PaymentrequestsPaymentRequestCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.paymentrequests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.paymentrequests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.paymentrequests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.paymentrequests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentrequestsPaymentRequestCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.paymentrequests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PaymentrequestsPaymentRequestCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2PaymentrequestsPaymentRequestCodePaymentsQueryKey(
  params: Parameters<typeof client.v2.paymentrequests>[0],
) {
  return ['v2', '/v2/paymentrequests/{paymentRequestCode}/payments', params] as const
}

export function getV2PaymentrequestsPaymentRequestCodePaymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.paymentrequests>[0],
  options?: Parameters<ReturnType<typeof client.v2.paymentrequests>['payments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['payments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentrequestsPaymentRequestCodePaymentsQueryKey>
  >({
    queryKey: getV2PaymentrequestsPaymentRequestCodePaymentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .paymentrequests(params)
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2PaymentrequestsPaymentRequestCodePayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.paymentrequests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['payments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentrequestsPaymentRequestCodePaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.paymentrequests>['payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PaymentrequestsPaymentRequestCodePaymentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentrequestsPaymentRequestCodePayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.paymentrequests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['payments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentrequestsPaymentRequestCodePaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.paymentrequests>['payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentrequestsPaymentRequestCodePaymentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2PaymentrequestsPaymentRequestCodeReportsQueryKey(
  params: Parameters<typeof client.v2.paymentrequests>[0],
) {
  return ['v2', '/v2/paymentrequests/{paymentRequestCode}/reports', params] as const
}

export function getV2PaymentrequestsPaymentRequestCodeReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.paymentrequests>[0],
  options?: Parameters<ReturnType<typeof client.v2.paymentrequests>['reports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['reports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentrequestsPaymentRequestCodeReportsQueryKey>
  >({
    queryKey: getV2PaymentrequestsPaymentRequestCodeReportsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .paymentrequests(params)
        .reports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2PaymentrequestsPaymentRequestCodeReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.paymentrequests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentrequestsPaymentRequestCodeReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.paymentrequests>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PaymentrequestsPaymentRequestCodeReportsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentrequestsPaymentRequestCodeReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.paymentrequests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentrequestsPaymentRequestCodeReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.paymentrequests>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentrequestsPaymentRequestCodeReportsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2PaymentrequestsSentQueryKey() {
  return ['v2', '/v2/paymentrequests/sent'] as const
}

export function getV2PaymentrequestsSentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.paymentrequests.sent.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.paymentrequests.sent.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.paymentrequests.sent.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.paymentrequests.sent.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentrequestsSentQueryKey>
  >({
    queryKey: getV2PaymentrequestsSentQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.paymentrequests.sent.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2PaymentrequestsSent<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.paymentrequests.sent.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.paymentrequests.sent.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.paymentrequests.sent.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentrequestsSentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.paymentrequests.sent.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2PaymentrequestsSentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2PaymentrequestsSent<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.paymentrequests.sent.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.paymentrequests.sent.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.paymentrequests.sent.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentrequestsSentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.paymentrequests.sent.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2PaymentrequestsSentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2PaymentrequestsPaymentRequestCodePublicQueryKey(
  params: Parameters<typeof client.v2.paymentrequests>[0],
) {
  return ['v2', '/v2/paymentrequests/{paymentRequestCode}/public', params] as const
}

export function getV2PaymentrequestsPaymentRequestCodePublicQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['public']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['public']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.paymentrequests>[0],
  options?: Parameters<ReturnType<typeof client.v2.paymentrequests>['public']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['public']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentrequestsPaymentRequestCodePublicQueryKey>
  >({
    queryKey: getV2PaymentrequestsPaymentRequestCodePublicQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .paymentrequests(params)
        .public.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2PaymentrequestsPaymentRequestCodePublic<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['public']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['public']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.paymentrequests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['public']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentrequestsPaymentRequestCodePublicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.paymentrequests>['public']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PaymentrequestsPaymentRequestCodePublicQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentrequestsPaymentRequestCodePublic<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['public']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['public']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.paymentrequests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['public']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentrequestsPaymentRequestCodePublicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.paymentrequests>['public']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentrequestsPaymentRequestCodePublicQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2FxRateQueryKey(options: Parameters<typeof client.v2.fx.rate.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/fx/rate', keyArgs] as const
}

export function getV2FxRateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.fx.rate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.fx.rate.get>>['error'], null>,
>(options: Parameters<typeof client.v2.fx.rate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.fx.rate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2FxRateQueryKey>
  >({
    queryKey: getV2FxRateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.fx.rate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2FxRate<
  TData = Extract<Awaited<ReturnType<typeof client.v2.fx.rate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.fx.rate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.fx.rate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2FxRateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.fx.rate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2FxRateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2FxRate<
  TData = Extract<Awaited<ReturnType<typeof client.v2.fx.rate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.fx.rate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.fx.rate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2FxRateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.fx.rate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2FxRateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2LimitsQueryKey() {
  return ['v2', '/v2/limits'] as const
}

export function getV2LimitsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.limits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.limits.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.limits.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.limits.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2LimitsQueryKey>
  >({
    queryKey: getV2LimitsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.limits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Limits<
  TData = Extract<Awaited<ReturnType<typeof client.v2.limits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.limits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.limits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2LimitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.limits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2LimitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Limits<
  TData = Extract<Awaited<ReturnType<typeof client.v2.limits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.limits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.limits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2LimitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.limits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2LimitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2WebhooksWebhookIdEventsEventTestQueryKey(
  params: Parameters<typeof client.v2.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.v2.webhooks>['events']>[0],
) {
  return ['v2', '/v2/webhooks/{webhookId}/events/{event}/test', params, params2] as const
}

export function getV2WebhooksWebhookIdEventsEventTestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.webhooks>['events']>['test']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.webhooks>['events']>['test']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.v2.webhooks>['events']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.webhooks>['events']>['test']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.webhooks>['events']>['test']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2WebhooksWebhookIdEventsEventTestQueryKey>
  >({
    queryKey: getV2WebhooksWebhookIdEventsEventTestQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .webhooks(params)
        .events(params2)
        .test.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2WebhooksWebhookIdEventsEventTest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.webhooks>['events']>['test']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.webhooks>['events']>['test']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.v2.webhooks>['events']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.webhooks>['events']>['test']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksWebhookIdEventsEventTestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.webhooks>['events']>['test']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2WebhooksWebhookIdEventsEventTestQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2WebhooksWebhookIdEventsEventTest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.webhooks>['events']>['test']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.webhooks>['events']>['test']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.v2.webhooks>['events']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.webhooks>['events']>['test']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksWebhookIdEventsEventTestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.webhooks>['events']>['test']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2WebhooksWebhookIdEventsEventTestQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2WebhooksQueryKey() {
  return ['v2', '/v2/webhooks'] as const
}

export function getV2WebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2WebhooksQueryKey>
  >({
    queryKey: getV2WebhooksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2WebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2WebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2BatchesBatchUuidNewpayeesQueryKey(
  params: Parameters<typeof client.v2.batches>[0],
) {
  return ['v2', '/v2/batches/{batchUuid}/newpayees', params] as const
}

export function getV2BatchesBatchUuidNewpayeesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.batches>['newpayees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.batches>['newpayees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.batches>[0],
  options?: Parameters<ReturnType<typeof client.v2.batches>['newpayees']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.batches>['newpayees']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BatchesBatchUuidNewpayeesQueryKey>
  >({
    queryKey: getV2BatchesBatchUuidNewpayeesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .batches(params)
        .newpayees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2BatchesBatchUuidNewpayees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.batches>['newpayees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.batches>['newpayees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.batches>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.batches>['newpayees']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BatchesBatchUuidNewpayeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.batches>['newpayees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2BatchesBatchUuidNewpayeesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BatchesBatchUuidNewpayees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.batches>['newpayees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.batches>['newpayees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.batches>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.batches>['newpayees']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BatchesBatchUuidNewpayeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.batches>['newpayees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2BatchesBatchUuidNewpayeesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2PaymentsPaymentUuidQueryKey(params: Parameters<typeof client.v2.payments>[0]) {
  return ['v2', '/v2/payments/{paymentUuid}', params] as const
}

export function getV2PaymentsPaymentUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: Parameters<ReturnType<typeof client.v2.payments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentsPaymentUuidQueryKey>
  >({
    queryKey: getV2PaymentsPaymentUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .payments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2PaymentsPaymentUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PaymentsPaymentUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentsPaymentUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentsPaymentUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AspspsQueryKey(options?: Parameters<typeof client.v1.aspsps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/aspsps', keyArgs] as const
}

export function getV1AspspsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.aspsps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.aspsps.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.aspsps.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.aspsps.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AspspsQueryKey>
  >({
    queryKey: getV1AspspsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.aspsps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Aspsps<
  TData = Extract<Awaited<ReturnType<typeof client.v1.aspsps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.aspsps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.aspsps.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AspspsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.aspsps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AspspsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Aspsps<
  TData = Extract<Awaited<ReturnType<typeof client.v1.aspsps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.aspsps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.aspsps.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AspspsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.aspsps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AspspsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1UsersQueryKey() {
  return ['v1', '/v1/users'] as const
}

export function getV1UsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1UsersQueryKey>
  >({
    queryKey: getV1UsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Users<
  TData = Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Users<
  TData = Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1UsersUserIdQueryKey(params: Parameters<typeof client.v1.users>[0]) {
  return ['v1', '/v1/users/{userId}', params] as const
}

export function getV1UsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UsersUserIdQueryKey>
  >({
    queryKey: getV1UsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1UsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1UsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1UsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1UsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AppsQueryKey() {
  return ['v1', '/v1/apps'] as const
}

export function getV1AppsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.apps.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppsQueryKey>
  >({
    queryKey: getV1AppsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.apps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Apps<
  TData = Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.apps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Apps<
  TData = Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.apps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1AppsMutationKey() {
  return ['v1', '/v1/apps', 'POST'] as const
}

export function getPostV1AppsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.apps.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.apps.post>[0]
      options?: Parameters<typeof client.v1.apps.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Apps<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.apps.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.apps.post>[0]
          options?: Parameters<typeof client.v1.apps.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AppsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppsApplicationIdPermissionsQueryKey(
  params: Parameters<typeof client.v1.apps>[0],
) {
  return ['v1', '/v1/apps/{applicationId}/permissions', params] as const
}

export function getV1AppsApplicationIdPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppsApplicationIdPermissionsQueryKey>
  >({
    queryKey: getV1AppsApplicationIdPermissionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apps(params)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppsApplicationIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsApplicationIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppsApplicationIdPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppsApplicationIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsApplicationIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppsApplicationIdPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppsPermissionsQueryKey() {
  return ['v1', '/v1/apps/permissions'] as const
}

export function getV1AppsPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.apps.permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.permissions.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.apps.permissions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.apps.permissions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppsPermissionsQueryKey>
  >({
    queryKey: getV1AppsPermissionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.apps.permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppsPermissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.apps.permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.permissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.apps.permissions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.apps.permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppsPermissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AppsPermissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.apps.permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.permissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.apps.permissions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.apps.permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppsPermissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1PayeesQueryKey(options?: Parameters<typeof client.v1.payees.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/payees', keyArgs] as const
}

export function getV1PayeesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.payees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payees.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.payees.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.payees.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PayeesQueryKey>
  >({
    queryKey: getV1PayeesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.payees.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Payees<
  TData = Extract<Awaited<ReturnType<typeof client.v1.payees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payees.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.payees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PayeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.payees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PayeesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Payees<
  TData = Extract<Awaited<ReturnType<typeof client.v1.payees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payees.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.payees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PayeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.payees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PayeesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1PayeesPayeeIdQueryKey(params: Parameters<typeof client.v1.payees>[0]) {
  return ['v1', '/v1/payees/{payeeId}', params] as const
}

export function getV1PayeesPayeeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.payees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.payees>[0],
  options?: Parameters<ReturnType<typeof client.v1.payees>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payees>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PayeesPayeeIdQueryKey>
  >({
    queryKey: getV1PayeesPayeeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .payees(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PayeesPayeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.payees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.payees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PayeesPayeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.payees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PayeesPayeeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PayeesPayeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.payees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.payees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PayeesPayeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.payees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PayeesPayeeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1PayeesPayeeIdTransactionsQueryKey(
  params: Parameters<typeof client.v1.payees>[0],
) {
  return ['v1', '/v1/payees/{payeeId}/transactions', params] as const
}

export function getV1PayeesPayeeIdTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payees>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payees>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payees>[0],
  options?: Parameters<ReturnType<typeof client.v1.payees>['transactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payees>['transactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PayeesPayeeIdTransactionsQueryKey>
  >({
    queryKey: getV1PayeesPayeeIdTransactionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .payees(params)
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PayeesPayeeIdTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payees>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payees>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payees>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PayeesPayeeIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.payees>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PayeesPayeeIdTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PayeesPayeeIdTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payees>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payees>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payees>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PayeesPayeeIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.payees>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PayeesPayeeIdTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1DirectdebitsQueryKey(
  options: Parameters<typeof client.v1.directdebits.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/directdebits', keyArgs] as const
}

export function getV1DirectdebitsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.directdebits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.directdebits.get>>['error'], null>,
>(options: Parameters<typeof client.v1.directdebits.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.directdebits.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1DirectdebitsQueryKey>
  >({
    queryKey: getV1DirectdebitsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.directdebits.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Directdebits<
  TData = Extract<Awaited<ReturnType<typeof client.v1.directdebits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.directdebits.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.directdebits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DirectdebitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.directdebits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1DirectdebitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Directdebits<
  TData = Extract<Awaited<ReturnType<typeof client.v1.directdebits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.directdebits.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.directdebits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DirectdebitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.directdebits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1DirectdebitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1DirectdebitsDirectDebitUuidQueryKey(
  params: Parameters<typeof client.v1.directdebits>[0],
) {
  return ['v1', '/v1/directdebits/{directDebitUuid}', params] as const
}

export function getV1DirectdebitsDirectDebitUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.directdebits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.directdebits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.directdebits>[0],
  options?: Parameters<ReturnType<typeof client.v1.directdebits>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.directdebits>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DirectdebitsDirectDebitUuidQueryKey>
  >({
    queryKey: getV1DirectdebitsDirectDebitUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .directdebits(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DirectdebitsDirectDebitUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.directdebits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.directdebits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.directdebits>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.directdebits>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DirectdebitsDirectDebitUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.directdebits>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DirectdebitsDirectDebitUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DirectdebitsDirectDebitUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.directdebits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.directdebits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.directdebits>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.directdebits>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DirectdebitsDirectDebitUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.directdebits>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DirectdebitsDirectDebitUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1DirectdebitsDirectDebitUuidRejectMutationKey() {
  return ['v1', '/v1/directdebits/{directDebitUuid}/reject', 'POST'] as const
}

export function getPostV1DirectdebitsDirectDebitUuidRejectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.directdebits>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.directdebits>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.directdebits>['reject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.directdebits>['reject']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.directdebits>['reject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DirectdebitsDirectDebitUuidRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.directdebits(params).reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DirectdebitsDirectDebitUuidReject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.directdebits>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.directdebits>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.directdebits>['reject']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.directdebits>['reject']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.directdebits>['reject']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DirectdebitsDirectDebitUuidRejectMutationOptions<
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

export function getV1MandatesQueryKey() {
  return ['v1', '/v1/mandates'] as const
}

export function getV1MandatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.mandates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.mandates.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.mandates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.mandates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1MandatesQueryKey>
  >({
    queryKey: getV1MandatesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.mandates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Mandates<
  TData = Extract<Awaited<ReturnType<typeof client.v1.mandates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.mandates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.mandates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1MandatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.mandates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1MandatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Mandates<
  TData = Extract<Awaited<ReturnType<typeof client.v1.mandates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.mandates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.mandates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1MandatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.mandates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1MandatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1MandatesMandateUuidQueryKey(params: Parameters<typeof client.v1.mandates>[0]) {
  return ['v1', '/v1/mandates/{mandateUuid}', params] as const
}

export function getV1MandatesMandateUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.mandates>[0],
  options?: Parameters<ReturnType<typeof client.v1.mandates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1MandatesMandateUuidQueryKey>
  >({
    queryKey: getV1MandatesMandateUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .mandates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1MandatesMandateUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.mandates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MandatesMandateUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.mandates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1MandatesMandateUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1MandatesMandateUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.mandates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MandatesMandateUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.mandates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1MandatesMandateUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1MandatesMandateUuidMutationKey() {
  return ['v1', '/v1/mandates/{mandateUuid}', 'PUT'] as const
}

export function getPutV1MandatesMandateUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.mandates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.mandates>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.mandates>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1MandatesMandateUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.mandates(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1MandatesMandateUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.mandates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.mandates>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.mandates>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1MandatesMandateUuidMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1MandatesMandateUuidCancelMutationKey() {
  return ['v1', '/v1/mandates/{mandateUuid}/cancel', 'POST'] as const
}

export function getPostV1MandatesMandateUuidCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.mandates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.mandates>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.mandates>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MandatesMandateUuidCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.mandates(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MandatesMandateUuidCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.mandates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.mandates>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.mandates>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1MandatesMandateUuidCancelMutationOptions<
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

export function getPostV1MandatesMandateUuidActivateMutationKey() {
  return ['v1', '/v1/mandates/{mandateUuid}/activate', 'POST'] as const
}

export function getPostV1MandatesMandateUuidActivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.mandates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['activate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.mandates>['activate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.mandates>['activate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MandatesMandateUuidActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.mandates(params).activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MandatesMandateUuidActivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.mandates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['activate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.mandates>['activate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.mandates>['activate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1MandatesMandateUuidActivateMutationOptions<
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

export function getV1BatchesQueryKey(options?: Parameters<typeof client.v1.batches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/batches', keyArgs] as const
}

export function getV1BatchesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.batches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batches.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.batches.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.batches.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1BatchesQueryKey>
  >({
    queryKey: getV1BatchesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.batches.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Batches<
  TData = Extract<Awaited<ReturnType<typeof client.v1.batches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.batches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.batches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BatchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Batches<
  TData = Extract<Awaited<ReturnType<typeof client.v1.batches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.batches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.batches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BatchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1BatchesMutationKey() {
  return ['v1', '/v1/batches', 'POST'] as const
}

export function getPostV1BatchesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batches.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.batches.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.batches.post>[0]
      options?: Parameters<typeof client.v1.batches.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BatchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.batches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Batches<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batches.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.batches.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.batches.post>[0]
          options?: Parameters<typeof client.v1.batches.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BatchesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BatchesBatchUuidInternaltransfersQueryKey(
  params: Parameters<typeof client.v1.batches>[0],
  options?: Parameters<ReturnType<typeof client.v1.batches>['internaltransfers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/batches/{batchUuid}/internaltransfers', params, keyArgs] as const
}

export function getV1BatchesBatchUuidInternaltransfersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: Parameters<ReturnType<typeof client.v1.batches>['internaltransfers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BatchesBatchUuidInternaltransfersQueryKey>
  >({
    queryKey: getV1BatchesBatchUuidInternaltransfersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .batches(params)
        .internaltransfers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BatchesBatchUuidInternaltransfers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BatchesBatchUuidInternaltransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.batches>['internaltransfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BatchesBatchUuidInternaltransfersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BatchesBatchUuidInternaltransfers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BatchesBatchUuidInternaltransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.batches>['internaltransfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BatchesBatchUuidInternaltransfersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1BatchesBatchUuidInternaltransfersMutationKey() {
  return ['v1', '/v1/batches/{batchUuid}/internaltransfers', 'POST'] as const
}

export function getPostV1BatchesBatchUuidInternaltransfersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.batches>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.batches>['internaltransfers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.batches>['internaltransfers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BatchesBatchUuidInternaltransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.batches(params).internaltransfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BatchesBatchUuidInternaltransfers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.batches>['internaltransfers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.batches>['internaltransfers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BatchesBatchUuidInternaltransfersMutationOptions<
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

export function getV1BatchesBatchUuidBanktransfersQueryKey(
  params: Parameters<typeof client.v1.batches>[0],
  options?: Parameters<ReturnType<typeof client.v1.batches>['banktransfers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/batches/{batchUuid}/banktransfers', params, keyArgs] as const
}

export function getV1BatchesBatchUuidBanktransfersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: Parameters<ReturnType<typeof client.v1.batches>['banktransfers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BatchesBatchUuidBanktransfersQueryKey>
  >({
    queryKey: getV1BatchesBatchUuidBanktransfersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .batches(params)
        .banktransfers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BatchesBatchUuidBanktransfers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BatchesBatchUuidBanktransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.batches>['banktransfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BatchesBatchUuidBanktransfersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BatchesBatchUuidBanktransfers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BatchesBatchUuidBanktransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.batches>['banktransfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BatchesBatchUuidBanktransfersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1BatchesBatchUuidBanktransfersMutationKey() {
  return ['v1', '/v1/batches/{batchUuid}/banktransfers', 'POST'] as const
}

export function getPostV1BatchesBatchUuidBanktransfersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.batches>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.batches>['banktransfers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.batches>['banktransfers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BatchesBatchUuidBanktransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.batches(params).banktransfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BatchesBatchUuidBanktransfers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.batches>['banktransfers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.batches>['banktransfers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BatchesBatchUuidBanktransfersMutationOptions<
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

export function getV2BatchesBatchUuidInternationaltransfersQueryKey(
  params: Parameters<typeof client.v2.batches>[0],
  options?: Parameters<ReturnType<typeof client.v2.batches>['internationaltransfers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/batches/{batchUuid}/internationaltransfers', params, keyArgs] as const
}

export function getV2BatchesBatchUuidInternationaltransfersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.batches>[0],
  options?: Parameters<ReturnType<typeof client.v2.batches>['internationaltransfers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BatchesBatchUuidInternationaltransfersQueryKey>
  >({
    queryKey: getV2BatchesBatchUuidInternationaltransfersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .batches(params)
        .internationaltransfers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2BatchesBatchUuidInternationaltransfers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.batches>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BatchesBatchUuidInternationaltransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.batches>['internationaltransfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2BatchesBatchUuidInternationaltransfersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BatchesBatchUuidInternationaltransfers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.batches>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BatchesBatchUuidInternationaltransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.batches>['internationaltransfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2BatchesBatchUuidInternationaltransfersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2BatchesBatchUuidInternationaltransfersMutationKey() {
  return ['v2', '/v2/batches/{batchUuid}/internationaltransfers', 'POST'] as const
}

export function getPostV2BatchesBatchUuidInternationaltransfersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.batches>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.batches>['internationaltransfers']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v2.batches>['internationaltransfers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BatchesBatchUuidInternationaltransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .batches(params)
        .internationaltransfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2BatchesBatchUuidInternationaltransfers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.batches>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.batches>['internationaltransfers']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.batches>['internationaltransfers']['post']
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
  const mutationDefaults = getPostV2BatchesBatchUuidInternationaltransfersMutationOptions<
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

export function getDeleteV1BatchesBatchUuidInternaltransfersItemUuidMutationKey() {
  return ['v1', '/v1/batches/{batchUuid}/internaltransfers/{itemUuid}', 'DELETE'] as const
}

export function getDeleteV1BatchesBatchUuidInternaltransfersItemUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.batches>[0],
  params2: Parameters<ReturnType<typeof client.v1.batches>['internaltransfers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BatchesBatchUuidInternaltransfersItemUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .batches(params)
        .internaltransfers(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BatchesBatchUuidInternaltransfersItemUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.batches>[0],
  params2: Parameters<ReturnType<typeof client.v1.batches>['internaltransfers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.batches>['internaltransfers']>['delete']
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
  const mutationDefaults = getDeleteV1BatchesBatchUuidInternaltransfersItemUuidMutationOptions<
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

export function getDeleteV1BatchesBatchUuidBanktransfersItemUuidMutationKey() {
  return ['v1', '/v1/batches/{batchUuid}/banktransfers/{itemUuid}', 'DELETE'] as const
}

export function getDeleteV1BatchesBatchUuidBanktransfersItemUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.batches>[0],
  params2: Parameters<ReturnType<typeof client.v1.batches>['banktransfers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BatchesBatchUuidBanktransfersItemUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .batches(params)
        .banktransfers(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BatchesBatchUuidBanktransfersItemUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.batches>[0],
  params2: Parameters<ReturnType<typeof client.v1.batches>['banktransfers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.batches>['banktransfers']>['delete']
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
  const mutationDefaults = getDeleteV1BatchesBatchUuidBanktransfersItemUuidMutationOptions<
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

export function getDeleteV2BatchesBatchUuidInternationaltransfersItemUuidMutationKey() {
  return ['v2', '/v2/batches/{batchUuid}/internationaltransfers/{itemUuid}', 'DELETE'] as const
}

export function getDeleteV2BatchesBatchUuidInternationaltransfersItemUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.batches>[0],
  params2: Parameters<ReturnType<typeof client.v2.batches>['internationaltransfers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2BatchesBatchUuidInternationaltransfersItemUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .batches(params)
        .internationaltransfers(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2BatchesBatchUuidInternationaltransfersItemUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.batches>[0],
  params2: Parameters<ReturnType<typeof client.v2.batches>['internationaltransfers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.batches>['internationaltransfers']>['delete']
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
  const mutationDefaults = getDeleteV2BatchesBatchUuidInternationaltransfersItemUuidMutationOptions<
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

export function getV1BatchesBatchUuidQueryKey(params: Parameters<typeof client.v1.batches>[0]) {
  return ['v1', '/v1/batches/{batchUuid}', params] as const
}

export function getV1BatchesBatchUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: Parameters<ReturnType<typeof client.v1.batches>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BatchesBatchUuidQueryKey>
  >({
    queryKey: getV1BatchesBatchUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .batches(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BatchesBatchUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BatchesBatchUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.batches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BatchesBatchUuidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BatchesBatchUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BatchesBatchUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.batches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BatchesBatchUuidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1BatchesBatchUuidMutationKey() {
  return ['v1', '/v1/batches/{batchUuid}', 'PUT'] as const
}

export function getPutV1BatchesBatchUuidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.batches>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.batches>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batches>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.batches>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.batches>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1BatchesBatchUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.batches(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1BatchesBatchUuid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.batches>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.batches>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.batches>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1BatchesBatchUuidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1BatchesBatchUuidMutationKey() {
  return ['v1', '/v1/batches/{batchUuid}', 'DELETE'] as const
}

export function getDeleteV1BatchesBatchUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.batches>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batches>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.batches>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.batches>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BatchesBatchUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.batches(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BatchesBatchUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.batches>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.batches>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1BatchesBatchUuidMutationOptions<TError, TOnMutateResult>(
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

export function getV1BatchesBatchUuidApprovalsQueryKey(
  params: Parameters<typeof client.v1.batches>[0],
) {
  return ['v1', '/v1/batches/{batchUuid}/approvals', params] as const
}

export function getV1BatchesBatchUuidApprovalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['approvals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['approvals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: Parameters<ReturnType<typeof client.v1.batches>['approvals']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batches>['approvals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BatchesBatchUuidApprovalsQueryKey>
  >({
    queryKey: getV1BatchesBatchUuidApprovalsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .batches(params)
        .approvals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BatchesBatchUuidApprovals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['approvals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['approvals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches>['approvals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BatchesBatchUuidApprovalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.batches>['approvals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BatchesBatchUuidApprovalsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BatchesBatchUuidApprovals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['approvals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['approvals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batches>['approvals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BatchesBatchUuidApprovalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.batches>['approvals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BatchesBatchUuidApprovalsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UsersUserIdAddressQueryKey(params: Parameters<typeof client.v2.users>[0]) {
  return ['v2', '/v2/users/{userId}/address', params] as const
}

export function getV2UsersUserIdAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['address']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: Parameters<ReturnType<typeof client.v2.users>['address']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.users>['address']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UsersUserIdAddressQueryKey>
  >({
    queryKey: getV2UsersUserIdAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .users(params)
        .address.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UsersUserIdAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['address']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.users>['address']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UsersUserIdAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.users>['address']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UsersUserIdAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UsersUserIdAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['address']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.users>['address']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UsersUserIdAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.users>['address']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UsersUserIdAddressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ServicesQueryKey() {
  return ['v2', '/v2/services'] as const
}

export function getV2ServicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.services.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.services.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.services.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ServicesQueryKey>
  >({
    queryKey: getV2ServicesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Services<
  TData = Extract<Awaited<ReturnType<typeof client.v2.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.services.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ServicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Services<
  TData = Extract<Awaited<ReturnType<typeof client.v2.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.services.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ServicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV2PaymentrequestsPaymentRequestCodeStatusMutationKey() {
  return ['v2', '/v2/paymentrequests/{paymentRequestCode}/status', 'PUT'] as const
}

export function getPutV2PaymentrequestsPaymentRequestCodeStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.paymentrequests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.paymentrequests>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.paymentrequests>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2PaymentrequestsPaymentRequestCodeStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.paymentrequests(params).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2PaymentrequestsPaymentRequestCodeStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.paymentrequests>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.paymentrequests>['status']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.paymentrequests>['status']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.paymentrequests>['status']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2PaymentrequestsPaymentRequestCodeStatusMutationOptions<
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
