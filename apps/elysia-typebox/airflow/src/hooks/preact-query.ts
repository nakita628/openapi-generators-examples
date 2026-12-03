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

export function getApiV2AssetsQueryKey(options?: Parameters<typeof client.api.v2.assets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/assets', keyArgs] as const
}

export function getApiV2AssetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.assets.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.assets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.assets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AssetsQueryKey>
  >({
    queryKey: getApiV2AssetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.assets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Assets<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.assets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.assets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2AssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Assets<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.assets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.assets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2AssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2AssetsAliasesQueryKey(
  options?: Parameters<typeof client.api.v2.assets.aliases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/assets/aliases', keyArgs] as const
}

export function getApiV2AssetsAliasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.assets.aliases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.assets.aliases.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.assets.aliases.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.assets.aliases.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AssetsAliasesQueryKey>
  >({
    queryKey: getApiV2AssetsAliasesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.assets.aliases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AssetsAliases<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.assets.aliases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.assets.aliases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.assets.aliases.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AssetsAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.assets.aliases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2AssetsAliasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2AssetsAliases<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.assets.aliases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.assets.aliases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.assets.aliases.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AssetsAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.assets.aliases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2AssetsAliasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2AssetsAliasesAssetAliasIdQueryKey(
  params: Parameters<typeof client.api.v2.assets.aliases>[0],
) {
  return ['api', '/api/v2/assets/aliases/{asset_alias_id}', params] as const
}

export function getApiV2AssetsAliasesAssetAliasIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets.aliases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets.aliases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets.aliases>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.assets.aliases>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.assets.aliases>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AssetsAliasesAssetAliasIdQueryKey>
  >({
    queryKey: getApiV2AssetsAliasesAssetAliasIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.assets
        .aliases(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AssetsAliasesAssetAliasId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets.aliases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets.aliases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets.aliases>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.assets.aliases>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AssetsAliasesAssetAliasIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.assets.aliases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AssetsAliasesAssetAliasIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AssetsAliasesAssetAliasId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets.aliases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets.aliases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets.aliases>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.assets.aliases>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AssetsAliasesAssetAliasIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.assets.aliases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AssetsAliasesAssetAliasIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AssetsEventsQueryKey(
  options?: Parameters<typeof client.api.v2.assets.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/assets/events', keyArgs] as const
}

export function getApiV2AssetsEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.assets.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.assets.events.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.assets.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.assets.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AssetsEventsQueryKey>
  >({
    queryKey: getApiV2AssetsEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.assets.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AssetsEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.assets.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.assets.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.assets.events.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AssetsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.assets.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2AssetsEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2AssetsEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.assets.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.assets.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.assets.events.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AssetsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.assets.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2AssetsEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2AssetsEventsMutationKey() {
  return ['api', '/api/v2/assets/events', 'POST'] as const
}

export function getPostApiV2AssetsEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.assets.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.assets.events.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.assets.events.post>[0]
      options?: Parameters<typeof client.api.v2.assets.events.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AssetsEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.assets.events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2AssetsEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.assets.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.assets.events.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.assets.events.post>[0]
          options?: Parameters<typeof client.api.v2.assets.events.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2AssetsEventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV2AssetsAssetIdMaterializeMutationKey() {
  return ['api', '/api/v2/assets/{asset_id}/materialize', 'POST'] as const
}

export function getPostApiV2AssetsAssetIdMaterializeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['materialize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['materialize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.assets>['materialize']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.assets>['materialize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AssetsAssetIdMaterializeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.assets(params).materialize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2AssetsAssetIdMaterialize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['materialize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['materialize']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.assets>['materialize']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.assets>['materialize']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2AssetsAssetIdMaterializeMutationOptions<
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

export function getApiV2AssetsAssetIdQueuedEventsQueryKey(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.assets>['queuedEvents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/assets/{asset_id}/queuedEvents', params, keyArgs] as const
}

export function getApiV2AssetsAssetIdQueuedEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['queuedEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['queuedEvents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.assets>['queuedEvents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['queuedEvents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AssetsAssetIdQueuedEventsQueryKey>
  >({
    queryKey: getApiV2AssetsAssetIdQueuedEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .assets(params)
        .queuedEvents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AssetsAssetIdQueuedEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['queuedEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['queuedEvents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['queuedEvents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AssetsAssetIdQueuedEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.assets>['queuedEvents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AssetsAssetIdQueuedEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AssetsAssetIdQueuedEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['queuedEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['queuedEvents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['queuedEvents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AssetsAssetIdQueuedEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.assets>['queuedEvents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AssetsAssetIdQueuedEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV2AssetsAssetIdQueuedEventsMutationKey() {
  return ['api', '/api/v2/assets/{asset_id}/queuedEvents', 'DELETE'] as const
}

export function getDeleteApiV2AssetsAssetIdQueuedEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['queuedEvents']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['queuedEvents']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.assets>['queuedEvents']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.assets>['queuedEvents']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2AssetsAssetIdQueuedEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.assets(params).queuedEvents.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2AssetsAssetIdQueuedEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['queuedEvents']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['queuedEvents']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.assets>['queuedEvents']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.assets>['queuedEvents']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2AssetsAssetIdQueuedEventsMutationOptions<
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

export function getApiV2AssetsAssetIdQueryKey(params: Parameters<typeof client.api.v2.assets>[0]) {
  return ['api', '/api/v2/assets/{asset_id}', params] as const
}

export function getApiV2AssetsAssetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.assets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AssetsAssetIdQueryKey>
  >({
    queryKey: getApiV2AssetsAssetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .assets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AssetsAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AssetsAssetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2AssetsAssetIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2AssetsAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AssetsAssetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2AssetsAssetIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2DagsDagIdAssetsQueuedEventsQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dags/{dag_id}/assets/queuedEvents', params, keyArgs] as const
}

export function getApiV2DagsDagIdAssetsQueuedEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdAssetsQueuedEventsQueryKey>
  >({
    queryKey: getApiV2DagsDagIdAssetsQueuedEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .assets.queuedEvents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdAssetsQueuedEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdAssetsQueuedEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdAssetsQueuedEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdAssetsQueuedEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdAssetsQueuedEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdAssetsQueuedEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV2DagsDagIdAssetsQueuedEventsMutationKey() {
  return ['api', '/api/v2/dags/{dag_id}/assets/queuedEvents', 'DELETE'] as const
}

export function getDeleteApiV2DagsDagIdAssetsQueuedEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.dags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2DagsDagIdAssetsQueuedEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .assets.queuedEvents.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2DagsDagIdAssetsQueuedEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.dags>['assets']['queuedEvents']['delete']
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
  const mutationDefaults = getDeleteApiV2DagsDagIdAssetsQueuedEventsMutationOptions<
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

export function getApiV2DagsDagIdAssetsAssetIdQueuedEventsQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['assets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/assets/{asset_id}/queuedEvents',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV2DagsDagIdAssetsAssetIdQueuedEventsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['assets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdAssetsAssetIdQueuedEventsQueryKey>
  >({
    queryKey: getApiV2DagsDagIdAssetsAssetIdQueuedEventsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .assets(params2)
        .queuedEvents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdAssetsAssetIdQueuedEvents<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['assets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdAssetsAssetIdQueuedEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdAssetsAssetIdQueuedEventsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdAssetsAssetIdQueuedEvents<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['assets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdAssetsAssetIdQueuedEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdAssetsAssetIdQueuedEventsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV2DagsDagIdAssetsAssetIdQueuedEventsMutationKey() {
  return ['api', '/api/v2/dags/{dag_id}/assets/{asset_id}/queuedEvents', 'DELETE'] as const
}

export function getDeleteApiV2DagsDagIdAssetsAssetIdQueuedEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['assets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2DagsDagIdAssetsAssetIdQueuedEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .assets(params2)
        .queuedEvents.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2DagsDagIdAssetsAssetIdQueuedEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['assets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.dags>['assets']>['queuedEvents']['delete']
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
  const mutationDefaults = getDeleteApiV2DagsDagIdAssetsAssetIdQueuedEventsMutationOptions<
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

export function getApiV2BackfillsQueryKey(
  options: Parameters<typeof client.api.v2.backfills.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/backfills', keyArgs] as const
}

export function getApiV2BackfillsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.backfills.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.backfills.get>>['error'], null>,
>(options: Parameters<typeof client.api.v2.backfills.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.backfills.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2BackfillsQueryKey>
  >({
    queryKey: getApiV2BackfillsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.backfills.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Backfills<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.backfills.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.backfills.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.backfills.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BackfillsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.backfills.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV2BackfillsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Backfills<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.backfills.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.backfills.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.backfills.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BackfillsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.backfills.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV2BackfillsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2BackfillsMutationKey() {
  return ['api', '/api/v2/backfills', 'POST'] as const
}

export function getPostApiV2BackfillsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.backfills.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.backfills.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.backfills.post>[0]
      options?: Parameters<typeof client.api.v2.backfills.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2BackfillsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.backfills.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Backfills<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.backfills.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.backfills.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.backfills.post>[0]
          options?: Parameters<typeof client.api.v2.backfills.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2BackfillsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2BackfillsBackfillIdQueryKey(
  params: Parameters<typeof client.api.v2.backfills>[0],
) {
  return ['api', '/api/v2/backfills/{backfill_id}', params] as const
}

export function getApiV2BackfillsBackfillIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.backfills>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.backfills>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2BackfillsBackfillIdQueryKey>
  >({
    queryKey: getApiV2BackfillsBackfillIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .backfills(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2BackfillsBackfillId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.backfills>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BackfillsBackfillIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.backfills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2BackfillsBackfillIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2BackfillsBackfillId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.backfills>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BackfillsBackfillIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.backfills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2BackfillsBackfillIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2BackfillsBackfillIdDagRunsQueryKey(
  params: Parameters<typeof client.api.v2.backfills>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.backfills>['dag_runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/backfills/{backfill_id}/dag_runs', params, keyArgs] as const
}

export function getApiV2BackfillsBackfillIdDagRunsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['dag_runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['dag_runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.backfills>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.backfills>['dag_runs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['dag_runs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2BackfillsBackfillIdDagRunsQueryKey>
  >({
    queryKey: getApiV2BackfillsBackfillIdDagRunsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .backfills(params)
        .dag_runs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2BackfillsBackfillIdDagRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['dag_runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['dag_runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.backfills>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['dag_runs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BackfillsBackfillIdDagRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.backfills>['dag_runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2BackfillsBackfillIdDagRunsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2BackfillsBackfillIdDagRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['dag_runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['dag_runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.backfills>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['dag_runs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BackfillsBackfillIdDagRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.backfills>['dag_runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2BackfillsBackfillIdDagRunsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2BackfillsBackfillIdPauseMutationKey() {
  return ['api', '/api/v2/backfills/{backfill_id}/pause', 'PUT'] as const
}

export function getPutApiV2BackfillsBackfillIdPauseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['pause']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.backfills>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['pause']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.backfills>['pause']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.backfills>['pause']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2BackfillsBackfillIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.backfills(params).pause.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2BackfillsBackfillIdPause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['pause']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.backfills>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['pause']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.backfills>['pause']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.backfills>['pause']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2BackfillsBackfillIdPauseMutationOptions<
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

export function getPutApiV2BackfillsBackfillIdUnpauseMutationKey() {
  return ['api', '/api/v2/backfills/{backfill_id}/unpause', 'PUT'] as const
}

export function getPutApiV2BackfillsBackfillIdUnpauseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['unpause']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.backfills>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['unpause']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.backfills>['unpause']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.backfills>['unpause']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2BackfillsBackfillIdUnpauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.backfills(params).unpause.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2BackfillsBackfillIdUnpause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['unpause']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.backfills>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['unpause']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.backfills>['unpause']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.backfills>['unpause']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2BackfillsBackfillIdUnpauseMutationOptions<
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

export function getPutApiV2BackfillsBackfillIdCancelMutationKey() {
  return ['api', '/api/v2/backfills/{backfill_id}/cancel', 'PUT'] as const
}

export function getPutApiV2BackfillsBackfillIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.backfills>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.backfills>['cancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.backfills>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2BackfillsBackfillIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.backfills(params).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2BackfillsBackfillIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.backfills>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.backfills>['cancel']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.backfills>['cancel']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.backfills>['cancel']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2BackfillsBackfillIdCancelMutationOptions<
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

export function getPostApiV2BackfillsDryRunMutationKey() {
  return ['api', '/api/v2/backfills/dry_run', 'POST'] as const
}

export function getPostApiV2BackfillsDryRunMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.backfills.dry_run.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.backfills.dry_run.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.backfills.dry_run.post>[0]
      options?: Parameters<typeof client.api.v2.backfills.dry_run.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2BackfillsDryRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.backfills.dry_run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2BackfillsDryRun<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.backfills.dry_run.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.backfills.dry_run.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.backfills.dry_run.post>[0]
          options?: Parameters<typeof client.api.v2.backfills.dry_run.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2BackfillsDryRunMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ConnectionsConnectionIdQueryKey(
  params: Parameters<typeof client.api.v2.connections>[0],
) {
  return ['api', '/api/v2/connections/{connection_id}', params] as const
}

export function getApiV2ConnectionsConnectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.connections>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.connections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ConnectionsConnectionIdQueryKey>
  >({
    queryKey: getApiV2ConnectionsConnectionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .connections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ConnectionsConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.connections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ConnectionsConnectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ConnectionsConnectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ConnectionsConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.connections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ConnectionsConnectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ConnectionsConnectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV2ConnectionsConnectionIdMutationKey() {
  return ['api', '/api/v2/connections/{connection_id}', 'DELETE'] as const
}

export function getDeleteApiV2ConnectionsConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.connections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.connections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2ConnectionsConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.connections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2ConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.connections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.connections>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.connections>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2ConnectionsConnectionIdMutationOptions<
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

export function getPatchApiV2ConnectionsConnectionIdMutationKey() {
  return ['api', '/api/v2/connections/{connection_id}', 'PATCH'] as const
}

export function getPatchApiV2ConnectionsConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.connections>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.connections>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV2ConnectionsConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.connections(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2ConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.connections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.connections>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.connections>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.connections>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV2ConnectionsConnectionIdMutationOptions<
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

export function getApiV2ConnectionsEnqueueTestQueryKey() {
  return ['api', '/api/v2/connections/enqueue-test'] as const
}

export function getApiV2ConnectionsEnqueueTestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2.connections)['enqueue-test']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2.connections)['enqueue-test']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v2.connections)['enqueue-test']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2.connections)['enqueue-test']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ConnectionsEnqueueTestQueryKey>
  >({
    queryKey: getApiV2ConnectionsEnqueueTestQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.connections['enqueue-test'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ConnectionsEnqueueTest<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2.connections)['enqueue-test']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2.connections)['enqueue-test']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2.connections)['enqueue-test']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ConnectionsEnqueueTestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v2.connections)['enqueue-test']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV2ConnectionsEnqueueTestQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ConnectionsEnqueueTest<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2.connections)['enqueue-test']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2.connections)['enqueue-test']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2.connections)['enqueue-test']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ConnectionsEnqueueTestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v2.connections)['enqueue-test']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV2ConnectionsEnqueueTestQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV2ConnectionsEnqueueTestMutationKey() {
  return ['api', '/api/v2/connections/enqueue-test', 'POST'] as const
}

export function getPostApiV2ConnectionsEnqueueTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2.connections)['enqueue-test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2.connections)['enqueue-test']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v2.connections)['enqueue-test']['post']>[0]
      options?: Parameters<(typeof client.api.v2.connections)['enqueue-test']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ConnectionsEnqueueTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.connections['enqueue-test'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2ConnectionsEnqueueTest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2.connections)['enqueue-test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2.connections)['enqueue-test']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v2.connections)['enqueue-test']['post']>[0]
          options?: Parameters<(typeof client.api.v2.connections)['enqueue-test']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2ConnectionsEnqueueTestMutationOptions<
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

export function getApiV2ConnectionsQueryKey(
  options?: Parameters<typeof client.api.v2.connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/connections', keyArgs] as const
}

export function getApiV2ConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.connections.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.connections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.connections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ConnectionsQueryKey>
  >({
    queryKey: getApiV2ConnectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Connections<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.connections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Connections<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.connections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.connections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.connections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ConnectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2ConnectionsMutationKey() {
  return ['api', '/api/v2/connections', 'POST'] as const
}

export function getPostApiV2ConnectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.connections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.connections.post>[0]
      options?: Parameters<typeof client.api.v2.connections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.connections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Connections<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.connections.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.connections.post>[0]
          options?: Parameters<typeof client.api.v2.connections.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2ConnectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV2ConnectionsMutationKey() {
  return ['api', '/api/v2/connections', 'PATCH'] as const
}

export function getPatchApiV2ConnectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.connections.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.connections.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.connections.patch>[0]
      options?: Parameters<typeof client.api.v2.connections.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV2ConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.connections.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2Connections<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.connections.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.connections.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.connections.patch>[0]
          options?: Parameters<typeof client.api.v2.connections.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV2ConnectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV2ConnectionsTestMutationKey() {
  return ['api', '/api/v2/connections/test', 'POST'] as const
}

export function getPostApiV2ConnectionsTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.connections.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.connections.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.connections.test.post>[0]
      options?: Parameters<typeof client.api.v2.connections.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ConnectionsTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.connections.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2ConnectionsTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.connections.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.connections.test.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.connections.test.post>[0]
          options?: Parameters<typeof client.api.v2.connections.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2ConnectionsTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV2ConnectionsDefaultsMutationKey() {
  return ['api', '/api/v2/connections/defaults', 'POST'] as const
}

export function getPostApiV2ConnectionsDefaultsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.connections.defaults.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.connections.defaults.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v2.connections.defaults.post>[0]
      options?: Parameters<typeof client.api.v2.connections.defaults.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ConnectionsDefaultsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.connections.defaults.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2ConnectionsDefaults<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.connections.defaults.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.connections.defaults.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v2.connections.defaults.post>[0]
          options?: Parameters<typeof client.api.v2.connections.defaults.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2ConnectionsDefaultsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2DagsDagIdDagRunsDagRunIdQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
) {
  return ['api', '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}', params, params2] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDagRunsDagRunIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdDagRunsDagRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV2DagsDagIdDagRunsDagRunIdMutationKey() {
  return ['api', '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}', 'DELETE'] as const
}

export function getDeleteApiV2DagsDagIdDagRunsDagRunIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2DagsDagIdDagRunsDagRunIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2DagsDagIdDagRunsDagRunId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['delete']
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
  const mutationDefaults = getDeleteApiV2DagsDagIdDagRunsDagRunIdMutationOptions<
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

export function getPatchApiV2DagsDagIdDagRunsDagRunIdMutationKey() {
  return ['api', '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}', 'PATCH'] as const
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV2DagsDagIdDagRunsDagRunIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.dags(params).dagRuns(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2DagsDagIdDagRunsDagRunId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['patch']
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
  const mutationDefaults = getPatchApiV2DagsDagIdDagRunsDagRunIdMutationOptions<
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

export function getApiV2DagsDagIdDagRunsQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dags/{dag_id}/dagRuns', params, keyArgs] as const
}

export function getApiV2DagsDagIdDagRunsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDagRunsQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDagRunsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdDagRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV2DagsDagIdDagRunsMutationKey() {
  return ['api', '/api/v2/dags/{dag_id}/dagRuns', 'POST'] as const
}

export function getPostApiV2DagsDagIdDagRunsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.dags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2DagsDagIdDagRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.dags(params).dagRuns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2DagsDagIdDagRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2DagsDagIdDagRunsMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiV2DagsDagIdDagRunsMutationKey() {
  return ['api', '/api/v2/dags/{dag_id}/dagRuns', 'PATCH'] as const
}

export function getPatchApiV2DagsDagIdDagRunsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.dags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV2DagsDagIdDagRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.dags(params).dagRuns.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2DagsDagIdDagRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV2DagsDagIdDagRunsMutationOptions<TError, TOnMutateResult>(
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

export function getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEventsQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
) {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/upstreamAssetEvents',
    params,
    params2,
  ] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEventsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['upstreamAssetEvents']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['upstreamAssetEvents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['upstreamAssetEvents']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['upstreamAssetEvents']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEventsQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEventsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .upstreamAssetEvents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEvents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['upstreamAssetEvents']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['upstreamAssetEvents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v2.dags>['dagRuns']
              >['upstreamAssetEvents']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['upstreamAssetEvents']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEventsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEvents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['upstreamAssetEvents']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['upstreamAssetEvents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v2.dags>['dagRuns']
              >['upstreamAssetEvents']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['upstreamAssetEvents']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEventsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV2DagsDagIdDagRunsDagRunIdClearMutationKey() {
  return ['api', '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/clear', 'POST'] as const
}

export function getPostApiV2DagsDagIdDagRunsDagRunIdClearMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['clear']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['clear']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['clear']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['clear']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2DagsDagIdDagRunsDagRunIdClearMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .clear.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2DagsDagIdDagRunsDagRunIdClear<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['clear']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['clear']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['clear']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['clear']['post']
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
  const mutationDefaults = getPostApiV2DagsDagIdDagRunsDagRunIdClearMutationOptions<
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

export function getApiV2DagsDagIdDagRunsDagRunIdWaitQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['wait']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/wait',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdWaitQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['wait']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['wait']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['wait']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['wait']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdWaitQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDagRunsDagRunIdWaitQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .wait.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunIdWait<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['wait']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['wait']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['wait']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdWaitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['wait']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdWaitQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdDagRunsDagRunIdWait<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['wait']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['wait']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['wait']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdWaitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['wait']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdWaitQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV2DagsDagIdDagRunsListMutationKey() {
  return ['api', '/api/v2/dags/{dag_id}/dagRuns/list', 'POST'] as const
}

export function getPostApiV2DagsDagIdDagRunsListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.dags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['list']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2DagsDagIdDagRunsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.dags(params).dagRuns.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2DagsDagIdDagRunsList<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']['list']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['list']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']['list']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2DagsDagIdDagRunsListMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV2DagsDagIdClearDagRunsMutationKey() {
  return ['api', '/api/v2/dags/{dag_id}/clearDagRuns', 'POST'] as const
}

export function getPostApiV2DagsDagIdClearDagRunsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['clearDagRuns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.dags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['clearDagRuns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.dags>['clearDagRuns']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.dags>['clearDagRuns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2DagsDagIdClearDagRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.dags(params).clearDagRuns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2DagsDagIdClearDagRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['clearDagRuns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['clearDagRuns']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.dags>['clearDagRuns']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.dags>['clearDagRuns']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2DagsDagIdClearDagRunsMutationOptions<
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

export function getPostApiV2DagsDagIdClearPartitionsMutationKey() {
  return ['api', '/api/v2/dags/{dag_id}/clearPartitions', 'POST'] as const
}

export function getPostApiV2DagsDagIdClearPartitionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['clearPartitions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.dags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['clearPartitions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.dags>['clearPartitions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.dags>['clearPartitions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2DagsDagIdClearPartitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.dags(params).clearPartitions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2DagsDagIdClearPartitions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['clearPartitions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['clearPartitions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.dags>['clearPartitions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.dags>['clearPartitions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2DagsDagIdClearPartitionsMutationOptions<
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

export function getApiV2DagSourcesDagIdQueryKey(
  params: Parameters<typeof client.api.v2.dagSources>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.dagSources>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dagSources/{dag_id}', params, keyArgs] as const
}

export function getApiV2DagSourcesDagIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagSources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagSources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dagSources>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.dagSources>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.dagSources>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagSourcesDagIdQueryKey>
  >({
    queryKey: getApiV2DagSourcesDagIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dagSources(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagSourcesDagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagSources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagSources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dagSources>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dagSources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagSourcesDagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.dagSources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagSourcesDagIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagSourcesDagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagSources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagSources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dagSources>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dagSources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagSourcesDagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.dagSources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagSourcesDagIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2DagBundlesQueryKey(
  options?: Parameters<typeof client.api.v2.dagBundles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dagBundles', keyArgs] as const
}

export function getApiV2DagBundlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.dagBundles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dagBundles.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.dagBundles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.dagBundles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagBundlesQueryKey>
  >({
    queryKey: getApiV2DagBundlesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.dagBundles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagBundles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.dagBundles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dagBundles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.dagBundles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagBundlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.dagBundles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2DagBundlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2DagBundles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.dagBundles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dagBundles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.dagBundles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagBundlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.dagBundles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2DagBundlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2DagBundlesBundleNameQueryKey(
  params: Parameters<typeof client.api.v2.dagBundles>[0],
) {
  return ['api', '/api/v2/dagBundles/{bundle_name}', params] as const
}

export function getApiV2DagBundlesBundleNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dagBundles>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.dagBundles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagBundlesBundleNameQueryKey>
  >({
    queryKey: getApiV2DagBundlesBundleNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dagBundles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagBundlesBundleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dagBundles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagBundlesBundleNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.dagBundles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagBundlesBundleNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagBundlesBundleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dagBundles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagBundlesBundleNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.dagBundles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagBundlesBundleNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2DagBundlesBundleNameFilesQueryKey(
  params: Parameters<typeof client.api.v2.dagBundles>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.dagBundles>['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dagBundles/{bundle_name}/files', params, keyArgs] as const
}

export function getApiV2DagBundlesBundleNameFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dagBundles>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.dagBundles>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagBundlesBundleNameFilesQueryKey>
  >({
    queryKey: getApiV2DagBundlesBundleNameFilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dagBundles(params)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagBundlesBundleNameFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dagBundles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagBundlesBundleNameFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.dagBundles>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagBundlesBundleNameFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagBundlesBundleNameFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dagBundles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dagBundles>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagBundlesBundleNameFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.dagBundles>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagBundlesBundleNameFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2DagStatsQueryKey(
  options?: Parameters<typeof client.api.v2.dagStats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dagStats', keyArgs] as const
}

export function getApiV2DagStatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.dagStats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dagStats.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.dagStats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.dagStats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagStatsQueryKey>
  >({
    queryKey: getApiV2DagStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.dagStats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagStats<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.dagStats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dagStats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.dagStats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.dagStats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2DagStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2DagStats<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.dagStats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dagStats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.dagStats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.dagStats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2DagStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2ConfigQueryKey(options?: Parameters<typeof client.api.v2.config.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/config', keyArgs] as const
}

export function getApiV2ConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.config.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ConfigQueryKey>
  >({
    queryKey: getApiV2ConfigQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Config<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Config<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2ConfigSectionSectionOptionOptionQueryKey(
  params: Parameters<typeof client.api.v2.config.section>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.config.section>['option']>[0],
) {
  return ['api', '/api/v2/config/section/{section}/option/{option}', params, params2] as const
}

export function getApiV2ConfigSectionSectionOptionOptionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.config.section>['option']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.config.section>['option']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.config.section>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.config.section>['option']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.config.section>['option']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.config.section>['option']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ConfigSectionSectionOptionOptionQueryKey>
  >({
    queryKey: getApiV2ConfigSectionSectionOptionOptionQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.config
        .section(params)
        .option(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ConfigSectionSectionOptionOption<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.config.section>['option']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.config.section>['option']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.config.section>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.config.section>['option']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v2.config.section>['option']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ConfigSectionSectionOptionOptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.config.section>['option']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ConfigSectionSectionOptionOptionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ConfigSectionSectionOptionOption<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.config.section>['option']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.config.section>['option']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.config.section>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.config.section>['option']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v2.config.section>['option']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ConfigSectionSectionOptionOptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.config.section>['option']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ConfigSectionSectionOptionOptionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2DagWarningsQueryKey(
  options?: Parameters<typeof client.api.v2.dagWarnings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dagWarnings', keyArgs] as const
}

export function getApiV2DagWarningsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.dagWarnings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dagWarnings.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.dagWarnings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.dagWarnings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagWarningsQueryKey>
  >({
    queryKey: getApiV2DagWarningsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.dagWarnings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagWarnings<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.dagWarnings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dagWarnings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.dagWarnings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagWarningsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.dagWarnings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2DagWarningsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2DagWarnings<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.dagWarnings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dagWarnings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.dagWarnings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagWarningsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.dagWarnings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2DagWarningsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2DagsQueryKey(options?: Parameters<typeof client.api.v2.dags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dags', keyArgs] as const
}

export function getApiV2DagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.dags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dags.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.dags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.dags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsQueryKey>
  >({
    queryKey: getApiV2DagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.dags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Dags<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.dags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.dags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.dags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2DagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Dags<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.dags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.dags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.dags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2DagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchApiV2DagsMutationKey() {
  return ['api', '/api/v2/dags', 'PATCH'] as const
}

export function getPatchApiV2DagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dags.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.dags.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.dags.patch>[0]
      options?: Parameters<typeof client.api.v2.dags.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV2DagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.dags.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2Dags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dags.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.dags.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.dags.patch>[0]
          options?: Parameters<typeof client.api.v2.dags.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV2DagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2DagsDagIdQueryKey(params: Parameters<typeof client.api.v2.dags>[0]) {
  return ['api', '/api/v2/dags/{dag_id}', params] as const
}

export function getApiV2DagsDagIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.dags>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdQueryKey>
  >({
    queryKey: getApiV2DagsDagIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2DagsDagIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2DagsDagIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiV2DagsDagIdMutationKey() {
  return ['api', '/api/v2/dags/{dag_id}', 'DELETE'] as const
}

export function getDeleteApiV2DagsDagIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.dags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.dags>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.dags>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2DagsDagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.dags(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2DagsDagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.dags>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.dags>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2DagsDagIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV2DagsDagIdMutationKey() {
  return ['api', '/api/v2/dags/{dag_id}', 'PATCH'] as const
}

export function getPatchApiV2DagsDagIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.dags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.dags>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.dags>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV2DagsDagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.dags(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2DagsDagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.dags>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.dags>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV2DagsDagIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2DagsDagIdDetailsQueryKey(params: Parameters<typeof client.api.v2.dags>[0]) {
  return ['api', '/api/v2/dags/{dag_id}/details', params] as const
}

export function getApiV2DagsDagIdDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.dags>['details']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['details']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDetailsQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDetailsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['details']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDetailsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['details']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['details']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDetailsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiV2DagsBulkMutationKey() {
  return ['api', '/api/v2/dags/bulk', 'PATCH'] as const
}

export function getPatchApiV2DagsBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dags.bulk.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.dags.bulk.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.dags.bulk.patch>[0]
      options?: Parameters<typeof client.api.v2.dags.bulk.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV2DagsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.dags.bulk.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2DagsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dags.bulk.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.dags.bulk.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.dags.bulk.patch>[0]
          options?: Parameters<typeof client.api.v2.dags.bulk.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV2DagsBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV2DagsDagIdFavoriteMutationKey() {
  return ['api', '/api/v2/dags/{dag_id}/favorite', 'POST'] as const
}

export function getPostApiV2DagsDagIdFavoriteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['favorite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.dags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['favorite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.dags>['favorite']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.dags>['favorite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2DagsDagIdFavoriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.dags(params).favorite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2DagsDagIdFavorite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['favorite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['favorite']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.dags>['favorite']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.dags>['favorite']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2DagsDagIdFavoriteMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV2DagsDagIdUnfavoriteMutationKey() {
  return ['api', '/api/v2/dags/{dag_id}/unfavorite', 'POST'] as const
}

export function getPostApiV2DagsDagIdUnfavoriteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['unfavorite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.dags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['unfavorite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.dags>['unfavorite']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.dags>['unfavorite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2DagsDagIdUnfavoriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.dags(params).unfavorite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2DagsDagIdUnfavorite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['unfavorite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['unfavorite']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.dags>['unfavorite']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.dags>['unfavorite']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2DagsDagIdUnfavoriteMutationOptions<TError, TOnMutateResult>(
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

export function getApiV2EventLogsEventLogIdQueryKey(
  params: Parameters<typeof client.api.v2.eventLogs>[0],
) {
  return ['api', '/api/v2/eventLogs/{event_log_id}', params] as const
}

export function getApiV2EventLogsEventLogIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.eventLogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.eventLogs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.eventLogs>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.eventLogs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.eventLogs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2EventLogsEventLogIdQueryKey>
  >({
    queryKey: getApiV2EventLogsEventLogIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .eventLogs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2EventLogsEventLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.eventLogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.eventLogs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.eventLogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.eventLogs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EventLogsEventLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.eventLogs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2EventLogsEventLogIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2EventLogsEventLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.eventLogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.eventLogs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.eventLogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.eventLogs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EventLogsEventLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.eventLogs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2EventLogsEventLogIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2EventLogsQueryKey(
  options?: Parameters<typeof client.api.v2.eventLogs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/eventLogs', keyArgs] as const
}

export function getApiV2EventLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.eventLogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.eventLogs.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.eventLogs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.eventLogs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2EventLogsQueryKey>
  >({
    queryKey: getApiV2EventLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.eventLogs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2EventLogs<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.eventLogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.eventLogs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.eventLogs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EventLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.eventLogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2EventLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2EventLogs<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.eventLogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.eventLogs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.eventLogs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EventLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.eventLogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2EventLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['links']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/links',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['links']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['links']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['links']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['links']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .links.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinks<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['links']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['links']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['links']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['links']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksQueryOptions<TData, TError>(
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

export function useSuspenseApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinks<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['links']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['links']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['links']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['links']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksQueryOptions<TData, TError>(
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

export function getApiV2ImportErrorsImportErrorIdQueryKey(
  params: Parameters<typeof client.api.v2.importErrors>[0],
) {
  return ['api', '/api/v2/importErrors/{import_error_id}', params] as const
}

export function getApiV2ImportErrorsImportErrorIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.importErrors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.importErrors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.importErrors>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.importErrors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.importErrors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ImportErrorsImportErrorIdQueryKey>
  >({
    queryKey: getApiV2ImportErrorsImportErrorIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .importErrors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ImportErrorsImportErrorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.importErrors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.importErrors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.importErrors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.importErrors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ImportErrorsImportErrorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.importErrors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ImportErrorsImportErrorIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ImportErrorsImportErrorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.importErrors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.importErrors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.importErrors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.importErrors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ImportErrorsImportErrorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.importErrors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ImportErrorsImportErrorIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2ImportErrorsQueryKey(
  options?: Parameters<typeof client.api.v2.importErrors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/importErrors', keyArgs] as const
}

export function getApiV2ImportErrorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.importErrors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.importErrors.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.importErrors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.importErrors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ImportErrorsQueryKey>
  >({
    queryKey: getApiV2ImportErrorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.importErrors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ImportErrors<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.importErrors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.importErrors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.importErrors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ImportErrorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.importErrors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ImportErrorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2ImportErrors<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.importErrors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.importErrors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.importErrors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ImportErrorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.importErrors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ImportErrorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2JobsQueryKey(options?: Parameters<typeof client.api.v2.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/jobs', keyArgs] as const
}

export function getApiV2JobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2JobsQueryKey>
  >({
    queryKey: getApiV2JobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Jobs<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2JobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2JobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Jobs<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2JobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2JobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2PluginsQueryKey(options?: Parameters<typeof client.api.v2.plugins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/plugins', keyArgs] as const
}

export function getApiV2PluginsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.plugins.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.plugins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.plugins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PluginsQueryKey>
  >({
    queryKey: getApiV2PluginsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.plugins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Plugins<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.plugins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.plugins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PluginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.plugins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PluginsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Plugins<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.plugins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.plugins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PluginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.plugins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PluginsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2PluginsImportErrorsQueryKey() {
  return ['api', '/api/v2/plugins/importErrors'] as const
}

export function getApiV2PluginsImportErrorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.plugins.importErrors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.plugins.importErrors.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v2.plugins.importErrors.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.plugins.importErrors.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PluginsImportErrorsQueryKey>
  >({
    queryKey: getApiV2PluginsImportErrorsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.plugins.importErrors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PluginsImportErrors<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.plugins.importErrors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.plugins.importErrors.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.plugins.importErrors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PluginsImportErrorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.plugins.importErrors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PluginsImportErrorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2PluginsImportErrors<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.plugins.importErrors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.plugins.importErrors.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.plugins.importErrors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PluginsImportErrorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.plugins.importErrors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PluginsImportErrorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2PoolsPoolNameQueryKey(params: Parameters<typeof client.api.v2.pools>[0]) {
  return ['api', '/api/v2/pools/{pool_name}', params] as const
}

export function getApiV2PoolsPoolNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.pools>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.pools>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PoolsPoolNameQueryKey>
  >({
    queryKey: getApiV2PoolsPoolNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .pools(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PoolsPoolName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.pools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PoolsPoolNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.pools>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PoolsPoolNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2PoolsPoolName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.pools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PoolsPoolNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.pools>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PoolsPoolNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiV2PoolsPoolNameMutationKey() {
  return ['api', '/api/v2/pools/{pool_name}', 'DELETE'] as const
}

export function getDeleteApiV2PoolsPoolNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.pools>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.pools>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.pools>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2PoolsPoolNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.pools(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2PoolsPoolName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.pools>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.pools>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.pools>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2PoolsPoolNameMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiV2PoolsPoolNameMutationKey() {
  return ['api', '/api/v2/pools/{pool_name}', 'PATCH'] as const
}

export function getPatchApiV2PoolsPoolNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.pools>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.pools>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.pools>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV2PoolsPoolNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.pools(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2PoolsPoolName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.pools>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.pools>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.pools>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.pools>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV2PoolsPoolNameMutationOptions<TError, TOnMutateResult>(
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

export function getApiV2PoolsQueryKey(options?: Parameters<typeof client.api.v2.pools.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/pools', keyArgs] as const
}

export function getApiV2PoolsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.pools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.pools.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.pools.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.pools.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PoolsQueryKey>
  >({
    queryKey: getApiV2PoolsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.pools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Pools<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.pools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.pools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.pools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.pools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PoolsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Pools<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.pools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.pools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.pools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.pools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PoolsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2PoolsMutationKey() {
  return ['api', '/api/v2/pools', 'POST'] as const
}

export function getPostApiV2PoolsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.pools.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.pools.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.pools.post>[0]
      options?: Parameters<typeof client.api.v2.pools.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PoolsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.pools.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Pools<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.pools.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.pools.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.pools.post>[0]
          options?: Parameters<typeof client.api.v2.pools.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2PoolsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV2PoolsMutationKey() {
  return ['api', '/api/v2/pools', 'PATCH'] as const
}

export function getPatchApiV2PoolsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.pools.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.pools.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.pools.patch>[0]
      options?: Parameters<typeof client.api.v2.pools.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV2PoolsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.pools.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2Pools<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.pools.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.pools.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.pools.patch>[0]
          options?: Parameters<typeof client.api.v2.pools.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV2PoolsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ProvidersQueryKey(
  options?: Parameters<typeof client.api.v2.providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/providers', keyArgs] as const
}

export function getApiV2ProvidersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.providers.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ProvidersQueryKey>
  >({
    queryKey: getApiV2ProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Providers<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.providers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Providers<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.providers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2ProvidersProviderNameQueryKey(
  params: Parameters<typeof client.api.v2.providers>[0],
) {
  return ['api', '/api/v2/providers/{provider_name}', params] as const
}

export function getApiV2ProvidersProviderNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.providers>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ProvidersProviderNameQueryKey>
  >({
    queryKey: getApiV2ProvidersProviderNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ProvidersProviderName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.providers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ProvidersProviderNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.providers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ProvidersProviderNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ProvidersProviderName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.providers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.providers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ProvidersProviderNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.providers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ProvidersProviderNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AssetsAssetIdStateStoreQueryKey(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/assets/{asset_id}/state-store', params, keyArgs] as const
}

export function getApiV2AssetsAssetIdStateStoreQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AssetsAssetIdStateStoreQueryKey>
  >({
    queryKey: getApiV2AssetsAssetIdStateStoreQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .assets(params)
        ['state-store'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AssetsAssetIdStateStore<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AssetsAssetIdStateStoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AssetsAssetIdStateStoreQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AssetsAssetIdStateStore<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AssetsAssetIdStateStoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AssetsAssetIdStateStoreQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV2AssetsAssetIdStateStoreMutationKey() {
  return ['api', '/api/v2/assets/{asset_id}/state-store', 'DELETE'] as const
}

export function getDeleteApiV2AssetsAssetIdStateStoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2AssetsAssetIdStateStoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .assets(params)
        ['state-store'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2AssetsAssetIdStateStore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2AssetsAssetIdStateStoreMutationOptions<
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

export function getApiV2AssetsAssetIdStateStoreKeyQueryKey(
  params: Parameters<typeof client.api.v2.assets>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']>[0],
) {
  return ['api', '/api/v2/assets/{asset_id}/state-store/{key}', params, params2] as const
}

export function getApiV2AssetsAssetIdStateStoreKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AssetsAssetIdStateStoreKeyQueryKey>
  >({
    queryKey: getApiV2AssetsAssetIdStateStoreKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .assets(params)
        ['state-store'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AssetsAssetIdStateStoreKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AssetsAssetIdStateStoreKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AssetsAssetIdStateStoreKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AssetsAssetIdStateStoreKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AssetsAssetIdStateStoreKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AssetsAssetIdStateStoreKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2AssetsAssetIdStateStoreKeyMutationKey() {
  return ['api', '/api/v2/assets/{asset_id}/state-store/{key}', 'PUT'] as const
}

export function getPutApiV2AssetsAssetIdStateStoreKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AssetsAssetIdStateStoreKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .assets(params)
        ['state-store'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AssetsAssetIdStateStoreKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['put']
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
  const mutationDefaults = getPutApiV2AssetsAssetIdStateStoreKeyMutationOptions<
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

export function getDeleteApiV2AssetsAssetIdStateStoreKeyMutationKey() {
  return ['api', '/api/v2/assets/{asset_id}/state-store/{key}', 'DELETE'] as const
}

export function getDeleteApiV2AssetsAssetIdStateStoreKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2AssetsAssetIdStateStoreKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .assets(params)
        ['state-store'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2AssetsAssetIdStateStoreKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.assets>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.assets>['state-store']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.assets>['state-store']>['delete']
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
  const mutationDefaults = getDeleteApiV2AssetsAssetIdStateStoreKeyMutationOptions<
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

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['state-store']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/state-store',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['state-store']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['state-store']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['state-store']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        ['state-store'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStore<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['state-store']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['state-store']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['state-store']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['state-store']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreQueryOptions<TData, TError>(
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

export function useSuspenseApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStore<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['state-store']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['state-store']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['state-store']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['state-store']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreQueryOptions<TData, TError>(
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

export function getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreMutationKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/state-store',
    'DELETE',
  ] as const
}

export function getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['state-store']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['state-store']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['state-store']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        ['state-store'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['state-store']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['state-store']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']['delete']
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
    getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreMutationOptions<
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

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['state-store']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['state-store']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/state-store/{key}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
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
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['state-store']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['state-store']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        ['state-store'](params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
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
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['state-store']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['state-store']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['state-store']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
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
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['state-store']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['state-store']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['state-store']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyMutationKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/state-store/{key}',
    'PUT',
  ] as const
}

export function getPutApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['state-store']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        ['state-store'](params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['state-store']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['state-store']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['state-store']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['state-store']
            >['put']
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
    getPutApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyMutationKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/state-store/{key}',
    'DELETE',
  ] as const
}

export function getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['state-store']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        ['state-store'](params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['state-store']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['state-store']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['state-store']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['state-store']
            >['delete']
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
    getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyMutationKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/state-store/{key}',
    'PATCH',
  ] as const
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['state-store']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['state-store']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        ['state-store'](params4)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['state-store']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['state-store']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['state-store']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['state-store']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['state-store']
            >['patch']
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
    getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['xcomEntries']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/xcomEntries/{xcom_key}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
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
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['xcomEntries']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['xcomEntries']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .xcomEntries(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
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
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['xcomEntries']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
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
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['xcomEntries']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyMutationKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/xcomEntries/{xcom_key}',
    'DELETE',
  ] as const
}

export function getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['xcomEntries']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .xcomEntries(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['xcomEntries']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['xcomEntries']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['xcomEntries']
            >['delete']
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
    getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyMutationKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/xcomEntries/{xcom_key}',
    'PATCH',
  ] as const
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['xcomEntries']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .xcomEntries(params4)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['xcomEntries']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['xcomEntries']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['xcomEntries']
            >['patch']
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
    getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/xcomEntries',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['xcomEntries']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .xcomEntries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['xcomEntries']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['xcomEntries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesQueryOptions<TData, TError>(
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

export function useSuspenseApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['xcomEntries']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['xcomEntries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesQueryOptions<TData, TError>(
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

export function getPostApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesMutationKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/xcomEntries',
    'POST',
  ] as const
}

export function getPostApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['xcomEntries']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .xcomEntries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['xcomEntries']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['xcomEntries']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['xcomEntries']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['xcomEntries']['post']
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
    getPostApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesMutationOptions<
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

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdQueryOptions<TData, TError>(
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

export function useSuspenseApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdQueryOptions<TData, TError>(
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

export function getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMutationKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}',
    'DELETE',
  ] as const
}

export function getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['delete']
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
  const mutationDefaults = getDeleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMutationOptions<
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

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMutationKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}',
    'PATCH',
  ] as const
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['patch']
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
  const mutationDefaults = getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMutationOptions<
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

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['listMapped']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/listMapped',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['listMapped']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['listMapped']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['listMapped']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['listMapped']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .listMapped.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMapped<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['listMapped']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['listMapped']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['listMapped']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['listMapped']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedQueryOptions<TData, TError>(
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

export function useSuspenseApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMapped<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['listMapped']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['listMapped']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['listMapped']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['listMapped']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedQueryOptions<TData, TError>(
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

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependenciesQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['dependencies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/dependencies',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependenciesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['dependencies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['dependencies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['dependencies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['dependencies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependenciesQueryKey
    >
  >({
    queryKey: getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependenciesQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)(params4)
        .dependencies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependencies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['dependencies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['dependencies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['dependencies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependenciesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
      >['dependencies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependenciesQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependencies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['dependencies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['dependencies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['dependencies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependenciesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
      >['dependencies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependenciesQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependenciesQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['dependencies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/dependencies',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependenciesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['dependencies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['dependencies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['dependencies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['dependencies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependenciesQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependenciesQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .dependencies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependencies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['dependencies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['dependencies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['dependencies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['dependencies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependenciesQueryOptions<TData, TError>(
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

export function useSuspenseApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependencies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['dependencies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['dependencies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['dependencies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['dependencies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependenciesQueryOptions<TData, TError>(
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

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['tries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/tries',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['tries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['tries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['tries']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['tries']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .tries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTries<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['tries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['tries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['tries']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['tries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesQueryOptions<TData, TError>(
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

export function useSuspenseApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTries<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['tries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['tries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['tries']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['tries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesQueryOptions<TData, TError>(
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

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['tries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/tries',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['tries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['tries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['tries']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['tries']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)(params4)
        .tries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTries<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['tries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['tries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['tries']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
      >['tries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTries<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['tries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['tries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['tries']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
      >['tries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexMutationKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}',
    'PATCH',
  ] as const
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)(params4)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['patch']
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
    getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunIdTaskInstances<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdDagRunsDagRunIdTaskInstances<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesMutationKey() {
  return ['api', '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances', 'PATCH'] as const
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2DagsDagIdDagRunsDagRunIdTaskInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']['patch']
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
  const mutationDefaults = getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesMutationOptions<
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

export function getPostApiV2DagsDagIdDagRunsDagRunIdTaskInstancesListMutationKey() {
  return ['api', '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/list', 'POST'] as const
}

export function getPostApiV2DagsDagIdDagRunsDagRunIdTaskInstancesListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v2.dags>['dagRuns']
        >['taskInstances']['list']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v2.dags>['dagRuns']
          >['taskInstances']['list']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v2.dags>['dagRuns']
        >['taskInstances']['list']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v2.dags>['dagRuns']
        >['taskInstances']['list']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2DagsDagIdDagRunsDagRunIdTaskInstancesListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2DagsDagIdDagRunsDagRunIdTaskInstancesList<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v2.dags>['dagRuns']
        >['taskInstances']['list']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v2.dags>['dagRuns']
              >['taskInstances']['list']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v2.dags>['dagRuns']
            >['taskInstances']['list']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v2.dags>['dagRuns']
            >['taskInstances']['list']['post']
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
  const mutationDefaults = getPostApiV2DagsDagIdDagRunsDagRunIdTaskInstancesListMutationOptions<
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

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumberQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['tries']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['tries']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/tries/{task_try_number}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumberQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['tries']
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
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['tries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['tries']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['tries']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['tries']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumberQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumberQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .tries(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumber<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['tries']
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
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['tries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['tries']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['tries']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumberQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['tries']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumberQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumber<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['tries']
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
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['tries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['tries']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['tries']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumberQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['tries']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumberQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumberQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['tries']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
      >['tries']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/tries/{task_try_number}',
    params,
    params2,
    params3,
    params4,
    params5,
    keyArgs,
  ] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumberQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['tries']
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['tries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['tries']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
      >['tries']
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['tries']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumberQueryKey
    >
  >({
    queryKey: getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumberQueryKey(
      params,
      params2,
      params3,
      params4,
      params5,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)(params4)
        .tries(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumber<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['tries']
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['tries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['tries']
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
                    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                  >
                >['tries']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumberQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['tries']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumberQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumber<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['tries']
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['tries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['tries']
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
                    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                  >
                >['tries']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumberQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['tries']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumberQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV2DagsDagIdClearTaskInstancesMutationKey() {
  return ['api', '/api/v2/dags/{dag_id}/clearTaskInstances', 'POST'] as const
}

export function getPostApiV2DagsDagIdClearTaskInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.dags>['clearTaskInstances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.dags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['clearTaskInstances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.dags>['clearTaskInstances']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.dags>['clearTaskInstances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2DagsDagIdClearTaskInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .clearTaskInstances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2DagsDagIdClearTaskInstances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.dags>['clearTaskInstances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['clearTaskInstances']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.dags>['clearTaskInstances']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.dags>['clearTaskInstances']['post']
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
  const mutationDefaults = getPostApiV2DagsDagIdClearTaskInstancesMutationOptions<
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

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdMutationKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskGroupInstances/{group_id}',
    'PATCH',
  ] as const
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskGroupInstances(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
            >['patch']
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
    getPatchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdMutationOptions<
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

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRunMutationKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskGroupInstances/{group_id}/dry_run',
    'PATCH',
  ] as const
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
        >['dry_run']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
          >['dry_run']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
        >['dry_run']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
        >['dry_run']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskGroupInstances(params3)
        .dry_run.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
        >['dry_run']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
              >['dry_run']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
            >['dry_run']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskGroupInstances']
            >['dry_run']['patch']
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
    getPatchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRunMutationOptions<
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

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRunMutationKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/dry_run',
    'PATCH',
  ] as const
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['dry_run']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['dry_run']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['dry_run']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['dry_run']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)(params4)
        .dry_run.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['dry_run']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['dry_run']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['dry_run']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['dry_run']['patch']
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
    getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRunMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRunMutationKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/dry_run',
    'PATCH',
  ] as const
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['dry_run']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['dry_run']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['dry_run']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['dry_run']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .dry_run.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['dry_run']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >['dry_run']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['dry_run']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['dry_run']['patch']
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
    getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRunMutationOptions<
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

export function getApiV2DagsDagIdTasksQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.dags>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dags/{dag_id}/tasks', params, keyArgs] as const
}

export function getApiV2DagsDagIdTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.dags>['tasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdTasksQueryKey>
  >({
    queryKey: getApiV2DagsDagIdTasksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdTasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdTasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2DagsDagIdTasksTaskIdQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['tasks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dags/{dag_id}/tasks/{task_id}', params, params2, keyArgs] as const
}

export function getApiV2DagsDagIdTasksTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['tasks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdTasksTaskIdQueryKey>
  >({
    queryKey: getApiV2DagsDagIdTasksTaskIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .tasks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdTasksTaskIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['tasks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdTasksTaskIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2TriggersQueryKey(
  options?: Parameters<typeof client.api.v2.triggers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/triggers', keyArgs] as const
}

export function getApiV2TriggersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.triggers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.triggers.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.triggers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.triggers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2TriggersQueryKey>
  >({
    queryKey: getApiV2TriggersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.triggers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Triggers<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.triggers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.triggers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.triggers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TriggersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.triggers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2TriggersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Triggers<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.triggers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.triggers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.triggers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TriggersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.triggers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2TriggersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2TriggersTriggerIdQueryKey(
  params: Parameters<typeof client.api.v2.triggers>[0],
) {
  return ['api', '/api/v2/triggers/{trigger_id}', params] as const
}

export function getApiV2TriggersTriggerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.triggers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.triggers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.triggers>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.triggers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.triggers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2TriggersTriggerIdQueryKey>
  >({
    queryKey: getApiV2TriggersTriggerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .triggers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2TriggersTriggerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.triggers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.triggers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.triggers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.triggers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TriggersTriggerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.triggers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2TriggersTriggerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2TriggersTriggerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.triggers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.triggers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.triggers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.triggers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TriggersTriggerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.triggers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2TriggersTriggerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2VariablesVariableKeyQueryKey(
  params: Parameters<typeof client.api.v2.variables>[0],
) {
  return ['api', '/api/v2/variables/{variable_key}', params] as const
}

export function getApiV2VariablesVariableKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.variables>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.variables>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2VariablesVariableKeyQueryKey>
  >({
    queryKey: getApiV2VariablesVariableKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .variables(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2VariablesVariableKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.variables>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VariablesVariableKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.variables>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2VariablesVariableKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2VariablesVariableKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.variables>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VariablesVariableKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.variables>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2VariablesVariableKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV2VariablesVariableKeyMutationKey() {
  return ['api', '/api/v2/variables/{variable_key}', 'DELETE'] as const
}

export function getDeleteApiV2VariablesVariableKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.variables>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.variables>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.variables>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2VariablesVariableKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.variables(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2VariablesVariableKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.variables>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.variables>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.variables>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2VariablesVariableKeyMutationOptions<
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

export function getPatchApiV2VariablesVariableKeyMutationKey() {
  return ['api', '/api/v2/variables/{variable_key}', 'PATCH'] as const
}

export function getPatchApiV2VariablesVariableKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.variables>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.variables>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.variables>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV2VariablesVariableKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.variables(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2VariablesVariableKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.variables>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.variables>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.variables>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.variables>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV2VariablesVariableKeyMutationOptions<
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

export function getApiV2VariablesQueryKey(
  options?: Parameters<typeof client.api.v2.variables.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/variables', keyArgs] as const
}

export function getApiV2VariablesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.variables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.variables.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.variables.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.variables.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2VariablesQueryKey>
  >({
    queryKey: getApiV2VariablesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.variables.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Variables<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.variables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.variables.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.variables.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.variables.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2VariablesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Variables<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.variables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.variables.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.variables.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.variables.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2VariablesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2VariablesMutationKey() {
  return ['api', '/api/v2/variables', 'POST'] as const
}

export function getPostApiV2VariablesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.variables.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.variables.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.variables.post>[0]
      options?: Parameters<typeof client.api.v2.variables.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2VariablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.variables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Variables<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.variables.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.variables.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.variables.post>[0]
          options?: Parameters<typeof client.api.v2.variables.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2VariablesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV2VariablesMutationKey() {
  return ['api', '/api/v2/variables', 'PATCH'] as const
}

export function getPatchApiV2VariablesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.variables.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.variables.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.variables.patch>[0]
      options?: Parameters<typeof client.api.v2.variables.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV2VariablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.variables.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2Variables<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.variables.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.variables.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.variables.patch>[0]
          options?: Parameters<typeof client.api.v2.variables.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV2VariablesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumberQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['logs']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['logs']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/logs/{try_number}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumberQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['logs']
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
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['logs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['logs']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['logs']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['logs']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumberQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumberQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .logs(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumber<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['logs']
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
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['logs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['logs']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['logs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['logs']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumberQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumber<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['logs']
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
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['logs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['logs']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['logs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['logs']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumberQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumberQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['externalLogUrl']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['externalLogUrl']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/externalLogUrl/{try_number}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumberQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['externalLogUrl']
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
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['externalLogUrl']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['externalLogUrl']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
      >['externalLogUrl']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >['externalLogUrl']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumberQueryKey
    >
  >({
    queryKey: getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumberQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)
        .externalLogUrl(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumber<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['externalLogUrl']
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
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['externalLogUrl']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['externalLogUrl']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['externalLogUrl']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumberQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['externalLogUrl']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumberQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumber<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['externalLogUrl']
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
            ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
          >['externalLogUrl']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
    >['externalLogUrl']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >['externalLogUrl']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumberQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
        >['externalLogUrl']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumberQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2ParseDagFileFileTokenMutationKey() {
  return ['api', '/api/v2/parseDagFile/{file_token}', 'PUT'] as const
}

export function getPutApiV2ParseDagFileFileTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.parseDagFile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.parseDagFile>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.parseDagFile>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.parseDagFile>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.parseDagFile>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ParseDagFileFileTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.parseDagFile(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ParseDagFileFileToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.parseDagFile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.parseDagFile>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.parseDagFile>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.parseDagFile>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.parseDagFile>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2ParseDagFileFileTokenMutationOptions<TError, TOnMutateResult>(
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

export function getApiV2DagTagsQueryKey(options?: Parameters<typeof client.api.v2.dagTags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dagTags', keyArgs] as const
}

export function getApiV2DagTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.dagTags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dagTags.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.dagTags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.dagTags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagTagsQueryKey>
  >({
    queryKey: getApiV2DagTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.dagTags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagTags<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.dagTags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dagTags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.dagTags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.dagTags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2DagTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2DagTags<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.dagTags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.dagTags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.dagTags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.dagTags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2DagTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2DagsDagIdDagVersionsDiffQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  options: Parameters<ReturnType<typeof client.api.v2.dags>['dagVersions']['diff']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dags/{dag_id}/dagVersions/diff', params, keyArgs] as const
}

export function getApiV2DagsDagIdDagVersionsDiffQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['diff']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['diff']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options: Parameters<ReturnType<typeof client.api.v2.dags>['dagVersions']['diff']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['diff']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDagVersionsDiffQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDagVersionsDiffQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagVersions.diff.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagVersionsDiff<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['diff']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['diff']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['diff']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagVersionsDiffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v2.dags>['dagVersions']['diff']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV2DagsDagIdDagVersionsDiffQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdDagVersionsDiff<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['diff']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['diff']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['diff']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagVersionsDiffQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v2.dags>['dagVersions']['diff']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagVersionsDiffQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2DagsDagIdDagVersionsVersionNumberQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagVersions']>[0],
) {
  return ['api', '/api/v2/dags/{dag_id}/dagVersions/{version_number}', params, params2] as const
}

export function getApiV2DagsDagIdDagVersionsVersionNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagVersions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDagVersionsVersionNumberQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDagVersionsVersionNumberQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagVersions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagVersionsVersionNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagVersions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagVersionsVersionNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagVersionsVersionNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdDagVersionsVersionNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagVersions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagVersionsVersionNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagVersionsVersionNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2DagsDagIdDagVersionsQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/dags/{dag_id}/dagVersions', params, keyArgs] as const
}

export function getApiV2DagsDagIdDagVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagVersions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDagVersionsQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDagVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagVersions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdDagVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.dags>['dagVersions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.dags>['dagVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['hitlDetails']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/hitlDetails',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['hitlDetails']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['hitlDetails']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['hitlDetails']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['hitlDetails']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsQueryKey
    >
  >({
    queryKey: getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)(params4)
        .hitlDetails.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['hitlDetails']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['hitlDetails']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['hitlDetails']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
      >['hitlDetails']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['hitlDetails']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['hitlDetails']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['hitlDetails']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
      >['hitlDetails']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsMutationKey() {
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/hitlDetails',
    'PATCH',
  ] as const
}

export function getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['hitlDetails']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['hitlDetails']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['hitlDetails']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['hitlDetails']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)(params4)
        .hitlDetails.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['hitlDetails']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                >
              >['hitlDetails']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['hitlDetails']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['hitlDetails']['patch']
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
    getPatchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumberQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['hitlDetails']['tries']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
      >['hitlDetails']['tries']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/{map_index}/hitlDetails/tries/{try_number}',
    params,
    params2,
    params3,
    params4,
    params5,
    keyArgs,
  ] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumberQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['hitlDetails']['tries']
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['hitlDetails']['tries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['hitlDetails']['tries']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
      >['hitlDetails']['tries']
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
                ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
              >
            >['hitlDetails']['tries']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumberQueryKey
    >
  >({
    queryKey:
      getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumberQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .taskInstances(params3)(params4)
        .hitlDetails.tries(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumber<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['hitlDetails']['tries']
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['hitlDetails']['tries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['hitlDetails']['tries']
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
                    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                  >
                >['hitlDetails']['tries']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumberQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['hitlDetails']['tries']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumberQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumber<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['hitlDetails']['tries']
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
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
            >
          >['hitlDetails']['tries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
    >['hitlDetails']['tries']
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
                    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']
                  >
                >['hitlDetails']['tries']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumberQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['taskInstances']>
        >['hitlDetails']['tries']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumberQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2DagsDagIdDagRunsDagRunIdHitlDetailsQueryKey(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['hitlDetails']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/dags/{dag_id}/dagRuns/{dag_run_id}/hitlDetails',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV2DagsDagIdDagRunsDagRunIdHitlDetailsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['hitlDetails']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['hitlDetails']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['hitlDetails']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['hitlDetails']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdHitlDetailsQueryKey>
  >({
    queryKey: getApiV2DagsDagIdDagRunsDagRunIdHitlDetailsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .dags(params)
        .dagRuns(params2)
        .hitlDetails.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DagsDagIdDagRunsDagRunIdHitlDetails<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['hitlDetails']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['hitlDetails']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['hitlDetails']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdHitlDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['hitlDetails']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdHitlDetailsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DagsDagIdDagRunsDagRunIdHitlDetails<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['hitlDetails']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['hitlDetails']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.dags>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.dags>['dagRuns']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['hitlDetails']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DagsDagIdDagRunsDagRunIdHitlDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.dags>['dagRuns']>['hitlDetails']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DagsDagIdDagRunsDagRunIdHitlDetailsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2MonitorHealthQueryKey() {
  return ['api', '/api/v2/monitor/health'] as const
}

export function getApiV2MonitorHealthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.monitor.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.monitor.health.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.monitor.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.monitor.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2MonitorHealthQueryKey>
  >({
    queryKey: getApiV2MonitorHealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.monitor.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2MonitorHealth<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.monitor.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.monitor.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.monitor.health.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MonitorHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.monitor.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2MonitorHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2MonitorHealth<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.monitor.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.monitor.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.monitor.health.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MonitorHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.monitor.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2MonitorHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2VersionQueryKey() {
  return ['api', '/api/v2/version'] as const
}

export function getApiV2VersionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.version.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2VersionQueryKey>
  >({
    queryKey: getApiV2VersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Version<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2VersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Version<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2VersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2AuthLoginQueryKey(
  options?: Parameters<typeof client.api.v2.auth.login.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/auth/login', keyArgs] as const
}

export function getApiV2AuthLoginQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.auth.login.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.auth.login.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.auth.login.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.auth.login.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AuthLoginQueryKey>
  >({
    queryKey: getApiV2AuthLoginQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.auth.login.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AuthLogin<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.auth.login.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.auth.login.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.auth.login.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.auth.login.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2AuthLoginQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2AuthLogin<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.auth.login.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.auth.login.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.auth.login.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.auth.login.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2AuthLoginQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2AuthCliMetadataQueryKey() {
  return ['api', '/api/v2/auth/cli/metadata'] as const
}

export function getApiV2AuthCliMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.auth.cli.metadata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.auth.cli.metadata.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.auth.cli.metadata.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.auth.cli.metadata.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AuthCliMetadataQueryKey>
  >({
    queryKey: getApiV2AuthCliMetadataQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.auth.cli.metadata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AuthCliMetadata<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.auth.cli.metadata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.auth.cli.metadata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.auth.cli.metadata.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthCliMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.auth.cli.metadata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2AuthCliMetadataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2AuthCliMetadata<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.auth.cli.metadata.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.auth.cli.metadata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.auth.cli.metadata.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthCliMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.auth.cli.metadata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2AuthCliMetadataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2AuthLogoutQueryKey() {
  return ['api', '/api/v2/auth/logout'] as const
}

export function getApiV2AuthLogoutQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.auth.logout.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.auth.logout.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.auth.logout.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.auth.logout.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AuthLogoutQueryKey>
  >({
    queryKey: getApiV2AuthLogoutQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.auth.logout.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AuthLogout<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.auth.logout.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.auth.logout.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.auth.logout.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthLogoutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.auth.logout.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2AuthLogoutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2AuthLogout<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.auth.logout.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.auth.logout.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.auth.logout.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthLogoutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.auth.logout.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2AuthLogoutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
