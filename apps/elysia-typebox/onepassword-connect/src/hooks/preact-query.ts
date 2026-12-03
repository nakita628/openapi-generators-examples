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

export function getActivityKey() {
  return ['activity'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getHeartbeatKey() {
  return ['heartbeat'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getVaultsKey() {
  return ['vaults'] as const
}

export function getActivityQueryKey(options?: Parameters<typeof client.activity.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['activity', '/activity', keyArgs] as const
}

export function getActivityQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.activity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activity.get>>['error'], null>,
>(options?: Parameters<typeof client.activity.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.activity.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActivityQueryKey>
  >({
    queryKey: getActivityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.activity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActivity<
  TData = Extract<Awaited<ReturnType<typeof client.activity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.activity.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getActivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.activity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getActivityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActivity<
  TData = Extract<Awaited<ReturnType<typeof client.activity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.activity.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getActivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.activity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getActivityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVaultsQueryKey(options?: Parameters<typeof client.vaults.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vaults', '/vaults', keyArgs] as const
}

export function getVaultsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.vaults.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vaults.get>>['error'], null>,
>(options?: Parameters<typeof client.vaults.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.vaults.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVaultsQueryKey>
  >({
    queryKey: getVaultsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vaults.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVaults<
  TData = Extract<Awaited<ReturnType<typeof client.vaults.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vaults.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vaults.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVaultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.vaults.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVaultsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVaults<
  TData = Extract<Awaited<ReturnType<typeof client.vaults.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vaults.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vaults.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVaultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.vaults.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVaultsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVaultsVaultUuidQueryKey(params: Parameters<typeof client.vaults>[0]) {
  return ['vaults', '/vaults/{vaultUuid}', params] as const
}

export function getVaultsVaultUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vaults>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vaults>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.vaults>[0],
  options?: Parameters<ReturnType<typeof client.vaults>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.vaults>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVaultsVaultUuidQueryKey>
  >({
    queryKey: getVaultsVaultUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vaults(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVaultsVaultUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vaults>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vaults>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.vaults>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vaults>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultsVaultUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vaults>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVaultsVaultUuidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVaultsVaultUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vaults>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vaults>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.vaults>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vaults>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultsVaultUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vaults>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVaultsVaultUuidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVaultsVaultUuidItemsQueryKey(
  params: Parameters<typeof client.vaults>[0],
  options?: Parameters<ReturnType<typeof client.vaults>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vaults', '/vaults/{vaultUuid}/items', params, keyArgs] as const
}

export function getVaultsVaultUuidItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vaults>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vaults>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vaults>[0],
  options?: Parameters<ReturnType<typeof client.vaults>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vaults>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVaultsVaultUuidItemsQueryKey>
  >({
    queryKey: getVaultsVaultUuidItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vaults(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVaultsVaultUuidItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vaults>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vaults>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vaults>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vaults>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultsVaultUuidItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vaults>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVaultsVaultUuidItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVaultsVaultUuidItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vaults>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vaults>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vaults>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vaults>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultsVaultUuidItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vaults>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVaultsVaultUuidItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVaultsVaultUuidItemsMutationKey() {
  return ['vaults', '/vaults/{vaultUuid}/items', 'POST'] as const
}

export function getPostVaultsVaultUuidItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vaults>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.vaults>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vaults>['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.vaults>['items']['post']>[0]
      options?: Parameters<ReturnType<typeof client.vaults>['items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVaultsVaultUuidItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vaults(params).items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVaultsVaultUuidItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vaults>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vaults>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vaults>['items']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.vaults>['items']['post']>[0]
          options?: Parameters<ReturnType<typeof client.vaults>['items']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVaultsVaultUuidItemsMutationOptions<TError, TOnMutateResult>(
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

export function getVaultsVaultUuidItemsItemUuidQueryKey(
  params: Parameters<typeof client.vaults>[0],
  params2: Parameters<ReturnType<typeof client.vaults>['items']>[0],
) {
  return ['vaults', '/vaults/{vaultUuid}/items/{itemUuid}', params, params2] as const
}

export function getVaultsVaultUuidItemsItemUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vaults>[0],
  params2: Parameters<ReturnType<typeof client.vaults>['items']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVaultsVaultUuidItemsItemUuidQueryKey>
  >({
    queryKey: getVaultsVaultUuidItemsItemUuidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vaults(params)
        .items(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVaultsVaultUuidItemsItemUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vaults>[0],
  params2: Parameters<ReturnType<typeof client.vaults>['items']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultsVaultUuidItemsItemUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVaultsVaultUuidItemsItemUuidQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVaultsVaultUuidItemsItemUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vaults>[0],
  params2: Parameters<ReturnType<typeof client.vaults>['items']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultsVaultUuidItemsItemUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVaultsVaultUuidItemsItemUuidQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutVaultsVaultUuidItemsItemUuidMutationKey() {
  return ['vaults', '/vaults/{vaultUuid}/items/{itemUuid}', 'PUT'] as const
}

export function getPutVaultsVaultUuidItemsItemUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vaults>[0],
  params2: Parameters<ReturnType<typeof client.vaults>['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVaultsVaultUuidItemsItemUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vaults(params).items(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVaultsVaultUuidItemsItemUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vaults>[0],
  params2: Parameters<ReturnType<typeof client.vaults>['items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVaultsVaultUuidItemsItemUuidMutationOptions<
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

export function getDeleteVaultsVaultUuidItemsItemUuidMutationKey() {
  return ['vaults', '/vaults/{vaultUuid}/items/{itemUuid}', 'DELETE'] as const
}

export function getDeleteVaultsVaultUuidItemsItemUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vaults>[0],
  params2: Parameters<ReturnType<typeof client.vaults>['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVaultsVaultUuidItemsItemUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vaults(params).items(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVaultsVaultUuidItemsItemUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vaults>[0],
  params2: Parameters<ReturnType<typeof client.vaults>['items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVaultsVaultUuidItemsItemUuidMutationOptions<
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

export function getPatchVaultsVaultUuidItemsItemUuidMutationKey() {
  return ['vaults', '/vaults/{vaultUuid}/items/{itemUuid}', 'PATCH'] as const
}

export function getPatchVaultsVaultUuidItemsItemUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vaults>[0],
  params2: Parameters<ReturnType<typeof client.vaults>['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVaultsVaultUuidItemsItemUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vaults(params).items(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchVaultsVaultUuidItemsItemUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vaults>[0],
  params2: Parameters<ReturnType<typeof client.vaults>['items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchVaultsVaultUuidItemsItemUuidMutationOptions<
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

export function getVaultsVaultUuidItemsItemUuidFilesQueryKey(
  params: Parameters<typeof client.vaults>[0],
  params2: Parameters<ReturnType<typeof client.vaults>['items']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vaults', '/vaults/{vaultUuid}/items/{itemUuid}/files', params, params2, keyArgs] as const
}

export function getVaultsVaultUuidItemsItemUuidFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vaults>[0],
  params2: Parameters<ReturnType<typeof client.vaults>['items']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVaultsVaultUuidItemsItemUuidFilesQueryKey>
  >({
    queryKey: getVaultsVaultUuidItemsItemUuidFilesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vaults(params)
        .items(params2)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVaultsVaultUuidItemsItemUuidFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vaults>[0],
  params2: Parameters<ReturnType<typeof client.vaults>['items']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultsVaultUuidItemsItemUuidFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVaultsVaultUuidItemsItemUuidFilesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVaultsVaultUuidItemsItemUuidFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vaults>[0],
  params2: Parameters<ReturnType<typeof client.vaults>['items']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultsVaultUuidItemsItemUuidFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVaultsVaultUuidItemsItemUuidFilesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVaultsVaultUuidItemsItemUuidFilesFileUuidQueryKey(
  params: Parameters<typeof client.vaults>[0],
  params2: Parameters<ReturnType<typeof client.vaults>['items']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'vaults',
    '/vaults/{vaultUuid}/items/{itemUuid}/files/{fileUuid}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getVaultsVaultUuidItemsItemUuidFilesFileUuidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vaults>[0],
  params2: Parameters<ReturnType<typeof client.vaults>['items']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVaultsVaultUuidItemsItemUuidFilesFileUuidQueryKey>
  >({
    queryKey: getVaultsVaultUuidItemsItemUuidFilesFileUuidQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vaults(params)
        .items(params2)
        .files(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVaultsVaultUuidItemsItemUuidFilesFileUuid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vaults>[0],
  params2: Parameters<ReturnType<typeof client.vaults>['items']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultsVaultUuidItemsItemUuidFilesFileUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVaultsVaultUuidItemsItemUuidFilesFileUuidQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVaultsVaultUuidItemsItemUuidFilesFileUuid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vaults>[0],
  params2: Parameters<ReturnType<typeof client.vaults>['items']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultsVaultUuidItemsItemUuidFilesFileUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVaultsVaultUuidItemsItemUuidFilesFileUuidQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVaultsVaultUuidItemsItemUuidFilesFileUuidContentQueryKey(
  params: Parameters<typeof client.vaults>[0],
  params2: Parameters<ReturnType<typeof client.vaults>['items']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>[0],
) {
  return [
    'vaults',
    '/vaults/{vaultUuid}/items/{itemUuid}/files/{fileUuid}/content',
    params,
    params2,
    params3,
  ] as const
}

export function getVaultsVaultUuidItemsItemUuidFilesFileUuidContentQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['content']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['content']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vaults>[0],
  params2: Parameters<ReturnType<typeof client.vaults>['items']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['content']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.vaults>['items']>['files']
          >['content']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVaultsVaultUuidItemsItemUuidFilesFileUuidContentQueryKey>
  >({
    queryKey: getVaultsVaultUuidItemsItemUuidFilesFileUuidContentQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vaults(params)
        .items(params2)
        .files(params3)
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVaultsVaultUuidItemsItemUuidFilesFileUuidContent<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['content']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['content']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vaults>[0],
  params2: Parameters<ReturnType<typeof client.vaults>['items']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.vaults>['items']>['files']
              >['content']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultsVaultUuidItemsItemUuidFilesFileUuidContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['content']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVaultsVaultUuidItemsItemUuidFilesFileUuidContentQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVaultsVaultUuidItemsItemUuidFilesFileUuidContent<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['content']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['content']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vaults>[0],
  params2: Parameters<ReturnType<typeof client.vaults>['items']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.vaults>['items']>['files']
              >['content']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVaultsVaultUuidItemsItemUuidFilesFileUuidContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['content']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVaultsVaultUuidItemsItemUuidFilesFileUuidContentQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHeartbeatQueryKey() {
  return ['heartbeat', '/heartbeat'] as const
}

export function getHeartbeatQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.heartbeat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.heartbeat.get>>['error'], null>,
>(options?: Parameters<typeof client.heartbeat.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.heartbeat.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHeartbeatQueryKey>
  >({
    queryKey: getHeartbeatQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.heartbeat.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHeartbeat<
  TData = Extract<Awaited<ReturnType<typeof client.heartbeat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.heartbeat.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.heartbeat.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeartbeatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.heartbeat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHeartbeatQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHeartbeat<
  TData = Extract<Awaited<ReturnType<typeof client.heartbeat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.heartbeat.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.heartbeat.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeartbeatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.heartbeat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHeartbeatQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: Parameters<typeof client.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueryKey>
  >({
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricsQueryKey() {
  return ['metrics', '/metrics'] as const
}

export function getMetricsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsQueryKey>
  >({
    queryKey: getMetricsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
