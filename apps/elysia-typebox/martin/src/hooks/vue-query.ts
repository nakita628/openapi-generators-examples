import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getSourceIdsQueryKey(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return ['{source_ids}', '/{source_ids}', toValue(params)] as const
}

export function getSourceIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['get']>[0],
) {
  return {
    queryKey: computed(() => getSourceIdsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSourceIds<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          ReturnType<typeof getSourceIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSourceIdsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSourceIdsZXYQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>>[0]>,
) {
  return [
    '{source_ids}',
    '/{source_ids}/{z}/{x}/{y}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getSourceIdsZXYQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>[0],
) {
  return {
    queryKey: computed(() => getSourceIdsZXYQueryKey(params, params2, params3, params4)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))(toValue(params3))(
        toValue(params4),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSourceIdsZXYQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSourceIdsZXYQueryKey(params, params2, params3, params4)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))(toValue(params3))(
          toValue(params4),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.cache>[0]>) {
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
      const { data, error } = await client.cache(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCacheSourceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cache>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cache>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCatalogQueryOptions(options?: Parameters<typeof client.catalog.get>[0]) {
  return {
    queryKey: getCatalogQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.catalog.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCatalog<
  TData = Extract<Awaited<ReturnType<typeof client.catalog.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalog.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.catalog.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.catalog.get>>, { error: null }>['data'],
          ReturnType<typeof getCatalogQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalog.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCatalogQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.catalog.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions(options?: Parameters<typeof client.health.get>[0]) {
  return {
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOgcQueryKey() {
  return ['ogc', '/ogc'] as const
}

export function getOgcQueryOptions(options?: Parameters<typeof client.ogc.get>[0]) {
  return {
    queryKey: getOgcQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ogc.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOgc<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ogc.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ogc.get>>, { error: null }>['data'],
          ReturnType<typeof getOgcQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOgcQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ogc.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOgcApiQueryKey() {
  return ['ogc', '/ogc/api'] as const
}

export function getOgcApiQueryOptions(options?: Parameters<typeof client.ogc.api.get>[0]) {
  return {
    queryKey: getOgcApiQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ogc.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOgcApi<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ogc.api.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ogc.api.get>>, { error: null }>['data'],
          ReturnType<typeof getOgcApiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOgcApiQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ogc.api.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOgcCollectionsQueryKey() {
  return ['ogc', '/ogc/collections'] as const
}

export function getOgcCollectionsQueryOptions(
  options?: Parameters<typeof client.ogc.collections.get>[0],
) {
  return {
    queryKey: getOgcCollectionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ogc.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOgcCollections<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ogc.collections.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ogc.collections.get>>, { error: null }>['data'],
          ReturnType<typeof getOgcCollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOgcCollectionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ogc.collections.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOgcCollectionsCollectionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.collections>[0]>,
) {
  return ['ogc', '/ogc/collections/{collection_id}', toValue(params)] as const
}

export function getOgcCollectionsCollectionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.ogc.collections>['get']>[0],
) {
  return {
    queryKey: computed(() => getOgcCollectionsCollectionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ogc
        .collections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOgcCollectionsCollectionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOgcCollectionsCollectionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ogc
          .collections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOgcCollectionsCollectionIdMapQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.ogc.collections>['map']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ogc', '/ogc/collections/{collection_id}/map', toValue(params), keyArgs] as const
}

export function getOgcCollectionsCollectionIdMapQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.ogc.collections>['map']['get']>[0],
) {
  return {
    queryKey: computed(() => getOgcCollectionsCollectionIdMapQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ogc
        .collections(toValue(params))
        .map.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['map']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['map']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOgcCollectionsCollectionIdMapQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOgcCollectionsCollectionIdMapQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ogc
          .collections(toValue(params))
          .map.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOgcCollectionsCollectionIdTilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.collections>[0]>,
) {
  return ['ogc', '/ogc/collections/{collection_id}/tiles', toValue(params)] as const
}

export function getOgcCollectionsCollectionIdTilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.ogc.collections>['tiles']['get']>[0],
) {
  return {
    queryKey: computed(() => getOgcCollectionsCollectionIdTilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ogc
        .collections(toValue(params))
        .tiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOgcCollectionsCollectionIdTilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOgcCollectionsCollectionIdTilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ogc
          .collections(toValue(params))
          .tiles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOgcCollectionsCollectionIdTilesTileMatrixSetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ogc.collections>['tiles']>[0]>,
) {
  return [
    'ogc',
    '/ogc/collections/{collection_id}/tiles/{tile_matrix_set_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOgcCollectionsCollectionIdTilesTileMatrixSetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ogc.collections>['tiles']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getOgcCollectionsCollectionIdTilesTileMatrixSetIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ogc
        .collections(toValue(params))
        .tiles(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ogc.collections>['tiles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOgcCollectionsCollectionIdTilesTileMatrixSetIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOgcCollectionsCollectionIdTilesTileMatrixSetIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ogc
          .collections(toValue(params))
          .tiles(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ogc.collections>['tiles']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>>
    >[0]
  >,
) {
  return [
    'ogc',
    '/ogc/collections/{collection_id}/tiles/{tile_matrix_set_id}/{tile_matrix}/{tile_row}/{tile_col}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
  ] as const
}

export function getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ogc.collections>['tiles']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>>
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>>
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ogc
        .collections(toValue(params))
        .tiles(toValue(params2))(toValue(params3))(toValue(params4))(toValue(params5))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ogc.collections>['tiles']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>>
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ogc
          .collections(toValue(params))
          .tiles(toValue(params2))(toValue(params3))(toValue(params4))(toValue(params5))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOgcConformanceQueryKey() {
  return ['ogc', '/ogc/conformance'] as const
}

export function getOgcConformanceQueryOptions(
  options?: Parameters<typeof client.ogc.conformance.get>[0],
) {
  return {
    queryKey: getOgcConformanceQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ogc.conformance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOgcConformance<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.conformance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.conformance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ogc.conformance.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ogc.conformance.get>>, { error: null }>['data'],
          ReturnType<typeof getOgcConformanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.conformance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOgcConformanceQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ogc.conformance.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOgcMapQueryKey(options?: Parameters<typeof client.ogc.map.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ogc', '/ogc/map', keyArgs] as const
}

export function getOgcMapQueryOptions(options?: Parameters<typeof client.ogc.map.get>[0]) {
  return {
    queryKey: getOgcMapQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ogc.map.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOgcMap<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.map.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.map.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ogc.map.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ogc.map.get>>, { error: null }>['data'],
          ReturnType<typeof getOgcMapQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.map.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOgcMapQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ogc.map.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOgcMapTilesQueryKey() {
  return ['ogc', '/ogc/map/tiles'] as const
}

export function getOgcMapTilesQueryOptions(
  options?: Parameters<typeof client.ogc.map.tiles.get>[0],
) {
  return {
    queryKey: getOgcMapTilesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ogc.map.tiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOgcMapTiles<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.map.tiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.map.tiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ogc.map.tiles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ogc.map.tiles.get>>, { error: null }>['data'],
          ReturnType<typeof getOgcMapTilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.map.tiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOgcMapTilesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ogc.map.tiles.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOgcMapTilesTileMatrixSetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.map.tiles>[0]>,
) {
  return ['ogc', '/ogc/map/tiles/{tile_matrix_set_id}', toValue(params)] as const
}

export function getOgcMapTilesTileMatrixSetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.map.tiles>[0]>,
  options?: Parameters<ReturnType<typeof client.ogc.map.tiles>['get']>[0],
) {
  return {
    queryKey: computed(() => getOgcMapTilesTileMatrixSetIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ogc.map
        .tiles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.map.tiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.map.tiles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.map.tiles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOgcMapTilesTileMatrixSetIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOgcMapTilesTileMatrixSetIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ogc.map
          .tiles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.map.tiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ogc.map.tiles>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>[0]
  >,
) {
  return [
    'ogc',
    '/ogc/map/tiles/{tile_matrix_set_id}/{tile_matrix}/{tile_row}/{tile_col}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.map.tiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ogc.map.tiles>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ogc.map
        .tiles(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.map.tiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ogc.map.tiles>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ogc.map
          .tiles(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOgcStylesQueryKey() {
  return ['ogc', '/ogc/styles'] as const
}

export function getOgcStylesQueryOptions(options?: Parameters<typeof client.ogc.styles.get>[0]) {
  return {
    queryKey: getOgcStylesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ogc.styles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOgcStyles<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.styles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.styles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ogc.styles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ogc.styles.get>>, { error: null }>['data'],
          ReturnType<typeof getOgcStylesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.styles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOgcStylesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ogc.styles.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOgcStylesStyleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.styles>[0]>,
) {
  return ['ogc', '/ogc/styles/{style_id}', toValue(params)] as const
}

export function getOgcStylesStyleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.styles>[0]>,
  options?: Parameters<ReturnType<typeof client.ogc.styles>['get']>[0],
) {
  return {
    queryKey: computed(() => getOgcStylesStyleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ogc
        .styles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOgcStylesStyleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.styles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOgcStylesStyleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.styles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOgcStylesStyleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ogc
          .styles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOgcStylesStyleIdMapQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.styles>[0]>,
  options?: Parameters<ReturnType<typeof client.ogc.styles>['map']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ogc', '/ogc/styles/{style_id}/map', toValue(params), keyArgs] as const
}

export function getOgcStylesStyleIdMapQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.styles>[0]>,
  options?: Parameters<ReturnType<typeof client.ogc.styles>['map']['get']>[0],
) {
  return {
    queryKey: computed(() => getOgcStylesStyleIdMapQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ogc
        .styles(toValue(params))
        .map.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.styles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOgcStylesStyleIdMapQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOgcStylesStyleIdMapQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ogc
          .styles(toValue(params))
          .map.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOgcStylesStyleIdMapTilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.styles>[0]>,
) {
  return ['ogc', '/ogc/styles/{style_id}/map/tiles', toValue(params)] as const
}

export function getOgcStylesStyleIdMapTilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.styles>[0]>,
  options?: Parameters<ReturnType<typeof client.ogc.styles>['map']['tiles']['get']>[0],
) {
  return {
    queryKey: computed(() => getOgcStylesStyleIdMapTilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ogc
        .styles(toValue(params))
        .map.tiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.styles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOgcStylesStyleIdMapTilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOgcStylesStyleIdMapTilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ogc
          .styles(toValue(params))
          .map.tiles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOgcStylesStyleIdMapTilesTileMatrixSetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.styles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ogc.styles>['map']['tiles']>[0]>,
) {
  return [
    'ogc',
    '/ogc/styles/{style_id}/map/tiles/{tile_matrix_set_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOgcStylesStyleIdMapTilesTileMatrixSetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.styles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ogc.styles>['map']['tiles']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOgcStylesStyleIdMapTilesTileMatrixSetIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ogc
        .styles(toValue(params))
        .map.tiles(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.styles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ogc.styles>['map']['tiles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOgcStylesStyleIdMapTilesTileMatrixSetIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOgcStylesStyleIdMapTilesTileMatrixSetIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ogc
          .styles(toValue(params))
          .map.tiles(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.styles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ogc.styles>['map']['tiles']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>>
    >[0]
  >,
) {
  return [
    'ogc',
    '/ogc/styles/{style_id}/map/tiles/{tile_matrix_set_id}/{tile_matrix}/{tile_row}/{tile_col}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
  ] as const
}

export function getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.styles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ogc.styles>['map']['tiles']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>>
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>>
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ogc
        .styles(toValue(params))
        .map.tiles(toValue(params2))(toValue(params3))(toValue(params4))(toValue(params5))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.styles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ogc.styles>['map']['tiles']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>>
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ogc
          .styles(toValue(params))
          .map.tiles(toValue(params2))(toValue(params3))(toValue(params4))(toValue(params5))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOgcTileMatrixSetsQueryKey() {
  return ['ogc', '/ogc/tileMatrixSets'] as const
}

export function getOgcTileMatrixSetsQueryOptions(
  options?: Parameters<typeof client.ogc.tileMatrixSets.get>[0],
) {
  return {
    queryKey: getOgcTileMatrixSetsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ogc.tileMatrixSets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.ogc.tileMatrixSets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.ogc.tileMatrixSets.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOgcTileMatrixSetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.tileMatrixSets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOgcTileMatrixSetsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ogc.tileMatrixSets.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOgcTileMatrixSetsTileMatrixSetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.tileMatrixSets>[0]>,
) {
  return ['ogc', '/ogc/tileMatrixSets/{tile_matrix_set_id}', toValue(params)] as const
}

export function getOgcTileMatrixSetsTileMatrixSetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.tileMatrixSets>[0]>,
  options?: Parameters<ReturnType<typeof client.ogc.tileMatrixSets>['get']>[0],
) {
  return {
    queryKey: computed(() => getOgcTileMatrixSetsTileMatrixSetIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ogc
        .tileMatrixSets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ogc.tileMatrixSets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.tileMatrixSets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.tileMatrixSets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOgcTileMatrixSetsTileMatrixSetIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOgcTileMatrixSetsTileMatrixSetIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ogc
          .tileMatrixSets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStyleStyleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.style>[0]>,
) {
  return ['style', '/style/{style_id}', toValue(params)] as const
}

export function getStyleStyleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.style>[0]>,
  options?: Parameters<ReturnType<typeof client.style>['get']>[0],
) {
  return {
    queryKey: computed(() => getStyleStyleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .style(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStyleStyleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.style>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.style>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.style>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.style>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.style>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStyleStyleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.style>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStyleStyleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .style(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
