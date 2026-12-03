import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getResourcesKey() {
  return ['resources'] as const
}

export function getResourcesJsonKey() {
  return ['resources.json'] as const
}

export function getResourcesJsonQueryKey(
  options: Parameters<(typeof client)['resources.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources.json', '/resources.json', keyArgs] as const
}

export function getResourcesJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['resources.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['resources.json']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['resources.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['resources.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesJsonQueryKey>
  >({
    queryKey: getResourcesJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['resources.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['resources.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['resources.json']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['resources.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['resources.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getResourcesJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseResourcesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['resources.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['resources.json']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['resources.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['resources.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getResourcesJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getResourcesCampaignsJsonQueryKey(
  options?: Parameters<(typeof client.resources)['campaigns.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/campaigns.json', keyArgs] as const
}

export function getResourcesCampaignsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.resources)['campaigns.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.resources)['campaigns.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.resources)['campaigns.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.resources)['campaigns.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesCampaignsJsonQueryKey>
  >({
    queryKey: getResourcesCampaignsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources['campaigns.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesCampaignsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.resources)['campaigns.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.resources)['campaigns.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.resources)['campaigns.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesCampaignsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.resources)['campaigns.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getResourcesCampaignsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseResourcesCampaignsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.resources)['campaigns.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.resources)['campaigns.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.resources)['campaigns.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesCampaignsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.resources)['campaigns.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getResourcesCampaignsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getResourcesCampaignsIdMediaJsonQueryKey(
  params: Parameters<typeof client.resources.campaigns>[0],
  options?: Parameters<ReturnType<typeof client.resources.campaigns>['media.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/campaigns/{id}/media.json', params, keyArgs] as const
}

export function getResourcesCampaignsIdMediaJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.campaigns>['media.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.resources.campaigns>['media.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.campaigns>[0],
  options?: Parameters<ReturnType<typeof client.resources.campaigns>['media.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources.campaigns>['media.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesCampaignsIdMediaJsonQueryKey>
  >({
    queryKey: getResourcesCampaignsIdMediaJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources
        .campaigns(params)
        ['media.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesCampaignsIdMediaJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.campaigns>['media.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.resources.campaigns>['media.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.campaigns>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources.campaigns>['media.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesCampaignsIdMediaJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources.campaigns>['media.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getResourcesCampaignsIdMediaJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseResourcesCampaignsIdMediaJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.campaigns>['media.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.resources.campaigns>['media.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.campaigns>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources.campaigns>['media.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesCampaignsIdMediaJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources.campaigns>['media.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getResourcesCampaignsIdMediaJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getResourcesLanguagesJsonQueryKey(
  options?: Parameters<(typeof client.resources)['languages.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/languages.json', keyArgs] as const
}

export function getResourcesLanguagesJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.resources)['languages.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.resources)['languages.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.resources)['languages.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.resources)['languages.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesLanguagesJsonQueryKey>
  >({
    queryKey: getResourcesLanguagesJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources['languages.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesLanguagesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.resources)['languages.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.resources)['languages.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.resources)['languages.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesLanguagesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.resources)['languages.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getResourcesLanguagesJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseResourcesLanguagesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.resources)['languages.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.resources)['languages.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.resources)['languages.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesLanguagesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.resources)['languages.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getResourcesLanguagesJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getResourcesMediaJsonQueryKey(
  options?: Parameters<(typeof client.resources)['media.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/media.json', keyArgs] as const
}

export function getResourcesMediaJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.resources)['media.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.resources)['media.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.resources)['media.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.resources)['media.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesMediaJsonQueryKey>
  >({
    queryKey: getResourcesMediaJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources['media.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesMediaJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.resources)['media.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.resources)['media.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.resources)['media.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesMediaJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.resources)['media.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getResourcesMediaJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseResourcesMediaJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.resources)['media.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.resources)['media.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.resources)['media.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesMediaJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.resources)['media.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getResourcesMediaJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getResourcesMediaFeaturedJsonQueryKey(
  options?: Parameters<(typeof client.resources.media)['featured.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/media/featured.json', keyArgs] as const
}

export function getResourcesMediaFeaturedJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.resources.media)['featured.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.resources.media)['featured.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.resources.media)['featured.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.resources.media)['featured.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesMediaFeaturedJsonQueryKey>
  >({
    queryKey: getResourcesMediaFeaturedJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources.media['featured.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesMediaFeaturedJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.resources.media)['featured.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.resources.media)['featured.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.resources.media)['featured.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesMediaFeaturedJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.resources.media)['featured.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getResourcesMediaFeaturedJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseResourcesMediaFeaturedJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.resources.media)['featured.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.resources.media)['featured.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.resources.media)['featured.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesMediaFeaturedJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.resources.media)['featured.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getResourcesMediaFeaturedJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getResourcesMediaSearchResultsJsonQueryKey(
  options: Parameters<(typeof client.resources.media)['searchResults.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/media/searchResults.json', keyArgs] as const
}

export function getResourcesMediaSearchResultsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.resources.media)['searchResults.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.resources.media)['searchResults.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.resources.media)['searchResults.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.resources.media)['searchResults.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesMediaSearchResultsJsonQueryKey>
  >({
    queryKey: getResourcesMediaSearchResultsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources.media['searchResults.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesMediaSearchResultsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.resources.media)['searchResults.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.resources.media)['searchResults.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.resources.media)['searchResults.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesMediaSearchResultsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.resources.media)['searchResults.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getResourcesMediaSearchResultsJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseResourcesMediaSearchResultsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.resources.media)['searchResults.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.resources.media)['searchResults.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.resources.media)['searchResults.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesMediaSearchResultsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.resources.media)['searchResults.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getResourcesMediaSearchResultsJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getResourcesMediaIdContentQueryKey(
  params: Parameters<typeof client.resources.media>[0],
  options?: Parameters<ReturnType<typeof client.resources.media>['content']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/media/{id}/content', params, keyArgs] as const
}

export function getResourcesMediaIdContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.media>[0],
  options?: Parameters<ReturnType<typeof client.resources.media>['content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources.media>['content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesMediaIdContentQueryKey>
  >({
    queryKey: getResourcesMediaIdContentQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources
        .media(params)
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesMediaIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.media>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources.media>['content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesMediaIdContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources.media>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getResourcesMediaIdContentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseResourcesMediaIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.media>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources.media>['content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesMediaIdContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources.media>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getResourcesMediaIdContentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getResourcesMediaIdEmbedJsonQueryKey(
  params: Parameters<typeof client.resources.media>[0],
  options?: Parameters<ReturnType<typeof client.resources.media>['embed.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/media/{id}/embed.json', params, keyArgs] as const
}

export function getResourcesMediaIdEmbedJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['embed.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['embed.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.media>[0],
  options?: Parameters<ReturnType<typeof client.resources.media>['embed.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources.media>['embed.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesMediaIdEmbedJsonQueryKey>
  >({
    queryKey: getResourcesMediaIdEmbedJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources
        .media(params)
        ['embed.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesMediaIdEmbedJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['embed.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['embed.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.media>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources.media>['embed.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesMediaIdEmbedJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources.media>['embed.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getResourcesMediaIdEmbedJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseResourcesMediaIdEmbedJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['embed.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['embed.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.media>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources.media>['embed.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesMediaIdEmbedJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources.media>['embed.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getResourcesMediaIdEmbedJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getResourcesMediaIdPreviewJpgQueryKey(
  params: Parameters<typeof client.resources.media>[0],
) {
  return ['resources', '/resources/media/{id}/preview.jpg', params] as const
}

export function getResourcesMediaIdPreviewJpgQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['preview.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['preview.jpg']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.media>[0],
  options?: Parameters<ReturnType<typeof client.resources.media>['preview.jpg']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources.media>['preview.jpg']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesMediaIdPreviewJpgQueryKey>
  >({
    queryKey: getResourcesMediaIdPreviewJpgQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources
        .media(params)
        ['preview.jpg'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesMediaIdPreviewJpg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['preview.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['preview.jpg']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.media>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources.media>['preview.jpg']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesMediaIdPreviewJpgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources.media>['preview.jpg']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getResourcesMediaIdPreviewJpgQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseResourcesMediaIdPreviewJpg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['preview.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['preview.jpg']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.media>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources.media>['preview.jpg']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesMediaIdPreviewJpgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources.media>['preview.jpg']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getResourcesMediaIdPreviewJpgQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getResourcesMediaIdThumbnailJpgQueryKey(
  params: Parameters<typeof client.resources.media>[0],
) {
  return ['resources', '/resources/media/{id}/thumbnail.jpg', params] as const
}

export function getResourcesMediaIdThumbnailJpgQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['thumbnail.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['thumbnail.jpg']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.media>[0],
  options?: Parameters<ReturnType<typeof client.resources.media>['thumbnail.jpg']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources.media>['thumbnail.jpg']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesMediaIdThumbnailJpgQueryKey>
  >({
    queryKey: getResourcesMediaIdThumbnailJpgQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources
        .media(params)
        ['thumbnail.jpg'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesMediaIdThumbnailJpg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['thumbnail.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['thumbnail.jpg']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.media>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources.media>['thumbnail.jpg']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesMediaIdThumbnailJpgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources.media>['thumbnail.jpg']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getResourcesMediaIdThumbnailJpgQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseResourcesMediaIdThumbnailJpg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['thumbnail.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['thumbnail.jpg']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.media>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resources.media>['thumbnail.jpg']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesMediaIdThumbnailJpgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.resources.media>['thumbnail.jpg']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getResourcesMediaIdThumbnailJpgQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getResourcesMediaIdYoutubeMetaDataJsonQueryKey(
  params: Parameters<typeof client.resources.media>[0],
) {
  return ['resources', '/resources/media/{id}/youtubeMetaData.json', params] as const
}

export function getResourcesMediaIdYoutubeMetaDataJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['youtubeMetaData.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.resources.media>['youtubeMetaData.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.media>[0],
  options?: Parameters<ReturnType<typeof client.resources.media>['youtubeMetaData.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resources.media>['youtubeMetaData.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesMediaIdYoutubeMetaDataJsonQueryKey>
  >({
    queryKey: getResourcesMediaIdYoutubeMetaDataJsonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources
        .media(params)
        ['youtubeMetaData.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesMediaIdYoutubeMetaDataJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['youtubeMetaData.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.resources.media>['youtubeMetaData.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.media>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.resources.media>['youtubeMetaData.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesMediaIdYoutubeMetaDataJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.resources.media>['youtubeMetaData.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getResourcesMediaIdYoutubeMetaDataJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseResourcesMediaIdYoutubeMetaDataJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.resources.media>['youtubeMetaData.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.resources.media>['youtubeMetaData.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.resources.media>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.resources.media>['youtubeMetaData.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesMediaIdYoutubeMetaDataJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.resources.media>['youtubeMetaData.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getResourcesMediaIdYoutubeMetaDataJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getResourcesSourcesJsonQueryKey(
  options?: Parameters<(typeof client.resources)['sources.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/sources.json', keyArgs] as const
}

export function getResourcesSourcesJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.resources)['sources.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.resources)['sources.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.resources)['sources.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.resources)['sources.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesSourcesJsonQueryKey>
  >({
    queryKey: getResourcesSourcesJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources['sources.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResourcesSourcesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.resources)['sources.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.resources)['sources.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.resources)['sources.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesSourcesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.resources)['sources.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getResourcesSourcesJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseResourcesSourcesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.resources)['sources.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.resources)['sources.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.resources)['sources.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesSourcesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.resources)['sources.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getResourcesSourcesJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
