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

export function getV3Key() {
  return ['v3'] as const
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

export function getV1AccountsIcanTransactionsQueryKey(
  params: Parameters<typeof client.v1.accounts>[0],
  options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/{ican}/transactions', params, keyArgs] as const
}

export function getV1AccountsIcanTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountsIcanTransactionsQueryKey>
  >({
    queryKey: getV1AccountsIcanTransactionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .accounts(params)
        .transactions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AccountsIcanTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsIcanTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1AccountsIcanTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AccountsIcanTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsIcanTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1AccountsIcanTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AccountsIcanTransactionsFilterQueryKey(
  params: Parameters<typeof client.v1.accounts>[0],
  options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['filter']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/{ican}/transactions/filter', params, keyArgs] as const
}

export function getV1AccountsIcanTransactionsFilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['filter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['filter']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['filter']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['filter']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountsIcanTransactionsFilterQueryKey>
  >({
    queryKey: getV1AccountsIcanTransactionsFilterQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .accounts(params)
        .transactions.filter.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AccountsIcanTransactionsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['filter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['filter']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['filter']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsIcanTransactionsFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['filter']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1AccountsIcanTransactionsFilterQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AccountsIcanTransactionsFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['filter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['filter']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.accounts>['transactions']['filter']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsIcanTransactionsFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.accounts>['transactions']['filter']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1AccountsIcanTransactionsFilterQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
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

export function getPostV1CardsCardIdBlockMutationKey() {
  return ['v1', '/v1/cards/{cardId}/block', 'POST'] as const
}

export function getPostV1CardsCardIdBlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.cards>['block']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.cards>['block']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.cards>['block']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CardsCardIdBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cards(params).block.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CardsCardIdBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.cards>['block']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.cards>['block']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.cards>['block']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CardsCardIdBlockMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1CardsCardIdTransactionsQueryKey(
  params: Parameters<typeof client.v1.cards>[0],
  options?: Parameters<ReturnType<typeof client.v1.cards>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/cards/{cardId}/transactions', params, keyArgs] as const
}

export function getV1CardsCardIdTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: Parameters<ReturnType<typeof client.v1.cards>['transactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.cards>['transactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CardsCardIdTransactionsQueryKey>
  >({
    queryKey: getV1CardsCardIdTransactionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .cards(params)
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CardsCardIdTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.cards>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CardsCardIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.cards>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CardsCardIdTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CardsCardIdTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.cards>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CardsCardIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.cards>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CardsCardIdTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1CardsCardIdUnblockMutationKey() {
  return ['v1', '/v1/cards/{cardId}/unblock', 'POST'] as const
}

export function getPostV1CardsCardIdUnblockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['unblock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.cards>['unblock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.cards>['unblock']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.cards>['unblock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CardsCardIdUnblockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cards(params).unblock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CardsCardIdUnblock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cards>['unblock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.cards>['unblock']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.cards>['unblock']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.cards>['unblock']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CardsCardIdUnblockMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1MandatesMandateUuidMutationKey() {
  return ['v1', '/v1/mandates/{mandateUuid}', 'POST'] as const
}

export function getPostV1MandatesMandateUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.mandates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.mandates>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.mandates>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MandatesMandateUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.mandates(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MandatesMandateUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.mandates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.mandates>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.mandates>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.mandates>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1MandatesMandateUuidMutationOptions<TError, TOnMutateResult>(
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

export function getV1PayeesQueryKey() {
  return ['v1', '/v1/payees'] as const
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
    queryKey: getV1PayeesQueryKey(),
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

export function getV1PaymentsPaymentUuidQueryKey(params: Parameters<typeof client.v1.payments>[0]) {
  return ['v1', '/v1/payments/{paymentUuid}', params] as const
}

export function getV1PaymentsPaymentUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payments>[0],
  options?: Parameters<ReturnType<typeof client.v1.payments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentsPaymentUuidQueryKey>
  >({
    queryKey: getV1PaymentsPaymentUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .payments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PaymentsPaymentUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentsPaymentUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PaymentsPaymentUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PaymentsPaymentUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentsPaymentUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PaymentsPaymentUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1UserUserIdQueryKey(params: Parameters<typeof client.v1.user>[0]) {
  return ['v1', '/v1/user/{userId}', params] as const
}

export function getV1UserUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.user>[0],
  options?: Parameters<ReturnType<typeof client.v1.user>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1.user>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1UserUserIdQueryKey>
  >({
    queryKey: getV1UserUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .user(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1UserUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.user>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.user>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UserUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1UserUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1UserUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.user>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.user>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UserUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1UserUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
