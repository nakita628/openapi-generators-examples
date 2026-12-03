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

export function getBestPodcastsKey() {
  return ['best_podcasts'] as const
}

export function getCuratedPodcastsKey() {
  return ['curated_podcasts'] as const
}

export function getEpisodesKey() {
  return ['episodes'] as const
}

export function getGenresKey() {
  return ['genres'] as const
}

export function getJustListenKey() {
  return ['just_listen'] as const
}

export function getLanguagesKey() {
  return ['languages'] as const
}

export function getPlaylistsKey() {
  return ['playlists'] as const
}

export function getPodcastsKey() {
  return ['podcasts'] as const
}

export function getRegionsKey() {
  return ['regions'] as const
}

export function getRelatedSearchesKey() {
  return ['related_searches'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getSpellcheckKey() {
  return ['spellcheck'] as const
}

export function getTrendingSearchesKey() {
  return ['trending_searches'] as const
}

export function getTypeaheadKey() {
  return ['typeahead'] as const
}

export function getBestPodcastsQueryKey(options: Parameters<typeof client.best_podcasts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['best_podcasts', '/best_podcasts', keyArgs] as const
}

export function getBestPodcastsQueryOptions(
  options: Parameters<typeof client.best_podcasts.get>[0],
) {
  return {
    queryKey: getBestPodcastsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.best_podcasts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBestPodcasts<
  TData = Extract<Awaited<ReturnType<typeof client.best_podcasts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.best_podcasts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.best_podcasts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.best_podcasts.get>>, { error: null }>['data'],
          ReturnType<typeof getBestPodcastsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.best_podcasts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBestPodcastsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.best_podcasts.get({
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

export function getCuratedPodcastsQueryKey(
  options: Parameters<typeof client.curated_podcasts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['curated_podcasts', '/curated_podcasts', keyArgs] as const
}

export function getCuratedPodcastsQueryOptions(
  options: Parameters<typeof client.curated_podcasts.get>[0],
) {
  return {
    queryKey: getCuratedPodcastsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.curated_podcasts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCuratedPodcasts<
  TData = Extract<Awaited<ReturnType<typeof client.curated_podcasts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.curated_podcasts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.curated_podcasts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.curated_podcasts.get>>, { error: null }>['data'],
          ReturnType<typeof getCuratedPodcastsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.curated_podcasts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCuratedPodcastsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.curated_podcasts.get({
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

export function getCuratedPodcastsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.curated_podcasts>[0]>,
) {
  return ['curated_podcasts', '/curated_podcasts/{id}', toValue(params)] as const
}

export function getCuratedPodcastsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.curated_podcasts>[0]>,
  options: Parameters<ReturnType<typeof client.curated_podcasts>['get']>[0],
) {
  return {
    queryKey: computed(() => getCuratedPodcastsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .curated_podcasts(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCuratedPodcastsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.curated_podcasts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.curated_podcasts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.curated_podcasts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.curated_podcasts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.curated_podcasts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCuratedPodcastsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.curated_podcasts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCuratedPodcastsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .curated_podcasts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostEpisodesMutationKey() {
  return ['episodes', '/episodes', 'POST'] as const
}

export function getPostEpisodesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.episodes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.episodes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.episodes.post>[0]
      options: Parameters<typeof client.episodes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEpisodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.episodes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEpisodes<
  TError = Exclude<Awaited<ReturnType<typeof client.episodes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.episodes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.episodes.post>[0]
            options: Parameters<typeof client.episodes.post>[1]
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
  const mutationDefaults = getPostEpisodesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEpisodesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.episodes>[0]>,
  options: Parameters<ReturnType<typeof client.episodes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['episodes', '/episodes/{id}', toValue(params), keyArgs] as const
}

export function getEpisodesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.episodes>[0]>,
  options: Parameters<ReturnType<typeof client.episodes>['get']>[0],
) {
  return {
    queryKey: computed(() => getEpisodesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .episodes(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEpisodesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.episodes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEpisodesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.episodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEpisodesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .episodes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEpisodesIdRecommendationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.episodes>[0]>,
  options: Parameters<ReturnType<typeof client.episodes>['recommendations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['episodes', '/episodes/{id}/recommendations', toValue(params), keyArgs] as const
}

export function getEpisodesIdRecommendationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.episodes>[0]>,
  options: Parameters<ReturnType<typeof client.episodes>['recommendations']['get']>[0],
) {
  return {
    queryKey: computed(() => getEpisodesIdRecommendationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .episodes(toValue(params))
        .recommendations.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEpisodesIdRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.episodes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.episodes>['recommendations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.episodes>['recommendations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEpisodesIdRecommendationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.episodes>['recommendations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEpisodesIdRecommendationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .episodes(toValue(params))
          .recommendations.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGenresQueryKey(options: Parameters<typeof client.genres.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['genres', '/genres', keyArgs] as const
}

export function getGenresQueryOptions(options: Parameters<typeof client.genres.get>[0]) {
  return {
    queryKey: getGenresQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.genres.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGenres<
  TData = Extract<Awaited<ReturnType<typeof client.genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.genres.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.genres.get>>, { error: null }>['data'],
          ReturnType<typeof getGenresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.genres.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGenresQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.genres.get({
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

export function getJustListenQueryKey() {
  return ['just_listen', '/just_listen'] as const
}

export function getJustListenQueryOptions(options: Parameters<typeof client.just_listen.get>[0]) {
  return {
    queryKey: getJustListenQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.just_listen.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useJustListen<
  TData = Extract<Awaited<ReturnType<typeof client.just_listen.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.just_listen.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.just_listen.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.just_listen.get>>, { error: null }>['data'],
          ReturnType<typeof getJustListenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.just_listen.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getJustListenQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.just_listen.get({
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

export function getLanguagesQueryKey() {
  return ['languages', '/languages'] as const
}

export function getLanguagesQueryOptions(options: Parameters<typeof client.languages.get>[0]) {
  return {
    queryKey: getLanguagesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.languages.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLanguages<
  TData = Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
          ReturnType<typeof getLanguagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLanguagesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.languages.get({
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

export function getPlaylistsQueryKey(options: Parameters<typeof client.playlists.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['playlists', '/playlists', keyArgs] as const
}

export function getPlaylistsQueryOptions(options: Parameters<typeof client.playlists.get>[0]) {
  return {
    queryKey: getPlaylistsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.playlists.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlaylists<
  TData = Extract<Awaited<ReturnType<typeof client.playlists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.playlists.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.playlists.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.playlists.get>>, { error: null }>['data'],
          ReturnType<typeof getPlaylistsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.playlists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlaylistsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.playlists.get({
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

export function getPlaylistsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.playlists>[0]>,
  options: Parameters<ReturnType<typeof client.playlists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['playlists', '/playlists/{id}', toValue(params), keyArgs] as const
}

export function getPlaylistsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.playlists>[0]>,
  options: Parameters<ReturnType<typeof client.playlists>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlaylistsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .playlists(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePlaylistsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.playlists>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlaylistsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.playlists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPlaylistsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .playlists(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPodcastsMutationKey() {
  return ['podcasts', '/podcasts', 'POST'] as const
}

export function getPostPodcastsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.podcasts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.podcasts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.podcasts.post>[0]
      options: Parameters<typeof client.podcasts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPodcastsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.podcasts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPodcasts<
  TError = Exclude<Awaited<ReturnType<typeof client.podcasts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.podcasts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.podcasts.post>[0]
            options: Parameters<typeof client.podcasts.post>[1]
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
  const mutationDefaults = getPostPodcastsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPodcastsSubmitMutationKey() {
  return ['podcasts', '/podcasts/submit', 'POST'] as const
}

export function getPostPodcastsSubmitMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.podcasts.submit.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.podcasts.submit.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.podcasts.submit.post>[0]
      options: Parameters<typeof client.podcasts.submit.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPodcastsSubmitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.podcasts.submit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPodcastsSubmit<
  TError = Exclude<Awaited<ReturnType<typeof client.podcasts.submit.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.podcasts.submit.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.podcasts.submit.post>[0]
            options: Parameters<typeof client.podcasts.submit.post>[1]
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
  const mutationDefaults = getPostPodcastsSubmitMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPodcastsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.podcasts>[0]>,
  options: Parameters<ReturnType<typeof client.podcasts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['podcasts', '/podcasts/{id}', toValue(params), keyArgs] as const
}

export function getPodcastsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.podcasts>[0]>,
  options: Parameters<ReturnType<typeof client.podcasts>['get']>[0],
) {
  return {
    queryKey: computed(() => getPodcastsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .podcasts(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePodcastsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.podcasts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.podcasts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.podcasts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.podcasts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.podcasts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPodcastsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.podcasts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPodcastsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .podcasts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeletePodcastsIdMutationKey() {
  return ['podcasts', '/podcasts/{id}', 'DELETE'] as const
}

export function getDeletePodcastsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.podcasts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.podcasts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.podcasts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.podcasts>['delete']>[0]
      options: Parameters<ReturnType<typeof client.podcasts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePodcastsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.podcasts(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePodcastsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.podcasts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.podcasts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.podcasts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.podcasts>['delete']>[0]
            options: Parameters<ReturnType<typeof client.podcasts>['delete']>[1]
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
  const mutationDefaults = getDeletePodcastsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPodcastsIdAudienceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.podcasts>[0]>,
) {
  return ['podcasts', '/podcasts/{id}/audience', toValue(params)] as const
}

export function getPodcastsIdAudienceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.podcasts>[0]>,
  options: Parameters<ReturnType<typeof client.podcasts>['audience']['get']>[0],
) {
  return {
    queryKey: computed(() => getPodcastsIdAudienceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .podcasts(toValue(params))
        .audience.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePodcastsIdAudience<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.podcasts>['audience']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.podcasts>['audience']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.podcasts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.podcasts>['audience']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.podcasts>['audience']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPodcastsIdAudienceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.podcasts>['audience']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPodcastsIdAudienceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .podcasts(toValue(params))
          .audience.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPodcastsIdRecommendationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.podcasts>[0]>,
  options: Parameters<ReturnType<typeof client.podcasts>['recommendations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['podcasts', '/podcasts/{id}/recommendations', toValue(params), keyArgs] as const
}

export function getPodcastsIdRecommendationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.podcasts>[0]>,
  options: Parameters<ReturnType<typeof client.podcasts>['recommendations']['get']>[0],
) {
  return {
    queryKey: computed(() => getPodcastsIdRecommendationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .podcasts(toValue(params))
        .recommendations.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePodcastsIdRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.podcasts>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.podcasts>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.podcasts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.podcasts>['recommendations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.podcasts>['recommendations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPodcastsIdRecommendationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.podcasts>['recommendations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPodcastsIdRecommendationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .podcasts(toValue(params))
          .recommendations.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegionsQueryKey() {
  return ['regions', '/regions'] as const
}

export function getRegionsQueryOptions(options: Parameters<typeof client.regions.get>[0]) {
  return {
    queryKey: getRegionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.regions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRegions<
  TData = Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
          ReturnType<typeof getRegionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRegionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.regions.get({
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

export function getRelatedSearchesQueryKey(
  options: Parameters<typeof client.related_searches.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['related_searches', '/related_searches', keyArgs] as const
}

export function getRelatedSearchesQueryOptions(
  options: Parameters<typeof client.related_searches.get>[0],
) {
  return {
    queryKey: getRelatedSearchesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.related_searches.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRelatedSearches<
  TData = Extract<Awaited<ReturnType<typeof client.related_searches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.related_searches.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.related_searches.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.related_searches.get>>, { error: null }>['data'],
          ReturnType<typeof getRelatedSearchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.related_searches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRelatedSearchesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.related_searches.get({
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

export function getSearchQueryKey(options: Parameters<typeof client.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search', keyArgs] as const
}

export function getSearchQueryOptions(options: Parameters<typeof client.search.get>[0]) {
  return {
    queryKey: getSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.get({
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

export function getSpellcheckQueryKey(options: Parameters<typeof client.spellcheck.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spellcheck', '/spellcheck', keyArgs] as const
}

export function getSpellcheckQueryOptions(options: Parameters<typeof client.spellcheck.get>[0]) {
  return {
    queryKey: getSpellcheckQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.spellcheck.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSpellcheck<
  TData = Extract<Awaited<ReturnType<typeof client.spellcheck.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spellcheck.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.spellcheck.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.spellcheck.get>>, { error: null }>['data'],
          ReturnType<typeof getSpellcheckQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.spellcheck.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSpellcheckQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.spellcheck.get({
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

export function getTrendingSearchesQueryKey() {
  return ['trending_searches', '/trending_searches'] as const
}

export function getTrendingSearchesQueryOptions(
  options: Parameters<typeof client.trending_searches.get>[0],
) {
  return {
    queryKey: getTrendingSearchesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.trending_searches.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTrendingSearches<
  TData = Extract<
    Awaited<ReturnType<typeof client.trending_searches.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trending_searches.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.trending_searches.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.trending_searches.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTrendingSearchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trending_searches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTrendingSearchesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.trending_searches.get({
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

export function getTypeaheadQueryKey(options: Parameters<typeof client.typeahead.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['typeahead', '/typeahead', keyArgs] as const
}

export function getTypeaheadQueryOptions(options: Parameters<typeof client.typeahead.get>[0]) {
  return {
    queryKey: getTypeaheadQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.typeahead.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTypeahead<
  TData = Extract<Awaited<ReturnType<typeof client.typeahead.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.typeahead.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.typeahead.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.typeahead.get>>, { error: null }>['data'],
          ReturnType<typeof getTypeaheadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.typeahead.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTypeaheadQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.typeahead.get({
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
