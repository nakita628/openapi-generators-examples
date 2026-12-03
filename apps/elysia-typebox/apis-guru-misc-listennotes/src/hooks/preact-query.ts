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

export function getBestPodcastsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.best_podcasts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.best_podcasts.get>>['error'], null>,
>(options: Parameters<typeof client.best_podcasts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.best_podcasts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBestPodcastsQueryKey>
  >({
    queryKey: getBestPodcastsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.best_podcasts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBestPodcasts<
  TData = Extract<Awaited<ReturnType<typeof client.best_podcasts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.best_podcasts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.best_podcasts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBestPodcastsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.best_podcasts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBestPodcastsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBestPodcasts<
  TData = Extract<Awaited<ReturnType<typeof client.best_podcasts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.best_podcasts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.best_podcasts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBestPodcastsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.best_podcasts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBestPodcastsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCuratedPodcastsQueryKey(
  options: Parameters<typeof client.curated_podcasts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['curated_podcasts', '/curated_podcasts', keyArgs] as const
}

export function getCuratedPodcastsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.curated_podcasts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.curated_podcasts.get>>['error'], null>,
>(options: Parameters<typeof client.curated_podcasts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.curated_podcasts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCuratedPodcastsQueryKey>
  >({
    queryKey: getCuratedPodcastsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.curated_podcasts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCuratedPodcasts<
  TData = Extract<Awaited<ReturnType<typeof client.curated_podcasts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.curated_podcasts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.curated_podcasts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCuratedPodcastsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.curated_podcasts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCuratedPodcastsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCuratedPodcasts<
  TData = Extract<Awaited<ReturnType<typeof client.curated_podcasts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.curated_podcasts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.curated_podcasts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCuratedPodcastsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.curated_podcasts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCuratedPodcastsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCuratedPodcastsIdQueryKey(
  params: Parameters<typeof client.curated_podcasts>[0],
) {
  return ['curated_podcasts', '/curated_podcasts/{id}', params] as const
}

export function getCuratedPodcastsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.curated_podcasts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.curated_podcasts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.curated_podcasts>[0],
  options: Parameters<ReturnType<typeof client.curated_podcasts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.curated_podcasts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCuratedPodcastsIdQueryKey>
  >({
    queryKey: getCuratedPodcastsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .curated_podcasts(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.curated_podcasts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.curated_podcasts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCuratedPodcastsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.curated_podcasts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCuratedPodcastsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCuratedPodcastsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.curated_podcasts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.curated_podcasts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.curated_podcasts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.curated_podcasts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCuratedPodcastsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.curated_podcasts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCuratedPodcastsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.episodes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.episodes.post>[0]
          options: Parameters<typeof client.episodes.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.episodes>[0],
  options: Parameters<ReturnType<typeof client.episodes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['episodes', '/episodes/{id}', params, keyArgs] as const
}

export function getEpisodesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.episodes>[0],
  options: Parameters<ReturnType<typeof client.episodes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEpisodesIdQueryKey>
  >({
    queryKey: getEpisodesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .episodes(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEpisodesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.episodes>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpisodesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.episodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEpisodesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEpisodesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.episodes>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.episodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpisodesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.episodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEpisodesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEpisodesIdRecommendationsQueryKey(
  params: Parameters<typeof client.episodes>[0],
  options: Parameters<ReturnType<typeof client.episodes>['recommendations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['episodes', '/episodes/{id}/recommendations', params, keyArgs] as const
}

export function getEpisodesIdRecommendationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.episodes>[0],
  options: Parameters<ReturnType<typeof client.episodes>['recommendations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.episodes>['recommendations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEpisodesIdRecommendationsQueryKey>
  >({
    queryKey: getEpisodesIdRecommendationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .episodes(params)
        .recommendations.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.episodes>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.episodes>['recommendations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpisodesIdRecommendationsQueryKey>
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
      ...getEpisodesIdRecommendationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEpisodesIdRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.episodes>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.episodes>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.episodes>['recommendations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEpisodesIdRecommendationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.episodes>['recommendations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getEpisodesIdRecommendationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGenresQueryKey(options: Parameters<typeof client.genres.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['genres', '/genres', keyArgs] as const
}

export function getGenresQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.get>>['error'], null>,
>(options: Parameters<typeof client.genres.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.genres.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGenresQueryKey>
  >({
    queryKey: getGenresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.genres.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGenres<
  TData = Extract<Awaited<ReturnType<typeof client.genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.genres.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGenresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.genres.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGenresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGenres<
  TData = Extract<Awaited<ReturnType<typeof client.genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.genres.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.genres.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGenresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.genres.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGenresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getJustListenQueryKey() {
  return ['just_listen', '/just_listen'] as const
}

export function getJustListenQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.just_listen.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.just_listen.get>>['error'], null>,
>(options: Parameters<typeof client.just_listen.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.just_listen.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJustListenQueryKey>
  >({
    queryKey: getJustListenQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.just_listen.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useJustListen<
  TData = Extract<Awaited<ReturnType<typeof client.just_listen.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.just_listen.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.just_listen.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJustListenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.just_listen.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getJustListenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJustListen<
  TData = Extract<Awaited<ReturnType<typeof client.just_listen.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.just_listen.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.just_listen.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJustListenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.just_listen.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getJustListenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLanguagesQueryKey() {
  return ['languages', '/languages'] as const
}

export function getLanguagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(options: Parameters<typeof client.languages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLanguagesQueryKey>
  >({
    queryKey: getLanguagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.languages.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLanguages<
  TData = Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getLanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLanguages<
  TData = Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getLanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPlaylistsQueryKey(options: Parameters<typeof client.playlists.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['playlists', '/playlists', keyArgs] as const
}

export function getPlaylistsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.playlists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.playlists.get>>['error'], null>,
>(options: Parameters<typeof client.playlists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.playlists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlaylistsQueryKey>
  >({
    queryKey: getPlaylistsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.playlists.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePlaylists<
  TData = Extract<Awaited<ReturnType<typeof client.playlists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.playlists.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.playlists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlaylistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.playlists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPlaylistsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlaylists<
  TData = Extract<Awaited<ReturnType<typeof client.playlists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.playlists.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.playlists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlaylistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.playlists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPlaylistsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPlaylistsIdQueryKey(
  params: Parameters<typeof client.playlists>[0],
  options: Parameters<ReturnType<typeof client.playlists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['playlists', '/playlists/{id}', params, keyArgs] as const
}

export function getPlaylistsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.playlists>[0],
  options: Parameters<ReturnType<typeof client.playlists>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlaylistsIdQueryKey>
  >({
    queryKey: getPlaylistsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .playlists(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePlaylistsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.playlists>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlaylistsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.playlists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPlaylistsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlaylistsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.playlists>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.playlists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlaylistsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.playlists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPlaylistsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.podcasts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.podcasts.post>[0]
          options: Parameters<typeof client.podcasts.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.podcasts.submit.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.podcasts.submit.post>[0]
          options: Parameters<typeof client.podcasts.submit.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.podcasts>[0],
  options: Parameters<ReturnType<typeof client.podcasts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['podcasts', '/podcasts/{id}', params, keyArgs] as const
}

export function getPodcastsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.podcasts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.podcasts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.podcasts>[0],
  options: Parameters<ReturnType<typeof client.podcasts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.podcasts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPodcastsIdQueryKey>
  >({
    queryKey: getPodcastsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .podcasts(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePodcastsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.podcasts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.podcasts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.podcasts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.podcasts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPodcastsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.podcasts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPodcastsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePodcastsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.podcasts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.podcasts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.podcasts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.podcasts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPodcastsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.podcasts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPodcastsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.podcasts>[0]) {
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
      const { data, error } = await client.podcasts(params).delete(body, options)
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
  params: Parameters<typeof client.podcasts>[0],
  options?: {
    mutation?: Omit<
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

export function getPodcastsIdAudienceQueryKey(params: Parameters<typeof client.podcasts>[0]) {
  return ['podcasts', '/podcasts/{id}/audience', params] as const
}

export function getPodcastsIdAudienceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.podcasts>['audience']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.podcasts>['audience']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.podcasts>[0],
  options: Parameters<ReturnType<typeof client.podcasts>['audience']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.podcasts>['audience']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPodcastsIdAudienceQueryKey>
  >({
    queryKey: getPodcastsIdAudienceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .podcasts(params)
        .audience.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.podcasts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.podcasts>['audience']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPodcastsIdAudienceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.podcasts>['audience']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPodcastsIdAudienceQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePodcastsIdAudience<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.podcasts>['audience']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.podcasts>['audience']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.podcasts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.podcasts>['audience']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPodcastsIdAudienceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.podcasts>['audience']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPodcastsIdAudienceQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPodcastsIdRecommendationsQueryKey(
  params: Parameters<typeof client.podcasts>[0],
  options: Parameters<ReturnType<typeof client.podcasts>['recommendations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['podcasts', '/podcasts/{id}/recommendations', params, keyArgs] as const
}

export function getPodcastsIdRecommendationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.podcasts>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.podcasts>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.podcasts>[0],
  options: Parameters<ReturnType<typeof client.podcasts>['recommendations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.podcasts>['recommendations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPodcastsIdRecommendationsQueryKey>
  >({
    queryKey: getPodcastsIdRecommendationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .podcasts(params)
        .recommendations.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.podcasts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.podcasts>['recommendations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPodcastsIdRecommendationsQueryKey>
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
      ...getPodcastsIdRecommendationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePodcastsIdRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.podcasts>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.podcasts>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.podcasts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.podcasts>['recommendations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPodcastsIdRecommendationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.podcasts>['recommendations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPodcastsIdRecommendationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRegionsQueryKey() {
  return ['regions', '/regions'] as const
}

export function getRegionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(options: Parameters<typeof client.regions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRegionsQueryKey>
  >({
    queryKey: getRegionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.regions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRegions<
  TData = Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRegions<
  TData = Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRelatedSearchesQueryKey(
  options: Parameters<typeof client.related_searches.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['related_searches', '/related_searches', keyArgs] as const
}

export function getRelatedSearchesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.related_searches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.related_searches.get>>['error'], null>,
>(options: Parameters<typeof client.related_searches.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.related_searches.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRelatedSearchesQueryKey>
  >({
    queryKey: getRelatedSearchesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.related_searches.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRelatedSearches<
  TData = Extract<Awaited<ReturnType<typeof client.related_searches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.related_searches.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.related_searches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRelatedSearchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.related_searches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRelatedSearchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRelatedSearches<
  TData = Extract<Awaited<ReturnType<typeof client.related_searches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.related_searches.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.related_searches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRelatedSearchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.related_searches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRelatedSearchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSearchQueryKey(options: Parameters<typeof client.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search', keyArgs] as const
}

export function getSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(options: Parameters<typeof client.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchQueryKey>
  >({
    queryKey: getSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSpellcheckQueryKey(options: Parameters<typeof client.spellcheck.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spellcheck', '/spellcheck', keyArgs] as const
}

export function getSpellcheckQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.spellcheck.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spellcheck.get>>['error'], null>,
>(options: Parameters<typeof client.spellcheck.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.spellcheck.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSpellcheckQueryKey>
  >({
    queryKey: getSpellcheckQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.spellcheck.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSpellcheck<
  TData = Extract<Awaited<ReturnType<typeof client.spellcheck.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spellcheck.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.spellcheck.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSpellcheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.spellcheck.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSpellcheckQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSpellcheck<
  TData = Extract<Awaited<ReturnType<typeof client.spellcheck.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spellcheck.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.spellcheck.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSpellcheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.spellcheck.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSpellcheckQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTrendingSearchesQueryKey() {
  return ['trending_searches', '/trending_searches'] as const
}

export function getTrendingSearchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.trending_searches.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trending_searches.get>>['error'], null>,
>(options: Parameters<typeof client.trending_searches.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.trending_searches.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTrendingSearchesQueryKey>
  >({
    queryKey: getTrendingSearchesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.trending_searches.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.trending_searches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTrendingSearchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trending_searches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTrendingSearchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTrendingSearches<
  TData = Extract<
    Awaited<ReturnType<typeof client.trending_searches.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trending_searches.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.trending_searches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTrendingSearchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trending_searches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTrendingSearchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTypeaheadQueryKey(options: Parameters<typeof client.typeahead.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['typeahead', '/typeahead', keyArgs] as const
}

export function getTypeaheadQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.typeahead.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.typeahead.get>>['error'], null>,
>(options: Parameters<typeof client.typeahead.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.typeahead.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTypeaheadQueryKey>
  >({
    queryKey: getTypeaheadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.typeahead.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTypeahead<
  TData = Extract<Awaited<ReturnType<typeof client.typeahead.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.typeahead.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.typeahead.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTypeaheadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.typeahead.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTypeaheadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTypeahead<
  TData = Extract<Awaited<ReturnType<typeof client.typeahead.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.typeahead.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.typeahead.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTypeaheadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.typeahead.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTypeaheadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
