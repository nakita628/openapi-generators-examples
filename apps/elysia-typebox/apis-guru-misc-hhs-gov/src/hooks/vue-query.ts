import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getResourcesJsonQueryOptions(
  options: Parameters<(typeof client)['resources.json']['get']>[0],
) {
  return {
    queryKey: getResourcesJsonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['resources.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['resources.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['resources.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResourcesJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['resources.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getResourcesJsonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['resources.json'].get({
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

export function getResourcesCampaignsJsonQueryKey(
  options?: Parameters<(typeof client.resources)['campaigns.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/campaigns.json', keyArgs] as const
}

export function getResourcesCampaignsJsonQueryOptions(
  options?: Parameters<(typeof client.resources)['campaigns.json']['get']>[0],
) {
  return {
    queryKey: getResourcesCampaignsJsonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.resources['campaigns.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.resources)['campaigns.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.resources)['campaigns.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResourcesCampaignsJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.resources)['campaigns.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getResourcesCampaignsJsonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.resources['campaigns.json'].get({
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

export function getResourcesCampaignsIdMediaJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.resources.campaigns>[0]>,
  options?: Parameters<ReturnType<typeof client.resources.campaigns>['media.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/campaigns/{id}/media.json', toValue(params), keyArgs] as const
}

export function getResourcesCampaignsIdMediaJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.resources.campaigns>[0]>,
  options?: Parameters<ReturnType<typeof client.resources.campaigns>['media.json']['get']>[0],
) {
  return {
    queryKey: computed(() => getResourcesCampaignsIdMediaJsonQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.resources
        .campaigns(toValue(params))
        ['media.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.resources.campaigns>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources.campaigns>['media.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources.campaigns>['media.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResourcesCampaignsIdMediaJsonQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getResourcesCampaignsIdMediaJsonQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.resources
          .campaigns(toValue(params))
          ['media.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getResourcesLanguagesJsonQueryOptions(
  options?: Parameters<(typeof client.resources)['languages.json']['get']>[0],
) {
  return {
    queryKey: getResourcesLanguagesJsonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.resources['languages.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.resources)['languages.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.resources)['languages.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResourcesLanguagesJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.resources)['languages.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getResourcesLanguagesJsonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.resources['languages.json'].get({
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

export function getResourcesMediaJsonQueryKey(
  options?: Parameters<(typeof client.resources)['media.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/media.json', keyArgs] as const
}

export function getResourcesMediaJsonQueryOptions(
  options?: Parameters<(typeof client.resources)['media.json']['get']>[0],
) {
  return {
    queryKey: getResourcesMediaJsonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.resources['media.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.resources)['media.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.resources)['media.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResourcesMediaJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.resources)['media.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getResourcesMediaJsonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.resources['media.json'].get({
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

export function getResourcesMediaFeaturedJsonQueryKey(
  options?: Parameters<(typeof client.resources.media)['featured.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/media/featured.json', keyArgs] as const
}

export function getResourcesMediaFeaturedJsonQueryOptions(
  options?: Parameters<(typeof client.resources.media)['featured.json']['get']>[0],
) {
  return {
    queryKey: getResourcesMediaFeaturedJsonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.resources.media['featured.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.resources.media)['featured.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.resources.media)['featured.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResourcesMediaFeaturedJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.resources.media)['featured.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getResourcesMediaFeaturedJsonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.resources.media['featured.json'].get({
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

export function getResourcesMediaSearchResultsJsonQueryKey(
  options: Parameters<(typeof client.resources.media)['searchResults.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/media/searchResults.json', keyArgs] as const
}

export function getResourcesMediaSearchResultsJsonQueryOptions(
  options: Parameters<(typeof client.resources.media)['searchResults.json']['get']>[0],
) {
  return {
    queryKey: getResourcesMediaSearchResultsJsonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.resources.media['searchResults.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.resources.media)['searchResults.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.resources.media)['searchResults.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResourcesMediaSearchResultsJsonQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getResourcesMediaSearchResultsJsonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.resources.media['searchResults.json'].get({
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

export function getResourcesMediaIdContentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.resources.media>[0]>,
  options?: Parameters<ReturnType<typeof client.resources.media>['content']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/media/{id}/content', toValue(params), keyArgs] as const
}

export function getResourcesMediaIdContentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.resources.media>[0]>,
  options?: Parameters<ReturnType<typeof client.resources.media>['content']['get']>[0],
) {
  return {
    queryKey: computed(() => getResourcesMediaIdContentQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.resources
        .media(toValue(params))
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.resources.media>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources.media>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources.media>['content']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResourcesMediaIdContentQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getResourcesMediaIdContentQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.resources
          .media(toValue(params))
          .content.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getResourcesMediaIdEmbedJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.resources.media>[0]>,
  options?: Parameters<ReturnType<typeof client.resources.media>['embed.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/media/{id}/embed.json', toValue(params), keyArgs] as const
}

export function getResourcesMediaIdEmbedJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.resources.media>[0]>,
  options?: Parameters<ReturnType<typeof client.resources.media>['embed.json']['get']>[0],
) {
  return {
    queryKey: computed(() => getResourcesMediaIdEmbedJsonQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.resources
        .media(toValue(params))
        ['embed.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.resources.media>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources.media>['embed.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources.media>['embed.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResourcesMediaIdEmbedJsonQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getResourcesMediaIdEmbedJsonQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.resources
          .media(toValue(params))
          ['embed.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getResourcesMediaIdPreviewJpgQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.resources.media>[0]>,
) {
  return ['resources', '/resources/media/{id}/preview.jpg', toValue(params)] as const
}

export function getResourcesMediaIdPreviewJpgQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.resources.media>[0]>,
  options?: Parameters<ReturnType<typeof client.resources.media>['preview.jpg']['get']>[0],
) {
  return {
    queryKey: computed(() => getResourcesMediaIdPreviewJpgQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.resources
        .media(toValue(params))
        ['preview.jpg'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.resources.media>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources.media>['preview.jpg']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources.media>['preview.jpg']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResourcesMediaIdPreviewJpgQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getResourcesMediaIdPreviewJpgQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.resources
          .media(toValue(params))
          ['preview.jpg'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getResourcesMediaIdThumbnailJpgQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.resources.media>[0]>,
) {
  return ['resources', '/resources/media/{id}/thumbnail.jpg', toValue(params)] as const
}

export function getResourcesMediaIdThumbnailJpgQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.resources.media>[0]>,
  options?: Parameters<ReturnType<typeof client.resources.media>['thumbnail.jpg']['get']>[0],
) {
  return {
    queryKey: computed(() => getResourcesMediaIdThumbnailJpgQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.resources
        .media(toValue(params))
        ['thumbnail.jpg'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.resources.media>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources.media>['thumbnail.jpg']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.resources.media>['thumbnail.jpg']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResourcesMediaIdThumbnailJpgQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getResourcesMediaIdThumbnailJpgQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.resources
          .media(toValue(params))
          ['thumbnail.jpg'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getResourcesMediaIdYoutubeMetaDataJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.resources.media>[0]>,
) {
  return ['resources', '/resources/media/{id}/youtubeMetaData.json', toValue(params)] as const
}

export function getResourcesMediaIdYoutubeMetaDataJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.resources.media>[0]>,
  options?: Parameters<ReturnType<typeof client.resources.media>['youtubeMetaData.json']['get']>[0],
) {
  return {
    queryKey: computed(() => getResourcesMediaIdYoutubeMetaDataJsonQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.resources
        .media(toValue(params))
        ['youtubeMetaData.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.resources.media>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.resources.media>['youtubeMetaData.json']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.resources.media>['youtubeMetaData.json']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getResourcesMediaIdYoutubeMetaDataJsonQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getResourcesMediaIdYoutubeMetaDataJsonQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.resources
          .media(toValue(params))
          ['youtubeMetaData.json'].get({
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

export function getResourcesSourcesJsonQueryKey(
  options?: Parameters<(typeof client.resources)['sources.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['resources', '/resources/sources.json', keyArgs] as const
}

export function getResourcesSourcesJsonQueryOptions(
  options?: Parameters<(typeof client.resources)['sources.json']['get']>[0],
) {
  return {
    queryKey: getResourcesSourcesJsonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.resources['sources.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.resources)['sources.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.resources)['sources.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResourcesSourcesJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.resources)['sources.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getResourcesSourcesJsonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.resources['sources.json'].get({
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
