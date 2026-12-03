import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getAssetKey() {
  return ['asset'] as const
}

export function getCatalogueKey() {
  return ['catalogue'] as const
}

export function getChannelKey() {
  return ['channel'] as const
}

export function getContributorKey() {
  return ['contributor'] as const
}

export function getFeatureKey() {
  return ['feature'] as const
}

export function getFeatureTypeKey() {
  return ['feature-type'] as const
}

export function getPlatformKey() {
  return ['platform'] as const
}

export function getScheduleKey() {
  return ['schedule'] as const
}

export function getAssetQueryKey(options?: Parameters<typeof client.asset.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['asset', '/asset', keyArgs] as const
}

export function getAssetQueryOptions(options?: Parameters<typeof client.asset.get>[0]) {
  return {
    queryKey: getAssetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.asset.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAsset<
  TData = Extract<Awaited<ReturnType<typeof client.asset.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.asset.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.asset.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.asset.get>>, { error: null }>['data'],
          ReturnType<typeof getAssetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.asset.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAssetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.asset.get({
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

export function getAssetAssetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.asset>[0]>,
  options?: Parameters<ReturnType<typeof client.asset>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['asset', '/asset/{assetId}', toValue(params), keyArgs] as const
}

export function getAssetAssetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.asset>[0]>,
  options?: Parameters<ReturnType<typeof client.asset>['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetAssetIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .asset(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssetAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.asset>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.asset>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.asset>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.asset>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.asset>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetAssetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.asset>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssetAssetIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .asset(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssetAssetIdContributorQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.asset>[0]>,
  options?: Parameters<ReturnType<typeof client.asset>['contributor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['asset', '/asset/{assetId}/contributor', toValue(params), keyArgs] as const
}

export function getAssetAssetIdContributorQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.asset>[0]>,
  options?: Parameters<ReturnType<typeof client.asset>['contributor']['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetAssetIdContributorQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .asset(toValue(params))
        .contributor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssetAssetIdContributor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.asset>['contributor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asset>['contributor']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.asset>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.asset>['contributor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.asset>['contributor']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetAssetIdContributorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.asset>['contributor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssetAssetIdContributorQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .asset(toValue(params))
          .contributor.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCatalogueQueryKey() {
  return ['catalogue', '/catalogue'] as const
}

export function getCatalogueQueryOptions(options?: Parameters<typeof client.catalogue.get>[0]) {
  return {
    queryKey: getCatalogueQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.catalogue.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCatalogue<
  TData = Extract<Awaited<ReturnType<typeof client.catalogue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogue.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.catalogue.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.catalogue.get>>, { error: null }>['data'],
          ReturnType<typeof getCatalogueQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalogue.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCatalogueQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.catalogue.get({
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

export function getCatalogueCatalogueIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogue>[0]>,
) {
  return ['catalogue', '/catalogue/{catalogueId}', toValue(params)] as const
}

export function getCatalogueCatalogueIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogue>[0]>,
  options?: Parameters<ReturnType<typeof client.catalogue>['get']>[0],
) {
  return {
    queryKey: computed(() => getCatalogueCatalogueIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .catalogue(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCatalogueCatalogueId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogue>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.catalogue>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogue>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catalogue>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catalogue>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCatalogueCatalogueIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogue>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCatalogueCatalogueIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .catalogue(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCatalogueCatalogueIdAssetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogue>[0]>,
  options?: Parameters<ReturnType<typeof client.catalogue>['asset']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogue', '/catalogue/{catalogueId}/asset', toValue(params), keyArgs] as const
}

export function getCatalogueCatalogueIdAssetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogue>[0]>,
  options?: Parameters<ReturnType<typeof client.catalogue>['asset']['get']>[0],
) {
  return {
    queryKey: computed(() => getCatalogueCatalogueIdAssetQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .catalogue(toValue(params))
        .asset.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCatalogueCatalogueIdAsset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogue>['asset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogue>['asset']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogue>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catalogue>['asset']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catalogue>['asset']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCatalogueCatalogueIdAssetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogue>['asset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCatalogueCatalogueIdAssetQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .catalogue(toValue(params))
          .asset.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCatalogueCatalogueIdAssetAssetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogue>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.catalogue>['asset']>[0]>,
) {
  return [
    'catalogue',
    '/catalogue/{catalogueId}/asset/{assetId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCatalogueCatalogueIdAssetAssetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogue>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.catalogue>['asset']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.catalogue>['asset']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCatalogueCatalogueIdAssetAssetIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .catalogue(toValue(params))
        .asset(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCatalogueCatalogueIdAssetAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.catalogue>['asset']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.catalogue>['asset']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.catalogue>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.catalogue>['asset']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.catalogue>['asset']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.catalogue>['asset']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCatalogueCatalogueIdAssetAssetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.catalogue>['asset']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCatalogueCatalogueIdAssetAssetIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .catalogue(toValue(params))
          .asset(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChannelQueryKey(options?: Parameters<typeof client.channel.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channel', '/channel', keyArgs] as const
}

export function getChannelQueryOptions(options?: Parameters<typeof client.channel.get>[0]) {
  return {
    queryKey: getChannelQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.channel.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChannel<
  TData = Extract<Awaited<ReturnType<typeof client.channel.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channel.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.channel.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.channel.get>>, { error: null }>['data'],
          ReturnType<typeof getChannelQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.channel.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChannelQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.channel.get({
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

export function getChannelChannelIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  options?: Parameters<ReturnType<typeof client.channel>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channel', '/channel/{channelId}', toValue(params), keyArgs] as const
}

export function getChannelChannelIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  options?: Parameters<ReturnType<typeof client.channel>['get']>[0],
) {
  return {
    queryKey: computed(() => getChannelChannelIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .channel(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChannelChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.channel>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChannelChannelIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channel>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChannelChannelIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .channel(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContributorQueryKey(options?: Parameters<typeof client.contributor.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contributor', '/contributor', keyArgs] as const
}

export function getContributorQueryOptions(options?: Parameters<typeof client.contributor.get>[0]) {
  return {
    queryKey: getContributorQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contributor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContributor<
  TData = Extract<Awaited<ReturnType<typeof client.contributor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contributor.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.contributor.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.contributor.get>>, { error: null }>['data'],
          ReturnType<typeof getContributorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contributor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContributorQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contributor.get({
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

export function getContributorContributorIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.contributor>[0]>,
  options?: Parameters<ReturnType<typeof client.contributor>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contributor', '/contributor/{contributorId}', toValue(params), keyArgs] as const
}

export function getContributorContributorIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contributor>[0]>,
  options?: Parameters<ReturnType<typeof client.contributor>['get']>[0],
) {
  return {
    queryKey: computed(() => getContributorContributorIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .contributor(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContributorContributorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contributor>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contributor>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contributor>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contributor>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contributor>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContributorContributorIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contributor>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContributorContributorIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .contributor(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFeatureQueryKey(options?: Parameters<typeof client.feature.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['feature', '/feature', keyArgs] as const
}

export function getFeatureQueryOptions(options?: Parameters<typeof client.feature.get>[0]) {
  return {
    queryKey: getFeatureQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.feature.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFeature<
  TData = Extract<Awaited<ReturnType<typeof client.feature.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feature.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.feature.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.feature.get>>, { error: null }>['data'],
          ReturnType<typeof getFeatureQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.feature.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFeatureQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.feature.get({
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

export function getFeatureTypeQueryKey() {
  return ['feature-type', '/feature-type'] as const
}

export function getFeatureTypeQueryOptions(
  options?: Parameters<(typeof client)['feature-type']['get']>[0],
) {
  return {
    queryKey: getFeatureTypeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['feature-type'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFeatureType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['feature-type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['feature-type']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['feature-type']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['feature-type']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFeatureTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['feature-type']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFeatureTypeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['feature-type'].get({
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

export function getFeatureFeatureIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.feature>[0]>,
) {
  return ['feature', '/feature/{featureId}', toValue(params)] as const
}

export function getFeatureFeatureIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.feature>[0]>,
  options?: Parameters<ReturnType<typeof client.feature>['get']>[0],
) {
  return {
    queryKey: computed(() => getFeatureFeatureIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .feature(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFeatureFeatureId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.feature>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feature>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.feature>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.feature>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.feature>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFeatureFeatureIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.feature>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFeatureFeatureIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .feature(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlatformQueryKey(options?: Parameters<typeof client.platform.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['platform', '/platform', keyArgs] as const
}

export function getPlatformQueryOptions(options?: Parameters<typeof client.platform.get>[0]) {
  return {
    queryKey: getPlatformQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.platform.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlatform<
  TData = Extract<Awaited<ReturnType<typeof client.platform.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platform.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.platform.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.platform.get>>, { error: null }>['data'],
          ReturnType<typeof getPlatformQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlatformQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.platform.get({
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

export function getPlatformPlatformIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.platform>[0]>,
) {
  return ['platform', '/platform/{platformId}', toValue(params)] as const
}

export function getPlatformPlatformIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.platform>[0]>,
  options?: Parameters<ReturnType<typeof client.platform>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlatformPlatformIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .platform(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformPlatformId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.platform>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.platform>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.platform>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.platform>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformPlatformIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platform>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPlatformPlatformIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .platform(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlatformPlatformIdRegionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.platform>[0]>,
  options?: Parameters<ReturnType<typeof client.platform>['region']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['platform', '/platform/{platformId}/region', toValue(params), keyArgs] as const
}

export function getPlatformPlatformIdRegionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.platform>[0]>,
  options?: Parameters<ReturnType<typeof client.platform>['region']['get']>[0],
) {
  return {
    queryKey: computed(() => getPlatformPlatformIdRegionQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .platform(toValue(params))
        .region.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePlatformPlatformIdRegion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform>['region']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform>['region']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.platform>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.platform>['region']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.platform>['region']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlatformPlatformIdRegionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platform>['region']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPlatformPlatformIdRegionQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .platform(toValue(params))
          .region.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getScheduleQueryKey(options: Parameters<typeof client.schedule.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedule', '/schedule', keyArgs] as const
}

export function getScheduleQueryOptions(options: Parameters<typeof client.schedule.get>[0]) {
  return {
    queryKey: getScheduleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedule.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedule<
  TData = Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
          ReturnType<typeof getScheduleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedule.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getScheduleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedule.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
