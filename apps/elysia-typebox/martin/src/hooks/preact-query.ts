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

export function getCacheKey() {
  return ['cache'] as const
}

export function getCatalogKey() {
  return ['catalog'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getOgcKey() {
  return ['ogc'] as const
}

export function getStyleKey() {
  return ['style'] as const
}

export function getSourceIdsKey() {
  return ['{source_ids}'] as const
}

export function getSourceIdsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{source_ids}', '/{source_ids}', params] as const
}

export function getSourceIdsQueryOptions<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(params: Parameters<typeof client>[0], options?: Parameters<ReturnType<typeof client>['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSourceIdsQueryKey>
  >({
    queryKey: getSourceIdsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSourceIds<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSourceIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSourceIdsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSourceIds<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSourceIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSourceIdsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSourceIdsZXYQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>>[0],
) {
  return ['{source_ids}', '/{source_ids}/{z}/{x}/{y}', params, params2, params3, params4] as const
}

export function getSourceIdsZXYQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSourceIdsZXYQueryKey>
  >({
    queryKey: getSourceIdsZXYQueryKey(params, params2, params3, params4),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)(params3)(params4).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSourceIdsZXY<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSourceIdsZXYQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSourceIdsZXYQueryOptions<TData, TError>(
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

export function useSuspenseSourceIdsZXY<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSourceIdsZXYQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSourceIdsZXYQueryOptions<TData, TError>(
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

export function getDeleteCacheSourceIdMutationKey() {
  return ['cache', '/cache/{source_id}', 'DELETE'] as const
}

export function getDeleteCacheSourceIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cache>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cache>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cache>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cache>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.cache>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCacheSourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cache(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCacheSourceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cache>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cache>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cache>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.cache>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.cache>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCacheSourceIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCatalogQueryKey() {
  return ['catalog', '/catalog'] as const
}

export function getCatalogQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.catalog.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalog.get>>['error'], null>,
>(options?: Parameters<typeof client.catalog.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.catalog.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogQueryKey>
  >({
    queryKey: getCatalogQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalog.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCatalog<
  TData = Extract<Awaited<ReturnType<typeof client.catalog.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalog.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.catalog.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalog.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCatalogQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCatalog<
  TData = Extract<Awaited<ReturnType<typeof client.catalog.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalog.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.catalog.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalog.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCatalogQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getOgcQueryKey() {
  return ['ogc', '/ogc'] as const
}

export function getOgcQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.get>>['error'], null>,
>(options?: Parameters<typeof client.ogc.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ogc.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOgcQueryKey>
  >({
    queryKey: getOgcQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ogc.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOgc<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ogc.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOgcQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOgcQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOgc<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ogc.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOgcQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOgcQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOgcApiQueryKey() {
  return ['ogc', '/ogc/api'] as const
}

export function getOgcApiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.api.get>>['error'], null>,
>(options?: Parameters<typeof client.ogc.api.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ogc.api.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOgcApiQueryKey>
  >({
    queryKey: getOgcApiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ogc.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOgcApi<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ogc.api.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOgcApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOgcApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOgcApi<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ogc.api.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOgcApiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOgcApiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOgcCollectionsQueryKey() {
  return ['ogc', '/ogc/collections'] as const
}

export function getOgcCollectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.collections.get>>['error'], null>,
>(options?: Parameters<typeof client.ogc.collections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ogc.collections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOgcCollectionsQueryKey>
  >({
    queryKey: getOgcCollectionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ogc.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOgcCollections<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ogc.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOgcCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOgcCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOgcCollections<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ogc.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOgcCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOgcCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOgcCollectionsCollectionIdQueryKey(
  params: Parameters<typeof client.ogc.collections>[0],
) {
  return ['ogc', '/ogc/collections/{collection_id}', params] as const
}

export function getOgcCollectionsCollectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.collections>[0],
  options?: Parameters<ReturnType<typeof client.ogc.collections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOgcCollectionsCollectionIdQueryKey>
  >({
    queryKey: getOgcCollectionsCollectionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ogc
        .collections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOgcCollectionsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOgcCollectionsCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOgcCollectionsCollectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOgcCollectionsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOgcCollectionsCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOgcCollectionsCollectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOgcCollectionsCollectionIdMapQueryKey(
  params: Parameters<typeof client.ogc.collections>[0],
  options?: Parameters<ReturnType<typeof client.ogc.collections>['map']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ogc', '/ogc/collections/{collection_id}/map', params, keyArgs] as const
}

export function getOgcCollectionsCollectionIdMapQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['map']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['map']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.collections>[0],
  options?: Parameters<ReturnType<typeof client.ogc.collections>['map']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['map']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOgcCollectionsCollectionIdMapQueryKey>
  >({
    queryKey: getOgcCollectionsCollectionIdMapQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ogc
        .collections(params)
        .map.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOgcCollectionsCollectionIdMap<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['map']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['map']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['map']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOgcCollectionsCollectionIdMapQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.collections>['map']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOgcCollectionsCollectionIdMapQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOgcCollectionsCollectionIdMap<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['map']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['map']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['map']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOgcCollectionsCollectionIdMapQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.collections>['map']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOgcCollectionsCollectionIdMapQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOgcCollectionsCollectionIdTilesQueryKey(
  params: Parameters<typeof client.ogc.collections>[0],
) {
  return ['ogc', '/ogc/collections/{collection_id}/tiles', params] as const
}

export function getOgcCollectionsCollectionIdTilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.collections>[0],
  options?: Parameters<ReturnType<typeof client.ogc.collections>['tiles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOgcCollectionsCollectionIdTilesQueryKey>
  >({
    queryKey: getOgcCollectionsCollectionIdTilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ogc
        .collections(params)
        .tiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOgcCollectionsCollectionIdTiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOgcCollectionsCollectionIdTilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.collections>['tiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOgcCollectionsCollectionIdTilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOgcCollectionsCollectionIdTiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOgcCollectionsCollectionIdTilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.collections>['tiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOgcCollectionsCollectionIdTilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOgcCollectionsCollectionIdTilesTileMatrixSetIdQueryKey(
  params: Parameters<typeof client.ogc.collections>[0],
  params2: Parameters<ReturnType<typeof client.ogc.collections>['tiles']>[0],
) {
  return [
    'ogc',
    '/ogc/collections/{collection_id}/tiles/{tile_matrix_set_id}',
    params,
    params2,
  ] as const
}

export function getOgcCollectionsCollectionIdTilesTileMatrixSetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.collections>[0],
  params2: Parameters<ReturnType<typeof client.ogc.collections>['tiles']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOgcCollectionsCollectionIdTilesTileMatrixSetIdQueryKey>
  >({
    queryKey: getOgcCollectionsCollectionIdTilesTileMatrixSetIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ogc
        .collections(params)
        .tiles(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOgcCollectionsCollectionIdTilesTileMatrixSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.collections>[0],
  params2: Parameters<ReturnType<typeof client.ogc.collections>['tiles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOgcCollectionsCollectionIdTilesTileMatrixSetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOgcCollectionsCollectionIdTilesTileMatrixSetIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOgcCollectionsCollectionIdTilesTileMatrixSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.collections>[0],
  params2: Parameters<ReturnType<typeof client.ogc.collections>['tiles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOgcCollectionsCollectionIdTilesTileMatrixSetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOgcCollectionsCollectionIdTilesTileMatrixSetIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey(
  params: Parameters<typeof client.ogc.collections>[0],
  params2: Parameters<ReturnType<typeof client.ogc.collections>['tiles']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>>
  >[0],
) {
  return [
    'ogc',
    '/ogc/collections/{collection_id}/tiles/{tile_matrix_set_id}/{tile_matrix}/{tile_row}/{tile_col}',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.collections>[0],
  params2: Parameters<ReturnType<typeof client.ogc.collections>['tiles']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey
    >
  >({
    queryKey: getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey(
      params,
      params2,
      params3,
      params4,
      params5,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ogc
        .collections(params)
        .tiles(params2)(params3)(params4)(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileCol<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.collections>[0],
  params2: Parameters<ReturnType<typeof client.ogc.collections>['tiles']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileCol<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.collections>[0],
  params2: Parameters<ReturnType<typeof client.ogc.collections>['tiles']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOgcConformanceQueryKey() {
  return ['ogc', '/ogc/conformance'] as const
}

export function getOgcConformanceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.conformance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.conformance.get>>['error'], null>,
>(options?: Parameters<typeof client.ogc.conformance.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ogc.conformance.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOgcConformanceQueryKey>
  >({
    queryKey: getOgcConformanceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ogc.conformance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOgcConformance<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.conformance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.conformance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ogc.conformance.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOgcConformanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.conformance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOgcConformanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOgcConformance<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.conformance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.conformance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ogc.conformance.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOgcConformanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.conformance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOgcConformanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOgcMapQueryKey(options?: Parameters<typeof client.ogc.map.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ogc', '/ogc/map', keyArgs] as const
}

export function getOgcMapQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.map.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.map.get>>['error'], null>,
>(options?: Parameters<typeof client.ogc.map.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ogc.map.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOgcMapQueryKey>
  >({
    queryKey: getOgcMapQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ogc.map.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOgcMap<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.map.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.map.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ogc.map.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOgcMapQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.map.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOgcMapQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOgcMap<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.map.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.map.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ogc.map.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOgcMapQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.map.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOgcMapQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOgcMapTilesQueryKey() {
  return ['ogc', '/ogc/map/tiles'] as const
}

export function getOgcMapTilesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.map.tiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.map.tiles.get>>['error'], null>,
>(options?: Parameters<typeof client.ogc.map.tiles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ogc.map.tiles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOgcMapTilesQueryKey>
  >({
    queryKey: getOgcMapTilesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ogc.map.tiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOgcMapTiles<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.map.tiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.map.tiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ogc.map.tiles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOgcMapTilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.map.tiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOgcMapTilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOgcMapTiles<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.map.tiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.map.tiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ogc.map.tiles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOgcMapTilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.map.tiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOgcMapTilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOgcMapTilesTileMatrixSetIdQueryKey(
  params: Parameters<typeof client.ogc.map.tiles>[0],
) {
  return ['ogc', '/ogc/map/tiles/{tile_matrix_set_id}', params] as const
}

export function getOgcMapTilesTileMatrixSetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.map.tiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.map.tiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.map.tiles>[0],
  options?: Parameters<ReturnType<typeof client.ogc.map.tiles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ogc.map.tiles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOgcMapTilesTileMatrixSetIdQueryKey>
  >({
    queryKey: getOgcMapTilesTileMatrixSetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ogc.map
        .tiles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOgcMapTilesTileMatrixSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.map.tiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.map.tiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.map.tiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ogc.map.tiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOgcMapTilesTileMatrixSetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.map.tiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOgcMapTilesTileMatrixSetIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOgcMapTilesTileMatrixSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.map.tiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.map.tiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.map.tiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ogc.map.tiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOgcMapTilesTileMatrixSetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.map.tiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOgcMapTilesTileMatrixSetIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey(
  params: Parameters<typeof client.ogc.map.tiles>[0],
  params2: Parameters<ReturnType<typeof client.ogc.map.tiles>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>[0],
) {
  return [
    'ogc',
    '/ogc/map/tiles/{tile_matrix_set_id}/{tile_matrix}/{tile_row}/{tile_col}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.map.tiles>[0],
  params2: Parameters<ReturnType<typeof client.ogc.map.tiles>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey>
  >({
    queryKey: getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ogc.map
        .tiles(params)(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileCol<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.map.tiles>[0],
  params2: Parameters<ReturnType<typeof client.ogc.map.tiles>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryOptions<TData, TError>(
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

export function useSuspenseOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileCol<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.map.tiles>[0],
  params2: Parameters<ReturnType<typeof client.ogc.map.tiles>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryOptions<TData, TError>(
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

export function getOgcStylesQueryKey() {
  return ['ogc', '/ogc/styles'] as const
}

export function getOgcStylesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.styles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.styles.get>>['error'], null>,
>(options?: Parameters<typeof client.ogc.styles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ogc.styles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOgcStylesQueryKey>
  >({
    queryKey: getOgcStylesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ogc.styles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOgcStyles<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.styles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.styles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ogc.styles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOgcStylesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.styles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOgcStylesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOgcStyles<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.styles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.styles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ogc.styles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOgcStylesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.styles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOgcStylesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOgcStylesStyleIdQueryKey(params: Parameters<typeof client.ogc.styles>[0]) {
  return ['ogc', '/ogc/styles/{style_id}', params] as const
}

export function getOgcStylesStyleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ogc.styles>[0],
  options?: Parameters<ReturnType<typeof client.ogc.styles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOgcStylesStyleIdQueryKey>
  >({
    queryKey: getOgcStylesStyleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ogc
        .styles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOgcStylesStyleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ogc.styles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOgcStylesStyleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.styles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOgcStylesStyleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOgcStylesStyleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ogc.styles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOgcStylesStyleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.styles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOgcStylesStyleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOgcStylesStyleIdMapQueryKey(
  params: Parameters<typeof client.ogc.styles>[0],
  options?: Parameters<ReturnType<typeof client.ogc.styles>['map']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ogc', '/ogc/styles/{style_id}/map', params, keyArgs] as const
}

export function getOgcStylesStyleIdMapQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.styles>[0],
  options?: Parameters<ReturnType<typeof client.ogc.styles>['map']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOgcStylesStyleIdMapQueryKey>
  >({
    queryKey: getOgcStylesStyleIdMapQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ogc
        .styles(params)
        .map.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOgcStylesStyleIdMap<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.styles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOgcStylesStyleIdMapQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.styles>['map']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOgcStylesStyleIdMapQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOgcStylesStyleIdMap<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.styles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOgcStylesStyleIdMapQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.styles>['map']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOgcStylesStyleIdMapQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOgcStylesStyleIdMapTilesQueryKey(
  params: Parameters<typeof client.ogc.styles>[0],
) {
  return ['ogc', '/ogc/styles/{style_id}/map/tiles', params] as const
}

export function getOgcStylesStyleIdMapTilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.styles>[0],
  options?: Parameters<ReturnType<typeof client.ogc.styles>['map']['tiles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOgcStylesStyleIdMapTilesQueryKey>
  >({
    queryKey: getOgcStylesStyleIdMapTilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ogc
        .styles(params)
        .map.tiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOgcStylesStyleIdMapTiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.styles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOgcStylesStyleIdMapTilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.styles>['map']['tiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOgcStylesStyleIdMapTilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOgcStylesStyleIdMapTiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.styles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOgcStylesStyleIdMapTilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.styles>['map']['tiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOgcStylesStyleIdMapTilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOgcStylesStyleIdMapTilesTileMatrixSetIdQueryKey(
  params: Parameters<typeof client.ogc.styles>[0],
  params2: Parameters<ReturnType<typeof client.ogc.styles>['map']['tiles']>[0],
) {
  return ['ogc', '/ogc/styles/{style_id}/map/tiles/{tile_matrix_set_id}', params, params2] as const
}

export function getOgcStylesStyleIdMapTilesTileMatrixSetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.styles>[0],
  params2: Parameters<ReturnType<typeof client.ogc.styles>['map']['tiles']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOgcStylesStyleIdMapTilesTileMatrixSetIdQueryKey>
  >({
    queryKey: getOgcStylesStyleIdMapTilesTileMatrixSetIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ogc
        .styles(params)
        .map.tiles(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOgcStylesStyleIdMapTilesTileMatrixSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.styles>[0],
  params2: Parameters<ReturnType<typeof client.ogc.styles>['map']['tiles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOgcStylesStyleIdMapTilesTileMatrixSetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOgcStylesStyleIdMapTilesTileMatrixSetIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOgcStylesStyleIdMapTilesTileMatrixSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.styles>[0],
  params2: Parameters<ReturnType<typeof client.ogc.styles>['map']['tiles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOgcStylesStyleIdMapTilesTileMatrixSetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOgcStylesStyleIdMapTilesTileMatrixSetIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey(
  params: Parameters<typeof client.ogc.styles>[0],
  params2: Parameters<ReturnType<typeof client.ogc.styles>['map']['tiles']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>>
  >[0],
) {
  return [
    'ogc',
    '/ogc/styles/{style_id}/map/tiles/{tile_matrix_set_id}/{tile_matrix}/{tile_row}/{tile_col}',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.styles>[0],
  params2: Parameters<ReturnType<typeof client.ogc.styles>['map']['tiles']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey>
  >({
    queryKey: getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey(
      params,
      params2,
      params3,
      params4,
      params5,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ogc
        .styles(params)
        .map.tiles(params2)(params3)(params4)(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileCol<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.styles>[0],
  params2: Parameters<ReturnType<typeof client.ogc.styles>['map']['tiles']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileCol<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.styles>[0],
  params2: Parameters<ReturnType<typeof client.ogc.styles>['map']['tiles']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>
  >[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOgcTileMatrixSetsQueryKey() {
  return ['ogc', '/ogc/tileMatrixSets'] as const
}

export function getOgcTileMatrixSetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.ogc.tileMatrixSets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.tileMatrixSets.get>>['error'], null>,
>(options?: Parameters<typeof client.ogc.tileMatrixSets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ogc.tileMatrixSets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOgcTileMatrixSetsQueryKey>
  >({
    queryKey: getOgcTileMatrixSetsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ogc.tileMatrixSets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOgcTileMatrixSets<
  TData = Extract<
    Awaited<ReturnType<typeof client.ogc.tileMatrixSets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.tileMatrixSets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ogc.tileMatrixSets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOgcTileMatrixSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.tileMatrixSets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOgcTileMatrixSetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOgcTileMatrixSets<
  TData = Extract<
    Awaited<ReturnType<typeof client.ogc.tileMatrixSets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.tileMatrixSets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ogc.tileMatrixSets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOgcTileMatrixSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.tileMatrixSets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOgcTileMatrixSetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOgcTileMatrixSetsTileMatrixSetIdQueryKey(
  params: Parameters<typeof client.ogc.tileMatrixSets>[0],
) {
  return ['ogc', '/ogc/tileMatrixSets/{tile_matrix_set_id}', params] as const
}

export function getOgcTileMatrixSetsTileMatrixSetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.tileMatrixSets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.tileMatrixSets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.tileMatrixSets>[0],
  options?: Parameters<ReturnType<typeof client.ogc.tileMatrixSets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ogc.tileMatrixSets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOgcTileMatrixSetsTileMatrixSetIdQueryKey>
  >({
    queryKey: getOgcTileMatrixSetsTileMatrixSetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ogc
        .tileMatrixSets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOgcTileMatrixSetsTileMatrixSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.tileMatrixSets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.tileMatrixSets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.tileMatrixSets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ogc.tileMatrixSets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOgcTileMatrixSetsTileMatrixSetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.tileMatrixSets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOgcTileMatrixSetsTileMatrixSetIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOgcTileMatrixSetsTileMatrixSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.tileMatrixSets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.tileMatrixSets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ogc.tileMatrixSets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ogc.tileMatrixSets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOgcTileMatrixSetsTileMatrixSetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.tileMatrixSets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOgcTileMatrixSetsTileMatrixSetIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStyleStyleIdQueryKey(params: Parameters<typeof client.style>[0]) {
  return ['style', '/style/{style_id}', params] as const
}

export function getStyleStyleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.style>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.style>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.style>[0],
  options?: Parameters<ReturnType<typeof client.style>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.style>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStyleStyleIdQueryKey>
  >({
    queryKey: getStyleStyleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .style(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStyleStyleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.style>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.style>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.style>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.style>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStyleStyleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.style>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStyleStyleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStyleStyleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.style>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.style>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.style>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.style>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStyleStyleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.style>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStyleStyleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
