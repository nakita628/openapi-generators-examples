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

export function getV1DesignsDesignIdAnalyticsQueryKey(
  params: Parameters<typeof client.v1.designs>[0],
) {
  return ['v1', '/v1/designs/{designId}/analytics', params] as const
}

export function getV1DesignsDesignIdAnalyticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: Parameters<ReturnType<typeof client.v1.designs>['analytics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DesignsDesignIdAnalyticsQueryKey>
  >({
    queryKey: getV1DesignsDesignIdAnalyticsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .designs(params)
        .analytics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DesignsDesignIdAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsDesignIdAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.designs>['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DesignsDesignIdAnalyticsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DesignsDesignIdAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsDesignIdAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.designs>['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DesignsDesignIdAnalyticsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1DesignsDesignIdAnalyticsViewersQueryKey(
  params: Parameters<typeof client.v1.designs>[0],
  options?: Parameters<ReturnType<typeof client.v1.designs>['analytics']['viewers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/designs/{designId}/analytics/viewers', params, keyArgs] as const
}

export function getV1DesignsDesignIdAnalyticsViewersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['viewers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.designs>['analytics']['viewers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: Parameters<ReturnType<typeof client.v1.designs>['analytics']['viewers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['viewers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DesignsDesignIdAnalyticsViewersQueryKey>
  >({
    queryKey: getV1DesignsDesignIdAnalyticsViewersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .designs(params)
        .analytics.viewers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DesignsDesignIdAnalyticsViewers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['viewers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.designs>['analytics']['viewers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['viewers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsDesignIdAnalyticsViewersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.designs>['analytics']['viewers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DesignsDesignIdAnalyticsViewersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DesignsDesignIdAnalyticsViewers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['viewers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.designs>['analytics']['viewers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['viewers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsDesignIdAnalyticsViewersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.designs>['analytics']['viewers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DesignsDesignIdAnalyticsViewersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1DesignsDesignIdAnalyticsViewsOverTimeQueryKey(
  params: Parameters<typeof client.v1.designs>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.designs>['analytics']['views-over-time']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/designs/{designId}/analytics/views-over-time', params, keyArgs] as const
}

export function getV1DesignsDesignIdAnalyticsViewsOverTimeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.designs>['analytics']['views-over-time']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.designs>['analytics']['views-over-time']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.designs>['analytics']['views-over-time']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.designs>['analytics']['views-over-time']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DesignsDesignIdAnalyticsViewsOverTimeQueryKey>
  >({
    queryKey: getV1DesignsDesignIdAnalyticsViewsOverTimeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .designs(params)
        .analytics['views-over-time'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DesignsDesignIdAnalyticsViewsOverTime<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.designs>['analytics']['views-over-time']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.designs>['analytics']['views-over-time']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.designs>['analytics']['views-over-time']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsDesignIdAnalyticsViewsOverTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.designs>['analytics']['views-over-time']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DesignsDesignIdAnalyticsViewsOverTimeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DesignsDesignIdAnalyticsViewsOverTime<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.designs>['analytics']['views-over-time']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.designs>['analytics']['views-over-time']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.designs>['analytics']['views-over-time']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsDesignIdAnalyticsViewsOverTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.designs>['analytics']['views-over-time']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DesignsDesignIdAnalyticsViewsOverTimeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1DesignsDesignIdAnalyticsPageViewsMutationKey() {
  return ['v1', '/v1/designs/{designId}/analytics/page-views', 'POST'] as const
}

export function getPostV1DesignsDesignIdAnalyticsPageViewsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.designs>['analytics']['page-views']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.designs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['page-views']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.designs>['analytics']['page-views']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.designs>['analytics']['page-views']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DesignsDesignIdAnalyticsPageViewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .designs(params)
        .analytics['page-views'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DesignsDesignIdAnalyticsPageViews<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.designs>['analytics']['page-views']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.designs>['analytics']['page-views']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.designs>['analytics']['page-views']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.designs>['analytics']['page-views']['post']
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
  const mutationDefaults = getPostV1DesignsDesignIdAnalyticsPageViewsMutationOptions<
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

export function getV1DesignsDesignIdAnalyticsLinksQueryKey(
  params: Parameters<typeof client.v1.designs>[0],
  options?: Parameters<ReturnType<typeof client.v1.designs>['analytics']['links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/designs/{designId}/analytics/links', params, keyArgs] as const
}

export function getV1DesignsDesignIdAnalyticsLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['links']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: Parameters<ReturnType<typeof client.v1.designs>['analytics']['links']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['links']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DesignsDesignIdAnalyticsLinksQueryKey>
  >({
    queryKey: getV1DesignsDesignIdAnalyticsLinksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .designs(params)
        .analytics.links.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DesignsDesignIdAnalyticsLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['links']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['links']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsDesignIdAnalyticsLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.designs>['analytics']['links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DesignsDesignIdAnalyticsLinksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DesignsDesignIdAnalyticsLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['links']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['links']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsDesignIdAnalyticsLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.designs>['analytics']['links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DesignsDesignIdAnalyticsLinksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppsAppIdJwksQueryKey(params: Parameters<typeof client.v1.apps>[0]) {
  return ['v1', '/v1/apps/{appId}/jwks', params] as const
}

export function getV1AppsAppIdJwksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jwks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jwks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['jwks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jwks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppsAppIdJwksQueryKey>
  >({
    queryKey: getV1AppsAppIdJwksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apps(params)
        .jwks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppsAppIdJwks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jwks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jwks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jwks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsAppIdJwksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['jwks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppsAppIdJwksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AppsAppIdJwks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jwks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jwks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jwks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsAppIdJwksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['jwks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppsAppIdJwksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AssetsAssetIdQueryKey(params: Parameters<typeof client.v1.assets>[0]) {
  return ['v1', '/v1/assets/{assetId}', params] as const
}

export function getV1AssetsAssetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.assets>[0],
  options?: Parameters<ReturnType<typeof client.v1.assets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.assets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AssetsAssetIdQueryKey>
  >({
    queryKey: getV1AssetsAssetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .assets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AssetsAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.assets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.assets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AssetsAssetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AssetsAssetIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AssetsAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.assets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.assets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AssetsAssetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AssetsAssetIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1AssetsAssetIdMutationKey() {
  return ['v1', '/v1/assets/{assetId}', 'DELETE'] as const
}

export function getDeleteV1AssetsAssetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.assets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.assets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.assets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.assets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AssetsAssetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.assets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AssetsAssetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.assets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.assets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.assets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.assets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.assets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AssetsAssetIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1AssetsAssetIdMutationKey() {
  return ['v1', '/v1/assets/{assetId}', 'PATCH'] as const
}

export function getPatchV1AssetsAssetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.assets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.assets>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.assets>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.assets>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AssetsAssetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.assets(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AssetsAssetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.assets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.assets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.assets>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.assets>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.assets>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1AssetsAssetIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AssetUploadsMutationKey() {
  return ['v1', '/v1/asset-uploads', 'POST'] as const
}

export function getPostV1AssetUploadsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['asset-uploads']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['asset-uploads']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['asset-uploads']['post']>[0]
      options: Parameters<(typeof client.v1)['asset-uploads']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AssetUploadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['asset-uploads'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AssetUploads<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['asset-uploads']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['asset-uploads']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['asset-uploads']['post']>[0]
          options: Parameters<(typeof client.v1)['asset-uploads']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AssetUploadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AssetUploadsJobIdQueryKey(
  params: Parameters<(typeof client.v1)['asset-uploads']>[0],
) {
  return ['v1', '/v1/asset-uploads/{jobId}', params] as const
}

export function getV1AssetUploadsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['asset-uploads']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['asset-uploads']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['asset-uploads']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['asset-uploads']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['asset-uploads']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AssetUploadsJobIdQueryKey>
  >({
    queryKey: getV1AssetUploadsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['asset-uploads'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AssetUploadsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['asset-uploads']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['asset-uploads']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['asset-uploads']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['asset-uploads']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AssetUploadsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['asset-uploads']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AssetUploadsJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AssetUploadsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['asset-uploads']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['asset-uploads']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['asset-uploads']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['asset-uploads']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AssetUploadsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['asset-uploads']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AssetUploadsJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1UrlAssetUploadsMutationKey() {
  return ['v1', '/v1/url-asset-uploads', 'POST'] as const
}

export function getPostV1UrlAssetUploadsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['url-asset-uploads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['url-asset-uploads']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['url-asset-uploads']['post']>[0]
      options?: Parameters<(typeof client.v1)['url-asset-uploads']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UrlAssetUploadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['url-asset-uploads'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1UrlAssetUploads<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['url-asset-uploads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['url-asset-uploads']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['url-asset-uploads']['post']>[0]
          options?: Parameters<(typeof client.v1)['url-asset-uploads']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1UrlAssetUploadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1UrlAssetUploadsJobIdQueryKey(
  params: Parameters<(typeof client.v1)['url-asset-uploads']>[0],
) {
  return ['v1', '/v1/url-asset-uploads/{jobId}', params] as const
}

export function getV1UrlAssetUploadsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['url-asset-uploads']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['url-asset-uploads']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['url-asset-uploads']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['url-asset-uploads']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['url-asset-uploads']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UrlAssetUploadsJobIdQueryKey>
  >({
    queryKey: getV1UrlAssetUploadsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['url-asset-uploads'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1UrlAssetUploadsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['url-asset-uploads']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['url-asset-uploads']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['url-asset-uploads']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['url-asset-uploads']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UrlAssetUploadsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['url-asset-uploads']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1UrlAssetUploadsJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1UrlAssetUploadsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['url-asset-uploads']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['url-asset-uploads']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['url-asset-uploads']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['url-asset-uploads']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UrlAssetUploadsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['url-asset-uploads']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1UrlAssetUploadsJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1AutofillsMutationKey() {
  return ['v1', '/v1/autofills', 'POST'] as const
}

export function getPostV1AutofillsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.autofills.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.autofills.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.autofills.post>[0]
      options?: Parameters<typeof client.v1.autofills.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AutofillsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.autofills.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Autofills<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.autofills.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.autofills.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.autofills.post>[0]
          options?: Parameters<typeof client.v1.autofills.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AutofillsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AutofillsJobIdQueryKey(params: Parameters<typeof client.v1.autofills>[0]) {
  return ['v1', '/v1/autofills/{jobId}', params] as const
}

export function getV1AutofillsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.autofills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.autofills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.autofills>[0],
  options?: Parameters<ReturnType<typeof client.v1.autofills>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.autofills>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AutofillsJobIdQueryKey>
  >({
    queryKey: getV1AutofillsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .autofills(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AutofillsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.autofills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.autofills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.autofills>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.autofills>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AutofillsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.autofills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AutofillsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AutofillsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.autofills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.autofills>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.autofills>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.autofills>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AutofillsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.autofills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AutofillsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1BrandTemplatesQueryKey(
  options?: Parameters<(typeof client.v1)['brand-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/brand-templates', keyArgs] as const
}

export function getV1BrandTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['brand-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['brand-templates']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['brand-templates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['brand-templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BrandTemplatesQueryKey>
  >({
    queryKey: getV1BrandTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['brand-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1BrandTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['brand-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['brand-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['brand-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BrandTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['brand-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BrandTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BrandTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['brand-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['brand-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['brand-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BrandTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['brand-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BrandTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1BrandTemplatesMutationKey() {
  return ['v1', '/v1/brand-templates', 'POST'] as const
}

export function getPostV1BrandTemplatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['brand-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['brand-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['brand-templates']['post']>[0]
      options?: Parameters<(typeof client.v1)['brand-templates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BrandTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['brand-templates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BrandTemplates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['brand-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['brand-templates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['brand-templates']['post']>[0]
          options?: Parameters<(typeof client.v1)['brand-templates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BrandTemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BrandTemplatesBrandTemplateIdQueryKey(
  params: Parameters<(typeof client.v1)['brand-templates']>[0],
) {
  return ['v1', '/v1/brand-templates/{brandTemplateId}', params] as const
}

export function getV1BrandTemplatesBrandTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['brand-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['brand-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['brand-templates']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['brand-templates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['brand-templates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BrandTemplatesBrandTemplateIdQueryKey>
  >({
    queryKey: getV1BrandTemplatesBrandTemplateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['brand-templates'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1BrandTemplatesBrandTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['brand-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['brand-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['brand-templates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['brand-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BrandTemplatesBrandTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['brand-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BrandTemplatesBrandTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BrandTemplatesBrandTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['brand-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['brand-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['brand-templates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['brand-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BrandTemplatesBrandTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['brand-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BrandTemplatesBrandTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BrandTemplatesBrandTemplateIdDatasetQueryKey(
  params: Parameters<(typeof client.v1)['brand-templates']>[0],
) {
  return ['v1', '/v1/brand-templates/{brandTemplateId}/dataset', params] as const
}

export function getV1BrandTemplatesBrandTemplateIdDatasetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['brand-templates']>['dataset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['brand-templates']>['dataset']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['brand-templates']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['brand-templates']>['dataset']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['brand-templates']>['dataset']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BrandTemplatesBrandTemplateIdDatasetQueryKey>
  >({
    queryKey: getV1BrandTemplatesBrandTemplateIdDatasetQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['brand-templates'](params).dataset.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1BrandTemplatesBrandTemplateIdDataset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['brand-templates']>['dataset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['brand-templates']>['dataset']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['brand-templates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['brand-templates']>['dataset']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BrandTemplatesBrandTemplateIdDatasetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['brand-templates']>['dataset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BrandTemplatesBrandTemplateIdDatasetQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BrandTemplatesBrandTemplateIdDataset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['brand-templates']>['dataset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['brand-templates']>['dataset']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['brand-templates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['brand-templates']>['dataset']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BrandTemplatesBrandTemplateIdDatasetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['brand-templates']>['dataset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BrandTemplatesBrandTemplateIdDatasetQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1CommentsMutationKey() {
  return ['v1', '/v1/comments', 'POST'] as const
}

export function getPostV1CommentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.comments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.comments.post>[0]
      options?: Parameters<typeof client.v1.comments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Comments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.comments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.comments.post>[0]
          options?: Parameters<typeof client.v1.comments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CommentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DesignsDesignIdCommentsThreadIdRepliesQueryKey(
  params: Parameters<typeof client.v1.designs>[0],
  params2: Parameters<ReturnType<typeof client.v1.designs>['comments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/designs/{designId}/comments/{threadId}/replies',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1DesignsDesignIdCommentsThreadIdRepliesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  params2: Parameters<ReturnType<typeof client.v1.designs>['comments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DesignsDesignIdCommentsThreadIdRepliesQueryKey>
  >({
    queryKey: getV1DesignsDesignIdCommentsThreadIdRepliesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .designs(params)
        .comments(params2)
        .replies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DesignsDesignIdCommentsThreadIdReplies<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  params2: Parameters<ReturnType<typeof client.v1.designs>['comments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsDesignIdCommentsThreadIdRepliesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DesignsDesignIdCommentsThreadIdRepliesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DesignsDesignIdCommentsThreadIdReplies<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  params2: Parameters<ReturnType<typeof client.v1.designs>['comments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsDesignIdCommentsThreadIdRepliesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DesignsDesignIdCommentsThreadIdRepliesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1DesignsDesignIdCommentsThreadIdRepliesMutationKey() {
  return ['v1', '/v1/designs/{designId}/comments/{threadId}/replies', 'POST'] as const
}

export function getPostV1DesignsDesignIdCommentsThreadIdRepliesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.designs>[0],
  params2: Parameters<ReturnType<typeof client.v1.designs>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DesignsDesignIdCommentsThreadIdRepliesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .designs(params)
        .comments(params2)
        .replies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DesignsDesignIdCommentsThreadIdReplies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.designs>[0],
  params2: Parameters<ReturnType<typeof client.v1.designs>['comments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['post']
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
  const mutationDefaults = getPostV1DesignsDesignIdCommentsThreadIdRepliesMutationOptions<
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

export function getV1DesignsDesignIdCommentsThreadIdQueryKey(
  params: Parameters<typeof client.v1.designs>[0],
  params2: Parameters<ReturnType<typeof client.v1.designs>['comments']>[0],
) {
  return ['v1', '/v1/designs/{designId}/comments/{threadId}', params, params2] as const
}

export function getV1DesignsDesignIdCommentsThreadIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  params2: Parameters<ReturnType<typeof client.v1.designs>['comments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DesignsDesignIdCommentsThreadIdQueryKey>
  >({
    queryKey: getV1DesignsDesignIdCommentsThreadIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .designs(params)
        .comments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DesignsDesignIdCommentsThreadId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  params2: Parameters<ReturnType<typeof client.v1.designs>['comments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsDesignIdCommentsThreadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DesignsDesignIdCommentsThreadIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DesignsDesignIdCommentsThreadId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  params2: Parameters<ReturnType<typeof client.v1.designs>['comments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsDesignIdCommentsThreadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DesignsDesignIdCommentsThreadIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1DesignsDesignIdCommentsThreadIdRepliesReplyIdQueryKey(
  params: Parameters<typeof client.v1.designs>[0],
  params2: Parameters<ReturnType<typeof client.v1.designs>['comments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']>[0],
) {
  return [
    'v1',
    '/v1/designs/{designId}/comments/{threadId}/replies/{replyId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1DesignsDesignIdCommentsThreadIdRepliesReplyIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  params2: Parameters<ReturnType<typeof client.v1.designs>['comments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DesignsDesignIdCommentsThreadIdRepliesReplyIdQueryKey>
  >({
    queryKey: getV1DesignsDesignIdCommentsThreadIdRepliesReplyIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .designs(params)
        .comments(params2)
        .replies(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DesignsDesignIdCommentsThreadIdRepliesReplyId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  params2: Parameters<ReturnType<typeof client.v1.designs>['comments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsDesignIdCommentsThreadIdRepliesReplyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DesignsDesignIdCommentsThreadIdRepliesReplyIdQueryOptions<TData, TError>(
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

export function useSuspenseV1DesignsDesignIdCommentsThreadIdRepliesReplyId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  params2: Parameters<ReturnType<typeof client.v1.designs>['comments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsDesignIdCommentsThreadIdRepliesReplyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DesignsDesignIdCommentsThreadIdRepliesReplyIdQueryOptions<TData, TError>(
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

export function getPostV1DesignsDesignIdCommentsMutationKey() {
  return ['v1', '/v1/designs/{designId}/comments', 'POST'] as const
}

export function getPostV1DesignsDesignIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.designs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.designs>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.designs>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.designs>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DesignsDesignIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.designs(params).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DesignsDesignIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.designs>['comments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.designs>['comments']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.designs>['comments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DesignsDesignIdCommentsMutationOptions<TError, TOnMutateResult>(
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

export function getV1ConnectKeysQueryKey() {
  return ['v1', '/v1/connect/keys'] as const
}

export function getV1ConnectKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.connect.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connect.keys.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.connect.keys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.connect.keys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConnectKeysQueryKey>
  >({
    queryKey: getV1ConnectKeysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.connect.keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConnectKeys<
  TData = Extract<Awaited<ReturnType<typeof client.v1.connect.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connect.keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.connect.keys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConnectKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.connect.keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ConnectKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ConnectKeys<
  TData = Extract<Awaited<ReturnType<typeof client.v1.connect.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connect.keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.connect.keys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConnectKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.connect.keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ConnectKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1DesignsQueryKey(options?: Parameters<typeof client.v1.designs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/designs', keyArgs] as const
}

export function getV1DesignsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.designs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.designs.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.designs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.designs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1DesignsQueryKey>
  >({
    queryKey: getV1DesignsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.designs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Designs<
  TData = Extract<Awaited<ReturnType<typeof client.v1.designs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.designs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.designs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.designs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1DesignsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Designs<
  TData = Extract<Awaited<ReturnType<typeof client.v1.designs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.designs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.designs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.designs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1DesignsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1DesignsMutationKey() {
  return ['v1', '/v1/designs', 'POST'] as const
}

export function getPostV1DesignsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.designs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.designs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.designs.post>[0]
      options?: Parameters<typeof client.v1.designs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DesignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.designs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Designs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.designs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.designs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.designs.post>[0]
          options?: Parameters<typeof client.v1.designs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DesignsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DesignsDesignIdQueryKey(params: Parameters<typeof client.v1.designs>[0]) {
  return ['v1', '/v1/designs/{designId}', params] as const
}

export function getV1DesignsDesignIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.designs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: Parameters<ReturnType<typeof client.v1.designs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.designs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DesignsDesignIdQueryKey>
  >({
    queryKey: getV1DesignsDesignIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .designs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DesignsDesignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.designs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.designs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsDesignIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.designs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1DesignsDesignIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1DesignsDesignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.designs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.designs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsDesignIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.designs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1DesignsDesignIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1DesignsDesignIdPagesQueryKey(
  params: Parameters<typeof client.v1.designs>[0],
  options?: Parameters<ReturnType<typeof client.v1.designs>['pages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/designs/{designId}/pages', params, keyArgs] as const
}

export function getV1DesignsDesignIdPagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['pages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['pages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: Parameters<ReturnType<typeof client.v1.designs>['pages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.designs>['pages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DesignsDesignIdPagesQueryKey>
  >({
    queryKey: getV1DesignsDesignIdPagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .designs(params)
        .pages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DesignsDesignIdPages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['pages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['pages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.designs>['pages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsDesignIdPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.designs>['pages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DesignsDesignIdPagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DesignsDesignIdPages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['pages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['pages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.designs>['pages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsDesignIdPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.designs>['pages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DesignsDesignIdPagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1DesignsDesignIdExportFormatsQueryKey(
  params: Parameters<typeof client.v1.designs>[0],
) {
  return ['v1', '/v1/designs/{designId}/export-formats', params] as const
}

export function getV1DesignsDesignIdExportFormatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['export-formats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['export-formats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: Parameters<ReturnType<typeof client.v1.designs>['export-formats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.designs>['export-formats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DesignsDesignIdExportFormatsQueryKey>
  >({
    queryKey: getV1DesignsDesignIdExportFormatsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .designs(params)
        ['export-formats'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DesignsDesignIdExportFormats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['export-formats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['export-formats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.designs>['export-formats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsDesignIdExportFormatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.designs>['export-formats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DesignsDesignIdExportFormatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DesignsDesignIdExportFormats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['export-formats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['export-formats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.designs>['export-formats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsDesignIdExportFormatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.designs>['export-formats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DesignsDesignIdExportFormatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1DesignsDesignIdDatasetQueryKey(
  params: Parameters<typeof client.v1.designs>[0],
) {
  return ['v1', '/v1/designs/{designId}/dataset', params] as const
}

export function getV1DesignsDesignIdDatasetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['dataset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['dataset']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: Parameters<ReturnType<typeof client.v1.designs>['dataset']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.designs>['dataset']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DesignsDesignIdDatasetQueryKey>
  >({
    queryKey: getV1DesignsDesignIdDatasetQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .designs(params)
        .dataset.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DesignsDesignIdDataset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['dataset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['dataset']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.designs>['dataset']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsDesignIdDatasetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.designs>['dataset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DesignsDesignIdDatasetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DesignsDesignIdDataset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['dataset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['dataset']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.designs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.designs>['dataset']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DesignsDesignIdDatasetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.designs>['dataset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DesignsDesignIdDatasetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PrintPartnerDesignsMutationKey() {
  return ['v1', '/v1/print-partner/designs', 'POST'] as const
}

export function getPostV1PrintPartnerDesignsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['print-partner']['designs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['print-partner']['designs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['print-partner']['designs']['post']>[0]
      options?: Parameters<(typeof client.v1)['print-partner']['designs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrintPartnerDesignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['print-partner'].designs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrintPartnerDesigns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['print-partner']['designs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['print-partner']['designs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['print-partner']['designs']['post']>[0]
          options?: Parameters<(typeof client.v1)['print-partner']['designs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrintPartnerDesignsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PrintPartnerDesignsDesignIdQueryKey(
  params: Parameters<(typeof client.v1)['print-partner']['designs']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['print-partner']['designs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/print-partner/designs/{designId}', params, keyArgs] as const
}

export function getV1PrintPartnerDesignsDesignIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['print-partner']['designs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['print-partner']['designs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['print-partner']['designs']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['print-partner']['designs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['print-partner']['designs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PrintPartnerDesignsDesignIdQueryKey>
  >({
    queryKey: getV1PrintPartnerDesignsDesignIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['print-partner']
        .designs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PrintPartnerDesignsDesignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['print-partner']['designs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['print-partner']['designs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['print-partner']['designs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['print-partner']['designs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrintPartnerDesignsDesignIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['print-partner']['designs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PrintPartnerDesignsDesignIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PrintPartnerDesignsDesignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['print-partner']['designs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['print-partner']['designs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['print-partner']['designs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['print-partner']['designs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PrintPartnerDesignsDesignIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['print-partner']['designs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PrintPartnerDesignsDesignIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1GenerationsMutationKey() {
  return ['v1', '/v1/generations', 'POST'] as const
}

export function getPostV1GenerationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.generations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.generations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.generations.post>[0]
      options?: Parameters<typeof client.v1.generations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1GenerationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.generations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Generations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.generations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.generations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.generations.post>[0]
          options?: Parameters<typeof client.v1.generations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1GenerationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1GenerationsJobIdQueryKey(params: Parameters<typeof client.v1.generations>[0]) {
  return ['v1', '/v1/generations/{jobId}', params] as const
}

export function getV1GenerationsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.generations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.generations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.generations>[0],
  options?: Parameters<ReturnType<typeof client.v1.generations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.generations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1GenerationsJobIdQueryKey>
  >({
    queryKey: getV1GenerationsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .generations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1GenerationsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.generations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.generations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.generations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.generations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1GenerationsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.generations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1GenerationsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1GenerationsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.generations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.generations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.generations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.generations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1GenerationsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.generations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1GenerationsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ImportsMutationKey() {
  return ['v1', '/v1/imports', 'POST'] as const
}

export function getPostV1ImportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.imports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.imports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.imports.post>[0]
      options: Parameters<typeof client.v1.imports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ImportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.imports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Imports<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.imports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.imports.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.imports.post>[0]
          options: Parameters<typeof client.v1.imports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ImportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ImportsJobIdQueryKey(params: Parameters<typeof client.v1.imports>[0]) {
  return ['v1', '/v1/imports/{jobId}', params] as const
}

export function getV1ImportsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.imports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.imports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.imports>[0],
  options?: Parameters<ReturnType<typeof client.v1.imports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.imports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ImportsJobIdQueryKey>
  >({
    queryKey: getV1ImportsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .imports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ImportsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.imports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.imports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.imports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.imports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ImportsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.imports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ImportsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ImportsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.imports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.imports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.imports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.imports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ImportsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.imports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ImportsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1UrlImportsMutationKey() {
  return ['v1', '/v1/url-imports', 'POST'] as const
}

export function getPostV1UrlImportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['url-imports']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['url-imports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['url-imports']['post']>[0]
      options?: Parameters<(typeof client.v1)['url-imports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UrlImportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['url-imports'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1UrlImports<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['url-imports']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['url-imports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['url-imports']['post']>[0]
          options?: Parameters<(typeof client.v1)['url-imports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1UrlImportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1UrlImportsJobIdQueryKey(
  params: Parameters<(typeof client.v1)['url-imports']>[0],
) {
  return ['v1', '/v1/url-imports/{jobId}', params] as const
}

export function getV1UrlImportsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['url-imports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['url-imports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['url-imports']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['url-imports']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['url-imports']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UrlImportsJobIdQueryKey>
  >({
    queryKey: getV1UrlImportsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['url-imports'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1UrlImportsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['url-imports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['url-imports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['url-imports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['url-imports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UrlImportsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['url-imports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1UrlImportsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1UrlImportsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['url-imports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['url-imports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['url-imports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['url-imports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UrlImportsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['url-imports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1UrlImportsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ImageToDesignImportsMutationKey() {
  return ['v1', '/v1/image-to-design-imports', 'POST'] as const
}

export function getPostV1ImageToDesignImportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['image-to-design-imports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['image-to-design-imports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['image-to-design-imports']['post']>[0]
      options?: Parameters<(typeof client.v1)['image-to-design-imports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ImageToDesignImportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['image-to-design-imports'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ImageToDesignImports<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['image-to-design-imports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['image-to-design-imports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['image-to-design-imports']['post']>[0]
          options?: Parameters<(typeof client.v1)['image-to-design-imports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ImageToDesignImportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ImageToDesignImportsJobIdQueryKey(
  params: Parameters<(typeof client.v1)['image-to-design-imports']>[0],
) {
  return ['v1', '/v1/image-to-design-imports/{jobId}', params] as const
}

export function getV1ImageToDesignImportsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['image-to-design-imports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['image-to-design-imports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['image-to-design-imports']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['image-to-design-imports']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['image-to-design-imports']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ImageToDesignImportsJobIdQueryKey>
  >({
    queryKey: getV1ImageToDesignImportsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['image-to-design-imports'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ImageToDesignImportsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['image-to-design-imports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['image-to-design-imports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['image-to-design-imports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['image-to-design-imports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ImageToDesignImportsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['image-to-design-imports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ImageToDesignImportsJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ImageToDesignImportsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['image-to-design-imports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['image-to-design-imports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['image-to-design-imports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['image-to-design-imports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ImageToDesignImportsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['image-to-design-imports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ImageToDesignImportsJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ExportsMutationKey() {
  return ['v1', '/v1/exports', 'POST'] as const
}

export function getPostV1ExportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.exports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.exports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.exports.post>[0]
      options?: Parameters<typeof client.v1.exports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.exports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Exports<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.exports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.exports.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.exports.post>[0]
          options?: Parameters<typeof client.v1.exports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ExportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PrintPartnerExportsMutationKey() {
  return ['v1', '/v1/print-partner/exports', 'POST'] as const
}

export function getPostV1PrintPartnerExportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['print-partner']['exports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['print-partner']['exports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['print-partner']['exports']['post']>[0]
      options?: Parameters<(typeof client.v1)['print-partner']['exports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PrintPartnerExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['print-partner'].exports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PrintPartnerExports<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['print-partner']['exports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['print-partner']['exports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['print-partner']['exports']['post']>[0]
          options?: Parameters<(typeof client.v1)['print-partner']['exports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PrintPartnerExportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ExportsExportIdQueryKey(params: Parameters<typeof client.v1.exports>[0]) {
  return ['v1', '/v1/exports/{exportId}', params] as const
}

export function getV1ExportsExportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.exports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.exports>[0],
  options?: Parameters<ReturnType<typeof client.v1.exports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.exports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ExportsExportIdQueryKey>
  >({
    queryKey: getV1ExportsExportIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .exports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ExportsExportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.exports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.exports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.exports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ExportsExportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.exports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ExportsExportIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ExportsExportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.exports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.exports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.exports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ExportsExportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.exports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ExportsExportIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1FoldersFolderIdQueryKey(params: Parameters<typeof client.v1.folders>[0]) {
  return ['v1', '/v1/folders/{folderId}', params] as const
}

export function getV1FoldersFolderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.folders>[0],
  options?: Parameters<ReturnType<typeof client.v1.folders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FoldersFolderIdQueryKey>
  >({
    queryKey: getV1FoldersFolderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .folders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FoldersFolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.folders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FoldersFolderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.folders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1FoldersFolderIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1FoldersFolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.folders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FoldersFolderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.folders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1FoldersFolderIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1FoldersFolderIdMutationKey() {
  return ['v1', '/v1/folders/{folderId}', 'DELETE'] as const
}

export function getDeleteV1FoldersFolderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.folders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.folders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.folders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.folders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1FoldersFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.folders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1FoldersFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.folders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.folders>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.folders>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.folders>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1FoldersFolderIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1FoldersFolderIdMutationKey() {
  return ['v1', '/v1/folders/{folderId}', 'PATCH'] as const
}

export function getPatchV1FoldersFolderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.folders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.folders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.folders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.folders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1FoldersFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.folders(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1FoldersFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.folders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.folders>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.folders>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.folders>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1FoldersFolderIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1FoldersFolderIdItemsQueryKey(
  params: Parameters<typeof client.v1.folders>[0],
  options?: Parameters<ReturnType<typeof client.v1.folders>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/folders/{folderId}/items', params, keyArgs] as const
}

export function getV1FoldersFolderIdItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.folders>[0],
  options?: Parameters<ReturnType<typeof client.v1.folders>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.folders>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FoldersFolderIdItemsQueryKey>
  >({
    queryKey: getV1FoldersFolderIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .folders(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FoldersFolderIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.folders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.folders>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FoldersFolderIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.folders>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1FoldersFolderIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1FoldersFolderIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.folders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.folders>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FoldersFolderIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.folders>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1FoldersFolderIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1FoldersMoveMutationKey() {
  return ['v1', '/v1/folders/move', 'POST'] as const
}

export function getPostV1FoldersMoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.folders.move.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.folders.move.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.folders.move.post>[0]
      options?: Parameters<typeof client.v1.folders.move.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FoldersMoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.folders.move.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FoldersMove<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.folders.move.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.folders.move.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.folders.move.post>[0]
          options?: Parameters<typeof client.v1.folders.move.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1FoldersMoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1FoldersMutationKey() {
  return ['v1', '/v1/folders', 'POST'] as const
}

export function getPostV1FoldersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.folders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.folders.post>[0]
      options?: Parameters<typeof client.v1.folders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Folders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.folders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.folders.post>[0]
          options?: Parameters<typeof client.v1.folders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1FoldersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ImageGenerationsMutationKey() {
  return ['v1', '/v1/image-generations', 'POST'] as const
}

export function getPostV1ImageGenerationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['image-generations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['image-generations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['image-generations']['post']>[0]
      options?: Parameters<(typeof client.v1)['image-generations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ImageGenerationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['image-generations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ImageGenerations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['image-generations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['image-generations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['image-generations']['post']>[0]
          options?: Parameters<(typeof client.v1)['image-generations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ImageGenerationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ImageGenerationsJobIdQueryKey(
  params: Parameters<(typeof client.v1)['image-generations']>[0],
) {
  return ['v1', '/v1/image-generations/{jobId}', params] as const
}

export function getV1ImageGenerationsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['image-generations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['image-generations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['image-generations']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['image-generations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['image-generations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ImageGenerationsJobIdQueryKey>
  >({
    queryKey: getV1ImageGenerationsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['image-generations'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ImageGenerationsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['image-generations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['image-generations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['image-generations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['image-generations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ImageGenerationsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['image-generations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ImageGenerationsJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ImageGenerationsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['image-generations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['image-generations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['image-generations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['image-generations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ImageGenerationsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['image-generations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ImageGenerationsJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ImageTransformationsMutationKey() {
  return ['v1', '/v1/image-transformations', 'POST'] as const
}

export function getPostV1ImageTransformationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['image-transformations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['image-transformations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['image-transformations']['post']>[0]
      options?: Parameters<(typeof client.v1)['image-transformations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ImageTransformationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['image-transformations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ImageTransformations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['image-transformations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['image-transformations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['image-transformations']['post']>[0]
          options?: Parameters<(typeof client.v1)['image-transformations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ImageTransformationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ImageTransformationsJobIdQueryKey(
  params: Parameters<(typeof client.v1)['image-transformations']>[0],
) {
  return ['v1', '/v1/image-transformations/{jobId}', params] as const
}

export function getV1ImageTransformationsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['image-transformations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['image-transformations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['image-transformations']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['image-transformations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['image-transformations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ImageTransformationsJobIdQueryKey>
  >({
    queryKey: getV1ImageTransformationsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['image-transformations'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ImageTransformationsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['image-transformations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['image-transformations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['image-transformations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['image-transformations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ImageTransformationsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['image-transformations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ImageTransformationsJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ImageTransformationsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['image-transformations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['image-transformations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['image-transformations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['image-transformations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ImageTransformationsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['image-transformations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ImageTransformationsJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1MergesMutationKey() {
  return ['v1', '/v1/merges', 'POST'] as const
}

export function getPostV1MergesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.merges.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.merges.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.merges.post>[0]
      options?: Parameters<typeof client.v1.merges.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MergesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.merges.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Merges<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.merges.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.merges.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.merges.post>[0]
          options?: Parameters<typeof client.v1.merges.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1MergesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MergesJobIdQueryKey(params: Parameters<typeof client.v1.merges>[0]) {
  return ['v1', '/v1/merges/{jobId}', params] as const
}

export function getV1MergesJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.merges>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.merges>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.merges>[0],
  options?: Parameters<ReturnType<typeof client.v1.merges>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.merges>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1MergesJobIdQueryKey>
  >({
    queryKey: getV1MergesJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .merges(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1MergesJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.merges>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.merges>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.merges>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.merges>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MergesJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.merges>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1MergesJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1MergesJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.merges>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.merges>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.merges>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.merges>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MergesJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.merges>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1MergesJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1OauthTokenMutationKey() {
  return ['v1', '/v1/oauth/token', 'POST'] as const
}

export function getPostV1OauthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.oauth.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.oauth.token.post>[0]
      options?: Parameters<typeof client.v1.oauth.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OauthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.oauth.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OauthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.oauth.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.oauth.token.post>[0]
          options?: Parameters<typeof client.v1.oauth.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1OauthTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1OauthIntrospectMutationKey() {
  return ['v1', '/v1/oauth/introspect', 'POST'] as const
}

export function getPostV1OauthIntrospectMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.oauth.introspect.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.oauth.introspect.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.oauth.introspect.post>[0]
      options?: Parameters<typeof client.v1.oauth.introspect.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OauthIntrospectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.oauth.introspect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OauthIntrospect<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.oauth.introspect.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.oauth.introspect.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.oauth.introspect.post>[0]
          options?: Parameters<typeof client.v1.oauth.introspect.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1OauthIntrospectMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1OauthRevokeMutationKey() {
  return ['v1', '/v1/oauth/revoke', 'POST'] as const
}

export function getPostV1OauthRevokeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.oauth.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.oauth.revoke.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.oauth.revoke.post>[0]
      options?: Parameters<typeof client.v1.oauth.revoke.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OauthRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.oauth.revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OauthRevoke<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.oauth.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.oauth.revoke.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.oauth.revoke.post>[0]
          options?: Parameters<typeof client.v1.oauth.revoke.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1OauthRevokeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OidcJwksQueryKey() {
  return ['v1', '/v1/oidc/jwks'] as const
}

export function getV1OidcJwksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.oidc.jwks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.oidc.jwks.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.oidc.jwks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.oidc.jwks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1OidcJwksQueryKey>
  >({
    queryKey: getV1OidcJwksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.oidc.jwks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1OidcJwks<
  TData = Extract<Awaited<ReturnType<typeof client.v1.oidc.jwks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.oidc.jwks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.oidc.jwks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OidcJwksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.oidc.jwks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1OidcJwksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1OidcJwks<
  TData = Extract<Awaited<ReturnType<typeof client.v1.oidc.jwks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.oidc.jwks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.oidc.jwks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OidcJwksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.oidc.jwks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1OidcJwksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1OidcUserinfoQueryKey() {
  return ['v1', '/v1/oidc/userinfo'] as const
}

export function getV1OidcUserinfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.oidc.userinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.oidc.userinfo.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.oidc.userinfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.oidc.userinfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1OidcUserinfoQueryKey>
  >({
    queryKey: getV1OidcUserinfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.oidc.userinfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1OidcUserinfo<
  TData = Extract<Awaited<ReturnType<typeof client.v1.oidc.userinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.oidc.userinfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.oidc.userinfo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OidcUserinfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.oidc.userinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1OidcUserinfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1OidcUserinfo<
  TData = Extract<Awaited<ReturnType<typeof client.v1.oidc.userinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.oidc.userinfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.oidc.userinfo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OidcUserinfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.oidc.userinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1OidcUserinfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ResizesMutationKey() {
  return ['v1', '/v1/resizes', 'POST'] as const
}

export function getPostV1ResizesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.resizes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.resizes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.resizes.post>[0]
      options?: Parameters<typeof client.v1.resizes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ResizesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.resizes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Resizes<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.resizes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.resizes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.resizes.post>[0]
          options?: Parameters<typeof client.v1.resizes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ResizesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ResizesJobIdQueryKey(params: Parameters<typeof client.v1.resizes>[0]) {
  return ['v1', '/v1/resizes/{jobId}', params] as const
}

export function getV1ResizesJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.resizes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.resizes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.resizes>[0],
  options?: Parameters<ReturnType<typeof client.v1.resizes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.resizes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ResizesJobIdQueryKey>
  >({
    queryKey: getV1ResizesJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .resizes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ResizesJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.resizes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.resizes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.resizes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.resizes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ResizesJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.resizes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ResizesJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ResizesJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.resizes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.resizes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.resizes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.resizes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ResizesJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.resizes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ResizesJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1UsersMeQueryKey() {
  return ['v1', '/v1/users/me'] as const
}

export function getV1UsersMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.users.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.users.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1UsersMeQueryKey>
  >({
    queryKey: getV1UsersMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1UsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.v1.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1UsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1UsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.v1.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1UsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1UsersMeCapabilitiesQueryKey() {
  return ['v1', '/v1/users/me/capabilities'] as const
}

export function getV1UsersMeCapabilitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.users.me.capabilities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.capabilities.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.users.me.capabilities.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.users.me.capabilities.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UsersMeCapabilitiesQueryKey>
  >({
    queryKey: getV1UsersMeCapabilitiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.users.me.capabilities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1UsersMeCapabilities<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.users.me.capabilities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.capabilities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.users.me.capabilities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersMeCapabilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.me.capabilities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1UsersMeCapabilitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1UsersMeCapabilities<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.users.me.capabilities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.capabilities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.users.me.capabilities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersMeCapabilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.me.capabilities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1UsersMeCapabilitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1UsersMeProfileQueryKey() {
  return ['v1', '/v1/users/me/profile'] as const
}

export function getV1UsersMeProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.users.me.profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.profile.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.users.me.profile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.users.me.profile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1UsersMeProfileQueryKey>
  >({
    queryKey: getV1UsersMeProfileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.users.me.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1UsersMeProfile<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.users.me.profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.users.me.profile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersMeProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.me.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1UsersMeProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1UsersMeProfile<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.users.me.profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.users.me.profile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersMeProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.me.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1UsersMeProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
