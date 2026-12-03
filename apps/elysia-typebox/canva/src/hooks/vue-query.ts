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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1DesignsDesignIdAnalyticsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
) {
  return ['v1', '/v1/designs/{designId}/analytics', toValue(params)] as const
}

export function getV1DesignsDesignIdAnalyticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.designs>['analytics']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DesignsDesignIdAnalyticsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .designs(toValue(params))
        .analytics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DesignsDesignIdAnalyticsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1DesignsDesignIdAnalyticsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .designs(toValue(params))
          .analytics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1DesignsDesignIdAnalyticsViewersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.designs>['analytics']['viewers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/designs/{designId}/analytics/viewers', toValue(params), keyArgs] as const
}

export function getV1DesignsDesignIdAnalyticsViewersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.designs>['analytics']['viewers']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DesignsDesignIdAnalyticsViewersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .designs(toValue(params))
        .analytics.viewers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.designs>['analytics']['viewers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.designs>['analytics']['viewers']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DesignsDesignIdAnalyticsViewersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1DesignsDesignIdAnalyticsViewersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .designs(toValue(params))
          .analytics.viewers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1DesignsDesignIdAnalyticsViewsOverTimeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.designs>['analytics']['views-over-time']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/designs/{designId}/analytics/views-over-time',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1DesignsDesignIdAnalyticsViewsOverTimeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.designs>['analytics']['views-over-time']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1DesignsDesignIdAnalyticsViewsOverTimeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .designs(toValue(params))
        .analytics['views-over-time'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.designs>['analytics']['views-over-time']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.designs>['analytics']['views-over-time']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DesignsDesignIdAnalyticsViewsOverTimeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1DesignsDesignIdAnalyticsViewsOverTimeQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .designs(toValue(params))
          .analytics['views-over-time'].get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>) {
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
        .designs(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.designs>['analytics']['links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/designs/{designId}/analytics/links', toValue(params), keyArgs] as const
}

export function getV1DesignsDesignIdAnalyticsLinksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.designs>['analytics']['links']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DesignsDesignIdAnalyticsLinksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .designs(toValue(params))
        .analytics.links.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['links']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.designs>['analytics']['links']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DesignsDesignIdAnalyticsLinksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1DesignsDesignIdAnalyticsLinksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .designs(toValue(params))
          .analytics.links.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsAppIdJwksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
) {
  return ['v1', '/v1/apps/{appId}/jwks', toValue(params)] as const
}

export function getV1AppsAppIdJwksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['jwks']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsAppIdJwksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .jwks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jwks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jwks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsAppIdJwksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['jwks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsAppIdJwksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .jwks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AssetsAssetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.assets>[0]>,
) {
  return ['v1', '/v1/assets/{assetId}', toValue(params)] as const
}

export function getV1AssetsAssetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.assets>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AssetsAssetIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .assets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AssetsAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.assets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.assets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.assets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AssetsAssetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AssetsAssetIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .assets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.assets>[0]>) {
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
      const { data, error } = await client.v1.assets(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.assets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.assets>[0]>) {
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
      const { data, error } = await client.v1.assets(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.assets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['asset-uploads']>[0]>,
) {
  return ['v1', '/v1/asset-uploads/{jobId}', toValue(params)] as const
}

export function getV1AssetUploadsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['asset-uploads']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1)['asset-uploads']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AssetUploadsJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['asset-uploads'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['asset-uploads']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['asset-uploads']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['asset-uploads']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AssetUploadsJobIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1AssetUploadsJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['asset-uploads'](toValue(params)).get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['url-asset-uploads']>[0]>,
) {
  return ['v1', '/v1/url-asset-uploads/{jobId}', toValue(params)] as const
}

export function getV1UrlAssetUploadsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['url-asset-uploads']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1)['url-asset-uploads']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UrlAssetUploadsJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['url-asset-uploads'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['url-asset-uploads']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['url-asset-uploads']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['url-asset-uploads']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UrlAssetUploadsJobIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1UrlAssetUploadsJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['url-asset-uploads'](toValue(params)).get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.autofills.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.autofills.post>[0]
            options?: Parameters<typeof client.v1.autofills.post>[1]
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

export function getV1AutofillsJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.autofills>[0]>,
) {
  return ['v1', '/v1/autofills/{jobId}', toValue(params)] as const
}

export function getV1AutofillsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.autofills>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.autofills>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AutofillsJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .autofills(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.autofills>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.autofills>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.autofills>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AutofillsJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.autofills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AutofillsJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .autofills(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1BrandTemplatesQueryKey(
  options?: Parameters<(typeof client.v1)['brand-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/brand-templates', keyArgs] as const
}

export function getV1BrandTemplatesQueryOptions(
  options?: Parameters<(typeof client.v1)['brand-templates']['get']>[0],
) {
  return {
    queryKey: getV1BrandTemplatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['brand-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['brand-templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['brand-templates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BrandTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['brand-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1BrandTemplatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['brand-templates'].get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['brand-templates']>[0]>,
) {
  return ['v1', '/v1/brand-templates/{brandTemplateId}', toValue(params)] as const
}

export function getV1BrandTemplatesBrandTemplateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['brand-templates']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1)['brand-templates']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BrandTemplatesBrandTemplateIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['brand-templates'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['brand-templates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['brand-templates']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['brand-templates']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BrandTemplatesBrandTemplateIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1BrandTemplatesBrandTemplateIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['brand-templates'](toValue(params)).get({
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

export function getV1BrandTemplatesBrandTemplateIdDatasetQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['brand-templates']>[0]>,
) {
  return ['v1', '/v1/brand-templates/{brandTemplateId}/dataset', toValue(params)] as const
}

export function getV1BrandTemplatesBrandTemplateIdDatasetQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['brand-templates']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1)['brand-templates']>['dataset']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BrandTemplatesBrandTemplateIdDatasetQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['brand-templates'](toValue(params)).dataset.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['brand-templates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1)['brand-templates']>['dataset']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1)['brand-templates']>['dataset']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BrandTemplatesBrandTemplateIdDatasetQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1BrandTemplatesBrandTemplateIdDatasetQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['brand-templates'](toValue(params)).dataset.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.comments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.comments.post>[0]
            options?: Parameters<typeof client.v1.comments.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.designs>['comments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/designs/{designId}/comments/{threadId}/replies',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1DesignsDesignIdCommentsThreadIdRepliesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.designs>['comments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1DesignsDesignIdCommentsThreadIdRepliesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .designs(toValue(params))
        .comments(toValue(params2))
        .replies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.designs>['comments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DesignsDesignIdCommentsThreadIdRepliesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1DesignsDesignIdCommentsThreadIdRepliesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .designs(toValue(params))
          .comments(toValue(params2))
          .replies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.designs>['comments']>[0]>,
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
        .designs(toValue(params))
        .comments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.designs>['comments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.designs>['comments']>[0]>,
) {
  return [
    'v1',
    '/v1/designs/{designId}/comments/{threadId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1DesignsDesignIdCommentsThreadIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.designs>['comments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DesignsDesignIdCommentsThreadIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .designs(toValue(params))
        .comments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.designs>['comments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DesignsDesignIdCommentsThreadIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1DesignsDesignIdCommentsThreadIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .designs(toValue(params))
          .comments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1DesignsDesignIdCommentsThreadIdRepliesReplyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.designs>['comments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']>[0]
  >,
) {
  return [
    'v1',
    '/v1/designs/{designId}/comments/{threadId}/replies/{replyId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1DesignsDesignIdCommentsThreadIdRepliesReplyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.designs>['comments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1DesignsDesignIdCommentsThreadIdRepliesReplyIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .designs(toValue(params))
        .comments(toValue(params2))
        .replies(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.designs>['comments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.designs>['comments']>['replies']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1DesignsDesignIdCommentsThreadIdRepliesReplyIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1DesignsDesignIdCommentsThreadIdRepliesReplyIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .designs(toValue(params))
          .comments(toValue(params2))
          .replies(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>) {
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
      const { data, error } = await client.v1.designs(toValue(params)).comments.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1ConnectKeysQueryOptions(
  options?: Parameters<typeof client.v1.connect.keys.get>[0],
) {
  return {
    queryKey: getV1ConnectKeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.connect.keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ConnectKeys<
  TData = Extract<Awaited<ReturnType<typeof client.v1.connect.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connect.keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.connect.keys.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.connect.keys.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ConnectKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.connect.keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ConnectKeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.connect.keys.get({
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

export function getV1DesignsQueryKey(options?: Parameters<typeof client.v1.designs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/designs', keyArgs] as const
}

export function getV1DesignsQueryOptions(options?: Parameters<typeof client.v1.designs.get>[0]) {
  return {
    queryKey: getV1DesignsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.designs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Designs<
  TData = Extract<Awaited<ReturnType<typeof client.v1.designs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.designs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.designs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.designs.get>>, { error: null }>['data'],
          ReturnType<typeof getV1DesignsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.designs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1DesignsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.designs.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.designs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.designs.post>[0]
            options?: Parameters<typeof client.v1.designs.post>[1]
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

export function getV1DesignsDesignIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
) {
  return ['v1', '/v1/designs/{designId}', toValue(params)] as const
}

export function getV1DesignsDesignIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.designs>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DesignsDesignIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .designs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DesignsDesignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.designs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.designs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.designs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.designs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DesignsDesignIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.designs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DesignsDesignIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .designs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1DesignsDesignIdPagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.designs>['pages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/designs/{designId}/pages', toValue(params), keyArgs] as const
}

export function getV1DesignsDesignIdPagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.designs>['pages']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DesignsDesignIdPagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .designs(toValue(params))
        .pages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.designs>['pages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.designs>['pages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DesignsDesignIdPagesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1DesignsDesignIdPagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .designs(toValue(params))
          .pages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1DesignsDesignIdExportFormatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
) {
  return ['v1', '/v1/designs/{designId}/export-formats', toValue(params)] as const
}

export function getV1DesignsDesignIdExportFormatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.designs>['export-formats']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DesignsDesignIdExportFormatsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .designs(toValue(params))
        ['export-formats'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.designs>['export-formats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.designs>['export-formats']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DesignsDesignIdExportFormatsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1DesignsDesignIdExportFormatsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .designs(toValue(params))
          ['export-formats'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1DesignsDesignIdDatasetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
) {
  return ['v1', '/v1/designs/{designId}/dataset', toValue(params)] as const
}

export function getV1DesignsDesignIdDatasetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.designs>['dataset']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DesignsDesignIdDatasetQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .designs(toValue(params))
        .dataset.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.designs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.designs>['dataset']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.designs>['dataset']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DesignsDesignIdDatasetQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1DesignsDesignIdDatasetQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .designs(toValue(params))
          .dataset.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['print-partner']['designs']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1)['print-partner']['designs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/print-partner/designs/{designId}', toValue(params), keyArgs] as const
}

export function getV1PrintPartnerDesignsDesignIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['print-partner']['designs']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1)['print-partner']['designs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1PrintPartnerDesignsDesignIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['print-partner']
        .designs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['print-partner']['designs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['print-partner']['designs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['print-partner']['designs']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PrintPartnerDesignsDesignIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1PrintPartnerDesignsDesignIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['print-partner']
          .designs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.generations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.generations.post>[0]
            options?: Parameters<typeof client.v1.generations.post>[1]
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

export function getV1GenerationsJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.generations>[0]>,
) {
  return ['v1', '/v1/generations/{jobId}', toValue(params)] as const
}

export function getV1GenerationsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.generations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.generations>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1GenerationsJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .generations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.generations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.generations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.generations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1GenerationsJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.generations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1GenerationsJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .generations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.imports.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.imports.post>[0]
            options: Parameters<typeof client.v1.imports.post>[1]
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

export function getV1ImportsJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.imports>[0]>,
) {
  return ['v1', '/v1/imports/{jobId}', toValue(params)] as const
}

export function getV1ImportsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.imports>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.imports>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ImportsJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .imports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ImportsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.imports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.imports>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.imports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.imports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.imports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ImportsJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.imports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ImportsJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .imports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['url-imports']>[0]>,
) {
  return ['v1', '/v1/url-imports/{jobId}', toValue(params)] as const
}

export function getV1UrlImportsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['url-imports']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1)['url-imports']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UrlImportsJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['url-imports'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['url-imports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['url-imports']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['url-imports']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UrlImportsJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['url-imports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UrlImportsJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['url-imports'](toValue(params)).get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['image-to-design-imports']>[0]>,
) {
  return ['v1', '/v1/image-to-design-imports/{jobId}', toValue(params)] as const
}

export function getV1ImageToDesignImportsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['image-to-design-imports']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1)['image-to-design-imports']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ImageToDesignImportsJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['image-to-design-imports'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['image-to-design-imports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['image-to-design-imports']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['image-to-design-imports']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ImageToDesignImportsJobIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1ImageToDesignImportsJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['image-to-design-imports'](toValue(params)).get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.exports.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.exports.post>[0]
            options?: Parameters<typeof client.v1.exports.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1ExportsExportIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.exports>[0]>,
) {
  return ['v1', '/v1/exports/{exportId}', toValue(params)] as const
}

export function getV1ExportsExportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.exports>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.exports>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ExportsExportIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .exports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ExportsExportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.exports>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.exports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.exports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.exports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ExportsExportIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.exports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ExportsExportIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .exports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FoldersFolderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>,
) {
  return ['v1', '/v1/folders/{folderId}', toValue(params)] as const
}

export function getV1FoldersFolderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.folders>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FoldersFolderIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .folders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FoldersFolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FoldersFolderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.folders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FoldersFolderIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .folders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>) {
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
      const { data, error } = await client.v1.folders(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>) {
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
      const { data, error } = await client.v1.folders(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.folders>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/folders/{folderId}/items', toValue(params), keyArgs] as const
}

export function getV1FoldersFolderIdItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.folders>['items']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FoldersFolderIdItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .folders(toValue(params))
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.folders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.folders>['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.folders>['items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FoldersFolderIdItemsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1FoldersFolderIdItemsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .folders(toValue(params))
          .items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.folders.move.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.folders.move.post>[0]
            options?: Parameters<typeof client.v1.folders.move.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.folders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.folders.post>[0]
            options?: Parameters<typeof client.v1.folders.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['image-generations']>[0]>,
) {
  return ['v1', '/v1/image-generations/{jobId}', toValue(params)] as const
}

export function getV1ImageGenerationsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['image-generations']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1)['image-generations']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ImageGenerationsJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['image-generations'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['image-generations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['image-generations']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['image-generations']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ImageGenerationsJobIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1ImageGenerationsJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['image-generations'](toValue(params)).get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['image-transformations']>[0]>,
) {
  return ['v1', '/v1/image-transformations/{jobId}', toValue(params)] as const
}

export function getV1ImageTransformationsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['image-transformations']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1)['image-transformations']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ImageTransformationsJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['image-transformations'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['image-transformations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['image-transformations']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['image-transformations']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ImageTransformationsJobIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1ImageTransformationsJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['image-transformations'](toValue(params)).get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.merges.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.merges.post>[0]
            options?: Parameters<typeof client.v1.merges.post>[1]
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

export function getV1MergesJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.merges>[0]>,
) {
  return ['v1', '/v1/merges/{jobId}', toValue(params)] as const
}

export function getV1MergesJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.merges>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.merges>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1MergesJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .merges(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1MergesJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.merges>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.merges>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.merges>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.merges>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.merges>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MergesJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.merges>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1MergesJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .merges(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.oauth.token.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.oauth.token.post>[0]
            options?: Parameters<typeof client.v1.oauth.token.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.oauth.revoke.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.oauth.revoke.post>[0]
            options?: Parameters<typeof client.v1.oauth.revoke.post>[1]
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

export function getV1OidcJwksQueryOptions(options?: Parameters<typeof client.v1.oidc.jwks.get>[0]) {
  return {
    queryKey: getV1OidcJwksQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.oidc.jwks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1OidcJwks<
  TData = Extract<Awaited<ReturnType<typeof client.v1.oidc.jwks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.oidc.jwks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.oidc.jwks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.oidc.jwks.get>>, { error: null }>['data'],
          ReturnType<typeof getV1OidcJwksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.oidc.jwks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1OidcJwksQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.oidc.jwks.get({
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

export function getV1OidcUserinfoQueryKey() {
  return ['v1', '/v1/oidc/userinfo'] as const
}

export function getV1OidcUserinfoQueryOptions(
  options?: Parameters<typeof client.v1.oidc.userinfo.get>[0],
) {
  return {
    queryKey: getV1OidcUserinfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.oidc.userinfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1OidcUserinfo<
  TData = Extract<Awaited<ReturnType<typeof client.v1.oidc.userinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.oidc.userinfo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.oidc.userinfo.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.oidc.userinfo.get>>, { error: null }>['data'],
          ReturnType<typeof getV1OidcUserinfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.oidc.userinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1OidcUserinfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.oidc.userinfo.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.resizes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.resizes.post>[0]
            options?: Parameters<typeof client.v1.resizes.post>[1]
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

export function getV1ResizesJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.resizes>[0]>,
) {
  return ['v1', '/v1/resizes/{jobId}', toValue(params)] as const
}

export function getV1ResizesJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.resizes>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.resizes>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ResizesJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .resizes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ResizesJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.resizes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.resizes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.resizes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.resizes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.resizes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ResizesJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.resizes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ResizesJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .resizes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1UsersMeQueryKey() {
  return ['v1', '/v1/users/me'] as const
}

export function getV1UsersMeQueryOptions(options?: Parameters<typeof client.v1.users.me.get>[0]) {
  return {
    queryKey: getV1UsersMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1UsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.v1.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.users.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.users.me.get>>, { error: null }>['data'],
          ReturnType<typeof getV1UsersMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1UsersMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.users.me.get({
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

export function getV1UsersMeCapabilitiesQueryKey() {
  return ['v1', '/v1/users/me/capabilities'] as const
}

export function getV1UsersMeCapabilitiesQueryOptions(
  options?: Parameters<typeof client.v1.users.me.capabilities.get>[0],
) {
  return {
    queryKey: getV1UsersMeCapabilitiesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.users.me.capabilities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.users.me.capabilities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.users.me.capabilities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UsersMeCapabilitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.me.capabilities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1UsersMeCapabilitiesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.users.me.capabilities.get({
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

export function getV1UsersMeProfileQueryKey() {
  return ['v1', '/v1/users/me/profile'] as const
}

export function getV1UsersMeProfileQueryOptions(
  options?: Parameters<typeof client.v1.users.me.profile.get>[0],
) {
  return {
    queryKey: getV1UsersMeProfileQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.users.me.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.users.me.profile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.users.me.profile.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UsersMeProfileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.me.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1UsersMeProfileQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.users.me.profile.get({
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
