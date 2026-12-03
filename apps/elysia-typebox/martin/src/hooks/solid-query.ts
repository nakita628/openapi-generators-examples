import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createSourceIds<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSourceIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSourceIdsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createSourceIdsZXY<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSourceIdsZXYQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSourceIdsZXYQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteCacheSourceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cache>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.cache>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCacheSourceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCatalog<
  TData = Extract<Awaited<ReturnType<typeof client.catalog.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalog.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.catalog.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCatalogQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalog.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCatalogQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHealthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHealthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createOgc<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ogc.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOgcQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOgcQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createOgcApi<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.api.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ogc.api.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOgcApiQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.api.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOgcApiQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createOgcCollections<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.collections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ogc.collections.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOgcCollectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.collections.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOgcCollectionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createOgcCollectionsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ogc.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOgcCollectionsCollectionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.collections>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOgcCollectionsCollectionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createOgcCollectionsCollectionIdMap<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['map']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['map']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ogc.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['map']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOgcCollectionsCollectionIdMapQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.collections>['map']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOgcCollectionsCollectionIdMapQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createOgcCollectionsCollectionIdTiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ogc.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOgcCollectionsCollectionIdTilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.collections>['tiles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOgcCollectionsCollectionIdTilesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createOgcCollectionsCollectionIdTilesTileMatrixSetId<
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
  params: () => Parameters<typeof client.ogc.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.ogc.collections>['tiles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOgcCollectionsCollectionIdTilesTileMatrixSetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOgcCollectionsCollectionIdTilesTileMatrixSetIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileCol<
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
  params: () => Parameters<typeof client.ogc.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.ogc.collections>['tiles']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>
  >[0],
  params5: () => Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.collections>['tiles']>>>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), params5(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createOgcConformance<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.conformance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.conformance.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ogc.conformance.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOgcConformanceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.conformance.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOgcConformanceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createOgcMap<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.map.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.map.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ogc.map.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOgcMapQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.map.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOgcMapQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createOgcMapTiles<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.map.tiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.map.tiles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ogc.map.tiles.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOgcMapTilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.map.tiles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOgcMapTilesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createOgcMapTilesTileMatrixSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.map.tiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.map.tiles>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ogc.map.tiles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.map.tiles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOgcMapTilesTileMatrixSetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.map.tiles>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOgcMapTilesTileMatrixSetIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileCol<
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
  params: () => Parameters<typeof client.ogc.map.tiles>[0],
  params2: () => Parameters<ReturnType<typeof client.ogc.map.tiles>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.map.tiles>>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createOgcStyles<
  TData = Extract<Awaited<ReturnType<typeof client.ogc.styles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.styles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ogc.styles.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOgcStylesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.styles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOgcStylesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createOgcStylesStyleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.ogc.styles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOgcStylesStyleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.styles>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOgcStylesStyleIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createOgcStylesStyleIdMap<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ogc.styles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOgcStylesStyleIdMapQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.styles>['map']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOgcStylesStyleIdMapQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createOgcStylesStyleIdMapTiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ogc.styles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOgcStylesStyleIdMapTilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.styles>['map']['tiles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOgcStylesStyleIdMapTilesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createOgcStylesStyleIdMapTilesTileMatrixSetId<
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
  params: () => Parameters<typeof client.ogc.styles>[0],
  params2: () => Parameters<ReturnType<typeof client.ogc.styles>['map']['tiles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOgcStylesStyleIdMapTilesTileMatrixSetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOgcStylesStyleIdMapTilesTileMatrixSetIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileCol<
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
  params: () => Parameters<typeof client.ogc.styles>[0],
  params2: () => Parameters<ReturnType<typeof client.ogc.styles>['map']['tiles']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>
  >[0],
  params5: () => Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.ogc.styles>['map']['tiles']>>>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), params5(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createOgcTileMatrixSets<
  TData = Extract<
    Awaited<ReturnType<typeof client.ogc.tileMatrixSets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ogc.tileMatrixSets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.ogc.tileMatrixSets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOgcTileMatrixSetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ogc.tileMatrixSets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOgcTileMatrixSetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createOgcTileMatrixSetsTileMatrixSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ogc.tileMatrixSets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ogc.tileMatrixSets>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ogc.tileMatrixSets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ogc.tileMatrixSets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOgcTileMatrixSetsTileMatrixSetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ogc.tileMatrixSets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOgcTileMatrixSetsTileMatrixSetIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createStyleStyleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.style>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.style>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.style>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.style>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStyleStyleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.style>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStyleStyleIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
