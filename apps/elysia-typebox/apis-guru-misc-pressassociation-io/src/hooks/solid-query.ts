import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function getAssetQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.asset.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.asset.get>>['error'], null>,
>(options?: Parameters<typeof client.asset.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.asset.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssetQueryKey>
  >({
    queryKey: getAssetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.asset.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAsset<
  TData = Extract<Awaited<ReturnType<typeof client.asset.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.asset.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.asset.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAssetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.asset.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAssetAssetIdQueryKey(
  params: Parameters<typeof client.asset>[0],
  options?: Parameters<ReturnType<typeof client.asset>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['asset', '/asset/{assetId}', params, keyArgs] as const
}

export function getAssetAssetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.asset>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.asset>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.asset>[0],
  options?: Parameters<ReturnType<typeof client.asset>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.asset>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssetAssetIdQueryKey>
  >({
    queryKey: getAssetAssetIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .asset(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssetAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.asset>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.asset>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.asset>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.asset>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetAssetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.asset>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssetAssetIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAssetAssetIdContributorQueryKey(
  params: Parameters<typeof client.asset>[0],
  options?: Parameters<ReturnType<typeof client.asset>['contributor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['asset', '/asset/{assetId}/contributor', params, keyArgs] as const
}

export function getAssetAssetIdContributorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.asset>['contributor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asset>['contributor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.asset>[0],
  options?: Parameters<ReturnType<typeof client.asset>['contributor']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.asset>['contributor']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetAssetIdContributorQueryKey>
  >({
    queryKey: getAssetAssetIdContributorQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .asset(params)
        .contributor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssetAssetIdContributor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.asset>['contributor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.asset>['contributor']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.asset>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.asset>['contributor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetAssetIdContributorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.asset>['contributor']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssetAssetIdContributorQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCatalogueQueryKey() {
  return ['catalogue', '/catalogue'] as const
}

export function getCatalogueQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.catalogue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogue.get>>['error'], null>,
>(options?: Parameters<typeof client.catalogue.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.catalogue.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogueQueryKey>
  >({
    queryKey: getCatalogueQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalogue.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCatalogue<
  TData = Extract<Awaited<ReturnType<typeof client.catalogue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogue.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.catalogue.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCatalogueQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalogue.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCatalogueQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCatalogueCatalogueIdQueryKey(params: Parameters<typeof client.catalogue>[0]) {
  return ['catalogue', '/catalogue/{catalogueId}', params] as const
}

export function getCatalogueCatalogueIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogue>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.catalogue>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.catalogue>[0],
  options?: Parameters<ReturnType<typeof client.catalogue>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogue>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogueCatalogueIdQueryKey>
  >({
    queryKey: getCatalogueCatalogueIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .catalogue(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCatalogueCatalogueId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogue>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.catalogue>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.catalogue>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catalogue>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCatalogueCatalogueIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogue>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCatalogueCatalogueIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCatalogueCatalogueIdAssetQueryKey(
  params: Parameters<typeof client.catalogue>[0],
  options?: Parameters<ReturnType<typeof client.catalogue>['asset']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalogue', '/catalogue/{catalogueId}/asset', params, keyArgs] as const
}

export function getCatalogueCatalogueIdAssetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogue>['asset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogue>['asset']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogue>[0],
  options?: Parameters<ReturnType<typeof client.catalogue>['asset']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogue>['asset']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogueCatalogueIdAssetQueryKey>
  >({
    queryKey: getCatalogueCatalogueIdAssetQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .catalogue(params)
        .asset.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCatalogueCatalogueIdAsset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogue>['asset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogue>['asset']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.catalogue>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.catalogue>['asset']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCatalogueCatalogueIdAssetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogue>['asset']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCatalogueCatalogueIdAssetQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCatalogueCatalogueIdAssetAssetIdQueryKey(
  params: Parameters<typeof client.catalogue>[0],
  params2: Parameters<ReturnType<typeof client.catalogue>['asset']>[0],
) {
  return ['catalogue', '/catalogue/{catalogueId}/asset/{assetId}', params, params2] as const
}

export function getCatalogueCatalogueIdAssetAssetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.catalogue>['asset']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.catalogue>['asset']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogue>[0],
  params2: Parameters<ReturnType<typeof client.catalogue>['asset']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.catalogue>['asset']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.catalogue>['asset']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogueCatalogueIdAssetAssetIdQueryKey>
  >({
    queryKey: getCatalogueCatalogueIdAssetAssetIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .catalogue(params)
        .asset(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCatalogueCatalogueIdAssetAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.catalogue>['asset']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.catalogue>['asset']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.catalogue>[0],
  params2: () => Parameters<ReturnType<typeof client.catalogue>['asset']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.catalogue>['asset']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCatalogueCatalogueIdAssetAssetIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.catalogue>['asset']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCatalogueCatalogueIdAssetAssetIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getChannelQueryKey(options?: Parameters<typeof client.channel.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channel', '/channel', keyArgs] as const
}

export function getChannelQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.channel.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channel.get>>['error'], null>,
>(options?: Parameters<typeof client.channel.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.channel.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChannelQueryKey>
  >({
    queryKey: getChannelQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.channel.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createChannel<
  TData = Extract<Awaited<ReturnType<typeof client.channel.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channel.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.channel.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getChannelQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.channel.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChannelQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getChannelChannelIdQueryKey(
  params: Parameters<typeof client.channel>[0],
  options?: Parameters<ReturnType<typeof client.channel>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channel', '/channel/{channelId}', params, keyArgs] as const
}

export function getChannelChannelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channel>[0],
  options?: Parameters<ReturnType<typeof client.channel>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChannelChannelIdQueryKey>
  >({
    queryKey: getChannelChannelIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .channel(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createChannelChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.channel>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.channel>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getChannelChannelIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.channel>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChannelChannelIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getContributorQueryKey(options?: Parameters<typeof client.contributor.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contributor', '/contributor', keyArgs] as const
}

export function getContributorQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.contributor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contributor.get>>['error'], null>,
>(options?: Parameters<typeof client.contributor.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contributor.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContributorQueryKey>
  >({
    queryKey: getContributorQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contributor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createContributor<
  TData = Extract<Awaited<ReturnType<typeof client.contributor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contributor.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.contributor.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getContributorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contributor.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContributorQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getContributorContributorIdQueryKey(
  params: Parameters<typeof client.contributor>[0],
  options?: Parameters<ReturnType<typeof client.contributor>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contributor', '/contributor/{contributorId}', params, keyArgs] as const
}

export function getContributorContributorIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contributor>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contributor>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contributor>[0],
  options?: Parameters<ReturnType<typeof client.contributor>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contributor>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContributorContributorIdQueryKey>
  >({
    queryKey: getContributorContributorIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contributor(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createContributorContributorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contributor>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contributor>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.contributor>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contributor>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getContributorContributorIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contributor>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getContributorContributorIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getFeatureQueryKey(options?: Parameters<typeof client.feature.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['feature', '/feature', keyArgs] as const
}

export function getFeatureQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.feature.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feature.get>>['error'], null>,
>(options?: Parameters<typeof client.feature.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.feature.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFeatureQueryKey>
  >({
    queryKey: getFeatureQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.feature.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFeature<
  TData = Extract<Awaited<ReturnType<typeof client.feature.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feature.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.feature.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFeatureQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.feature.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFeatureQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getFeatureTypeQueryKey() {
  return ['feature-type', '/feature-type'] as const
}

export function getFeatureTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['feature-type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['feature-type']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['feature-type']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['feature-type']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFeatureTypeQueryKey>
  >({
    queryKey: getFeatureTypeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['feature-type'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFeatureType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['feature-type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['feature-type']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['feature-type']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFeatureTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['feature-type']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFeatureTypeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getFeatureFeatureIdQueryKey(params: Parameters<typeof client.feature>[0]) {
  return ['feature', '/feature/{featureId}', params] as const
}

export function getFeatureFeatureIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.feature>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feature>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.feature>[0],
  options?: Parameters<ReturnType<typeof client.feature>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.feature>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFeatureFeatureIdQueryKey>
  >({
    queryKey: getFeatureFeatureIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .feature(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFeatureFeatureId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.feature>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feature>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.feature>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.feature>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFeatureFeatureIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.feature>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFeatureFeatureIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPlatformQueryKey(options?: Parameters<typeof client.platform.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['platform', '/platform', keyArgs] as const
}

export function getPlatformQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.platform.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platform.get>>['error'], null>,
>(options?: Parameters<typeof client.platform.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.platform.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformQueryKey>
  >({
    queryKey: getPlatformQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.platform.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPlatform<
  TData = Extract<Awaited<ReturnType<typeof client.platform.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.platform.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.platform.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPlatformQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.platform.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlatformQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPlatformPlatformIdQueryKey(params: Parameters<typeof client.platform>[0]) {
  return ['platform', '/platform/{platformId}', params] as const
}

export function getPlatformPlatformIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.platform>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.platform>[0],
  options?: Parameters<ReturnType<typeof client.platform>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.platform>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformPlatformIdQueryKey>
  >({
    queryKey: getPlatformPlatformIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .platform(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlatformPlatformId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.platform>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.platform>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.platform>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlatformPlatformIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platform>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlatformPlatformIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPlatformPlatformIdRegionQueryKey(
  params: Parameters<typeof client.platform>[0],
  options?: Parameters<ReturnType<typeof client.platform>['region']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['platform', '/platform/{platformId}/region', params, keyArgs] as const
}

export function getPlatformPlatformIdRegionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform>['region']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform>['region']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.platform>[0],
  options?: Parameters<ReturnType<typeof client.platform>['region']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.platform>['region']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlatformPlatformIdRegionQueryKey>
  >({
    queryKey: getPlatformPlatformIdRegionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .platform(params)
        .region.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlatformPlatformIdRegion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.platform>['region']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.platform>['region']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.platform>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.platform>['region']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlatformPlatformIdRegionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.platform>['region']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPlatformPlatformIdRegionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getScheduleQueryKey(options: Parameters<typeof client.schedule.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedule', '/schedule', keyArgs] as const
}

export function getScheduleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.get>>['error'], null>,
>(options: Parameters<typeof client.schedule.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScheduleQueryKey>
  >({
    queryKey: getScheduleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedule.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSchedule<
  TData = Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getScheduleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedule.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getScheduleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
