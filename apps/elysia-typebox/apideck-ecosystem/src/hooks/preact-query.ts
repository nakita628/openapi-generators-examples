import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getEcosystemsKey() {
  return ['ecosystems'] as const
}

export function getEcosystemsEcosystemIdQueryKey(params: Parameters<typeof client.ecosystems>[0]) {
  return ['ecosystems', '/ecosystems/{ecosystem_id}', params] as const
}

export function getEcosystemsEcosystemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: Parameters<ReturnType<typeof client.ecosystems>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEcosystemsEcosystemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ecosystems>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEcosystemsEcosystemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEcosystemsEcosystemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ecosystems>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ecosystems>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEcosystemsEcosystemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEcosystemsEcosystemIdCategoriesQueryKey(
  params: Parameters<typeof client.ecosystems>[0],
  options?: Parameters<ReturnType<typeof client.ecosystems>['categories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecosystems', '/ecosystems/{ecosystem_id}/categories', params, keyArgs] as const
}

export function getEcosystemsEcosystemIdCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: Parameters<ReturnType<typeof client.ecosystems>['categories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdCategoriesQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdCategoriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .categories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEcosystemsEcosystemIdCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ecosystems>['categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEcosystemsEcosystemIdCategoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEcosystemsEcosystemIdCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ecosystems>['categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ecosystems>['categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEcosystemsEcosystemIdCategoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEcosystemsEcosystemIdCategoriesIdQueryKey(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['categories']>[0],
) {
  return ['ecosystems', '/ecosystems/{ecosystem_id}/categories/{id}', params, params2] as const
}

export function getEcosystemsEcosystemIdCategoriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['categories']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdCategoriesIdQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdCategoriesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .categories(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEcosystemsEcosystemIdCategoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['categories']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdCategoriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEcosystemsEcosystemIdCategoriesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEcosystemsEcosystemIdCategoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['categories']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdCategoriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEcosystemsEcosystemIdCategoriesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEcosystemsEcosystemIdCategoriesIdListingsQueryKey(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['categories']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ecosystems',
    '/ecosystems/{ecosystem_id}/categories/{id}/listings',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getEcosystemsEcosystemIdCategoriesIdListingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['categories']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdCategoriesIdListingsQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdCategoriesIdListingsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .categories(params2)
        .listings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEcosystemsEcosystemIdCategoriesIdListings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['categories']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdCategoriesIdListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEcosystemsEcosystemIdCategoriesIdListingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEcosystemsEcosystemIdCategoriesIdListings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['categories']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdCategoriesIdListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecosystems>['categories']>['listings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEcosystemsEcosystemIdCategoriesIdListingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEcosystemsEcosystemIdCollectionsQueryKey(
  params: Parameters<typeof client.ecosystems>[0],
  options?: Parameters<ReturnType<typeof client.ecosystems>['collections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecosystems', '/ecosystems/{ecosystem_id}/collections', params, keyArgs] as const
}

export function getEcosystemsEcosystemIdCollectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: Parameters<ReturnType<typeof client.ecosystems>['collections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdCollectionsQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdCollectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .collections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEcosystemsEcosystemIdCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ecosystems>['collections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEcosystemsEcosystemIdCollectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEcosystemsEcosystemIdCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ecosystems>['collections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ecosystems>['collections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEcosystemsEcosystemIdCollectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEcosystemsEcosystemIdCollectionsIdQueryKey(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['collections']>[0],
) {
  return ['ecosystems', '/ecosystems/{ecosystem_id}/collections/{id}', params, params2] as const
}

export function getEcosystemsEcosystemIdCollectionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['collections']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdCollectionsIdQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdCollectionsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .collections(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEcosystemsEcosystemIdCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['collections']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdCollectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEcosystemsEcosystemIdCollectionsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEcosystemsEcosystemIdCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['collections']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdCollectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEcosystemsEcosystemIdCollectionsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEcosystemsEcosystemIdCollectionsIdListingsQueryKey(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['collections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ecosystems',
    '/ecosystems/{ecosystem_id}/collections/{id}/listings',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getEcosystemsEcosystemIdCollectionsIdListingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['collections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdCollectionsIdListingsQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdCollectionsIdListingsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .collections(params2)
        .listings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEcosystemsEcosystemIdCollectionsIdListings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['collections']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdCollectionsIdListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEcosystemsEcosystemIdCollectionsIdListingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEcosystemsEcosystemIdCollectionsIdListings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['collections']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdCollectionsIdListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecosystems>['collections']>['listings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEcosystemsEcosystemIdCollectionsIdListingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEcosystemsEcosystemIdListingsQueryKey(
  params: Parameters<typeof client.ecosystems>[0],
  options?: Parameters<ReturnType<typeof client.ecosystems>['listings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecosystems', '/ecosystems/{ecosystem_id}/listings', params, keyArgs] as const
}

export function getEcosystemsEcosystemIdListingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: Parameters<ReturnType<typeof client.ecosystems>['listings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdListingsQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdListingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .listings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEcosystemsEcosystemIdListings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ecosystems>['listings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEcosystemsEcosystemIdListingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEcosystemsEcosystemIdListings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ecosystems>['listings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ecosystems>['listings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEcosystemsEcosystemIdListingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEcosystemsEcosystemIdListingsIdQueryKey(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['listings']>[0],
) {
  return ['ecosystems', '/ecosystems/{ecosystem_id}/listings/{id}', params, params2] as const
}

export function getEcosystemsEcosystemIdListingsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['listings']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdListingsIdQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdListingsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .listings(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEcosystemsEcosystemIdListingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['listings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdListingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEcosystemsEcosystemIdListingsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEcosystemsEcosystemIdListingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['listings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdListingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['listings']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEcosystemsEcosystemIdListingsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEcosystemsEcosystemIdProductsQueryKey(
  params: Parameters<typeof client.ecosystems>[0],
) {
  return ['ecosystems', '/ecosystems/{ecosystem_id}/products', params] as const
}

export function getEcosystemsEcosystemIdProductsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: Parameters<ReturnType<typeof client.ecosystems>['products']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdProductsQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdProductsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .products.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEcosystemsEcosystemIdProducts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ecosystems>['products']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEcosystemsEcosystemIdProductsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEcosystemsEcosystemIdProducts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ecosystems>['products']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ecosystems>['products']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEcosystemsEcosystemIdProductsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEcosystemsEcosystemIdProductsIdQueryKey(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['products']>[0],
) {
  return ['ecosystems', '/ecosystems/{ecosystem_id}/products/{id}', params, params2] as const
}

export function getEcosystemsEcosystemIdProductsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['products']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdProductsIdQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdProductsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .products(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEcosystemsEcosystemIdProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['products']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdProductsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEcosystemsEcosystemIdProductsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEcosystemsEcosystemIdProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['products']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdProductsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ecosystems>['products']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEcosystemsEcosystemIdProductsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEcosystemsEcosystemIdProductsIdListingsQueryKey(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['products']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ecosystems',
    '/ecosystems/{ecosystem_id}/products/{id}/listings',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getEcosystemsEcosystemIdProductsIdListingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['products']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcosystemsEcosystemIdProductsIdListingsQueryKey>
  >({
    queryKey: getEcosystemsEcosystemIdProductsIdListingsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ecosystems(params)
        .products(params2)
        .listings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEcosystemsEcosystemIdProductsIdListings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['products']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdProductsIdListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEcosystemsEcosystemIdProductsIdListingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEcosystemsEcosystemIdProductsIdListings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecosystems>[0],
  params2: Parameters<ReturnType<typeof client.ecosystems>['products']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcosystemsEcosystemIdProductsIdListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecosystems>['products']>['listings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEcosystemsEcosystemIdProductsIdListingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
